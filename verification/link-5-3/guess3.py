import pickle, sympy as sp
from fractions import Fraction as Fr
c=pickle.load(open('c.pkl','rb'))
r,d=6,6
unk=[(i,j) for i in range(r+1) for j in range(d+1)]
rows=[[ (Fr(n-j)**i*c[n-j] if n-j>=0 else 0) for (i,j) in unk] for n in range(60)]
M=sp.Matrix(rows); ns=M.nullspace(); print(len(ns))
v=ns[0]; v=v/[q for q in v if q!=0][-1]
x,th=sp.symbols('x theta')
P={j:sp.factor(sum(v[k]*th**i for k,(i,jj) in enumerate(unk) if jj==j)) for j in range(d+1)}
for j in P: print(j,P[j])
pickle.dump((unk,list(v)),open('L6.pkl','wb'))
# check on all 160 terms
rows=[[ (Fr(n-j)**i*c[n-j] if n-j>=0 else 0) for (i,j) in unk] for n in range(len(c))]
print('check', all(sum(Fr(int(sp.numer(v[k])),int(sp.denom(v[k])))*row[k] for k in range(len(unk)))==0 for row in rows))
