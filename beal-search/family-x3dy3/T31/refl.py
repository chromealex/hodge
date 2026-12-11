# Reflection for Cl(F0)[11], F0=Q(D^(1/3),zeta11): for even j, rank of joint localization (linear + quadratic place over 11)
# of the weight-j projections of global units (cyclotomic unit + exported certified units).  rank 2 = dim of unit part
# of V_(chi^j)  => c(1-j) <= c(j).   usage: refl.py D units-D.json
import sys
D=sys.argv[1]; U=sys.argv[2]
src=open('verifyT.py').read()
head=src[:src.index("out={}")]
blk=src[src.index("import importlib.util"):src.index("Xlin=(R,0);Xquad=(0,R)")]
code=head+"\nR1=[x for x in range(121) if (x**3-DD)%121==0];R1=R1[0];R=R1%p\n"+blk+r'''
Xlin=(R,0);Xquad=(0,R)
for j in (2,4,6,8):
    cy=project(lambda a:sadd(S1(O),zp(a)),j)[j]
    rows=[[cy[0],cy[1],cy[0],cy[1]]]
    for i,uu in enumerate(units):
        vq=project(lambda a,uu=uu:peval(uu,sscal(zp(a),Xquad)),j)[j]
        vl=project(lambda a,uu=uu:peval(uu,sscal(zp(a),Xlin)),j)[j]
        rows.append([vl[0],vl[1],vq[0],vq[1]])
    print("weight",j,"rank quad-only",rank([r[2:] for r in rows]),"rank lin-only",rank([r[:2] for r in rows]),"rank both",rank(rows),flush=True)
'''
sys.argv=['x',D,U,'1,0,0','-1']
exec(compile(code,'refl','exec'))
