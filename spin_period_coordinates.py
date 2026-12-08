"""Exact spin coordinates in the rational Fermat-cycle basis (stages 65–66).

The polarization is up to a nonzero common scalar. See the mathematical
derivation in docs/handoff-stage66.md. No unrestricted rationality claim.
"""
import json
import sympy as sp

H = sp.Matrix(5, 5, lambda i, j: (2, -6, 15, -20, 15)[abs(i-j)])
J = sp.Matrix([[0,0,1,0],[0,0,0,1],[-1,0,0,0],[0,-1,0,0]])
Q0 = sp.zeros(5)
Q0[0,4] = Q0[4,0] = Q0[1,3] = Q0[3,1] = 1
Q0[2,2] = 2


def witt_basis():
    u = sp.Matrix([[0,-3],[1,-6],[1,-5],[-2,4],[2,1]])
    e = sp.eye(5)[:,:2]
    v = e*(u.T*H*e).inv()
    v = v-u*(v.T*H*v)/2
    n = sp.Matrix([107,814,1431,1268,571])/534
    c = sp.Matrix.hstack(u[:,0],u[:,1],n,3*v[:,1],3*v[:,0])
    if c.T*H*c != 3*Q0:
        raise ArithmeticError("incorrect Witt basis")
    return c


def skew(i,j):
    m = sp.zeros(4)
    m[i,j],m[j,i] = 1,-1
    return m


E = tuple(m*J for m in (skew(0,1),skew(0,3),
                         skew(0,2)-skew(1,3),skew(1,2),skew(2,3)))
C = witt_basis()
CI = C.inv()


def spin_endomorphism(c):
    """c is a five-coordinate cycle vector in the stage-36 rational basis."""
    v = CI*sp.Matrix(c)
    return sum((a*b for a,b in zip(v,E)),sp.zeros(4))


def norm(c):
    c = sp.Matrix(c)
    return (c.T*H*c)[0]/6


def spin_period_line(f, df):
    """Exact algebraic inputs only; rows are periods and first derivatives.

    Returns a column spanning the abstract spin (3,0) line.
    """
    clean = lambda m: m.applyfunc(sp.simplify)
    a = clean(spin_endomorphism(H.inv()*sp.Matrix(f).reshape(5,1)))
    b = clean(spin_endomorphism(H.inv()*sp.Matrix(df).reshape(5,1)))
    if a.rank() != 2 or b.rank() != 2:
        raise ArithmeticError("expected rank-two period endomorphisms")
    if clean(a*a) != sp.zeros(4) or clean(b*b) != sp.zeros(4):
        raise ArithmeticError("period matrices must square to zero")
    k = sp.Matrix.vstack(a,b).nullspace(simplify=True)
    if len(k) != 1:
        raise ArithmeticError("expected one-dimensional common kernel")
    return clean(k[0])


def projector(c):
    """Unordered pair of symplectically orthogonal plane projectors.

    The real Hodge line has positive norm. Choose the top plane via the
    holomorphic spin line, not by an arbitrary sign for c.
    """
    d = sp.simplify(norm(c))
    if d.is_positive is not True:
        raise ValueError("positive real norm required")
    t = spin_endomorphism(c)
    p = (sp.eye(4)+t/sp.sqrt(d))/2
    return p, sp.eye(4)-p


def fourier_pairing():
    """Evaluate the dual polarization in Q[zeta]/(zeta^2-zeta+1)."""
    z = sp.Symbol("zeta")
    red = lambda a: sp.rem(sp.expand(a),z*z-z+1,z)
    f = sp.Matrix(5,5,lambda i,j:red(z**((i+1)*j)))
    return (f*H.inv()*f.T).applyfunc(red)


def certificate():
    target = sp.Matrix(5,5,lambda i,j:
                       (6,-sp.Rational(2,9),sp.Rational(3,32),
                        -sp.Rational(2,9),6)[i] if j==4-i else 0)
    if fourier_pairing() != target:
        raise ArithmeticError("Fourier pairing mismatch")
    a = sp.zeros(5)
    for i in range(4):
        a[i+1,i] = 1
    a[:,4] = sp.Matrix([-1]*5)
    if a.T*H*a != H:
        raise ArithmeticError("Fermat rotation mismatch")
    v = sp.Matrix(sp.symbols("v0:5"))
    t = spin_endomorphism(v)
    if (t*t-norm(v)*sp.eye(4)).applyfunc(sp.expand) != sp.zeros(4):
        raise ArithmeticError("spin norm mismatch")
    if t.trace().expand() != 0 or t.T*J != J*t:
        raise ArithmeticError("spin adjoint mismatch")
    c = sp.Matrix([1,0,1,0,1])
    zeta = (1+sp.sqrt(3)*sp.I)/2
    f = [sp.expand(zeta**j) for j in range(5)]
    df = [sp.expand(zeta**(2*j)) for j in range(5)]
    line = spin_period_line(f,df)
    if norm(c) != 16 or (spin_endomorphism(c)*line-4*line).applyfunc(sp.simplify) != sp.zeros(4,1):
        raise ArithmeticError("Fermat spin control mismatch")
    p, q = projector(c)
    if p*p != p or q*q != q or p*q != sp.zeros(4) or p.rank() != 2 or q.rank() != 2:
        raise ArithmeticError("Fermat projector mismatch")
    encode = lambda m: [[str(x) for x in row] for row in m.tolist()]
    return {"polarization":encode(H),"witt_basis":encode(C),
            "witt_scale":3,"witt_determinant":str(C.det()),
            "fermat_norm":str(norm(c)),
            "fermat_projector":encode(p),
            "unrestricted_invariant_hodge_rank":"unknown: 0 or 1"}


def interval_projectors(ratios):
    """Outward-rounded spin projectors from the stage-36 real line ratios."""
    from fractions import Fraction
    from invariant_periods import I
    if len(ratios) != 5:
        raise ValueError("five interval coordinates required")
    def coeff(x):
        return I(Fraction(str(x)))
    def total(terms):
        value = I(0)
        for t in terms:
            value = value+t
        return value
    d = total(coeff(H[i,j]/6)*ratios[i]*ratios[j]
              for i in range(5) for j in range(5))
    if d.lo <= 0:
        raise ArithmeticError("positive spin norm not certified")
    root = d.sqrt()
    basis = [spin_endomorphism(sp.eye(5)[:,i]) for i in range(5)]
    p = [[(I(int(i==j))+total(coeff(basis[k][i,j])*ratios[k]
                             for k in range(5))/root).divint(2)
          for j in range(4)] for i in range(4)]
    q = [[I(int(i==j))-p[i][j] for j in range(4)] for i in range(4)]
    return d,p,q


def special_certificate():
    from invariant_periods import FIBERS,SQUARES,SCALE,evaluate,line_ratios
    out = []
    for z,square in zip(FIBERS,SQUARES):
        periods,majorant = evaluate(z,square)
        pivot,ratios = line_ratios(periods)
        d,p,q = interval_projectors(ratios)
        enc = lambda a: [[[v.lo,v.hi] for v in row] for row in a]
        out.append({"z":str(z),"scale":SCALE,"pivot":pivot,
                    "max_majorant":majorant,"norm_scaled":[d.lo,d.hi],
                    "projectors_scaled":[enc(p),enc(q)],
                    "unrestricted_invariant_hodge_rank":"unknown: 0 or 1"})
    return out


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--special",action="store_true",
                        help="run existing certified period continuation and enclose both spin planes")
    args = parser.parse_args()
    print(json.dumps(special_certificate() if args.special else certificate(),indent=2))
