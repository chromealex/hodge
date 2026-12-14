import sympy as sp
from guessop import seq, guess
th=sp.symbols('X')
ids={'A':9001,'B':9002,'C':9003,'D':9004,'F':9006,'E':9005}
out=[]
for Xn,i in ids.items():
    a=seq(Xn,80); v=guess(a,4)[0]
    P=[sp.factor(sum(v[j*5+d]*th**d for d in range(5))) for j in range(5)]
    out.append('%d|L*%s|[%s]'%(i,Xn,','.join(str(p).replace('**','^') for p in P)))
open('fh_ops.txt','w').write('\n'.join(out)+'\n'); print('\n'.join(out))
