import pickle, sys, itertools
from fractions import Fraction
P=2**61-1
def ratrec(a):
    # rational reconstruction
    r0,r1=P,a%P; s0,s1=0,1
    while r1*r1*2>P: q=r0//r1; r0,r1=r1,r0-q*r1; s0,s1=s1,s0-q*s1
    if s1==0: return None
    f=Fraction(r1,s1); return f if (f.numerator*pow(f.denominator,-1,P)-a)%P==0 else None
FAMS={'G13':([6],46656,['729/15625','-729/4096','-1/512000']),'G12':([3,4],6912,['-1/48','-27/16','16/27']),'G1':([2,5],12500,['-3125/256']),
 'G10':([2,2,4],4096,['1/16']),'G9':([2,2,2,3],1728,['27/64','-27']),'G3':([2,2,2,2,2],1024,['-1/4','-4','-1/1024','-1024','-1'])}
R=sys.argv[1]
reps,res=pickle.load(open('symblocks_R%s.pkl'%R,'rb'))
for fam,(sizes,C,targ) in FAMS.items():
    T={Fraction(t) for t in targ}; vals={}
    for gi in range(len(reps)):
        lists=[res.get((gi,n),[]) for n in sizes]
        if any(not l for l in lists): continue
        for combo in itertools.product(*lists):
            # distinct orbits for identical blocks not required, but skip identical repeats ordering
            s=[0]*10
            for ol,co in combo:
                for v in ol:
                    for i in range(10): s[i]+=v[i]
            if any(s): continue
            c=1
            for ol,co in combo:
                for x in co: c=c*x%P
            f=ratrec(c); z=f*C if f is not None else None
            vals.setdefault(z,0); vals[z]+=1
    hit=[z for z in vals if z in T]
    print(fam,'distinct z:',sorted((str(z),n) for z,n in vals.items())[:40],' TARGET HITS:',hit)
