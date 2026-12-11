import cypari2,time
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
t=time.time()
P=pari('polredbest(polcompositum(x^3-2, polsubcyclo(11,5))[1])')
print("poly",P, "deg", pari.poldegree(P), flush=True)
b=pari.bnfinit(P,1); print("Cl (GRH):", b.bnf_get_cyc(), time.time()-t, flush=True)
print("bnfcertify:", pari.bnfcertify(b), time.time()-t, flush=True)
