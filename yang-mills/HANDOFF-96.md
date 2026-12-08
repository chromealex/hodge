# Stage 96 handoff
Parent 658b4b01687f0a0d0e82b2783c0b24f6d56a1817. Scope yang-mills only.
Results: actual good-exterior pair angle <=min(1,beta/max(3,beta(4-d)-3)) using tilted Poincare on both coordinates; bad if one of five-staple sums length <5-d. Stage53 probability <=min(1,10 exp[-(7beta d/160-24 B_ent)_+]); joint witness bound with multiplicity72. Exact anticommutator energy error (1-rho_good) M_D(Q_e+Q_f), bounded absolutely for bounded oscillation, no relative collective bound. New invariant obstruction: exterior return Wilson loops at Stage95 frustrated pair witness reduce to centered coordinate sum, eigenvalue 1-m for Q_e+Q_f, anti=-m energy. Localize by invariant exterior neighborhood (positive probability) to prove global centered invariant pair coefficient >=m>=max(0,1-3/(2beta)) ->1. No control of other-link localization cost; no obstruction to all collective methods or physical gap. Scalar-weight uniform angle route now obstructed also on invariant subspace with Stage94/95 order of limits. Tests 18/18 JS and emitted replay 18/18; prior 1871 reported functions. Combined Node runner not executed here, last user confirmation Stage68. Independent analytic review open; finite tests not Wilson spectra.
Next: seek actual relative exceptional-energy bound involving surrounding updates or a different collective mechanism; do not treat rare-event probabilities as operator bounds. Physical scale and continuum construction open.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/exceptional-pair-energy-cli.mjs audit
    node yang-mills/exceptional-pair-energy-cli.mjs angle 100 1 1 2
    node yang-mills/exceptional-pair-energy-cli.mjs probability 100000 1 1 1 4 4 4 4
