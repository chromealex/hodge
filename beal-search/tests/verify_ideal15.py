#!/usr/bin/env python3
"""Independent direct factorization audit of Stage 15."""
import hashlib
import json
from pathlib import Path
import sys
import warnings
import sympy as s
from sympy.utilities.exceptions import SymPyDeprecationWarning

warnings.filterwarnings('ignore', category=SymPyDeprecationWarning)

def verify(data):
    assert data['schema'] == 1 and data['bound'] == 5000
    x=s.symbols('x')
    P=x*x+3*x+9
    R=x**4+3*x**3+5*x*x-4*x-4
    rows=[]
    total=0
    targets=[('864a1',-216,1),('864b1',-13824,4),('864c1',1536,-2)]
    assert len(data['models'])==3
    for model,(name,j,a) in zip(data['models'],targets):
        assert (model['name'],model['j'])==(name,j)
        f=s.Poly(P*R**3-j*(x-1),x)
        assert f.eval(1)==13
        expected=s.Poly((x-1)**14 if a==1 else (x-1)*(x-a)**13,x,modulus=13)
        assert s.Poly(f,x,modulus=13)==expected
        assert f.eval(a)%13==0 and f.eval(a)%169!=0
        local=model['local13']
        assert int(local['a'])==a and int(local['fAtA'])==f.eval(a)
        assert local['valuation']==1
        assert local['mod13']==[int(c)%13 for c in f.all_coeffs()[::-1]]
        assert local['shifted']==[str(c) for c in f.shift(a).all_coeffs()[::-1]]
        assert local['places']==([{'e':14,'f':1}] if a==1 else [{'e':1,'f':1},{'e':13,'f':1}])
        res=[]
        for p in list(s.primerange(5,5001)):
            if p==13:
                continue
            factors=s.Poly(f,x,modulus=p).factor_list()[1]
            assert all(m==1 for _,m in factors)
            ds=sorted(g.degree() for g,m in factors)
            if p%13==1:
                condition=('12V_IS_13TH_POWER' if ds==[1]*14 else
                           '12V_IS_NOT_13TH_POWER' if ds==[1,13] else 'FORBIDDEN')
            else:
                o=int(s.n_order(p%13,13))
                condition=('NO_EXTRA_RESIDUE_CONDITION' if ds==[1,1]+[o]*(12//o)
                           else 'FORBIDDEN')
            res.append([p,ds,condition])
        assert model['rows']==[dict(p=p,degrees=ds,allowed=c!='FORBIDDEN',condition=c)
                               for p,ds,c in res]
        rows.append([name,res])
        total+=len(res)
    forbidden=sorted(set.intersection(*[{p for p,ds,c in r if c=='FORBIDDEN'}
                                        for _,r in rows]))
    assert data['universalForbidden']==forbidden
    raw=json.dumps(rows,separators=(',',':'),ensure_ascii=True)
    return dict(status='PASS',factorizations=total,local13_checks=3,
                sha256=hashlib.sha256(raw.encode()).hexdigest())

if __name__=='__main__':
    p=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent.parent/'results/ideal15.json'
    print(json.dumps(verify(json.loads(p.read_text())),indent=2))
