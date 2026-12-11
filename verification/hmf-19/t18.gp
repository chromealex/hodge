read("quat.gp"); read("classes.gp"); read("brandt.gp"); read("weight.gp"); read("hecke.gp");
C = classset(E8, 19/12, 30);
Bs = heckesetup(C, 1, 2); sp = splitprimes(5);
T = heckemat(C, E8, 1, 2, sp[1][1], sp[1][3]);
print(precision(norml2(T*Bs),10));
for(i=1,6, for(j=1,6, my(blk=T[(i-1)*3+1..i*3,(j-1)*3+1..j*3]); if(norml2(blk)>1e-10, print(i," ",j," ",precision(blk,6)))));
