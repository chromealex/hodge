import {readFileSync} from 'node:fs';
import * as api from '../proof-x13-quartic.mjs';
import * as map from '../proof-x13-map.mjs';
function verify(data,old,api,map){
 const m3=api.monos(3),m4=api.monos(4),idx=new Map(m4.map((m,i)=>[m.join(),i]));
 const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0n)));
 const Hess=(coeff,mons,x)=>{const a=Array.from({length:7},()=>Array(7).fill(0n));for(let k=0;k<mons.length;k++){const m=mons[k],c=BigInt(coeff[k]);for(let i=0;i<m.length;i++)for(let j=0;j<m.length;j++)if(i!==j)a[m[i]][m[j]]+=c*m.reduce((v,t,l)=>l===i||l===j?v:v*x[t],1n)}return a};
 const assert=(v,m)=>{if(!v)throw Error(m)};
 let pairings=0,coeffChecks=0,offCurve=0,scales=0;
 for(const r of data.records){const o=old.records.find(z=>z.name===r.name),a=BigInt(r.A),b=BigInt(r.B),Q=r.Q.map(([i,j,c])=>[i,j,BigInt(c)]),H=api.hessian(Q),J=api.adj(H),D=api.det(H);
 const I=mul(H,J);assert(I.every((row,i)=>row.every((v,j)=>v===(i===j?D:0n))),"adjugate");
 const Q2=Array(210).fill(0n);for(const [i,j,c] of Q)for(const [k,l,e] of Q)Q2[idx.get([i,j,k,l].sort((a,b)=>a-b).join())]+=c*e;
 const G=r.F.map((c,i)=>BigInt(c)-3n*Q2[i]);
 assert(r.quartic.every((c,i)=>BigInt(c)===BigInt(r.F[i])+Q2[i]),"quartic");
 const printed=[[[0,0,0,0],-1n],[[0,0,0,1],-12n],[[0,0,1,1],-54n],[[0,0,3,3],-18n*a],[[0,0,3,4],54n*b],[[0,0,3,6],72n*a*a],[[0,0,4,4],6n*a*a],[[0,0,4,6],-108n*a*b],[[0,0,6,6],486n*b*b],[[0,1,1,1],-60n],[[5,6,6,6],-432n*a*b*(4n*a**3n-27n*b*b)],[[6,6,6,6],-3n*(8n*a**3n-27n*b*b)*(40n*a**3n-27n*b*b)]];
 for(const [m,c] of printed){assert(BigInt(r.F[idx.get(m.join())])===c,"printed coefficient "+r.name+" "+m);coeffChecks++;}
 for(const node of m3){const x=Array(7).fill(0n);for(const i of node)x[i]++;const HG=Hess(G,m4,x);const V=mul(mul(J,HG),J);
 for(const f of o.cubics){const U=Hess(f,m3,x);let t=0n;for(let i=0;i<7;i++)for(let j=0;j<7;j++)t+=U[i][j]*V[j][i];assert(t===0n,"pairing");pairings++;}}
 const x=Array(7).fill(0n);x[0]=1n;const j=map.pointMap(r,o,x,api);assert(j.j.join()===String(o.j)+",1","j");for(const s of [-3n,2n,7n]){assert(map.pointMap(r,o,x.map(t=>t*s),api).j.join()===j.j.join(),"scale");scales++;}
 for(let i=1;i<7;i++){const t=x.slice();t[i]=1n;if(map.pointMap(r,o,t,api).status==="OFF_CURVE")offCurve++;}
 }
 return {status:"PASS",models:data.records.length,printedCoefficientChecks:coeffChecks,exactHessianPairingChecks:pairings,projectiveScaleChecks:scales,offCurveRejections:offCurve};
}
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
console.log(JSON.stringify(verify(read('../results/x13-11-quartics.json'),read('../results/x13-10.json'),api,map),null,2));
