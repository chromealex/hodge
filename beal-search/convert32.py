"""Exact absolute s-power-basis -> explicit tower conversion for 864b1."""
import argparse, json, math, re
from fractions import Fraction
from pathlib import Path

F=[1,12,78,312,819,1248,494,-2340,-4719,-2392,4212,4992,-208,11904,-14400]
N=14

def require(ok,message):
    if not ok: raise ValueError(message)

def integer(x):
    require(type(x)==int or (isinstance(x,str) and re.fullmatch(r"[+-]?[0-9]+",x)), "exact integer required")
    return int(x)

def mul_v(a,b,f=F):
    c=[0]*(2*N-1)
    for i,x in enumerate(a):
        if x:
            for j,y in enumerate(b):c[i+j]+=x*y
    for k in range(2*N-2,N-1,-1):
        for j,t in enumerate(f[1:],1):c[k-j]-=c[k]*t
    return c[:N]

def mul_m(a,b,f=F):
    x,y=a[:N],a[N:]; u,v=b[:N],b[N:]
    xu,yv,xv,yu=mul_v(x,u,f),mul_v(y,v,f),mul_v(x,v,f),mul_v(y,u,f)
    return [i-j for i,j in zip(xu,yv)]+[i+j-k for i,j,k in zip(xv,yu,yv)]

RAD=[-8,-4,-1]+[0]*11+[24,12,3]+[0]*11

def mul(a,b,f=F):
    x,y=a[:28],a[28:];u,v=b[:28],b[28:]
    r=mul_m(x,u,f);s=mul_m(mul_m(y,v,f),RAD,f)
    return [i+j for i,j in zip(r,s)]+[i+j for i,j in zip(mul_m(x,v,f),mul_m(y,u,f))]

def powers(f=F):
    a=[1]+[0]*55; out=[]
    for _ in range(57):
        out.append(a);a=mul_m(a[28:],RAD,f)+a[:28]
    return out

def convert(coeff,ps):
    require(isinstance(coeff,list) and 0<len(coeff)<=56,'invalid s-power polynomial')
    coeff=list(map(integer,coeff))
    a=[sum(c*p[i] for c,p in zip(coeff,ps)) for i in range(56)]
    d=math.gcd(*a);require(d>0,'zero polynomial')
    # Scalar rational multiples disappear in anti-norm; primitive integral form.
    a=[x//d for x in a]
    return [[str(x),i%14,(i//14)%2,i//28] for i,x in enumerate(a) if x]

def check_polynomial(coeff,ps):
    a=list(map(integer,coeff));require(len(a)==57 and a[-1]==1,'absolute polynomial shape')
    require(all(sum(c*p[i] for c,p in zip(a,ps))==0 for i in range(56)),'absolute polynomial not satisfied by tower s')
    # independence of s^0,...,s^55 is enough to identify this monic polynomial.
    for p in (5,7,11,17,19,23,29,31):
        M=[[ps[j][i]%p for j in range(56)] for i in range(56)];k=0
        for j in range(56):
            i=next((i for i in range(k,56) if M[i][j]),None)
            if i is None:continue
            M[k],M[i]=M[i],M[k];u=pow(M[k][j],-1,p)
            M[k]=[x*u%p for x in M[k]]
            for l in range(k+1,56):
                c=M[l][j];M[l]=[(x-c*y)%p for x,y in zip(M[l],M[k])]
            k+=1
        if k==56:return p
    raise ValueError('no independence witness')

def parse(path,ps):
    """Strictly parse GP records; no eval. GP support assertion is not a proof by Python."""
    lines=Path(path).read_text().splitlines(); T=None; products=[]; cur=None; expected=None; closed=False
    for line in lines:
        if not line.startswith('BEAL32_'):continue
        require(not closed,'records after completion')
        k,sep,payload=line.partition(' ');require(sep==' ','record payload missing')
        x=json.loads(payload)
        if k=='BEAL32_POLY':
            require(T is None and not products and cur is None,'duplicate/misplaced polynomial');T=x;check_polynomial(T,ps)
        elif k=='BEAL32_BEGIN':
            require(T is not None and cur is None and expected is None,'duplicate begin');expected=x;require(type(expected)==int and expected>=1,'unit count')
        elif k=='BEAL32_UNIT':
            require(expected is not None and cur is None,'nested unit');require(isinstance(x,list) and len(x)==2 and type(x[0])==int and x[0]==len(products)+1 and type(x[1])==int and x[1]>=0,'unit id/count')
            cur={'name':f'gp-unit-{x[0]}','factors':[],'count':x[1]}
        elif k=='BEAL32_FACTOR':
            require(cur is not None and isinstance(x,list) and len(x)==2,'factor outside unit');e,cs=x
            require(type(e)==int,'integer exponent required');terms=convert(cs,ps)
            cur['factors'].append({'exp':e,'terms':terms})
        elif k=='BEAL32_SUPPORTED':
            require(cur is not None and type(x)==int and x==len(products)+1 and cur.pop('count')==len(cur['factors']),'support/count marker');products.append(cur);cur=None
        elif k=='BEAL32_DONE':
            require(cur is None and expected is not None and type(x)==int and x==expected==len(products),'incomplete export');closed=True
        else:raise ValueError('unknown export record '+k)
    require(closed and T is not None,'missing complete export')
    return {'products':products,'supportProvenance':'GP checked support of original compact products; Python does not independently certify the GP ideal arithmetic or the BNF class group.'}

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('input');p.add_argument('output');a=p.parse_args()
    result=parse(a.input,powers());Path(a.output).write_text(json.dumps(result,indent=2)+'\n')
if __name__=='__main__':main()
