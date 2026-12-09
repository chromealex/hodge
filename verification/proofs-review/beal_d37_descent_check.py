# Variant for D37 (x^3+y^7=2), generalised from the AR40 check.
# Independent check of PROOF-AR40 (Beal branch): (1-zeta)-descent bound rank J_s(Q) <= 2
# for C_s: z^3 = y^5 - 2^s, s in {1,4,8,13}, using PARI (bnfinit+bnfcertify, bnfsunit,
# ideallog for local cube classes) and OUR OWN randomly generated local points at 3.
# Usage: python3 beal_ar40_descent_check.py [npoints]
import sys, random
import cypari2
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
random.seed(1)
NP = int(sys.argv[1]) if len(sys.argv) > 1 else 300
g = pari
# L = Q(zeta3, t), t^5=2. Build as relative extension over K for norms.
K = g('nfinit(y^2+y+1)')
R = g('rnfinit(%s, x^7-2)' % 'nfinit(y^2+y+1)')
Labs = g('rnf_abs=rnfinit(nfinit(y^2+y+1), x^7-2); polredbest(rnf_abs.polabs)')
g('K=nfinit(y^2+y+1); rnf=rnfinit(K, x^7-2); Lpol=rnf.polabs;')
g('L=bnfinit(Lpol,1);')
print('L disc', g('L.disc'), 'sign', g('L.sign'), 'Cl', g('L.cyc'))
print('bnfcertify:', g('bnfcertify(L)'))
# t and zeta as elements of L (absolute representation)
g('tt=rnfeltreltoabs(rnf, Mod(x,x^7-2)); zz=rnfeltreltoabs(rnf, Mod(y,y^2+y+1));')
g('lam=1-zz;')
g('P2=idealprimedec(L,2); P3=idealprimedec(L,3); P5=idealprimedec(L,7);')
print('primes over 2,3,5: f-values', g('[apply(p->[p.e,p.f],P2), apply(p->[p.e,p.f],P3), apply(p->[p.e,p.f],P5)]'))
g('P5=idealprimedec(L,7); S=concat([P2,P3,P5]);')
g('SU=bnfsunit(L,S);')
print('S-class group', g('SU[5][1]'), ' #S-units gens', g('#SU[1]'), ' fund units', g('#L.fu'))
# basis of L(S,3): S-units, fundamental units, torsion generator (mu6 -> mu3 part); Cl_S[3] separately
g('Sbasis=concat([SU[1], apply(u->nfbasistoalg(L,u),L.fu), [nfbasistoalg(L,L.tu[2])]]);')
print('dim of unit/S-unit part mod cubes (if Cl_S[3]=0 this is dim L(S,3)):', g('#Sbasis'))
# local cube-class coordinates at the primes v,w above 3 (lam is a uniformizer at both, unramified over K)
g('bidv=vector(#P3,i,idealstar(L, idealpow(L,P3[i],4), 1));')
g('''loc3(x)= my(res=[]); for(i=1,#P3, my(a=nfeltval(L,x,P3[i]), u=nfeltdiv(L,x,nfeltpow(L,lam,a)), lg=ideallog(L,u,bidv[i]), cy=bidv[i].cyc);
   res=concat(res,[a%3]); for(j=1,#cy, if(cy[j]%3==0, res=concat(res,[(lg[j]*(cy[j]/3))%3 ]) ) )); Mod(res,3);''')
# dims of local cube quotients
print('local cube-quotient dims at v|3:', g('vector(#P3,i,1+#select(c->c%3==0,bidv[i].cyc))'), '(expect 4 and 10)')
# careful: ideallog coordinate on Z/c with 3|c maps to Z/3 by multiplication by c/3?  no: reduce lg mod 3 is right
g('''loc3(x)= my(res=[]); for(i=1,#P3, my(a=nfeltval(L,x,P3[i]), u=nfeltdiv(L,x,nfeltpow(L,lam,a)), lg=ideallog(L,u,bidv[i]), cy=bidv[i].cyc);
   res=concat(res,[a]); for(j=1,#cy, if(cy[j]%3==0, res=concat(res,[lg[j]]) ) )); Mod(res,3);''')
