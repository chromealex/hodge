from lfun import *
import sys
p=int(sys.argv[1]); c=sys.argv[2]; w=sys.argv[3]
A=f"(s*({w})^2-1-({c})^2)"; B=f"({c})^2"
A1=f"s^2*{A}"; B1=f"s^3*{B}"
for (a,b,name) in [(A,B,'E0'),(A1,B1,'E0^(s)')]:
    bad,Ai,Bi=bad_places(a,b,p,2)
    cond=sum(d*f for (_,d,k,f) in bad if f)
    print(name, [(str(pi).replace('Mod(1, %d)*'%p,''),k) for pi,d,k,f in bad], 'deg L', cond-4)
