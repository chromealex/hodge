import sympy as sp
from blocks import BLOCKS, coeffs
from guessop import guess
from exponents import to_D, exps_at
th=sp.symbols('theta'); z=sp.symbols('z')
names='ABCDEF'
r={'A':-2,'B':-1,'C':-3,'D':-1,'E':-2,'F':-6}
for i,X in enumerate(names):
  for Y in names[i:]:
    uX=coeffs(BLOCKS[X],160); uY=coeffs(BLOCKS[Y],160); a=[int(uX[n]*uY[n]) for n in range(160)]
    for J in range(1,9):
        ns=guess(a,J,4,20)
        if ns: break
    v=ns[0]; P=[sum(v[j*5+d]*th**d for d in range(5)) for j in range(J+1)]
    c=to_D(P)
    fp=sp.sqrt(sp.Rational(1,BLOCKS[X][2]*BLOCKS[Y][2]))
    res=[]
    for t0 in (fp,-fp):
        ind,ex=exps_at(c,t0); res.append((t0,ex))
    rr=r[X]*r[Y]; sq=sp.sqrt(rr)
    print(X+'*'+Y, 'r=',rr, 'square' if sq.is_rational else 'Q(sqrt%d)'%sp.sqf_part(rr) if False else ('sq' if sq.is_rational else 'nonsq'), res, flush=True)
