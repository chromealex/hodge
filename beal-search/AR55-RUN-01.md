# AR55-RUN-01 — User-reported first complete fixed-core exclusion

## Provenance
User supplied terminal output from Mac Studio, PARI/GP 2.19.1 ARM64, with detached HEAD cd494acbc39fd26e23ac5cf1cfff9b63bbc14af3. The JS regression independently executed by the user reported PASS (8138 lifts, 8138 scale checks, 690 scope checks). This record transcribes the reported arithmetic output; it is not an independent rerun of GP by this assistant. Full residue matrices and a machine-checkable class-group/unit certificate were not included in the terminal output. Reproduction requires rerunning the exact script at the stated commit.

## Reported output
```text
AR55_BNF_START [2, 3, 3, 5, 7] POL=x^15 - 174*x^10 + 7572*x^5 - 256
AR55_BNF_CERTIFIED []
AR55_IMAGE_RANK 7 TARGET 15
AR55_EXCLUDED_RATIO 1 MOD 49
AR55_EXCLUDED_RATIO 8 MOD 49
AR55_EXCLUDED_RATIO 15 MOD 49
AR55_EXCLUDED_RATIO 22 MOD 49
AR55_EXCLUDED_RATIO 29 MOD 49
AR55_EXCLUDED_RATIO 36 MOD 49
AR55_EXCLUDED_RATIO 43 MOD 49
AR55_EXCLUDED_RATIO 2 MOD 49
AR55_EXCLUDED_RATIO 9 MOD 49
AR55_EXCLUDED_RATIO 16 MOD 49
AR55_EXCLUDED_RATIO 23 MOD 49
AR55_EXCLUDED_RATIO 30 MOD 49
AR55_EXCLUDED_RATIO 37 MOD 49
AR55_EXCLUDED_RATIO 44 MOD 49
AR55_EXCLUDED_RATIO 3 MOD 49
AR55_EXCLUDED_RATIO 10 MOD 49
AR55_EXCLUDED_RATIO 17 MOD 49
AR55_EXCLUDED_RATIO 24 MOD 49
AR55_EXCLUDED_RATIO 31 MOD 49
AR55_EXCLUDED_RATIO 38 MOD 49
AR55_EXCLUDED_RATIO 45 MOD 49
AR55_EXCLUDED_RATIO 4 MOD 49
AR55_EXCLUDED_RATIO 11 MOD 49
AR55_EXCLUDED_RATIO 18 MOD 49
AR55_EXCLUDED_RATIO 25 MOD 49
AR55_EXCLUDED_RATIO 32 MOD 49
AR55_EXCLUDED_RATIO 39 MOD 49
AR55_EXCLUDED_RATIO 46 MOD 49
AR55_EXCLUDED_RATIO 5 MOD 49
AR55_EXCLUDED_RATIO 12 MOD 49
AR55_EXCLUDED_RATIO 19 MOD 49
AR55_EXCLUDED_RATIO 26 MOD 49
AR55_EXCLUDED_RATIO 33 MOD 49
AR55_EXCLUDED_RATIO 40 MOD 49
AR55_EXCLUDED_RATIO 47 MOD 49
AR55_EXCLUDED_RATIO 6 MOD 49
AR55_EXCLUDED_RATIO 13 MOD 49
AR55_EXCLUDED_RATIO 20 MOD 49
AR55_EXCLUDED_RATIO 27 MOD 49
AR55_EXCLUDED_RATIO 34 MOD 49
AR55_EXCLUDED_RATIO 41 MOD 49
AR55_EXCLUDED_RATIO 48 MOD 49
AR55_COMPLETE [42, 0, 0, 7, 15]
```

All 42 residues are distinct and are precisely the units modulo 49. F(t)=243-8*t^15 is nonzero modulo 7 for every unit t: t^15=t^3=+/-1, 243=5 and 8=1 modulo 7. Consequently no q|B branch occurs when 7 does not divide ac. The empty cyclic-invariant vector in the reported certified BNF denotes the trivial class group; the full rank-7 unit log image is consistent with the unit rank (15-1)/2=7. There are no class lifts needed for this particular run.

## Conditional interpretation of the reported certificate
Under the hypotheses and correctness of AR54/55 and the reported certified arithmetic execution, there are no primitive positive solutions of
 8*a^15+B^7=243*c^15,
 with 7 not dividing ac and neither 3 nor 5 dividing B.
Here primitivity means the bases 2*a^5, B, 3*c^3 are pairwise coprime. The irreducibility/nonpower assumptions are automatic for these cores and positive integral scales (valuation at 2 in 2*a^5 is 1 mod 5 and valuation at 3 in 3*c^3 is 1 mod 3). The condition 3 not dividing B is already implied by primitivity. This excludes every ratio class in scope, independently of the size of a,c,B. It does NOT exclude the full (3,7,5) signature, other radical cores, 7|ac, or 5|B. No novelty or independent peer review claimed.

## Next
Preserve the exact certified BNF, unit residue-log matrix, each gamma log, and a separating functional per excluded row for independent replay; run another exponent q with the same cores. Consider extending the method to tame exceptional primes separately. No implication of the general Beal conjecture.
