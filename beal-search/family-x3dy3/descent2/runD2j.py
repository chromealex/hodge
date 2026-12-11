import sys,cypari2,random,itertools
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
pari('DD=2; EPS=y-1; KEXP=2; R3=2; KAPP=%s;'%sys.argv[1])
pari('read("paramD2k.gp")'); pari('read("profiles.gp")')
pari('i2=0; for(i=1,#PL, if(PL[i][1].p==2, i2=i));')
pari('pr2=PL[i2][2][1]; Dd=PL[i2][3][1]; pi2=Dd[3];')
pari('Bel=List(); my(M=matrix(#locvec(1,PL[i2]),0)*Mod(1,2), n=poldegree(L.pol)); setrand(7); while(matrank(M)<#locvec(1,PL[i2]), my(z=nfbasistoalg(L, vectorv(n,k,random(7)-3))*pi2^random(2)); if(z==0,next); my(c=Mod(sqc(z,pr2,Dd),2)~); if(matrank(matconcat([M,c]))>matrank(M), M=matconcat([M,c]); listput(Bel,z))); Bel=Vec(Bel); Bco=M;')
pari('Hm=matrix(#Bel,#Bel,a,b, if(nfhilbert(L,Bel[a],Bel[b],pr2)==1,0,1)); Bi=Bco^(-1); G2=Bi~*Mod(Hm,2)*Bi; S=IMG[i2]; Sp=matker(S~*G2); QUO[i2]=matker(Sp~)~;')
pari('column2(z)=concat(column(z), [if(nfeltsign(L,z,1)<0,1,0)]~)')
pari('TM=Mod(matconcat(apply(column2, gens)),2); K2=matker(TM); print("perp kernel dim ", #K2);')
sel=pari('vector(#K2,k,my(kv=prod(j=1,#gens, gens[j]^lift(K2[j,k]))); vector(#PL,i,locvec(kv,PL[i])))')
places=[int(x) for x in pari('vector(#PL,i,PL[i][1].p)')]
vecs=[[[int(c)%2 for c in v] for v in s] for s in sel]
Pprof=[[int(c)%2 for c in v] for v in pari('vector(#PL,i,locvec(zP,PL[i]))')]
def comb(cs): return [[sum(c*vecs[k][i][j] for k,c in enumerate(cs))%2 for j in range(len(vecs[0][i]))] for i in range(len(places))]
def grp(pr,p): return str([pr[i] for i in range(len(places)) if places[i]==p]).replace(' ','')
prof=pari('(t,p)->prof_p(t,p)')

pari('print("P (t0) x-check: ", subst(lift(kap*(T0^3+DD)/(T0+y)^3),y,y))'.replace('T0',sys.argv[2]))
selprof={}
for cs in itertools.product([0,1],repeat=len(vecs)):
    pr=comb(cs); selprof.setdefault(grp(pr,2),[]).append((cs,grp(pr,3)))
def key(t,p):
    pr=prof(pari(t),p)
    if str(pr.type())=="t_INT": return None
    return str([[int(c)%2 for c in v] for v in pr]).replace(' ','')
# 3-adic profiles realised by rational t (sampling + residues)
S3=set()
rnd=random.Random(5)
for i in range(1500):
    a=rnd.randrange(-10**6,10**6); b=rnd.randrange(1,10**6)
    a*=3**rnd.choice([0,0,1,2,3]); b*=3**rnd.choice([0,0,1,2,3])
    if a==0: continue
    k=key('%d/%d'%(a,b),3)
    if k: S3.add(k)
print("3-adic profiles realised:",len(S3))
res={}
def cls(label,t,t2):
    k1=key(t,2); k2=key(t2,2)
    hit=selprof.get(k1,[])
    r=res.setdefault(label,{'n':0,'unstable':0,'hits':set()})
    r['n']+=1; r['unstable']+= (k1!=k2)
    for cs,g3 in hit: r['hits'].add((cs, g3 in S3))
K=11
for u in range(1,2**K,2): cls('v0',u,u+3*2**K)
for k in range(1,9):
    for u in range(1,2**9,2):
        cls('v-%d'%k,'%d/%d'%(u,2**k),'%d/%d'%(u+3*2**9,2**k))
        cls('v+%d'%k,'%d'%(u*2**k),'%d'%((u+3*2**9)*2**k))
Pv=[[int(c)%2 for c in v] for v in pari('vector(#PL,i,locvec(zP,PL[i]))')]
print("P class bits:", [cs for cs in itertools.product([0,1],repeat=len(vecs)) if comb(cs)==Pv])
for lab,r in res.items(): print(lab, "n",r['n'],"unstable",r['unstable'],"Sel hits (elt, 3-profile realised):",sorted(r['hits']))
