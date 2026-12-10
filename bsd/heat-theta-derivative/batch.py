import json, sys
from multiprocessing import Pool
from dtheta import run
pairs=json.load(open(sys.argv[1]))
def f(pq):
    try: return run(*pq)
    except Exception as e: return {'p':pq[0],'q':pq[1],'error':repr(e)}
if __name__=='__main__':
    with Pool(4) as P:
        out=[]
        for r in P.imap_unordered(f,pairs):
            out.append(r); print(r['p'],r['q'],r.get('res',r.get('error')),flush=True)
    json.dump(out,open(sys.argv[2],'w'))
