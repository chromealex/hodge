# L*B at z=1/432: the four LLL Hodge classes (results/fricke/h_9002_1_432_arg.txt) generate Q(zeta12).
import sympy as sp
J=sp.Matrix([[0,0,0,-1],[0,0,1,0],[0,-1,0,0],[1,0,0,0]])
B1=sp.Matrix([[22,0,-120,0],[0,193,0,-396],[-120,0,864,0],[0,-396,0,1296]])
B2=sp.Matrix([[-9,0,-132,0],[0,77,0,-576],[-132,0,432,0],[0,-576,0,-1296]])
B3=sp.Matrix([[0,-83,0,-180],[83,0,-180,0],[0,180,0,-1296],[180,0,1296,0]])
T1,T2,T3=[J.inv()*B for B in (B1,B2,B3)]
Si=-5*T1+4*T2; S3=-T1+8*T2
for n,S in (('S_i',Si),('S_-3',S3),('T3',T3)):
    Q=S*S; assert (Q-Q[0,0]*sp.eye(4)).is_zero_matrix; print(n,'^2 =',Q[0,0],sp.factorint(Q[0,0]))
assert all((X*Y-Y*X).is_zero_matrix for X in (T1,T2,T3) for Y in (T1,T2,T3))
assert Si*S3==-7776*T3; print('S_i*S_-3 = -7776*T3; commutative algebra Q(i,sqrt-3)')
