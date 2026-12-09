# HANDOFF-AR57 — Certified fixed-field batches and cache

Base 33fd0541b9e3ffc52d3a482d918c6624caf70739. New ar57-batch.gp retains the AR56 certificate format, moves bnfinit to ar57prepare, and makes ar57batch validate field metadata/radical embeddings and run full bnfcertify once per batch. For each q it computes only q-dependent residue data and exports a separate AR56 block. Optional binary context cache written via writebin; on reload use read and ar57batch, which **recertifies** the loaded BNF once (never trust a stored certified flag). Use a fresh cache path because writebin appends; keep cache local to same GP version/architecture. PARI binary format is not a permanent archive. Reference: https://pari.math.u-bordeaux.fr/dochtml/ref/General_number_fields.html and https://pari.math.u-bordeaux.fr/dochtml/ref-stable/Programming_in_GP__other_specific_functions.html (official docs checked).

New verifyAR57.mjs independently replays all linear blocks, validates q order, core identity, one certification marker, complete batch summary, and rejects GP errors and missing/inconsistent rows. JS selftest {"status":"PASS","syntheticBatches":1,"syntheticRows":152,"mutationsRejected":8} evaluated in this session, not a separate Node process. Synthetic data only. PASS_BATCH_LINEAR_ONLY is not arithmetic verification. GP batch and cache not run in this environment; timings and speedup not measured. No new exclusion, no new proof candidate. Prior q=7,11 user-reported AR55 results unchanged. Existing BNF jobs untouched.

Run from repository root:
  node beal-search/verifyAR57.mjs --selftest
  gp -q -s 512M
  read("beal-search/ar57-batch.gp");
  ctx=ar57prepare(2,3,3,5);
  ar57batch(ctx,[7,11],""); 
Capture complete output and replay with node beal-search/verifyAR57.mjs <log>. To save use a new filename in place of ""; to reuse across sessions ctx=read("path-to-cache"); ar57batch(ctx,[13,17],"");. No need to recalculate BNF within a batch. For comparison q=7,11 should match AR55 counts if GP runs successfully.

Next AR58: extend actual virtual-unit descent at exceptional tame primes; do not broaden previous exclusions until proven.