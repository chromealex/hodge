"""Exact rank-five geometric and arithmetic monodromy certificates.

The geometric certificate uses Levelt's companion-matrix theorem. The
arithmetic one uses stage-34 Frobenius counts and orthogonal group theory.
Neither identifies a special-fiber Betti Mumford--Tate group unconditionally.
"""
from fractions import Fraction
from itertools import combinations
import json
import sympy as sp
from invariant_block import certificate as reduction_certificate, local_class, squarefree

X = sp.Symbol('x')
ELL = 53


def companion(f):
    p = sp.Poly(f, X, domain=sp.QQ)
    if p.LC() != 1 or p.degree() < 1:
        raise ValueError('monic polynomial required')
    d = p.degree()
    A = sp.zeros(d)
    for i in range(d-1):
        A[i+1,i] = 1
    for i in range(d):
        A[i,d-1] = -p.nth(i)
    return A


def commutator(a,b):
    return a*b-b*a


def lie_matrix(matrices):
    return sp.Matrix.hstack(*(m.reshape(m.rows*m.cols,1) for m in matrices))


def geometric_certificate():
    f = sum(X**j for j in range(6))
    g = (X-1)**5
    A,B = companion(f),companion(g)
    E = sp.eye(5)
    if A.charpoly(X).as_expr() != f or sp.expand(B.charpoly(X).as_expr()-g) != 0:
        raise ArithmeticError('companion polynomial mismatch')
    if A**6 != E or (B-E)**5 != sp.zeros(5) or (B-E)**4 == sp.zeros(5):
        raise ArithmeticError('local orders mismatch')
    R = A.inv()*B
    if R**2 != E or (R-E).rank()!=1:
        raise ArithmeticError('not an orthogonal reflection')
    # Solve all linear equations for an invariant symmetric bilinear form.
    ij = [(i,j) for i in range(5) for j in range(i,5)]
    vs = sp.symbols('q:15'); Q = sp.zeros(5)
    for (i,j),v in zip(ij,vs):
        Q[i,j] = Q[j,i] = v
    eqs = list(A.T*Q*A-Q)+list(B.T*Q*B-Q)
    system = sp.linear_eq_to_matrix(eqs,vs)[0]
    ker = system.nullspace()
    if len(ker)!=1: raise ArithmeticError('polarization not unique up to scale')
    Q = Q.subs(dict(zip(vs,ker[0])))
    Q *= sp.ilcm(*(v.q for v in Q))
    if not Q.det() or A.T*Q*A!=Q or B.T*Q*B!=Q:
        raise ArithmeticError('degenerate or noninvariant form')
    minors = [sp.S.One]+[Q[:i,:i].det() for i in range(1,6)]
    if 0 in minors: raise ArithmeticError('zero leading minor')
    positive = sum(bool(b/a>0) for a,b in zip(minors,minors[1:]))
    L = sum(((-1)**(j+1)*(B-E)**j/j for j in range(1,5)),sp.zeros(5))
    if L**5 != sp.zeros(5) or sum((L**j/sp.factorial(j) for j in range(5)),sp.zeros(5))!=B:
        raise ArithmeticError('nilpotent logarithm mismatch')
    logs = [A**i*L*A**(-i) for i in range(6)]
    brackets = [commutator(a,b) for a,b in combinations(logs,2)]
    if any(v.T*Q+Q*v!=sp.zeros(5) for v in logs+brackets):
        raise ArithmeticError('outside orthogonal Lie algebra')
    M = lie_matrix(logs+brackets)
    cols = list(M.rref()[1]); rows = list(M[:,cols].T.rref()[1])
    if len(cols)!=10: raise ArithmeticError('not full so(5)')
    det = M.extract(rows,cols).det()
    if not det: raise ArithmeticError('zero Lie algebra minor')
    return {'companion_polynomials':[str(f),str(sp.expand(g))],
            'form':[[int(v) for v in row] for row in Q.tolist()],
            'form_determinant':int(Q.det()),'signature':[positive,5-positive],
            'log_span_rank':lie_matrix(logs).rank(),'lie_rank':len(cols),
            'minor_rows':rows,'minor_columns':cols,'minor_determinant':str(det),
            'geometric_connected_group':'SO(5)',
            'very_general_betti_mumford_tate_group':'SO(5) after Tate twist'}


def powmod(a,n,f):
    r=sp.Poly(1,X,modulus=f.get_modulus())
    while n:
        if n&1:r=(r*a).rem(f)
        n//=2
        a=(a*a).rem(f)
    return r


def quartic_irreducibility(coeff,ell):
    if not sp.isprime(ell):raise ValueError('prime required')
    f=sp.Poly.from_list(coeff,X,modulus=ell)
    if f.degree()!=4 or f.LC()!=1:raise ValueError('monic quartic required')
    x=sp.Poly(X,X,modulus=ell)
    r2=(powmod(x,ell**2,f)-x).rem(f)
    r4=(powmod(x,ell**4,f)-x).rem(f)
    g=sp.gcd(f,r2)
    return {'ell':ell,'quartic_mod_ell':[int(a) for a in f.all_coeffs()],
            'x_ell2_minus_x_remainder':[int(a) for a in r2.all_coeffs()],
            'gcd_degree':g.degree(),'x_ell4_minus_x_remainder':[int(a) for a in r4.all_coeffs()],
            'irreducible':g.degree()==0 and r4.is_zero}


