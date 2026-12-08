"""Sanity check of Prop. 5.2 (flatness) with Singular, over F_p.
For many t in F_p (including t = 0) and every branch of the parameter that lies in F_p,
checks that (A1,A2,A3) has the Hilbert series of a complete intersection of the given
degrees, i.e. is a regular sequence, and that the surface has the expected degree.
Requires the Singular binary. Run: python3 paper/check_flatness.py"""
import subprocess, random
p = 1009  # p = 1 mod 12: contains i, sqrt(-3), and 6th roots of unity
def sqrt_mod(a):
    return [x for x in range(p) if (x*x - a) % p == 0]
def roots(f):
    return [x for x in range(p) if f(x) % p == 0]
i0 = sqrt_mod(-1)[0]; e0 = sqrt_mod(-3)[0]
def fams(t):
    out = []
    for lam in roots(lambda l: l*l - 2*t*l + 1):
        out.append(('I', (2, 2, 3), ['x0^2+x1^2+x2^2', 'x3^2+x4^2+x5^2', f'x0*x1*x2-({lam})*x3*x4*x5']))
    for al in roots(lambda a: a**6 - 2*t**3*a**3 + 1):
        k = (-t*al) % p
        out.append(('II', (1, 3, 2), [f'x0-({al})*x1', f'x2^3+x3^3+({i0})*(x4^3+x5^3)', f'x2*x3+x4*x5+({k})*x1^2']))
    for r in roots(lambda r: r**3 - 3*t*t*r - 2):
        out.append(('C', (2, 2, 3), [f'x0^2-({r})*x1*x2', 'x3^2+x4^2+x5^2', f'x1^3+x2^3+({e0})*(x3*x4*x5-({t})*x0*x1*x2)']))
    return out
random.seed(1)
ts = [0] + random.sample(range(1, p), 60)
ts = [t for t in ts if pow(t, 6, p) != 1]
jobs, seen = [], {'I': 0, 'II': 0, 'C': 0}
for t in ts:
    for name, degs, eqs in fams(t):
        seen[name] += 1; jobs.append((name, t, degs, eqs))
script = 'LIB "elim.lib";\n' + f'ring R=({p}),(x0,x1,x2,x3,x4,x5),dp; option(redSB);\n'
for n, (name, t, degs, eqs) in enumerate(jobs):
    script += f'ideal I{n}={",".join(eqs)}; ideal G{n}=std(I{n}); print(string(dim(G{n}))+" "+string(mult(G{n}))+" "+string(size(reduce(sat(I{n},maxideal(1)),G{n}))));\n'
script += 'quit;\n'
out = subprocess.run(['Singular', '-q', '--no-rc'], input=script, capture_output=True, text=True).stdout.split('\n')
res = [l.split() for l in out if l.strip()]
assert len(res) == len(jobs), (len(res), len(jobs), out[:5])
for (name, t, degs, eqs), (dim, mult, satdiff) in zip(jobs, res):
    d = degs[0]*degs[1]*degs[2]
    # affine Krull dim 3 <=> codim 3 <=> regular sequence (CM ring); degree = product; saturated
    assert (dim, mult, satdiff) == ('3', str(d), '0'), (name, t, dim, mult, satdiff)
print(f'p={p}: {len(ts)} values of t (incl. 0), branches checked {seen}; all regular sequences, degrees 12/6/12, ideals saturated')
