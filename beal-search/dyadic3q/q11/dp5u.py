# (1-zeta5)-descent for C: Z^5 = X^3 - 2  (equiv. x^3 + y^5 = 2 with X=x, Z=-y)
import sys, random, cypari2
g=cypari2.Pari(); g.allocatemem(6*10**9); random.seed(int(sys.argv[2]) if len(sys.argv)>2 else 1)
NP=int(sys.argv[1]) if len(sys.argv)>1 else 200
import time; t0=time.time()
g('K=bnfinit(polcyclo(5,y),1); rnf=rnfinit(K, x^3-2); Lpol=rnf.polabs;')
print('deg L', g('poldegree(Lpol)'), flush=True)
g('L=bnfinit(Lpol,1);'); print('bnfinit done', time.time()-t0, 'Cl', g('L.cyc'), flush=True)
g('tt=rnfeltreltoabs(rnf, Mod(x,x^3-2)); zz=rnfeltreltoabs(rnf, Mod(y,polcyclo(5,y))); lam=1-zz; th=nfbasistoalg(L,tt);')
g('P5=idealprimedec(L,5); P2=idealprimedec(L,2); P3=idealprimedec(L,3); S=concat([P2,P3,P5]); SU=bnfsunit(L,S);')
print('primes over 5 (e,f)', g('apply(p->[p.e,p.f],P5)'), ' over 2', g('apply(p->[p.e,p.f],P2)'), ' over 3', g('apply(p->[p.e,p.f],P3)'), ' S-Cl', g('SU[5][1]'), flush=True)
g('Sbasis=concat([SU[1], apply(u->nfbasistoalg(L,u),L.fu), [nfbasistoalg(L,L.tu[2])]]);')
print('dim L(S,5)=', g('#Sbasis'), ' tu', g('L.tu[1]'), flush=True)
# local residue/unit conditions at w|2,3 : full L_w^*/5 coordinates
g('bidv=vector(#P5,i,idealstar(L, idealpow(L,P5[i],13), 1));')
g('bid23=vector(#P2+#P3,i, idealstar(L, concat(P2,P3)[i], 1));')
g('''locv(x,Pl,bids)= my(res=[]); for(i=1,#Pl, my(a=nfeltval(L,x,Pl[i]), u=nfeltdiv(L,x,nfeltpow(L,nfbasistoalg(L,idealappr(L,Mat([Pl[i],1]))) ,a)), lg=ideallog(L,u,bids[i]), cy=bids[i].cyc);
   res=concat(res,[a]); for(j=1,#cy, if(cy[j]%5==0, res=concat(res,[lg[j]]) ) )); Mod(res,5);''')
g('unif=vector(#P5,i,nfbasistoalg(L,idealappr(L,Mat([P5[i],1]))));')
g('''loc5(x)= my(res=[]); for(i=1,#P5, my(a=nfeltval(L,x,P5[i]), u=nfeltdiv(L,x,nfeltpow(L,unif[i],a)), lg=ideallog(L,u,bidv[i]), cy=bidv[i].cyc);
   res=concat(res,[a]); for(j=1,#cy, if(cy[j]%5==0, res=concat(res,[lg[j]]) ) )); Mod(res,5);''')
