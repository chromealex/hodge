# truncated polynomials over F_p in 6 vars; exponents > E dropped (monomial Jacobian ideal of Fermat)
import itertools
class TP:
    p=997; E=4; trunc=True
    def __init__(s,d=None): s.d={k:v%TP.p for k,v in (d or {}).items() if v%TP.p}
    @staticmethod
    def var(i):
        e=[0]*6; e[i]=1; return TP({tuple(e):1})
    @staticmethod
    def const(c): return TP({(0,)*6:c})
    def __add__(s,o):
        o=o if isinstance(o,TP) else TP.const(o); r=dict(s.d)
        for k,v in o.d.items(): r[k]=(r.get(k,0)+v)%TP.p
        return TP(r)
    __radd__=__add__
    def __neg__(s): return TP({k:-v for k,v in s.d.items()})
    def __sub__(s,o): return s+(-(o if isinstance(o,TP) else TP.const(o)))
    def __rsub__(s,o): return (-s)+o
    def __mul__(s,o):
        if not isinstance(o,TP): return TP({k:v*o for k,v in s.d.items()})
        r={}
        for k1,v1 in s.d.items():
            for k2,v2 in o.d.items():
                k=tuple(a+b for a,b in zip(k1,k2))
                if TP.trunc and max(k)>TP.E: continue
                r[k]=(r.get(k,0)+v1*v2)%TP.p
        return TP(r)
    __rmul__=__mul__
    def __pow__(s,n):
        r=TP.const(1)
        for _ in range(n): r=r*s
        return r
    def diff(s,i):
        r={}
        for k,v in s.d.items():
            if k[i]:
                kk=list(k); kk[i]-=1; r[tuple(kk)]=(r.get(tuple(kk),0)+v*k[i])%TP.p
        return TP(r)
def det(M):
    n=len(M); memo={}
    def rec(row,cols):
        if row==n: return TP.const(1)
        key=(row,cols)
        if key in memo: return memo[key]
        tot=TP(); sign=1
        free=[c for c in range(n) if not cols>>c&1]
        for idx,c in enumerate(free):
            if M[row][c].d:
                term=M[row][c]*rec(row+1,cols|1<<c)
                tot=tot+(term if idx%2==0 else -term)
        memo[key]=tot; return tot
    return rec(0,0)
def jacdet(forms):
    # rows forms, columns d/dx_j ; derivatives computed without truncation first
    TP.trunc=False
    M=[[f.diff(j) for j in range(6)] for f in forms]
    TP.trunc=True
    M=[[TP(m.d)*1 for m in row] for row in M]
    M=[[TP({k:v for k,v in m.d.items() if max(k)<=TP.E}) for m in row] for row in M]
    return det(M)
def roots(poly_coeffs,p):  # poly as function
    return [x for x in range(p) if poly_coeffs(x)%p==0]
