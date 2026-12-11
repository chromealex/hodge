\\ cubic (S3 or C3) extensions F/K, K = Q(sqrt19), unramified outside {2,19} (and infinity), tame => conductor | rad.
\\ For each, list Frobenius-order-3 test on primes of K: P has order 3 in Gal(F/K) <=> P has a unique degree-... use polynomial
K = bnfinit(y^2-19, 1);
pr2 = idealprimedec(K, 2)[1]; pr19 = idealprimedec(K, 19)[1];
cond = idealmul(K, pr2, pr19);
\\ quadratic extensions M = K(sqrt d), d in S-units mod squares (S = {2,19}), plus M = K (cyclic cubic)
gens = [-1, 170+39*y, 13+3*y, y];
res = List();
{forvec(e = vector(4, i, [0,1]),
  my(d = prod(i = 1, 4, gens[i]^e[i]));
  if (e == [0,0,0,0],
    \\ C3: cyclic cubic extensions of K of conductor | cond * 3? (tame: cond | rad(2*19)), allow infinite places
    my(bnr = bnrinit(K, [cond, [1,1]]), L = bnrclassfield(bnr, 3, 2)); \\ all cyclic cubic subfields? flag 2 gives absolute pols
    listput(res, ["C3", d, L]),
    my(Mpol = rnfequation(K, x^2 - d), M = bnfinit(Mpol, 1));
    listput(res, ["M", d, poldegree(Mpol), M.cyc])));}
print(res);
