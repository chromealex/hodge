import itertools, numpy as np
def parse_type(t):
    parts=t.split('|')[1].strip().split()
    q=[int(c) for c in parts[0][2:]]; B=[[int(c) for c in w] for w in parts[1][2:].split(',')]
    return np.array(q),np.array(B)
def canon(q,B,perm):
    return (tuple(q[list(perm)]), tuple(sorted(tuple(r[list(perm)]) for r in B)))
def aut(q,B):
    k=len(q); base=canon(q,B,range(k)); return sum(canon(q,B,p)==base for p in itertools.permutations(range(k)))
def feats(t,f):
    q,B=parse_type(t); k=len(q); D=q.sum(); E=B-q
    rows=[tuple(r) for r in B]
    v=[f,D,k,np.linalg.matrix_rank(E),np.linalg.matrix_rank(B),len(set(rows)),max(rows.count(r) for r in rows),
       sum((r>0).sum()==1 for r in B),(B==0).sum(),(q==0).sum(),q.max(),B.max(),aut(q,B)]
    v+=sorted(q.tolist(),reverse=True)+[0]*(5-k)
    cs=sorted(((B>0).sum(0)).tolist(),reverse=True)+[0]*(5-k); v+=cs
    nz=sorted([(r>0).sum() for r in B]); v+=nz
    # gcd structure of E columns
    v+=[int(np.gcd.reduce(np.abs(E).ravel()))]
    return v
NAMES=['f','D','k','rankE','rankB','nrowdistinct','maxmult','npure','nzeroB','nzeroq','qmax','Bmax','aut']+[f'q{i}' for i in range(5)]+[f'colsupp{i}' for i in range(5)]+[f'rowsupp{i}' for i in range(6)]+['gcdE']
def primitive(t):
    q,B=parse_type(t)
    return all(min(q[j],B[:,j].min())==0 for j in range(len(q)))