g('loc23(x)=locv(x, concat(P2,P3), bid23);')
print('dims: loc5', g('#loc5(Sbasis[1])'), ' loc23', g('#loc23(Sbasis[1])'), flush=True)
g('SK=concat([idealprimedec(K,2),idealprimedec(K,3),idealprimedec(K,5)]); UK=bnfunits(K,SK);')
g('Kcoord(m)= Mod(bnfisunit(K, m, UK)~,5);')
g('relnorm(x)= rnfeltnorm(rnf, rnfeltabstorel(rnf, x));')
g('Gn=matconcat(vector(#Sbasis,i,Kcoord(relnorm(Sbasis[i]))~)); G23=matconcat(vector(#Sbasis,i,loc23(Sbasis[i])~)); G5=matconcat(vector(#Sbasis,i,loc5(Sbasis[i])~));')
print('ranks: norm', g('matrank(Gn)'), ' loc23', g('matrank(G23)'), ' loc5', g('matrank(G5)'), ' time', time.time()-t0, flush=True)
g('ker0=matker(matconcat([Gn;G23]));')
print('dim ker(norm, loc23) =', g('#ker0'), flush=True)
# local points over K_v, v | 5
g('Pv=idealprimedec(K,5)[1]; bidK=idealstar(K, idealpow(K,Pv,7),1); piK=Mod(1-y,polcyclo(5,y));')
g('''is5(c)= my(a=nfeltval(K,c,Pv)); if(a%5,return(0)); my(lg=ideallog(K, nfeltdiv(K,c,nfeltpow(K,piK,a)), bidK), cy=bidK.cyc); for(j=1,#cy, if(cy[j]%5==0 && lg[j]%5, return(0))); 1;''')
g('M=10; PH=polcyclo(5,y); red(z)= my(p=lift(Mod(z,PH))); Mod(sum(i=0,poldegree(p,y), lift(Mod(polcoeff(p,i,y),5^M))*y^i), PH);')
g('a0=lift(sqrtn(2+O(5^M),3)); a0=Mod(a0,PH);')
g("""cbrt(c)= my(X=Mod(lift(sqrtn(Mod(lift(polcoeff(lift(c),0)) ,5),3)),PH)); for(i=1,40, X=red(X-(X^3-c)/(3*X^2))); X;""")
g("""nearroot(W)= my(X=a0); for(i=1,60, X=red(a0+W^5/(X^2+a0*X+a0^2))); X;""")
g('read("m2.gp")')
# points over totally ramified extensions M=K_v[w]/(w^r-(1-y)u), Kummer image = det(theta - mult_X)
g('read("m3_5.gp")')
g('IMS=[];'); vecs=[]; lab=[]; tries=0
for rdeg in [1,2,5,10]:
  got=0
  for t_ in range(25*(1 if rdeg==1 else 2)):
    tries+=1
    u=random.randrange(1,5)
    E='Mod((1-y)*(%d+%d*(1-y)),PH)'%(u,random.randrange(0,5))
    Z='['+','.join('Mod(%d+%d*y+%d*y^2,PH)'%(random.randrange(-60,60),random.randrange(-60,60),random.randrange(-60,60)) for i in range(rdeg))+']'
    try:
        c=g('my(z=%s); my(t=Mpow(z,5,%d,%s)); t[1]+=2; t'%(Z,rdeg,E))
        res=g('Mcbrt(%s,%d,%s)'%(c,rdeg,E))
        if str(res)=='0': continue
        if int(str(res[1]))<40: print('prec',res[1]); continue
        im=g('Mimg(%s,%d,%s)'%(res[0],rdeg,E))
        g('IMS=concat(IMS,[lift(%s)]);'%im); vecs.append([int(cc) for cc in g('lift(loc5(%s))'%im)]); lab.append(rdeg); got+=1
    except cypari2.PariError as e:
        print('err',str(e)[:200]); continue
  sub=[v for v,l in zip(vecs,lab) if l<=rdeg]
  print('deg<=',rdeg,'points',len(sub),'cumulative rank', g('matrank(Mod(Mat(%s),5))'%str(sub).replace('], [',';').replace('[[','[').replace(']]',']')), flush=True)
g('DD=-3; bet=[red(-a0/2), red(a0/2)]; betb=[bet[1],-bet[2]];')
g("nearbeta(W)= my(X=bet, A0=[a0,Mod(0,PH)], q); for(i=1,80, q=mm([X[1]-A0[1],X[2]], [X[1]-betb[1],X[2]-betb[2]]); X=mm(mpw(W,5),mi(q)); X=[red(bet[1]+X[1]), red(bet[2]+X[2])]); X;")
nb=0
for t_ in range(150):
    W='[Mod((1-y)^%d*(%d+%d*y+%d*y^2),PH), Mod((1-y)^%d*(%d+%d*y),PH)]'%(random.randrange(0,3),random.randrange(-60,60),random.randrange(-60,60),random.randrange(-60,60),random.randrange(0,3),random.randrange(-60,60),random.randrange(-60,60))
    try:
        X=g('nearbeta(%s)'%W)
        chk=g('my(X=%s, X3=mm(mm(X,X),X)); [nfeltval(K,lift(X3[1]-2),Pv), nfeltval(K,lift(X3[2]),Pv)]'%X)
        cv=[str(c) for c in chk]
        if min(999 if c=='+oo' else int(c) for c in cv)<0: pass
        chk2=g('my(X=%s, W=%s, X3=mm(mm(X,X),X), Wp=mpw(W,5)); [nfeltval(K,lift(X3[1]-2-Wp[1]),Pv), nfeltval(K,lift(X3[2]-Wp[2]),Pv)]'%(X,W))
        if min(999 if str(c)=='+oo' else int(str(c)) for c in chk2)<40: continue
        im=g('my(X=%s, u=subst(lift(X[1]),y,zz), v=subst(lift(X[2]),y,zz)); (th-u)^2+3*v^2'%X)
        g('IMS=concat(IMS,[lift(%s)]);'%im); vecs.append([int(cc) for cc in g('lift(loc5(%s))'%im)]); lab.append(99); nb+=1
    except cypari2.PariError as e:
        print('errb',str(e)[:150]); continue
