"""D=2 global weight data at both 11-adic places (R=7): ambient ranks per weight, reflection minors, d_k for k=1..9."""
import json,sys
sys.argv=[sys.argv[0],'2','../T31/units-D2.json','1,-2,1','-2']
src=open('../T31/verifyT.py').read()
exec(src[:src.index('# ---------- 1. local data at 11 ----------')])
N=10
exec(src[src.index('def sz():'):src.index('Xlin=(R,0);Xquad=(0,R)')])
R=7; units=json.load(open('../T31/units-D2.json'))["units"]
Xlin=(R,0);Xquad=(0,R)
theta=sc((1,2),pow(3,-1,p));it=pw(theta,-1)
def proj(f,k):
    P=project(f,k); assert all(x==Z for x in P[1:k]),k; return P[k]
out={}
# reflection minors (even weights) at quadratic place vs cyclotomic unit
refl={}
for j in (2,4,6,8):
    cy=proj(lambda a:sadd(S1(O),zp(a)),j)
    refl[j]=[det2(proj(lambda a,uu=uu:peval(uu,sscal(zp(a),Xquad)),j),cy) for uu in units]
print("reflection minors per unit",refl)
amb={}
for k in range(1,10):
    vs=[('u%d'%i,proj(std(u,Xquad),k),proj(std(u,Xlin),k)) for i,u in enumerate(units)]
    if k%2: a=proj(ab,k); vs.append(('ab',a,a))
    rows=[[q[0],q[1],mul(theta,l)[0],mul(theta,l)[1]] for _,q,l in vs]
    amb[k]=vs
    print(k,"ambient rank (quad||theta*lin)",rank(rows),"quad-only",rank([r[:2] for r in rows]),"lin-only",rank([r[2:] for r in rows]),
          "theta*lin imag parts zero:",all(r[3]==0 for r in rows))
json.dump({str(k):[(n,q,l) for n,q,l in v] for k,v in amb.items()},open('glob-D2.json','w'))
cy2=proj(lambda a:sadd(S1(O),zp(a)),2)
print("cy2",cy2,"units w2 quad",[proj(lambda a,uu=uu:peval(uu,sscal(zp(a),Xquad)),2) for uu in units])
print("std w2",[ (q,l) for _,q,l in amb[2]])
