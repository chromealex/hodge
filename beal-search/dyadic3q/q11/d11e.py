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
# points over totally ramified extensions M=K_v[w]/(w^r-(1-y)u), Kummer image = det(theta - mult_X)
g('read("m3.gp")')
vecs=[]; lab=[]; tries=0
for rdeg in [1,2,3,4,5,6,7,8,9]:
  got=0
  for t_ in range(25*(1 if rdeg==1 else 2)):
    tries+=1
    u=random.randrange(1,11)
    E='Mod((1-y)*%d,PH)'%u
    Z='['+','.join('Mod(%d+%d*y+%d*y^2,PH)'%(random.randrange(-60,60),random.randrange(-60,60),random.randrange(-60,60)) for i in range(rdeg))+']'
    try:
        c=g('my(z=%s); my(t=Mpow(z,11,%d,%s)); t[1]+=2; t'%(Z,rdeg,E))
        res=g('Mcbrt(%s,%d,%s)'%(c,rdeg,E))
        if str(res)=='0': continue
        if int(str(res[1]))<40: print('prec',res[1]); continue
        im=g('Mimg(%s,%d,%s)'%(res[0],rdeg,E))
        vecs.append([int(cc) for cc in g('lift(loc11(%s))'%im)]); lab.append(rdeg); got+=1
    except cypari2.PariError as e:
        print('err',str(e)[:200]); continue
  sub=[v for v,l in zip(vecs,lab) if l<=rdeg]
  print('deg<=',rdeg,'points',len(sub),'cumulative rank', g('matrank(Mod(Mat(%s),11))'%str(sub).replace('], [',';').replace('[[','[').replace(']]',']')), flush=True)
kinds=[]
print('kinds', kinds)
print('local points', len(vecs), 'tries', tries, flush=True)
g('Wm=Mod(Mat(%s),11);'%str(vecs).replace('], [',';').replace('[[','[').replace(']]',']'))
print('local image rank at 11:', g('matrank(Wm)'), ' (expected 11)', flush=True)
dim=g('my(m=matsize(Wm)[1], n=#Sbasis, A=matconcat([matconcat([Gn, matrix(#Gn[,1],m)]); matconcat([G23, matrix(#G23[,1],m)]); matconcat([G11, -Wm~])]), kk=matker(A)); matrank(matrix(n,#kk,i,j,kk[i,j]))')
print('dim Sel^(1-zeta11) <=', dim, '  (rank J(Q) <= dim - dim J[phi](Q(zeta11)))', ' time', time.time()-t0, flush=True)
