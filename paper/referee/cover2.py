import sys, pickle, itertools
from tpoly import TP, jacdet, roots
p=TP.p=int(sys.argv[1]) if len(sys.argv)>1 else 997
X=[TP.var(i) for i in range(6)]
_,P2=pickle.load(open("pi.pkl","rb")); P2=set(P2)
I=roots(lambda z:z*z+1,p); EPS=roots(lambda z:z*z+3,p); Z3=roots(lambda z:z**3-1,p)
def Q(u,v,w): return u*u+v*v+w*w-u*v-v*w-w*u
def D_of(As,Bs):
    TP.trunc=False
    F=sum((x**6 for x in X),TP()); S=sum((a*b for a,b in zip(As,Bs)),TP())
    assert (F-S).d=={}, "identity fails"
    TP.trunc=True
    return {tuple(e+1 for e in k) for k in jacdet([As[0],Bs[0],As[1],Bs[1],As[2],Bs[2]]).d}
def perm(a,s): # relabel: new[s[i]]=a[i]
    b=[0]*6
    for i in range(6): b[s[i]]=a[i]
    return tuple(b)
S6=list(itertools.permutations(range(6)))
G=[s for s in S6 if set(s[4:])=={4,5}]
x0,x1,x2,x3,x4,x5=X
def T(): TP.trunc=False
# shapes at s=0 in a reference placement
shapes={}
def fam_I():
    out=[]
    for lam in I:
        T(); U=x0*x1*x2; V=x3*x4*x5
        out.append(D_of([x0**2+x1**2+x2**2,x3**2+x4**2+x5**2,U-lam*V],[Q(x0**2,x1**2,x2**2),Q(x3**2,x4**2,x5**2),3*(U+lam*V)]))
    return out
def fam_II():
    out=[]
    for al in roots(lambda z:pow(z,6,p)+1,p):
      for i in I:
        T(); pp=x2**3+x3**3; qq=x4**3+x5**3
        out.append(D_of([x0-al*x1,pp+i*qq,x2*x3+x4*x5],[sum((x0**(5-j)*(al*x1)**j for j in range(6)),TP()),pp-i*qq,-2*Q(x2*x3,x4*x5,TP())]))
    return out
def fam_C():
    out=[]
    for r in roots(lambda z:z**3-2,p):
      for e in EPS:
        T(); x,y,z,a,b,c=X; V=a*b*c; pp=y**3+z**3
        out.append(D_of([x**2-r*y*z,a**2+b**2+c**2,pp+e*V],[x**4+r*x**2*y*z+r*r*y**2*z**2,a**4+b**4+c**4-a*a*b*b-a*a*c*c-b*b*c*c,pp-e*V]))
    return out
def fam_split():  # pair {0,1}, triple {2,3,5}, cube x4
    out=[]
    for e in EPS:
        T(); V=x2*x3*x5
        out.append(D_of([x0**2+x1**2,x2**2+x3**2+x5**2,x4**3+e*V],[x0**4-x0**2*x1**2+x1**4,Q(x2**2,x3**2,x5**2),x4**3-e*V]))
    return out
def fam_lines():
    out=[]; c=roots(lambda z:z**3-4,p)
    for i in I:
      for cc in c:
        T(); w=x0*x2; v=x1*x3; P=x4**2+x5**2; m=x4*x5
        W=cc*w; Vv=cc*v; Z1=-1*(P+i*m); Z2=-1*(P-i*m)
        pp=x0**3+x2**3; qq=x1**3+x3**3
        # R0 = (W^3+Vv^3+Z1^3+Z2^3)/2 ; F = (pp+i qq)(pp-i qq) - R0
        inv2=pow(2,p-2,p)
        for (X1,Y1),(X2,Y2) in [((W,Vv),(Z1,Z2)),((W,Z1),(Vv,Z2)),((W,Z2),(Vv,Z1))]:
          for z1 in Z3:
            for z2 in Z3:
              T()
              L1=X1+z1*Y1; M1=(X1*X1-z1*X1*Y1+z1*z1*Y1*Y1)*inv2
              L2=X2+z2*Y2; M2=(X2*X2-z2*X2*Y2+z2*z2*Y2*Y2)*inv2
              for j in I:
                T()
                out.append(D_of([L1,L2,pp+j*qq],[-1*M1,-1*M2,pp-j*qq]))
    return out
shapes={'I':fam_I(),'II':fam_II(),'C':fam_C(),'split':fam_split(),'lines':fam_lines()}
pickle.dump(shapes,open("shapes.pkl","wb"))
# 1) all S6 placements: persistent ones and union
tot=set()
for name,sups in shapes.items():
    U=set(); npers=0; partial=0
    for sup in sups:
        for s in S6:
            ps={perm(a,s) for a in sup}
            k=len(ps&P2)
            if k==len(ps): U|=ps; npers+=1
            elif k: partial+=1
    print(name,"branches",len(sups),"persistent placements",npers,"partial",partial,"span",len(U),"new",len(U-tot))
    tot|=U
print("union over all S6 placements",len(tot),tot==P2, "subset",tot<=P2)
