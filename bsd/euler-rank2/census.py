# usage: python3 census.py label coeffs [twist_base D] MMAX
import cypari2,sys,json,time; pari=cypari2.Pari(); pari.allocatemem(3*10**9)
pari('read("mt2.gp")')
lab=sys.argv[1]; coeffs=sys.argv[2]; MMAX=int(sys.argv[-1])
if len(sys.argv)==6: pari(f'TW=[{sys.argv[3]},{sys.argv[4]}]')
info=[str(x) for x in pari(f'setup({coeffs})')]; cal=[str(x) for x in pari('calib()')]
rows=[]; t0=time.time()
for m in pari(f'primes([5,{MMAX}])'):
    m=int(m)
    if int(pari(f'NE%{m}'))==0: continue
    try: r=[int(x) for x in pari(f'mt2({m})')]
    except Exception as e: rows.append({'m':m,'err':str(e)[:100]}); continue
    m_,N,s0,s1,xt,R,I,card,img=r
    rows.append(dict(m=m,N=N,s0=s0,s1=s1,xt=xt,R=R,I=I,card=card,img=img,j=card//img))
json.dump(dict(label=lab,coeffs=coeffs,info=info,calib=cal,rows=rows,secs=time.time()-t0),open(f'data/{lab}.json','w'))
print(lab,info,cal,len(rows),'rows',round(time.time()-t0,1),'s')
