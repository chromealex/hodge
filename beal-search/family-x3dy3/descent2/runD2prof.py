import sys,cypari2,random,itertools
pari=cypari2.Pari(); pari.allocatemem(8*10**9)
pari('DD=2; EPS=y-1; KEXP=2; R3=2;')
pari('read("paramD2.gp")'); pari('read("profiles.gp")')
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
rnd=random.Random(3)
S={2:{},3:{}}
def v2(a,b):
    v=0
    while a%2==0: a//=2; v+=1
    while b%2==0: b//=2; v-=1
    return v
for it in range(int(sys.argv[1])):
    for p in (2,3):
        a=rnd.randrange(-10**6,10**6); b=rnd.randrange(1,10**6)
        a*=p**rnd.choice([0,0,0,1,2,3,4,5]); b*=p**rnd.choice([0,0,0,1,2,3,4,5])
        if a==0: continue
        pr=prof(pari('%d/%d'%(a,b)),p)
        if str(pr.type())=="t_INT": continue
        key=str([[int(c)%2 for c in v] for v in pr]).replace(' ','')
        cls=('v2',min(v2(a,b),1)) if p==2 else ('t',0)
        S[p].setdefault(key,set()).add(cls)
print("2-adic profiles:",{k:sorted(v) for k,v in S[2].items()})
print("#3-adic profiles",len(S[3]))
print("P profile 2:",grp(Pprof,2)," 3:",grp(Pprof,3))
for cs in itertools.product([0,1],repeat=len(vecs)):
    pr=comb(cs)
    g2,g3=grp(pr,2),grp(pr,3)
    print(cs,"2-profile achieved by",sorted(S[2].get(g2,[])),"3-profile achieved:",g3 in S[3], "=P?",pr==Pprof)
