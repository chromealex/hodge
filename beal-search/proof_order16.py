#!/usr/bin/env python3
"""Maximal-order certificates and squareclass refinement for Beal Proof 16."""
import argparse
import itertools
import json
from pathlib import Path
import sympy as sp
from sympy.matrices.normalforms import hermite_normal_form
from sympy.polys.numberfields import round_two

N=14


def require(ok,msg):
    if not ok: raise ValueError(msg)


def integer_matrix(M):
    require(all(x.q==1 for x in M),'nonintegral matrix')
    return [[int(x) for x in row] for row in M.tolist()]


def rref(A,p,n=N):
    A=[[int(x)%p for x in row] for row in A]; piv=[];k=0
    for j in range(n):
        i=next((i for i in range(k,len(A)) if A[i][j]),None)
        if i is None:continue
        A[i],A[k]=A[k],A[i]
        u=pow(A[k][j],-1,p);A[k]=[x*u%p for x in A[k]]
        for i in range(len(A)):
            if i!=k and A[i][j]:
                c=A[i][j];A[i]=[(x-c*y)%p for x,y in zip(A[i],A[k])]
        piv.append(j);k+=1
        if k==len(A):break
    return A[:k],piv


def kernel(A,p):
    rows,piv=rref(A,p);out=[]
    for j in range(N):
        if j in piv:continue
        v=[0]*N;v[j]=1
        for i,k in enumerate(piv):v[k]=-rows[i][j]%p
        out.append(v)
    return out


def matmul(A,B,p):
    return [[sum(x*y for x,y in zip(row,col))%p for col in zip(*B)] for row in A]


def structure(f,basis):
    B=sp.Matrix(basis);Bi=B.inv();integer_matrix(Bi)
    C=sp.zeros(N)
    for i in range(N-1):C[i+1,i]=1
    C[:,N-1]=sp.Matrix([-c for c in f.all_coeffs()[:0:-1]])
    powers=[sp.eye(N)]
    for i in range(1,N):powers.append(powers[-1]*C)
    mats=[]
    for i in range(N):
        M=sp.zeros(N)
        for j in range(N):M+=B[j,i]*powers[j]
        mats.append(integer_matrix(Bi*M*B))
    T=sp.Matrix([[sum(mats[i][k][l]*mats[j][l][k] for k in range(N) for l in range(N))
                  for j in range(N)] for i in range(N)])
    disc=int(T.det());idx=int(abs(Bi.det()))
    require(int(f.discriminant())==idx*idx*disc,'index-discriminant mismatch')
    return mats,[int(x) for x in Bi[:,0]],disc,idx


