# Stage 216 handoff

Parent e1e240cd55d70fbad0f41de62cf233a91690b106. Actual finite spatial SU2 Wilson periods>=4, beta>=0. A=xy and B=xz plaquettes at common root, W=z winding. Q1=A,Q2=B,Q3=AB, imaginary columns U, G=U^T U, det G=|Im A cross Im B|^4. D_ij=s(Q_i W Q_j W^-1) zero-net-winding (support may wind), K_ij=a_i a_j-D_ij=U^T Ad_W U. Nondegenerate: s(W)^2=(1+tr(G^-1 K))/4, R reconstructible given A,B, W up to sign. Two private x edges at (0,1,0),(0,0,1) independent tilted Haar given actual exterior; anchor density upper D_beta=16(1+6beta)^2. Haar two-plane projection uniform disk; split |Im A|<=sqrt eta or Im B projection perpendicular A<=sqrt eta gives conditional bad frame p=min(1,2D_beta eta). Physical band bad mass<=p/r by Stage164 compression. F_tau=clip[(1+tr((G+tau I)^-1 K))/4]; good inverse min eig>=eta^4/9, error<=27tau/(4eta^4); actual band squared multiplier error<=min(1,min(1,error)^2+p/r). Separate selected z winding links except first, anchors exterior measurable; Stage104 innovation over A,B: u=e^[-(Lz-1)/(4beta+2)], v<=64u² when u<=1/64. J nested conditional projection onto A,B,dressed traces minus anchors; equals additional even bare W innovation, ||J E_r||²<=v/r². Geometric reconstruction not physical low-band retention; raw anchor degeneracy small but flowed anchor/basin unknown. No centered collective contraction, physical gap or continuum gates closed. Independent review required.

11/11 finite exact rational and geometry diagnostics evaluated in JS isolate with identical emitted functions. Full Node runner and CLI not executed; no Wilson integral, actual physical spectral computation or independent verification.

Run:
    node yang-mills/continuum-neutral-holonomy-anchor-test.mjs
    node yang-mills/continuum-neutral-holonomy-anchor-cli.mjs 100 1 100000 1 2 1 1000000000000 1 1000000000000000000000000000000000000000000000000000000000000
    node yang-mills/run-all.mjs
