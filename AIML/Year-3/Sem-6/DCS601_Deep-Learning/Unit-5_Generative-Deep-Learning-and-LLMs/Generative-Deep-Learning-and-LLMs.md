# Generative Deep Learning and Large Language Models

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DCS601` — Deep Learning
> - **Unit:** Unit 5 — Generative Deep Learning and LLMs
> - **Topic:** VAEs (ELBO, reparameterization), GANs, diffusion models, autoregressive LLMs, KV caching & scaling
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Discriminative models estimate $P(y \mid x)$, whereas **generative models** learn the data distribution $P(x)$ (or $P(x \mid c)$) to synthesize new samples. Four major paradigms dominate modern deep learning:

- **Variational Autoencoders (VAEs):** Encode inputs into a smooth latent distribution $q_\phi(z \mid x)$ and decode back via $p_\theta(x \mid z)$, maximizing the **Evidence Lower Bound (ELBO)**. Smooth latents enable interpolation, though pixel losses often blur outputs.
- **Generative Adversarial Networks (GANs):** Pit a **Generator** $G$ against a **Discriminator** $D$ in a minimax game. GANs synthesize sharp images in one pass but suffer from **mode collapse** and unstable training.
- **Diffusion Models (DDPM):** Gradually corrupt data with Gaussian noise over $T$ steps and train a neural denoiser (often a U-Net or DiT) to reverse the process. Training is stable and diverse, though sampling requires iterative steps.
- **Autoregressive LLMs:** Factorize sequence probability token by token using decoder-only Transformers trained with next-token cross-entropy; power emerges from scale (compute, parameters, tokens).

| Family | Training Objective | Sampling Speed | Key Strength | Primary Challenge |
| :--- | :--- | :--- | :--- | :--- |
| VAE | Maximize ELBO | Fast (1 pass) | Principled latent space | Blurry reconstructions |
| GAN | Minimax adversarial | Fast (1 pass) | Crisp samples | Mode collapse, instability |
| Diffusion | Noise-prediction MSE | Slow (iterative) | High fidelity & diversity | Compute cost at inference |
| Autoregressive LLM | Next-token NLL | Sequential (KV cache) | Unified text reasoning | Hallucination, memory |

```mermaid
flowchart LR
    X0["Clean x_0"] -- "Forward Noise (+ε)" --> XT["Noise x_T ~ N(0,I)"]
    XT -- "Reverse Denoise ε_θ(x_t, t)" --> XHAT["Generated x̂_0"]
```

---

## 2. Standard Formulas, Algorithms & Code

**VAE ELBO** balances reconstruction fidelity against KL regularization toward prior $p(z) = \mathcal{N}(0, I)$:

$$\text{ELBO}(x) = \mathbb{E}_{q_\phi(z \mid x)}\big[\log p_\theta(x \mid z)\big] - D_{\text{KL}}\big(q_\phi(z \mid x) \,\|\, p(z)\big)$$

The **reparameterization trick** $z = \mu_\phi(x) + \sigma_\phi(x) \odot \varepsilon$ with $\varepsilon \sim \mathcal{N}(0, I)$ keeps sampling differentiable.

**GAN Minimax Game** and **DDPM simplified noise-prediction loss**:

$$\min_G \max_D \;\mathbb{E}_{x \sim p_{\text{data}}}[\log D(x)] + \mathbb{E}_{z \sim p(z)}[\log(1 - D(G(z)))]$$

$$\mathcal{L}_{\text{simple}} = \mathbb{E}_{x_0, \varepsilon, t}\!\left[\big\|\varepsilon - \varepsilon_\theta(\sqrt{\bar{\alpha}_t}\,x_0 + \sqrt{1 - \bar{\alpha}_t}\,\varepsilon,\; t)\big\|_2^2\right]$$

```python
import torch

def vae_loss(x_recon, x, mu, logvar):
    recon = torch.nn.functional.mse_loss(x_recon, x, reduction="sum")
    kl = -0.5 * torch.sum(1 + logvar - mu.pow(2) - logvar.exp())
    return recon + kl

def reparameterize(mu, logvar):
    std = torch.exp(0.5 * logvar)
    return mu + std * torch.randn_like(std)
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Diagonal Gaussian KL Divergence in a VAE
**Problem:** A 1D latent posterior outputs $\mu = 1$, $\sigma = 2$ ($\log \sigma^2 = \ln 4$). Compute $D_{\text{KL}}(q \,\|\, \mathcal{N}(0, 1))$.  
**Solution:** Using $-\frac{1}{2}(1 + \log \sigma^2 - \mu^2 - \sigma^2)$:  
$D_{\text{KL}} = -\frac{1}{2}(1 + \ln 4 - 1 - 4) = -\frac{1}{2}(\ln 4 - 4) = 2 - \ln 2 \approx \mathbf{1.307}$ nats.

### Solved Example 2: Autoregressive Perplexity
**Problem:** An LLM yields average cross-entropy loss $L = 2.0$ nats/token on a validation corpus. Find its perplexity (PPL).  
**Solution:** $\text{PPL} = e^{L} = e^{2.0} \approx \mathbf{7.39}$. Intuitively, the model is as uncertain at each token as choosing uniformly among ~7.4 options.

### Practice Questions
1. Explain why standard backprop cannot flow directly through $z \sim \mathcal{N}(\mu, \sigma^2)$ without reparameterization.
2. What is **mode collapse** in GANs, and how does Wasserstein loss (WGAN) help stabilize gradients?
3. Describe how **KV caching** lowers per-token decode cost in a causal LLM from $O(T^2)$ to $O(T)$ per step.
4. Contrast **temperature scaling** ($\tau < 1$ vs. $\tau > 1$) and **top-$p$ (nucleus) sampling** during LLM decoding.

---

## 4. Quick Revision Summary

- **VAE:** reconstruction + KL to prior; differentiable via reparameterization trick.
- **GAN:** Nash equilibrium at $D^*(x) = \frac{1}{2}$ when $p_G = p_{\text{data}}$; sharp outputs, harder to train.
- **Diffusion:** MSE noise prediction across timesteps $t$; stable training, controllable via classifier-free guidance.
- **LLMs:** Next-token cross-entropy; perplexity = $e^{\text{NLL}}$; KV cache speeds autoregressive decoding.
- **Common exam pitfalls:** Forgetting the $0.5$ factor in `std = exp(0.5 * logvar)`; reversing the KL direction in ELBO; confusing greedy decoding ($\tau \to 0$) with unbiased sampling ($\tau = 1$).

---

## 5. References & Further Reading

- [arXiv — Auto-Encoding Variational Bayes (Kingma & Welling)](https://arxiv.org)
- [arXiv — Denoising Diffusion Probabilistic Models (Ho et al.)](https://arxiv.org)
- [Dive into Deep Learning — Generative Models & Attention](https://d2l.ai)
