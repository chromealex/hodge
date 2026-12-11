# For block sizes s = [s1..sr] (even), list subgroups G of C = prod W(B_{si/2}) (centraliser of the fixed-point-free
# involution c = (1,2)(3,4)... inside the block stabiliser), up to C-conjugacy, transitive on every block and containing c.
# (complex conjugation is central in the Galois group of a CM compositum and acts as c on embeddings.)
# Output: one line per group: generators as lists of images.
Enum := function(s)
  local n, offs, i, c, gens, C, cls, res, H, ok, b, pts, out;
  n := Sum(s); offs := [0]; for i in [1..Length(s)] do Add(offs, offs[i] + s[i]); od;
  c := (); for i in [1..n/2] do c := c * (2*i-1, 2*i); od;
  gens := [];
  for b in [1..Length(s)] do
    pts := [offs[b]+1..offs[b+1]];
    # W(B_k) on pts: permutations of pairs and swaps within pairs
    for i in [1..s[b]/2] do Add(gens, (pts[2*i-1], pts[2*i])); od;
    for i in [1..s[b]/2 - 1] do Add(gens, (pts[2*i-1], pts[2*i+1])(pts[2*i], pts[2*i+2])); od;
  od;
  C := Group(Concatenation(gens, [()]));
  cls := ConjugacyClassesSubgroups(C);
  res := [];
  for H in List(cls, Representative) do
    if not c in H then continue; fi;
    ok := true;
    for b in [1..Length(s)] do
      if not IsTransitive(H, [offs[b]+1..offs[b+1]]) then ok := false; fi;
    od;
    if ok then Add(res, List(GeneratorsOfGroup(H), g -> ListPerm(g, n))); fi;
  od;
  return res;
end;
