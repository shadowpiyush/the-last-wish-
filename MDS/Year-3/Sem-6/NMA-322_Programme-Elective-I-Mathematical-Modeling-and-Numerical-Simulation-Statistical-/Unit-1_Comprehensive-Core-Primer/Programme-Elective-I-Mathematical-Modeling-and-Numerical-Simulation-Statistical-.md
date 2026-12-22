# Probability, Mathematical Statistics & Stochastic Processes

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `NMA-322` — Programme Elective-I (Mathematical Modeling and Numerical Simulation / Statistical Computing / Cloud Computing for Data Science)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Probability, Mathematical Statistics & Stochastic Processes (distributions, MLE, hypothesis testing, Markov chains, Bayesian)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

This core sequence bridges axiomatic probability to rigorous statistical inference and random processes evolving over time. University exams consistently test transformations of random variables, derivation of maximum likelihood estimators (MLEs) and Cramér–Rao bounds, Neyman–Pearson optimal tests, conjugate Bayesian updating, and stationary distributions of discrete- and continuous-time Markov chains.

```mermaid
flowchart TD
    A["Probability Space, Conditioning & Limit Theorems"] --> B["Distributions: Exponential Family & Transformations"]
    B --> C["Point Estimation: MLE, MoM, Sufficiency & CRLB"]
    C --> D["Hypothesis Testing: Neyman-Pearson & Likelihood Ratio"]
    B --> E["Bayesian Inference: Priors, Posteriors & Credible Intervals"]
    A --> F["Stochastic Processes: Markov Chains, Poisson & Martingales"]
```

| Pillar | Central Tool | High-Yield Exam Deliverable |
|---|---|---|
| **Probability & Limits** | MGF/CF, Borel–Cantelli, WLLN, CLT | Convergence modes (`a.s.`, `p`, `d`, $L^p$) |
| **Estimation** | Fisher information $I(\theta)$, factorization theorem | Unbiasedness, consistency, UMVUE via Rao–Blackwell |
| **Hypothesis Testing** | Neyman–Pearson lemma, GLRT | Uniformly Most Powerful (UMP) test, p-value, power curve |
| **Bayesian Inference** | Bayes' rule with conjugate priors | Beta–Binomial, Gamma–Poisson, Normal–Normal posteriors |
| **Stochastic Processes** | Chapman–Kolmogorov, detailed balance | Irreducibility, recurrence, stationary law $\pi P = \pi$ |

## 2. Key Theorems, Governing Equations & Reference Tables

### Fisher Information & Cramér–Rao Lower Bound (CRLB)
For i.i.d. data $X_1,\dots,X_n \sim f(x;\theta)$ satisfying regularity conditions, any unbiased estimator $T(\mathbf{X})$ of $g(\theta)$ obeys:

