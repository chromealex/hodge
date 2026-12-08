import * as algebra from './proof-x13-quartic.mjs';
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}

function reduced(n,d){if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}

function evalForm(coefs,mons,x){return coefs.reduce((s,c,k)=>s+BigInt(c)*mons[k].reduce((z,i)=>z*x[i],1n),0n)}

function grad(coefs,mons,x){const out=Array(7).fill(0n);for(let k=0;k<mons.length;k++)for(let j=0;j<mons[k].length;j++)out[mons[k][j]]+=BigInt(coefs[k])*mons[k].reduce((z,i,h)=>h===j?z:z*x[i],1n);return out}

function matvec(A,x){return A.map(r=>r.reduce((s,c,i)=>s+c*x[i],0n))}

function nmat(a,b,x){const terms=[[1,2,7,12n],[1,3,5,-2n],[1,3,6,-3n],[1,4,5,6n],[1,4,6,6n],[1,5,7,12n*a],[1,6,7,12n*a],[2,3,5,-6n],[2,3,6,-6n],[2,4,5,12n],[2,4,6,18n],[2,5,7,24n*a],[2,6,7,36n*a],[3,4,7,-12n*a],[3,5,7,18n*b],[4,6,7,54n*b],[5,6,7,12n*a*a]];const N=Array.from({length:7},()=>Array(7).fill(0n));for(let [i,j,k,c] of terms){i--;j--;k--;for(const [u,v,w] of [[i,j,k],[j,k,i],[k,i,j]]){N[u][v]+=c*x[w];N[v][u]-=c*x[w]}}return N}

function pointMap(r,old,x,api){
 if(x.length!==7||x.every(t=>!t))throw Error("invalid projective point");
 const m3=api.monos(3),m4=api.monos(4);
 if(old.cubics.some(c=>evalForm(c,m3,x)!==0n)||evalForm(r.quartic,m4,x)!==0n)return {status:"OFF_CURVE"};
 const a=BigInt(r.A),b=BigInt(r.B),q=r.Q.map(([i,j,c])=>[i,j,BigInt(c)]),H=api.hessian(q),J=api.adj(H),D=api.det(H);
 const Q=q.reduce((s,[i,j,c])=>s+c*x[i]*x[j],0n);
 if(!Q)return {status:"CUSP",j:["1","0"]};
 const w3=t=>matvec(J,grad(r.F,m4,t));
 const w=w3(x),w4=matvec(J,matvec(nmat(a,b,x),w)),w9=w3(w);
 const c=w4.reduce((s,v,i)=>s+v*matvec(H,w9)[i],0n);
 const [cn,cd]=reduced(c,D**6n);
 const den=D**12n*Q**13n;
 const [n,d]=reduced(1728n*den-(4n*a**3n+27n*b*b)*c*c,den);
 return {status:"ON_CURVE",Q:String(Q),c6:[String(cn),String(cd)],j:[String(n),String(d)]};
}
export {pointMap};
export const evaluate=(r,old,x)=>pointMap(r,old,x,algebra);
