\\ Beal Proof Stage 16: optional PARI/GP computation.
\\ No reported class group is unconditional before the requested certification succeeds.
\\ beal_target=0: all three, 1..3: just one. beal_full=1: certify the full bnf.
if(type(beal_target)!="t_INT",beal_target=0);
if(type(beal_full)!="t_INT",beal_full=0);
if(beal_target<0 || beal_target>3,error("beal_target must be 0..3"));
default(parisizemax,4000000000);
P=x^2+3*x+9;
R=x^4+3*x^3+5*x^2-4*x-4;
targets=[["864a1",-216],["864b1",-13824],["864c1",1536]];
audit16(label,j)={
  my(f=P*R^3-j*(x-1),B,c,g,h);
  print("TARGET ",label);
  B=bnfinit(f,1);
  if(B.disc!=379752872857420887269572608,error("unexpected discriminant"));
  h=B.no;
  g=prod(k=1,#B.cyc,gcd(B.cyc[k],7));
  print("PROVISIONAL_CLASS_NUMBER ",h);
  print("PROVISIONAL_CLASS_CYCLIC_INVARIANTS ",B.cyc);
  print("PROVISIONAL_CL7_SIZE ",g);
  print("START_QUOTIENT_CERTIFICATION");
  c=bnfcertify(B,1);
  if(c!=1,error("quotient certification did not succeed"));
  print("CLASS_GROUP_QUOTIENT_CERTIFIED 1");
  if(g==1,print("CL7_TRIVIAL_UNCONDITIONAL 1"),print("CL7_SIZE_DIVIDES ",g));
  if(beal_full,
    print("START_FULL_CERTIFICATION");
    c=bnfcertify(B);
    if(c!=1,error("full certification did not succeed"));
    print("FULL_BNF_CERTIFIED 1");
    print("CERTIFIED_CLASS_NUMBER ",h);
    print("CERTIFIED_CL7_SIZE ",g);
    print("CERTIFIED_FUNDAMENTAL_UNITS ",B.fu);
  );
  print("END_TARGET ",label);
};
for(i=1,3,if(beal_target==0 || beal_target==i,audit16(targets[i][1],targets[i][2])));
