"""D=2, j=8 (kappa=1-2X+X^2, t0=-2): global weight data + AR146-type functional, using engine rows."""
import json,sys
sys.argv=[sys.argv[0],'2','../T31/units-D2.json','1,-2,1','-2']
# reuse verifyT helpers by exec of its top part (arithmetic + projections) -- import the functions we need
src=open('../T31/verifyT.py').read()
cut=src.index('# ---------- 1. local data at 11 ----------')
exec(src[:cut])
import importlib
N=10
exec(src[src.index('def sz():'):src.index('Xlin=(R,0);Xquad=(0,R)')])
R=7; units=json.load(open('../T31/units-D2.json'))["units"]
Xlin=(R,0);Xquad=(0,R)
abv={k:project(ab,k)[k] for k in range(1,10)}
theta=sc((1,2),pow(3,-1,p));it=pw(theta,-1)
def stdv(u,X,k):
    Pq=project(std(u,X),k); assert all(x==Z for x in Pq[1:k]); return Pq[k]
# choose unit with nonzero quad std at 6,8 and minors at 7,9
for idx,u in enumerate(units):
    vq={k:stdv(u,Xquad,k) for k in range(5,10)}
    if all(vq[k]!=Z for k in (6,8)) and all((vq[k][0]*abv[k][1]-vq[k][1]*abv[k][0])%p for k in (7,9)): break
vl={k:stdv(u,Xlin,k) for k in range(5,10)}
print("unit",idx,"quad std",vq,"\n lin std",vl,"\n ab",{k:abv[k] for k in range(5,10)})
for k in range(5,10):
    print(k,"theta*lin std",mul(theta,vl[k]),"theta*ab",mul(theta,abv[k]))
# ---- weight 5: d_5 check. local quad weight-5 line spanned by y0/theta, y0=(3,2); linear: no weight 5 in local image (R2)
y0=(3,2); line=mul(y0,it)
# second unit for weight 5 ambient: std of another unit or ab
cands=[('std%d'%i,stdv(units[i],Xquad,5),stdv(units[i],Xlin,5)) for i in range(len(units))]+[('ab',abv[5],abv[5])]
def quadfun(v):  # F11-coordinate of v modulo the line F11*line : use the 2x2 det with line
    return (v[0]*line[1]-v[1]*line[0])%p
def linfun(v):   # weight-5 coefficient at linear; must vanish. it is in theta^-1 F11 -> rational coord of theta*v
    t=mul(theta,v); return t
print("weight-5 local data (quad mod line, theta*lin):")
for nm,q,l in cands[:6]+cands[-1:]: print(nm,quadfun(q),mul(theta,l))
