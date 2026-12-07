// Run from repository root after node bsd/eight-queue-run.mjs prepare.
SetClassGroupBounds("Provable");
SetVerbose("FourDescent", 1);
SetVerbose("EightDescent", 1);
load "bsd/eight-queue-input.m";
Q := Rationals();
R<x> := PolynomialRing(Q);
print "BSD8 START";
for item in cases do
    n := item[1]; idx := item[2];
    f := R!item[3];
    assert Degree(f) eq 4;
    assert GCD(f,Derivative(f)) eq 1;
    assert #Roots(f) eq 0;
    printf "BSD8 BEGIN %o %o\n", n, idx;
    C4 := FourDescent(f : RemoveTorsion := false, IgnoreRealSolubility := false);
    printf "BSD8 FOUR %o\n", #C4;
    for j in [1..#C4] do
        C8, maps := EightDescent(C4[j] : BadPrimesHypothesis := false,
            DontTestLocalSolvabilityAt := {}, StopWhenFoundPoint := false);
        assert #C8 eq #maps;
        printf "BSD8 EIGHT %o %o\n", j, #C8;
    end for;
    printf "BSD8 END %o %o\n", n, idx;
end for;
print "BSD8 COMPLETE";
