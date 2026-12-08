#!/usr/bin/env python3
"""Good degree-one local images for the monic genus-2 model of Stage 12."""
import argparse
import json
from pathlib import Path
import warnings
import sympy as sp
from sympy.utilities.exceptions import SymPyDeprecationWarning
warnings.filterwarnings('ignore', category=SymPyDeprecationWarning)


def require(ok, label):
    if not ok:
        raise ValueError(label)


def evaluate(c, x, p):
    r = 0
    for a in c:
        r = (r*x+a) % p
    return r


def canonical(mask, diagonal):
    return min(mask, mask ^ diagonal)


def local_image(v, p):
    x = sp.Symbol('x')
    delta = ((v+2)**2+4) % p
    require(delta != 0, 'bad leading coefficient')
    N = v*(x**3-3*x-1)-9*x*(x+1)
    D = x**3+3*x*x-1+v*x*(x+1)
    h = sp.Poly(((N+2*D)**2+4*D**2)*pow(delta,-1,p),x,modulus=p)
    require(h.degree()==6 and h.LC()==1, 'not monic sextic')
    factors = sorted([(tuple(int(a)%p for a in f.all_coeffs()), e)
                      for f,e in h.factor_list()[1]], key=lambda fe:(len(fe[0]),fe[0]))
    require(all(e==1 and c[0]==1 for c,e in factors), 'bad reduction')
    fs = [c for c,e in factors]
    degrees = [len(c)-1 for c in fs]
    diagonal = sum((d%2)<<i for i,d in enumerate(degrees))
    ambient = sorted({canonical(m,diagonal) for m in range(1<<len(fs)) if m.bit_count()%2==0})
    images = {0}; points = 2; branch = 0
    squares = {i*i%p for i in range(1,p)}
    for a in range(p):
        vals = [evaluate(c,a,p) for c in fs]
        product = 1
        for b in vals:
            if b: product = product*b%p
        if 0 in vals:
            require(vals.count(0)==1, 'multiple branch factors')
            i = vals.index(0)
            require(degrees[i]==1, 'nonlinear factor vanishes')
            vals[i]=product  # h'(a), same squareclass as inverse product
            points+=1; branch+=1
        elif product in squares:
            points+=2
        else:
            continue
        mask=sum((b not in squares)<<i for i,b in enumerate(vals))
        require(mask.bit_count()%2==0, 'norm not square')
        images.add(canonical(mask,diagonal))
    require(images.issubset(ambient), 'image outside norm kernel')
    require(abs(points-(p+1))**2<=16*p, 'Hasse-Weil bound')
    return {'p':p,'v':v,'factors':[list(c) for c in fs],'degrees':degrees,
            'diagonal':diagonal,'ambient':ambient,'image':sorted(images),
            'point_count':points,'branch_points':branch}


def generate(data,bound):
    require(5<=bound<=1153,'bound outside 5..1153')
    v = sp.Symbol('v'); out=[]
    for r in data['models']:
        f=sp.Poly.from_list(r['field_polynomial_descending'],v)
        real=int(f.count_roots(-sp.oo,sp.oo))
        rows=[]; higher=[]
        for p in list(sp.primerange(5,bound+1)):
            if p==13: continue
            # Stage 12 proves f is etale here; factors represent primes of K.
            factors=sp.Poly(f,v,modulus=p).factor_list()[1]
            require(all(e==1 for _,e in factors),'non-etale base reduction')
            for g,e in factors:
                d=g.degree()
                if d==1:
                    root=(-int(g.TC()))%p
                    require(f.eval(root)%p==0,'base root')
                    rows.append(local_image(root,p))
                elif p**d<=bound:
                    higher.append({'p':p,'degree':d,'factor':[int(c)%p for c in g.all_coeffs()]})
        rows.sort(key=lambda r:(r['p'],r['v']));higher.sort(key=lambda r:(r['p'],r['degree'],r['factor']))
        out.append({'name':r['name'],'K_signature':[real,(14-real)//2],
                    'M_signature':[0,14],'L_signature':[0,42],
                    'relative_unit_kernel_dimension':28,
                    'degree_one_places':rows,'higher_degree_places_pending':higher})
    return {'schema':1,'bound':bound,'scope':'good degree-one places only; no global squareclass group computed','models':out}


def summary(data):
    rows=[]
    for r in data['models']:
        places=r['degree_one_places']; restricted=[p for p in places if len(p['image'])<len(p['ambient'])]
        rows.append({'name':r['name'],'K_signature':r['K_signature'],
                     'degree_one_places':len(places),'higher_degree_places_pending':len(r['higher_degree_places_pending']),
                     'point_count_sum':sum(p['point_count'] for p in places),
                     'branch_points':sum(p['branch_points'] for p in places),
                     'restricted_places':[{'p':p['p'],'v':p['v'],'degrees':p['degrees'],'ambient':len(p['ambient']),'image':len(p['image'])} for p in restricted]})
    return {'status':'PASS','bound':data['bound'],'models':rows}


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--input',type=Path,required=True)
    p.add_argument('--out',type=Path,required=True)
    p.add_argument('--bound',type=int,default=1153)
    a=p.parse_args(); data=generate(json.loads(a.input.read_text()),a.bound)
    a.out.write_text(json.dumps(data,indent=2)+'\n');print(json.dumps(summary(data),indent=2))
