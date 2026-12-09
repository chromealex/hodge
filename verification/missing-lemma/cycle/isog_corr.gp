\\ Поиск соответствий на Y_x (свёртка U_x = H^1(P^1_t, L_{1/6}(t) ⊗ L_{1/3}(x/t))) вида
\\   C ⊂ P^1_t × P^1_t':  E1(t) ~_a E1(t')  и  E2(x/t) ~_b E2(x/t')       (прямой тип)
\\   или                   E1(t) ~_a E2(x/t') и  E2(x/t) ~_b E1(t')       (перекрёстный тип)
\\ j1(z)=432/(z(1-z)), j2(z)=27(1+8z)^3/(z(1-z)^3), z=u/(u-1) (переменная f_a АвСЗ).
\\ Компонента C существует, если условие выполняется при случайном t. Контроль: соседнее x.
\\ Запуск: gp -q isog_corr.gp  (параметры NMAX и точки внутри)
default(parisize, 2*10^9);
\p 60
NMAX = 60;
zz(u) = u/(u-1);
J1(u) = my(z=zz(u)); 432/(z*(1-z));
J2(u) = my(z=zz(u)); 27*(1+8*z)^3/(z*(1-z)^3);
tauj(j) = my(E=ellinit(ellfromj(j)), w=E.omega, t=w[1]/w[2]); if(imag(t)<0, t=-t); t;
isoset(j, N) = {my(t=tauj(j), S=List());
  if(abs(ellj(t)-j) > 1e-30*abs(j), error("tau"));
  fordiv(N, A, my(D=N/A); for(B=0, D-1, if(gcd([A,B,D])==1, listput(S, ellj((A*t+B)/D)))));
  Vec(S)};
near(v, S) = my(m=oo); for(i=1,#S, m=min(m, abs(v-S[i])/max(1,abs(v)))); m;
\\ корни u по значению j: J1(u)=j: z^2-z+432/j=0 ; J2(u)=j: 27(1+8z)^3 - j z (1-z)^3 = 0
u_of_z(w) = if(abs(w-1)<1e-40, 10^80, w/(w-1));
roots1(j) = if(abs(j)>1e60, [], apply(u_of_z, polroots('z^2 - 'z + 432/j)));
roots2(j) = if(abs(j)>1e60, [], apply(u_of_z, polroots(27*(1+8*'z)^3 - j*'z*(1-'z)^3)));
scan(x, t) = {my(hits=List(), j1=J1(t), j2=J2(x/t), S1=vector(NMAX,N,isoset(j1,N)), S2=vector(NMAX,N,isoset(j2,N)));
  for(a=1, NMAX, foreach(S1[a], jp,
     foreach(roots1(jp), tp, my(v=J2(x/tp)); for(b=1, NMAX, if(near(v, S2[b]) < 1e-35 && !(a==1&&b==1&&abs(tp-t)<1e-30), listput(hits, ["direct",a,b,tp])))) ;
     foreach(roots2(jp), up, my(tp=x/up, v=J1(tp)); for(b=1, NMAX, if(near(v, S2[b]) < 1e-35, listput(hits, ["cross",a,b,tp]))))));
  Vec(hits)};
s0 = 28*sqrt(19)/125; x0 = (s0-1)/(s0+1);
t = 0.3137 + 0.2718*I;
H0 = scan(x0, t); print("x0 = ", x0, "  hits: ", #H0);
foreach(H0, h, print("  ", h[1], " a=", h[2], " b=", h[3]));
H1 = scan(x0*1.013, t); print("control x0*1.013  hits: ", #H1);
foreach(H1, h, print("  ", h[1], " a=", h[2], " b=", h[3]));
quit
