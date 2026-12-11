# (1-zeta3)-descent upper bound for rank J(Q), C: z^3 = y^n - 2^s  (n=5 reproduces AR40; n=7 is the AR45 curve x^3+y^7=2 with s=1)
# Upper bound uses only the local condition at 3 (+ unramified outside {2,3,n} + norm condition).
import sys, random, cypari2
pari = cypari2.Pari(); pari.allocatemem(4*10**9)
n = int(sys.argv[1]); s = int(sys.argv[2]); NP = int(sys.argv[3]) if len(sys.argv)>3 else 300
cert = len(sys.argv)>4 and sys.argv[4]=='cert'
random.seed(1); g = pari
g('K=bnfinit(y^2+y+1,1); rnf=rnfinit(K, x^%d-2); Lpol=rnf.polabs; L=bnfinit(Lpol,1);' % n)
print('n=%d s=%d  deg L=%s disc=%s Cl=%s' % (n, s, g('poldegree(Lpol)'), g('factor(L.disc)'), g('L.cyc')), flush=True)
if cert: print('bnfcertify:', g('bnfcertify(L)'), flush=True)
g('tt=rnfeltreltoabs(rnf, Mod(x,x^%d-2)); zz=rnfeltreltoabs(rnf, Mod(y,y^2+y+1)); lam=1-zz;' % n)
g('P3=idealprimedec(L,3); S=concat([idealprimedec(L,2),P3,idealprimedec(L,%d)]); SU=bnfsunit(L,S);' % n)
print('primes of L over 3 (e,f):', g('apply(p->[p.e,p.f],P3)'), ' S-class group', g('SU[5][1]'), flush=True)
g('Sbasis=concat([SU[1], apply(u->nfbasistoalg(L,u),L.fu), [nfbasistoalg(L,L.tu[2])]]);')
print('dim L(S,3) =', g('#Sbasis'), flush=True)
g('bidv=vector(#P3,i,idealstar(L, idealpow(L,P3[i],floor(3*P3[i].e/2)+2), 1));')
g('''loc3(x)= my(res=[]); for(i=1,#P3, my(a=nfeltval(L,x,P3[i]), u=nfeltdiv(L,x,nfeltpow(L,lam,a)), lg=ideallog(L,u,bidv[i]), cy=bidv[i].cyc);
   res=concat(res,[a]); for(j=1,#cy, if(cy[j]%3==0, res=concat(res,[lg[j]]) ) )); Mod(res,3);''')
g('for(i=1,#P3, if(nfeltval(L,lam,P3[i])!=1, error("lam not uniformizer")));')
print('local cube-quotient dims at primes over 3:', g('vector(#P3,i,1+#select(c->c%3==0,bidv[i].cyc))'), flush=True)
# K(S,3) coordinates of norms via bnfunits/bnfisunit (S_K = primes over 2,3,n)
g('SK=concat([idealprimedec(K,2),idealprimedec(K,3),idealprimedec(K,%d)]); UK=bnfunits(K,SK);' % n)
g('Kcoord(m)= Mod(bnfisunit(K, m, UK)~,3);')
g('relnorm(x)= rnfeltnorm(rnf, rnfeltabstorel(rnf, x));')
g('nK=#Kcoord(relnorm(Sbasis[1])); nl=#loc3(Sbasis[1]);')
g('G=matrix(#Sbasis, nK+nl); for(i=1,#Sbasis, my(r=concat(Kcoord(relnorm(Sbasis[i])), loc3(Sbasis[i]))); for(j=1,nK+nl, G[i,j]=r[j]));')
print('rank of norm map:', g('matrank(matconcat(vector(nK,j,G[,j])))'), ' rank loc3 on L(S,3):', g('matrank(matconcat(vector(nl,j,G[,nK+j])))'), flush=True)
g('th=nfbasistoalg(L,nfeltpow(L,tt,%d)); ss=%d;' % (s, s))
g('PK=idealprimedec(K,3)[1]; bidK=idealstar(K, idealpow(K,PK,4), 1);')
g('''cubeK(c)= my(a=nfeltval(K,c,PK)); if(a%3,return(0)); my(u=nfeltdiv(K,c,nfeltpow(K,1-y,a)), lg=ideallog(K,u,bidK), cy=bidK.cyc);
    for(j=1,#cy, if(cy[j]%3==0 && lg[j]%3, return(0))); 1;''')
