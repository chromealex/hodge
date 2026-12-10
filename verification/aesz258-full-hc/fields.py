import cypari2; pari=cypari2.Pari()
res={17: (-108, 6086), 41: (84, -69290), 73: (132, -438730), 89: (-540, 1236566), 97: (-140, -865434), 113: (1764, 2336614)}
for p,(a,c) in res.items():
    P=pari(f"x^4-({a})*x^3+({c})*x^2-({p**3*a})*x+{p**6}")
    irr=pari.polisirreducible(P)
    R=pari(f"polresultant({P}, subst({P},x,x*y), x)")  # poly in y whose roots are ratios
    R=pari(f"subst({R},y,x)")
    fa=pari.factor(R)
    cyc=[str(f) for f in fa[0] if pari.poliscyclo(f)]
    s=f"{p}: irreducible={irr} cyclotomic factors of ratio-poly={cyc}"
    if irr:
        s+=f" polredabs={pari.polredabs(P)} disc(field)={pari.nfdisc(P)}"
    print(s)
