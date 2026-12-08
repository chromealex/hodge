import json,itertools,sys
from derive35cubic import construct

def audit(bits=30,depth=3,localizer=None,hilbert_hook=None):
 m=3**bits; big=m*9; dg=construct(bits+7); g=dg['uniformizerPolynomial']; assert dg['precision']>=bits+2
 z=(0,0); o=(1,0); w=(0,1)
 def aa(a,b,mod=m):return ((a[0]+b[0])%mod,(a[1]+b[1])%mod)
 def am(a,b,mod=m):return ((a[0]*b[0]-2*a[1]*b[1])%mod,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%mod)
 def sca(a,k,mod=m):return tuple(x*k%mod for x in a)
 def ai(a):return sca((a[0]-a[1],-a[1]),pow((a[0]**2-a[0]*a[1]+2*a[1]**2)%m,-1,m))
 def ord3(x):
  if not x:return bits
  n=0
  while x%3==0:x//=3;n+=1
  return n
 # Basis 1,pi,pi²,q,pi*q,pi²*q/3; q=omega-1.
 weights=[0,2,4,3,5,1]; den=[1]*5+[3]; Z=(z,)*6
 def c(a):return (a,)+Z[1:]
 def n(a):return c((a%m,0))
 E=[tuple(o if i==j else z for i in range(6)) for j in range(6)];one=E[0];pi=E[1];q=E[3];ww=c(w)
 def add(a,b):return tuple(aa(x,y) for x,y in zip(a,b))
 def scale(a,s):return tuple(sca(x,s) for x in a)
 def sub(a,b):return add(a,scale(b,-1))
 T={}
 for i in range(6):
  for j in range(i,6):
   a=[[z]*5 for _ in range(3)];a[i//3+j//3][i%3+j%3]=o
   for y in range(2,1,-1):
    for x in range(5):
     for k in [0,1]:a[k][x]=aa(a[k][x],sca(a[y][x],-3,big),big)
   for y in range(2):
    for x in range(4,2,-1):
     for k in range(3):a[y][x-3+k]=aa(a[y][x-3+k],am(a[y][x],sca(g[k],-1,big),big),big)
   r=[]
   for k in range(6):
    b=sca(a[k//3][k%3],den[k],big);d=den[i]*den[j];assert all(x%d==0 for x in b);r.append(tuple(x//d%m for x in b))
   T[i,j]=tuple(r)
 def mul(a,b):
  r=[z]*6
  for i,ai0 in enumerate(a):
   if ai0==z:continue
   for j,bj in enumerate(b):
    if bj==z:continue
    h=am(ai0,bj)
    for k,t in enumerate(T[min(i,j),max(i,j)]):
     if t!=z:r[k]=aa(r[k],am(h,t))
  return tuple(r)
 def powe(a,e):
  b=one
  while e:
   if e%2:b=mul(a,b)
   a=mul(a,a);e//=2
  return b
 def val(a):return min(6*bits,*(6*min(map(ord3,x))+weights[i] for i,x in enumerate(a)))
 def residue(a):return tuple(x%3 for x in a[0])
 def invunit(a):
  assert val(a)==0
  b=c(ai(residue(a)))
  for i in range(8):b=mul(b,sub(n(2),mul(a,b)))
  assert mul(a,b)==one
  return b
 def base_scale(a,b):return tuple(am(x,b) for x in a)
 a0=tuple(x//3 for x in g[0]);a0i=ai(a0)
 rho=base_scale(scale(add(add(E[5],base_scale(E[4],tuple(x//3 for x in g[2]))),base_scale(q,tuple(x//3 for x in g[1]))),-1),a0i)
 assert val(rho)==1 and mul(rho,pi)==q
 rhoinv3=scale(mul(pi,add(q,n(3))),-1)
 def divrho(a):
  b=mul(a,rhoinv3);assert all(x%3==0 for t in b for x in t);return tuple(tuple(x//3 for x in t) for t in b)
 def lead(a,j):
  for _ in range(j):a=divrho(a)
  return residue(a)
 # pi inverse times 3, from cubic equation
 piinv3=base_scale(scale(add(add(E[2],base_scale(pi,g[2])),c(g[1])),-1),a0i)
 # v=w+3+pi
 v=add(add(ww,n(3)),pi);
 f=[1,12,78,312,819,1248,494,-2340,-4719,-2392,4212,4992,-208,-3456,960]
 y=Z
 for a in f:y=add(mul(y,v),n(a))
 assert val(y)>=6*bits-12
 delta=add(powe(add(v,n(2)),2),n(4));omega=add(one,q)
 # Unit filtration basis: cube generators at 3,6,9; choose complement at every level.
 levels={};unitcols=[];cubecols=[]
 rp=[powe(rho,j) for j in range(11)]
 for j in range(1,10):
  candidates=[]
  for k in range(1,4):
   for b in [o,w]:
    a=powe(add(one,base_scale(rp[k],b)),3);d=sub(a,one)
    if val(d)==j:candidates.append((a,lead(d,j),'cube'))
  candidates.extend((add(one,base_scale(rp[j],b)),b,'unit') for b in [o,w])
  basis=[];span={(0,0)}
  for a,b,tag in candidates:
   b=tuple(x%3 for x in b)
   if b in span:continue
   basis.append((a,b,tag));span={((x[0]+k*b[0])%3,(x[1]+k*b[1])%3) for x in span for k in range(3)}
   if len(basis)==2:break
  assert len(basis)==2
  levels[j]=[(b,tag,[one,invunit(a),powe(invunit(a),2)]) for a,b,tag in basis]
  for b,tag,_ in levels[j]: (unitcols if tag=='unit' else cubecols).append((j,b))
 assert len(unitcols)==13 and len(cubecols)==5
 def char(a):
  nn=val(a);assert nn<6*bits-25
  for _ in range(nn):a=divrho(a)
  a=powe(a,8);coords=[nn%3]
  for j in range(1,10):
   d=sub(a,one);assert val(d)>=j
   l=lead(d,j) if val(d)==j else z
   (b,t,ap),(c0,u,bp)=levels[j]
   r,s=next((r,s) for r in range(3) for s in range(3) if tuple((r*x+s*y)%3 for x,y in zip(b,c0))==l)
   if t=='unit':coords.append(2*r%3)
   if u=='unit':coords.append(2*s%3)
   a=mul(a,mul(ap[r],bp[s]))
  assert val(sub(a,one))>=10
  return coords
 # verify cubes and basis generators, quotient character multiplicativity
 controls=0
 for j in range(1,10):
  for b in [o,w]:
   a=add(one,base_scale(rp[j],b));assert char(powe(a,3))==[0]*14;controls+=1
 for a in [rho,pi,omega,add(one,rho),add(one,base_scale(rp[2],w))]:
  for b in [rho,pi,omega,add(one,rho)]:
   assert char(mul(a,b))==[(x+y)%3 for x,y in zip(char(a),char(b))];controls+=1
 # Square roots: inputs in K, choose sqrt in K using Newton and pi normalization;
 # for radicand in M use rho normalization. All odd residue characteristic.
 def sqrt(a,inK=False):
  va=val(a)
  if va>=6*bits-30 or va%2 or (inK and va%4):return None
  b=a
  for _ in range(va):b=divrho(b)
  r=residue(b); root=next((x for x in itertools.product(range(3),repeat=2) if tuple(t%3 for t in am(x,x))==r),None)
  if root is None:return None
  y=c(root)
  for _ in range(8):y=base_scale(add(y,mul(b,invunit(y))),(pow(2,-1,m),0))
  y=mul(y,powe(rho,va//2));rv=val(sub(mul(y,y),a));assert rv>va+20
  # For input in K, square root iff normalized K residue is square. rho²/pi is a unit in K? rho² = q²/pi² not K.
  # Newton/Hensel in M could produce root outside K. Check conjugation q->-3-q on y.
  if inK:
   # q coefficient vanishes at sufficient precision iff y is K (error bounded, involution preserves valuation).
   if min(6*min(map(ord3,y[i]))+weights[i] for i in [3,4,5])<6*bits-50:return None
   y=y[:3]+Z[3:]
   rv=val(sub(mul(y,y),a));assert rv>2*val(y) and rv>100
  return y,rv
 rad=mul(delta,sub(scale(omega,3),one))
 s,sv=sqrt(rad);assert s is not None
 sResidualBound=min(sv,6*bits-12);assert sResidualBound>2*val(s)
 sBound=sResidualBound-val(s)
 if hilbert_hook is not None:
  return hilbert_hook(one=one,zero=Z,rho=rho,omega=omega,add=add,sub=sub,mul=mul,powe=powe,base_scale=base_scale,char=char,val=val,lead=lead,unitcols=unitcols,bound=6*bits-18)
 if localizer is not None:
  return localizer(v,omega,s,one,Z,n,mul,add,sub,char,val,sBound,6,10)
 def curve(x):
  x2=mul(x,x);x3=mul(x2,x);xx=add(x2,x)
  N=sub(mul(v,sub(sub(x3,scale(x,3)),one)),scale(xx,9));D=add(sub(add(x3,scale(x2,3)),one),mul(v,xx));return N,D,mul(delta,add(powe(add(N,scale(D,2)),2),scale(powe(D,2),4)))
 def rank(rows):
  a=[r[:] for r in rows];k=0
  for j in range(14):
   i=next((i for i in range(k,len(a)) if a[i][j]),None)
   if i is None:continue
   a[i],a[k]=a[k],a[i];a[k]=[x*pow(a[k][j],-1,3)%3 for x in a[k]]
   for i in range(k+1,len(a)):a[i]=[(x-a[i][j]*y)%3 for x,y in zip(a[i],a[k])]
   k+=1
  return k
 basis=[];trials=roots=usable=0;pp=[powe(pi,j) for j in range(depth)];digits=list(itertools.product(range(3),repeat=2))
 # precision loses at most 6*va via repeated division (actual loss 1 per division, conservative).
 for ds in itertools.product(digits,repeat=depth):
  x=Z
  for j,d in enumerate(ds):x=add(x,base_scale(pp[j],d))
  trials+=1;N,D,rhs=curve(x);root=sqrt(rhs,True)
  if root is None:continue
  roots+=1;y,yr=root
  for yy in [y,scale(y,-1)]:
   H=sub(N,mul(v,D));ZZ=sub(yy,mul(delta,D));cc=sub(scale(omega,3),v);a=add(mul(cc,ZZ),mul(sub(delta,s),H));b=add(mul(cc,ZZ),mul(add(delta,s),H));va,vb=val(a),val(b)
   yResidualBound=min(yr,6*bits-12);assert yResidualBound>2*val(yy)
   bound=min(yResidualBound-val(yy),sBound,6*bits-12)
   if bound<max(va,vb)+20 or bound-6*(max(va,vb)+9)<10:continue
   row=[(x-y)%3 for x,y in zip(char(a),char(b))];usable+=1
   if rank([q['row'] for q in basis]+[row])>len(basis):
    basis.append(dict(x=x,y=yy,row=row,valuations=[va,vb],bound=bound,yResidual=yr,yVal=val(yy)));print('RANK',len(basis),row,flush=True,file=sys.stderr)
   if len(basis)==7:break
  if len(basis)==7:break
 return dict(bits=bits,degree=12,weights=weights,field=dg,unitColumns=unitcols,cubeColumns=cubecols,controls=controls,radicandRoot=s,radicandValuation=val(rad),radicandResidual=sv,radicandErrorLowerBound=sBound,trials=trials,roots=roots,usable=usable,rank=len(basis),basis=basis)
if __name__=='__main__':print(json.dumps(audit(bits=int(sys.argv[2]) if len(sys.argv)>2 else 30,depth=int(sys.argv[1]) if len(sys.argv)>1 else 2),indent=2))
