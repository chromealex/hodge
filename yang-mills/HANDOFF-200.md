# Stage 200 handoff

Parent 05194d4588544ff928f4944560f9aeff24910fdb. Full orbit kinetic Kbar(U,V)=int dg exp(beta sum g_x dot O_e g_y), O_e q=U_e q V_e^-1. Expand edge strand occupations n_e and pair all even degrees d_x via exact S3 moment denominator 4*6*...*(d_x+2). Circuits contract to trace of L(U_l)R(V_l^-1)=4s(U_l)s(V_l). Positive universal identity weights W=prod beta^n/n! prod moment denominators^-1 *4^#circuits, normalized Z0=Kbar(I,I); absolute convergence by ferromagnetic expansion. Exact Kbar/Z0=E F_L(U)F_L(V), F=prod loop scalar traces, signed offdiagonal factors, not positive physical posterior. Diagonal maximum iff all closed holonomies central for beta>0, simple cycles suffice. Simple cycle p length ell: mark one circuit and delete strands, insert using n_e+1 label slots; factorial cancels, moment ratio prod(4+d_x)^-1, loop factor4. E N_p=E R, R=4beta^ell prod(4+d_x)^-1. E N_p(N_p-1)=E N_p R<=4(beta/4)^ell E N_p. E d_x<=6beta from edge coupling derivative; Jensen gives E N_p>=4beta^ell/(4+6beta)^ell. Presence >=c_ell=mean lower/[1+4(beta/4)^ell]. Diagonal ratio<=1-c_ell(1-s(U_p)^2), volume-free at fixed ell, polynomially weak at large beta. At identity exact negative log diagonal Hessian=2E sum circuit signed current norms² >=8beta^4/(4+6beta)^4 sum plaquette curl². Not transverse mass or physical gap; w,h retained in actual transfer. No collective neutral lower, scale, continuum or global gates closed. Independent review needed.

Tests 14/14 exact rational and geometry diagnostics in JS isolate with identical emitted functions. Full Node runner and CLI not executed; no Wilson integral, actual spectral computation or independent verification.

Run:
    node yang-mills/continuum-full-orbit-loop-kernel-test.mjs
    node yang-mills/continuum-full-orbit-loop-kernel-cli.mjs 100 1 4 1 4
    node yang-mills/run-all.mjs
