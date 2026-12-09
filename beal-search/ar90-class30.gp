\\ AR90: degree-30 class group driver. NOT EXECUTED in ChatGPT runtime.
\\ Run with gp -q beal-search/ar90-class30.gp
\\ Only CERTIFIED output can be used as an unconditional bound.
default(parisizemax, 8000000000);
v = polcompositum(x^3-5, polcyclo(11));
if(#v != 1, error("Unexpected compositum factor count"));
f = v[1];
if(poldegree(f) != 30 || !polisirreducible(f), error("Wrong field"));
print("AR90_DEGREE ", poldegree(f));
print("AR90_REDUCTION_START");
f = polredbest(f);
print("AR90_POLYNOMIAL ", f);
print("AR90_BNF_START");
B = bnfinit(f, 1);
print("AR90_BNF_PROVISIONAL_CYC ", B.cyc);
print("AR90_CERTIFICATION_START");
if(!bnfcertify(B), error("Uncertified BNF: no unconditional rank bound"));
cyc = B.cyc;
r11 = sum(i=1,#cyc,cyc[i]%11==0);
print("AR90_CERTIFIED_CLASS_GROUP ", cyc);
print("AR90_CERTIFIED_CLASS_NUMBER ", B.no);
print("AR90_CERTIFIED_11_RANK ", r11);
print("AR90_JACOBIAN_RANK_UPPER ", 15+r11);
print("AR90_COMPLETE");
