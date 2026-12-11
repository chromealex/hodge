read("quat.gp");
print("nrd ideal of O: ", nrdideal(E8));
print("unit index of O: ", unitindex(E8));
x = [1,1,0,0,1,0,0,0]~; print(nrd(x), "  ", nrd(mul(x,x)) == lift(nrd(x)^2));