$$\operatorname{Var}(T) \ge \frac{[g'(\theta)]^2}{n\,I_1(\theta)}, \qquad I_1(\theta) = \mathbb{E}\!\left[-\frac{\partial^2}{\partial\theta^2}\ln f(X;\theta)\right]$$

Asymptotically, the MLE satisfies $\sqrt{n}(\hat{\theta}_{\text{MLE}} - \theta_0) \xrightarrow{d} \mathcal{N}\!\left(0, I_1(\theta_0)^{-1}\right)$.

### Neyman–Pearson Lemma
To test simple hypotheses $H_0: \theta = \theta_0$ vs $H_1: \theta = \theta_1$ at significance level $\alpha$, the most powerful test rejects $H_0$ when the likelihood ratio satisfies:

$$\Lambda(\mathbf{x}) = \frac{L(\theta_1;\mathbf{x})}{L(\theta_0;\mathbf{x})} > k_\alpha$$

### Common Conjugate Pairs

| Likelihood | Conjugate Prior | Posterior Parameters |
|---|---|---|
| $\text{Binomial}(n, p)$ | $\text{Beta}(\alpha, \beta)$ | $\text{Beta}(\alpha + x,\; \beta + n - x)$ |
| $\text{Poisson}(\lambda)$ | $\text{Gamma}(\alpha, \beta)$ (rate) | $\text{Gamma}(\alpha + \sum x_i,\; \beta + n)$ |
| $\mathcal{N}(\mu, \sigma^2)$ (known $\sigma^2$) | $\mathcal{N}(\mu_0, \tau_0^2)$ | Precision $\tau_n^{-2} = \tau_0^{-2} + n\sigma^{-2}$ |

### Markov Chain Stationarity & Ergodicity
An irreducible, aperiodic, positive-recurrent discrete-time Markov chain (DTMC) with transition matrix $P$ converges to a unique stationary distribution $\pi$ satisfying $\pi P = \pi$ and $\sum_j \pi_j = 1$. Whenever detailed balance holds ($\pi_i P_{ij} = \pi_j P_{ji}$), $\pi$ is guaranteed stationary (reversibility).

## 3. Original Worked Examples

### Example 1: MLE, CRLB, and UMVUE for Exponential Rate
**Problem:** Given i.i.d. $X_1,\dots,X_n \sim \operatorname{Exp}(\lambda)$ ($f(x;\lambda) = \lambda e^{-\lambda x}$, $x>0$), find the MLE of $\lambda$, its Fisher information, and test whether $\hat{\lambda}_{\text{MLE}}$ is unbiased.

**Solution:**
1. Log-likelihood: $\ell(\lambda) = n\ln\lambda - \lambda\sum_{i=1}^n X_i$.
2. Score equation: $\frac{d\ell}{d\lambda} = \frac{n}{\lambda} - \sum X_i = 0 \implies \hat{\lambda}_{\text{MLE}} = \frac{1}{\bar{X}}$.
   Second derivative: $\frac{d^2\ell}{d\lambda^2} = -\frac{n}{\lambda^2} < 0$, confirming a unique global maximum.
3. Fisher information per sample: $I_1(\lambda) = \mathbb{E}[-\ell_1''(\lambda)] = \lambda^{-2}$. Thus $\operatorname{CRLB}(\lambda) = \frac{\lambda^2}{n}$.
4. Since $\sum X_i \sim \operatorname{Gamma}(n,\lambda)$, $\mathbb{E}[1/\sum X_i] = \frac{\lambda}{n-1}$ (for $n>1$), so $\mathbb{E}[\hat{\lambda}_{\text{MLE}}] = \frac{n}{n-1}\lambda$ (upwardly biased). The unbiased estimator is $\tilde{\lambda} = \frac{n-1}{\sum X_i}$.

### Example 2: Stationary Distribution of a Two-State Markov Chain
**Problem:** A weather chain has transition matrix $P = \begin{pmatrix} 0.7 & 0.3 \\ 0.4 & 0.6 \end{pmatrix}$ over states `{Sunny, Rainy}`. Find the long-run probability of rain.

**Solution:**
1. Since all entries are strictly positive, the chain is irreducible and aperiodic, guaranteeing a unique stationary distribution $\pi = (\pi_S, \pi_R)$.
2. Detailed balance: $\pi_S P_{SR} = \pi_R P_{RS} \implies 0.3\,\pi_S = 0.4\,\pi_R \implies \pi_S = \frac{4}{3}\pi_R$.
3. Normalization: $\frac{4}{3}\pi_R + \pi_R = 1 \implies \frac{7}{3}\pi_R = 1 \implies \pi_R = \frac{3}{7} \approx 0.429$, $\pi_S = \frac{4}{7} \approx 0.571$.

## 4. Quick Revision Summary & Practice Questions

1. Prove that convergence in mean square ($L^2$) implies convergence in probability, and construct a counterexample showing convergence in probability does not imply almost sure convergence.
2. Derive the UMP level-$\alpha$ test for $H_0: \theta = \theta_0$ vs $H_1: \theta > \theta_0$ when $X_1,\dots,X_n \sim \operatorname{Poisson}(\theta)$.
3. Under a $\text{Beta}(2,2)$ prior, 7 successes are observed in 10 Bernoulli trials. Compute the posterior mean, MAP estimate, and posterior variance.
4. For a Poisson process $\{N(t)\}$ with rate $\lambda$, prove that the conditional distribution of $N(s)$ given $N(t)=n$ ($0<s<t$) is $\operatorname{Binomial}(n, s/t)$.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Confusing parameterizations:** In Gamma/Exponential distributions, always declare whether the second parameter is **rate** ($\lambda$) or **scale** ($\beta = 1/\lambda$) before computing expectations or priors.
- **Misinterpreting p-value:** A p-value is $P(\text{data as/more extreme} \mid H_0)$, *never* $P(H_0 \mid \text{data})$.
- **Ignoring support dependence:** When support depends on $\theta$ (e.g., $\operatorname{Uniform}(0,\theta)$), differentiate blindly fails—MLE lies on the boundary $X_{(n)}$, and standard CRLB regularity breaks down.
- **Periodic Markov chains:** $\pi P = \pi$ can have a unique solution even for a periodic chain (e.g., swap matrix), yet $P^n$ fails to converge without aperiodicity.

**Open References:**
- [MIT OpenCourseWare — Probabilistic Systems Analysis & Applied Probability](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/)
- [Statistics LibreTexts — Probability & Mathematical Statistics](https://math.libretexts.org/Bookshelves/Probability_Theory)
- [Cambridge DAMTP — Markov Chains Lecture Notes](https://www.damtp.cam.ac.uk/user/examples/indexP3.html)
