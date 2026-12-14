# Weierstrass models E_X(r) over Q(r): a_p(E_X(r)) == H_X(r) (truncated period mod p, centred) for all good r in F_p.
import sys, itertools, cypari2
sys.path.insert(0,'..')
from blocks import BLOCKS
from traces import hasse
from fractions import Fraction as Fr
pari=cypari2.Pari()
INF='inf'
def mob3(src,dst):
    # Mobius (a,b,c,d): x->(a x+b)/(c x+d) sending src[i]->dst[i]; points Fr or INF. via cross-ratio maps to (0,inf,1)
    def to01(p):  # matrix sending p0->0,p1->inf,p2->1
        p0,p1,p2=p
        def col(x): return (x,1) if x!=INF else (1,0)
        (a0,b0),(a1,b1),(a2,b2)=col(p0),col(p1),col(p2)
        # M(x)= (b0 x - a0)/(b1 x - a1) * k ; k so that p2->1
        num=(b0*a2-a0*b2); den=(b1*a2-a1*b2)
        k=Fr(den,1)/num
        return [[k*b0,-k*a0],[b1,-a1]]
    M=to01(src); N=to01(dst)
    # N^{-1} M
    (a,b),(c,d)=N; det=a*d-b*c; Ni=[[d/det,-b/det],[-c/det,a/det]]
    R=[[Ni[0][0]*M[0][0]+Ni[0][1]*M[1][0], Ni[0][0]*M[0][1]+Ni[0][1]*M[1][1]],
       [Ni[1][0]*M[0][0]+Ni[1][1]*M[1][0], Ni[1][0]*M[0][1]+Ni[1][1]*M[1][1]]]
    return R
def app(R,x):
    (a,b),(c,d)=R
    if x==INF: return Fr(a)/c if c!=0 else INF
    den=c*x+d
    return (a*x+b)/den if den!=0 else INF
FAMS={'G16':("[1-c,-(c+c^2),-(c+c^2),0,0]",[Fr(0),INF,Fr(-1),Fr(-1,9)]),
      'G15':("[1-c,-c,-c,0,0]",None)}
def sings(X):
    a,b,c=BLOCKS[X]
    import sympy as sp
    s=sp.Symbol('s'); rts=[Fr(int(sp.numer(r)),int(sp.denom(r))) for r in sp.solve(1-a*s+c*s*s,s)]
    return [Fr(0),INF]+rts
def test(X,ainv,R,d,ps=(13,17,19,23,29,31)):
    for p in ps:
        H=hasse(BLOCKS[X],p)
        for r in range(1,p):
            c=app(R,Fr(r))
            if c==INF: continue
            try:
                E=pari(f"ellinit(subst({ainv},c,{c.numerator}/{c.denominator}),{p})")
                if len(E)==0: continue
                ap=int(pari.ellap(E))*int(pari.kronecker(d,p))
            except cypari2.PariError: continue
            if H[r]==0: continue
            if ap!=H[r]: return False
    return True
if __name__=='__main__':
    for X in sys.argv[1:]:
        S=sings(X); ainv,C=FAMS['G16']
        for perm in itertools.permutations(range(4)):
            dst=[C[i] for i in perm]
            R=mob3(S[:3],dst[:3])
            if app(R,S[3])!=dst[3]: continue
            for d in (1,-1,2,-2,3,-3,6,-6):
                if test(X,ainv,R,d): print(X,'G16 map',R,'twist',d)
