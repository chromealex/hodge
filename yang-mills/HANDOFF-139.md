# Stage 139 handoff

Parent 58961464f934087bebfe097bc0a962ee76629043. Scope yang-mills only.

Results: normalized weights w on proper cyclic r-layer windows, sum H_a=actual dimensionless ground-subtracted H in true vacuum. Conditional free min 3, high gap>=3 min w, actual continued P_a,Q_a at fixed lattice. Positive conditional ENERGY defect E_a=Q_a(H_a-3)Q_a; T_w=sum E_a=H-3L-sum P_a(H_a-3)P_a, fixed-lattice bounded analytic perturbation of N=A-3L after unitary vacuum identification; free global kernel P0 rank V/L and complement>=6. Face fusion weights 1/16,3/16, d=-1,1/3, source/target excess (3,3),(11,3). Per window e=ds p+dt q, request k=-d p/e. Weighted minimization sum e|v-k|² has EXACT optimum b=-d/(ds+dt) matching actual global lift (1/6,-1/42) for all weights; minimum d²dt²/(ds+dt)² sum (p-q)²/(ds p+dt q). By orthogonal channel sum and fixed-lattice Schur coefficient, lowest V/L eigenvalues of actual auxiliary T_w = L c(w)t²+O_lattice,w(t³). J=sum (p-q)²/(p+q), J/48<=c<= (1/48+1/784)J, J>=2/r² for proper windows. Flat c=c_flat(1)/r, c_flat(1)=1/24+1/616. Squared tent h=min(j+1,r-j), w=h²/Z, Z>=r³/12, J<=2(r+1)/Z, gives 1/(24r²)<=c_tent<=2/r². New order r^-2 of leading incompatibility, no uniform remainder; conditional free gap 3/Z ~r^-3 and actual retained-energy sum not controlled relative to true winding energy. No global physical gap, weak coupling or continuum result. Independent review open.

Tests: 28/28 exact rational and cyclic allocation/least-squares assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-tapered-energy-defect-test.mjs
    node yang-mills/winding-tapered-energy-defect-cli.mjs coefficient 64 8 tent
    node yang-mills/run-all.mjs

Next: avoid the shrinking conditional window gap using smooth energy cutoffs or a local comparison without whole-window spectral inversion; control actual retained-energy sum and centered complement. Do not equate leading coefficient suppression with a uniform physical gap.
