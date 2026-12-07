// Run from the repository root after node bsd/quartic-run.mjs --magma.
// Magma is an external dependency, not included in this repository.
SetClassGroupBounds("Provable");
SetVerbose("FourDescent", 1);
SetVerbose("EightDescent", 1);
load "bsd/eight-input.m";
Q := Rationals();
R<x> := PolynomialRing(Q);
for item in cases do
    n := item[1]; idx := item[2]; pr := item[3];
    f := R!item[4];
    assert Degree(f) in {3,4};
    assert GCD(f,Derivative(f)) eq 1;
    printf "BEGIN n=%o basis=%o\n", n, idx;
    C4 := FourDescent(f : RemoveTorsion := false, IgnoreRealSolubility := false);
    assert (#C4 eq 0) eq (pr eq 2);
    printf "FOUR count=%o\n", #C4;
    counts := [];
    for C in C4 do
        C8, maps := EightDescent(C : BadPrimesHypothesis := false,
            DontTestLocalSolvabilityAt := {}, StopWhenFoundPoint := false);
        assert #C8 eq #maps;
        Append(~counts,#C8);
    end for;
    printf "EIGHT counts=%o\n",counts;
    if n eq 17 then assert #C4 eq 0; end if;
    if n eq 41 then assert &+counts gt 0; end if;
    printf "END n=%o basis=%o\n",n,idx;
end for;
print "EXTERNAL DESCENT RUN COMPLETE";
