"""WW-11 (CR, cube-coordinate reduction) for the last sextic-sixfold component.
X: Fermat + c1 x0^2x1^2x2^2 + c2 x0^2x3^2x4x5 + c3 x4^3x5^3 + c4 x4^3x6^3 + c5 x5^3x6^3 (x7 free).
x6 enters only through v = x6^3, so X/mu3(x6) = {v^2 + v L + F = 0}, L = c4 x4^3 + c5 x5^3, and v' = v + L/2 gives
X/mu3(x6) = {v'^2 + F - L^2/4 = 0} = X'/mu3(x6), X' = {F - L^2/4 + x6^6 = 0} in the family S' (c4 = c5 = 0, x6 free).
Checks: (1) support of F - L^2/4 lies in S'; (2) all 16 classes have a6 = 3 (mu3(x6)-invariant);
(3) the 16 classes are closed under a -> a + 3e4 + 3e5 (the G_X-isotypic pairs on X').
Then run the standard pipeline on S' (close_pieces, hard_cases, lvkn_run, fp_check, fp_sanity): see last_component.sh."""
import gzip, sympy as sp
x = sp.symbols('x0:8'); c = sp.symbols('c1:6')
F = sum(xi**6 for i, xi in enumerate(x) if i != 6) + c[0]*x[0]**2*x[1]**2*x[2]**2 + c[1]*x[0]**2*x[3]**2*x[4]*x[5] + c[2]*x[4]**3*x[5]**3
L = c[3]*x[4]**3 + c[4]*x[5]**3; v = sp.Symbol('v')
X = F + x[6]**6 + c[3]*x[4]**3*x[6]**3 + c[4]*x[5]**3*x[6]**3
assert sp.expand(X.subs(x[6]**3, v) - ((v + L/2)**2 + F - L**2/4)) == 0
Sp = {(0,)*i + (6,) + (0,)*(7-i) for i in range(8)} | {(2,2,2,0,0,0,0,0), (2,0,0,2,1,1,0,0), (0,0,0,0,3,3,0,0)}
supp = {tuple(m) for m in sp.Poly(sp.expand(F - L**2/4), *x).monoms()}
assert supp <= Sp, supp - Sp
line = gzip.open('residual_after_lvkn_d6_n8.txt.gz', 'rt').read().split(' : ')[1].split()
A = {tuple(int(ch) for ch in w) for w in line}
assert len(A) == 16 and all(a[6] == 3 for a in A)
assert all(tuple((a[i] + 3) % 6 if i in (4, 5) else a[i] for i in range(8)) in A for a in A)
open('/tmp/sprime.txt', 'w').write('22200000 20021100 00003300 : ' + ' '.join(line) + '\n')
print('CR identity ok; support of F - L^2/4 in S\'; 16 classes a6=3, closed under +3e4+3e5; wrote /tmp/sprime.txt')
