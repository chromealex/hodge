"""Transfer from the alternate quartic L'=K(s+s') to L=K(s)."""
import argparse,json,math
from pathlib import Path
from convert32 import RAD,mul_m,mul,integer,require
from convert36 import POLYS

# s'^2=delta*(3*omega^2-1)=delta*(-4-3*omega)
RADP=[-32,-16,-4]+[0]*11+[-24,-12,-3]+[0]*11
ZERO=[0]*56
ONE=[1]+[0]*55

def add(a,b):return [x+y for x,y in zip(a,b)]
def neg(a):return [-x for x in a]
def sub(a,b):return add(a,neg(b))
def scale(a,k):return [x*k for x in a]
def flip(a):return a[:28]+neg(a[28:])
def muls(a,f):return mul_m(a[28:],RAD,f)+a[:28]
def mulrp(a,f):return mul_m(a[:28],RADP,f)+mul_m(a[28:],RADP,f)

def powers_alt(f):
    A,B=ONE,ZERO;out=[]
    for _ in range(57):
        out.append(A+B)
        A,B=add(muls(A,f),mulrp(B,f)),add(A,muls(B,f))
    return out

def linear(coeff,ps):
    return [sum(c*p[i] for c,p in zip(coeff,ps)) for i in range(len(ps[0]))]

def check_alt(coeff,ps):
    c=list(map(integer,coeff));require(len(c)==57 and c[-1]==1,'alternate polynomial shape')
    require(not any(linear(c,ps)),'wrong alternate defining polynomial')
    for p in (5,7,11,17,19,23,29,31):
        rows=[[a[i]%p for a in ps[:56]] for i in range(112)];k=0
        for j in range(56):
            i=next((i for i in range(k,112) if rows[i][j]),None)
            if i is None:continue
            rows[k],rows[i]=rows[i],rows[k];rows[k]=[x*pow(rows[k][j],-1,p)%p for x in rows[k]]
            for i in range(k+1,112):
                c0=rows[i][j];rows[i]=[(x-c0*y)%p for x,y in zip(rows[i],rows[k])]
            k+=1
        if k==56:return p
    raise ValueError('no alternate independence witness')

def norm_factor(coeff,ps,f):
    require(isinstance(coeff,list) and 0<len(coeff)<=56,'alternate power basis degree')
    t=linear(list(map(integer,coeff)),ps);A,B=t[:56],t[56:]
    h=sub(mul(A,A,f),mulrp(mul(B,B,f),f));g=math.gcd(*h)
    require(g>0,'zero transferred factor')
    # Rational scaling cancels in anti-norm; retain the exact primitive coefficients.
    return [[str(x//g),i%14,(i//14)%2,i//28] for i,x in enumerate(h) if x]

def parse_alt(model,path):
    f=POLYS[model];ps=powers_alt(f);products=[];cur=None;expected=None;closed=False;poly=False
    for line in Path(path).read_text().splitlines():
        if not line.startswith('BEAL32_'):continue
        require(not closed,'records after completion');k,sep,payload=line.partition(' ');require(sep==' ','record payload missing');x=json.loads(payload)
        if k=='BEAL32_POLY':
            require(not poly,'duplicate polynomial');check_alt(x,ps);poly=True
        elif k=='BEAL32_BEGIN':
            require(poly and expected is None and type(x)==int and x>0,'invalid begin');expected=x
        elif k=='BEAL32_UNIT':
            require(expected is not None and cur is None and isinstance(x,list) and len(x)==2 and type(x[0])==int and x[0]==len(products)+1 and type(x[1])==int and x[1]>=0,'unit id/count');cur={'name':f'alt-unit-{x[0]}','count':x[1],'factors':[]}
        elif k=='BEAL32_FACTOR':
            require(cur is not None and isinstance(x,list) and len(x)==2 and type(x[0])==int,'invalid factor');cur['factors'].append({'exp':x[0],'terms':norm_factor(x[1],ps,f)})
        elif k=='BEAL32_SUPPORTED':
            require(cur is not None and type(x)==int and x==len(products)+1 and cur.pop('count')==len(cur['factors']),'support/count marker');products.append(cur);cur=None
        elif k=='BEAL32_DONE':
            require(cur is None and type(x)==int and expected==x==len(products),'incomplete export');closed=True
        else:raise ValueError('unknown record '+k)
    require(closed and poly,'incomplete alternate export')
    return {'model':model,'products':products,'supportProvenance':'Requires actual supported alternate-field products. Norm transfer preserves support; parser does not certify GP support or class-group completeness.'}

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('model',choices=POLYS);p.add_argument('input');p.add_argument('output');a=p.parse_args();Path(a.output).write_text(json.dumps(parse_alt(a.model,a.input),indent=2)+'\n')
if __name__=='__main__':main()
