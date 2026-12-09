import cypari2, json; P=cypari2.Pari(); P.allocatemem(400*10**6)
P('read("fast_u.gp")'); ref=json.load(open('u_split_3000.json')); bad=0
for p in [17,31,59,61,67,71,73,107,1009,2003,2969]:
    if str(p) in ref:
        u=int(P(f'uQ({p})')); bad+= u!=ref[str(p)][0]; print(p,u,ref[str(p)][0])
print('bad',bad)
