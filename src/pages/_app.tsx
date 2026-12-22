import type { AppProps } from 'next/app'
import '../app/globals.css'
import '../../public/spt/liquid-glass.css'

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
