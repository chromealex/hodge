import pickle, mpmath as mp
mp.mp.dps=50
R=pickle.load(open('mono.pkl','rb'))
M={k:mp.matrix([[mp.mpmathify(s) for s in row] for row in v]) for k,v in R.items()}
I5=mp.eye(5)
for s in ('E','P'): print(s,'|M(-1)-I|',mp.nstr(mp.mnorm(M[(s,'-1')]-I5,1),5))
# unknown T 25 entries: M_P T - T M_E = 0 for loops 0,1
rows=[]
for k in ('0','1'):
    A=M[('P',k)]; B=M[('E',k)]
    for i in range(5):
        for j in range(5):
            row=[mp.mpc(0)]*25
            for l in range(5):
                row[l*5+j]+=A[i,l]      # (A T)_{ij} = sum_l A_il T_lj
                row[i*5+l]-=B[l,j]      # (T B)_{ij} = sum_l T_il B_lj
            rows.append(row)
Mat=mp.matrix(rows)
U,S,V=mp.svd_c(Mat)
print('singular values (smallest):',[mp.nstr(S[i],5) for i in range(len(S)-5,len(S))])
