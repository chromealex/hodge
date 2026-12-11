import cypari2, collections
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
cnt=collections.Counter(); ex={}
for k in range(1,16):
    a=2**k
    for x in range(-401,402,2):
        b=-x; c=a**3+b**3
        if c==0: continue
        E=pari.ellinit([0,0,0,3*a*b,b**3-a**3])
        N=int(pari.ellglobalred(E)[0])
        v2=0
        while N%2==0: N//=2; v2+=1
        v3=0
        while N%3==0: N//=3; v3+=1
        key=(v2,v3,k%2, (c%9==0)) 
        cnt[(v2,v3)]+=1; ex.setdefault((v2,v3),(k,x))
print(cnt); print(ex)
