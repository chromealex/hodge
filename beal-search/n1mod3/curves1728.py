import cypari2
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
def smooth(n):
    n=abs(n)
    if n==0: return False
    while n%2==0: n//=2
    while n%3==0: n//=3
    return n==1
found={}
for a in range(-1500,1501):
    for b in range(-20000,20001):
        D=4*a**3+27*b*b
        if D and smooth(D):
            E=pari.ellinit([0,0,0,a,b]); N=int(pari.ellglobalred(E)[0])
            if N==1728:
                key=tuple(int(pari.ellap(E,p)) for p in [5,7,11,13,17,19,23,29,31,37,41,43])
                found.setdefault(key,(a,b))
print(len(found))
mf=pari.mfinit([1728,2],0); Ls=pari.mfeigenbasis(mf)
for i in [1,6,7,8,10,14,15,19]:
    co=pari.mfcoefs(Ls[i],43); key=tuple(int(co[p]) for p in [5,7,11,13,17,19,23,29,31,37,41,43])
    print(i, found.get(key))
