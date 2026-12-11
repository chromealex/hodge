import itertools, mpmath as mp
mp.mp.dps=50
def U(t,T):
  R=mp.mpf(1)/10
  return [ R*(t-T)**2/(t*(t-1)*T**2*(T-1)**2), R*T**2*(T-1)**2/(t*(t-1)*(t-T)**2),
    R*(t-T)**2*(T-1)**2/(t*T**2), R*(t-1)**4*T**2/(t*(t-T)**2*(T-1)**2),
   -R*(t-T)**2*T**2/((t-1)*(T-1)**2), -R*t**4*(T-1)**2/((t-1)*(t-T)**2*T**2)]
def partitions(s):
  if not s: yield []; return
  f=s[0]
  for p in partitions(s[1:]):
    for i in range(len(p)):
      yield p[:i]+[[f]+p[i]]+p[i+1:]
    yield [[f]]+p
pt=(mp.mpf(7)/3+mp.mpf(1)/7j, mp.mpf(-2)/5+mp.mpf(1)/3j)
def rank(F):
  cols=[]
  h=mp.mpf(10)**-20
  f0=F(*pt)
  J=mp.matrix(len(f0),2)
  for j in range(2):
    p=list(pt); p[j]+=h; f1=F(*p)
    p=list(pt); p[j]-=h; f2=F(*p)
    for i in range(len(f0)): J[i,j]=(f1[i]-f2[i])/(2*h)
  # rank via 2x2 minors
  m=0
  for a in range(len(f0)):
    for b in range(a+1,len(f0)):
      m=max(m,abs(J[a,0]*J[b,1]-J[a,1]*J[b,0]))
  n1=max(abs(J[i,j]) for i in range(len(f0)) for j in range(2))
  return (2 if m>1e-25 else (1 if n1>1e-25 else 0)), m
for P in partitions(list(range(6))):
  if len(P)<2: continue
  def F(t,T,P=P):
    u=U(t,T); return [sum(u[i] for i in B) for B in P[:-1]]
  r,m=rank(F)
  if r<2: print('block sums degenerate',P,r,mp.nstr(m,5))
  # moduli of blocks: ratios inside blocks
  def G(t,T,P=P):
    u=U(t,T); out=[]
    for B in P:
      A=sum(u[i] for i in B)
      out+= [u[i]/A for i in B[:-1]]
    return out
  if sum(len(B)-1 for B in P)>=2:
    r2,m2=rank(G)
    if r2<2: print('fibre coords degenerate',P,r2,mp.nstr(m2,5))
print("---- moduli maps")
for P in partitions(list(range(6))):
  if len(P)<2: continue
  def H(t,T,P=P):
    u=U(t,T); out=[]; k0=1
    for B in P:
      A=sum(u[i] for i in B); k0*=A**len(B)
      if len(B)>=2:
        pr=1
        for i in B: pr*=u[i]/A
        out.append(pr)
    return [k0]+out
  r,m=rank(H)
  if r<2: print('moduli map degenerate',P,r,mp.nstr(m,5))
