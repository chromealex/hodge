import json, tempfile, random, math
from pathlib import Path
import sympy as sp
from convert32 import *
from localize31 import localize, intersect

def run():
    v,s=sp.symbols('v s');delta=(v+2)**2+4
    f=sp.Poly.from_list(F,v).as_expr()
    T=sp.Poly(sp.resultant(f,s**4+5*delta*s**2+13*delta**2,v),s)
    cs=list(map(int,T.all_coeffs()[::-1]));ps=powers();p=check_polynomial(cs,ps)
    # Independently solve the linear basis change for the actual global reference.
    ref=json.loads(Path('reference31.json').read_text())['products'][0]
    b=[0]*56
    for a,i,j,k in ref['factors'][0]['terms']:b[i+14*j+28*k]=a
    # DomainMatrix solves over Z, keeping a single rational denominator.
    A=sp.polys.matrices.DomainMatrix.from_Matrix(sp.Matrix(ps[:56]).T).convert_to(sp.ZZ)
    B=sp.polys.matrices.DomainMatrix.from_Matrix(sp.Matrix(b)).convert_to(sp.ZZ)
    num,den=A.solve_den(B);coeff=list(map(int,num.to_Matrix()));den=int(den)
    require([sum(c*t[i] for c,t in zip(coeff,ps)) for i in range(56)]==[den*x for x in b],'reference conversion')
    # The converter intentionally removes only rational common factors.
    got=convert(coeff,ps);vec=[0]*56
    for a,i,j,k in got:vec[i+14*j+28*k]=int(a)
    require(vec==b or vec==[-x for x in b],'roundtrip primitive')
    # Check multiplication against polynomial multiplication mod the resultant.
    rng=random.Random(3201);checks=0
    for _ in range(20):
        ca=[rng.randint(-5,5) for i in range(56)];cb=[rng.randint(-5,5) for i in range(56)]
        av=[sum(c*t[i] for c,t in zip(ca,ps)) for i in range(56)];bv=[sum(c*t[i] for c,t in zip(cb,ps)) for i in range(56)]
        ab=sp.rem(sp.Poly.from_list(ca[::-1],s)*sp.Poly.from_list(cb[::-1],s),T)
        out=[int(ab.nth(i)) for i in range(56)]
        require(mul(av,bv)==[sum(c*t[i] for c,t in zip(out,ps)) for i in range(56)],'multiplication');checks+=1
    # Fixture is synthetic GP wire format, not a real BNF export. Reference support
    # follows from its rational divisor in Stage 31, not from these marker strings.
    lines=['BEAL32_POLY '+json.dumps(cs),'BEAL32_BEGIN 1','BEAL32_UNIT [1,1]','BEAL32_FACTOR '+json.dumps([1,coeff]),'BEAL32_SUPPORTED 1','BEAL32_DONE 1']
    with tempfile.TemporaryDirectory() as d:
        fn=Path(d)/'data';fn.write_text('\n'.join(lines)+'\n');products=parse(fn,ps)['products']
        bad=[lines[:-1], [x for x in lines if not x.startswith('BEAL32_SUPPORTED')], lines[:3]+['BEAL32_FACTOR [1,[0]]']+lines[4:], [lines[0].replace('BEAL32_POLY','BEAL32_BAD')]+lines[1:],lines[:-1]+['BEAL32_DONE 2'],lines[:3]+['BEAL32_FACTOR [1,[1.5]]']+lines[4:]]
        for case in bad:
            fn.write_text('\n'.join(case)+'\n')
            try:parse(fn,ps)
            except ValueError:pass
            else:raise ValueError('malformed export accepted')
    loc=localize(products);old=localize([ref]); replay=localize(products,(28,34,34))
    keys=['atDegree2','at32','at61'];require(all(loc[k]==old[k]==replay[k] for k in keys),'local roundtrip')
    def read(n):return json.loads(Path('results',n).read_text())
    bases=[read('local28-independent.json')['rref'],read('local29-summary.json')['rows'],read('local30-summary.json')['rows']]
    result=intersect(loc,bases);require(result['constraintRank']==0,'reference should satisfy local images')
    return {'status':'PASS','degree':56,'independencePrime':p,'multiplicationChecks':checks,'negativeExportControls':len(bad),'referenceRoundtrip':True,'referenceLocalBlocks':{k:loc[k][0] for k in keys},'higherPrecisionReplay':True,'gpDriverExecuted':False,'newSupportedClasses':0,'globalObstructionRankLowerBound':0}
if __name__=='__main__': print(json.dumps(run(),indent=2))
