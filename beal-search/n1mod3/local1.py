# n=3j+1, w=2^j: 2w^3 - x^3 = y^q.  Frey (A=1,u=-x; B=2,v=w): Y^2 = X^3 - 6wx X + 2(2w^3 + x^3), Delta = -432*4*y^(2q)
import cypari2, collections
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
def E(x,w): return pari.ellinit([0,0,0,-6*w*x,2*(2*w**3+x**3)])
M=2**11; c2=collections.Counter()
for j in range(0,13):
  for x in range(1,M,2):
    w=2**j*(1+M*5)
    c2[(min(j,12) if j<2 else 'j>=2' if j<12 else 12, x%8, int(pari.elllocalred(E(x,w),2)[0]))]+=1
for k in sorted(c2, key=str): print(k, c2[k])
M=3**6; c3=collections.Counter()
for w in range(1,M):
  if w%3==0: continue
  for x in range(M):
    if (2*w**3-x**3)%3==0: 
      # 3|y only possible with v3=1 -> not a q-th power; skip
      if (2*w**3-x**3)%9!=0: continue
    c3[int(pari.elllocalred(E(x,w),3)[0])]+=1
print('v3(N):',c3)
