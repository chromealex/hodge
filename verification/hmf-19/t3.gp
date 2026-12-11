read("quat.gp");
Ord1 = lorder(E8); print(Ord1 == E8);
print(#eltsnorm(Ord1,1), " ", #eltsnorm(Ord1, lift(eps)));
G = gramg(Ord1, 1); print(qfminim(G, 2.0001, , 2)[1..2]);
G = gramg(Ord1, lift(eps)); v = qfminim(G, 2.0001, , 2); print(v[1..2]);
for(k=1,#v[3], print(nrd(v[3][,k])));
