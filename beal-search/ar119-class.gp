\\ A provisional class group is NOT a certificate. Do not infer rank one.
P=x^33-420006*x^22+112500900012*x^11-8;
D=2^30*3^33*5^22*11^31;
R=polredbest(P);
if(nfdisc(R)!=D,error("reduced polynomial mismatch"));
print("AR119_CLASS_START ",R);
B=bnfinit(R,1);
if(B.disc!=D,error("class field mismatch"));
S=concat(idealprimedec(B,3),idealprimedec(B,11));
if(#S!=6,error("wrong S"));
V=bnfsunit(B,S);
r2=sum(i=1,#V[5][2],V[5][2][i]%2==0);
print("AR119_PROVISIONAL_S_CLASS ",V[5][2]);
print("AR119_PROVISIONAL_S_2_RANK ",r2);
if(bnfcertify(B)!=1,error("class group NOT certified"));
print("AR119_CLASS_CERTIFIED 1");
print("AR119_S_CLASS_2_RANK ",r2);
print("AR119_CLASS_COMPLETE");
