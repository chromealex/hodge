import json, sys
from multiprocessing import Pool
from dtheta import run
pairs=json.load(open('pairsF.json'))
def f(pq): return run(*pq,flip=True)
if __name__=='__main__':
    with Pool(2) as P: out=list(P.map(f,pairs))
    json.dump(out,open('trowsF.json','w'))
