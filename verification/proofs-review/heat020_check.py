from fractions import Fraction as Fr
def V(p,a,b):
    s=Fr(0)
    for j in range(1,max(a,b)+1):
        cnt=p**(min(j,a)+min(j,b))-p**(min(j-1,a)+min(j-1,b))
        s+=cnt*Fr(2,(p-1)*p**(j-1))
    return s
for p in (5,13):
  for a in range(0,4):
    for b in range(0,a+1):
      v=V(p,a,b); f=2*(p+1)*Fr(p**b-1,p-1)+2*(a-b)*p**b
      tot=2*(v-2*a-2*b)
      claim=4*((p+1)*Fr(p**b-1,p-1)+(a-b)*p**b-a-b)
      assert v==f and tot==claim,(p,a,b,v,f)
print("V(a,b) and (3) consistent; n=1:",4*(6*1-2)*1, "p=5 n=2:",4*6*24//4-16, "p=13 n=2:",4*14*168//12-16)
