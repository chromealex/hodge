import cypari2, collections
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
f=pari('t^3-12*t+20')
pol=pari.polredbest(pari.polcompositum('t^4-3', f)[0]); K=pari.nfinit(pol)
P=pari.idealprimedec(K,3)[0]; print('e,f',P[2],P[3])
def info(a4,a6):
    E=pari.ellinit([0,0,0,a4,a6],K); r=pari.elllocalred(E,P)
    return int(r[0]), (int(pari.ellap(E,P)) if int(r[0])==0 else None)
print('E1',info(-12,20),'E1^(-3)',info(-12*9,-27*20))
c=collections.Counter()
for x in range(-500,501):
    if x%3==1: continue
    c[(x%3,)+info(-12*x,4*(4+x**3))]+=1
print(c)
