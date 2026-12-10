\\ Correspondences Y_x -> Y_{x'} on the Hadamard model U_x = H^1(P^1_t, L_{1/6}(t) (x) L_{1/3}(x/t)) (AvSZ, spin lift of V):
\\   C in P^1_t x P^1_t':  E1(t) ~_a E1(t') and E2(x/t) ~_b E2(x'/t')   (direct)
\\   or                    E1(t) ~_a E2(x'/t') and E2(x/t) ~_b E1(t')   (cross)
\\ x' = 1/x0 = Galois conjugate of x0 (s -> -s). Combined with the uniform identification Lambda^2_0 U_x = Lambda^2_0 U_{1/x}
\\ (both = V_w), such a C would give an endomorphism of V_w at the Guillera point.
NMAX = 60;
zz(u) = u/(u-1);
J1(u) = my(z=zz(u)); 432/(z*(1-z));
J2(u) = my(z=zz(u)); 27*(1+8*z)^3/(z*(1-z)^3);
tauj(j) = my(E=ellinit(ellfromj(j)), w=E.omega, t=w[1]/w[2]); if(imag(t)<0, t=-t); t;
isoset(j, N) = {my(t=tauj(j), S=List()); fordiv(N, A, my(D=N/A); for(B=0, D-1, if(gcd([A,B,D])==1, listput(S, ellj((A*t+B)/D))))); Vec(S)};
near(v, S) = my(m=oo); for(i=1,#S, m=min(m, abs(v-S[i])/max(1,abs(v)))); m;
u_of_z(w) = if(abs(w-1)<1e-40, 10^80, w/(w-1));
roots1(j) = if(abs(j)>1e60, [], apply(u_of_z, polroots('z^2 - 'z + 432/j)));
roots2(j) = if(abs(j)>1e60, [], apply(u_of_z, polroots(27*(1+8*'z)^3 - j*'z*(1-'z)^3)));
scan2(x, xp, t) = {my(hits=List(), j1=J1(t), j2=J2(x/t), S1=vector(NMAX,N,isoset(j1,N)), S2=vector(NMAX,N,isoset(j2,N)));
  for(a=1, NMAX, foreach(S1[a], jp,
     foreach(roots1(jp), tp, my(v=J2(xp/tp)); for(b=1, NMAX, if(near(v, S2[b]) < 1e-35, listput(hits, ["direct",a,b])))) ;
     foreach(roots2(jp), up, my(tp=xp/up, v=J1(tp)); for(b=1, NMAX, if(near(v, S2[b]) < 1e-35, listput(hits, ["cross",a,b]))))));
  Vec(hits)};
