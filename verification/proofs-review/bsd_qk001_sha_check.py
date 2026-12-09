import cypari2
pari=cypari2.Pari(); pari.allocatemem(2*10**9); pari.set_real_precision(38); g=pari
rows=[([0,0,0,-25,0],-280),([0,0,0,-93,308],-120),([1,0,1,-3264,71590],-3),(None,28)]
import subprocess
ac=open('/tmp/rv/cremona/allcurves').read().split('\n')  # Cremona ecdata allcurves.00000-09999
cur=[l for l in ac if l.startswith('1008 b 1 ')][0].split()[3]
rows[3]=(eval(cur),28)
for a,D in rows:
    g(f'E0=ellinit({a}); E=ellinit([0,0,0,-27*E0.c4,-54*E0.c6]); D={D}; K=nfinit(y^2-({D})); w=Mod(y,K.pol); ED=ellinit(elltwist(E,D))')
    # saturate over Q at odd primes up to 1000 (index of E(Q)+E^D(Q) in E(K) is a 2-power)
    g('G1=ellsaturation(E,ellrank(E)[4],1000); G2=ellsaturation(ED,ellrank(ED)[4],1000)')
    g('EK=ellinit(E,K); T=elltors(EK)')
    # map twist point: elltwist model; find map by checking both conventions
    g('Q0=G2[1]; Q=[Q0[1]/D, Q0[2]/(D*w)]; if(!ellisoncurve(EK,Q), error("map"))')
    g('B=[G1[1],Q]; tl=[[0]]; if(#T[3]>=1,tl=concat(tl,[T[3][1]])); if(#T[3]>=2,tl=concat(tl,[T[3][2],elladd(EK,T[3][1],T[3][2])]))')
    steps=g('my(st=0,ch=1); while(ch, ch=0; forvec(v=[[0,1],[0,1]], if(v!=[0,0] && !ch, my(R=elladd(EK,ellmul(EK,B[1],v[1]),ellmul(EK,B[2],v[2]))); for(i=1,#tl, my(S=elladd(EK,R,tl[i]),H); if(ellisdivisible(EK,S,2,&H), if(v[1],B[1]=H,B[2]=H); st++; ch=1; break))))); st')
    Lp=g('lfun(lfuncreate(E),1,1)*lfun(lfuncreate(ED),1,1)')
    sha=Lp/(g('ellbsd(EK)')*g('matdet(ellheightmatrix(EK,B))'))
    print(a,D,'sat2 steps',steps,'tors',g('T[1]'),'Sha_an(E/K)=',sha)
