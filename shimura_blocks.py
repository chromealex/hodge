"""Exact arithmetic for the 90-block Shimura comparison (stages 25-26)."""
from fractions import Fraction as Q
from itertools import product
import json
import sympy as sp
from exceptional_loci import census
from mixed_periods import D, Z, gauss, normal, pull_normal, symmetric_square_check

S, W = sp.symbols('s w')
SIGMA = (4, 5, 2, 3, 0, 1)
# Negative rational CM coordinates from Errthum, arXiv:0711.4316v2,
# Table 2, pp. 28-29; normalized by (-4,-24,-3) -> (0,1,infinity).
NEGATIVE_CM = {
    -84: Q(-2**2*7**2, 3**3),
    -168: Q(-7**2*11**4, 5**6),
    -51: Q(-7**4, 2**10),
    -372: Q(-2**2*7**4*19**4*31**2, 3**3*5**6*11**6),
    -408: Q(-7**4*11**4*31**4, 3**6*5**6*17**3),
    -123: Q(-7**4*19**4, 2**10*5**6),
    -147: Q(-11**4*23**4, 2**10*3**3*5**6*7),
    -267: Q(-7**4*31**4*43**4, 2**16*5**6*11**6),
}


def shimura_coordinate(z):
    return -(z-1)**2/(4*z)


def operator_check():
    symmetric_square_check(D, Q(1,12), Q(1,4))
    source = normal(*gauss('1/12','1/4','5/6'), Z)
    target = normal(*gauss('1/24','5/24','3/4',z=S), S)
    f = shimura_coordinate(Z)
    pulled = pull_normal(target, S, f, Z)
    if sp.cancel(source-pulled) != 0:
        raise ValueError('Shimura Schwarzian identity failed')
    if sp.cancel(sp.diff(f,Z)+(Z-1)*(Z+1)/(4*Z**2)) != 0:
        raise ValueError('unexpected branch points')
    return {'normal_form':str(source),'coordinate':str(sp.factor(f)),
            'source_exponent_differences':['1/6','1/2','1/6'],
            'target_exponent_differences':['1/4','1/2','1/6']}


def rational_pair():
    # The character of the product-one diagonal group is a modulo common shifts.
    a = D
    b = tuple(a[i] for i in SIGMA)
    if any((u+v)%6 != 4 for u,v in zip(a,b)):
        raise ValueError('sigma must exchange conjugate characters')
    if tuple(SIGMA[i] for i in SIGMA)!=tuple(range(6)):
        raise ValueError('sigma must be an involution')
    # g multiplies coordinates 0 and 2 by zeta and zeta^-1, respectively.
    g=(1,0,-1,0,0,0)
    phase=sum(x*y for x,y in zip(a,g))%6
    if sum(g)%6 or phase not in (1,2,4,5):
        raise ValueError('need a nonreal character value')
    rep,orb,hs=next(row for row in census() if row[0]==D)
    if len(orb)!=90 or dict(hs)!={(0,1,1,1,0):90}:
        raise ValueError('unexpected Hodge structure')
    return {'sigma':list(SIGMA),'phase_mod_6':phase,'blocks':len(orb),
            'rank_of_fixed_rational_piece':3,'hodge_numbers':[0,1,1,1,0]}


def adjoint_check():
    a,b,c,d,e,f=sp.symbols('a b c d e f')
    v=sp.Matrix([[a,b],[c,-a]])
    def n(w):return sp.Matrix([[w,-w*w],[1,-w]])
    g=sp.Matrix([[d,e],[f,1]])
    mob=(d*W+e)/(f*W+1)
    if any(sp.cancel(x)!=0 for x in g*n(W)*g.inv()-((f*W+1)**2/g.det())*n(mob)):
        raise ValueError('nilpotent conic is not equivariant')
    pairing=sp.expand(sp.trace(v*n(W)))
    if pairing != 2*a*W+b-c*W**2:
        raise ValueError('trace pairing failed')
    if sp.expand(pairing-((a*W+b)-W*(c*W-a)))!=0:
        raise ValueError('fixed point criterion failed')
    return {'trace_pairing':str(pairing),'fixed_point_identity':True}


def cm_comparison():
    rows=[]
    for z in (Q(1331,8),Q(125,27)):
        s=shimura_coordinate(z)
        if s>=0 or s in NEGATIVE_CM.values():
            raise ValueError('negative CM exclusion failed')
        # Absolute values alone do NOT suffice for the second parameter.
        rows.append({'z':str(z),'s':str(s),'negative_cm_table_match':False,
                     'absolute_value_equals_positive_CM_minus120':abs(s)==Q(7**4,3**3*5**3)})
    return rows


def bounds():
    ranks=sorted({1200+e+15*b+120*c+20*f for e,b,c,f in product(range(2),range(3),range(2),range(3))})
    return {'lower_bound':ranks[0],'upper_bound':ranks[-1],
            'additional_excluded_capacity':90,'remaining_capacity':ranks[-1]-ranks[0],
            'symmetry_compatible_ranks':ranks,'conditional':True}


def certificate():
    return {'operator':operator_check(),'rational_pair':rational_pair(),
            'adjoint':adjoint_check(),'cm_comparison':cm_comparison(),'bounds':bounds()}


if __name__=='__main__':print(json.dumps(certificate(),indent=2))
