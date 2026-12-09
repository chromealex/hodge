E1=ellinit([0,0,0,-1,0]); [M,xp]=msfromell(E1,1);
v0=mseval(M,xp,[oo,0]); print("v_inf_to_0 ", v0);
{
tab=List();
for(c=0,31,for(d=0,31, if(gcd([c,d,32])==1,
  cc=if(c==0,32,c); dd=d; k=0; while(gcd(cc,dd+32*k)!=1, k++); dd=dd+32*k;
  [u,w,h]=gcdext(dd,cc); g=[u,-w;cc,dd];
  if(matdet(g)!=1,error("det"));
  listput(tab,[c,d,mseval(M,xp,g)/v0]))));
print("n ",#tab); f=fileopen("tab32.txt","w"); for(i=1,#tab,filewrite(f, Str(tab[i][1]," ",tab[i][2]," ",tab[i][3]))); fileclose(f);
}
