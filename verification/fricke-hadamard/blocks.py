# Zagier blocks theta^2 - s(a th^2 + a th + b) + c s^2 (th+1)^2 ; L = (0,0,-16)
BLOCKS = {'A':(7,2,-8),'B':(9,3,27),'C':(10,3,9),'D':(11,3,-1),'E':(12,4,32),'F':(17,6,72),'L':(0,0,-16)}
from fractions import Fraction as Fr
def coeffs(abc, N):
    a,b,c = abc; u=[Fr(1), Fr(b)]
    for n in range(1,N-1):
        u.append(((a*n*n+a*n+b)*u[n] - c*n*n*u[n-1])/Fr((n+1)**2))
    return u[:N]
if __name__=='__main__':
    for k,v in BLOCKS.items():
        u=coeffs(v,40); print(k, v, all(x.denominator==1 for x in u), [int(x) for x in u[:8]])
