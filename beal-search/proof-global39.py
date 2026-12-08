"""One explicit ordinary-supported obstruction for 864a1 and 864b1.
Rebuild the dyadic components from the certified Stage 16 order;
check the exact norm identity and localize at both precisions.
"""
import argparse
import json
from pathlib import Path
import sympy as sp
import dyadic34
from local34 import Local
from convert36 import POLYS
from localize36 import localize, intersect, bases_for, require
from localize31 import rref, residual

HERE = Path(__file__).resolve().parent
TERMS = [[1,2,1,0],[2,1,1,0],[2,1,0,0],[4,0,1,0],[4,0,0,0],[1,1,0,1]]
PRODUCT = {'name':'R-relative-norm','factors':[{'exp':1,'terms':TERMS}]}
VALS = {'864a1':[[0],[0],[0,14]], '864b1':[[0,4],[0],[0]], '864c1':[[0,4],[0],[0]]}
JS = {'864a1':-216,'864b1':-13824,'864c1':1536}


def symbolic():
    v,w = sp.symbols('v w')
    P = v*v+3*v+9
    R = v**4+3*v**3+5*v*v-4*v-4
    delta = (v+2)**2+4
    A = w*v*v+2*(w+1)*v+4*(w+1)
    require(sp.rem(sp.expand(A*A-v*v*delta*(3*w-1)+4*w*R), w*w+w+1,w)==0,'relative norm identity')
    require(R.subs(v,1)==1,'R(1)')
    for model,f in POLYS.items():
        require(sp.Poly(P*R**3-JS[model]*(v-1),v).all_coeffs()==f,'defining polynomial')
        n=abs(JS[model])
        for p in (2,3):
            while n%p==0:n//=p
        require(n==1,'j support')
    return {'relativeNorm':'-4*omega*R(v)','RAt1':1,'definingPolynomialChecks':3,'normSupport':[2,3]}


def dyadic(order,bits):
    dyadic34.F=POLYS[order['name']]
    recs=dyadic34.local_fields(order,bits)
    require(len(recs)==5,'five M components')
    out=[]
    for rec in recs:
        L=Local(rec,bits)
        v,w=L.v,L.omega
        delta=L.add(L.sq(L.add(v,L.c(2))),L.c(4))
        rad=L.mul(delta,L.sub(L.scale(w,3),L.one))
        s,cert=L.sqrt(rad,prec=L.cut)
        entry={'atom':rec['atom'],'e':rec['e'],'f':rec['f'],'Kdegree':rec['kdegree'],'squareStatus':cert['status'],'radicandValuation':L.val(rad)}
        if s is None:
            require(cert['status'] in ('NONSQUARE_UNIT','NONSQUARE_ODD_VAL'),'undecided square class')
            if cert['status']=='NONSQUARE_UNIT':require(cert['counts'][-1]==0,'nonsquare witness')
            entry['squareCertificate']=cert
            # A fixes the unique place above a nonsplit M place, so the
            # valuations of h and A(h) are identical, not merely mod 3.
            entry['antiNormValuationMod3']=0
        else:
            require(cert['residual']>2*cert['derivative'],'strict root Hensel')
            A=L.add(L.add(L.mul(w,L.sq(v)),L.scale(L.mul(L.add(w,L.one),v),2)),L.scale(L.add(w,L.one),4))
            h=L.add(A,L.mul(v,s)); ah=L.sub(A,L.mul(v,s))
            va,vb=L.val(h),L.val(ah)
            # Integral expressions: the error in h or A(h) is no worse
            # than the radicand-root error and the coefficient precision.
            bound=min(cert['error'],L.cut)
            require(max(va,vb)<bound,'insufficient dyadic precision')
            rr=L.zero
            for c in [1,3,5,-4,-4]:rr=L.add(L.mul(rr,v),L.c(c))
            n=L.scale(L.mul(w,rr),-4)
            require(L.val(L.sub(L.mul(h,ah),n))>=bound,'local norm identity')
            require(va+vb==L.val(n),'valuation norm identity')
            entry.update({'squareCertificate':cert,'factorValuations':[va,vb],'normValuation':L.val(n),'antiNormValuationMod3':(va-vb)%3,'errorLowerBound':bound})
        out.append(entry)
    require(sum(q['squareStatus']=='SQUARE' for q in out)==2,'split component count')
    require(all(q['antiNormValuationMod3']==0 for q in out),'dyadic ordinary support')
    return recs,out


def run(order_path):
    orders=json.loads(Path(order_path).read_text())['models']
    require({o['name'] for o in orders}==set(POLYS),'model orders')
    result={'status':'PASS','symbolic':symbolic(),'models':{}}
    for order in orders:
        model=order['name']
        fields,d16=dyadic(order,16)
        replay_fields,d18=dyadic(order,18)
        for a,b in zip(fields,replay_fields):
            require(all(a[k]==b[k] for k in ('e','f','atom','kdegree','uniformizerBasisIndex')),'dyadic field replay')
            for k in ('v','g','idempotent'):require(a[k]==[x%65536 for x in b[k]],'dyadic coefficient replay')
        for a,b in zip(d16,d18):
            require(all(a[k]==b[k] for k in ('atom','squareStatus','antiNormValuationMod3','radicandValuation')),'dyadic square replay')
            if a['squareStatus']=='SQUARE':
                require(a['factorValuations']==b['factorValuations'] or a['factorValuations']==b['factorValuations'][::-1],'dyadic valuation replay')
        loc=localize(model,[PRODUCT]); replay=localize(model,[PRODUCT],(28,34,34))
        require(loc==replay,'triadic replay')
        rows=[b[0] for b in loc['blocks']]
        vals=[[row[j] for j in js] for row,js in zip(rows,VALS[model])]
        bases=bases_for(model)
        obs=[residual(row,rref(b,len(row))[0]) for row,b in zip(rows,bases)]
        it=intersect(model,loc,bases)
        require(it['constraintRank']==1 and any(any(r) for r in obs),'nonzero local obstruction')
        supported=not any(any(r) for r in vals)
        require(supported==(model!='864c1'),'ordinary support outcome')
        result['models'][model]={'dyadicPrimary':d16,'dyadicReplay':d18,'triadicRows':rows,'triadicValuations':vals,'obstructionResiduals':obs,'localObstructionRank':1,'ordinarySupportCertified':supported,'certifiedOrdinaryObstructionRankLowerBound':int(supported),'higherPrecisionReplay':True,'reason':('exact global norm identity and zero valuations at every prime modulo three' if supported else 'nonzero valuation in degree-six 3-adic completion; excluded from E0')}
    result['newCertifiedOrdinaryObstructions'] = sum(m['certifiedOrdinaryObstructionRankLowerBound'] for m in result['models'].values())
    result['classRankCertified']=False
    result['selmerTargetReached']=False
    return result

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--orders',type=Path,default=HERE/'results'/'order16.json')
    p.add_argument('--out',type=Path)
    a=p.parse_args();text=json.dumps(run(a.orders),indent=2)+'\n'
    if a.out:a.out.write_text(text)
    else:print(text,end='')
