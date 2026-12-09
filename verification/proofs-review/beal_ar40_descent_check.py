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
R = g('rnfinit(%s, x^5-2)' % 'nfinit(y^2+y+1)')
Labs = g('rnf_abs=rnfinit(nfinit(y^2+y+1), x^5-2); polredbest(rnf_abs.polabs)')
g('K=nfinit(y^2+y+1); rnf=rnfinit(K, x^5-2); Lpol=rnf.polabs;')
g('L=bnfinit(Lpol,1);')
print('L disc', g('L.disc'), 'sign', g('L.sign'), 'Cl', g('L.cyc'))
print('bnfcertify:', g('bnfcertify(L)'))
# t and zeta as elements of L (absolute representation)
g('tt=rnfeltreltoabs(rnf, Mod(x,x^5-2)); zz=rnfeltreltoabs(rnf, Mod(y,y^2+y+1));')
g('lam=1-zz;')
g('P2=idealprimedec(L,2); P3=idealprimedec(L,3); P5=idealprimedec(L,5);')
print('primes over 2,3,5: f-values', g('[apply(p->[p.e,p.f],P2), apply(p->[p.e,p.f],P3), apply(p->[p.e,p.f],P5)]'))
g('S=concat([P2,P3,P5]);')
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
g('''Kcoord(n)= my(n2=nfeltval(K,n,idealprimedec(K,2)[1]), nl=nfeltval(K,n,idealprimedec(K,3)[1]), n5=nfeltval(K,n,idealprimedec(K,5)[1]),
   u=nfeltdiv(K,n, nfeltmul(K, 2^n2*5^n5, nfeltpow(K,1-y,nl))), uu=lift(nfbasistoalg(K,u)));
   my(k=-1); for(j=0,5, if(nfbasistoalg(K,nfeltpow(K,y,j))==nfbasistoalg(K,u) || nfbasistoalg(K,nfeltpow(K,y,j))==-nfbasistoalg(K,u), k=j%3)); if(k<0,error("unit not root of 1"));
   Mod([n2,nl,n5,k],3);''')
g('relnorm(x)= rnfeltnorm(rnf, rnfeltabstorel(rnf, x));')
g('''vS(x)= concat([Mod([nfeltval(L,x,P2[1]), nfeltval(L,x,P5[1])],3), loc3(x)]);''')
# global matrix: rows = basis elements; columns = [Kcoord of norm (4) | v2,v5 (2) | loc3 (14)]
g('G=matrix(#Sbasis, 20, i,j, 0); for(i=1,#Sbasis, my(r=concat(Kcoord(relnorm(Sbasis[i])), vS(Sbasis[i]))); for(j=1,20, G[i,j]=r[j]));')
print('rank of full coordinate matrix of L(S,3) basis (should be 9 = injective):', g('matrank(G)'))
print('rank of norm map:', g('matrank(matconcat(vector(4,j,G[,j])))'))
def run(s):
    g('th=nfbasistoalg(L,nfeltpow(L,tt,%d)); s=%d;' % (s, s))
    # local points over K_3: y in K approximated 3-adically, test y^5-2^s cube in K_3
    g('bidK=idealstar(K, idealpow(K,idealprimedec(K,3)[1],4), 1); PK=idealprimedec(K,3)[1];')
    g('''cubeK(c)= my(a=nfeltval(K,c,PK)); if(a%3,return(0)); my(u=nfeltdiv(K,c,nfeltpow(K,1-y,a)), lg=ideallog(K,u,bidK), cy=bidK.cyc);
        for(j=1,#cy, if(cy[j]%3==0 && lg[j]%3, return(0))); 1;''')
    # quadratic unramified ext K(i)
    g('M=nfinit(polcompositum(x^2+x+1,x^2+1)[1]); PM=idealprimedec(M,3); bidM=idealstar(M, idealpow(M,PM[1],4),1);')
    g('emb=nfisincl(x^2+x+1, M.pol)[1]; ii=nfisincl(x^2+1,M.pol)[1];')
    g('''cubeM(c)= my(a=nfeltval(M,c,PM[1])); if(a%3,return(0)); my(lm=subst(lift(emb),x,variable(M.pol)) ); my(u=nfeltdiv(M,c,nfeltpow(M,1-lm,a)), lg=ideallog(M,u,bidM), cy=bidM.cyc);
        for(j=1,#cy, if(cy[j]%3==0 && lg[j]%3, return(0))); 1;''')
    vecs = []
    tries = 0
    while len(vecs) < NP and tries < 50*NP:
        tries += 1
        kind = random.random()
        a, b = random.randrange(3**8), random.randrange(3**8)
        k = random.choice([0,0,0,3,6]) if kind < 0.6 else 0
        if kind < 0.6:
            yK = '(%d+%d*y)/(1-y)^%d' % (a, b, k)
            ok = int(g('cubeK(nfalgtobasis(K, Mod(%s,y^2+y+1)^5-2^s))' % yK))
            if not ok: continue
            img = 'Mod(%d+%d*zz,Lpol)/lam^%d - th' % (a, b, k)
            if int(g('%s==0' % img)): continue
            vecs.append(g('lift(loc3(%s))' % img))
        else:
            d, e = random.randrange(3**8), random.randrange(3**8)
            # y = a+b*zeta + (d+e*zeta) i  in K(i);  test y^5-2^s cube in K_3(i)
            yM = 'subst(lift(emb),x,variable(M.pol))'
            ex = '(%d+%d*Z + (%d+%d*Z)*I)' % (a, b, d, e)
            c = g('my(Z=subst(lift(emb),x,variable(M.pol)), I=subst(lift(ii),x,variable(M.pol))); nfalgtobasis(M, Mod(%s,M.pol)^5-2^s)' % ex)
            if int(g('%s==0' % c)) if False else 0: continue
            ok = int(g('cubeM(%s)' % c))
            if not ok: continue
            img = '(%d+%d*zz-th)^2+(%d+%d*zz)^2' % (a, b, d, e)
            vecs.append(g('lift(loc3(%s))' % img))
    W = g('Mat(%s)' % str([list(map(int, v)) for v in vecs]).replace('], [', ';').replace('[[', '[').replace(']]', ']'))
    W = g('Mod(%s,3)' % W)
    rW = int(g('matrank')(W))
    # Selmer bound: g in L(S,3) with norm trivial and loc3(g) in span(W)
    g('Wm=%s;' % W)
    g('Gn=matconcat(vector(4,j,G[,j])); Gl=matconcat(vector(14,j,G[,6+j]));')
    # unknown coefficients c (9) and w (#W rows): c*Gn=0, c*Gl - w*W = 0
    dim = g('my(n=#Sbasis, m=matsize(Wm)[1]); A=matconcat([matconcat([Gn, Gl]); matconcat([matrix(m,4,i,j,Mod(0,3)), -Wm])]); ker=matker(A~); my(cpart=matrix(n,#ker,i,j,ker[i,j])); matrank(cpart)')
    return len(vecs), rW, int(dim)
for s in (1, 4, 8, 13):
    n, rW, d = run(s)
    print('s=%d: local points %d, local image rank %d (expect 5), Selmer bound dim %d' % (s, n, rW, d))
