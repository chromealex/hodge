import cypari2, random
pari = cypari2.Pari()
def ap(c,l): return int(pari.ellap(pari.ellinit(c),l))
a1, a0 = ap([0,0,0,-12,20],5), ap([1,-1,1,1,-1],5)
print("a5(E1)=",a1,"a5(E0)=",a0)
for x in range(5):
    if (4-x**3)%5==0: print(x,"5|y: t1=",36-a1**2,"t2=",36-a0**2)
    else: print(x,"a5(E_x)=",ap([0,0,0,-12*x%5,4*(4+x**3)%5],5),"a5(F_x)=",ap([3*x%5,0,4,0,0],5))
# cross-check reductions against global curves at good primes
for _ in range(300):
    x = random.randrange(-10**6,10**6)|1
    for l in [7,11,13,17,19,23]:
        if (4-x**3)%l:
            assert ap([0,0,0,-12*x,4*(4+x**3)],l)==ap([0,0,0,-12*x%l,4*(4+x**3)%l],l)
            assert ap([3*x,0,4,0,0],l)==ap([3*x%l,0,4,0,0],l)
print("reduction check ok")
# conductor of F_x for n=2, x = 0 mod 3, and of E_x
for x in [-27,-15,-3,9,21,33,45,-51]:
    print(x, pari.factor(4-x**3), "N(F)=",pari.factor(pari.ellglobalred(pari.ellinit([3*x,0,4,0,0]))[0]), "N(E)=",pari.factor(pari.ellglobalred(pari.ellinit([0,0,0,-12*x,4*(4+x**3)]))[0]))
print("F at x=1:", pari.ellglobalred(pari.ellinit([3,0,4,0,0]))[0])
