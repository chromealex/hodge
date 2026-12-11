\\ Eichler order of level p2^6 = (8): E = O cap x O x^{-1}, x in O primitive with nrd(x) = 8
pi2 = 13 + 3*y;
inO(v) = (denominator(v) == 1);
eichler8() = { my(V = eltsnorm(E8, 8));
  foreach(V, x, my(xi = algdivl(A, x, sc(1)));      \\ x^{-1}
    if (inO(algdivl(A, sc(pi2), x)), next);          \\ x/pi2 in O  -> not primitive
    my(conjO = lhnf(matconcat(vector(8, k, mul(mul(x, E8[,k]), xi)))));
    my(E = lint(E8, conjO)); if (abs(matdet(E)) == 64, return([E, x])));
  error("no primitive x of norm 8") };
