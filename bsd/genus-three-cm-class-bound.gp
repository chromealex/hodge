\\ BSD class-group upper-bound driver for the fixed 51-digit specialization.
\\ Default: exact input preparation only. Set BSD_MODE=quotient or relative
\\ to start potentially extremely expensive class-group computations.
\\ No provisional bnf output is treated as an unconditional certificate.
rank13(b) = sum(j=1,#b.cyc,b.cyc[j]%13==0);
checked_nf(P,primes,expectedDisc) = {
  my(nf);
  print("START_NFINIT degree=",poldegree(P));
  nf=nfinit([P,primes]);
  if(abs(nf.disc)!=expectedDisc,error("Unexpected field/order discriminant"));
  if(#nfcertify(nf)!=0,error("Maximal order not certified"));
  print("MAXIMAL_ORDER_CERTIFIED degree=",poldegree(P));
  nf;
};
main() = {
  my(D=251398945898609190730856497212413935039366774001970,
      primes=[2,3,5,7,13,8447,169691,1604179,1943561,5151919,5491301,9468639366181],
      d,PF0,PC0,PF,PC,df,dc,mode,nfF,bF,u,nfC,bC,rc,ok);
  d=D/2;
  for(j=1,#primes,if(!isprime(primes[j]),error("Nonprime factor")));
  if(prod(j=1,#primes,primes[j])!=13*D,error("Factorization mismatch"));
  PF0=x^24+88*x^20+3760*x^16+14592*x^12+9984*x^8-26624*x^4+53248;
  PC0=x^8-6*x^4+13;
  if(poldisc(PF0)!=2^564*13^11||poldisc(PC0)!=2^32*13^3,error("Base discriminants"));
  PF=x^24+88*D^2*x^20+3760*D^4*x^16+14592*D^6*x^12+9984*D^8*x^8-26624*D^10*x^4+53248*D^12;
  PC=x^8-6*d^2*x^4+13*d^4;
  df=2^42*13^11*D^12; dc=2^14*13^3*D^4;
  if(poldisc(PF)!=2^564*13^11*D^276||poldisc(PC)!=2^32*13^3*d^28,error("Scaled polynomial discriminants"));
  if(poldisc(PF)!=df*(2^261*D^132)^2||poldisc(PC)!=dc*(2^7*d^12)^2,error("Order indices"));
  mode=getenv("BSD_MODE");
  if(type(mode)!="t_STR",mode="prepare");
  if(mode!="prepare"&&mode!="quotient"&&mode!="relative",error("Unknown BSD_MODE"));
  print("PREPARE_PASS");
  print("F_POLYNOMIAL=",PF);
  print("C_POLYNOMIAL=",PC);
  print("F_FIELD_DISCRIMINANT_EXPECTED=",df);
  print("C_FIELD_DISCRIMINANT_EXPECTED=",dc);
  if(mode=="prepare",return());
  nfF=checked_nf(PF,primes,df);
  print("START_F_BNFINIT");
  bF=bnfinit(nfF,0);
  u=rank13(bF);
  print("F_PROVISIONAL_CYC=",bF.cyc);
  print("F_PROVISIONAL_RANK13=",u);
  print("START_F_QUOTIENT_CERTIFY");
  ok=bnfcertify(bF,1);
  if(ok!=1,error("F quotient not certified"));
  print("F_QUOTIENT_CERTIFIED=1");
  if(u<1,error("Contradiction with known unramified class"));
  if(u<=2,print("SHA13_VANISHES_BY_CERTIFIED_UPPER_BOUND");return());
  if(mode=="quotient",print("INCONCLUSIVE");return());
  nfC=checked_nf(PC,primes,dc);
  print("START_C_BNFINIT");
  bC=bnfinit(nfC,1);
  print("C_PROVISIONAL_CYC=",bC.cyc);
  print("START_C_FULL_CERTIFY");
  if(bnfcertify(bC)!=1,error("C full class group not certified"));
  rc=rank13(bC);
  print("C_CERTIFIED_RANK13=",rc);
  print("FAITHFUL_SECTOR_UPPER_BOUND=",u-rc);
  if(u-rc<1,error("Contradiction with known faithful unramified class"));
  if(u-rc<=2,print("SHA13_VANISHES_BY_CERTIFIED_RELATIVE_UPPER_BOUND"),print("INCONCLUSIVE"));
};
main();
quit;
