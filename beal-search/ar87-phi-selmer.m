// UNEXECUTED driver. Run in a fresh Magma session with unconditional
// class group bounds. Verify the installed version's PhiSelmerGroup contract:
// if output is only a fake group, use the conservative dimension + 1 bound.
Q<t> := PolynomialRing(Rationals());
E<X> := NumberField(t^3-5);
R<Y> := PolynomialRing(E);
eps := 1-4*X+2*X^2;
f := eps/4*(1+3*Y^2);
assert IsIrreducible(f);
assert Evaluate(f,-(X+2)/(X-2)) eq 1;
print "AR87_PHI_SELMER_START";
S, mp := PhiSelmerGroup(f,11);
d := Valuation(#S,11);
assert #S eq 11^d;
print "AR87_PHI_RETURNED_DIMENSION", d;
print "AR87_CONSERVATIVE_RANK_UPPER_IF_RIGOROUS", d+1;
print "AR87_TRUE_SELMER_RANK_UPPER_IF_CERTIFIED", d;
print "AR87_PHI_SELMER_COMPLETE";
