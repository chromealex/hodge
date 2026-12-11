import sympy as sp, pickle
from fractions import Fraction as Fr
m=sp.Symbol('m')
unk,v=pickle.load(open('L6.pkl','rb'))
th=sp.Symbol('th')
Pj={}
for k,(i,j) in enumerate(unk): Pj[j]=Pj.get(j,0)+v[k]*th**i
def A(mm): return sp.Matrix([[ (72*mm**2-5)/(36*(mm+1)**2), -sp.Rational(1)*(mm-1)**2/(mm+1)**2],[1,0]])
def B(mm): return sp.Matrix([[ 2*(3*mm-1)*(3*mm+1)/(9*(mm+1)**2), -sp.Rational(1)*(mm-1)**2/(mm+1)**2],[1,0]])
q=sp.Symbol('q')   # base index: state s_q=(a_q,a_{q-1})x(b_q,b_{q-1})
T=sp.eye(4); rows=[]
for k in range(7):
    rows.append(T[0,:])   # c_{q+k} = e1^T T s_q
    T=sp.simplify(sp.kronecker_product(A(q+k),B(q+k))*T) if False else (sp.kronecker_product(A(q+k),B(q+k))*T).applyfunc(sp.cancel)
# L6 recurrence at m = q+6: sum_j P_j(m-j) c_{m-j} = sum_j P_j(q+6-j) c_{q+6-j}
tot=sp.zeros(1,4)
for j in range(7):
    tot+= Pj[j].subs(th,q+6-j)*rows[6-j]
tot=tot.applyfunc(lambda e: sp.factor(sp.cancel(e)))
print('identity in q (should be zero row):',tot)
