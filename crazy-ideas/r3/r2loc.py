import cypari2
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
L=60
mf=pari.mfinit([432,2],0); B=pari.mfeigenbasis(mf)
target={i:[int(pari.mfcoefs(B[i],L)[p]) for p in (5,7,11,13,17,19,23)] for i in (0,5,6)}
found={}
for a in range(-150,151):
    for b in range(-300,301):
        if 4*a**3+27*b**2==0: continue
        E=pari.ellinit([0,0,0,a,b])
        if int(pari.ellglobalred(E)[0])!=432: continue
        ap=[int(pari.ellap(E,p)) for p in (5,7,11,13,17,19,23)]
        for i,t in target.items():
            if ap==t and i not in found: found[i]=(a,b)
    if len(found)==3: break
print(found)
def tw(a,b,d):  # quadratic twist by d
    return pari.ellinit([0,0,0,a*d*d,b*d**3])
def sig(a,b):
    out=[]
    for d in (1,-1,2,-2,3,-3,6,-6):
        N=int(pari.ellglobalred(tw(a,b,d))[0]); v2=v3=0
        while N%2==0: N//=2; v2+=1
        while N%3==0: N//=3; v3+=1
        out.append((v2,v3))
    return out
for i,(a,b) in found.items(): print('form',i,(a,b),sig(a,b))
fs=set()
for j in range(1,10):
    for x in range(-201,202,4):  # x ≡ 1 mod 4 class -> level 432
        if x%4!=1: continue
        w=2**j; a=-12*w*x; b=-4*x**3-16*w**3
        fs.add(tuple(sig(a,b)))
print('Frey class sigs (j>=1, x≡1 mod 4):'); [print(s) for s in fs]
