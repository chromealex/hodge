"""Exact reproduction of Patrikis Example 3.5 in the stage-54 spin basis.

This checks geometric monodromy, not a motivated Betti correspondence or
absence of ordinary rational Hodge endomorphisms.
"""
from fractions import Fraction
from itertools import combinations
from math import prod
import json
import sympy as sp
from sympy.polys.matrices import DomainMatrix as DM
from spin_lift import data, companion, x

K = sp.QQ.algebraic_field(sp.sqrt(3), sp.I)
ALPHA = tuple(Fraction(a,12) for a in (2,4,7,11))


def dm(a):
    return DM.from_Matrix(a).convert_to(K).to_dense()


def eye(n):
    return dm(sp.eye(n))


def convolution(a,b,lam=-1):
    """Dettweiler-Reiter multiplicative MC on a two-generator tuple.

    Return quotient matrices and dimensions of K and L (common fixed space).
    All matrices are over the exact cyclotomic coefficient field.
    """
    if lam==0 or lam==1 or a.shape!=b.shape or a.rows!=a.cols:
        raise ValueError('require square tuple and nontrivial nonzero character')
    n=a.rows; I=sp.eye(n); O=sp.zeros(n)
    aa=dm((lam*a).row_join(b-I).col_join(O.row_join(I)))
    bb=dm(I.row_join(O).col_join((lam*(a-I)).row_join(lam*b)))
    # K = direct sum of the fixed spaces of the two input generators.
    ks=DM.zeros((2*n,0),K).to_dense()
    for v in (dm(a-I).nullspace().transpose()).to_Matrix().columnspace():
        ks=ks.hstack(dm(v.col_join(sp.zeros(n,1))))
    for v in (dm(b-I).nullspace().transpose()).to_Matrix().columnspace():
        ks=ks.hstack(dm(sp.zeros(n,1).col_join(v)))
    I2=eye(2*n)
    L=(aa-I2).vstack(bb-I2).nullspace().transpose()
    S=ks.hstack(L); C=S.hstack(I2); _,p=C.rref()
    C=C.extract(range(2*n),list(p)); d=S.rank()
    if d!=ks.shape[1]+L.shape[1] or C.shape!=(2*n,2*n):
        raise ArithmeticError('unexpected quotient basis')
    out=[]
    for g in (aa,bb):
        g2=C.inv()*g*C
        if not g2.extract(range(d,2*n),range(d)).is_zero_matrix:
            raise ArithmeticError('quotiented subspace not invariant')
        m=g2.extract(range(d,2*n),range(d,2*n))
        if m.det()==K.zero:raise ArithmeticError('singular quotient generator')
        out.append(m)
    return out, (ks.shape[1],L.shape[1])


def wedge2(a):
    if a.shape!=(4,4):raise ValueError('rank four required')
    pairs=list(combinations(range(4),2))
    return dm(sp.Matrix(6,6,lambda i,j:a.extract(pairs[i],pairs[j]).det()))


def intertwiner(src,dst):
    """Return a unique invertible simultaneous intertwiner, or fail."""
    n=src[0].shape[0]; rows=[]
    for a,b in zip(src,dst):
        a,b=a.to_list(),b.to_list()
        for i in range(n):
            for j in range(n):
                row=[K.zero]*(n*n)
                for k in range(n):
                    row[i*n+k]+=a[k][j]; row[k*n+j]-=b[i][k]
                rows.append(row)
    N=DM(rows,(len(rows),n*n),K).nullspace()
    if N.shape[0]!=1:raise ArithmeticError('intertwiner space not one-dimensional')
    v=N.to_list()[0]; S=DM([v[i*n:(i+1)*n] for i in range(n)],(n,n),K)
    if S.det()==K.zero or any(S*a!=b*S for a,b in zip(src,dst)):
        raise ArithmeticError('intertwiner not an isomorphism')
    return S


def rigid_tuple():
    # eta = exp(pi*i/6), local eigenvalues eta^(2,4,7,11).
    eta=(sp.sqrt(3)+sp.I)/2
    f=sp.expand(prod(x-eta**a for a in (2,4,7,11)))
    expected=sp.expand((x*x-sp.I*sp.sqrt(3)*x-1)*(x*x+sp.I*x-1))
    if sp.simplify(f-expected)!=0:raise ArithmeticError('cyclotomic polynomial mismatch')
    a=companion(expected); b=companion((x-1)**4); r=a.inv()*b
    if dm(r-sp.eye(4)).rank()!=1 or dm(r-sp.eye(4))**2!=dm(sp.zeros(4)):
        raise ArithmeticError('not a transvection')
    if any(dm(m).det()!=K.one for m in (a,b,r)):raise ArithmeticError('not SL4')
    return a,r,b


def centralizer_dim(a):
    m=dm(a); n=a.rows; rows=[]; A=m.to_list()
    for i in range(n):
        for j in range(n):
            row=[K.zero]*(n*n)
            for k in range(n):
                row[i*n+k]+=A[k][j]; row[k*n+j]-=A[i][k]
            rows.append(row)
    return n*n-DM(rows,(n*n,n*n),K).rank()


def period_coefficients(n):
    """Normalized Euler integral coefficients via the beta recurrence."""
    out=[Fraction(1)]
    for k in range(n):out.append(out[-1]*prod(k+a for a in ALPHA)/(k+1)**4)
    return out


def geometric_certificate():
    *_,sa,sb,ma,mb,oc,sc=data()
    # The sign selects the lift used in Patrikis Example 3.5.
    a=-sa/sp.sqrt(3); r=a.inv()*sb
    (c,d),dims=convolution(a,r)
    # Twist at z=0 and infinity. This is the exterior-square model.
    a4,r4,b4=rigid_tuple()
    S=intertwiner([-c,d],[wedge2(a4),wedge2(r4)])
    # Reverse MC with the same quadratic character, after undoing the twist.
    back,backdims=convolution((-wedge2(a4)).to_Matrix(),wedge2(r4).to_Matrix())
    R=intertwiner(back,[dm(a),dm(r)])
    dims4=[centralizer_dim(m) for m in (a4,r4,b4)]
    if dims4!=[4,10,4]:raise ArithmeticError('rigidity mismatch')
    return {'spin_rank':4,'convolution_rank':6,'convolution_kernel_dimensions':list(dims),
            'exterior_square_intertwiner_rank':S.rank(),'reverse_rank':R.rank(),
            'reverse_kernel_dimensions':list(backdims),
            'rigid_rank_four_alpha':[str(v) for v in ALPHA],
            'rigid_rank_four_beta':['1']*3,'local_GL4_centralizer_dimensions':dims4,
            'cyclic_cover_degree':12,'euler_integral_coefficients':[str(v) for v in period_coefficients(4)],
            'ordinary_hodge_endomorphism_comparison_proved':False}

if __name__=='__main__':print(json.dumps(geometric_certificate(),indent=2))
