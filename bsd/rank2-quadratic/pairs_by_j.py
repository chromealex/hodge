import cypari2, sys, collections
pari=cypari2.Pari()
NMAX=int(sys.argv[1])
rows=[]
for line in open('DATA/allbsd.0-9999'):
    f=line.split(); N=int(f[0])
    if N>=NMAX: break
    rows.append((N,f[1],int(f[2]),f[3],int(f[4])))
grp=collections.defaultdict(list)
for N,c,i,a,r in rows:
    if r!=1: continue
    E=pari.ellinit(a)
    grp[str(E[12])].append((N,c,int(E[9]),int(E[10])))   # j, c4, c6
def core(q):  # squarefree part of rational
    q=pari(q); return int(pari.core(pari.numerator(q)*pari.denominator(q)))
out=set()
for j,L in grp.items():
    for x in range(len(L)):
        for y in range(x+1,len(L)):
            N1,c1,a4,a6=L[x]; N2,c2,b4,b6=L[y]
            if (N1,c1)==(N2,c2): continue
            if a6!=0 and a4!=0: d=core(pari(b6)/a6*pari(a4)/b4)
            elif a4==0:  # j=0: b6/a6 = d^3 u^6
                q=pari(b6)/a6; d=core(q)
                if not pari.ispower(q/pari(d)**3,6): continue
            else:  # j=1728: b4/a4 = d^2 u^4
                q=pari(b4)/a4
                ok=[dd for dd in [core(pari.sqrtint(abs(int(pari.numerator(q))))) ] ]
                d=None
                for s in (1,-1):
                    for dd in pari.divisors(abs(int(pari.numerator(q)*pari.denominator(q)))):
                        dd=s*int(dd)
                        if pari.issquarefree(dd) and dd!=1 and pari.ispower(q/dd**2,4): d=dd;break
                    if d: break
                if d is None: continue
            if d==1: continue
            D=int(pari.coredisc(d))
            a=(N1,c1); b=(N2,c2); out.add((min(a,b),max(a,b),D))
for a,b,D in sorted(out): print(f"{a[0]}{a[1]} {b[0]}{b[1]} {D}")
