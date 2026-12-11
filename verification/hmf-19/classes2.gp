narrowcl(I) = { my(g = nfbasistoalg(K, bnfisprincipal(bnf, I, 3)[2])); sign(norm(g)) };
ikey(J) = { my(Ol = lorder(J), G = gramg(Ol, 1)); [narrowcl(nrdideal(J)), unitindex(J), qfminim(G, 6.0001, , 2)[1], qfminim(G, 10.0001, , 2)[1], qfminim(G, 14.0001, , 2)[1]] };
classof2(J, C, KEYS) = { my(k = ikey(J)); for (i = 1, #C, if (KEYS[i] == k, my(g = isisom(J, C[i])); if (g != 0, return([i, g])))); 0 };
classset2(Ord, mass, B) = { my(reps = List([Ord]), keys = List([ikey(Ord)]), m = 1/unitindex(Ord), sp = splitprimes(B), qi = 1);
  while (m < mass && qi <= #reps,
    my(I = reps[qi]); qi++;
    foreach(sp, s, foreach(neighbours(I, Ord, s[1], s[3]), J,
      if (classof2(J, Vec(reps), Vec(keys)) == 0, listput(reps, J); listput(keys, ikey(J)); m += 1/unitindex(J);
        if (1, print("classes ", #reps, " mass ", m, " / ", mass)));
      if (m >= mass, break(2))));
    );
  if (m != mass, print("WARNING mass ", m, " != ", mass));
  [Vec(reps), Vec(keys)] };
