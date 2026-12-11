import sys,cypari2
pari=cypari2.Pari(); pari.allocatemem(8*10**9)
pari('DD=2; EPS=y-1; KEXP=2; R3=2;')
pari('read("paramD2.gp")'); pari('read("sample3.gp")')
pari('i2=0; for(i=1,#PL, if(PL[i][1].p==2, i2=i)); S=IMG[i2]; v0=vector(#S, j, S[,j]~); V=sample3(PL[i2], 200000, v0); M=matrix(#V[1],#V,i,j,V[j][i]); IMG2=matimage(M); print("IMG2 rank ", matrank(IMG2)); write("img2-D2-j8.txt", lift(IMG2));')
