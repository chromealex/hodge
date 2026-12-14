import sympy as sp
from blocks import BLOCKS, coeffs
from guessop import guess
th=sp.symbols('X')
out=[]
for (X,Y,i) in [('E','F',9101),('D','D',9102),('A','D',9103),('C','E',9104)]:
    uX=coeffs(BLOCKS[X],160); uY=coeffs(BLOCKS[Y],160); a=[int(uX[n]*uY[n]) for n in range(160)]
    for J in range(1,9):
        ns=guess(a,J,4,20)
        if ns: break
    v=ns[0]
    P=[sp.factor(sum(v[j*5+d]*th**d for d in range(5))) for j in range(J+1)]
    out.append('%d|%s*%s|[%s]'%(i,X,Y,','.join(str(p).replace('**','^') for p in P)))
open('fh_ops2.txt','w').write('\n'.join(out)+'\n'); print('\n'.join(out))
