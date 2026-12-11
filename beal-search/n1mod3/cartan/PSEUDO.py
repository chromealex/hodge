# Pseudo-solution 5^3 + 3 = 2^7 (x=5, w=4, "y^q"=3): curve 1 is a twist of E_CM, curve 2 has conductor 2*3^4.
import cypari2; p=cypari2.Pari()
E1=p.ellinit([0,0,0,-6*4*5,2*(2*64+125)]); E2=p.ellinit([15,0,128,0,0])
print('j(curve1)=',E1[12],' j(E_CM)=',p.ellinit([0,0,0,-1080,-13662])[12])
print('N(curve2)=',p.ellglobalred(E2)[0], p.factor(p.ellglobalred(E2)[0]))
m=p.mfinit([162,2],0); L=p.mfeigenbasis(m)
for i,f in enumerate(L):
    print('162 form',i,'a_l = a_l(curve2) for l<200:', all(int(p.mfcoefs(f,200)[l])==int(p.ellap(E2,l)) for l in range(5,200) if p.isprime(l)))
