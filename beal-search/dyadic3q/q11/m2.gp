mm(A,B)=[red(A[1]*B[1]+DD*A[2]*B[2]), red(A[1]*B[2]+A[2]*B[1])];
mi(A)=my(n=A[1]^2-DD*A[2]^2); [red(A[1]/n), red(-A[2]/n)];
mpw(A,e)=my(R=[Mod(1,PH),Mod(0,PH)], B=A); while(e, if(e%2, R=mm(R,B)); B=mm(B,B); e=e\2); R;
