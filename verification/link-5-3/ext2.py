import sympy as sp, pickle
from ore import x, e, indicial, theta_to_D, apply
unk,v=pickle.load(open('L6.pkl','rb'))
th=sp.Symbol('th')
# M4 = sum_j x^j Q_j(theta), Q_j = P_j/theta^2
P={}
for k,(i,j) in enumerate(unk): P[j]=P.get(j,0)+v[k]*th**i
Q={j:sp.cancel(P[j]/th**2) for j in P}
unk4=[];v4=[]
for j in Q:
    pq=sp.Poly(Q[j],th)
    for (i,),cf in pq.terms(): unk4.append((i,j)); v4.append(cf)
p4=theta_to_D(unk4,v4)
pickle.dump(p4,open('M4D.pkl','wb'))
print('M4 lead', sp.factor(p4[4]))
for x0 in (0,1,-1): print('M4 exps',x0, indicial(p4,x0))
# exterior square: y'''' = -(p0 y + p1 y' + p2 y'' + p3 y''')/p4
a=[sp.cancel(-p4[i]/p4[4]) for i in range(4)]
pairs=[(i,j) for i in range(4) for j in range(i+1,4)]
idx={pq:k for k,pq in enumerate(pairs)}
def D(vec):
    # vec: dict pair->coef ; derivative of sum c_ij [i,j]
    out={pq:0 for pq in pairs}
    for (i,j),c in vec.items():
        if c==0: continue
        for (pq,cc) in [((i,j),sp.diff(c,x))]: out[pq]+=cc
        # d[i,j] = [i+1,j]+[i,j+1]
        for (ii,jj) in [(i+1,j),(i,j+1)]:
            terms=[]
            if ii==4: terms=[((k,jj),a[k]) for k in range(4)]
            elif jj==4: terms=[((ii,k),a[k]) for k in range(4)]
            else: terms=[((ii,jj),1)]
            for (u,w),cc in terms:
                if u==w: continue
                if u<w: out[(u,w)]+=c*cc
                else: out[(w,u)]-=c*cc
    return {k:sp.cancel(vv) for k,vv in out.items()}
w={pq:0 for pq in pairs}; w[(0,1)]=1
ws=[w]
for k in range(6): ws.append(D(ws[-1]))
M=sp.Matrix([[ws[k][pq] for pq in pairs] for k in range(6)])  # rows w^(0..5)
# find relation among w^(0..5): solve c0 w0+..+c4 w4 + w5 = 0
A=M[:5,:].T; b=-M[5,:].T
sol=A.gauss_jordan_solve(b)[0]
L5=[sp.factor(s) for s in sol]+[1]
pickle.dump(L5,open('ExtD.pkl','wb'))
print('rank check', (A.row_join(b)).rank())
