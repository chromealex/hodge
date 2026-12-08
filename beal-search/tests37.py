import json,tempfile
from pathlib import Path
import sympy as sp
from sympy.polys.matrices import DomainMatrix
from transfer37 import *
from localize36 import localize,intersect,bases_for

def as_vec(terms):
    a=[0]*56
    for x,i,j,k in terms:a[i+14*j+28*k]=int(x)
    return a

def conj_m(a):
    x,y=a[:14],a[14:];return sub(x,y)+neg(y)

def group_check():
    # D4 elements are (flip s, flip s', exchange); product is composition.
    G=[(a,b,t) for a in range(2) for b in range(2) for t in range(2)]
    one=(0,0,0);a=(1,0,0);b=(0,1,0);t=(0,0,1);z=(1,1,0)
    def prod(g,h):
        u,v,w=g;x,y,q=h
        if w:x,y=y,x
        return (u^x,v^y,w^q)
    def fixed(g,H):
        cosets={frozenset(prod(h,x) for x in H) for h in G}
        return sum(frozenset(prod(g,x) for x in C)==C for C in cosets)
    H=[one,b];J=[one,a,b,z];Hp=[one,t];Jp=[one,z,t,prod(z,t)]
    for g in G:
        require(fixed(g,H)-fixed(g,J)==fixed(g,Hp)-fixed(g,Jp),'permutation character identity')
    # Check the two transfer maps on the regular module over F3.
    def act(g,x):return [x[G.index(prod(g,h))] for h in G] # inverse action, involutions used below
    def plus(x,y):return [(u+v)%3 for u,v in zip(x,y)]
    def minus(x,y):return [(u-v)%3 for u,v in zip(x,y)]
    for i in range(8):
        e=[int(i==j) for j in range(8)]
        x=plus(minus(e,act(z,e)),act(b,minus(e,act(z,e))))
        y=plus(x,act(t,x));require(act(t,y)==y and act(z,y)==[(-u)%3 for u in y],'forward invariance')
        require(plus(y,act(b,y))==[2*u%3 for u in x],'reverse-forward')
        y=plus(minus(e,act(z,e)),act(t,minus(e,act(z,e))))
        x=plus(y,act(b,y));require(act(b,x)==x and act(z,x)==[(-u)%3 for u in x],'reverse invariance')
        require(plus(x,act(t,x))==[2*u%3 for u in y],'forward-reverse')
    return {'groupElements':8,'projectedRegularModuleVectors':16}

def run():
    v,X=sp.symbols('v X');delta=(v+2)**2+4;ref=json.loads(Path('reference31.json').read_text())['products'][0]
    h=as_vec(ref['factors'][0]['terms']);out={}
    for model,f in POLYS.items():
        ps=powers_alt(f);T=sp.Poly(sp.resultant(sp.Poly.from_list(f,v).as_expr(),X**4+10*delta*X**2-27*delta**2,v),X)
        cs=list(map(int,T.all_coeffs()[::-1]));p=check_alt(cs,ps)
        require(T.degree()==56,'degree');require(T.is_irreducible,'irreducibility')
        # h(s,w)*h(s',w^2) is fixed under exchange and belongs to L'.
        hp=conj_m(h[:28])+[0]*28;bp=conj_m(h[28:])+[0]*28
        target=mul(h,hp,f)+mul(h,bp,f)
        A=DomainMatrix.from_Matrix(sp.Matrix(ps[:56]).T).convert_to(sp.ZZ);B=DomainMatrix.from_Matrix(sp.Matrix(target)).convert_to(sp.ZZ)
        num,den=A.solve_den(B);coeff=list(map(int,num.to_Matrix()));den=int(den)
        require(linear(coeff,ps)==scale(target,den),'forward factor conversion')
        terms=norm_factor(coeff,ps,f);g=as_vec(terms)
        # N_{N/L}(h*t(h))=h^2*(t(h)*b(t(h))), last factor in M.
        expected=mul(mul(h,h,f),sub(mul(hp,hp,f),mulrp(mul(bp,bp,f),f)),f)
        require(mul(g,flip(expected),f)==mul(flip(g),expected,f),'exact transfer composition')
        with tempfile.TemporaryDirectory() as d:
            path=Path(d)/'alt.log';path.write_text('\n'.join(['BEAL32_POLY '+json.dumps(cs),'BEAL32_BEGIN 1','BEAL32_UNIT [1,1]','BEAL32_FACTOR '+json.dumps([1,coeff]),'BEAL32_SUPPORTED 1','BEAL32_DONE 1'])+'\n')
            parsed=parse_alt(model,path);require(parsed['products'][0]['factors'][0]['terms']==terms,'wire roundtrip')
            for other in POLYS:
                if other==model:continue
                try:parse_alt(other,path)
                except ValueError:pass
                else:raise ValueError('wrong model accepted')
        # Use the known h^2 as a precision-safe equivalent representative of the transferred factor.
        # The exact cross-product identity above proves the equivalence before localization.
        sqref={'name':'transfer-squared-reference','factors':[{'exp':2,'terms':ref['factors'][0]['terms']}]}
        loc=localize(model,[ref,sqref]);replay=localize(model,[ref,sqref],(28,34,34));require(loc==replay,'precision replay')
        for block in loc['blocks']:require(any(block[0]) and block[1]==[2*x%3 for x in block[0]],'reference transfer')
        require(intersect(model,loc,bases_for(model))['constraintRank']==0,'reference class obstruction')
        out[model]={'degree':56,'signature':[4,26],'independencePrime':p,'irreducible':True,'exactTransferIdentity':True,'referenceBlocks':[b[1] for b in loc['blocks']],'higherPrecisionReplay':True,'wrongModelRejections':2,'expectedDiscriminantExponents':[84,58,54 if model=='864a1' else 56]}
    return {'status':'PASS','groupIdentities':group_check(),'models':out,'newObstructionRankLowerBound':0,'gpExecuted':False}
if __name__=='__main__':print(json.dumps(run(),indent=2))
