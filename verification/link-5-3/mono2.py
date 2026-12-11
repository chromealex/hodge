from mono import *
SING=[0,1,-1]
def refine(way):
    pts=[way[0]]
    for a,b in zip(way[:-1],way[1:]):
        cur=a
        while abs(b-cur)>1e-30:
            d=min(abs(cur-s) for s in SING)
            h=min(abs(b-cur), 0.25*d)
            cur=cur+(b-cur)/abs(b-cur)*h if abs(b-cur)>h else b
            pts.append(cur)
    return pts
def loop(c,r,base,via):
    start=c+r*(via[-1]-c)/abs(via[-1]-c) if via else c+r*(base-c)/abs(base-c)
    th0=mp.arg(start-c)
    circ=[c+r*mp.expj(th0+2*mp.pi*k/24) for k in range(1,25)]
    way=[base]+via+[start]+circ+list(reversed(via))+[base]
    return refine(way)
if __name__=='__main__':
    E=pickle.load(open('ExtD.pkl','rb')); P=pickle.load(open('PullD.pkl','rb'))
    base=mp.mpc(0.5,0.3)
    loops={'0':loop(0,mp.mpf('0.3'),base,[]),'1':loop(1,mp.mpf('0.3'),base,[]),
           '-1':loop(-1,mp.mpf('0.3'),base,[mp.mpc(0.5,1.0),mp.mpc(-1,1.0)])}
    res={}
    for name,c in (('E',E),('P',P)):
        ode=ODE(c)
        for k,pts in loops.items():
            res[(name,k)]=monodromy(None,ode,base,pts)
            print(name,k,len(pts),flush=True)
    pickle.dump({k:[[str(v[i,j]) for j in range(v.cols)] for i in range(v.rows)] for k,v in res.items()},open('mono.pkl','wb'))
