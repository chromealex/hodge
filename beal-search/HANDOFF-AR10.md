# HANDOFF-AR10

Base 8b99a4a0a9a68196a86c58c09adf40d165480585. Known Nagell excludes k=3 via D=3S^2+1; Darmon–Merel (using established modularity) excludes 2|r or 3|r and k|a for k>=5. For k|S, b=v_k(S), exact v_k(D-1)=2b+1, v_k(Q/k-1)=2b; standard prime orders imply P,G=1 mod k, then LTE gives exact v_k(P-1)=2b+1 and v_k(G-1)=2b. Exact v2(Q-k)=2t+v2(k-1)-1. For odd L, G> (2^t k^b)^2; with M=2^t k^b and S=M F^L, M^(2L-(k-1))<F^(L(k-1)). Thus F=1 requires k>2L+1; infinite restricted subfamily excluded. Even L not covered by this bound. Full candidate added to separate dossier, PRIORITY UNRESOLVED; literature search preliminary, known exclusions explicitly attributed. No new unconditional Beal signature or universal descent. Mac BNF untouched.

Connector JS runtime executed verify() as stored: {"status":"PASS","dyadic":900,"coupled":70,"orders":83,"size":70,"lteOdd":585,"lteEven":375}. Exact BigInt, no separate Node/CAS or independent review. Synthetic tests only. Reproduce node beal-search/verifyAR10.mjs.

Next: do not continue pruning this narrow branch indefinitely. Investigate how arbitrary input counterexamples could be brought into any useful constructive family or look for a fundamentally different global invariant. The current branch restrictions do not supply a bridge from arbitrary Beal triples.
