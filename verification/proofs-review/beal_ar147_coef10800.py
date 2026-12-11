import cypari2, time, pickle
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
t=time.time()
mf=pari.mfinit([10800,2],0); print('mfinit',time.time()-t,flush=True)
sp=pari.mfsplit(mf); vecs=sp[0]; pols=sp[1]; print('split',time.time()-t,len(vecs),flush=True)
PR=[7,13,17,19,23,67,89,199,263,1123]
M=pari.mfcoefs(mf,1123); print('coefs space',time.time()-t,flush=True)
out=[]
for k in range(len(vecs)):
    v=vecs[k]; P=pols[k]
    row=[]
    for l in PR:
        s=sum(v[i]*M[l,i] for i in range(len(v)))
        s=pari.Mod(pari.lift(s) if pari.type(s)=='t_POLMOD' else s, P) if pari.poldegree(P)>1 else s
        row.append(str(s))
    # normalize: eigenform a_1 must be 1
    a1=sum(v[i]*M[1,i] for i in range(len(v)))
    out.append((str(P), row, str(a1)))
pickle.dump(out,open('/tmp/ar/coef10800.pkl','wb')); print('done',time.time()-t, 'a1 set', set(o[2] for o in out))
