"""D=2 curves with linear regime R3 and quadratic regime R2 (j=1, j=7): rows, P logs, functional.
usage: jR3R2.py name k0,k1,k2 t0num/den  -> writes <name>-data.json"""
import sys,json
from fractions import Fraction
name=sys.argv[1]; kap=tuple(int(c) for c in sys.argv[2].split(',')); t0=Fraction(sys.argv[3])
# ---- quadratic R2 rows + P quad raw log from verifyT code (AR145/AR143 formulas)
src=open('../T31/verifyT.py').read()
argv_save=sys.argv
sys.argv=[sys.argv[0],'2','../T31/units-D2.json',','.join(map(str,kap)),str(t0)]
g={}
exec(src[:src.index('# ---------- 1. local data at 11 ----------')],g)
exec('''
R1=[x for x in range(121) if (x**3-DD)%121==0][0];R=R1%p
def kappa(X,q):return addq(addq((kap[0]%q,0),scq(X,kap[1],q),q),scq(mulq(X,X,q),kap[2],q),q)
XL=(R1,0);XQ=(0,R1)
bL=scq(kappa(XL,121),pow(4,-1,121),121);bQ=scq(kappa(XQ,121),pow(4,-1,121),121)
L=pwq(bQ,120,121);Lres=((L[0]-1)//p%p,L[1]//p%p);assert Lres!=Z
Dq=sc(Lres,-pow(3,-1,p));assert pw(Dq,60)==(10,0),"quad: leading square not a nonsquare (not R2)"
bq=(bQ[0]%p,bQ[1]%p);aq=pw(bq,11)
a=aq;b=bq;D=Dq
''',g)
blk=src[src.index('def sparse_mul(A,B):'):src.index('ranks=[rank(linear)')]
blk=blk.replace("for k in range(10,5,-1):\n    row=[]","for k in []:\n    row=[]")
exec(blk,g)
quad=g['quadratic']
print("quad R2 rows rank",g['rank'](quad),"deep(k<=9)",g['rank'](quad[2:]))
# P quad raw log (AR143 formula, needs aa=b^11 at quad: R2)
exec(src[src.index('def tP(X,q):'):src.index('YP121=tP(XQ,121)')],g)
exec(src[src.index('def P_data(X):'):src.index('P1,c1=P_data(Xlin)')],g)
P2,c2=g['P_data'](g['XQ'] if False else (0,g['R']))
P2f=[w for x in P2 for w in x]; c2f=[w for x in c2 for w in x]
print("P quad (formula)",P2f,"c quad",c2f)
sys.argv=argv_save
json.dump({'quad':quad,'P2':P2f,'c2':c2f},open('%s-quad.json'%name,'w'))
