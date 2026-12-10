# Reviewer check of AR141 finite data (elementary facts only), PARI via cypari2
import cypari2; P=cypari2.Pari()
data={15540823:dict(X=(8760388,9754164,12567094),J=906495204856057633108583851234014208,g=3,z11=1822699,z3=14731176),
      20789407:dict(X=(1092544,4637283,15059580),J=3878098172507398622091087393818063872,g=7,z11=6491247,z3=11093061)}
for p,d in data.items():
    ok=[bool(P.isprime(p)), (p-1)%66==0]
    ok.append(all((x**3-5)%p==0 for x in d['X']) and len(set(d['X']))==3)
    ok.append(int(P.znorder(P.Mod(d['g'],p)))==p-1)
    ok.append(pow(d['z11'],11,p)==1 and d['z11']!=1); ok.append(pow(d['z3'],3,p)==1 and d['z3']!=1)
    ok.append(pow(2,(p-1)//11,p)==1)
    # e/4 = (1-4X+2X^2)/4 eleventh power in each component
    for x in d['X']:
        e=(1-4*x+2*x*x)*pow(4,-1,p)%p; ok.append(pow(e,(p-1)//11,p)==1)
    v=int(P.valuation(d['J'],11)); 
    # Weil bound for genus 5 over F_p: (sqrt p -1)^10 <= #J <= (sqrt p +1)^10
    import math; s=math.isqrt(p)
    ok.append((s-1)**10 <= d['J'] <= (s+2)**10)
    print(p, ok, 'v11=',v, P.factor(d['J']))
