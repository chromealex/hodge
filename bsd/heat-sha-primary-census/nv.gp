E=ellinit([0,0,0,-1156,0]); Om=2*E.omega[1];
foreach([5,13,29,37],m, Et=ellinit(elltwist(E,m)); print(m," ", sqrt(m)*lfun(Et,1)/Om))
