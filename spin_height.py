"""Certified simultaneous height exclusion and exact short-vector enumeration."""
from fractions import Fraction as Q
from itertools import combinations
from math import isqrt
import json
from invariant_periods import SCALE, I, evaluate, line_ratios, FIBERS, SQUARES
from spin_period_coordinates import interval_projectors


def gram_schmidt(basis):
    n=len(basis); stars=[]; norms=[]; mu=[[Q(0)]*n for _ in range(n)]
    for i,b in enumerate(basis):
        u=list(map(Q,b))
        for j in range(i):
            mu[i][j]=sum(Q(x)*y for x,y in zip(b,stars[j]))/norms[j]
            u=[x-mu[i][j]*y for x,y in zip(u,stars[j])]
        v=sum(x*x for x in u)
        if not v: raise ValueError('dependent lattice basis')
        stars.append(u); norms.append(v)
    return mu,norms


def lll(basis):
    b=[list(row) for row in basis]; n=len(b)
    U=[[int(i==j) for j in range(n)] for i in range(n)]
    k=1
    while k<n:
        mu,norms=gram_schmidt(b)
        for j in range(k-1,-1,-1):
            a=mu[k][j]+Q(1,2); r=a.numerator//a.denominator
            if r:
                b[k]=[x-r*y for x,y in zip(b[k],b[j])]
                U[k]=[x-r*y for x,y in zip(U[k],U[j])]
                mu,norms=gram_schmidt(b)
        if norms[k]>=(Q(3,4)-mu[k][k-1]**2)*norms[k-1]: k+=1
        else:
            b[k],b[k-1]=b[k-1],b[k]
            U[k],U[k-1]=U[k-1],U[k]; k=max(1,k-1)
    return b,U


def bound(ratios,indices,T):
    from sympy import Matrix
    if not indices or len(set(indices))!=len(indices) or T<=0:
        raise ValueError('invalid lattice data')
    A=[]; errors=[]
    for j in indices:
        lo,hi=ratios[j].fractions(); a=(T*(lo+hi)/2+Q(1,2))//1
        A.append(a); errors.append(max(abs(a-T*lo),abs(a-T*hi)))
    n=1+len(A)
    basis=[[1,*A]]+[[T*int(i==j) for j in range(n)] for i in range(1,n)]
    reduced,U=lll(basis)
    if abs(Matrix(U).det())!=1 or Matrix(U)*Matrix(basis)!=Matrix(reduced):
        raise ArithmeticError('not a unimodular basis change')
    _,norms=gram_schmidt(reduced)
    threshold=min(norms)/(1+sum(e*e for e in errors))
    height=isqrt((threshold.numerator-1)//threshold.denominator)
    if not height*height<threshold<=(height+1)**2:
        raise ArithmeticError('incorrect strict height bound')
    return {'indices':list(indices),'T':T,'rounded':A,'errors':list(map(str,errors)),
            'reduced_basis':reduced,'unimodular_transform':U,
            'gram_schmidt_norms_squared':list(map(str,norms)),
            'excluded_integer_height':height}


def best_bounds(ratios,pivot):
    result=[]
    for size in (2,3,4):
        best=None
        for indices in combinations([j for j in range(5) if j!=pivot],size):
            width=max(1,max(ratios[j].hi-ratios[j].lo for j in indices))
            k=0
            while width*10**(k+1)<=SCALE: k+=1
            for m in range(max(0,k-2),k+2):
                for scale in (1,2,3,5,7):
                    b=strengthen(bound(ratios,indices,scale*10**m))
                    if best is None or b['excluded_integer_height']>best['excluded_integer_height']: best=b
        result.append(best)
    return result


def certificate():
    out=[]
    for z,square in zip(FIBERS,SQUARES):
        periods,M=evaluate(z,square); pivot,ratios=line_ratios(periods)
        d,p,q=interval_projectors(ratios)
        out.append({'z':str(z),'scale':SCALE,'pivot':pivot,'max_majorant':M,
                    'ratios':[[v.lo,v.hi] for v in ratios],
                    'norm_scaled':[d.lo,d.hi],
                    'projectors_scaled':[[[[v.lo,v.hi] for v in row] for row in a] for a in (p,q)],
                    'bounds':best_bounds(ratios,pivot),
                    'unrestricted_invariant_hodge_rank':'unknown: 0 or 1'})
    return out


def shortest_squared(basis):
    """Exact shortest nonzero squared norm by strict-radius enumeration."""
    mu,norms=gram_schmidt(basis); n=len(basis)
    best=min(sum(x*x for x in row) for row in basis)
    coeff=[0]*n; nodes=0
    def visit(i,used):
        nonlocal best,nodes
        nodes+=1
        if i<0:
            if any(coeff) and used<best:
                if used.denominator!=1: raise ArithmeticError('integer norm required')
                best=used.numerator
            return
        if used>=best: return
        shift=sum((mu[j][i]*coeff[j] for j in range(i+1,n)),Q(0))
        rem=(best-used)/norms[i]; a,b=shift.numerator,shift.denominator
        # Strict inequality |b*z+a|^2 < b^2 * rem.
        K=isqrt((b*b*rem.numerator-1)//rem.denominator)
        for z in range(-((K+a)//b),(K-a)//b+1):
            coeff[i]=z
            visit(i-1,used+norms[i]*(Q(z)+shift)**2)
        coeff[i]=0
    visit(n-1,Q(0))
    return best,nodes


def strengthen(witness):
    out=dict(witness)
    d,nodes=shortest_squared(witness['reduced_basis'])
    threshold=Q(d)/(1+sum(Q(e)**2 for e in witness['errors']))
    height=isqrt((threshold.numerator-1)//threshold.denominator)
    out.update(shortest_squared=d,enumeration_nodes=nodes,excluded_integer_height=height)
    return out


if __name__=='__main__': print(json.dumps(certificate(),indent=2))
