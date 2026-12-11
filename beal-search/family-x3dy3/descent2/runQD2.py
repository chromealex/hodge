# AR125-type class-independent completeness for D=2, j=8: rank of full bad-place (+real) squareclass localization
# on the verified S-units of L. If Q = #gens = r_S+1 (Dirichlet), D(Sel) is computed without Cl(L).
import cypari2
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
pari('DD=2; EPS=y-1; KEXP=2; R3=2;')
pari('read("paramD2.gp")')
print("#gens",pari('#gens'), " expected r_S+1 =", pari('1+(L.r1+L.r2-1)+#concat(apply(P->P[2],PL))'))
print("S-unit check:", pari('my(ok=1,Sp=Set(apply(pr->pr.p,concat(apply(P->P[2],PL))))); for(i=1,#gens, my(f=idealfactor(L,gens[i])); for(k=1,#f[,1], if(!setsearch(Sp,f[k,1].p), ok=0))); ok'))
print("Q:", pari('my(rows=apply(g->my(v=[]);for(i=1,#PL,v=concat(v,locvec(g,PL[i]))); v=concat(v,[if(sign(nfeltembed(L,g,1))<0,1,0)]); v, gens)); matrank(Mod(Mat(apply(r->r~,rows)),2))'), "of", pari('#gens'))