def torus_certificate(p,coeff,ell=ELL):
    """Necessary witnesses for a full-rank Frobenius torus, not just distinct roots."""
    n=p*p
    if len(coeff)!=5 or coeff[0]!=1 or coeff[3]!=coeff[1]*n*n or coeff[4]!=n**4:
        raise ValueError('expected reciprocal weight-four quartic')
    mod=quartic_irreducibility(coeff,ell)
    if not mod['irreducible']:raise ValueError('quartic not certified irreducible locally')
    _,a,b,_,_=coeff
    delta=a*a-4*(b-2*n*n)
    Q=sp.Poly.from_list(coeff,X)
    norm=Fraction(int(Q.eval(n)*Q.eval(-n)),n**4)
    if norm.denominator!=1:raise ArithmeticError('discriminant norm not integral')
    norm=int(norm)
    d1,d2=squarefree(delta),squarefree(norm)
    if d1==1 or d2==1 or d1==d2:
        raise ValueError('not certified independent discriminant square classes')
    # The quartic is irreducible over Q; a normalized root of unity would
    # force the sum of its conjugates to be a rational algebraic integer.
    trace=Fraction(-a,n)
    if trace.denominator==1:raise ValueError('nonintegral trace witness unavailable')
    return {'prime':p,'local_irreducibility':mod,'trace_discriminant':delta,
            'trace_discriminant_squareclass':d1,'paired_discriminants_norm':norm,
            'paired_discriminants_norm_squareclass':d2,
            'independent_quadratic_classes':True,'normalized_trace':str(trace),
            'splitting_group':'D4 (order 8)','multiplicative_rank_modulo_torsion':2}


def root_certificate():
    # Witt basis e1,e2,e0,e-1,e-2. The four short roots of B2
    # correspond to the four nonzero weights of its standard representation.
    Q=sp.zeros(5);Q[2,2]=1
    Q[0,3]=Q[3,0]=Q[1,4]=Q[4,1]=1
    def unit(i,j):
        m=sp.zeros(5);m[i,j]=1;return m
    short=[unit(i,2)-unit(2,j) for i,j in ((0,3),(1,4),(3,0),(4,1))]
    brackets=[commutator(a,b) for a,b in combinations(short,2)]
    if any(v.T*Q+Q*v!=sp.zeros(5) for v in short+brackets):
        raise ArithmeticError('invalid root matrices')
    rank=lie_matrix(short+brackets).rank()
    if rank!=10:raise ArithmeticError('short roots did not generate so(5)')
    return {'short_root_spaces':4,'span_with_pairwise_brackets':rank}


def arithmetic_certificate(reductions=None,ell=ELL):
    if reductions is None: reductions=reduction_certificate()
    if ell==2 or not sp.isprime(ell):raise ValueError('odd auxiliary prime required')
    out=[]
    for row in reductions:
        witnesses=row['witnesses']
        if len(witnesses)!=2 or len({w['p'] for w in witnesses})!=2 or any(w['z']!=row['z'] for w in witnesses):
            raise ValueError('two distinct good-prime witnesses for one fiber required')
        if any(ell==w['p'] or len(w['candidates'])!=1 or w['candidates'][0]['tate_roots']!=1 for w in witnesses):
            raise ValueError('need unique polynomials with one potentially Tate root')
        # The common p=31 reduction supplies the full Frobenius torus.
        first=next((w for w in witnesses if w['p']==31),None)
        if first is None:raise ValueError('missing common p=31 witness')
        c=first['candidates'][0]
        torus=torus_certificate(first['p'],c['quartic'],ell)
        local=[]
        for w in witnesses:
            cand=w['candidates'][0];p=w['p'];n=p*p
            Q=sp.Poly.from_list(cand['quartic'],X)
            cls=squarefree(int(Q.eval(n)*Q.eval(-n)))
            if cls!=cand['complement_determinant_squareclass']:
                raise ArithmeticError('wrong complement class')
            local.append({'p':p,'squareclass':cls,'local_class':list(local_class(cls,ell))})
        if local[0]['local_class']==local[1]['local_class']:
            raise ValueError('no local obstruction to an invariant line')
        out.append({'z':row['z'],'ell':ell,'frobenius_torus':torus,'local_witnesses':local,
                    'connected_galois_group':'SO(5)','lie_dimension':10,
                    'absolute_irreducibility':True,
                    'special_betti_mumford_tate_group':'unknown (SO(5) conditional on comparison)',
                    'unrestricted_invariant_hodge_rank':'unknown: 0 or 1'})
    return out


def certificate():
    return {'geometric':geometric_certificate(),'roots':root_certificate(),
            'arithmetic':arithmetic_certificate(),
            'mumford_tate_comparison_proved':False,'general_hodge_conjecture_proved':False}


if __name__=='__main__':print(json.dumps(certificate(),indent=2))
