from sympy import *
import itertools
u=symbols('u1:5'); v=symbols('v1:5'); a=symbols('a1:5')
def B(u,v):
    M=zeros(4)
    for i in range(4):
        for j in range(4):
            if i!=j:
                k,l=[t for t in range(4) if t not in (i,j)]
                M[i,j]=u[k]*v[l]+u[l]*v[k]
    return M
def per(rows):
    return sum(prod(rows[i][s[i]] for i in range(len(rows))) for s in itertools.permutations(range(len(rows))))
A=symbols('A1:5'); Cc=symbols('C1:5')
print("per=aBc:", expand(per([A,u,v,Cc]) - (Matrix([A]).T.T*B(u,v)*Matrix(Cc))[0])==0)
one=(1,1,1,1)
e1=sum(a); e3=sum(prod(c) for c in itertools.combinations(a,3)); e4=prod(a)
print("detB1:", expand(B(one,a).det() + 4*(e1*e3-4*e4))==0)
print("Delta(1,(1,1,1,0))",B(one,(1,1,1,0)).det()," Delta(1,1)",B(one,one).det())
M=B(u,v); i=0; idx=[1,2,3]
print("minor:", factor(M.subs(u[0],0).extract(idx,idx).det()))
O=Matrix([[1,1,2],[7,-3,-6],[1,-3,3]]); C=Matrix([[0,1,1],[1,0,1],[1,1,0]])
print(O*C*O.T, O.det(), per([list(O.row(r)) for r in range(3)]))
# Lemma 2.3 rank<=2 lines
for w in [(-1,1,1,1),(1,-1,0,0)]:
    print(w, B(one,w).rank())
