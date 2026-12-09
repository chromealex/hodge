E=ellinit([0,0,0,-1156,0]); P=[[-16,120],[-2,48]]; E1=ellinit([0,0,0,-1,0]);
foreach([5,13,29,37,41,53,61],p, R=ellpadicregulator(E,p,8,P); b=ellpadicbsd(E1,p,5,136); print(p," vReg=",valuation(R,p)," bsdtwist=",b, " ratio unit? ", valuation(b[2],p)-valuation(R,p)))
