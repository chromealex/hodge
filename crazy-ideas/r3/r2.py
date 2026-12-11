# R2: n=3j+2: 4w^3 - x^3 = y^q, w=2^j. Frey (A=16,B=-4 trick): E: Y^2 = X^3 - 12wx X - 4x^3 - 16w^3, Delta ~ 432*16*y^(2q)
import cypari2, collections, math
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
def lev(w,x):
    E=pari.ellinit([0,0,0,-12*w*x,-4*x**3-16*w**3]); N=int(pari.ellglobalred(E)[0])
    v2=v3=0
    while N%2==0: N//=2; v2+=1
    while N%3==0: N//=3; v3+=1
    return 2**v2*3**v3
cl=collections.defaultdict(collections.Counter)
for j in range(0,12):
    for x in range(-301,302,2):
        cl[(min(j,4),x%16)][lev(2**j,x)]+=1
for k in sorted(cl): print(k,dict(cl[k]))
# obstruction points: 4w^3-x^3 = +-2^a3^b with w=2^j small
for j in range(0,4):
    for x in range(-50,51):
        c=4*8**j-x**3
        if c==0: continue
        m=abs(c)
        while m%2==0: m//=2
        while m%3==0: m//=3
        if m==1: print('S-unit point j=%d x=%d c=%d level'%(j,x,c), lev(2**j,x) if x%2 else '-')
