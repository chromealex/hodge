# Check of the birational model Z_c ~ {r^2 = F(x,y) g(X,Y) (F g - 4 c Y)} (GC-2)
import random, cmath, functools, operator
for c in (10**-6, -8**-6):
  for _ in range(5):
    x,y,X,Y=[complex(random.random(),random.random()) for _ in range(4)]
    k=x**3-y**2-x*y; al=(X**3-Y**2-X*Y)/Y; be=c/(k*al)
    q=(1+cmath.sqrt(1-4*be))/2
    A=-y/x; B=x*x/y; C=1-A-B; p1=-al/X; p2=-Y/X; p3=1-p1-p2
    u=[A*p1,A*p2,A*p3,B*q,B*(1-q),C]
    F=k; g=X**3-Y**2-X*Y; r=(2*q-1)*F*g
    assert abs(sum(u)-1)<1e-12 and abs(functools.reduce(operator.mul,u)/c-1)<1e-9
    assert abs(r*r-F*g*(F*g-4*c*Y))<1e-12*max(1,abs(r*r))
print("model OK")