print('near-beta points',nb,' rank all', g('matrank(Mod(Mat(%s),5))'%str(vecs).replace('], [',';').replace('[[','[').replace(']]',']')), flush=True)
g('Mmat(X,r,E)= my(Mt=matrix(r,r), e, col); for(j=1,r, e=vector(r,i,if(i==j,Mod(1,PH),Mod(0,PH))); col=Mmul(X,e,r,E); for(i=1,r, Mt[i,j]=Mod(subst(lift(col[i]),y,zz),Lpol))); Mt;')
ni=0
for rdeg in [1,2,3,4,5]:
  for t_ in range(40):
    u=random.randrange(1,5); E='Mod((1-y)*(%d+%d*(1-y)),PH)'%(u,random.randrange(0,5))
    k=random.choice([0,1,1,2,3])
    co=['Mod(%d+%d*y,PH)'%(random.randrange(-60,60),random.randrange(-60,60)) for i in range(rdeg)]
    if rdeg==1: k=0
    # S = w^k * unit-ish ; build as vector
    try:
        S=g('my(U=[%s], W=vector(%d,i,if(i==2,Mod(1,PH),Mod(0,PH)))); if(%d==1, W=[Mod(1-y,PH)]); Mmul(Mpow(W,%d,%d,%s),U,%d,%s)'%(','.join(co),rdeg,rdeg,k,rdeg,E,rdeg,E))
        c=g('my(t=Mpow(%s,3*5,%d,%s)); t=2*t; t[1]+=1; t'%(S,rdeg,E))
        res=g('Mcbrt(%s,%d,%s)'%(c,rdeg,E))
        if str(res)=='0': continue
        if int(str(res[1]))<40: continue
        im=g('my(S5=Mpow(%s,5,%d,%s)); matdet(Mmat(%s,%d,%s)-th*Mmat(S5,%d,%s))'%(S,rdeg,E,res[0],rdeg,E,rdeg,E))
        g('IMS=concat(IMS,[lift(%s)]);'%im); vecs.append([int(cc) for cc in g('lift(loc5(%s))'%im)]); lab.append(50+rdeg); ni+=1
    except cypari2.PariError as e:
        print('erri',str(e)[:150]); continue
  print('near-inf deg',rdeg,'pts',ni,' rank all', g('matrank(Mod(Mat(%s),5))'%str(vecs).replace('], [',';').replace('[[','[').replace(']]',']')), flush=True)
g('read("m4.gp");')
nu=0
for (r,Ev) in [(3,'[Mod(-1,PH),Mod(-1,PH),Mod(0,PH)]'),(5,'[Mod(1,PH),Mod(1,PH),Mod(0,PH),Mod(0,PH),Mod(0,PH)]')]:
  q=5**r
  for t_ in range(30):
    Z='['+','.join('Mod(%d+%d*y,PH)'%(random.randrange(-60,60),random.randrange(-60,60)) for i in range(r))+']'
    k=random.choice([0,0,1])
    try:
        c=g('my(z=%s); z=z*(1-y)^%d; my(t=Gpow(z,5,%d,%s)); t[1]+=2; t'%(Z,k,r,Ev))
        res=g('Gcbrt(%s,%d,%s,%d)'%(c,r,Ev,q))
        if int(str(res[1]))<30: print('prec',res[1]); continue
        im=g('my(X=%s); matdet(th*matid(%d)-Gmat(X,%d,%s))'%(res[0],r,r,Ev))
        g('IMS=concat(IMS,[lift(%s)]);'%im); vecs.append([int(cc) for cc in g('lift(loc5(%s))'%im)]); lab.append(70+r); nu+=1
    except cypari2.PariError as e:
        print('erru',str(e)[:150]); continue
  print('unram deg',r,'pts',nu,' rank all', g('matrank(Mod(Mat(%s),5))'%str(vecs).replace('], [',';').replace('[[','[').replace(']]',']')), flush=True)
