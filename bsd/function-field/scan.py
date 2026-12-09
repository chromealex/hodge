from lfun import *
import sys, random
p=int(sys.argv[1]); seed=int(sys.argv[2]); random.seed(seed)
for trial in range(int(sys.argv[3])):
    cc=[random.randrange(p) for _ in range(4)]; ww=[random.randrange(p) for _ in range(3)]
    if cc[3]==0 or cc[0]==0 or ww[2]==0: continue
    c=f"Polrev({cc},s)"; w=f"Polrev({ww},s)"
    A=f"(s*({w})^2-1-({c})^2)"; B=f"({c})^2"
    out=[]
    try:
      for (a,b) in [(f"s^2*{A}",f"s^3*{B}"),(A,B)]:
        bad,_,_=bad_places(a,b,p,2)
        if any(k=='nonmin' for _,_,k,_ in bad): raise Exception('nonmin')
        res,bad,N=Lpoly(a,b,p,2,verbose=False)
        out.append([(N,ord_at(L,p)) for e,L in res.items()])
    except Exception as ex:
        print(cc,ww,'skip',ex,flush=True); continue
    print('c=',cc,'w=',ww,'twist,E0 (degL,ord):',out,flush=True)
