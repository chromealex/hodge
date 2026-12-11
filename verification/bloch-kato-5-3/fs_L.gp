\\ residual field L of rho-bar mod lambda_2 (S3 over K): cubic ext of M = K(sqrt(-eps)) from residual4.gp
K = bnfinit(y^2-19, 1); eps = 170+39*y;
rnf = rnfinit(K, x^2 + eps); M = bnfinit(subst(rnf.polabs, x, w), 1);
mod = 1; foreach(concat(idealprimedec(M,2), idealprimedec(M,19)), q, mod = idealmul(M, mod, q));
bnr = bnrinit(M, [mod, []], 1);
H = [3,0,2;0,1,0;0,0,1];
print("bnr.cyc=", bnr.cyc);
pol = bnrclassfield(bnr, H, 2);
Lp = polredbest(pol); print("L abs pol: ", Lp);
print("disc factors: ", factor(nfdisc(Lp)));
print("galois: ", polgalois(Lp));
