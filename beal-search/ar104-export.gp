\\ Export only. No residue arithmetic or branching on denominators.
ar104export()={
  my(pol=sum(k=0,10,5^k*x^(30-3*k)),bb,units,el,f,coeffs);
  if(!polisirreducible(pol),error("Wrong field"));
  bb=bnfinit(pol,1);
  print("AR104_DISC ",bb.disc);
  if(bb.disc!=-675^10*11^27,error("Wrong discriminant"));
  units=bb.fu;
  print("AR104_COUNT ",#units);
  for(ii=1,#units,
    el=units[ii];
    if(type(el)=="t_COL",el=nfbasistoalg(bb.nf,el));
    f=lift(el);
    coeffs=vector(30,j,polcoef(f,j-1));
    print("AR104_UNIT ",ii," ",coeffs);
  );
  print("AR104_EXPORT_COMPLETE");
};
ar104export();
quit();
