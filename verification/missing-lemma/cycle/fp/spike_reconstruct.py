import sys,subprocess
from sympy.ntheory.modular import crt
from fractions import Fraction
from sympy import factorint
T=sys.argv[1]; D=sys.argv[2]; K=sys.argv[3]
ps=[157,163,167,173,179,181,191,193,197,199]
data={}
for p in ps:
    out=subprocess.run(['./rc_full',D,K,str(p),'0','1',T],capture_output=True,text=True).stdout
    for l in out.splitlines():
        if l.startswith('T'):
            mx=l.split('max=')[1]; c,z=mx.split(':'); data[p]=(int(c),float(z))
print(data)
good={p:c for p,(c,z) in data.items() if z>6}
r,M=crt(list(good),list(good.values())); r=int(r); M=int(M)
r0,r1=M,r; s0,s1=0,1
while r1*r1*2>M:
    q=r0//r1; r0,r1=r1,r0-q*r1; s0,s1=s1,s0-q*s1
f=Fraction(r1,s1); print(T,'c0 =',f,factorint(f.numerator),factorint(f.denominator), 'consistent:',all((f.numerator-c*f.denominator)%p==0 for p,c in good.items()))
