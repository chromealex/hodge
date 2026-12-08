# Stage 210 handoff

Parent d813f1008ef8f78d1256f2ed367d93e7a80e6808. Actual exact spatial SU2 Wilson flow (no beta in time), even b>=32, each period multiple b >=2b. Stage163 stationary flux theta=2pi/b², periodic gauge exp(theta b x J) shifts U_x to exp(theta(y-b)J). R=b/2, hat a_y=max(0,1-|y-b|/R), supported away from seam. Product geodesic x=cos(t a)A_y+sin(t a)K, y=exp(t a L), L=JK, z unchanged, independent x,z. Norm²=2LxLz S0. Exact affected xy face Hess H=cos(theta)(a²+d²)-2ad+4B² sin phi_y sin phi_next+4B(sin phi_y d-sin phi_next a), d=a_next,B=a. Direct rational quaternion second jets check. Angles <=1/4, delta sin>=15theta/16, sin phi_y(d-a)<=0, mixed<=-15theta a²/4. S0=(2R²+1)/(3R), D0=2/R, M2=(R^4-1)/(15R), M2/S0<=R²/10. Gradient ratio<=2theta; rotation ratio<=theta(pi/5+4pi/b)<=13theta/10. Sum H<=-theta S0/4, Rayleigh<=-theta/8=-pi/(4b²). Gauge tangent Hess kernel at critical, negative direction non-gauge. Exact linearized flow at fixed stationary field expands along negative eigenmode >=exp(pi t/(4b²)), at t=c b² fixed lower exp(pi c/4). No nonlinear uniform escape or actual Wilson probability/retention bound; does not show generic smoothing regularity or physical mass gap. Next need actual statistical control of long-flow preimages, not another deterministic estimate alone. All six gates open. Independent review needed.

14/14 new exact rational/geometry diagnostics in JS isolate with identical emitted functions. Full Node runner and CLI not executed; no Wilson integral, actual spectral computation or independent verification.

Run:
    node yang-mills/continuum-rg-flux-instability-test.mjs
    node yang-mills/continuum-rg-flux-instability-cli.mjs 32 1 1
    node yang-mills/run-all.mjs