# norm to K and K(S,3) coordinates: valuations at 2,lam,5 mod 3 and zeta-exponent of the unit part
g("KS=concat([idealprimedec(K,2),idealprimedec(K,3),idealprimedec(K,7)]);")
g('''Kcoord(n)= my(vv=vector(#KS,i,nfeltval(K,n,KS[i])), u=n);
   for(i=1,#KS, my(pi=idealtwoelt(K,idealpow(K,KS[i],1))); 0);
   my(bK=bnfinit(K.pol,1), su=bnfsunit(bK,KS), r=bnfissunit(bK,su,n)); Mod(r~,3);''')
g('relnorm(x)= rnfeltnorm(rnf, rnfeltabstorel(rnf, x));')
g('''vS(x)= concat([Mod(concat(vector(#P2,i,nfeltval(L,x,P2[i])), vector(#P5,i,nfeltval(L,x,P5[i]))),3), loc3(x)]);''')
# global matrix: rows = basis elements; columns = [Kcoord of norm (4) | v2,v5 (2) | loc3 (14)]
g('nK=#Kcoord(relnorm(Sbasis[1])); nS=#vS(Sbasis[1]); nL=#loc3(Sbasis[1]); G=matrix(#Sbasis, nK+nS, i,j, 0); for(i=1,#Sbasis, my(r=concat(Kcoord(relnorm(Sbasis[i])), vS(Sbasis[i]))); for(j=1,nK+nS, G[i,j]=r[j]));')
print('dims: K(S,3) coords', g('nK'), ' L coords', g('nS'), ' local-at-3 coords', g('nL'))
print('rank of full coordinate matrix of L(S,3) basis (should be 9 = injective):', g('matrank(G)'))
print('rank of norm map:', g('matrank(matconcat(vector(nK,j,G[,j])))'))
def run(s):
    g('th=nfbasistoalg(L,nfeltpow(L,tt,%d)); s=%d;' % (s, s))
    # local points over K_3: y in K approximated 3-adically, test y^7-2^s cube in K_3
    g('bidK=idealstar(K, idealpow(K,idealprimedec(K,3)[1],4), 1); PK=idealprimedec(K,3)[1];')
    g('''cubeK(c)= my(a=nfeltval(K,c,PK)); if(a%3,return(0)); my(u=nfeltdiv(K,c,nfeltpow(K,1-y,a)), lg=ideallog(K,u,bidK), cy=bidK.cyc);
        for(j=1,#cy, if(cy[j]%3==0 && lg[j]%3, return(0))); 1;''')
    # quadratic unramified ext K(i)
    g('M=nfinit(polcompositum(x^2+x+1,x^2+1)[1]); PM=idealprimedec(M,3); bidM=idealstar(M, idealpow(M,PM[1],4),1);')
    g('emb=nfisincl(x^2+x+1, M.pol)[1]; ii=nfisincl(x^2+1,M.pol)[1];')
    g('M3=nfinit(polcompositum(x^2+x+1,x^3-x-1)[1]); PM3=idealprimedec(M3,3); bidM3=idealstar(M3, idealpow(M3,PM3[1],4),1); emb3=nfisincl(x^2+x+1, M3.pol)[1]; bb3=nfisincl(x^3-x-1,M3.pol)[1];')
    g('''cubeM3(c)= my(a=nfeltval(M3,c,PM3[1])); if(a%3,return(0)); my(lm=subst(lift(emb3),x,variable(M3.pol))); my(u=nfeltdiv(M3,c,nfeltpow(M3,1-lm,a)), lg=ideallog(M3,u,bidM3), cy=bidM3.cyc);
        for(j=1,#cy, if(cy[j]%3==0 && lg[j]%3, return(0))); 1;''')
    g('''cubeM(c)= my(a=nfeltval(M,c,PM[1])); if(a%3,return(0)); my(lm=subst(lift(emb),x,variable(M.pol)) ); my(u=nfeltdiv(M,c,nfeltpow(M,1-lm,a)), lg=ideallog(M,u,bidM), cy=bidM.cyc);
        for(j=1,#cy, if(cy[j]%3==0 && lg[j]%3, return(0))); 1;''')
    g('''myimg(h)= my(hx=subst(h,Y,x), f=nffactor(K,hx), ap, M, Pw, w, el, c3, a, uu, bid, lg, hh);
      if(matsize(f)[1]>1 || f[1,2]>1, return(0));
      ap=rnfequation(K, hx, 1); M=nfinit(ap[1]); Pw=idealprimedec(M,3); if(#Pw!=1, return(0)); w=Pw[1];
      el=Mod(x,ap[1]) - ap[3]*ap[2]; c3=el^7-2^s; if(c3==0,return(0));
      a=nfeltval(M,c3,w); if(a%3,return(0));
      uu=nfbasistoalg(M, idealappr(M, Mat([w,1]))); if(nfeltval(M,uu,w)!=1, return(0));
      bid=idealstar(M, idealpow(M,w,floor(3*w.e/2)+2),1); lg=ideallog(M, c3/uu^a, bid);
      for(j=1,#bid.cyc, if(bid.cyc[j]%3==0 && lg[j]%3, return(0)));
      hh=subst(subst(lift(h),y,lift(zz)),Y,lift(th)); hh=Mod(hh,Lpol); if(hh==0,return(0)); lift(loc3(hh));''')
    vecs = []
    tries = 0
    while len(vecs) < NP and tries < 50*NP:
        tries += 1
        kind = random.random()
        if kind < 0.25:
            # points near the 3-adic root of y^7=2^s in Z_3 (gives valuation directions)
            al = int(g('truncate(sqrtn(2^s+O(3^30),7))'))
            m_ = random.randrange(1, 12); w1, w2 = random.randrange(-243, 243), random.randrange(-243, 243)
            yK = '(%d+3^%d*(%d+%d*y))' % (al, m_, w1, w2)
            if not int(g('cubeK(nfalgtobasis(K, Mod(%s,y^2+y+1)^7-2^s))' % yK)): continue
            img = 'Mod(%d+3^%d*(%d+%d*zz),Lpol) - th' % (al, m_, w1, w2)
            if int(g('%s==0' % img)): continue
            vecs.append(g('lift(loc3(%s))' % img)); continue
        kind = 0.25 + 0.75*random.random()
        if kind < 0.55:
            # arbitrary (possibly ramified) degree-2 or 3 local points: root of a random monic h over K
            # with a single prime above 3 in K[Y]/h; divisor image = +-h(theta)
            dg = random.choice([2, 3])
            co = ['(%d+%d*y)*(1-y)^%d' % (random.randrange(-729, 729), random.randrange(-729, 729), random.choice([0, 0, 1, 2])) for _ in range(dg)]
            hpol = 'Y^%d+' % dg + '+'.join('%s*Y^%d' % (c, dg-1-i) for i, c in enumerate(co))
            r = g('myimg(%s)' % hpol)
            if r == 0: continue
            vecs.append(r); continue
        a, b = random.randrange(3**8), random.randrange(3**8)
        k = random.choice([0,0,0,3,6]) if kind < 0.6 else 0
        if kind < 0.6:
            yK = '(%d+%d*y)/(1-y)^%d' % (a, b, k)
            ok = int(g('cubeK(nfalgtobasis(K, Mod(%s,y^2+y+1)^7-2^s))' % yK))
            if not ok: continue
            img = 'Mod(%d+%d*zz,Lpol)/lam^%d - th' % (a, b, k)
            if int(g('%s==0' % img)): continue
            vecs.append(g('lift(loc3(%s))' % img))
        elif kind < 0.8:
            # degree-3 points: y in unramified cubic K_3(beta), beta^3-beta-1; divisor image = -charpoly_y(theta)
            cs = [random.randrange(3**8) for _ in range(6)]
            yb = '(%d+%d*Z)+(%d+%d*Z)*Bt+(%d+%d*Z)*Bt^2' % tuple(cs)
            c3 = g('my(Z=subst(lift(emb3),x,variable(M3.pol)), Bt=subst(lift(bb3),x,variable(M3.pol))); nfalgtobasis(M3, Mod(%s,M3.pol)^7-2^s)' % yb)
            if not int(g('cubeM3(%s)' % c3)): continue
            chi = g('polresultant(Bq^3-Bq-1, w-((%d+%d*y)+(%d+%d*y)*Bq+(%d+%d*y)*Bq^2), Bq)' % tuple(cs))
            img = g('-Mod(subst(subst(lift(Mod(%s,y^2+y+1)),y,lift(zz)),w,lift(th)),Lpol)' % chi)
            if int(g('%s==0' % img)): continue
            vecs.append(g('lift(loc3(%s))' % img))
        else:
            d, e = random.randrange(3**8), random.randrange(3**8)
            # y = a+b*zeta + (d+e*zeta) i  in K(i);  test y^7-2^s cube in K_3(i)
            yM = 'subst(lift(emb),x,variable(M.pol))'
            ex = '(%d+%d*Z + (%d+%d*Z)*I)' % (a, b, d, e)
            c = g('my(Z=subst(lift(emb),x,variable(M.pol)), I=subst(lift(ii),x,variable(M.pol))); nfalgtobasis(M, Mod(%s,M.pol)^7-2^s)' % ex)
            if int(g('%s==0' % c)) if False else 0: continue
            ok = int(g('cubeM(%s)' % c))
            if not ok: continue
            img = '(%d+%d*zz-th)^2+(%d+%d*zz)^2' % (a, b, d, e)
            vecs.append(g('lift(loc3(%s))' % img))
    nloc = len(vecs)
    Wloc = g('Mat(%s)' % str([list(map(int, v)) for v in vecs]).replace('], [', ';').replace('[[', '[').replace(']]', ']'))
    print('  rank from purely local points:', g('matrank')(g('Mod(%s,3)' % Wloc)))
    # global points P=(1,1) and D (quartic of the identity (y^2+y+2)^3+y^7-2 = cubic*quartic): D ~ -(cubic divisor)
    vecs.append(g('lift(loc3(1-th))')); vecs.append(g('lift(loc3(subst(Y^3+2*Y^2+2*Y+2,Y,th)))'))
    W = g('Mat(%s)' % str([list(map(int, v)) for v in vecs]).replace('], [', ';').replace('[[', '[').replace(']]', ']'))
    W = g('Mod(%s,3)' % W)
    rW = int(g('matrank')(W))
    # Selmer bound: g in L(S,3) with norm trivial and loc3(g) in span(W)
    g('Wm=%s;' % W)
    g('Gn=matconcat(vector(nK,j,G[,j])); Gl=matconcat(vector(nL,j,G[,nK+nS-nL+j]));')
    # unknown coefficients c (9) and w (#W rows): c*Gn=0, c*Gl - w*W = 0
    dim = g('my(n=#Sbasis, m=matsize(Wm)[1]); A=matconcat([matconcat([Gn, Gl]); matconcat([matrix(m,nK,i,j,Mod(0,3)), -Wm])]); ker=matker(A~); my(cpart=matrix(n,#ker,i,j,ker[i,j])); matrank(cpart)')
    return len(vecs), rW, int(dim)
for s in (1,):
    n, rW, d = run(s)
    print('s=%d: local points %d, local image rank %d (expect 7 = g+1), Selmer bound dim %d' % (s, n, rW, d))
