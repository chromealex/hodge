\\ Разбиение 3+3 на Z: Σy=1, Πy=c=(6ψ)^-6.  A=y0+y1+y2, P=y0y1y2; слои E_m×E_m', m=P/A^3, m'=(c/P)/(1-A)^3.
\\ E_m: (x+y+z)^3 = 27μ^3 xyz (3-изогенна Гессе x^3+y^3+z^3=3μxyz), m = 1/(27μ^3).
\\ Поверхность = график изогении над кривой Γ базы. Γ — подъём кривой C_d: Φ_d(j_H(μ), j_H(μ'))=0
\\ через B=A(1-A), B = μμ'/(4ψ^2) (кубический корень из c/(mm') берётся на уровне μ), A^2-A+B=0.
\\ Γ распадается над компонентой C ⇔ D = 1-4B = 1 - μμ'/ψ^2 — квадрат на C  ⇔ кривая μμ' = ψ^2 касается C
\\ во всех точках пересечения с чётной кратностью. Тест: кратные корни R_t(μ) = num Φ_d(j_H(μ), j_H(t/μ)), t=ψ^2.
\\ Сравниваем deg gcd(R,R') при t = 25/9 и при случайных t (mod p).
\\ Запуск: gp -q < split33.gp  (многострочные определения в {...}). Проверка метода: при d=1, t=4±2√3 deg gcd=6.
default(parisize, 2*10^9);
p = 1000000007;
jH(m) = 27*m^3*(m^3+8)^3/(m^3-1)^3;
{Rt(d, t) = my(F, n1, d1, n2, d2, XX=jH('u), YY=subst(jH('u), 'u, t/'u), L, R=0);
  F = if(d==1, 'x-'y, polmodular(d, 0, 'x, 'y));
  n1=numerator(XX); d1=denominator(XX); n2=numerator(YY); d2=denominator(YY);
  L = poldegree(F,'x);
  for(i=0, L, for(k=0, L, my(c=polcoef(polcoef(F,i,'x),k,'y)); if(c, R += c*n1^i*d1^(L-i)*n2^k*d2^(L-k))));
  numerator(R);}
gdeg(d, t) = {my(R=Rt(d, Mod(t,p))); R = R/content(R); poldegree(gcd(R, deriv(R,'u)))};
DMAX = 47;
dl = concat([1], primes([2, DMAX]));
{foreach(dl, d, my(g0=gdeg(d, 25/9), gr=vector(3, i, gdeg(d, 1+ 7*i/13)));
  print("d=", d, "  deg gcd(R,R'):  t=25/9 -> ", g0, "   random t -> ", gr));}
quit
