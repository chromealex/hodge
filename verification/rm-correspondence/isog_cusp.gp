GUARD = 1e230; LO = 1e60;
\\ Extended fibred-isogeny search on the Schoen/Hadamard model Y_x (see ../guillera-geometry/isog_pair.gp).
\\ Side 1: enumerate all cyclic a-isogenies of E1(t) (a <= AMAX), solve for t'; side 2: test E2(x/t) vs E2(x'/t')
\\ for an isogeny of ANY degree by an integer relation  c*tau*tau' + d*tau' - a*tau - b = 0 (lindep).
\\ Cross type: E1(t) ~_a E2(x'/t'), then E2(x/t) vs E1(t').  Symmetric roles (side 2 enumerated) in scanB.
zz(u) = u/(u-1);
J1(u) = my(z=zz(u)); 432/(z*(1-z));
J2(u) = my(z=zz(u)); 27*(1+8*z)^3/(z*(1-z)^3);
tauj(j) = iferr(my(E=ellinit(ellfromj(j)), w=E.omega, t=w[1]/w[2]); if(imag(t)<0, t=-t); t, e, 0);
cyc(j, N) = {my(t=tauj(j), S=List()); if(t==0, return([])); fordiv(N, A, my(D=N/A); for(B=0, D-1, if(gcd([A,B,D])==1, listput(S, ellj((A*t+B)/D))))); Vec(S)};
u_of_z(w) = if(abs(w-1)<1e-40, 10^80, w/(w-1));
roots1(j) = if(abs(j)>GUARD, [], apply(u_of_z, polroots('z^2 - 'z + 432/j)));
roots2(j) = if(abs(j)>GUARD, [], apply(u_of_z, polroots(27*(1+8*'z)^3 - j*'z*(1-'z)^3)));
\\ isogeny degree between curves with j-invariants j,jp (0 if none found with coefficients < CMAX)
CMAX = 10^7;
isodeg(j, jp) = {my(t=tauj(j), s=tauj(jp), v, r);
  if(abs(j)>GUARD || abs(jp)>GUARD || t==0 || s==0, return(0));
  v = lindep([t*s, s, -t, -1]);
  if(vecmax(abs(v)) > CMAX, return(0));
  r = abs(v[1]*t*s + v[2]*s - v[3]*t - v[4]);
  if(r > 1e-50, return(0));
  my(M=[v[3],v[4];v[1],v[2]]); abs(matdet(M))};
\\ returns list of [type, a, b] ; a = enumerated degree, b = found degree
scan(x, xp, t, AMAX) = {my(H=List(), j1=J1(t), j2=J2(x/t));
  for(a=1, AMAX, foreach(cyc(j1, a), jp,
     foreach(roots1(jp), tp, my(b=isodeg(j2, J2(xp/tp))); if(b, listput(H, ["direct", a, b])));
     foreach(roots2(jp), up, my(tp=xp/up, b=isodeg(j2, J1(tp))); if(b, listput(H, ["cross", a, b])))));
  Vec(H)};
\\ roles swapped: enumerate b-isogenies of E2(x/t); the E1-side degree is found by lindep (any size)
scanB(x, xp, t, BMAX) = {my(H=List(), j1=J1(t), j2=J2(x/t));
  for(b=1, BMAX, foreach(cyc(j2, b), jp,
     foreach(roots2(jp), up, my(tp=xp/up, a=isodeg(j1, J1(tp))); if(a, listput(H, ["direct", a, b])));
     foreach(roots1(jp), tp, my(a=isodeg(j1, J2(xp/tp))); if(a, listput(H, ["cross", a, b])))));
  Vec(H)};
\\ cusp supplement: keep only isogenous curves with LO < |j| < GUARD (those skipped by the 1e60 guard)
cyc(j, N) = {my(t=tauj(j), S=List(), jj); if(t==0, return([])); fordiv(N, A, my(D=N/A); for(B=0, D-1, if(gcd([A,B,D])==1, jj=ellj((A*t+B)/D); if(abs(jj)>LO, listput(S, jj))))); Vec(S)};
