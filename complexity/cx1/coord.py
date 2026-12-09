import itertools, random
from sympy import Matrix
n=4
perms=list(itertools.permutations(range(4)))
masks=[sum(1<<(4*i+s[i]) for i in range(4)) for s in perms]
cell=lambda i,j:4*i+j
G=[]
for r in perms:
  for c in perms:
    for tr in (0,1):
      G.append([ (cell(c[j],r[i]) if tr else cell(r[i],c[j])) for i in range(4) for j in range(4)])
def act(g,S): return sum(1<<g[b] for b in range(16) if S>>b&1)
sing=[S for S in range(1<<16) if all(bin(S&m).count('1')<=2 for m in masks)]
print("sets in Sing",len(sing))
reps={}
for S in sing:
  r=min(act(g,S) for g in G); reps.setdefault(r,0); reps[r]+=1
print("orbits",len(reps))
P=random.Random(1)
def hessrank(S,trials=3):
  best=0
  for _ in range(trials):
    x=[P.randint(1,10**6) if S>>b&1 else 0 for b in range(16)]
    H=[[0]*16 for _ in range(16)]
    for s in perms:
      cells=[cell(i,s[i]) for i in range(4)]
      for a in range(4):
        for b in range(4):
          if a==b: continue
          rest=[cells[k] for k in range(4) if k not in (a,b)]
          H[cells[a]][cells[b]]+=x[rest[0]]*x[rest[1]]
    best=max(best,Matrix(H).rank())
  return best
out=[]
for r in sorted(reps):
  k=bin(r).count('1'); rho=hessrank(r)
  adm = rho<=2*(k-3) and k>=3
  out.append((k,rho,17-k+(rho+1)//2,adm,r))
for o in sorted(out,reverse=True):
  r=o[4]; g='/'.join(''.join('#' if r>>(4*i+j)&1 else '.' for j in range(4)) for i in range(4))
  print(o[:4],g)
print("admissible",sum(o[3] for o in out))
