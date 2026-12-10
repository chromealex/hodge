"""Check arithmetic of the exact bound and optionally validate GP log markers.
A log parser is not an independent class group computation.
"""
import math,re,sys,json
from fractions import Fraction
D=675**5*11**12
pi_lower=Fraction(31415926535,10**10)
factor=(4/pi_lower)**5*Fraction(math.factorial(15),15**15)
bound=209554438
assert factor**2*D < bound**2
assert math.isqrt(bound-1)==14475
assert 593**3<bound<594**3
assert 46**5<bound<47**5
out={"status":"PASS","discriminant":-D,"minkowski_integer_norm_upper":bound-1}
if len(sys.argv)>1:
    log=open(sys.argv[1]).read()
    assert re.search(r"^AR96_TARGET 15\s*$",log,re.M)
    assert re.search(rf"^AR96_FIELD_DISCRIMINANT {-D}\s*$",log,re.M)
    assert re.search(r"^CLASS_GROUP_QUOTIENT_CERTIFIED 1\s*$",log,re.M)
    assert re.search(r"^AR96_COMPLETE\s*$",log,re.M)
    rows=re.findall(r"^AR96_CERTIFIED_11_RANK_UPPER (\d+)\s*$",log,re.M)
    assert len(rows)==1
    e=int(rows[0]); r=7+2*e
    out.update(e_upper=e,rank_upper=r,point_upper=242*(r+1) if r<=14 else None)
print(json.dumps(out))