def local(mats,one,p):
    eye=[[int(i==j) for j in range(N)] for i in range(N)]
    ms=[[[x%p for x in row] for row in M] for M in mats]
    def mul(a,b):
        return [sum(a[k]*sum(ms[k][i][j]*b[j] for j in range(N)) for k in range(N))%p for i in range(N)]
    def power(a,e):
        r=[x%p for x in one]
        while e:
            if e&1:r=mul(r,a)
            e//=2
            if e:a=mul(a,a)
        return r
    F=[list(r) for r in zip(*[power(v,p) for v in eye])]
    G=F;h=p
    while h<N:G=matmul(G,F,p);h*=p
    rad=kernel(G,p)
    # The p-radical I is the preimage in the order of ker(F^k).
    H=hermite_normal_form(sp.Matrix(N,len(rad)+N,lambda i,j:rad[j][i] if j<len(rad) else p*int(i==j-len(rad))))
    Hinv=H.inv();constraints=[]
    for j in range(N):
        block=sp.Matrix.hstack(*[Hinv*sp.Matrix(M)*H[:,j] for M in mats])
        constraints+=integer_matrix(block)
    rank=len(rref(constraints,p)[1])
    require(rank==N,'p-radical multiplier ring is larger than order')
    fixed=kernel([[F[i][j]-eye[i][j] for j in range(N)] for i in range(N)],p)
    # Fixed subring is F_p^r; enumerate its idempotents, then primitive ones.
    require(p**len(fixed)<=100000,'fixed algebra too large')
    ids=[]
    for a in itertools.product(range(p),repeat=len(fixed)):
        v=[sum(c*w[i] for c,w in zip(a,fixed))%p for i in range(N)]
        if any(v) and mul(v,v)==v:ids.append(v)
    atoms=[e for e in ids if not any(z!=e and mul(z,e)==z for z in ids)]
    require(len(atoms)==len(fixed),'idempotent count')
    require([sum(z[i] for z in atoms)%p for i in range(N)]==[x%p for x in one],'idempotent sum')
    places=[]
    for e in atoms:
        E=[list(r) for r in zip(*[mul(e,v) for v in eye])]
        dim=len(rref(E,p)[1]);f=len(rref(matmul(G,E,p),p)[1])
        require(f>0 and dim%f==0,'component dimension')
        places.append([dim//f,f])
    places.sort()
    require(sum(e*f for e,f in places)==N,'local degree sum')
    return {'p':p,'nilradical_dimension':len(rad),'multiplier_rank':rank,'places_ef':places}


def identities():
    x,v=sp.symbols('x v');P=x*x+3*x+9;R=x**4+3*x**3+5*x*x-4*x-4
    S=x**6+4*x**5+11*x**4+4*x**3-11*x*x-22*x+12
    require(sp.expand(P*R**3-1728*(x-1)-((x+2)**2+4)*S*S)==0,'j-1728 identity')
    Np=v*(x**3-3*x-1)-9*x*(x+1);D=x**3+3*x*x-1+v*x*(x+1)
    require(sp.expand(Np*Np+3*Np*D+9*D*D-(v*v+3*v+9)*(x*x+x+1)**3)==0,'P identity')
    rows=[]
    for name,j,lam,k in [('864a1',-216,2,sp.Rational(3,4)),('864b1',-13824,1,sp.Integer(3)),('864c1',1536,1,sp.Rational(1,3))]:
        require(sp.Rational(1728-j,1728)==lam*k*k,'squareclass')
        rows.append({'name':name,'j':j,'lambda':lam,'square_factor':str(k)})
    return rows


def generate(base):
    x=sp.symbols('x');rows=[]
    for m in base['models']:
        f=sp.Poly.from_list(m['field_polynomial_descending'],x)
        ZK,disc=round_two(f)
        B=ZK.matrix.to_Matrix()/ZK.denom
        rows.append({'name':m['name'],'basis_columns_denominator':int(ZK.denom),
                     'basis_numerator_rows':integer_matrix(ZK.matrix.to_Matrix()),
                     'field_discriminant':str(disc)})
    return {'schema':1,'models':rows}


def verify(base,cert):
    x=sp.symbols('x');rows=[]
    require(cert['schema']==1 and len(cert['models'])==3,'certificate shape')
    sq=identities()
    for b,r,c in zip(base['models'],cert['models'],sq):
        require(b['name']==r['name']==c['name'] and b['j']==c['j'],'model name')
        f=sp.Poly.from_list(b['field_polynomial_descending'],x)
        B=sp.Matrix(r['basis_numerator_rows'])/r['basis_columns_denominator']
        mats,one,disc,idx=structure(f,B)
        require(disc==int(r['field_discriminant']) and set(sp.factorint(disc))=={2,3,13},'discriminant')
        places=[local(mats,one,p) for p in (2,3,13)]
        require(c['lambda']==1 or all(e%2==0 for e,_ in places[0]['places_ef']),'squareclass contradiction')
        rows.append({**c,'discriminant':str(disc),'index':str(idx),'bad_places':places,
                     'unit_rank':7,'unit_classes_mod_7':7**7,'previous_unit_classes_mod_14':2*14**7})
    return {'status':'PASS','models':rows,'maximality_checks':9,'multiplication_table_checks':3*N*N*N,
            'symbolic_identities':2,'squareclass_checks':3,'class_groups':'NOT_COMPUTED'}


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('base',type=Path);p.add_argument('--certificate',type=Path,required=True);p.add_argument('--out',type=Path,required=True);p.add_argument('--verify-only',action='store_true');a=p.parse_args()
    base=json.loads(a.base.read_text())
    if not a.verify_only:a.certificate.write_text(json.dumps(generate(base),indent=2)+'\n')
    result=verify(base,json.loads(a.certificate.read_text()));a.out.write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result,indent=2))
