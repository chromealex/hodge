from seqs import load_ops, series
from lam2 import lam2
from math import comb
from fractions import Fraction
ops=load_ops()
B={}
for o in ops:
    a=series(o['operator'],5)
    b=[comb(2*n,n)*a[n] for n in range(5)]
    if b[1]==0: continue
    B[(b[2]/b[1]**2, b[3]/b[1]**3, b[4]/b[1]**4)]=o['new_number']
hits=[]
for o in ops:
    w=lam2(o['operator'],5)
    if w[1]==0: continue
    k=(w[2]/w[1]**2, w[3]/w[1]**3, w[4]/w[1]**4)
    if k in B: hits.append((o['new_number'],o['aesz'],B[k], w[1]))
print(len(hits)); print(hits[:60])
