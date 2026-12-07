"""Exact arithmetic for the 90-block Shimura comparison (stages 25-26)."""
from fractions import Fraction as Q
from itertools import product
import json
import sympy as sp
from exceptional_loci import census
from mixed_periods import D, Z, gauss, normal, pull_normal, symmetric_square_check

S, W = sp.symbols('s w')
SIGMA = (4, 5, 2, 3, 0, 1)
# Absolute values in Errthum, arXiv:0711.4316v2, Table 2, pp. 28-29.
# Signs in that table do not agree with the stated normalization s=1-t_Elkies.
# Absolute values suffice for exclusion; inclusion needs a signed primary witness.
CM_NORMS = {
    -4: Q(0), -24: Q(1),
    -40: Q(3**7,5**3), -52: Q(2**2*3**7,5**6),
    -19: Q(3**7,2**10), -84: Q(2**2*7**2,3**3),
    -88: Q(3**7*7**4,5**6*11**3), -100: Q(2**4*3**7*7**4*5,11**6),
    -120: Q(7**4,3**3*5**3), -132: Q(2**4*11**2,5**6),
    -148: Q(2**2*3**7*7**4*11**4,5**6*17**6),
    -168: Q(7**2*11**4,5**6), -43: Q(3**7*7**4,2**10*5**6),
    -51: Q(7**4,2**10), -228: Q(2**6*7**4*19**2,3**6*5**6),
    -232: Q(3**7*7**4*11**4*19**4,5**6*23**6*29**3),
    -67: Q(3**7*7**4*11**4,2**16*5**6), -75: Q(11**4,2**10*3**3*5),
    -312: Q(7**4*23**4,5**6*11**6),
    -372: Q(2**2*7**4*19**4*31**2,3**3*5**6*11**6),
    -408: Q(7**4*11**4*31**4,3**6*5**6*17**3),
    -123: Q(7**4*19**4,2**10*5**6), -147: Q(11**4*23**4,2**10*3**3*5**6*7),
    -163: Q(3**11*7**4*19**4*23**4,2**10*5**6*11**6*17**6),
    -708: Q(2**8*7**4*11**4*47**4*59**2,5**6*17**6*29**6),
    -267: Q(7**4*31**4*43**4,2**16*5**6*11**6),
}  # The 27th point, discriminant -3, is at infinity.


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
    z1,z2=Q(1331,8),Q(125,27)
    s1,s2=map(shimura_coordinate,(z1,z2))
    if len(CM_NORMS)!=26 or abs(s1) in CM_NORMS.values():
        raise ValueError('first CM norm exclusion failed')
    # Elkies, math/0005160, section 3.4, and Yang 2014, Lemma 10:
    # t_Elkies = 1+135*x^4+324*x^5+540*x^6, w5(x)=(42-55*x)/(55+300*x).
    # At the fixed point x=7/30 the image is CM (discriminant -120).
    x=Q(7,30)
    w5=(42-55*x)/(55+300*x)
    elkies=1+135*x**4+324*x**5+540*x**6
    if w5!=x or elkies!=Q(5776,3375) or 1-elkies!=s2:
        raise ValueError('signed CM fixed-point witness failed')
    if abs(s2)!=CM_NORMS[-120]:
        raise ValueError('CM norm cross-check failed')
    return [{'z':str(z1),'s':str(s1),'elkies_coordinate':str(1-s1),
             'cm':False,'certificate':'no absolute value match in complete rational CM list'},
            {'z':str(z2),'s':str(s2),'elkies_coordinate':str(elkies),'cm':True,
             'cm_discriminant':-120,'w5_fixed_point':str(x)}]


def bounds():
    increments={e+15*b+120*c+20*f for e,b,c,f in product(range(2),range(3),range(2),range(3))}
    rows=[]
    for z,known,extra in (('1331/8',1200,0),('125/27',1290,90)):
        ranks=sorted(known+i for i in increments)
        rows.append({'z':z,'hodge_lower_bound':known,'hodge_upper_bound':ranks[-1],
                     'algebraic_lower_bound':1200,'rank90_hodge_contribution':extra,
                     'remaining_capacity':ranks[-1]-known,
                     'symmetry_compatible_ranks':ranks,'conditional':True})
    return rows


def certificate():
    return {'operator':operator_check(),'rational_pair':rational_pair(),
            'adjoint':adjoint_check(),'cm_comparison':cm_comparison(),'bounds':bounds()}


if __name__=='__main__':print(json.dumps(certificate(),indent=2))
