import itertools,sys
sys.path.insert(0,'.')
from ab6_012_kita_yoshida_N import run,is_norm
from math import gcd
import sympy as sp
from collections import Counter
def simple(a,n):
    c=Counter(x%n for x in a)
    for x in list(c):
        y=(-x)%n
        if x==y:
            if c[x]%2: return False
        elif c[x]!=c[y]: return False
    return True
for n,K in [(3,'3'),(4,'4'),(6,'3')]:
    for a in itertools.combinations_with_replacement(range(1,n),8):
        if sum(a)%n: continue
        if gcd(gcd(*a),n)!=1: continue
        h1=sum(x%n for x in a)//n-1
        if h1!=3: continue
        D,det,sig=run(n,a,K)
        print(n,a,'det',det,sp.factorint(det),'sig',sig,'SPLIT' if is_norm(-det,D) else 'NON-SPLIT','schoen-simple' if simple(a,n) else 'not-simple',flush=True)
