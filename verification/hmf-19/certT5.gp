\\ BK-18 redone (S = {2,3,5,7,19}): exact traces at T (fs3.gp) for f = (s=1, j=2) [T_{P3}(sqrt19+4) eigenvalue sqrt19-2], chi = chi_{eps sqrt19}
default(realprecision, 57);
E = concat(readvec("eigT3_s1.txt"), readvec("eigT3_s2.txt"));
K = nfinit(y^2-19); d = 39*y^2+170*y; UQ = readvec("/tmp/uq.txt")[1];
T = [[31, 9], [31, 22], [61, 18], [61, 43], [71, 27], [79, 16], [79, 63], [13, -1], [17, 6], [17, 11], [59, 14], [59, 45], [73, 26], [73, 47], [137, 29]];
Kp(t) = my(dec = idealprimedec(K, t[1])); if(t[2] < 0, dec[1], [q | q <- dec, idealval(K, y - t[2], q) > 0][1]);
qch(Q) = if(nfeltpowmodpr(K, d, (idealnorm(K,Q)-1)/2, nfmodprinit(K,Q)) == 1, 1, -1);
\\ a_P(W_Q) from the U_Q Euler factor, Mazur labelling (root lying in P)
WQ(t) = { my(p = t[1]); if(t[2] < 0, return(UQ[p^2]));
  my(s1 = UQ[p], c = UQ[p]^2 - UQ[p^2] - 2*p^3, rts = nfroots(K, x^2 - s1*x + c), Q = Kp(t));
  my(r = [lift(z) | z <- rts, nfeltval(K, lift(z), Q) > 0]); if(#Set(r) != 1, error("label ", t)); r[1] };
fval(t) = { my(Q = Kp(t), keys = [e | e <- E, e[2] == idealnorm(K, Q) && idealval(K, e[4], Q) > 0 && idealnorm(K, e[4]) == idealnorm(K,Q)]);
  my(v = [e[5] | e <- keys]); if(#v != 4, error("data ", t));
  my(Pz = round(prod(i = 1, 4, x - v[i]), &ex)); if(ex > -100, error("rounding"));
  my(f1 = [e[5] | e <- keys, e[1] == 2][1]);   \\ first j=2 entry = s=1 (concat order)
  my(r = [z | z <- nfroots(K, Pz), abs(subst(lift(z), y, sqrt(19)) - f1) < 10^-45]); if(#r != 1, error("root")); lift(r[1]) };
{foreach(T, t, my(a = fval(t), w = WQ(t), c = qch(Kp(t)));
  print(t, "  a_P(f)=", a, "  chi=", c, "  a_P(W_Q)=", w, "  ", if(c*a == w, "OK", "MISMATCH")));}
