read("uq.gp");
d=39*y^2+170*y;
{for(i=1,#E,my(e=E[i]);if(e[1]==e[2]^2&&e[1]<=#UQ, print(e[2]," ",qch(d,e[2],e[2])*e[4]," UQ ",UQ[e[1]])));}
