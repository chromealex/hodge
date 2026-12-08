"""High-order interval continuation on the stage-70 real fixed space."""
from contextlib import contextmanager
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations
from math import comb, factorial
import json
import invariant_periods as ip
from spin_height import bound, strengthen

@contextmanager
def precision(digits):
    # The stage-36 backend uses a global scale; no concurrent or mixed-scale use.
    old=ip.SCALE; ip.SCALE=10**digits; ip.gamma_sixth.cache_clear()
    try:
        yield
    finally:
        ip.SCALE=old; ip.gamma_sixth.cache_clear()

@lru_cache(None)
def gamma_bounds(k):
    if k not in range(1,6): raise ValueError('k must be 1..5')
    # Integrate even Taylor polynomial on [0,3]; next odd polynomial bounds below.
    term=6*Q(3)**k; total=Q(0)
    for j in range(2601):
        total+=term/(k+6*j); term*=-Q(729,j+1)
    # Tail <= exp(-729) < (3/8)^729, since e>8/3.
    return total+term/(k+6*2601),total+Q(3,8)**729

def initial(square):
    I,C=ip.I,ip.C
    alpha=I(square).sqrt(); zeta=C(I(Q(1,2)),I(3).sqrt().divint(2)); rows=[]
    for n,w in enumerate((1,-27,64,-27,1)):
        lo,hi=gamma_bounds(n+1); g=I(I(lo).lo,I(hi).hi)
        c=(g.power(6)*alpha.power(n)).scale(w*6**n).divint(factorial(n)*ip.GRID**n)
        v=[C(c)*zeta.power((j*(n+1))%6) for j in range(5)]
        rows.append([v[0],v[1].scale(2)+v[2].scale(2)+v[3],v[4]-v[2]])
    return rows

def step(jet,c,h,z,order):
    q,r=ip.coeffs(c,h,z); M=ip.local_majorant(q,r); qinv=q[0].reciprocal()
    a=[list(row) for row in jet]; qs=[-v*qinv for v in q]; rs=[[v*qinv for v in row] for row in r]
    for n in range(order-4):
        terms=[]
        for j in range(1,min(6,n)+1):
            m=n-j+5; terms.append((m,qs[j].scale(factorial(5)*comb(m,5))))
        for k,row in enumerate(rs):
            for j in range(min(k+1,n)+1):
                m=n-j+k; terms.append((m,row[j].scale(factorial(k)*comb(m,k))))
        denom=factorial(5)*comb(n+5,5)
        a.append([ip.sum_c(v*a[m][i] for m,v in terms).divint(denom) for i in range(3)])
    out=[]
    for k in range(5):
        row=[]
        for i in range(3):
            v=ip.sum_c(a[m][i].scale(comb(m,k)) for m in range(k,order+1))
            init=max(jet[j][i].upper() for j in range(5))
            err=ip.ceildiv(4*init*2**(4*M)*(order+1)**k,2**(order+1)); row.append(v.expand(err))
        out.append(row)
    return out,M

def evaluate(z,square,order=420):
    if square**3!=z or order<12: raise ValueError('invalid parameter/order')
    C=ip.C; grid=ip.GRID; jet=initial(square); c=C(); old=(1,0); Mmax=0
    path=[(0,1)]*(grid//8)+[(1,0)]*grid+[(0,-1)]*(grid//8)
    for direction in path:
        ratio=C(direction[0]*old[0]+direction[1]*old[1],direction[1]*old[0]-direction[0]*old[1])
        jet=[[v*ratio.power(k) for v in row] for k,row in enumerate(jet)]
        h=C(Q(direction[0],grid),Q(direction[1],grid)); jet,M=step(jet,c,h,z,order)
        Mmax=max(Mmax,M); c=c+h; old=direction
    if c.r.lo!=ip.SCALE or c.r.hi!=ip.SCALE or c.i.lo or c.i.hi: raise ArithmeticError('bad endpoint')
    jet[1]=[v*C(0,grid) for v in jet[1]]
    return [jet[0],jet[1]],Mmax

def kernel(periods):
    rows=[[getattr(v,component) for v in row] for row in periods for component in ('r','i')]
    cof=[[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]] for u,v in combinations(rows,2)]
    _,pivot=max((row[j].absmin(),j) for row in cof for j in range(3))
    valid=[row for row in cof if row[pivot].absmin()>0]
    if not valid: raise ArithmeticError('cannot certify rank two')
    quotients=[[ip.I(1) if j==pivot else row[j]/row[pivot] for j in range(3)] for row in valid]
    a,b,d=[ip.I(max(row[j].lo for row in quotients),min(row[j].hi for row in quotients)) for j in range(3)]
    return (0,3,4)[pivot],[a,b.scale(2),b.scale(2)-d,b,d],len(valid)

def search_height(ratios,pivot):
    indices=tuple(i for i in (0,3,4) if i!=pivot)
    width=max(1,max(ratios[i].hi-ratios[i].lo for i in indices)); k=0
    while width*10**(k+1)<=ip.SCALE: k+=1
    best=None
    for m in range(max(0,k-2),k+2):
        for factor in (1,2,3,5,7):
            w=strengthen(bound(ratios,indices,factor*10**m))
            if best is None or w['excluded_integer_height']>best['excluded_integer_height']: best=w
    return best

def certificate(digits=180,order=420):
    if not 80<=digits<=250: raise ValueError('supported scale: 80..250 digits')
    with precision(digits):
        out=[]
        for z,square in zip(ip.FIBERS,ip.SQUARES):
            periods,M=evaluate(z,square,order); pivot,ratios,count=kernel(periods)
            out.append({'z':str(z),'scale':ip.SCALE,'taylor_order':order,'pivot':pivot,'max_majorant':M,
                        'valid_cross_products':count,'ratios':[[v.lo,v.hi] for v in ratios],
                        'height':search_height(ratios,pivot),'unrestricted_invariant_hodge_rank':'unknown: 0 or 1'})
        return out

if __name__=='__main__':
    import argparse
    p=argparse.ArgumentParser(description=__doc__); p.add_argument('--digits',type=int,default=180); p.add_argument('--order',type=int,default=420)
    a=p.parse_args(); print(json.dumps(certificate(a.digits,a.order),indent=2))
