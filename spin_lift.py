"""Exact B2/C2 spin-model and rigidity certificates for the sextic block.

These check linear algebra, not the Hodge or motivic comparison conjectures.
"""
from collections import Counter
from itertools import combinations
import json
import sympy as sp

x = sp.Symbol('x')
Q = sp.Matrix([[265,151,-119,-329,-119],[151,265,151,-119,-329],
               [-119,151,265,151,-119],[-329,-119,151,265,151],
               [-119,-329,-119,151,265]])
J = sp.Matrix([[0,0,1,0],[0,0,0,1],[-1,0,0,0],[0,-1,0,0]])


def companion(f):
    p=sp.Poly(f,x);n=p.degree();a=sp.zeros(n)
    if p.LC()!=1:raise ValueError('monic polynomial required')
    for i in range(n-1):a[i+1,i]=1
    for i in range(n):a[i,n-1]=-p.nth(i)
    return a


def orthogonal_data():
    a=companion(sum(x**j for j in range(6)));b=companion((x-1)**5)
    if a.T*Q*a!=Q or b.T*Q*b!=Q:raise ArithmeticError('polarization mismatch')
    return -a,b


def witt_basis(b):
    u=sp.Matrix.hstack(*((b-sp.eye(5))**3).columnspace())
    if u.cols!=2 or u.T*Q*u!=sp.zeros(2):raise ArithmeticError('isotropic plane mismatch')
    r=u.T*Q;vs=[]
    for j in range(2):
        sol,params=r.gauss_jordan_solve(sp.eye(2)[:,j]);vs.append(sol.subs(dict.fromkeys(params,0)))
    v=sp.Matrix.hstack(*vs);v-=u*(v.T*Q*v)/2
    w=(sp.Matrix.hstack(u,v).T*Q).nullspace()[0];d=(w.T*Q*w)[0]/2
    c=sp.Matrix.hstack(u[:,0],u[:,1],w,d*v[:,1],d*v[:,0])
    q=sp.zeros(5);q[0,4]=q[4,0]=q[1,3]=q[3,1]=1;q[2,2]=2
    if not c.det() or c.T*Q*c!=d*q or d<=0:raise ArithmeticError('bad Witt form')
    return c,d,q


def endomorphism_basis():
    def skew(i,j):
        m=sp.zeros(4);m[i,j]=1;m[j,i]=-1;return m
    return tuple(m*J for m in (skew(0,1),skew(0,3),skew(0,2)-skew(1,3),skew(1,2),skew(2,3)))


def spin_lift(r,es):
    z=sp.symbols('s:16');s=sp.Matrix(4,4,z);eq=[]
    for i,e in enumerate(es):
        v=sum((r[j,i]*es[j] for j in range(5)),sp.zeros(4));eq.extend(s*e-v*s)
    ker=sp.linear_eq_to_matrix(eq,z)[0].nullspace()
    if len(ker)!=1:raise ArithmeticError('nonunique projective spin lift')
    s=sp.Matrix(4,4,ker[0]);s*=sp.ilcm(*(v.q for v in s))
    if not s.det():raise ArithmeticError('singular lift')
    mu=(s.T*J*s)[0,2]
    if s.T*J*s!=mu*J:raise ArithmeticError('not a symplectic similitude')
    # Fix the arbitrary scalar so that the first two multiplier values are 3 and 1.
    for target in (1,3):
        k=sp.sqrt(mu/target)
        if k.is_Rational and k>0:return s/k,sp.Integer(target)
    raise ArithmeticError('unexpected square class of multiplier')


def centralizer_dimension(a,form=None):
    n=a.rows;v=sp.symbols(f'v:{n*n}');m=sp.Matrix(n,n,v);eq=list(m*a-a*m)
    if form is not None:eq+=list(m.T*form+form*m)
    return n*n-sp.linear_eq_to_matrix(eq,v)[0].rank()


def hodge_weights():
    # p-indices for W of weight 3, primitive wedge of W with twist (1).
    w=(0,1,2,3);v=Counter(a+b-3 for a,b in combinations(w,2));v[0]-=1
    adj=Counter(a+b for a,b in combinations(tuple(sorted(v.elements())),2))
    return {'spin_p_indices':list(w),'orthogonal_weight_zero':dict(sorted(v.items())),
            'orthogonal_adjoint_p_indices':dict(sorted(adj.items())),
            'abelian_type_adjoint_obstruction':max(adj)>1}


def data():
    a,b=orthogonal_data();c,d,q=witt_basis(b);es=endomorphism_basis()
    for e in es:
        if e.trace()!=0 or e.T*J!=J*e:raise ArithmeticError('not trace-free self-adjoint')
    if sp.Matrix(5,5,lambda i,j:sp.trace(es[i]*es[j])/4)!=q/2:raise ArithmeticError('pairing mismatch')
    v=sp.symbols('v0:5');e=sum((i*j for i,j in zip(v,es)),sp.zeros(4))
    norm=v[0]*v[4]+v[1]*v[3]+v[2]**2
    if (e*e-norm*sp.eye(4)).applyfunc(sp.expand)!=sp.zeros(4):raise ArithmeticError('quadratic identity failed')
    sa,ma=spin_lift(c.inv()*a*c,es);sb,mb=spin_lift(c.inv()*b*c,es)
    r=a.inv()*b;sr=sa.inv()*sb
    oc=[centralizer_dimension(m,Q) for m in (a,b,r)]
    sc=[centralizer_dimension(m,J) for m in (sa,sb,sr)]
    if oc!=[2,2,6] or sc!=oc:raise ArithmeticError('rigidity dimensions mismatch')
    # Full geometric monodromy was established separately in stages 37-40.
    return a,b,c,d,es,sa,sb,ma,mb,oc,sc


def certificate():
    a,b,c,d,es,sa,sb,ma,mb,oc,sc=data();r=sa.inv()*sb
    encode=lambda m:[[str(v) for v in row] for row in m.tolist()]
    return {'witt_scale':str(d),'witt_basis':encode(c),'spin_A':encode(sa),'spin_B':encode(sb),
            'multipliers':[int(ma),int(mb)],'spin_charpolys':[str(sp.factor(m.charpoly(x).as_expr())) for m in (sa,sb,r)],
            'orthogonal_centralizers':oc,'symplectic_centralizers':sc,
            'rigidity_index':sum(oc)-10,'hodge_weights':hodge_weights(),
            'unrestricted_invariant_hodge_rank':'unknown: 0 or 1',
            'betti_to_etale_comparison_proved':False}

if __name__=='__main__':print(json.dumps(certificate(),indent=2))
