from sympy import *
x0,x1,x2,x3,x4,x5,t,lam,al,r,eps,s,I_=symbols('x0:6 t lam al r eps s I_')
X=[x0,x1,x2,x3,x4,x5]
F=sum(x**6 for x in X)-6*t*prod(X)
Q=lambda u,v,w:u*u+v*v+w*w-u*v-v*w-w*u
U=x0*x1*x2;V=x3*x4*x5
As=[x0**2+x1**2+x2**2,x3**2+x4**2+x5**2,U-lam*V];Bs=[Q(x0**2,x1**2,x2**2),Q(x3**2,x4**2,x5**2),3*(U-(2*t-lam)*V)]
print("I",rem(expand(F-sum(a*b for a,b in zip(As,Bs))),lam**2-2*t*lam+1,lam))
p=x2**3+x3**3;q=x4**3+x5**3;k=-t*al
As=[x0-al*x1,p+I*q,x2*x3+x4*x5+k*x1**2];Bs=[sum(x0**(5-j)*(al*x1)**j for j in range(6))-6*t*x1*x2*x3*x4*x5,p-I*q,-2*Q(x2*x3,x4*x5,k*x1**2)]
print("II",rem(expand(F-sum(a*b for a,b in zip(As,Bs))),al**6-2*t**3*al**3+1,al))
x,y,z,a,b,c=X;U=x*y*z;V=a*b*c;p=y**3+z**3
As=[x**2-r*y*z,a**2+b**2+c**2,p+eps*(V-t*U)];Bs=[x**4+r*x**2*y*z+(r**2-3*t**2)*y**2*z**2,a**4+b**4+c**4-a*a*b*b-a*a*c*c-b*b*c*c,p-eps*(V-t*U)]
e=expand(F-sum(a_*b_ for a_,b_ in zip(As,Bs)))
print("C",rem(rem(e,eps**2+3,eps),r**3-3*t**2*r-2,r))
print("disc I",discriminant(lam**2-2*t*lam+1,lam),"II",factor(discriminant(al**6-2*t**3*al**3+1,al)),"C",factor(discriminant(r**3-3*t**2*r-2,r)))
ss=symbols('ss')
inner=resultant(ss**2+r*ss+r**2-3*t**2, r*ss+2*t**2, ss)
print("res",factor(resultant(inner,r**3-3*t**2*r-2,r)))
# weighted: disc of lambda poly vs singular locus
for k in (3,5):
    d=3*k
    print(k,factor(discriminant(3*lam**k-d*t*lam**(k-1)+3,lam)))
