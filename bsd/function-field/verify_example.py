"""Exact checks for E_{c,w}: y^2 = x^3 + A(t^2) x + B(t^2) over F_p(t),
A = s w^2 - 1 - c^2, B = c^2 (s = t^2), points P=(0,c(t^2)), Q=(1, t w(t^2))."""
import cypari2, sys
pari=cypari2.Pari()
c=pari(sys.argv[1]); w=pari(sys.argv[2])  # polynomials in s over Z
s=pari('s'); t=pari('t')
A=s*w**2-1-c**2; B=c**2
At=pari.subst(A,'s',t**2); Bt=pari.subst(B,'s',t**2)
P=[0, pari.subst(c,'s',t**2)]; Q=[1, t*pari.subst(w,'s',t**2)]
for name,(x,y) in [('P',P),('Q',Q)]:
    print(name,'on curve:', y**2-(x**3+At*x+Bt)==0)
print('deg A, deg B =',pari.poldegree(A),pari.poldegree(B))
def conds(p):
    m=pari(f'Mod(1,{p})')
    cp,wp,Ap=c*m,w*m,A*m
    r={'deg c=3':pari.poldegree(cp)==3,'c(0)!=0':pari.subst(cp,'s',0)!=0,
       '1+c(0)^2!=0':pari.subst(1+cp**2,'s',0)!=0,
       'gcd(c,sw^2-1)=1':pari.poldegree(pari.gcd(cp,s*wp**2-1))==0,
       'gcd(w,c^2-2)=1':pari.poldegree(pari.gcd(wp,cp**2-2))==0}
    return r
print('over Q:', conds(0) if False else 'see primes')
for p in [5,7,11,13,17,19,23]:
    r=conds(p); print(p, all(r.values()), {k:v for k,v in r.items() if not v})
# over Q: resultants
print('Res(c, s w^2-1) =', pari.polresultant(c, s*w**2-1), ' Res(w, c^2-2) =', pari.polresultant(w,c**2-2))
