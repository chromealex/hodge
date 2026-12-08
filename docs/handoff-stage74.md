# HODGE — handoff, stages 73–74: squareclass-conditioned height bounds

Base: b85724dbe8bc415c1807ac9e3a1ce3f303b7e811.
Source: 5e2965dfebd30a6897b020e2c258f7e0ab555146.
Tests: 05f507aa4dbd323a6a3eb5e83108a6ff773b602c.

## 1. A third simultaneous rational ratio

Assume the stage-36 period/basis identification and the stage-70 real fixed-space theorem. In the integral cycle coordinates c=(a,2b,2b-d,b,d), put

    F(a,b,d)=a^2-2ab+3b^2-2bd-13d^2,
    N=F/3.

The positive spin norm N is a rational square in the split case. More generally, if N=D*u^2 for a prescribed positive squarefree integer D and u rational, then 3D*u^2 is an integer. In reduced form u=m/n, this implies n^2 divides 3D. Hence n=1 unless 3 divides D, in which case n divides 3. Set g=3 if 3 divides D and g=1 otherwise. Then g*u is integral.

On the a=1 projective chart the positive extra ratio is

    w = g*sqrt(N(1,b/a,d/a)/D).

One may replace an integral representative by its negative so a>0, and choose u positive. The three ratios b/a,d/a,w thus have common integer denominator a, with integer numerators b,d,g*u. Outward-rounded interval multiplication and addition bound N; integer square roots of scaled fractions bound w. No transcendence or numerical independence assumption is used.

For rounding scale T and rounded numerators A_i, the hypothetical integer representative gives a nonzero vector (a,A_1*a-T*b,A_2*a-T*d,A_3*a-T*g*u) in the four-dimensional lattice of stage 68. Its squared length is at most H^2*(1+sum e_i^2) whenever the height of c is at most H. Only the bound on |a| is needed; no separate bound on the extra numerator is needed. The stage-68 exact shortest-vector method therefore proves the corresponding finite height exclusion.

## 2. Numerical witnesses from saved intervals

The exact stage-72 endpoint strings were loaded as rational numbers in independent Python calculations. Both earlier general height witnesses, including their shortest squared norms (first fiber) and heights (both fibers), were reproduced. The new lattice basis changes were verified to be unimodular in the independent replay. Selected scales and certified bounds:

| z | D | scale T | excluded integer height |
|---|---:|---|---:|
| 1331/8 | 1 | 2*10^91 | 33173735207144006311692175658840908673387459181808287496751249152611 |
| 125/27 | 1 | 7*10^96 | 1563714464046836340096500263607796062389924950182739584342406718515515134 |
| 1331/8 | 10 | 7*10^91 | 77394506513994766219136540323351257444799767829211816117649385637078 |
| 125/27 | 10 | 7*10^97 | 1843493412637033360464613181999695898143762375004918938413981202454367260 |
| 1331/8 | 33 | 3*10^91 | 38395663682832175034554536152292307662317691637010720572968313712104 |
| 125/27 | 33 | 3*10^97 | 1700149787076835444071087165626776443479574300149890377804323902867982451 |

The split-case gains over stage 72 are approximately 1.3176e7 and 6.8113e7 respectively. These are conditional finite bounds, not unrestricted exclusions. The D=10 and D=33 calculations only concern prescribed field candidates; the parameter fields do not determine the Hodge endomorphism field. The general height bounds remain those of stage 72. Selected scales are witnesses, not a proof of globally optimal lattice parameters.

## 3. Why the norm form alone cannot yield an upper height bound

The rational invertible transformation

    (a,b,d)^T = M*(x,y,z)^T,
    M=[[5,1,5],[2,-2,5],[1,-1,1]]

has determinant 18 and satisfies

    M^T*G*M = [[0,18,0],[18,0,0],[0,0,27]],
    G=[[1,-1,0],[-1,3,-1],[0,-1,-13]].

Thus F=36*x*y+27*z^2, or N=12*x*y+9*z^2. In particular every rational value is represented (choose x=1,z=0). More strongly, for every positive rational squareclass D the rational directions of that class are dense in the positive real norm region. Indeed, near any point of that region with x nonzero, approximate x,z and the positive square root of N/D by rational x',z',u', and set

    y'=(D*u'^2-9*z'^2)/(12*x').

This is rational and converges to y. Points with x=0 are limits of points with x nonzero in the same open positive region. The constructed points have norm D times a nonzero rational square, and clearing denominators preserves that squareclass. Passing to projective directions preserves density. Only finitely many primitive integral vectors have bounded coordinate height, so every nonempty open region of positive-norm projective directions contains such vectors of arbitrarily large height, even for D=1.

Consequently neither the form alone, nor any finite-width real enclosure with nonempty interior in the projective positive region, can provide an a priori upper height bound or eliminate a prescribed squareclass completely. This argument does not say that the exact period direction is rational, nor that other geometric or arithmetic constraints cannot give a height bound. It identifies why the present norm-based method has a finite-height limitation.

## 4. Verification

Independent exact Python computations checked:
- the matrix transformation and determinant;
- both stage-72 height replays;
- the six new shortest-vector height witnesses and the unimodular basis transformations;
- outward square-root enclosure, integral multiplier at D=3, and a known split rational direction that must not be excluded.

The committed module uses the existing repository spin_height implementation for lattice reduction and strengthening. The calculations in this stage used independently reconstructed Fraction-based lattice routines in an interpreter rather than a full checkout; the five committed unittest methods and the integrated CLI were not executed as a repository suite. A wider exploratory scale/class search hit the interpreter time limit; the six selected witnesses above were completed separately. There is no new analytic period integration or full regression/CI result. The saved stage-72 intervals retain their original mathematical and computational qualifications.

Reproduce from repository root:

    python3 spin_squareclass.py
    python3 spin_squareclass.py --classes 1
    python3 -m unittest discover -s tests -p test_spin_squareclass.py -v

## Next steps

Seek arithmetic restrictions on the exact Hodge direction beyond its real norm and prescribed squareclass, such as a genuinely justified comparison of rational Hodge endomorphisms with arithmetic endomorphisms or an effective theorem on special Hodge loci. A general height upper bound is not established. No new exact Hodge rank or proof of the Hodge conjecture.
