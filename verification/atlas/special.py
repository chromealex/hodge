"""Atlas step 1 summary: which catalog families ARE the special subvariety (Hodge-locus component) through Fermat.
Needs /tmp/w/sat.pkl from atlas/saturate.py (about 15 min). Writes /tmp/w/cov.pkl."""
import sys,pickle; import os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import join_blocks as jb
sat=pickle.load(open('/tmp/w/sat.pkl','rb'))
cov={r[0]:(r[1],r[2]) for r in jb.census()}
pickle.dump(cov,open('/tmp/w/cov.pkl','wb'))
A=[r for r in sat if r[5] and r[3]==r[4]]
print('smooth special = monomial family (S = T1, consistent):',len(A))
eqM=[r for r in A if r[2]==r[3]]
print('  of them already saturated (S = M):',len(eqM))
full=[r for r in A if cov[r[0]][0]==cov[r[0]][1]]
print('  fully covered (HC for very general member of the special subvariety):',len(full), 'with S=M:',sum(1 for r in full if r[2]==r[3]))
B=[r for r in sat if not (r[5] and r[3]==r[4])]
print('T1 > S or inconsistent:',len(B))
for r in B: print(r[0], 'P',r[1],'|M|',r[2],'|S|',r[3],'|T1|',r[4],'consistent',r[5],'covered',cov[r[0]])
