\\ Faltings-Serre step 2 (DGP 0804.2302 sec. 4-5): S4 and S3xC2 extensions of L unramified outside {2,19}
Lp = x^12 + 16*x^10 + 89*x^8 + 204*x^6 + 212*x^4 + 88*x^2 + 4;
L = bnfinit(Lp, 1); print("L sig=", L.sign, " cl=", L.cyc, " certify=", bnfcertify(L));
A = nfgaloisconj(L); print("#Aut(L/Q)=", #A);
r19 = nfisincl(x^2-19, Lp)[1];            \\ sqrt19 in L
GK = [g | g <- A, lift(subst(r19, x, Mod(g, Lp))) == r19]; print("#Gal(L/K)=", #GK);
ord(g) = {my(h = g, n = 1); while(h != x, h = lift(subst(h, x, Mod(g, Lp))); n++); n};
sig = [g | g <- GK, ord(g) == 3][1]; tau = [g | g <- GK, ord(g) == 2][1];
sig2 = lift(subst(sig, x, Mod(sig, Lp)));
m = 1;
foreach(idealprimedec(L, 2), q, m = idealmul(L, m, idealpow(L, q, 2*q[3] + 1)));
foreach([3,5,7,19], p, foreach(idealprimedec(L, p), q, m = idealmul(L, m, q)));  \\ S = {2,3,5,7,19} (reviewer cab1092)
bnr = bnrinit(L, [m, []], 1); cyc = bnr.cyc; print("ray cyc=", cyc);
I2 = [i | i <- [1..#cyc], cyc[i] % 2 == 0]; r = #I2; print("2-rank=", r);
vec2(J) = my(v = bnrisprincipal(bnr, J, 0)); vector(r, k, v[I2[k]] % 2);
gens = bnr.gen;
\\ basis of 2-quotient: generators gens[I2[k]] ; action matrix: column k = image of gen k
actmat(g) = matconcat(vector(r, k, vec2(nfgaloisapply(L, g, gens[I2[k]]))~))*Mod(1,2);
At = actmat(tau); As = actmat(sig); As2 = actmat(sig2);
\\ psi row vector: psi(g(J)) = psi * A_g * vec(J)
\\ conditions: psi*(At - 1) = 0, psi*(1 + As + As2) = 0
C = matconcat([At - matid(r), matid(r) + As + As2]);
Vt = matker(C~)~;  \\ rows = basis of V_tau
print("dim V_tau=", #Vt~ );
\\ also the full invariant characters (S3 x C2 ones are pulled back from K): psi*(As-1)=0 and psi*(At-1)=0
Ci = matconcat([At - matid(r), As - matid(r)]); Vinv = matker(Ci~)~; print("dim invariant=", #Vinv~);
\\ ---------- choose T ----------
K = bnfinit(y^2-19,1); eps = 170+39*y;
gensK = [-1, eps, 13+3*y, y, 4+y, 4-y, 9+2*y, 9-2*y, 7];
qch(d, Q) = if(idealval(K, d, Q) > 0, error("d at Q"), if(nfeltpowmodpr(K, d, (idealnorm(K,Q)-1)/2, nfmodprinit(K,Q)) == 1, 0, 1));  \\ additive: 1 = nonsquare
\\ primes t of K: [p, rr or -1(inert)]
\\ T outside S = {2,3,5,7,19}
TK = List(); forprime(p = 11, 230, if(p == 19, next); if(kronecker(19, p) == 1, foreach(polrootsmod(x^2-19, p), r, listput(TK, [p, lift(r)])), if(p^2 <= 230, listput(TK, [p, -1]))));  \\ only primes with exact a_P(f) (N P <= 230)
Kprime(t) = my(dec = idealprimedec(K, t[1])); if(t[2] < 0, dec[1], [q | q <- dec, nfeltval(K, y - t[2], q) > 0][1]);
\\ primes of L above t
Lprimes(t) = { my(dec = idealprimedec(L, t[1])); if(t[2] < 0, dec, [q | q <- dec, idealval(L, r19 - t[2], q) > 0]) };
\\ residue degree of t in L/K
fdeg(t) = my(Q = Lprimes(t)[1]); Q[4] / if(t[2] < 0, 2, 1);
info = vector(#TK, i, my(t = TK[i], Qs = Lprimes(t)); [fdeg(t), [vec2(Q) | Q <- Qs]]);
\\ S4 part: for each nonzero psi in V_tau, find t with fdeg = 2 and psi(Q) = 1 for some Q | t
nv = #Vt~; T4 = List(); bad4 = 0;
{forvec(c = vector(nv, i, [0,1]), if(c == vector(nv), next);
  my(psi = lift(Mod(c,2) * Vt), found = 0);
  for(i = 1, #TK, if(info[i][1] != 2, next);
    if(#[v | v <- info[i][2], (psi * v~) % 2 == 1] > 0, found = i; break));
  if(found, listput(T4, TK[found]), bad4++));}
print("S4: uncovered=", bad4, "  T4=", Set(T4));
\\ S3xC2 part: for each delta (nonzero in <-1,eps,pi2,sqrt19>/<-eps>), find t with fdeg = 3 and chi_delta(t) = -1
T6 = List(); bad6 = 0;
{forvec(e = vector(9, i, [0,1]), my(d = prod(i = 1, 9, gensK[i]^e[i])); if(e == vector(9) || e == [1,1,0,0,0,0,0,0,0], next);
  my(found = 0); for(i = 1, #TK, if(info[i][1] != 3, next); if(qch(d, Kprime(TK[i])) == 1, found = i; break));
  if(found, listput(T6, TK[found]), bad6++));}
print("S3xC2: uncovered=", bad6, "  T6=", Set(T6));
