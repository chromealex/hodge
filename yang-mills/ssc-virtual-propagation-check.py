import numpy as np

rng = np.random.default_rng(20261209)
counts = dict(sandwich=0, time=0, discrete_resolvent=0, energy_tail=0, h_resolvent=0, contact=0)
max_ratio = 0.0
min_slack = float('inf')
def check(value, bound, key):
    global max_ratio, min_slack
    assert value <= bound + 2e-12, (key, value, bound)
    counts[key] += 1
    min_slack = min(min_slack, bound-value)
    if bound > 1e-14:
        max_ratio = max(max_ratio, value/bound)
def norm(M):
    return np.linalg.norm(M, 2)

# Finite spectral controls only: A positive, and W_B,W_C selfadjoint contractions.
# Neither an actual Wilson ensemble nor an independent proof of the bridge estimate.
for tau in (.4, .7, .95, .99):
    for scale in (.01, .05, .2):
        for _ in range(12):
            a = .1
            x = np.r_[1.,rng.uniform(tau,1.,3),rng.uniform(.001,tau,8)]
            x[4:8] *= scale
            low, high = x[:4], x[4:]
            blocks=[]; eps=[]
            for i in range(2):
                W = rng.normal(size=(12,12))+1j*rng.normal(size=(12,12))
                W = (W + W.conj().T)/2
                W[:4,:4] *= scale
                W[8:,:4] *= scale
                W[:4,8:] *= scale
                W /= max(1.,norm(W))
                eps.append(norm(x[:,None]*W*x[None,:]))
                V = W[4:,:4]
                blocks.append(V)
                check(norm(high[:,None]*V),eps[-1]/tau,'sandwich')
            B,C=blocks
            dB,dC=eps[0]/tau,eps[1]/tau
            for n in (1,2,3,7,30):
                value=norm(B.conj().T@(high[:,None]**n*C))
                bound=np.sqrt(dB*dC) if n==1 else dB*dC*tau**(n-2)
                check(value,bound,'time')
            R=B.conj().T@((1/(1-high))[:,None]*C)
            contact=B.conj().T@C
            check(norm(R-contact),np.sqrt(dB*dC)+dB*dC/(1-tau),'discrete_resolvent')
            # Artificial contact error set to its actual control value, to verify
            # triangle inequality for the complete discrete effective interaction.
            target=np.eye(4)/4
            check(norm(R-target),norm(contact-target)+np.sqrt(dB*dC)+dB*dC/(1-tau),'contact')
            H=-np.log(high)/a
            E0=-np.log(tau)/a
            for eta in (tau*.1,tau*.5,tau*.9):
                mask=high>=eta
                if np.any(mask):
                    check(norm(B[mask,:]),dB/eta,'energy_tail')
                    check(norm(C[mask,:]),dC/eta,'energy_tail')
                for z in (0.,E0*.5):
                    val=norm(B.conj().T@((1/(H-z))[:,None]*C))
                    bound=1/(-np.log(eta)/a-z)+dB*dC/(eta**2*(E0-z))
                    check(val,bound,'h_resolvent')
print(dict(status='PASS',counts=counts,total=sum(counts.values()),max_ratio=max_ratio,min_slack=min_slack))
