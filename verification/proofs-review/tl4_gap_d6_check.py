from itertools import product
M=lambda d:[e for e in product(range(5),repeat=6) if sum(e)==d]
M6=M(6); M12=M(12); M11=M(11)
div=lambda a,b: all(x<=y for x,y in zip(a,b))
S6=lambda a: frozenset(m for m in M6 if div(m,a))
print(len(M6),len(M12),len(M11))
c1=min(len(S6(a)) for a in M12 if sorted(a)!=[0,0,0,4,4,4])
al=(4,4,4,0,0,0); s=S6(al)
c2=min(len(s|S6(b)) for b in M11 if not div(b,al))
print("case1 min",c1,"plane",len(s),"case2 min",c2)
