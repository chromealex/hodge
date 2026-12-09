import cypari2,json; pari=cypari2.Pari(); pari.allocatemem(2*10**9)
pari('read("mt2.gp")')
out={}
for line in open('curves.txt'):
    lab,c=line.split()
    info=pari(f'setup({c})')
    v=pari('[E.disc>0, ellglobalred(E)[3], I0, #TS, ellbsd(E), ellanalyticrank(E), matdet(ellheightmatrix(E,ellsaturation(E,ellrank(E)[4],300))), E.omega[1], ellglobalred(E)[4]]')
    r=v[5]; Lr=r[1]
    sha=Lr/2*v[3]**2/(v[6]*v[1]*v[7])  # L''/2! / (Omega Reg Tam) * tors^2  ; Omega = omega[1]*(1 or 2)
    out[lab]=dict(pos=int(v[0]),tam=int(v[1]),I0=int(v[2]),tors=int(v[3]),sha_raw=float(sha),locals=str(v[8]))
    print(lab,out[lab])
json.dump(out,open('data/consts.json','w'))
