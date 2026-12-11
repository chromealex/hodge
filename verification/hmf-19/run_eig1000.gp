read("eig8.gp");
PR = kprimes(1000); PR = [t | t <- PR, t[1] > 60];
{for (s = 1, 2, read(Str("kervec_s", s, ".gp")); Bs = heckesetup(C, 1, s); F = Bs*KV1;
  foreach(PR, t, my(l = eigval(F, s, t[1], t[2], t[3])); write(Str("eig1000_s", s, ".txt"), [t[1], t[2], t[3], real(l), imag(l)])));}
