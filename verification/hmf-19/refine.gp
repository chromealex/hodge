\\ high-precision eigenvectors of pi in the common kernel of T_P5, T_P5' (Brandt model), and eigenvalues at the Faltings-Serre set T
read("eig8.gp");
default(realprecision, 57);
TP = [[3,3,y+4],[3,3,y-4],[5,5,2*y-9],[5,5,2*y+9],[49,7,7],[31,31,7*y+30],[31,31,7*y-30],[61,61,9*y-40],[61,61,-9*y-40],[17,17,y-6],[17,17,y+6]];
{for (s = 1, 2,
  my(D = read(Str("hecke8_s", s, ".txt")), sp = D[1], TT = D[2], n = matsize(TT[1])[1]);
  read(Str("kervec_s", s, ".gp"));
  my(i5 = [k | k <- [1..#sp], sp[k][1] == 5], A = matconcat([TT[i5[1]]; TT[i5[2]]]), B = conj(A)~*A);
  my(Bm = B + 10^-30*matid(n), W = matconcat([KV1, KV2]));
  for (it = 1, 2, W = matsolve(Bm, W); W = W / normlp(W));
  \\ orthonormal basis Q of span(W)
  my(q1 = W[,1]/sqrt(norml2(W[,1])), q2 = W[,2] - (conj(q1)~*W[,2])*q1); q2 = q2/sqrt(norml2(q2));
  my(Q = matconcat([q1, q2]));
  print("s=", s, "  ||A Q|| = ", sqrt(norml2(A*Q)));
  my(R = conj(Q)~*TT[1]*Q, ev = mateigen(R, 1));
  print("  T(P3) on kernel eigen: ", ev[1], "  offspace res=", sqrt(norml2(TT[1]*Q - Q*R)));
  for (j = 1, 2, my(v = Q*ev[2][,j]);
    foreach([k | k <- [1..#sp]], k, my(r = TT[k]*v); my(l = (conj(v)~*r)/norml2(v)); if (j==1, print("   form1 T_", sp[k][3], " -> ", l, "  res ", sqrt(norml2(r - l*v)))));
    my(F = heckesetup(C, 1, s)*v);
      foreach(TP, t, my(l = eigval(F, s, t[1], t[2], t[3])); write(Str("eigT_s", s, ".txt"), [j, t[1], t[2], t[3], real(l), imag(l)]))));}
