from setup import *
N=60
F=g('factorpadic(x^11-2,3,%d)'%N)
facs=[g("Pol(apply(c->truncate(c),Vec(%s)))"%F[0][i]) for i in range(len(F[0]))]
print([g('poldegree(%s)'%f) for f in facs])
def alpha(gO):
    f=g('x^11-2'); h=pari.divrem(f,gO)[0]
    hinv=(pari.Mod(h,gO)**-2).lift()
    a=pari.Mod(gO+h*hinv, f).lift()
    return a
deltas=[]
for f in facs:
    a=alpha(f)
    g('AA=0'); pari.set_real_precision if False else None; d=[int(c) for c in pari('lift')(g('loc3')(pari.subst(a,'x',g('th'))))]
    deltas.append(d); print(g('poldegree(%s)'%f), d)
My=[gd for gd,_,_ in gens]
print('rank My', rank(My), ' + each torsion:', [rank(My+[d]) for d in deltas], ' + all:', rank(My+deltas))
print('rank torsion deltas', rank(deltas))
