e=ellinit(ellfromeqn((x+y+1)^3-125*x*y)); print("j(k=125)=",e.j, "  factor j=", factor(e.j), " cond=", ellglobalred(e)[1]);
e2=ellinit(ellfromeqn((x+y+1)^3-k*x*y)); print("j(k) generic: ", factor(e2.j));
quit
