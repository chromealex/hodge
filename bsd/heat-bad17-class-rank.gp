\\ HEAT-037: UNEXECUTED class-group upper-bound certificate.
\\ Run with gp -q bsd/heat-bad17-class-rank.gp
\\ bnfinit is provisional; bnfcertify(B,1) is required.
default(parisizemax, 8000000000);
default(realprecision, 100);
P = x^32+40164914816*x^28+389793743143812844544*x^24-337097979109141938133392719872*x^20+97996066910912497106024728762971979776*x^16-836882422329638719459193274758875665047486464*x^12+2493423186961220721170764846670371823739053396721664*x^8+2086593255782495878014789937829877188339145893236959084544*x^4+100730577372769286495595150289748741790124258798147466506715267072;
if(poldegree(P)!=32 || !polisirreducible(P), error("wrong polynomial"));
print("START_POLREDBEST");
Q=polredbest(P);
print("REDUCED_POLYNOMIAL ",Q);
print("START_BNF");
B=bnfinit(Q);
if(abs(B.disc)!=2^72*17^23, error("wrong field discriminant"));
print("CANDIDATE_CLASS_NUMBER ",B.no);
print("CANDIDATE_CLASS_CYCLIC_FACTORS ",B.cyc);
r=sum(j=1,#B.cyc, B.cyc[j]%17==0);
print("CANDIDATE_17_RANK ",r);
if(r>1, print("INCONCLUSIVE: full class rank bound too large"); quit(2));
print("START_UNCONDITIONAL_UPPER_BOUND_CERTIFICATION");
cert=bnfcertify(B,1);
print("CERTIFICATION_RESULT ",cert);
if(cert!=1,error("no unconditional class-group quotient certificate"));
print("PASS: true class group is a quotient of the computed group of 17-rank <=1");
print("Together with HEAT-037 local descent, Sha(E34/Q)[17^infty]=0");
quit(0);
