import json,itertools,sys
from derive33sextic import construct

def audit(bits=30,depth=3,localizer=None,hilbert_hook=None):
 m=3**bits; dg=construct(bits+7); g=dg['uniformizerPolynomial']; assert dg['precision']>=bits+2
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
 # Basis 1, pi, ..., pi^5 over the unramified quadratic field.
 weights=list(range(6)); g=[(a,0) for a in g]; Z=(z,)*6
 def c(a):return (a,)+Z[1:]
 def n(a):return c((a%m,0))
 E=[tuple(o if i==j else z for i in range(6)) for j in range(6)];one=E[0];pi=E[1]
 def add(a,b):return tuple(aa(x,y) for x,y in zip(a,b))
 def scale(a,s):return tuple(sca(x,s) for x in a)
 def sub(a,b):return add(a,scale(b,-1))
 T={}
 for i in range(6):
  for j in range(i,6):
   a=[z]*11;a[i+j]=o
   for k in range(10,5,-1):
    for l in range(6):a[k-6+l]=aa(a[k-6+l],am(a[k],sca(g[l],-1)))
   T[i,j]=tuple(a[:6])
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
 a0=tuple(x//3 for x in g[0]);a0i=ai(a0);rho=pi
 rhoinv3=base_scale(scale(tuple(g[i+1] if i<5 else o for i in range(6)),-1),a0i)
 assert mul(rho,rhoinv3)==n(3)
 def divrho(a):
  b=mul(a,rhoinv3);assert all(x%3==0 for t in b for x in t);return tuple(tuple(x//3 for x in t) for t in b)
 def lead(a,j):
  for _ in range(j):a=divrho(a)
  return residue(a)
 v=sub(rhoinv3,one)
 f=[1,12,78,312,819,1248,494,-2340,-4719,-2392,4212,4992,-208,-1704,-792]
 y=Z
 for a in f:y=add(mul(y,v),n(a))
 assert val(y)>=6*bits-12
 delta=add(powe(add(v,n(2)),2),n(4))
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
 # Square roots: inputs in K, choose sqrt in K using Newton and pi normalization;
 # for radicand in M use rho normalization. All odd residue characteristic.
 def sqrt(a,inK=False):
  va=val(a)
  if va>=6*bits-30 or va%2:return None
  b=a
  for _ in range(va):b=divrho(b)
  r=residue(b); root=next((x for x in itertools.product(range(3),repeat=2) if tuple(t%3 for t in am(x,x))==r),None)
  if root is None:return None
  y=c(root)
  for _ in range(8):y=base_scale(add(y,mul(b,invunit(y))),(pow(2,-1,m),0))
  y=mul(y,powe(rho,va//2));rv=val(sub(mul(y,y),a));assert rv>va+20
  # A root found in M need not be in K. Project to K and check again.
  if inK:
   # Reject if a coefficient of the unramified generator is not tiny.
   if min(6*ord3(y[i][1])+weights[i] for i in range(6))<6*bits-50:return None
   y=tuple((a,0) for a,b in y)
   rv=val(sub(mul(y,y),a));assert rv>2*val(y) and rv>100
  return y,rv
 omega_root=sqrt(n(-3),True);assert omega_root is not None
 omega=base_scale(sub(omega_root[0],one),(pow(2,-1,m),0))
 omegaRes=val(add(add(mul(omega,omega),omega),one));omegaDer=val(add(scale(omega,2),one))
 assert omegaRes>2*omegaDer and omegaDer==3
 omegaBound=min(omegaRes,6*bits-12)-omegaDer
 assert all(b==0 for a,b in omega)
 # verify cubes and basis generators, quotient character multiplicativity
 controls=0
 for j in range(1,10):
  for b in [o,w]:
   a=add(one,base_scale(rp[j],b));assert char(powe(a,3))==[0]*14;controls+=1
 for a in [rho,pi,omega,add(one,rho),add(one,base_scale(rp[2],w))]:
  for b in [rho,pi,omega,add(one,rho)]:
   assert char(mul(a,b))==[(x+y)%3 for x,y in zip(char(a),char(b))];controls+=1
 omegas=[omega,mul(omega,omega)]
 roots_data=[]
 for oo in omegas:
  ss,sv=sqrt(mul(delta,sub(scale(oo,3),one)),True)
  assert all(b==0 for a,b in ss)
  sr=min(sv,omegaBound+6,6*bits-12);assert sr>2*val(ss)
  roots_data.append((ss,sv,sr-val(ss)))
 if hilbert_hook is not None:
  return hilbert_hook(one=one,zero=Z,rho=rho,omega=omega,add=add,sub=sub,mul=mul,powe=powe,base_scale=base_scale,char=char,val=val,lead=lead,unitcols=unitcols,bound=6*bits-18)
 if localizer is not None:
  parts=[localizer(v,oo,ss,one,Z,n,mul,add,sub,char,val,min(sb,omegaBound,6*bits-12),6,10) for oo,(ss,sv,sb) in zip(omegas,roots_data)]
  # The image of k*/k*^3 inside the auxiliary unramified field.
  ambient=[char(pi)]+[char(add(one,rp[j])) for j in range(1,10)]
  return dict(parts=parts,baseFieldAmbient=ambient)
 def curve(x):
  x2=mul(x,x);x3=mul(x2,x);xx=add(x2,x)
  N=sub(mul(v,sub(sub(x3,scale(x,3)),one)),scale(xx,9));D=add(sub(add(x3,scale(x2,3)),one),mul(v,xx));return N,D,mul(delta,add(powe(add(N,scale(D,2)),2),scale(powe(D,2),4)))
 def rank(rows):
  a=[r[:] for r in rows];k=0
  for j in range(28):
   i=next((i for i in range(k,len(a)) if a[i][j]),None)
   if i is None:continue
   a[i],a[k]=a[k],a[i];a[k]=[x*pow(a[k][j],-1,3)%3 for x in a[k]]
   for i in range(k+1,len(a)):a[i]=[(x-a[i][j]*y)%3 for x,y in zip(a[i],a[k])]
   k+=1
  return k
 basis=[];trials=roots=usable=0;pp=[powe(pi,j) for j in range(depth)];digits=[(i,0) for i in range(3)]
 # precision loses at most 6*va via repeated division (actual loss 1 per division, conservative).
 for ds in itertools.product(digits,repeat=depth):
  x=Z
  for j,d in enumerate(ds):x=add(x,base_scale(pp[j],d))
  trials+=1;N,D,rhs=curve(x);root=sqrt(rhs,True)
  if root is None:continue
  roots+=1;y,yr=root
  for yy in [y,scale(y,-1)]:
   H=sub(N,mul(v,D));ZZ=sub(yy,mul(delta,D))
   yResidualBound=min(yr,6*bits-12);assert yResidualBound>2*val(yy)
   row=[];details=[]
   for oo,(ss,sv,sb) in zip(omegas,roots_data):
    cc=sub(scale(oo,3),v);a=add(mul(cc,ZZ),mul(sub(delta,ss),H));b=add(mul(cc,ZZ),mul(add(delta,ss),H));va,vb=val(a),val(b)
    bound=min(yResidualBound-val(yy),sb,omegaBound,6*bits-12)
    if bound<max(va,vb)+20 or bound-6*(max(va,vb)+9)<10:break
    row.extend((x-y)%3 for x,y in zip(char(a),char(b)));details.append(dict(valuations=[va,vb],bound=bound))
   if len(row)!=28:continue
   usable+=1
   if rank([q['row'] for q in basis]+[row])>len(basis):
    basis.append(dict(x=x,y=yy,row=row,details=details,yResidual=yr,yVal=val(yy)));print('RANK',len(basis),row,flush=True,file=sys.stderr)
   if len(basis)==8:break
  if len(basis)==8:break
 return dict(bits=bits,degree=12,weights=weights,field=dg,unitColumns=unitcols,cubeColumns=cubecols,controls=controls,omega=omega,omegaResidual=omegaRes,omegaDerivative=omegaDer,omegaErrorLowerBound=omegaBound,radicandRoots=[r[0] for r in roots_data],radicandResiduals=[r[1] for r in roots_data],radicandErrorLowerBounds=[r[2] for r in roots_data],trials=trials,roots=roots,usable=usable,rank=len(basis),basis=basis)
if __name__=='__main__':print(json.dumps(audit(bits=int(sys.argv[2]) if len(sys.argv)>2 else 30,depth=int(sys.argv[1]) if len(sys.argv)>1 else 2),indent=2))
