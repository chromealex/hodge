# Exact check: the K-hermitian form attached to (omega, T) at z*=1/512 is DEFINITE.
# Data: J (Gram matrix of omega) and T (Thm B of paper6) in the Gamma-class coordinates.
from sympy import Matrix, symbols, sqrt, I, simplify, eye, zeros
J = Matrix([[0,0,0,-1],[0,0,1,0],[0,-1,0,0],[1,0,0,0]])
T = Matrix([[-24,-6,-4,-5],[12,12,14,4],[-72,-72,-12,-6],[288,72,12,24]])
print("T^2 =", T*T == -648*eye(4))
# Monodromy acts on coordinate vectors x; omega(x,y)=x^T J y.  T acts on coordinates.
for name,S in [("T^T J",T.T*J),("J T",J*T)]:
    sym = (S - S.T) == zeros(4); alt = (S + S.T) == zeros(4)
    print(name, "symmetric" if sym else "", "alternating" if alt else "")
    if sym:
        ev = S.eigenvals()
        print("  eigenvalues:", {k.evalf(8):v for k,v in ev.items()})
        # leading principal minors (Sylvester)
        print("  leading minors:", [S[:k,:k].det() for k in range(1,5)])
# Is T anti-self-adjoint for omega? omega(Tx,y) = -omega(x,Ty)  <=>  T^T J = - J T
print("T^T J == -J T :", T.T*J == -J*T)
