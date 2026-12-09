import sys; sys.argv = ['v_outer.py', '0.9', '0.5', '2', '1', '0.0']
exec(open('v_outer.py').read().split("if __name__ == '__main__':")[0])
C = connect(40000)
import numpy as np, math, itertools
N = np.zeros((5, 5), dtype=complex)
for k in range(5):
    for i in range(k+1): N[k-i, k] += (2j*np.pi)**i/math.factorial(i)
T = np.round(np.linalg.solve(C, N @ C).real)
# symmetry A: gamma_j -> gamma_{j+1}, gamma_4 -> gamma_5 = -sum
A = np.zeros((5,5))
for j in range(4): A[j+1, j] = 1
A[:, 4] = -1
# reflection at psi=1: delta = gamma_3 - gamma_2 ; columns = images of basis vectors (coords)
# unknown symmetric S: T^t S T = S, A^t S A = S
idx=[(i,j) for i in range(5) for j in range(i,5)]
rows=[]
for M in (T, A):
    for a in range(5):
        for b in range(a,5):
            row=np.zeros(len(idx))
            for k,(i,j) in enumerate(idx):
                E=np.zeros((5,5)); E[i,j]=1; E[j,i]=1
                row[k]=(M.T@E@M)[a,b]-E[a,b]
            rows.append(row)
_,s,Vt=np.linalg.svd(np.array(rows)); print('nullity check, smallest sv:', s[-3:])
x=Vt[-1]; S=np.zeros((5,5))
for k,(i,j) in enumerate(idx): S[i,j]=x[k]; S[j,i]=x[k]
d=np.array([0,0,-1,1,0.]); S=S*2/(d@S@d)
print('S (normalised delta.delta=2):'); print(np.round(S,6))
v=np.array([0,1,-15,6,1.]); print('q(v)=', v@S@v, '  det S =', np.linalg.det(S))
vF=np.array([2,0,2,0,2.]); print('q(Fermat class)=', vF@S@vF)
print('eigs S', np.linalg.eigvalsh(S))