g("""quadimg(b,c,d=0,deg=2)= my(h=if(deg==2, Y^2+Mod(b,y^2+y+1)*Y+Mod(c,y^2+y+1), Y^3+Mod(b,y^2+y+1)*Y^2+Mod(c,y^2+y+1)*Y+Mod(d,y^2+y+1)), ap, M, Pw, w, N, el, bid, a, lg, c3, uu, hh);
  if(#nffactor(K, subst(lift(h),Y,x))[,1]>1 || matsize(nffactor(K, subst(lift(h),Y,x)))[1]>1 || nffactor(K, subst(lift(h),Y,x))[1,2]>1, return(0));
  ap=rnfequation(K, subst(lift(h),Y,x), 1); M=nfinit(ap[1]); Pw=idealprimedec(M,3); if(#Pw!=1, return(0)); w=Pw[1];
  el = Mod(x,ap[1]) - ap[3]*ap[2];
  N = floor(3*w.e/2)+2; c3 = el^NN - 2^ss;
  if(c3==0, return(0)); a=nfeltval(M,c3,w); if(a%3, return(0));
  uu=nfbasistoalg(M, idealappr(M, Mat([w,1]))); if(nfeltval(M,uu,w)!=1, return(0));
  bid=idealstar(M, idealpow(M,w,N),1); lg=ideallog(M, c3/uu^a, bid);
  for(j=1,#bid.cyc, if(bid.cyc[j]%3==0 && lg[j]%3, return(0)));
  hh = subst(subst(lift(lift(h)),y,zz),Y,th); if(hh==0,return(0)); lift(loc3(hh));""")
g('NN=%d;' % n)
g('Mi=nfinit(polcompositum(x^2+x+1,x^2+1)[1]); PMi=idealprimedec(Mi,3); embz=nfisincl(x^2+x+1,Mi.pol)[1]; embi=nfisincl(x^2+1,Mi.pol)[1];')
g('Zi=Mod(subst(lift(embz),x,x),Mi.pol); Ii=Mod(subst(lift(embi),x,x),Mi.pol); wi=PMi[1]; uni=nfbasistoalg(Mi, idealappr(Mi, Mat([wi,1]))); bidi=idealstar(Mi, idealpow(Mi,wi,floor(3*wi.e/2)+2),1);')
g("""iimg(a,b,d,e,k)= my(Y=((a+b*Zi)+(d+e*Zi)*Ii)/(1-Zi)^k, c3=Y^NN-2^ss, v, lg); if(c3==0,return(0)); v=nfeltval(Mi,c3,wi); if(v%3,return(0)); lg=ideallog(Mi, c3/uni^v, bidi);
  for(j=1,#bidi.cyc, if(bidi.cyc[j]%3==0 && lg[j]%3, return(0))); my(hh=((a+b*zz)/lam^k-th)^2+((d+e*zz)/lam^k)^2); if(hh==0,return(0)); lift(loc3(hh));""")
