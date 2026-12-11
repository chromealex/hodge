import sys
n=int(sys.argv[1]); R=float(sys.argv[2]) if len(sys.argv)>2 else n-1
L=[]
L.append("constants\n  m = 1/%d;\n"%n)
L.append("variables")
vs=[]
for i in range(n-1):
    if i==n-2:
        L.append("  x%d in [0.5,%g];"%(i,R)); vs.append("x%d"%i)
    else:
        L.append("  x%d in [%g,%g];"%(i,-R,R)); L.append("  y%d in [%g,%g];"%(i,-R,R))
L.append("")
# body n-1 from COM; y_{n-2}=0
def X(i): return "x%d"%i if i<n-1 else "(-("+"+".join("x%d"%k for k in range(n-1))+"))"
def Y(i):
    if i==n-2: return "0"
    if i<n-1: return "y%d"%i
    return "(-("+"+".join("y%d"%k for k in range(n-1) if k!=n-2)+"))"
L.append("function r3(dx,dy)\n  return (dx^2+dy^2)^(3/2);\nend\n")
L.append("constraints")
for i in range(n-1):
    for c,F in (("x",X),("y",Y)):
        if c=="y" and i==n-2: continue
        terms=["m*(%s-%s)/r3(%s-%s,%s-%s)"%(F(i),F(j),X(i),X(j),Y(i),Y(j)) for j in range(n) if j!=i]
        L.append("  %s = %s;"%(F(i)," + ".join(terms)))
# symmetry-breaking inequalities (as in Moczurad–Zgliczynski distanceTest)
L.append("  y0 >= 0;")
for i in range(n):
    if i!=n-2: L.append("  %s^2+%s^2 <= x%d^2;"%(X(i),Y(i),n-2))
for i in range(1,n):
    L.append("  x0 <= %s;"%X(i))
if n>3:
    for i in range(n):
        if i!=1 and i!=n-2: L.append("  y1 <= %s;"%Y(i))
# ordering x2>=x3>=...>=x_{n-3}>=x_{n-1}
idx=list(range(2,n-2))+[n-1]
for a,b in zip(idx,idx[1:]):
    L.append("  %s >= %s;"%(X(a),X(b)))
L.append("end")
print("\n".join(L))
