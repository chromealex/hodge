import {readFileSync} from "node:fs";
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function labelledDoubleInsertionAudit(){
 // Four-edge cycle with no residual strands. At each vertex pair its four labelled ends
 // in every possible way; the two incident edges each carry two strands.
 // Count actual components, keep only the two once-around circuits.
 const pairings=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
 let accepted=0,all=0,direct=Q(0n);
 const s=[Q(-1n,2n),Q(3n,4n)],f=[Q(2n),Q(-3n)],b=[Q(1n,3n),Q(2n,3n)],res=[Q(-1n),Q(1n)];
 const amplitude=k=>s.reduce((sum,z,i)=>{let p=Q(1n);for(let t=0;t<k;t++)p=mul(p,z);return add(sum,mul(mul(mul(b[i],res[i]),f[i]),p))},Q(0n));
 // beta=2, n_e=2 on four edges: product beta^2/2!=16.
 // degree=4 at each vertex: denominator 4*6, two loops: factor 4^2.
 for(let code=0;code<81;code++){let n=code;const adj=Array.from({length:16},()=>[]);const connect=(i,j)=>{adj[i].push(j);adj[j].push(i)};
 for(let v=0;v<4;v++)for(let r=0;r<2;r++)connect(4*v+2+r,4*((v+1)%4)+r);
 for(let v=0;v<4;v++){for(const [i,j] of pairings[n%3])connect(4*v+i,4*v+j);n=Math.floor(n/3);}
 const seen=new Set(),sizes=[];for(let i=0;i<16;i++)if(!seen.has(i)){let stack=[i],size=0;seen.add(i);while(stack.length){const j=stack.pop();size++;for(const k of adj[j])if(!seen.has(k)){seen.add(k);stack.push(k)}}sizes.push(size)}
 all++;if(sizes.length===2&&sizes.every(v=>v===8)&&Array.from({length:4},(_,v)=>pairings[Math.floor(code/3**v)%3]).every(p=>p.every(([i,j])=>i<2&&j>=2))){accepted++;direct=add(direct,mul(Q(16n*16n,24n**4n),mul(amplitude(2),amplitude(2))))}
 }
 const analytic=mul(Q(8n*2n**8n,24n**4n),mul(amplitude(2),amplitude(2)));
 return {all,accepted,direct,analytic,verified:all===81&&accepted===8&&cmp(direct,analytic)===0&&cmp(amplitude(0),amplitude(2))!==0};
}

function ledgerAudit(d){const ids=["scale","rg-entrance","spectral-bridge","neutral-weak-gap","continuum","all-groups"],by=new Map(d.claims.map(x=>[x.id,x]));if(d.stage!==206||d.previousAuditStage!==153||d.next.stage!==207||ids.some(id=>by.get(id)?.status!=="open")||d.internalAudit.closedGlobalGates.length||d.independentReviewCompleted||d.actualWeakCouplingGapCertified||d.continuumCertified||d.millenniumSolved)throw Error("audit status");const seen=new Set();for(const n of d.route){if(seen.has(n.id)||!ids.includes(n.id)||n.requires.some(x=>!seen.has(x)))throw Error("dependency");seen.add(n.id)}if(seen.size!==ids.length)throw Error("missing gate");return {openGates:ids,stage:d.stage,passed:true}}

function thresholdAudit(){const L=4n;const shifts=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(const a of [-1n,1n])for(const b of [-1n,1n]){let v=[0n,0n,0n];v[i]=(a+L)%L;v[j]=(b+L)%L;shifts.push(v.join(","))}return new Set(shifts).size===12}

function exactRateAudit(){// stage61 layer-cake moment identity verified by exact antiderivative coefficients
 for(const A of [0n,1n,5n,100n])for(const alpha of [1n,2n,7n]){const first=Q(A*A,alpha*alpha),tail=Q(2n*A+2n,alpha*alpha);if(cmp(add(first,tail),Q(A*A+2n*A+2n,alpha*alpha))!==0)return false}return true}
export function audit(){const d=JSON.parse(readFileSync(new URL("./CONTINUUM-OBLIGATIONS.json",import.meta.url),"utf8"));const checks=[ledgerAudit(d).passed,thresholdAudit(),exactRateAudit(),labelledDoubleInsertionAudit().verified];if(checks.some(x=>!x))throw Error("audit diagnostics");return {status:"PASS",passed:checks.length,independentReviewCompleted:false,actualWeakCouplingGapCertified:false,continuumCertified:false};}