vecs=[]; tries=0; nq=0
while len(vecs) < NP and tries < 100*NP:
    tries += 1
    rr = random.random()
    if rr < 0.25:
        al = int(g('truncate(sqrtn(2^ss+O(3^30),%d))' % n))
        m = random.randrange(1,12); w1, w2 = random.randrange(-3**5,3**5), random.randrange(-3**5,3**5)
        yK = '(%d + 3^%d*(%d+%d*y))' % (al, m, w1, w2)
        if not int(g('cubeK(nfalgtobasis(K, Mod(%s,y^2+y+1)^%d-2^ss))' % (yK, n))): continue
        img = 'Mod(%d + 3^%d*(%d+%d*zz),Lpol) - th' % (al, m, w1, w2)
        if int(g('%s==0' % img)): continue
        vecs.append([int(c) for c in g('lift(loc3(%s))' % img)]); continue
    if rr < 0.55:
        co = ['(%d+%d*y)' % (random.randrange(-3**4,3**4), random.randrange(-3**4,3**4)) for _ in range(3)]
        r = g('quadimg(%s,%s,%s,3)' % tuple(co))
        if r == 0: continue
        nq += 1; vecs.append([int(t) for t in r]); continue
    if rr < 0.6:
        a,b,d,e = [random.randrange(-3**7,3**7) for _ in range(4)]
        r = g('iimg(%d,%d,%d,%d,%d)' % (a,b,d,e,random.choice([0,0,1,2,3,4,6])))
        if r == 0: continue
        nq += 1; vecs.append([int(t) for t in r]); continue
    if rr < 0.7:
        a, b = random.randrange(3**9), random.randrange(3**9)
        k = random.choice([0,0,0,1,2,3,6])
        yK = '(%d+%d*y)/(1-y)^%d' % (a, b, k)
        if not int(g('cubeK(nfalgtobasis(K, Mod(%s,y^2+y+1)^%d-2^ss))' % (yK, n))): continue
        img = 'Mod(%d+%d*zz,Lpol)/lam^%d - th' % (a, b, k)
        if int(g('%s==0' % img)): continue
        vecs.append([int(c) for c in g('lift(loc3(%s))' % img)])
    else:
        k = random.choice([0,0,1,2,3])
        bb = '(%d+%d*y)*(1-y)^%d' % (random.randrange(-3**6,3**6), random.randrange(-3**6,3**6), k)
        cc = '(%d+%d*y)*(1-y)^%d' % (random.randrange(-3**6,3**6), random.randrange(-3**6,3**6), random.choice([0,1,2]))
        r = g('quadimg(%s,%s)' % (bb, cc))
        if r == 0: continue
        nq += 1; vecs.append([int(t) for t in r])
print('quadratic-point divisors used:', nq, flush=True)
extra = []
for e_ in extra: vecs.append([int(c) for c in e_])
print('added global images of P and D:', len(extra))
print('local points over K_3:', len(vecs), 'tries', tries, flush=True)
W = g('Mod(Mat(%s),3)' % str(vecs).replace('], [', ';').replace('[[', '[').replace(']]', ']'))
g('Wm=%s;' % W)
print('local image rank at 3 from points:', g('matrank(Wm)'), flush=True)
# --- torsion: Kummer images of orbit divisors of roots of x^n-2 over Q3 (component formula as in q11/stoll2/rigor/tors.py)
F=g('factorpadic(x^%d-2,3,60)'%n)
facs=[g("Pol(apply(c->truncate(c),Vec(%s)))"%F[0][i]) for i in range(len(F[0]))]
print('Q3-factor degrees of x^n-2:', [int(g('poldegree(%s)'%f)) for f in facs], flush=True)
tors=[]
for f in facs:
    h=pari.divrem(g('x^%d-2'%n),f)[0]; hinv=(pari.Mod(h,f)**-2).lift(); al=pari.Mod(f+h*hinv, g('x^%d-2'%n)).lift()
    tors.append([int(c) for c in g('lift')(g('loc3')(pari.subst(al,'x',g('th'))))])
