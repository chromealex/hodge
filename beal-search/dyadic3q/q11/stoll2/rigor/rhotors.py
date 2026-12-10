exec(open('lat2.py').read())
T=[[0,0,0,0,0,0,1,0,0,0,1,2,0,1,0,0,0,0,1,0,0,0,1,1,0,1,1,2],
   [0,0,0,0,0,0,0,0,0,0,2,1,2,0,2,1,0,0,2,0,0,0,0,2,0,1,2,0],
   [0,0,0,0,0,0,2,0,0,0,0,0,1,2,1,2,0,0,0,0,0,0,2,0,0,1,0,1]]
for t in T:
    c=coords12(t); print('torsion coords', c, ' rho(t)=', c*rho, ' in kerrho:', c in kerrho)
print('ker rho basis', kerrho.basis())
