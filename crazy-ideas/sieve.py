import cypari2, math
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
def level(k,x):
    E=pari.ellinit([0,0,0,3*2**k*(-x),(-x)**3-2**(3*k)]); N=int(pari.ellglobalred(E)[0])
    v2=0
    while N%2==0: N//=2; v2+=1
    return 2**v2*9
# class -> level
import collections
cl=collections.defaultdict(set)
for k in range(1,13):
    for x in range(-255,256,2):
        cl[(min(k,4), x%16)].add(level(k,x))
print({key:v for key,v in sorted(cl.items())})
