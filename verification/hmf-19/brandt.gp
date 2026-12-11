classof(J, C) = { for (k = 1, #C, my(g = isisom(J, C[k])); if (g != 0, return([k, g]))); error("class not found") };
brandt(C, Ord, p, pi) = { my(h = #C, M = matrix(h, h));
  for (i = 1, h, foreach(neighbours(C[i], Ord, p, pi), J, my(c = classof(J, C)); M[i, c[1]]++)); M };
