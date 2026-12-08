function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function entrance(rho){rho=nn(rho);const alpha=div(rho,Q(4n));return {rho,alpha,contractive:cmp(alpha,Q(1n))<0,stage16Ball:cmp(rho,Q(1n,32n))<=0,actualEntranceCertified:false}}

function budget(rho,h,n,k,D){h=nn(h);D=nn(D);if(!h[0]||typeof n!=="bigint"||n<0n||typeof k!=="bigint"||k<1n)throw Error("h>0, n>=0, k>=1");const e=entrance(rho),time=mul(h,add(Q(k+4n*n),mul(Q(3n),D)));return {...e,h,n,k,D,timeBudget:time,conditionalMassLower:e.contractive?div(sub(Q(1n),e.alpha),time):null,actualReconstructionCertified:false,physicalGapCertified:false,continuumCertified:false}}

function rowAudit(C,A){const m=C.length;if(m<2||m>32||C.some(r=>r.length!==m)||!A.length||A.length>=m||new Set(A).size!==A.length||A.some(i=>!Number.isInteger(i)||i<0||i>=m))throw Error("finite nontrivial partition");C=C.map(r=>r.map(nn));const z=Q(0n),o=Q(1n);if(C.some((r,i)=>r[i][0]!==0n))throw Error("zero diagonal");const alpha=C.map(r=>r.reduce(add,z)).reduce((x,y)=>cmp(x,y)>0?x:y);if(cmp(alpha,o)>=0)throw Error("row bound <1");const B=Array.from({length:m},(_,i)=>i).filter(i=>!A.includes(i));const M=A.map(i=>[...A.map(j=>sub(Q(i===j?1n:0n),C[i][j])),...B.map(j=>C[i][j])]);for(let i=0;i<A.length;i++){let p=i;while(p<A.length&&!M[p][i][0])p++;if(p===A.length)throw Error("singular");[M[i],M[p]]=[M[p],M[i]];const q=M[i][i];M[i]=M[i].map(v=>div(v,q));for(let j=0;j<A.length;j++)if(j!==i){const c=M[j][i];M[j]=M[j].map((v,k)=>sub(v,mul(c,M[i][k])))}}const D=M.map(r=>r.slice(A.length)),rows=D.map(r=>r.reduce(add,z));return {alpha,D,rows,verified:D.every(r=>r.every(v=>cmp(v,z)>=0))&&rows.every(v=>cmp(v,alpha)<=0)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n),b=budget(Q(1n,32n),Q(1n,10n),2n,1n,Q(3n));T("weighted norm conversion",()=>Array.from({length:64},(_,i)=>BigInt(i+1)).every(s=>16n*(s-1n)<=4n**s));T("stage16 alpha",()=>eq(b.alpha,Q(1n,128n)));T("time budget",()=>eq(b.timeBudget,Q(9n,5n)));T("mass bound",()=>eq(b.conditionalMassLower,Q(635n,1152n)));T("no reconstruction overhead",()=>eq(budget(z,o,0n,1n,z).conditionalMassLower,o));T("noncontractive",()=>budget(Q(4n),o,0n,1n,z).conditionalMassLower===null);T("two-block row",()=>rowAudit([[z,Q(1n,4n),Q(1n,8n)],[Q(1n,8n),z,Q(1n,4n)],[Q(1n,8n),Q(1n,8n),z]],[0,1]).verified);T("all partitions",()=>[ [0],[1],[2],[0,1],[0,2],[1,2] ].every(A=>rowAudit([[z,Q(1n,3n),Q(1n,5n)],[Q(1n,9n),z,Q(1n,7n)],[Q(1n,8n),Q(1n,8n),z]],A).verified));T("independence",()=>rowAudit([[z,z],[z,z]],[0]).rows.every(v=>eq(v,z)));T("scope flags",()=>!b.actualEntranceCertified&&!b.actualReconstructionCertified&&!b.physicalGapCertified&&!b.continuumCertified);T("invalid",()=>[()=>budget(z,z,0n,1n,z),()=>budget(z,o,0n,0n,z),()=>budget(z,o,-1n,1n,z),()=>rowAudit([[z,o],[o,z]],[0])].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualWeakCouplingGapCertified:false}}

export {entrance,budget,rowAudit,audit};
