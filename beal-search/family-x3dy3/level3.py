# D=3: conductor exponent at 3 of the Frey curve for all (A,Z) mod 3^k, A a 3-unit, both taus; stability under +3^k perturbation.
import cypari2,itertools
pari=cypari2.Pari()
k=5; M=3**k; res={}
for s in (1,2):
    d=3**s; seen=set()
    for A in range(M):
        if A%3==0: continue
        for Z in range(M):
            for tau in (1,-1):
                vals=set()
                for (a,z) in [(A,Z),(A+M,Z),(A,Z+M),(A+2*M,Z+M),(A+M*7,Z+M*5)]:
                    E=pari.ellinit([0,0,0,-3*d*a*z,tau*d*(d*z**3+a**3)])
                    vals.add(int(pari.elllocalred(E,3)[0]))
                seen.add(tuple(sorted(vals)))
    print("s=%d exponents seen at 3 (per class, both taus):"%s, sorted(seen))
