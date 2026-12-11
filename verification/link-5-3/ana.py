import pickle, mpmath as mp
mp.mp.dps=50
R=pickle.load(open('mono.pkl','rb'))
M={k:mp.matrix([[mp.mpmathify(s) for s in row] for row in v]) for k,v in R.items()}
for k,m in M.items():
    ev=mp.eig(m)[0]
    print(k,[mp.nstr(e,8) for e in ev])
