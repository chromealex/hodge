# (1-zeta11)-descent for C: Z^11 = X^3 - 2  (equiv. x^3 + y^11 = 2 with X=x, Z=-y)
import sys, random, cypari2
g=cypari2.Pari(); g.allocatemem(6*10**9); random.seed(int(sys.argv[2]) if len(sys.argv)>2 else 1)
NP=int(sys.argv[1]) if len(sys.argv)>1 else 200
import time; t0=time.time()
g('K=bnfinit(polcyclo(11,y),1); rnf=rnfinit(K, x^3-2); Lpol=rnf.polabs;')
print('deg L', g('poldegree(Lpol)'), flush=True)
g('L=bnfinit(Lpol,1);'); print('bnfinit done', time.time()-t0, 'Cl', g('L.cyc'), flush=True)
g('tt=rnfeltreltoabs(rnf, Mod(x,x^3-2)); zz=rnfeltreltoabs(rnf, Mod(y,polcyclo(11,y))); lam=1-zz; th=nfbasistoalg(L,tt);')
g('P11=idealprimedec(L,11); P2=idealprimedec(L,2); P3=idealprimedec(L,3); S=concat([P2,P3,P11]); SU=bnfsunit(L,S);')
print('primes over 11 (e,f)', g('apply(p->[p.e,p.f],P11)'), ' over 2', g('apply(p->[p.e,p.f],P2)'), ' over 3', g('apply(p->[p.e,p.f],P3)'), ' S-Cl', g('SU[5][1]'), flush=True)
g('Sbasis=concat([SU[1], apply(u->nfbasistoalg(L,u),L.fu), [nfbasistoalg(L,L.tu[2])]]);')
print('dim L(S,11)=', g('#Sbasis'), ' tu', g('L.tu[1]'), flush=True)
# local residue/unit conditions at w|2,3 : full L_w^*/11 coordinates
g('bidv=vector(#P11,i,idealstar(L, idealpow(L,P11[i],13), 1));')
g('bid23=vector(#P2+#P3,i, idealstar(L, concat(P2,P3)[i], 1));')
g('''locv(x,Pl,bids)= my(res=[]); for(i=1,#Pl, my(a=nfeltval(L,x,Pl[i]), u=nfeltdiv(L,x,nfeltpow(L,nfbasistoalg(L,idealappr(L,Mat([Pl[i],1]))) ,a)), lg=ideallog(L,u,bids[i]), cy=bids[i].cyc);
   res=concat(res,[a]); for(j=1,#cy, if(cy[j]%11==0, res=concat(res,[lg[j]]) ) )); Mod(res,11);''')
g('unif=vector(#P11,i,nfbasistoalg(L,idealappr(L,Mat([P11[i],1]))));')
g('''loc11(x)= my(res=[]); for(i=1,#P11, my(a=nfeltval(L,x,P11[i]), u=nfeltdiv(L,x,nfeltpow(L,unif[i],a)), lg=ideallog(L,u,bidv[i]), cy=bidv[i].cyc);
   res=concat(res,[a]); for(j=1,#cy, if(cy[j]%11==0, res=concat(res,[lg[j]]) ) )); Mod(res,11);''')
