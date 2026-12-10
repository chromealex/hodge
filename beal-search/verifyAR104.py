"""Independent exact unit and residue verifier for AR104. No GP dependency."""
import ast, json, re, sys
from fractions import Fraction
from pathlib import Path
import sympy as sp

p=98473; xs=[47697,69744,79505]; z=43855; z3=2993
x=sp.symbols('x')
pol=sum(5**k*x**(30-3*k) for k in range(11))
assert sp.Poly(pol,x).is_irreducible
roots=[[X*pow(z,j,p)%p for j in range(1,11)] for X in xs]
assert sp.isprime(p) and len(set(sum(roots,[])))==30
assert all(int(pol.subs(x,w))%p==0 for w in sum(roots,[]))
assert [X*z3%p for X in xs]==xs[1:]+xs[:1]
logs={pow(z,i,p):i for i in range(11)}
assert len(logs)==11 and pow(z,11,p)==1
q=(p-1)//11
def log(v):
    assert v%p
    return logs[pow(v,q,p)]
u=1
for j in range(1,11):
    u=u*pow((1-z3*pow(z,j,p))*pow(1-z3*z3*pow(z,j,p),-1,p)%p,j,p)%p
assert log(u)==7

# Exact multiplication matrix in the primitive power basis. Integrality of
# characteristic polynomial plus unit constant term certifies each unit,
# independently of any GRH/unit completeness assumptions of bnfinit.
def charpoly(coeffs):
    f=list(map(sp.Rational,coeffs)); cols=[]
    pc=[int(sp.Poly(pol,x).nth(i)) for i in range(30)]
    for j in range(30):
        cols.append(f)
        lead=f[-1]
        f=[-lead*pc[0]]+[f[i-1]-lead*pc[i] for i in range(1,30)]
    return sp.Matrix(cols).T.charpoly().all_coeffs()
def evaluate(coeffs,w):
    out=0
    for v in reversed(coeffs):
        out=(out*w+v.numerator*pow(v.denominator,-1,p))%p
    return out
def process(coeffs):
    cp=charpoly(coeffs)
    assert len(cp)==31 and cp[0]==1
    assert all(v.q==1 for v in cp) and abs(cp[-1])==1
    if any(v.denominator%p==0 for v in coeffs):
        # Distinct roots mod p imply p does not divide the power-basis index,
        # so an actual integral unit cannot have such a denominator here.
        raise AssertionError("Unexpected p-denominator in integral unit")
    L=[sum(j*log(evaluate(coeffs,w)) for j,w in enumerate(row,1))%11 for row in roots]
    H=[(L[(i+1)%3]-L[(i+2)%3])%11 for i in range(3)]
    assert sum(H)%11==0
    return L,H,[int(v) for v in cp]

# Fixture: zeta = W / X; X=W^22/5^7, zeta=W^12/5^4 since W^11=X^11.
# W^12=X^12*zeta=5^4*zeta. This has weight one, not nine.
c=[Fraction(0)]*30;c[12]=Fraction(1,5**4)
assert process(c)[:2]==([0,0,0],[0,0,0])
if len(sys.argv)==1:
    print("AR104_SELFTEST_PASS");sys.exit()
logtext=Path(sys.argv[1]).read_text()
assert re.search(r"^AR104_EXPORT_COMPLETE\s*$",logtext,re.M)
assert re.search(r"^AR104_DISC -439775555700494081513671875\s*$",logtext,re.M) is None
assert re.search(r"^AR104_DISC "+str(-675**10*11**27)+r"\s*$",logtext,re.M)
assert re.search(r"^AR104_COUNT 14\s*$",logtext,re.M)
rows=re.findall(r"^AR104_UNIT (\d+) \[([^\]\n]+)\]\s*$",logtext,re.M)
assert [int(i) for i,_ in rows]==list(range(1,15))
witnesses=[]
for i,row in rows:
    cs=[Fraction(v.strip()) for v in row.split(',')]
    assert len(cs)==30
    L,H,cp=process(cs)
    print("AR104_CHECK",i,L,H,flush=True)
    if any(H):
        witness={"unit_index":int(i),"coefficients":[str(v) for v in cs],"charpoly":cp,"L":L,"H":H}
        witnesses.append(witness)
        print("AR104_WITNESS "+json.dumps(witness,separators=(',',':')),flush=True)
result={"status":"PASS","verified_units":14,"witness_count":len(witnesses),"localization_injective":bool(witnesses),"excluded_over_minus2":110 if witnesses else 0}
print("AR104_RESULT "+json.dumps(result),flush=True)
if len(sys.argv)>2:
    Path(sys.argv[2]).write_text(json.dumps({"result":result,"witnesses":witnesses},indent=2)+"\n")
