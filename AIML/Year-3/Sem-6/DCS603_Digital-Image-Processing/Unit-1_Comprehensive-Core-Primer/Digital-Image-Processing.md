# Digital Image Processing (`DCS603`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DCS603` — Digital Image Processing
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Sampling/Quantization, Histograms, Spatial/FFT Filtering, Edges, Morphology, and Compression
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

A digital image represents a continuous scene $f(x, y)$ discretized into an $M \times N$ pixel grid via **spatial sampling** (resolution) and **intensity quantization** ($L = 2^k$ gray levels for $k$-bit depth). Point transforms adjust brightness and contrast directly via **histogram equalization**, which redistributes crowded intensities uniformly across $[0, L-1]$.

Neighborhood processing operates in either the **spatial domain** (convolution masks for smoothing Gaussian noise, median filtering for salt-and-pepper noise, Laplacian/Sobel edge detection) or the **frequency domain** using the 2D **Fast Fourier Transform (FFT)** (low-pass removes sharp high-frequency noise; high-pass emphasizes edges). **Morphological operations** reshape binary masks using structuring elements, and **compression** shrinks redundancy via entropy coding or block **DCT** (JPEG).

```mermaid
flowchart LR
    Acq["Sampling & Quantization"] --> Pre["Enhancement (Hist. Eq / Filters)"]
    Pre --> Freq["Spatial Conv. or 2D FFT"]
    Freq --> Seg["Edge Detection (Sobel / Canny)"]
    Seg --> Morph["Morphology (Erode / Dilate)"]
    Morph --> Comp["Compression (Huffman / JPEG DCT)"]
```

| Operation | Domain | Primary Purpose | Edge Behavior |
| :--- | :--- | :--- | :--- |
| Mean / Gaussian filter | Spatial | Suppress Gaussian noise | Blurs edges |
| Median filter | Spatial (non-linear) | Remove salt-and-pepper noise | Preserves sharp edges |
| Sobel / Prewitt | Spatial 1st deriv. | Gradient magnitude & orientation | Thick edge response |
| Laplacian | Spatial 2nd deriv. | Zero-crossing edge localization | Sensitive to noise |
| Opening / Closing | Binary morphology | Remove specks / fill small holes | Smooths contours |

## 2. Standard Formulas, Algorithms & Code

**Histogram Equalization** maps intensity $r_k \in [0, L-1]$ via its cumulative distribution function (CDF):

$$s_k = \text{round}\!\left((L - 1) \sum_{j=0}^{k} \frac{n_j}{MN}\right)$$

**2D Discrete Fourier Transform (DFT)** separates spatial frequencies $(u, v)$:

$$F(u, v) = \sum_{x=0}^{M-1} \sum_{y=0}^{N-1} f(x, y)\, e^{-j 2\pi \left(\frac{ux}{M} + \frac{vy}{N}\right)}$$

**Compression ratio** and **PSNR** (quality metric comparing original $I$ to reconstructed $\hat{I}$ with max intensity $L-1$):

$$CR = \frac{\text{uncompressed bits}}{\text{compressed bits}}, \qquad \text{PSNR} = 10 \log_{10}\!\left(\frac{(L-1)^2}{\text{MSE}}\right)\text{ dB}$$

```text
// Canny Edge Detection Pipeline (5 Steps)
1. Gaussian smooth   -> reduce noise sensitivity.
2. Sobel gradients   -> compute magnitude G and angle theta.
3. Non-max suppress  -> thin gradient ridges to 1-pixel width.
4. Double threshold  -> classify strong, weak, and suppressed pixels.
5. Hysteresis track  -> retain weak edges connected to strong edges.
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: 3-Bit Histogram Equalization
**Problem:** A $4 \times 4$ ($16$-pixel) 3-bit image ($L = 8$) has pixel counts: `r0:0, r1:0, r2:6, r3:4, r4:4, r5:2, r6:0, r7:0`. Find mapped values $s_k$.

**Solution:**
- CDFs ($n_{\le k}/16$): `r2: 6/16`, `r3: 10/16`, `r4: 14/16`, `r5: 16/16`.
- Multiply by $L-1 = 7$ and round: `r2 -> round(2.625) = 3`, `r3 -> round(4.375) = 4`, `r4 -> round(6.125) = 6`, `r5 -> round(7.0) = 7`.
- Contrast stretches from narrow range `[2, 5]` across `[3, 7]`.

### Worked Example 2: Image Storage & Compression Ratio
**Problem:** A $1024 \times 1024$ 24-bit RGB image compresses to 384 KB via JPEG. Find uncompressed size and $CR$.

**Solution:**
- Uncompressed $= 1024 \times 1024 \times 3\text{ bytes} = 3\text{ MB} = 3072\text{ KB}$.
- $CR = 3072 / 384 = 8:1$.

### Practice Questions
1. Explain the Nyquist–Shannon sampling theorem in 2D and what **aliasing / moiré** artifacts occur when undersampling.
2. Distinguish **correlation** from **convolution** for a $3 \times 3$ kernel (when do they produce identical results?).
3. Define morphological **opening** ($A \circ B$) and **closing** ($A \bullet B$) in terms of erosion ($\ominus$) and dilation ($\oplus$).
4. Summarize the JPEG lossy encoding pipeline (`RGB -> YCbCr`, chroma subsampling, $8 \times 8$ DCT, quantization, zig-zag RLE + Huffman).

## 4. Quick Revision Summary

- **Salt-and-pepper trap:** never use a linear Gaussian filter for impulse noise—use a **median** filter.
- **Frequency ringing:** ideal sharp-cutoff FFT filters cause *ringing* (Gibbs phenomenon); prefer smooth Butterworth or Gaussian transfer functions.
- **JPEG loss step:** the DCT itself is mathematically invertible; **quantization** introduces virtually all lossy distortion.
- **Double equalization:** applying histogram equalization twice to an already discrete equalized image produces no meaningful further flattening.
- **Bit depth:** halving color bits doubles banding artifacts (false contouring) in smooth sky gradients.

## 5. References & Further Reading

- NPTEL — Digital Image Processing (IIT Kharagpur): https://nptel.ac.in/courses/117105135
- MIT OpenCourseWare — Computer Vision / Image Processing: https://ocw.mit.edu/courses/6-869-advances-in-computer-vision-spring-2010/
- arXiv — Image and Video Processing (`eess.IV`): https://arxiv.org/list/eess.IV/recent
