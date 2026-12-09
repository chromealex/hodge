# Параллельный драйвер (cypari2): python3 run_local.py NB NP HS P1 P2 GMIN OUT
import sys, multiprocessing as mp
NB,NP,HS,P1,P2,GMIN=map(int,sys.argv[1:7]); OUT=sys.argv[7]
D='/home/user/hodge/verification/hodge-points/' if len(sys.argv)<9 else sys.argv[8]
def work(k):
    import cypari2; pari=cypari2.Pari(); pari.allocatemem(5*10**8)
    pari(f'read("{D}scan.gp")'); pari(f'read("{D}points.gp")')
    pari(f'ZL=pts({NB},{NP},{HS})')
    r=pari(f'scanfam({k},ZL,{P1},{P2},{GMIN})')
    return k, str(pari(f'famname({k})')), int(pari('#ZL')), [(str(x[0]), int(x[1][0]), int(x[1][1])) for x in r]
if __name__=='__main__':
    with mp.Pool(4) as P, open(OUT,'w') as f:
        for k,name,n,res in P.imap_unordered(work, range(1,29)):
            f.write(f'{name} points={n} hits={len(res)}\n')
            for z,g,t in res: f.write(f'   z={z}  {g}/{t}\n')
            f.flush(); print(name, len(res), flush=True)