kinds=[]
print('kinds', kinds)
print('local points', len(vecs), 'tries', tries, flush=True)
g('Wm=Mod(Mat(%s),5);'%str(vecs).replace('], [',';').replace('[[','[').replace(']]',']'))
print('local image rank at 5:', g('matrank(Wm)'), ' (expected 5)', flush=True)
dim=g('my(m=matsize(Wm)[1], n=#Sbasis, A=matconcat([matconcat([Gn, matrix(#Gn[,1],m)]); matconcat([G23, matrix(#G23[,1],m)]); matconcat([G5, -Wm~])]), kk=matker(A)); matrank(matrix(n,#kk,i,j,kk[i,j]))')
print('dim Sel^(1-zeta5) <=', dim, '  (rank J(Q) <= dim - dim J[phi](Q(zeta5)))', ' time', time.time()-t0, flush=True)
g('el=lift(1-th);')
print('N(1-th)', g('relnorm(el)'), ' Kcoord', g('Kcoord(relnorm(el))'))
print('loc23(1-th)', g('loc23(el)'))
v=g('loc5(el)'); print('loc5(1-th)', v)
print('in local image?', g('my(v=%s); matrank(Wm)==matrank(matconcat([Wm; Mod(v,5)]))'%v))
print('local image of P directly from vecs? sample rank with P', g('matrank(matconcat([Wm;loc5(el)]))'))
for h,r in (('y^3-y^2-1','-y^2+y-1'),('y^3-3*y^2+3*y-3','-y^2+y-1')):
    g('dD=polresultant(subst(%s,y,T), subst(%s,y,T)-Xv, T);'%(h,r))
    el=g('elD=lift(subst(dD,Xv,th));')
    print('divisor',h,' N', g('relnorm(elD)'), ' Kcoord', g('Kcoord(relnorm(elD))'))
    print('  loc23', g('loc23(elD)'))
    print('  in local image?', g('my(v=loc5(elD)); [matrank(Wm), matrank(matconcat([Wm; v]))]'))
    print('  in Sbasis span? valuations outside S:', g('my(f=idealfactor(L,elD)); [f[i,1].p | i<-[1..#f[,1]], f[i,2]%5 && !setsearch([2,3,5],f[i,1].p)]'))
g('elP=lift(1-th); dD=polresultant(subst(y^3-y^2-1,y,T), subst(-y^2+y-1,y,T)-Xv, T); elD=lift(subst(dD,Xv,th));')
print('rank loc(P),loc(D):', g('matrank(matconcat([loc5(elP); loc5(elD)]))'))
print('shapes', g('[matsize(G5), matsize(Wm), matsize(Gn), matsize(G23)]'))
# express P, D in Sbasis via bnfsunit-style: use bnfisunit with S-unit structure
g('UL=bnfunits(L,S);')
for nm in ('elP','elD'):
    print(nm,'coords', g('my(e=bnfisunit(L,%s,UL)); e'%nm))
print('#Sbasis', g('#Sbasis'), ' UL count', g('#UL[1]'))
print('ker0 dim', g('#ker0'))
print('loc5 images of ker0 rank', g('my(I=G5*Mod(matrix(#Sbasis,#ker0,i,j,ker0[i,j]),5)); matrank(I)'))
print('intersection with Wm: dims', g('my(I=G5*Mod(matrix(#Sbasis,#ker0,i,j,ker0[i,j]),5), W=Wm~); [matrank(I), matrank(W), matrank(matconcat([I,W]))]'))
print('loc5 images of global units only rank', g('matrank(G5)'))

g('read("hilb.gp"); pp=5; Pw=P5; ZL=zz; Nw=7;')
print('#IMS', g('#IMS'), ' #vecs', len(vecs))
# pick independent subset
g('Wall=Mod(Mat(%s),5); idx=[]; cur=matrix(0,#Wall[1,]); for(i=1,#IMS, my(t=matconcat([cur;Wall[i,]])); if(matrank(t)>matrank(cur), cur=t; idx=concat(idx,i)));'%str(vecs).replace('], [',';').replace('[[','[').replace(']]',']'))
print('independent pts idx', g('idx'))
print('Gram of W3 (sum over w|p):', g('matrix(#idx,#idx,i,j, sum(k=1,#Pw, hilb(IMS[idx[i]],IMS[idx[j]],k,Nw)))'))
print('pair P with W3:', g('vector(#idx,i, sum(k=1,#Pw, hilb(lift(1-th),IMS[idx[i]],k,Nw)))'))
g('K0=matrix(#Sbasis,#ker0,i,j,ker0[i,j]); gel=vector(#ker0,j, my(e=lift(K0[,j])); prod(i=1,#Sbasis, Sbasis[i]^e[i]));')
g('Pm=matrix(#ker0,#idx,j,i, sum(k=1,#Pw, hilb(lift(gel[j]),IMS[idx[i]],k,Nw)));')
print('pairing matrix ker0 x W3:', g('Pm'))
print('dim {g in ker0 : <g,W3>=0} =', g('#ker0 - matrank(Pm)'), ' (upper bound for Sel)')
