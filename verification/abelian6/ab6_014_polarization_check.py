"""AB6-014: for each N=5 family that is non-split for the standard polarization, find a totally positive
lambda = x + y sqrt(d_F) in F with -det * N(lambda)^3 a norm from K (=> split for E_lambda). Result: lambda = 3+sqrt3 for all 19."""
import sys, re; sys.path.insert(0, '.')
from ab6_012_kita_yoshida_N import is_norm
import sympy as sp
D = {'Q(i)': -1, 'Q(sqrt-2)': -2, 'Q(sqrt-3)': -3}
cnt = 0
for line in open('ab6_014_five_points_output.txt'):
    m = re.match(r'n=\s*(\d+) a=\(([^)]*)\) K=(\S+).*KY det=(-?\d+) (\S+)', line)
    if not m or m.group(5) != 'NON-SPLIT': continue
    n = int(m.group(1)); dK = D[m.group(3)]; det = int(m.group(4)); dF = 2 if n == 8 else 3
    found = next(((x, y, x*x - dF*y*y) for x in range(1, 40) for y in range(0, 20)
                  if x*x - dF*y*y > 0 and is_norm(sp.Rational(-det) * (x*x - dF*y*y)**3, dK)), None)
    assert found; cnt += 1
    print(n, m.group(2), m.group(3), det, 'lambda = %d + %d sqrt%d, N = %d' % (found[0], found[1], dF, found[2]))
print(cnt, 'non-split (standard polarization) families, all split for a suitable polarization')
