# exact c-values and image dimension for FOUND orbits from sym_search.py
import sys, ast, random
from sympy import Matrix, Rational, symbols, diff, simplify, nsimplify, prod
pairs=[(a,b) for a in range(5) for b in range(a+1,5)]
def ev(h,z):
    r=Rational(1)
    for (a,b),v in zip(pairs,h): r*= (z[a]-z[b])**v
    return r
random.seed(5)
for line in sys.stdin:
    if not line.startswith('FOUND'): continue
    ol=ast.literal_eval(line[6:].strip())
    confs=[[Rational(random.randint(-50,50),random.randint(1,30)) for _ in range(5)] for _ in range(9)]
    M=Matrix([[ev(h,z) for h in ol]+[1] for z in confs])
    ns=M.nullspace()
    if len(ns)!=1: print('kernel dim',len(ns)); continue
    k=ns[0]; a=[-k[i]/k[6] for i in range(6)]
    c=prod(a)
    # image dimension: affine chart z=(0,1,inf~large?,tau,t): use z0=0,z1=1,z2=X(param big),... compute Jacobian of log u wrt (tau,t) numerically with z2 fixed finite (PGL2 invariance)
    import sympy
    ta,tt=sympy.symbols('ta tt')
    z=[0,1,7,ta,tt]
    logs=[sum(v*sympy.log(z[a2]-z[b2]) for (a2,b2),v in zip(pairs,h)) for h in ol]
    J=Matrix([[diff(L,x) for x in (ta,tt)] for L in logs]).subs({ta:Rational(13,7),tt:Rational(-5,3)})
    print('c =',c,' w = 6^6 c =',c*6**6,' coeffs',a,' imagedim',J.rank())
