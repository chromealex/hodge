# Export fundamental units of Q(W), W^33=D^11 (W = X*zeta11), and certify each by charpoly (monic integral, const ±1).
import sys,json,cypari2
pari=cypari2.Pari(); pari.allocatemem(8*10**9)
D=int(sys.argv[1])
pol=pari('sum(k=0,10,%d^k*x^(30-3*k))'%D); assert pari.polisirreducible(pol)
B=pari.bnfinit(pol,1); fu=pari('(b)->b.fu')(B)
out=[]
for u in fu:
    f=pari.lift(u); cp=pari.charpoly(pari.Mod(f,pol))
    cs=[pari.polcoef(cp,i) for i in range(31)]
    assert all(pari.denominator(c)==1 for c in cs) and abs(int(cs[0]))==1 and cs[30]==1
    out.append([str(pari.polcoef(f,i)) for i in range(30)])
json.dump({"D":D,"units":out},open("units-D%d.json"%D,"w"))
print("exported",len(out),"certified units")
