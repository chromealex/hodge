"""Build pairing vectors of base generators: 15 plane matchings + all S6-permuted Aoki cycles."""
import numpy as np, itertools, pickle
from ihc_core import *

def matchings(s=(0,1,2,3,4,5)):
    if not s: yield (); return
    a = s[0]
    for i in range(1, len(s)):
        rest = s[1:i]+s[i+1:]
        for m in matchings(rest): yield ((a, s[i]),)+m

gens = {}
for m in matchings():
    gens[('plane', m)] = phi_int(jac_dict(plane_forms(m)))
ja = jac_dict(aoki_forms())
seen = set()
for pi in itertools.permutations(range(6)):
    v = phi_int(permute_dict(ja, pi))
    key = v.tobytes()
    if key in seen or (-v).tobytes() in seen: continue
    seen.add(key); gens[('aoki', pi)] = v
print(len(gens))
pickle.dump(gens, open('/tmp/gens.pkl','wb'))
