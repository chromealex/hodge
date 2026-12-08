"""Exact elliptic quotient and cyclic cubic splitting-field checks for Stage 44."""
import argparse, hashlib, json
from pathlib import Path
import sympy as sp
from convert36 import POLYS


def require(ok, msg):
    if not ok:
        raise ValueError(msg)


def audit():
    v,w,d,x,z,u,b,c,T,J=sp.symbols('v w d x z u b c T J')
    def rw(a): return sp.rem(sp.expand(a),w*w+w+1,w).expand()
    def rd(a): return sp.rem(sp.expand(a),d*d-13,d).expand()
    P=v*v+3*v+9
    delta=(v+2)**2+4
    alpha=3*w-1
    alphap=3*w*w-1
    A=alphap*(v-3*w)**2
    C=alpha*(v-3*w*w)**2
    S=-5*v*v-42*v-18
    X=z*w*w-w
    Z=z-1
    N=v*(X**3-3*X*Z**2-Z**3)-9*X*(X+Z)*Z
    D=X**3+3*X**2*Z-Z**3+v*X*(X+Z)*Z
    require(rw((N+2*D)**2+4*D**2-(A*z**6-22*P*z**3+C))==0,'sextic normal form')
    require(rw(A*C-13*P**2)==0 and rw(A+C-S)==0,'coefficient invariants')
    require(rw(A-C)!=0,'distinct coefficients')
    # z(tau(x))=omega^2*z(x); (z(tau(x))-1)^3*tau(y)=(z(x)-1)^3*y.
    a=-1-w*(x+1); a2=-1-w*w*(x+1)
    require(rw(a*(x-w*w)-w*w*(x-w)*a2)==0,'order-three action on z')
    require(rw(a2+w*w*(x-w*w))==0,'order-three action on Y')
    # gamma=C/(sqrt(AC)) and gamma^2=C/A (cross multiplied).
    require(rw(C*C*A-13*P*P*C)==0,'gamma relation')
    # The discriminant of r^3-3r-(C/A+A/C), after clearing A*C.
    require(sp.discriminant(T**3-3*T-b,T)==27*(4-b*b),'cubic discriminant')
    require(rw((A-C)+(A-C).subs(w,w*w))==0,'anti-invariant difference')
    # Twist coefficients descend under omega conjugation and are a square times delta.
    require(rd(S-2*d*P-(-5-2*d)*(v-1+d)**2)==0,'plus twist square')
    require(rd(S+2*d*P-(-5+2*d)*(v-1-d)**2)==0,'minus twist square')
    jvals=[]
    for r in (-2,2):
        sign=-r//2
        U=u+1/u
        # degree-two maps from the normalized sextic to quartics
        require(sp.expand(u**4*((U-r)*(U**3-3*U+b))-(u**6+b*u**3+1)*(u+sign)**2)==0,'quotient identity')
        # X=r+1/T, W=quartic_y*T^2; U=c*(b+r)*T, V=c*(b+r)*W
        A0=b+r
        require(sp.expand(T**4*((r+1/T-r)*((r+1/T)**3-3*(r+1/T)+b))-(A0*T**3+9*T**2+3*r*T+1))==0,'quartic to cubic')
        a2=9*c; a4=3*r*A0*c*c; a6=A0*A0*c**3
        c4=16*(a2*a2-3*a4)
        disc=16*(a2*a2*a4*a4-4*a4**3-4*a2**3*a6-27*a6*a6+18*a2*a4*a6)
        require(sp.factor(disc)==sp.factor(-432*c**6*(b+r)**3*(b-r)),'elliptic discriminant')
        j=sp.cancel(c4**3/disc)
        expect=(-61763+sign*17787*d)/2
        num,den=sp.fraction(sp.cancel(j.subs(b,-22/d)-expect))
        require(rd(num)==0 and rd(den)!=0,'constant j invariant')
        jvals.append(str(expect))
    # Exact rational linear algebra behind the rank reduction.
    Q=sp.Matrix([[-1,-1],[1,0]])
    require(Q**3==sp.eye(2) and Q*Q+Q+sp.eye(2)==sp.zeros(2),'cyclic action on two quotient maps')
    require((sp.eye(2)+2*Q**2)**2==-3*sp.eye(2),'trace-zero operator')
    models={}
    for name,F in POLYS.items():
        f=sp.Poly.from_list(F,v)
        p,a={'864a1':(19,12),'864b1':(5,0),'864c1':(5,0)}[name]
        require(sp.isprime(p) and p not in (2,3,13),'good prime')
        require(int(f.eval(a))%p==0 and int(f.diff().eval(a))%p!=0,'degree-one simple prime')
        pp=int(P.subs(v,a))%p; ss=int(S.subs(v,a))%p
        require(pp!=0,'cubic denominator unit')
        rhs=(ss*ss*pow(13*pp*pp,-1,p)-2)%p
        vals=[(r**3-3*r-rhs)%p for r in range(p)]
        require(all(vals),'irreducible cubic reduction')
        # Integral primitive generator R=13*P*r. Its polynomial is monic over K.
        rel=T**3-3*(13*P)**2*T-169*P*S*S+2*(13*P)**3
        require(sp.Poly(rel,T).LC()==1,'monic integral relative polynomial')
        H=sp.Poly(sp.resultant(f.as_expr(),rel,v),T)
        require(H.degree()==42 and H.LC()==1 and sp.gcd(H,H.diff()).degree()==0,'absolute H generator')
        coeffs=[str(x) for x in H.all_coeffs()]
        # H/K has degree 3, so sqrt(13) is not in H by the Stage 37 proof.
        models[name]={'prime':p,'vResidue':a,'cubicRhsResidue':rhs,'cubicResidueValues':vals,
                      'relativeDegree':3,'absoluteHDegree':42,'absoluteHPolynomialSquarefree':True,
                      'absoluteHPolynomialCoefficientsDescending':coeffs,
                      'absoluteHPolynomialSha256':hashlib.sha256(json.dumps(coeffs,separators=(',',':')).encode()).hexdigest(),
                      'ellipticBaseDegree':28,'ellipticRankFieldDegree':84}
    return {'status':'PASS','models':models,'quotientJInvariants':jvals,
            'symbolicChecks':'sextic, cyclic action, cubic discriminant, descent twists, two quotient and j identities, trace-zero matrix',
            'classRankComputed':False,'mordellWeilUpperBoundComputed':False}


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--out',type=Path);a=p.parse_args()
    s=json.dumps(audit(),indent=2)+'\n'
    if a.out:a.out.write_text(s)
    else:print(s,end='')
