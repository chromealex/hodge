# search rational points [u:v:w] on T_{D,j}: Tr_{E/Q}(eps^j (u+vX+wX^2)^11)=0, E=Q(X), X^3=D
import sys
from math import gcd
JJ=[int(x) for x in sys.argv[4].split(",")] if len(sys.argv)>4 else None
D=int(sys.argv[1]); eps=[int(c) for c in sys.argv[2].split(',')]; H=int(sys.argv[3])
def mul(a,b):
    c=[0,0,0]
    for i in range(3):
        for j in range(3):
            if i+j<3: c[i+j]+=a[i]*b[j]
            else: c[i+j-3]+=a[i]*b[j]*D
    return c
ep=[[1,0,0]]
for j in range(10): ep.append(mul(ep[-1],eps))
# trace of a+bX+cX^2 = 3a ; so need constant coeff of eps^j z^11 = 0
found=[]
for u in range(-H,H+1):
  for v in range(-H,H+1):
    for w in range(-H,H+1):
      if (u,v,w)==(0,0,0) or gcd(gcd(u,v),w)!=1: continue
      # projective: first nonzero coordinate positive
      f=[t for t in (u,v,w) if t!=0][0]
      if f<0: continue
      z=[u,v,w]; z2=mul(z,z); z4=mul(z2,z2); z8=mul(z4,z4); z11=mul(mul(z8,z2),z)
      for j in (JJ if JJ else range(11)):
        c=mul(ep[j],z11)
        if c[0]==0: found.append((j,(u,v,w),c))
for f in found: print("POINT D=%d j=%d z=%s eps^j z^11=%s"%(D,f[0],f[1],f[2]))
print("done",len(found))
