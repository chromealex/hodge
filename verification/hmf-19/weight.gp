\\ weight (k1,k2) = (2, 2+2m) via W = Sym^{2m}(phi_s(gamma)) * sigma_t(nrd gamma)^m, s = embedding with Sym, t = other one
rootsK = nfeltembed(K, y);
phiq(x, s) = { my(a = algbasistoalg(A, x), r = rootsK[s]);
  my(ev = c -> subst(subst(lift(lift(c)), y, r), 'x, I));
  my(x0 = ev(a[1]), x1 = ev(a[2]));
  [x0, -conj(x1); x1, conj(x0)] };
symm(M, k) = { \\ Sym^k of 2x2 matrix acting on homogeneous polys of degree k in (X,Y), basis X^(k-i)Y^i
  my(a = M[1,1], b = M[1,2], c = M[2,1], d = M[2,2], R = matrix(k+1, k+1));
  for (j = 0, k, my(pol = (a*'X + c*'Y)^(k-j) * (b*'X + d*'Y)^j);
    for (i = 0, k, R[i+1, j+1] = polcoeff(polcoeff(pol, k-i, 'X), i, 'Y)));
  R };
rho(g, m, s) = symm(phiq(g, s), 2*m) * emb(nrd(g))[3-s]^m;
