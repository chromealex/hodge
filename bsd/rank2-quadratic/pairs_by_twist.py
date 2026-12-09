import cypari2, sys, collections
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
NMAX=int(sys.argv[1]) if len(sys.argv)>1 else 5000
rows=[]
for line in open('DATA/allbsd.0-9999'):
    f=line.split()
    N=int(f[0])
    if N>=NMAX: break
    rows.append((N,f[1],int(f[2]),f[3],int(f[4]),int(f[5]),int(f[6]),f[7],f[8],f[9],f[10]))
# map minimal model ainvs -> label (all curves)
lab={}
for r in rows: lab[r[3].replace(' ','')]=(r[0],r[1],r[2],r[4])
rank1=[r for r in rows if r[4]==1 and r[2]==1]
print("rank-1 optimal classes N<%d:"%NMAX,len(rank1),file=sys.stderr)
fund=[D for D in range(-400,401) if D not in (0,1) and pari.isfundamental(D)]
out=set()
for r in rank1:
    E=pari.ellinit(r[3])
    N=r[0]
    for D in fund:
        Et=pari.ellminimalmodel(pari.ellinit(pari.elltwist(E,D)))
        Nt=int(pari.ellglobalred(Et)[0])
        if Nt>=NMAX: continue
        key=str(pari.Vec(Et[:5])).replace(' ','')
        if key not in lab: print("missing",key,file=sys.stderr); continue
        N2,c2,i2,r2=lab[key]
        if r2==1:
            a=(N,r[1]); b=(N2,c2)
            out.add((min(a,b),max(a,b),D))
for a,b,D in sorted(out): print(f"{a[0]}{a[1]} {b[0]}{b[1]} {D}")
