"""Rigorous (ball arithmetic, python-flint/Arb) enclosure of L(U,2), CONDITIONAL on the functional equation
Lambda(s) = N^{s/2} Gamma_C(s) Gamma_C(s-1) L(U,s) = +Lambda(4-s), N = 2^10 19^4 (CC-7), which follows from modularity
of rho (R5) + Link (LK) + the local factors used in CC-7.
Lambda(2) = 2 sum_n a_n F(n),  F(n) = 16 pi K_2(2 sqrt(y_n)) / y_n,  y_n = 4 pi^2 n / sqrt(N)   (closed form:
  (1/2 pi i) int G(s) y^{-s} ds/(s-2) = y^{-2} int_y^oo 2 t^{1/2} K_1(2 sqrt t) dt,  int_a^oo u^2 K_1 = a^2 K_2(a)).
gamma(2) = 4N/(2 pi)^3.  Tail n > M: |a_n| <= d_4(n) n^{3/2} <= 8 n^3 (Deligne, d_4 <= d^3, d(n) <= 2 sqrt n),
K_2(x) <= C0 e^{-x}/sqrt(x) for x >= x0 (sqrt(x) e^x K_nu(x) decreasing for nu > 1/2), integral comparison.
usage: python3 lcert.py M"""
import sys, os
M = int(sys.argv[1]) if len(sys.argv) > 1 else 120000
here = os.path.abspath(os.path.dirname(__file__)); D = os.path.join(here, '../beilinson-5-3/data')
os.chdir(os.path.join(here, '../common-conjectures'))
for i in range(4):
    if not os.path.exists('u_fast_b53_%d.txt' % i): os.symlink(f'{D}/u_part{i}.txt', 'u_fast_b53_%d.txt' % i)
sys.argv = [sys.argv[0], '64']
exec(open('lfun_search19_4.py').read().split("\nif __name__ == ")[0])
assert M <= PMAXDATA, (M, PMAXDATA)
o = {'kd': {p: kron(30, p) for p in U}, 'eps': lambda p: -1, 'L': M,
     'bad': {2: [1], 3: [1, 4, 39, 108, 729], 5: [1, 0, 250, 0, 15625], 7: [1, 0, 245, 0, 7**6], 19: [1]}}
a = coeffs(o)                       # exact integers a_1..a_M
print('a_1..a_10', a[:10], ' a_17', a[16], ' a_25', a[24], ' a_27', a[26], flush=True)
from flint import arb, ctx
ctx.prec = 200
N = arb(2**10 * 19**4); pi = arb.pi(); sN = N.sqrt()
S = arb(0)
for n in range(1, M + 1):
    if a[n-1] == 0: continue
    y = 4 * pi**2 * n / sN
    S += a[n-1] * (2 * y.sqrt()).bessel_k(2) / y
Lam = 2 * 16 * pi * S
gam = 4 * N / (2 * pi)**3
# tail
c = 4 * pi / N.root(4)              # x_n = 2 sqrt(y_n) = c sqrt(n)
x0 = c * arb(M).sqrt()
C0 = x0.sqrt() * x0.exp() * x0.bessel_k(2)
# |term_n| <= 8 n^3 * C0 e^{-c sqrt n} (c sqrt n)^{-1/2} / (c^2 n /4) = (32 C0 / c^{2.5}) n^{1.75} e^{-c sqrt n}
# decreasing in n for c sqrt n > 3.5; sum_{n>M} <= int_M^oo = (32 C0/c^{2.5}) * 2 c^{-5.5} Gamma(5.5, c sqrt M)
X = x0; s = arb(5.5)
assert float(X.mid()) > 2 * 4.5 and float(X.mid()) > 3.5
Ginc = 2 * X**(s - 1) * (-X).exp()   # Gamma(s,X) <= 2 X^{s-1} e^{-X} for X >= 2(s-1)
tail = 2 * 16 * pi * (32 * C0 / c**2.5) * 2 * c**(-5.5) * Ginc
L2 = (Lam + arb(0, tail)) / gam
print('M =', M, ' x0 =', X.mid(), ' tail(Lambda) <=', tail.mid())
print('L(U,2) in', L2.str(radius=True), flush=True)
print('nonzero:', not L2.contains(0))
