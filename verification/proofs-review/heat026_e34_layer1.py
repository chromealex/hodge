# Sanity check of HEAT-026/027 E34 first layer: prod_{chi order 5, cond 25} L(E34,chi,1) vs Omega^4
import cypari2; pari=cypari2.Pari(); pari.allocatemem(2*10**9)
pari.default("realprecision",30)
E=pari.ellinit(pari('ellminimalmodel(ellinit([0,0,0,-34^2,0]))'))
G=pari.znstar(25,1)
Om=pari('(E)->E.omega[1]')(E)
nc=pari('(E)->#ellcomponents(E)') if False else None
prod=pari(1); vals=[]
for k in range(1,5):
    chi=pari(f'[{2*k}]')  # generator of (Z/25)^* has order 20; chi = exponent 4k -> order 5
    chi=pari(f'[{4*k}]')
    L=pari.lfuntwist(E,[G,chi])
    v=pari.lfun(L,1); vals.append(v); prod*=v
print('Lvals |.|',[pari.abs(v) for v in vals])
disc=E[11] if False else pari('(E)->E.disc')(E)
print('disc sign',pari.sign(disc),'omega1',Om)
for c in [Om, 2*Om]:
    print('prod/Omega^4*25 =', pari.real(prod)/c**4*25)
