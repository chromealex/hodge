read("quat.gp"); read("classes.gp"); read("weight.gp"); read("hecke.gp"); read("eichler.gp"); read("classes2.gp");
default(realprecision, 38);
r = eichler8(); Eo = r[1]; CK = read("classesE8.txt"); C = CK[1]; KY = CK[2];
\\ primes of K up to norm bound: [q, p, generator]
kprimes(B) = { my(R = List()); forprime(p = 3, B, if (p == 19, next); my(dec = idealprimedec(K, p));
    foreach(dec, pr, my(q = pr.p^pr.f); if (q <= B, my(g = lift(nfbasistoalg(K, bnfisprincipal(bnf, pr, 3)[2]))); listput(R, [q, p, g])))); Vec(R) };
eigval(F, s, q, p, g) = { my(h = #C, i0 = 1, best = 0);
  for (i = 1, h, my(n = norml2(F[3*i-2..3*i])); if (n > best, best = n; i0 = i));
  my(v = vectorv(3));
  foreach(neighbours(C[i0], Eo, p, g, q), J, my(c = classof2(J, C, KY)); v += rho(c[2], 1, s) * F[3*c[1]-2..3*c[1]]);
  my(w = F[3*i0-2..3*i0], k = 1); for (j = 1, 3, if (abs(w[j]) > abs(w[k]), k = j)); v[k]/w[k] };
