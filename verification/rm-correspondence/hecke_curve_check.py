# Is the curve t -> (j1(t), j2(x/t)) a Hecke curve T_N (E1(t) isogenous to E2(x/t) identically)? Test 3 random t, any degree.
import cypari2
pari=cypari2.Pari(); pari.allocatemem(10**9); pari('default(realprecision,90)'); pari('read("isog_big.gp")')
pts={'5/3':'28*sqrt(19)/125','-(3/4)^6':'5*sqrt(193)/64','-1/80^3':'sqrt(1+1/512000)'}
for name,s in pts.items():
    pari('X0=((s)->(s-1)/(s+1))(%s)'%s)
    r=[int(pari('isodeg(J1(%s),J2(X0/(%s)))'%(t,t))) for t in ['0.3137+0.2718*I','-1.21+0.33*I','2.7-0.9*I']]
    print(name,'isogeny degree E1(t)~E2(x0/t) at 3 random t (0 = none):',r)