g('Wt=Mod(Mat(%s),3);' % str(tors).replace('], [', ';').replace('[[', '[').replace(']]', ']'))
print('rank torsion classes', g('matrank(Wt)'), ' rank Wm+torsion', g('matrank(matconcat([Wm;Wt]))'), flush=True)
g('Wm=matconcat([Wm;Wt]);')
# --- points over M=K(a), a^3=-2: y=s with v(s)>3/26, z=a(1-s^n/2)^(1/3); delta = charpoly_{M/K}(s) at th
g('rnf3=rnfinit(K, x^3+2); M=nfinit(rnf3.polabs); PM=idealprimedec(M,3); wP=PM[1];')
g('piM=nfbasistoalg(M, idealappr(M, Mat([wP,1]))); if(nfeltval(M,piM,wP)!=1, error("pi"));')
g("mulmat3(c0,c1,c2)= [c0, -2*c2, -2*c1; c1, c0, -2*c2; c2, c1, c0];")
print('M primes over 3', g('apply(p->[p.e,p.f],PM)'), flush=True)
def delta_of(sabs):
    g('sr=lift(rnfeltabstorel(rnf3, %s)); cs=vector(3,i,Mod(polcoef(sr,i-1,x),y^2+y+1)); h=charpoly(mulmat3(cs[1],cs[2],cs[3]),x);'%sabs)
    return [int(c) for c in g('hh=sum(i=0,3, subst(lift(polcoef(h,i)),y,zz)*th^i); lift(loc3(hh))')]
random.seed(7); nr=0
for it in range(400):
    u=[random.randrange(-3,4) for _ in range(6)]
    k=random.choice([1,1,1,2,3,5])
    sabs='piM^%d*nfbasistoalg(M,%s~)'%(k,str(u).replace(' ',''))
    vv=int(g('nfeltval(M,%s,wP)'%sabs))
    if vv>40 or vv<1: continue
    d=delta_of(sabs)
    r0=int(g('matrank(Wm)')); g('Wm2=matconcat([Wm;Mod(%s,3)]);'%str(d))
    if int(g('matrank(Wm2)'))>r0:
        g('Wm=Wm2;'); nr+=1; print('ram point k',k,'u',u,'v',vv,'-> rank',g('matrank(Wm)'),flush=True)
print('final local image rank at 3:', g('matrank(Wm)'), flush=True)
# --- points over unramified cubic U=K(b), b^3=b+1: z=3^k*u, y = 13th root of z^3+2 near a root of x^13=2 mod 3
g('rnfU=rnfinit(K, x^3-x-1); FU=nfinit(rnfU.polabs); bU=rnfeltreltoabs(rnfU, Mod(x,x^3-x-1)); zU=rnfeltreltoabs(rnfU, Mod(y,y^2+y+1)); NP3=3^60;')
g('red(e)= nfbasistoalg(FU, apply(c->lift(Mod(c,NP3)), nfalgtobasis(FU,e)));')
g('uinv(e)= my(w=red(nfbasistoalg(FU,nfeltinv(FU,e)))); for(i=1,8, w=red(w*(2-e*w))); w;')
g('root13(c,y0)= my(y=y0); for(i=1,9, y=red(y - (y^%d-c)*uinv(%d*y^%d))); y;' % (n,n,n-1))
g("mulmatU(c0,c1,c2)= [c0, c2, c1; c1, c0+c2, c1+c2; c2, c1, c0+c2];")  # mult by c0+c1 b+c2 b^2 with b^3=b+1 in basis 1,b,b^2
def deltaU(yabs):
    g('sr=lift(rnfeltabstorel(rnfU, %s)); cs=vector(3,i,Mod(polcoef(sr,i-1,x),y^2+y+1)); h=charpoly(mulmatU(cs[1],cs[2],cs[3]),x);'%yabs)
    return [int(c) for c in g('hh=sum(i=0,3, subst(lift(polcoef(h,i)),y,zz)*th^i); lift(loc3(hh))')]
# roots mod 3 of x^13=2 in F27 = F3[b]/(b^3-b-1)
roots=[]
import itertools
for c in itertools.product(range(3),repeat=3):
    e='(%d+%d*bU+%d*bU^2)'%c
    if int(g('my(v=%s^%d-2, w=idealprimedec(FU,3)[1]); nfeltval(FU,v,w)>0'%(e,n))): roots.append(c)