g('loc23(x)=locv(x, concat(P2,P3), bid23);')
print('dims: loc11', g('#loc11(Sbasis[1])'), ' loc23', g('#loc23(Sbasis[1])'), flush=True)
g('SK=concat([idealprimedec(K,2),idealprimedec(K,3),idealprimedec(K,11)]); UK=bnfunits(K,SK);')
g('Kcoord(m)= Mod(bnfisunit(K, m, UK)~,11);')
g('relnorm(x)= rnfeltnorm(rnf, rnfeltabstorel(rnf, x));')
g('Gn=matconcat(vector(#Sbasis,i,Kcoord(relnorm(Sbasis[i]))~)); G23=matconcat(vector(#Sbasis,i,loc23(Sbasis[i])~)); G11=matconcat(vector(#Sbasis,i,loc11(Sbasis[i])~));')
print('ranks: norm', g('matrank(Gn)'), ' loc23', g('matrank(G23)'), ' loc11', g('matrank(G11)'), ' time', time.time()-t0, flush=True)
g('ker0=matker(matconcat([Gn;G23]));')
print('dim ker(norm, loc23) =', g('#ker0'), flush=True)
# local points over K_v, v | 11
g('Pv=idealprimedec(K,11)[1]; bidK=idealstar(K, idealpow(K,Pv,13),1); piK=Mod(1-y,polcyclo(11,y));')
g('''is11(c)= my(a=nfeltval(K,c,Pv)); if(a%11,return(0)); my(lg=ideallog(K, nfeltdiv(K,c,nfeltpow(K,piK,a)), bidK), cy=bidK.cyc); for(j=1,#cy, if(cy[j]%11==0 && lg[j]%11, return(0))); 1;''')
g('M=10; PH=polcyclo(11,y); red(z)= my(p=lift(Mod(z,PH))); Mod(sum(i=0,poldegree(p,y), lift(Mod(polcoeff(p,i,y),11^M))*y^i), PH);')
g('a0=lift(sqrtn(2+O(11^M),3)); a0=Mod(a0,PH);')
g("""cbrt(c)= my(X=Mod(lift(sqrtn(Mod(lift(polcoeff(lift(c),0)) ,11),3)),PH)); for(i=1,40, X=red(X-(X^3-c)/(3*X^2))); X;""")
g("""nearroot(W)= my(X=a0); for(i=1,60, X=red(a0+W^11/(X^2+a0*X+a0^2))); X;""")
g('read("m2.gp")')
vecs=[]; tries=0; kinds=[0,0,0,0]
while len(vecs)<NP and tries<20*NP:
    tries+=1
    co=[random.randrange(-11**2,11**2) for _ in range(10)]
    P='(%s)'%('+'.join('%d*y^%d'%(c,i) for i,c in enumerate(co)))
    r=random.random()
    try:
        if r<0.3:
            Z='Mod(%s,PH)'%P
            c=g('red(2+%s^11)'%Z)
            if int(g('nfeltval(K,lift(%s),Pv)'%c))!=0: continue
            Xs=g('lift(cbrt(%s))'%c); kinds[0]+=1
        elif r<0.4:
            m=random.randrange(0,3)
            W='Mod((1-y)^%d*%s,PH)'%(m,P)
            Xs=g('lift(nearroot(%s))'%W); kinds[1]+=1
        else:
            D=random.choice([2,-1*0+6,7,8,10]); g('DD=%d;'%D)
            co2=[random.randrange(-11**2,11**2) for _ in range(10)]
            P2='(%s)'%('+'.join('%d*y^%d'%(c,i) for i,c in enumerate(co2)))
            k=random.choice([0,0,1])
            Zq='[Mod(%s*(1-y)^%d,PH),Mod(%s,PH)]'%(P,k,P2)
            c=g('my(z=%s, t=mpw(z,11)); [red(2+t[1]), t[2]]'%Zq)
            if str(g('my(c=%s); nfeltval(K,lift(c[1]^2-DD*c[2]^2),Pv)'%c))!='0': continue
            # cube test in F121: c^40==1
            if not int(g('my(t=mpw(%s,40)); nfeltval(K,lift(t[1]-1),Pv)>0 && nfeltval(K,lift(t[2]),Pv)>0'%c)): kinds[3]+=1; continue
            X=g('my(c=%s, X=mpw(c,27)); for(i=1,60, my(X3=mm(mm(X,X),X), d=mi(mm([3,0],mm(X,X))), e=mm([X3[1]-c[1],X3[2]-c[2]],d)); X=[red(X[1]-e[1]),red(X[2]-e[2])]); X'%c)
            ok=g('my(X=%s, X3=mm(mm(X,X),X), c=%s); [nfeltval(K,lift(X3[1]-c[1]),Pv), nfeltval(K,lift(X3[2]-c[2]),Pv)]'%(X,c))
            if min(int(str(o)) if str(o)!='+oo' else 999 for o in ok)<60: kinds[2]+=1; continue
            im=g('my(X=%s, u=subst(lift(X[1]),y,zz), v=subst(lift(X[2]),y,zz)); (th-u)^2-DD*v^2'%X)
            vecs.append([int(c) for c in g('lift(loc11(%s))'%im)]); continue
    except cypari2.PariError as e:
        print('err',e); continue
    if not int(g('is11(nfalgtobasis(K, Mod(%s,PH)^3-2))'%Xs)): continue
    im=g('subst(%s,y,zz)-th'%Xs)
    vecs.append([int(c) for c in g('lift(loc11(%s))'%im)])
print('kinds', kinds)
print('local points', len(vecs), 'tries', tries, flush=True)
g('Wm=Mod(Mat(%s),11);'%str(vecs).replace('], [',';').replace('[[','[').replace(']]',']'))
print('local image rank at 11:', g('matrank(Wm)'), ' (expected 11)', flush=True)
dim=g('my(m=matsize(Wm)[1], n=#Sbasis, A=matconcat([matconcat([Gn, matrix(#Gn[,1],m)]); matconcat([G23, matrix(#G23[,1],m)]); matconcat([G11, -Wm~])]), kk=matker(A)); matrank(matrix(n,#kk,i,j,kk[i,j]))')
print('dim Sel^(1-zeta11) <=', dim, '  (rank J(Q) <= dim - dim J[phi](Q(zeta11)))', ' time', time.time()-t0, flush=True)
