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

selprof2=set(grp(comb(cs),2) for cs in itertools.product([0,1],repeat=len(vecs)))
print("Sel-superset 2-profiles:",len(selprof2))
K=int(sys.argv[1])
def key(t):
    pr=prof(pari(t),2)
    if str(pr.type())=="t_INT": return None
    return str([[int(c)%2 for c in v] for v in pr]).replace(' ','')
bad=[]; stats={}
def test(label,t,t2):
    k1=key(t); k2=key(t2)
    if k1!=k2: bad.append((label,str(t),'unstable'))
    st=stats.setdefault(label,{'n':0,'insel':0})
    st['n']+=1
    if k1 in selprof2: st['insel']+=1; bad.append((label,str(t),'in Sel'))
M=2**K
for u in range(1,M,2): test('v0',u,u+3*M)
for k in range(1,int(sys.argv[2])+1):
    for u in range(1,2**int(sys.argv[3]),2):
        test('v-%d'%k,'%d/%d'%(u,2**k),'%d/%d'%(u+3*2**int(sys.argv[3]),2**k))
print("stats",stats)
print("problems",bad[:30],len(bad))
