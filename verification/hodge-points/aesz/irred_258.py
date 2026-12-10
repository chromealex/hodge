"""Точная проверка неприводимости и ω-инвариантности монодромии AESZ 258 в Γ-рациональном базисе."""
from sympy import *
U=Matrix(4,4,lambda i,k: Rational(1,factorial(k-i)) if k>=i else 0)   # MUM в 0
MP=eye(4); MP[1,0]=Rational(-4,3); MP[1,2]=Rational(-2,9); MP[3,0]=-8; MP[3,2]=Rational(-4,3)  # конифолд 1/1024 (hodge_aesz.py)
xs=symbols('x0:16'); X=Matrix(4,4,xs)
A=Matrix([[e.coeff(x) for x in xs] for e in list(X*U-U*X)+list(X*MP-MP*X)])
print('commutant dim', 16-A.rank())
J=Matrix([[0,0,0,-1],[0,0,1,0],[0,-1,0,0],[1,0,0,0]])
print('omega invariant:', U*J*U.T==J, MP*J*MP.T==J)
B=Matrix([[-5,4,-6,24],[4,-14,12,-12],[-6,12,-72,72],[24,-12,72,-288]]); T=J.inv()*B
print('B symmetric', B==B.T, ' T^2 =', T*T, ' T anti-self-adjoint:', (J*T+(J*T).T)==zeros(4) if False else (T.T*J+J*T)==zeros(4))
