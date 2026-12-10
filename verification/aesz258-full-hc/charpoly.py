import sys, sympy as sp
x=sp.symbols('x')
t1={17:-108,41:84,73:132,89:-540,97:-140,113:None}
import subprocess
res={}
for line in open('tr2.txt'):
    p,_,_,t2=map(int,line.split())
    a1=int(subprocess.check_output(['./trace258',str(p),'1','1']).split()[-1])
    c2=(a1*a1-t2)//2; assert (a1*a1-t2)%2==0
    P=x**4-a1*x**3+c2*x**2-p**3*a1*x+p**6
    rts=sp.Poly(P,x).nroots(n=30)
    ab=[abs(r)/sp.Float(p)**sp.Rational(3,2) for r in rts]
    fac=sp.factor_list(P)
    K=None
    print(p,a1,c2,'|roots|/p^1.5=',[round(float(a),12) for a in ab],'factors over Q:',[f[0] for f in fac[1]])
    print('   over Q(sqrt-2):',sp.factor(P,extension=sp.sqrt(-2)))
    res[p]=(a1,c2)
print(res)
