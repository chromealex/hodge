// Run in a fresh Magma session; do not enable GRH or heuristic class group bounds.
// Verify rigorous class group settings in the installed version before using output.
Q<t> := PolynomialRing(Rationals());
E<X> := NumberField(t^3-5);
R<x> := PolynomialRing(E);
eps := 1-4*X+2*X^2;
a := 12/eps;
f := x^11-3*a^10;
assert IsIrreducible(f);
C := HyperellipticCurve(f);
J := Jacobian(C);
assert Genus(C) eq 5;
u := a;
v := -3*a^5*(X+2)/(X-2);
assert v^2 eq Evaluate(f,u);
assert #TwoTorsionSubgroup(J) eq 1;
print "AR86_SELmer_START";
SetVerbose("Selmer", 2);
S, mp := TwoSelmerGroup(J);
n := #S;
d := Valuation(n,2);
assert n eq 2^d and d ge 1;
print "AR86_SELmer_DIMENSION", d;
print "AR86_CHABAUTY_RANK_INEQUALITY", d lt 5;
print "AR86_SELmer_COMPLETE";
