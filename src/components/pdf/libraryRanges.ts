import type { PDFDataRangeTransport } from 'pdfjs-dist'

// Larger aligned blocks reduce requests through the authenticated proxy.
// Limit concurrency so jumping pages cannot burst through the rate limit.
const chunkSize = 256 * 1024
const maxConcurrent = 2
const maxBatch = 8 * chunkSize

// PDF.js normally starts a full GET before switching to ranges. Ask our
// streaming endpoint for the first chunk directly and reuse it for parsing.
export async function librarySource(
  url: string,
  Transport: typeof PDFDataRangeTransport,
  controller: AbortController,
  onFailure: (error: unknown) => void,
) {
  const { signal } = controller
  let resumeAt = 0
  async function read(start: number, end: number, expectedSize?: number) {
    for (let attempt = 0; ; attempt++) {
      const delay = resumeAt - Date.now()
      if (delay > 0) await new Promise(resolve => setTimeout(resolve, delay))
      if (signal.aborted) throw signal.reason
      const request = new AbortController()
      const cancel = () => request.abort()
      signal.addEventListener('abort', cancel, { once: true })
      const timer = window.setTimeout(cancel, 30000)
      let retryable = true
      try {
        const response = await fetch(url, {
          headers: { Range: `bytes=${start}-${end - 1}` },
          signal: request.signal,
          cache: 'no-store',
        })
        if (response.headers.get('x-vercel-mitigated') === 'challenge') {
          retryable = false
          throw new Error('Browser verification required')
        }
        if (response.status === 429 || response.status === 503) {
          const header = response.headers.get('Retry-After')
          const wait = header && !/^\d+$/.test(header)
            ? Date.parse(header) - Date.now()
            : Number(header) * 1000
          retryable = !(wait > 30000)
          if (retryable) resumeAt = Math.max(resumeAt, Date.now() + Math.max(wait || 0, 1000 * 2 ** attempt))
          throw new Error(`PDF request throttled (${response.status})`)
        }
        if (!response.ok) {
          retryable = response.status >= 500 || response.status === 408
          throw new Error(`PDF request failed (${response.status})`)
        }
        // A storage provider without range support may send the whole PDF.
        if (response.status === 200 && expectedSize === undefined) {
          if (response.headers.get('Content-Type')?.includes('text/html')) {
            retryable = false
            throw new Error('Expected PDF data')
          }
          const bytes = new Uint8Array(await response.arrayBuffer())
          return { bytes, size: bytes.length }
        }
        const range = /^bytes (\d+)-(\d+)\/(\d+)$/i.exec(response.headers.get('Content-Range') ?? '')
        const size = Number(range?.[3])
        if (!range || Number(range[1]) !== start || Number(range[2]) !== Math.min(end, size) - 1 ||
            (expectedSize !== undefined && expectedSize !== size)) {
          cancel()
          throw new Error('Unexpected PDF byte range')
        }
        const bytes = new Uint8Array(await response.arrayBuffer())
        if (bytes.length !== Math.min(end, size) - start) throw new Error('Incomplete PDF byte range')
        return { bytes, size }
      } catch (error) {
        if (signal.aborted || !retryable || attempt >= 2) throw error
      } finally {
        window.clearTimeout(timer)
        signal.removeEventListener('abort', cancel)
      }
      await new Promise(resolve => setTimeout(resolve, 400 * 2 ** attempt))
    }
  }

  const { bytes, size } = await read(0, chunkSize)
  if (bytes.length === size) return { data: bytes }

  const range = new Transport(size, bytes, true)
  const queue: Array<[number, number]> = []
  let active = 0
  function pump() {
    while (!signal.aborted && active < maxConcurrent && queue.length) {
      // Flat page trees make PDF.js ask for many consecutive chunks, often
      // in reverse order. Fetch only the requested bytes in bounded batches.
      const first = queue.shift()!
      const batch = [first]
      let [start, end] = first
      while (queue.length) {
        const [lo, hi] = queue[0]
        if ((hi !== start && lo !== end) || Math.max(end, hi) - Math.min(start, lo) > maxBatch) break
        batch.push(queue.shift()!)
        start = Math.min(start, lo)
        end = Math.max(end, hi)
      }
      active++
      void read(start, end, size).then(({ bytes }) => {
        for (const [lo, hi] of batch) {
          if (signal.aborted) return
          // PDF.js transfers each buffer to its worker, detaching the original.
          range.onDataRange(lo, batch.length === 1 ? bytes : bytes.slice(lo - start, hi - start))
        }
      }).catch(error => {
        if (!signal.aborted) onFailure(error)
      }).finally(() => {
        active--
        pump()
      })
    }
  }
  range.abort = () => controller.abort()
  range.requestDataRange = (start, end) => {
    queue.push([start, end])
    pump()
  }
  return { range, rangeChunkSize: chunkSize }
}
