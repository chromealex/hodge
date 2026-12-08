# PROOF-39 — first explicit ordinary-supported obstruction

## Scope

Continue PROOF-38 for the three genus-two Jacobians. This stage
constructs an actual global class in E0 with nonzero local
obstruction for 864a1 and 864b1. The same candidate for 864c1
fails ordinary support. No class-group upper bound is assumed.

## 1. Exact relative norm and global support

Write alpha=3*omega-1, delta=(v+2)^2+4, s^2=alpha*delta,
and let A denote the involution s->-s of L/M. Put

 h = omega*v^2 + 2*(omega+1)*v + 4*(omega+1) + v*s.

Exact expansion with omega^2+omega+1=0 gives

 h*A(h) = -4*omega*R(v),

 where R(v)=v^4+3*v^3+5*v^2-4*v-4.

All quantities are integral. The defining equation of v is
P(v)*R(v)^3=j0*(v-1), where P=v^2+3*v+9 and j0 is
-216, -13824 or 1536. The prime factors of each j0 lie in
{2,3}. If a finite prime outside 2,3 divides R(v), the
defining relation implies v=1 in its residue field, which
contradicts R(1)=1. Thus h*A(h) is a unit at every M prime
outside 2,3, and both h and A(h) are units at all L primes
over them. Their ratio x=h/A(h) is a norm-one element with
possible nonzero valuations only over 2,3.

At a nonsplit M place over 2 the involution fixes the unique
L place, so the two factor valuations are exactly equal.
At the two split M places, reconstruct the local field from
the certified integral order as in PROOF-34. Hensel square
roots of the radicands and the integral formula for h give
the following unordered factor valuations (both split
components in each model):

  864a1: (7,4)
  864b1: (13,4)
  864c1: (13,4).

The differences are divisible by 3. Each evaluation checks
a strict Hensel precision margin and the exact local norm
valuation identity. The calculations at coefficient moduli
2^16 and 2^18 agree up to swapping the square root sign.
Hence x has all valuations over 2 divisible by 3.

## 2. Triadic localization and obstruction

Apply localize36.py with the compact single factor h.
The zero-based valuation indices in its three blocks are
(0),(0),(0,14) for 864a1 and (0,4),(0),(0) for the other
models. The actual triadic projections modulo 3 are:

  864a1: (0), (0), (0,0)
  864b1: (0,0), (0), (0)
  864c1: (0,0), (0), (1).

The first two are therefore genuinely in E0, not merely
formal vectors or elements of the larger field. The
third is not in E0 and is not counted.

Reduction against the full local image bases of
PROOF-28–30,33,35 gives nonzero residuals for both
accepted elements. The exact coordinates and residuals
are in results/global39-summary.json. Thus the rank of
R0 in PROOF-38 is at least one for 864a1 and 864b1.
If c bounds the ordinary relative class 3-rank, this gives

  dim Sel_lambda <= 14+c

for these two models, compared with the former bound
15+c. The sufficient target r0>=9+c remains open.
There is no new accepted global obstruction for 864c1.

## 3. Executed verification

The Python generator proof-global39.py was executed
previously and rerun in the present continuation against
the three saved Stage 16 order records and the Stage 36
local arithmetic engines. The full output was byte-identical
to the earlier result, with SHA-256
b0e66a7335579632a5a51ef7d3611971ccf8395c51c2bd357d635efa66c3fc05.
The two dyadic and two triadic precisions agree.
The exact norm identity and the three residual matrices
were also recomputed separately in JavaScript using
the fetched compact certificate and committed local bases.
The Python source and compact result have the exact Git
blob hashes of the executed and saved files.

The second check independently verifies the polynomial
identity and linear algebra, not the underlying local-field
engine. The local arithmetic replay uses that engine.
No new GP output or class-rank certificate has been received.
All four global target/twist pairs remain open. The user's
Mac BNF and counterexample-search processes are untouched.
