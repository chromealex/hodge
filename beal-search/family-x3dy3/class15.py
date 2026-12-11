# Cl(F+)[11] for F+=Q(D^(1/3), zeta11+zeta11^-1), degree 15; bnfcertify(.,1) gives an unconditional upper bound.
import sys, cypari2
pari=cypari2.Pari(); pari.allocatemem(8*10**9)
D=int(sys.argv[1])
f=pari('polredbest(polcompositum(x^3-%d,x^5+x^4-4*x^3-3*x^2+3*x+1)[1])'%D)
print("POLY",f,flush=True)
nf=pari.nfinit(f); print("DISC",pari('(n)->n.disc')(nf),flush=True)
B=pari.bnfinit(nf,0); cyc=pari('(b)->b.cyc')(B)
print("PROVISIONAL_CYC",cyc,flush=True)
print("PROVISIONAL_11_RANK",sum(1 for c in cyc if int(c)%11==0),flush=True)
print("CERT",pari.bnfcertify(B,1),flush=True)
