import cypari2, math
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
exec(open('r1mod3.py').read().split('cl=collections')[0])
L=40; P=[p for p in range(5,L) if pari.isprime(p)]
mf=pari.mfinit([1728,2],0); B=pari.mfeigenbasis(mf)
idx=[0,4,5,9,11,12,13,18]
target={i:[int(pari.mfcoefs(B[i],L)[p]) for p in P] for i in idx}
found={}
base=[]
for a in range(-80,81):
    for b in range(-400,401):
        if 4*a**3+27*b**2==0: continue
        N=int(pari.ellglobalred(pari.ellinit([0,0,0,a,b]))[0])
        if 1728%N==0: base.append((a,b))
print('base curves',len(base),flush=True)
for (a,b) in base:
    for d in (1,-1,2,-2,3,-3,6,-6):
        E=pari.ellinit([0,0,0,a*d*d,b*d**3])
        if int(pari.ellglobalred(E)[0])!=1728: continue
        ap=[int(pari.ellap(E,p)) for p in P]
        for i,t in target.items():
            if ap==t and i not in found: found[i]=(a*d*d,b*d**3)
print(found)
cls={'x≡1':[(6,3),(6,3),(4,3),(0,3),(6,3),(6,3),(0,3),(4,3)],'x≡3':[(6,3),(6,3),(0,3),(4,3),(6,3),(6,3),(4,3),(0,3)]}
for i,(a,b) in sorted(found.items()):
    s=sig(a,b); j=pari.ellinit([0,0,0,a,b])[12]
    print('form',i,(a,b),'j=',j,'sig',s,'match:',[k for k,v in cls.items() if v==s])
print('missing',[i for i in idx if i not in found])