print('roots of x^13=2 mod 3 in F27:', roots, flush=True)
for it in range(300):
    c=random.choice(roots); k=random.choice([1,1,2,3,0])
    u=[random.randrange(-4,5) for _ in range(3)]+[random.randrange(-4,5) for _ in range(3)]
    zexpr='3^%d*(%d+%d*bU+%d*bU^2+zU*(%d+%d*bU+%d*bU^2))'%((k,)+tuple(u))
    try:
        if k==0:
            if int(g('nfeltval(FU, (%s)^3+2, idealprimedec(FU,3)[1])'%zexpr))!=0: continue
            g('Y0=(%s)^3+2;'%zexpr); y0='1'  # unit; root13 starting from a mod-3 root of Y0
            # find mod-3 start
            st=None
            for cc in itertools.product(range(3),repeat=3):
                e='(%d+%d*bU+%d*bU^2)'%cc
                if int(g('nfeltval(FU, %s^%d-Y0, idealprimedec(FU,3)[1])>0'%(e,n))): st=e; break
            if st is None: continue
            y0=st
        else:
            y0='(%d+%d*bU+%d*bU^2)'%c
        yv=g('YY=root13(red((%s)^3+2), %s); YY'%(zexpr,y0))
        if int(g('nfeltval(FU, YY^%d-((%s)^3+2), idealprimedec(FU,3)[1])'%(n,zexpr)))<40: continue
        d=deltaU('YY')
    except cypari2.PariError as ex:
        print('err',str(ex)[:80]); continue
    r0=int(g('matrank(Wm)')); g('Wm2=matconcat([Wm;Mod(%s,3)]);'%str(d))
    if int(g('matrank(Wm2)'))>r0:
        g('Wm=Wm2;'); print('U-point k',k,'root',c,'u',u,'-> rank',g('matrank(Wm)'),flush=True)
        if int(g('matrank(Wm)'))>=16: break
print('final local image rank at 3 (with U-points):', g('matrank(Wm)'), flush=True)
dim = g('my(n=#Sbasis, m=matsize(Wm)[1]); Gn=matconcat(vector(nK,j,G[,j])); Gl=matconcat(vector(nl,j,G[,nK+j])); A=matconcat([matconcat([Gn, Gl]); matconcat([matrix(m,nK,i,j,Mod(0,3)), -Wm])]); ker=matker(A~); matrank(matrix(n,#ker,i,j,ker[i,j]))')
print('global P,D in Sel? coords:', g('my(v1=concat(Kcoord(relnorm(1-th)),loc3(1-th))); v1'));
g('cp=matrix(#Sbasis,#ker,i,j,ker[i,j]); cp=matimage(cp); cpS=cp;')
# extra conditions at v | 2 and v | n where J(K_v)[phi]=0 (single prime of L above v): image trivial
g('locN(x,w)= my(a=nfeltval(L,x,w), u=nfbasistoalg(L,idealappr(L,Mat([w,1]))), z=nfeltdiv(L,x,nfeltpow(L,u,a)), mp=nfmodprinit(L,w), r=nfmodpr(L,z,mp), Q=w.p^w.f, gg, c, h); if((Q-1)%3, return(Mod([a],3))); gg=nfmodpr(L, nfbasistoalg(L,FIXG(w,mp)), mp); h=gg^((Q-1)/3); if(h==1, error("gen")); c=r^((Q-1)/3); for(k=0,2, if(h^k==c, return(Mod([a,k],3)))); error("chi");')
g('FIXG(w,mp)= my(Q=w.p^w.f); for(t=1,10^4, my(e=nfalgtobasis(L, Mod(t + x + (t%7)*x^2, Lpol))); if(nfeltval(L,e,w)==0, my(r=nfmodpr(L,e,mp)); if(r^((Q-1)/3)!=1, return(e)))); error("nogen");')
for p in (2, n):
    np_K = int(g('#idealprimedec(K,%d)' % p)); np_L = int(g('#idealprimedec(L,%d)' % p))
    print('p=%d: primes of K above: %d, of L above: %d' % (p, np_K, np_L))
    if np_L == np_K:
        g('Wp=idealprimedec(L,%d); Gp=matconcat(vector(#Sbasis,i, concat([locN(Sbasis[i],w) | w<-Wp])~));' % p)
        g('cp = cp*matker(Gp*cp);')
        print('  imposed trivial local image at %d; dim now %s' % (p, g('#cp[1,]') if int(g('#cp'))>0 else 0))
