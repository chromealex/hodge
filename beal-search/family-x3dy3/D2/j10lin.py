import sys,json,cypari2
from fractions import Fraction
from math import comb
pari=cypari2.Pari()
kap=(1,100,-80); t0='-5/4'
pari('R=polrootspadic(x^3-2,11,60)[1]; kp=%d+%d*R+%d*R^2; b=kp/4; print("b mod 121: ",lift(b+O(11^2)), " b^10-1 val ", valuation(b^10-1,11));'%kap)
pari('a=b^(1/11); print("a check ", valuation(a^11-b,11)); YP=(%s-R)/(%s+R); print("v(YP) ",valuation(YP,11));'%(t0,t0))
P1=[]
for j in range(5):
    v=pari('(6*b/11)*a^(%d-10)*sum(n=0,80,binomial((%d-10)/11,n)*3^n*YP^(2*n+1)/(2*n+1))'%(j,j))
    assert pari.valuation(v,11)>=0, v
    P1.append(int(pari.lift(pari.Mod(pari.truncate(v),11))))
print("P lin raw log",P1)
# linear R1 rows (AR145 formula) with residues bl, al
p=11
bl=int(pari('lift(Mod(truncate(b),11))')); al=int(pari('lift(Mod(truncate(a),11))'))
print("bl,al",bl,al)
def unit(x):
    v=0;n,d=x.numerator,x.denominator
    while n%p==0:n//=p;v+=1
    while d%p==0:d//=p;v-=1
    return v,(n*pow(d,-1,p))%p
linear=[]
for k in range(10,5,-1):
    row=[]
    for j in range(5):
        s=0;binom=Fraction(1);used=[]
        for n in range(81):
            if n:binom*=Fraction(j-10-11*(n-1),11*n)
            coeff=6*bl*pow(al,(j-10)%10,p)*binom*3**n/Fraction(11*(2*n+1))
            v,uu=unit(coeff);ex=10*v+2*k*n+10;assert ex>=0
            if ex==0:s=(s+uu*(1 if v%2==0 else -1))%p;used.append(n)
        assert used==([0,5] if k==6 else [0])
        row.append(10*pow(-(j+1),10-k,p)*s%p)
    linear.append(row)
print("linear rows",linear)
json.dump({'lin':linear,'P1':P1},open('j10-lin.json','w'))
