import pickle, itertools
from collections import Counter
shapes=pickle.load(open("shapes.pkl","rb")); _,P2=pickle.load(open("pi.pkl","rb")); P2=set(P2)
S6=list(itertools.permutations(range(6))); G=[s for s in S6 if set(s[4:])=={4,5}]
def perm(a,s):
    b=[0]*6
    for i in range(6): b[s[i]]=a[i]
    return tuple(b)
def span(name,s0):
    U=set()
    for sup in shapes[name]:
        for g in G:
            s=tuple(g[s0[i]] for i in range(6))
            ps={perm(a,s) for a in sup}
            assert ps<=P2,(name,s0)
            U|=ps
    return U
def mk(m): # m: dict old->new
    return tuple(m[i] for i in range(6))
ident=tuple(range(6))
steps=[('II_2','II',ident),
       ("II_2'",'II',mk({0:4,1:5,2:0,3:1,4:2,5:3})),
       ('C_2','C',mk({0:0,1:4,2:5,3:1,4:2,5:3})),
       ('I_2s','I',ident),
       ('I-split tc','split',ident),
       ('role b pc','split',mk({0:0,1:5,2:1,3:2,5:3,4:4})),
       ('role c pp','split',mk({0:4,1:5,2:1,3:2,5:3,4:0})),
       ('lines','lines',ident)]
tot=set()
for lab,name,s in steps:
    U=span(name,s); print(lab,len(U),"new",len(U-tot)); tot|=U
print("total",len(tot),tot==P2)
# classify persistent placement types of split shape
typ=Counter()
for s in S6:
    ok=all({perm(a,s) for a in sup}<=P2 for sup in shapes['split'])
    pos={s[0]:'p',s[1]:'p',s[2]:'t',s[3]:'t',s[5]:'t',s[4]:'c'}
    typ[(''.join(sorted(pos[4]+pos[5])),ok)]+=1
print(typ)
