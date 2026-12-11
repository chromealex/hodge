# exhaustive 2-adic twist signatures: x odd mod 2^14, j=1..16 (w=2^j*(1+2^14*u) ), compare with surviving forms
import cypari2, collections
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
DS=[-1,2,-2,3,-3,6,-6]
def sig2(a4,a6): return tuple(int(pari.elllocalred(pari.ellinit([0,0,0,a4*d*d,a6*d**3]),2)[0]) for d in DS)
M=2**14; res=collections.defaultdict(set)
for j in range(1,17):
    w=2**j*(1+M)
    for x in range(1,M,2):
        res[x%4].add(sig2(-6*w*x,2*(2*w**3+x**3)))
print({k:sorted(v) for k,v in res.items()})
