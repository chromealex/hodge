# Reviewer check of AR142 finite claims: special fibre W^2=Z^11-Z over F121 has 232 points,
# c_X values, r_Xj distinct, first jet row, and unit leading minors 8,7,9,8,1,3,7,8,3.
p=11
# F121 = F11[w]/(w^2+w+1), elements (u,v)=u+v w
def mul(a,b):
    u1,v1=a; u2,v2=b
    # w^2 = -w-1
    return ((u1*u2 - v1*v2)%p, (u1*v2+u2*v1 - v1*v2)%p)
def add(a,b): return ((a[0]+b[0])%p,(a[1]+b[1])%p)
def pw(a,n):
    r=(1,0)
    for _ in range(n): r=mul(r,a)
    return r
def inv(a):
    return pw(a,121-2)
F=[(u,v) for u in range(p) for v in range(p)]
sq={}
for a in F:
    s=mul(a,a); sq[s]=sq.get(s,0)+1
cnt=1  # infinity (odd degree)
for Z in F:
    rhs=add(pw(Z,11),((-Z[0])%p,(-Z[1])%p))
    cnt+=sq.get(rhs,0)
print("points W^2=Z^11-Z over F121:", cnt, "expected 232")
# c_X and r_Xj for X=3 (linear) and X=3w (quadratic)
def cX(X):
    e=add(add((1,0),mul((-4%p,0),X)),mul((2,0),mul(X,X)))
    num=mul((3,0),mul(e,X)); d=add(X,(-2%p,0)); return mul(num,inv(mul(d,d)))
def r(X,j):
    d=add(X,(-2%p,0)); t=add((-4%p,0),mul((-3%p,0),inv(d))); return mul(((j+1)%p,0),t)
for X in [(3,0),(0,3),mul((0,3),(0,3))]:
    print("X",X,"c_X",cX(X),"r",[r(X,j) for j in range(5)])
fact=[1]
for n in range(1,12): fact.append(fact[-1]*n%p)
rows=[]
for n in range(9):
    row=[]
    for X in [(3,0),(0,3)]:
        for j in range(5):
            val=mul(cX(X),mul(pw(r(X,j),n),(pow(fact[n+1],p-2,p),0)))
            if X==(3,0): row.append(val[0])
            else: row+= [val[0],val[1]]
    rows.append(row)
print("row1",rows[0])
def det(M):
    M=[r[:] for r in M]; n=len(M); d=1
    for i in range(n):
        piv=next((k for k in range(i,n) if M[k][i]%p),None)
        if piv is None: return 0
        if piv!=i: M[i],M[piv]=M[piv],M[i]; d=-d
        d=d*M[i][i]%p; iv=pow(M[i][i],p-2,p)
        for k in range(i+1,n):
            f=M[k][i]*iv%p
            M[k]=[(M[k][c]-f*M[i][c])%p for c in range(n)]
    return d%p
print("leading minors", [det([rows[i][:k] for i in range(k)]) for k in range(1,10)], "claimed [8,7,9,8,1,3,7,8,3]")
# AR142 sec.4 flag rows (linear block only) = rows n=0..4 restricted to first 5 coords
print("flag rows (linear block):", [rows[i][:5] for i in range(5)])
