"""Extend exact monodromy witnesses by reduction congruences and Chebotarev.

The conclusions concern the connected l-adic group, not the special
Betti Mumford--Tate group. See docs/monodromy-families.md.
"""
from fractions import Fraction as Q
from itertools import product, permutations
import json
from math import lcm
import sympy as sp
from sympy.ntheory.modular import crt
from invariant_block import FIBERS, certificate as reduction_certificate, witness, local_class
from invariant_monodromy import arithmetic_certificate, quartic_irreducibility


def residue(z,p):
    z=Q(z)
    if z.denominator%p==0: return None
    return z.numerator*pow(z.denominator,-1,p)%p


def congruence_classes():
    rows=[]
    for z,pp in zip(FIBERS,((31,43),(13,31))):
        rr=[residue(z,p) for p in pp]
        if any(r in (0,1,None) for r in rr):raise ArithmeticError('bad reduction')
        a,m=map(int,crt(pp,rr))
        rows.append({'source':str(z),'primes':list(pp),'residues':rr,
                     'integer_residue':a,'integer_modulus':m})
    return rows


def parameter_certificate(z,ell=53,recount=False):
    """Transfer witnesses only when all required good reductions coincide."""
    z=Q(z)
    if z in (0,1):raise ValueError('require smooth nonzero parameter')
    rr=reduction_certificate();matches=[]
    for row,source in zip(congruence_classes(),rr):
        if not all(residue(z,p)==r for p,r in zip(row['primes'],row['residues'])):continue
        # All coefficients and the quotient are defined by the reduction of z.
        transferred={'z':str(z),'witnesses':[]}
        for w in source['witnesses']:
            v={**w,'z':str(z)}
            if recount and witness(z,w['p'])!=v:raise ArithmeticError('recount mismatch')
            transferred['witnesses'].append(v)
        matches.append({'class':row,'certificate':arithmetic_certificate([transferred],ell)[0]})
    return {'z':str(z),'ell':ell,'matched_classes':matches,
            'full_connected_group_certified':bool(matches),'unrestricted_hodge_rank':'unknown'}


def squareclass_rank(values):
    """Rank in Q*/Q*^2 by exact parity of prime valuations and sign."""
    pivots={}
    for n in values:
        if not n:raise ValueError('nonzero rational integers required')
        v={int(p) for p,e in sp.factorint(abs(n)).items() if e%2}
        if n<0:v.add(-1)
        while v:
            p=max(v)
            if p not in pivots:pivots[p]=v;break
            v^=pivots[p]
    return len(pivots)


def signed_permutation_certificate():
    """Enumerate Weyl(B2)=D4 on weights +e1,-e1,+e2,-e2."""
    counts={'all':0,'four_cycles':0,'first_family':0,'second_family':0,'both_families':0}
    for perm,signs in product(permutations(range(2)),product((-1,1),repeat=2)):
        # 0,1 index +e1,-e1 and 2,3 index +e2,-e2.
        g=[2*perm[j]+int(s*signs[j]<0) for j in range(2) for s in (1,-1)]
        orbit={0};k=g[0]
        while k not in orbit:orbit.add(k);k=g[k]
        four=len(orbit)==4
        norm_sign=signs[0]*signs[1]
        if four and norm_sign!=-1:raise ArithmeticError('incorrect four-cycle sign')
        for a,b in product((-1,1),repeat=2):
            counts['all']+=1
            if four:
                counts['four_cycles']+=1
                counts['first_family']+=int(a!=norm_sign)
                counts['second_family']+=int(b!=norm_sign)
                counts['both_families']+=int(a!=norm_sign and b!=norm_sign)
    return counts


def auxiliary_prime_certificate(limit=1000):
    rr=reduction_certificate();a=arithmetic_certificate(rr)
    torus=a[0]['frobenius_torus']
    q31=rr[0]['witnesses'][0]['candidates'][0]['quartic']
    delta=torus['trace_discriminant_squareclass'];d=torus['paired_discriminants_norm_squareclass']
    extra=[282,166]
    # D4 has exactly the three quadratic subfields given by delta,d,delta*d.
    # Rank 4 proves the two extra quadratic fields are independent over its splitting field.
    rank=squareclass_rank([delta,d,*extra])
    if rank!=4:raise ArithmeticError('quadratic fields not independent')
    counts=signed_permutation_certificate()
    densities={k:str(Q(counts[k],counts['all'])) for k in ('four_cycles','first_family','second_family','both_families')}
    excluded={2,13,31,43}
    good=[]
    for ell in sp.primerange(3,limit):
        if ell in excluded or not quartic_irreducibility(q31,ell)['irreducible']:continue
        if all(local_class(d,ell)!=local_class(v,ell) for v in extra):
            # Recheck the entire previous group certificate, not only the modular filter.
            arithmetic_certificate(rr,int(ell));good.append(int(ell))
    return {'squareclasses':[delta,d,*extra],'squareclass_rank':rank,
            'finite_group_counts':counts,'chebotarev_densities':densities,
            'common_auxiliary_primes_below_limit':good,'limit':limit}


def certificate():
    rows=congruence_classes();m=lcm(*(r['integer_modulus'] for r in rows))
    count=sum(any(z%r['integer_modulus']==r['integer_residue'] for r in rows) for z in range(m))
    return {'parameter_classes':rows,'integer_union_modulus':m,'integer_union_classes':count,
            'integer_union_density':str(Q(count,m)),
            'sample':parameter_certificate(333,recount=True),
            'auxiliary_primes':auxiliary_prime_certificate(),
            'special_betti_mumford_tate_comparison_proved':False}


if __name__=='__main__':print(json.dumps(certificate(),indent=2))
