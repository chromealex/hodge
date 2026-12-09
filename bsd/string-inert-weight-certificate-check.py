# Exact rational checks for the analytic weight certificate (not actual L-values).
from fractions import Fraction as F
import json
import sympy as s
j=s.symbols('j')
fall=lambda n:s.sympify(s.prod(j-i for i in range(n)))
assert [s.expand(fall(n)).coeff(j,2) for n in range(5)]==[0,0,1,-3,11]
weights=[F(35,24),F(-104,24),F(114,24),F(-56,24),F(11,24)]
assert [sum(w*k**n for k,w in enumerate(weights)) for n in range(5)]==[0,0,1,0,0]
assert F(2,3)-F(1,24)>=F(1,2)
assert F(2,3)-F(5,42)==F(23,42)
assert F(1,8)-F(5,42)==F(1,168)
for l in (5,6):
    assert F(2*l,3)-F(1,24)>3
assert F(2*(6-1),3)-F(1,24)>3
checks=0
for p in (7,11,19,23,31,43):
    mod=p**4
    for n in range(13):
        c=p**((n+1)//2)
        if n==4: c=p**3
        if n in (5,6): c=p**4
        coeff=int(s.expand(fall(n)).coeff(j,2))*c
        values=[int(fall(n).subs(j,k))*c for k in range(5)]
        extracted=sum(w*v for w,v in zip(weights,values))
        diff=extracted-coeff
        assert diff.numerator%mod==0 and diff.denominator%p!=0
        checks+=1
rows=0
for p in (7,11,19,23,31,43,103):
    for l in range(1,201):
        for h in range((l+1)//p+1):
            v=0; z=h
            while z: z//=p; v+=z
            lower=F((3*p-5)*(l-h)-1,4*(p-1))-v
            assert lower>=F(l,2)
            if l>=5: assert lower>3
            rows+=1
print(json.dumps({'status':'PASS_EXACT_INERT_WEIGHT_CERTIFICATE_MODEL','extraction_checks':checks,'valuation_sanity_rows':rows,'actual_critical_L_values_computed':0,'new_primary_closures':0}))
