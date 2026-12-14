import sys; sys.path.insert(0,'../hodge-points/aesz')
from fractions import Fraction as Fr
from engine import Op, pari
from sympy import primerange
ops={l.split('|')[0]: l.strip().split('|')[2] for l in open('../hodge-points/aesz/aesz_ops.txt')}
op=Op([x.strip() for x in ops[sys.argv[1]].strip('[]').split(',')],sys.argv[1])
q=Fr(sys.argv[2])
for p in primerange(5,int(sys.argv[3])):
    if p in op.badp or op.lead.numerator%p==0 or q.denominator%p==0 or q.numerator%p==0: continue
    try: E=op.euler_all(p)
    except Exception as e: print(p,'err',e); continue
    t=q.numerator*pow(q.denominator,-1,p)%p
    v=E.get(t)
    if v is None: print(p,'none'); continue
    f=pari(f'factor(x^4+({v[0]})*x^3+({v[1]})*x^2+({v[2]})*x+{v[3]})')
    print(p,p%12,v[:4],f,flush=True)
