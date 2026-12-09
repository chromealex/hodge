# Таблицы «лишних корней» по всем t mod p (идея BKSZ: поиск над F_p), затем быстрый отбор рациональных точек любой высоты.
# python3 tables.py PMAX OUTDIR   -> OUTDIR/tab_k.npy (k=1..28): массив [nprimes, pmax] из {0,1,2}: 0 нет, 1 есть, 2 плохая
import sys, numpy as np, cypari2, multiprocessing as mp, os
PMAX=int(sys.argv[1]); OUT=sys.argv[2]; D=os.path.dirname(os.path.abspath(__file__))+'/'
def work(k):
    pari=cypari2.Pari(); pari.allocatemem(4*10**8)
    pari(f'read("{D}scan.gp")'); pari(f'H=fam({k})')
    deg=5 if k<=14 else 4
    primes=[int(p) for p in pari(f'primes([7,{PMAX}])')]
    T=np.full((len(primes),PMAX+1),2,dtype=np.int8); S=np.full((len(primes),PMAX+1),2,dtype=np.int8)
    for i,p in enumerate(primes):
        for t in range(2,p):
            c=int(pari(f'cnt(H,{deg},{t},{p})'))
            if c<0: continue
            T[i,t]= 1 if c>=(3 if deg==5 else 4) else 0
            if deg==4: S[i,t]=int(pari(f'redZ(H,{t},{p})'))
    np.save(f'{OUT}/tab_{k}.npy',T); np.save(f'{OUT}/spl_{k}.npy',S)
    return k
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    with mp.Pool(4) as P:
        for k in P.imap_unordered(work, range(1,29)): print('done',k,flush=True)
