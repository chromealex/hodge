# Подтверждение кандидатов прямым счётом до P2: python3 confirm.py CAND P2 OUT
import sys, multiprocessing as mp, os
CF,P2,OUT=sys.argv[1],int(sys.argv[2]),sys.argv[3]; D=os.path.dirname(os.path.abspath(__file__))+'/'
pari=None
def init():
    global pari; import cypari2; pari=cypari2.Pari(); pari.allocatemem(4*10**8); pari(f'read("{D}scan.gp")')
def work(c):
    k,kind,z=c
    deg=5 if k<=14 else 4
    if kind=='tab': r=pari(f'stat(fam({k}),{deg},{z},127,{P2})')
    else: r=pari(f'stats(fam({k}),{z},127,{P2})')
    return k,kind,z,int(r[0]),int(r[1])
if __name__=='__main__':
    C=[]; seen=set()
    for l in open(CF):
        if l.startswith('#'): continue
        k,kind,z=l.split()[:3]; key=(int(k),kind,z)
        if key not in seen: seen.add(key); C.append(key)
    with mp.Pool(4,initializer=init) as P, open(OUT,'w') as f:
        for k,kind,z,g,t in P.imap_unordered(work,C):
            f.write(f'{k} {kind} {z} {g}/{t}\n'); f.flush()
