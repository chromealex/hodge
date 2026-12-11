# n=3j+1: 2w^3 - x^3 = y^q, w=2^j. x2 -> 4w^3-2x^3 = 2y^q, A=4,B=-2 (AB=-8 cube):
# E: Y^2 = X^3 - 6wx X - 2x^3 - 4w^3, 4a^3+27b^2 = 108 (x^3-2w^3)^2
import cypari2, collections, math
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
def curve(w,x): return (-6*w*x,-2*x**3-4*w**3)
def v23(N):
    v2=v3=0
    while N%2==0: N//=2; v2+=1
    while N%3==0: N//=3; v3+=1
    return v2,v3
def lev(w,x):
    a,b=curve(w,x); v2,v3=v23(int(pari.ellglobalred(pari.ellinit([0,0,0,a,b]))[0])); return 2**v2*3**v3
def sig(a,b):
    return [v23(int(pari.ellglobalred(pari.ellinit([0,0,0,a*d*d,b*d**3]))[0])) for d in (1,-1,2,-2,3,-3,6,-6)]
cl=collections.defaultdict(collections.Counter); sg=collections.defaultdict(collections.Counter)
for j in range(0,10):
    for x in range(-301,302,2):
        k=(min(j,3),x%8); cl[k][lev(2**j,x)]+=1; sg[(min(j,1),x%4)][tuple(sig(*curve(2**j,x)))]+=1
for k in sorted(cl): print(k,dict(cl[k]))
for k in sorted(sg): print('sig',k,{str(list(s)):c for s,c in sg[k].items()})
print('trivial (w,x)=(1,1):',lev(1,1),sig(*curve(1,1)))
