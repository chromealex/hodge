import cypari2; pari=cypari2.Pari(); pari.allocatemem(2*10**9)
def run(D,p,P,Q):
    E=pari.ellinit([0,0,0,-D*D,0])
    P=[pari(x) for x in P]; Q=[pari(x) for x in Q]
    assert pari.ellisoncurve(E,P) and pari.ellisoncurve(E,Q)
    M=pari.ellpadicheightmatrix(E,p,6,[P,Q])
    # returns [M1,M2] for ordinary? take first component
    print(D,p,M)
    return M
run(34,5,['306/8','6936/64'],['850/9','69360/81'])
run(210,13,['210*5/2','210^2/4'],['210*6','210^2'])
