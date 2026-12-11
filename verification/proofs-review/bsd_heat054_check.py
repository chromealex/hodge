import cypari2, time, sys
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
pari('P=[]'); pari(open('verification/proofs-review/bsd_heat054_check.gp').read().replace('for(i=1,#P,print(P[i]," ",cert(P[i])));',''))
for p in map(int, sys.argv[1:]):
    t=time.time(); r=pari(f'cert({p})'); c2=int(r[1][2])
    print(p, r, 'c2*8 mod p =', (8*c2)%p, round(time.time()-t), flush=True)
