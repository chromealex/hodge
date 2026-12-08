"""Localize compact anti-norm products in the established Stage 28–30 coordinates.
Input factors are integral tower polynomials in (v,omega,s). Clear any rational
scalar denominators first: they cancel in a(s)/a(-s). Global S-support must be
proved independently; this module does not certify it.
"""
import argparse, json, runpy
from pathlib import Path

HERE=Path(__file__).resolve().parent

def require(ok,message):
    if not ok: raise ValueError(message)

def rref(rows, width):
    a=[[int(x)%3 for x in r] for r in rows]
    require(all(len(r)==width for r in a),'row width')
    piv=[];k=0
    for j in range(width):
        i=next((i for i in range(k,len(a)) if a[i][j]),None)
        if i is None:continue
        a[i],a[k]=a[k],a[i]
        a[k]=[x*pow(a[k][j],-1,3)%3 for x in a[k]]
        for i in range(len(a)):
            if i!=k:
                c=a[i][j];a[i]=[(x-c*y)%3 for x,y in zip(a[i],a[k])]
        piv.append(j);k+=1
    return a[:k],piv

def residual(row,basis):
    a=list(row)
    for r in basis:
        j=next(i for i,x in enumerate(r) if x);c=a[j]
        a=[(x-c*y)%3 for x,y in zip(a,r)]
    return a

def callback(products):
    def evaluate(v,omega,s,one,zero,c,mul,add,sub,char,val,bound,e,cutoff):
        def powe(a,n):
            b=one
            while n:
                if n%2:b=mul(b,a)
                a=mul(a,a);n//=2
            return b
        def value(terms,sign):
            z=zero
            for a,i,j,k in terms:
                a,i,j,k=map(int,(a,i,j,k));require(min(i,j,k)>=0,'negative degree')
                b=mul(mul(powe(v,i),powe(omega,j)),powe(s,k))
                z=add(z,mul(c(a*(-1 if sign<0 and k%2 else 1)),b))
            return z
        rows=[];details=[]
        for product in products:
            row=[0]*(4 if e==2 else 14);factors=[]
            for f in product['factors']:
                exp=int(f['exp'])%3
                if not exp:continue
                a,b=value(f['terms'],1),value(f['terms'],-1)
                va,vb=val(a),val(b)
                # Conservative allowance for repeated uniformizer divisions in
                # the inherited engines and for the unit filtration digits.
                loss=e*(max(va,vb)+(cutoff-1 if e==6 else 0))
                require(bound-loss>=cutoff,'insufficient precision or zero factor')
                ca,cb=char(a),char(b)
                row=[(x+exp*(y-z))%3 for x,y,z in zip(row,ca,cb)]
                factors.append({'valuations':[va,vb],'remainingMargin':bound-loss,'coordinates':[list(ca),list(cb)],'exp':exp})
            rows.append(row);details.append(factors)
        return {'rows':rows,'details':details,'bound':bound}
    return evaluate

def localize(products,bits=(24,30,30)):
    cb=callback(products)
    a=runpy.run_path(str(HERE/'proof-local28.py'))['audit'](bits=bits[0],localizer=cb)
    b=runpy.run_path(str(HERE/'proof-local29.py'))['audit'](bits=bits[1],localizer=cb)
    c=runpy.run_path(str(HERE/'proof-local30.py'))['audit'](bits=bits[2],localizer=cb)
    return {'atDegree2':[x+y for x,y in zip(a[0]['rows'],a[1]['rows'])],'at32':b['rows'],'at61':c['rows'],'certificates':[a,b,c]}

def intersect(loc, bases):
    rows=[];widths=[8,14,14];keys=['atDegree2','at32','at61'];bases=[rref(b,w)[0] for b,w in zip(bases,widths)]
    for r in zip(*(loc[k] for k in keys)):
        rows.append(sum([residual(a,b) for a,b in zip(r,bases)],[]))
    rank=len(rref(rows,sum(widths))[1]);n=len(rows)
    # Kernel of row-combination map, via row reduction of its transpose.
    mt=[list(r) for r in zip(*rows)] if rows else []
    reduced,piv=rref(mt,n);free=[i for i in range(n) if i not in piv];ker=[]
    for f in free:
        u=[0]*n;u[f]=1
        for i,j in enumerate(piv):u[j]=-reduced[i][f]%3
        require(all(sum(u[i]*rows[i][j] for i in range(n))%3==0 for j in range(sum(widths))),'kernel certificate')
        ker.append(u)
    return {'constraintRank':rank,'coefficientKernelDimension':n-rank,'coefficientKernelBasis':ker,'constraintRows':rows,'note':'Coefficient kernel is not a Selmer dimension unless global generators form a certified basis; input support and independence must be established separately.'}

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('input',type=Path);p.add_argument('--results',type=Path,default=HERE/'results');p.add_argument('--out',type=Path);a=p.parse_args()
    products=json.loads(a.input.read_text())['products'];require(bool(products),'no products')
    loc=localize(products); replay=localize(products,(28,34,34))
    for k in ['atDegree2','at32','at61']:require(loc[k]==replay[k],'precision replay mismatch')
    def read(n):return json.loads((a.results/n).read_text())
    bases=[read('local28-independent.json')['rref'],read('local29-summary.json')['rows'],read('local30-summary.json')['rows']]
    out={'status':'PASS_LOCALIZATION','products':[x['name'] for x in products],'local':loc,'higherPrecisionReplay':True,'intersection':intersect(loc,bases)}
    s=json.dumps(out,indent=2)+'\n'
    if a.out:a.out.write_text(s)
    else:print(s,end='')
if __name__=='__main__':main()
