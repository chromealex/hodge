# FH-5 (a): own check that B = omega(T.,.) is definite at z*=1/512 (AESZ 258), data J, T from paper6 Thm B.
from sympy import Matrix, eye, N
J=Matrix([[0,0,0,-1],[0,0,1,0],[0,-1,0,0],[1,0,0,0]])
T=Matrix([[-24,-6,-4,-5],[12,12,14,4],[-72,-72,-12,-6],[288,72,12,24]])
print('T^2=-648:',T*T==-648*eye(4),' T anti-self-adjoint (T^T J = -J T):',T.T*J==-J*T)
S=T.T*J
print('B=T^T J symmetric:',S==S.T,' leading minors:',[S[:k,:k].det() for k in range(1,5)],' eigenvalues:',sorted(N(e,8) for e in S.eigenvals()))
