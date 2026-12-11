\\ Brauer class of crossed product (Q(zeta_n)/L, V4) with u1^2=u2^2=1, u1u2 = -u2u1:  [A] = (x1, x2)_L,
\\ L(sqrt x1) = E^{g2} (g1 flips), L(sqrt x2) = E^{g1} (g2 flips).
br(n, k1, k2) = {
  my(E = nfinit(polcyclo(n, z)), G = galoisinit(E), Hgens, fx, Lpol, th, w1, w2, x1, x2, M, Lf, c1, c2, a1, a2);
  \\ galois elements as permutations: find automorphisms z -> z^k
  my(aut(k) = Mod(z^k, polcyclo(n,z)));
  my(ap(e,k) = subst(lift(e), z, aut(k)));
  w1 = (Mod(z,polcyclo(n,z)) + ap(z,k2)); w1 = w1 - ap(w1, k1);
  w2 = (Mod(z,polcyclo(n,z)) + ap(z,k1)); w2 = w2 - ap(w2, k2);
  x1 = w1^2; x2 = w2^2;
  if (ap(x1,k1)!=x1 || ap(x1,k2)!=x1 || ap(x2,k1)!=x2 || ap(x2,k2)!=x2, error("not in L"));
  if (x1==0 || x2==0, error("zero"));
  \\ L = Q(theta), theta = trace over H of z+z^3 generic
  my(Hl = [1, k1, k2, k1*k2 % n], th = sum(i=1,4, ap(Mod(z,polcyclo(n,z))+2*Mod(z,polcyclo(n,z))^3, Hl[i])));
  Lpol = minpoly(th, y);
  if (poldegree(Lpol)!=4, error("deg"));
  \\ express x1, x2 in basis 1, th, th^2, th^3
  M = matrix(poldegree(polcyclo(n,z)), 4, i, j, polcoeff(lift(th^(j-1)), i-1, z));
  my(vec(e) = vector(poldegree(polcyclo(n,z)), i, polcoeff(lift(e), i-1, z))~);
  c1 = matinverseimage(M, vec(x1)); c2 = matinverseimage(M, vec(x2));
  if (M*c1 != vec(x1) || M*c2 != vec(x2), error("solve"));
  Lf = nfinit(Lpol);
  a1 = sum(i=1,4, c1[i]*y^(i-1)); a2 = sum(i=1,4, c2[i]*y^(i-1));
  my(P = idealprimedec(Lf, 2)); my(S = factor(n)[,1]);
  my(loc = concat(vector(#S, i, [nfhilbert(Lf, a1, a2, pr) | pr <- idealprimedec(Lf, S[i])])));
  print("n=", n, " k1=", k1, " k2=", k2, " L: ", polredabs(Lpol), "  local symbols at primes over n: ", loc, "  global: ", nfhilbert(Lf, a1, a2));
}
br(40, 9, 11);
br(48, 7, 17);
br(40, 19, 29);
br(48, 23, 31);
