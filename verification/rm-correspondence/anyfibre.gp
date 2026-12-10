\\ Fibred-isogeny correspondences Y_{x0} -> Y_{x'} with x' ARBITRARY (unknown).  For a generic t the degrees (a,b)
\\ and a choice of isogenies determine x' = t'*u' ; a genuine correspondence gives the same x' for two generic t.
read("isog_big.gp");
xcands(x, t, a, b) = {my(S=List(), j1=J1(t), j2=J2(x/t), A1=cyc(j1,a), A2=cyc(j2,b));
  \\ direct: E1(t)~_a E1(t'),  E2(x/t) ~_b E2(x'/t')  => x' = t'*u', J2(u') in A2
  foreach(A1, jp, foreach(roots1(jp), tp, foreach(A2, jq, foreach(roots2(jq), up, listput(S, [tp*up, 0])))));
  \\ cross:  E1(t)~_a E2(x'/t'), E2(x/t) ~_b E1(t')     => x' = t'*u, J2(u) in A1, J1(t') in A2
  foreach(A1, jp, foreach(roots2(jp), u, foreach(A2, jq, foreach(roots1(jq), tp, listput(S, [tp*u, 1])))));
  Vec(S)};
key(z) = Str(round(real(z)*10^25/max(1,abs(z)))," ",round(imag(z)*10^25/max(1,abs(z))));
common(x, a, b, t1, t2) = {my(S1=xcands(x,t1,a,b), S2=xcands(x,t2,a,b), H=List(), M=Map());
  foreach(S2, q, if(abs(q[1])<1e30 && abs(q[1])>1e-15, mapput(M, Str(q[2]," ",key(q[1])), 1)));
  foreach(S1, p, if(abs(p[1])<1e30 && abs(p[1])>1e-15 && mapisdefined(M, Str(p[2]," ",key(p[1]))), listput(H, [a,b,p[2],p[1]])));
  Vec(H)};