g('SUi=bnfsunit(L,S);')
g('cvec(el)= my(v=bnfissunit(L,SUi,el), nf=#L.fu, ns=#SU[1]); Mod(concat([vector(ns,i,v[nf+1+i]), vector(nf,i,v[i]), [v[nf+1]]])~,3);')
print('dP in Sel3-span? rank cp, rank [cp,cP]:', g('cp0=cpS; [matrank(cp0), matrank(matconcat([cp0, cvec(1-th)]))]'))
print('bnfisunit 1-th:', g('bnfisunit(L,1-th)'), ' tu order', g('L.tu[1]'))
g('cvP=bnfisunit(L,1-th); cP=Mod(concat([vector(#SU[1],i,0), vector(#L.fu,i,cvP[i]), [cvP[#L.fu+1]]])~,3);')
print('homtest', g('my(w=idealprimedec(L,2)[1], f1=nfbasistoalg(L,L.fu[1]), z=nfbasistoalg(L,L.tu[2])); [locN(1-th,w), locN(f1,w), locN(z,w), locN(f1*z^5,w), lift(f1*z^5-(1-th))==0, locN(z^2,w), locN(z,w)*2]'))
print('Gp2', g('Wp=idealprimedec(L,2); Gp2=matconcat(vector(#Sbasis,i, concat([locN(Sbasis[i],w) | w<-Wp])~)); [Gp2, cP, Gp2*cP]'), ' in Sel3?', g('[matrank(cpS), matrank(matconcat([cpS,cP]))]'))
print('check:', g('Wp=idealprimedec(L,2); Gp2=matconcat(vector(#Sbasis,i, concat([locN(Sbasis[i],w) | w<-Wp])~)); [Gp2*cvec(1-th), concat([locN(1-th,w)|w<-Wp]), cvec(1-th), lift(nffactorback(L, Sbasis, lift(cvec(1-th)))/(1-th))]'))
print('Selmer upper bound with conditions at 2 and n:', g('matrank(cp)'))
print('Selmer upper bound dim =', dim, ' => rank J(Q) <=', dim, flush=True)
# ---- Stoll-type Selmer test at 3 with Gamma=<P,D> ----
g('Gl=matconcat(vector(nl,j,G[,nK+j])); ImS=cp~*Gl;')
print('Sel dim', g('matrank(cp)'), ' rank of sigma (loc3 on Sel)', g('matrank(ImS)'), flush=True)
g('vP=loc3(lift(1-th));')
g('Gam=matconcat([vP]);')
print('rank pi(Gamma)', g('matrank(Gam)'), ' Gamma in ImS?', g('[matrank(ImS), matrank(matconcat([ImS;Gam]))]'), flush=True)
import collections
stats=collections.Counter(); bad=[]
seen=set()
for k in [0,3,-3]:
  for a in range(-3**6, 3**6+1):
    if a%3==0 and k!=0: continue
    yv='%d*3^(%d)'%(a,k)
    yv_r=g('%s'%yv)
    key=str(yv_r)
    if key in seen: continue
    seen.add(key)
    ok=int(g('my(c=(%s)^%d-2^ss); c!=0 && ispower(c+O(3^(valuation(c,3)+12)),3)'%(yv,n)))
    if not ok: continue
    v=g('loc3(lift(Mod(%s,Lpol)-th))'%yv)
    inS=int(g('my(v=%s); matrank(matconcat([ImS;v]))==matrank(ImS)'%v))
    inG=int(g('my(v=%s); matrank(matconcat([Gam;v]))==matrank(Gam)'%v))
    stats[(inS,inG)]+=1
    if inS and not inG: bad.append(key)
  print('k',k,'stats (inSelImage,inGammaImage):',dict(stats), 'bad examples', bad[:5], flush=True)
print('done',flush=True)
