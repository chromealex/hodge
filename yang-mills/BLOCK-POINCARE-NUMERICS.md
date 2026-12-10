# Numerical test of the block Poincaré hypothesis (BP): SU(2) vs U(1)

Date 2026-12-10. Code: tools/block-poincare/ (bp.c, run.sh, jobs2.txt, ana.py). Runs: user's Mac Studio, series 1 (15 jobs, window estimator) and series 2 (12 jobs, full time series). This is a numerical plausibility check of the hypothesis (BP) of BLOCK-POINCARE-TO-IR.md, not a proof and not evidence admissible for any gate.

## Method

Block heat-bath dynamics: random-translate hypercubic blocks of side `l` lattice units, `V/l^4` block updates per time unit; each block update approximates exact conditional resampling by `nin` inner passes (1 heat-bath + 2 over-relaxation over the internal links). Wilson action, SU(2) (Kennedy–Pendleton heat-bath) and compact U(1) (von Mises heat-bath). Measured after every time unit: mean plaquette energy `E`, its lowest-momentum Fourier mode `Ek` (tr F^2 channel), `W22` and `l x l` Wilson loops, Polyakov loop `P` (SU(2)), topological charge `Q` after 20 APE steps (SU(2), normalization not calibrated; only its autocorrelation is used), and for U(1) the photon probe `Fk = sum_x cos(2 pi x_0/L) sin theta_01(x)` (linear field strength, momentum inside the plane). The exponential autocorrelation time is estimated from the autocorrelation at lag 5, `tau_exp ≈ 5/ln(1/acf(5))`, cross-checked with binning. Any autocorrelation time is a lower bound for the Poincaré constant `C` of the dynamics (up to O(1) factors), so growth would refute (BP); boundedness is only consistent with it.

## Control: U(1) at beta = 1.5 (Coulomb phase), l = 4

| L | L/l | acf_Fk(5) | tau_exp(Fk) | tau/(L/l)^2 |
|---|---|---|---|---|
| 8 | 2 | 0.18 | 2.9 | 0.73 |
| 12 | 3 | 0.40 | 5.5 | 0.61 |
| 16 | 4 | 0.58 / 0.55 (two seeds) | 9.2 / 8.4 | 0.57 / 0.52 |
| 24 | 6 | 0.70 | 14.0 | 0.39 |

The photon mode slows down by a factor ≈ 5 from `L/l = 2` to `6`, roughly like `(L/l)^{1.5}` in this range, as expected for a massless mode under a local (block) dynamics. The test is therefore sensitive to a gapless gauge mode when a linear probe exists. In U(1) the energy-density mode `Ek` does NOT slow down (tau ≈ 1), i.e. composite tr F^2 probes are UV-dominated and blind to the massless photon; this limits what the SU(2) runs can show.

## SU(2), volume scan at beta = 2.4, l = 4 (l ≈ 1.1 / sqrt(sigma))

| L | L/l | binned tau(E) | binned tau(Ek) | acf_Ek(5) | Polyakov tau |
|---|---|---|---|---|---|
| 8 | 2 | 1.9–2.1 | 1.7–1.9 | 0.08 | ≈ 10 (small box, near deconfinement) |
| 12 | 3 | 2.1–2.5 | 1.5 | 0.03 | 1.3 |
| 16 | 4 | 2.0–2.6 | 1.6–2.2 | 0.03 | 0.6 |
| 24 | 6 | 2.1 | 1.8 | 0.09 | 0.5 |

No growth with volume in any probe, in contrast with the U(1) photon over the same `L/l` range.

## SU(2), fixed physical block along beta (L/l = 4)

| beta | l | L | nin | tau(E) | tau(Ek) | tau(Q) |
|---|---|---|---|---|---|---|
| 2.3 | 3 | 12 | 8 | 2.3 | 2.3–2.7 | 1.5 |
| 2.4 | 4 | 16 | 8 | 2.2 | 1.8 | 2.0 |
| 2.5 | 6 | 24 | 8 | 1.3 | 1.6 | 2.1 |
| 2.6 | 8 | 32 | 4 | 1.2 | 1.6 | 12.4 (800 units) |

With `nin = 4` the topological charge slows down (beta 2.5: 6.1; 2.6: 12.4) but with `nin = 8` at beta 2.5 it is 1.6–2.5: this is an artefact of the approximate inner block sampler (local updates inside a block freeze topology at fine spacing), not of the exact block dynamics that (BP) refers to. All other probes stay at 1–3 time units from a√σ ≈ 0.37 to 0.13.

## Verdict

1. No sign that the block Poincaré constant grows for SU(2) either with volume (L/l = 2…6) or towards the continuum at fixed physical block size (beta 2.3…2.6, lattice spacing reduced ≈ 3×). The same method shows clear growth for the U(1) photon.
2. Limits: (a) only lower bounds on `C` can be measured; (b) SU(2) has no linear gauge-invariant probe, and the composite probes are partly UV-blind (as the U(1) `Ek` shows); (c) beta ≤ 2.6 is far from the asymptotic regime of the Sussman trajectory; (d) the inner sampler is not exact (topology artefact at nin = 4; the beta = 2.6 point should be redone with nin ≥ 8); (e) volumes up to 32^4 only.
3. The hypothesis (BP) survives this falsification test. It remains unproved.
