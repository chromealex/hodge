// Project exact Weber residue output onto the faithful character.
// Input MUST come from a separately verified finite-field replay, not an arbitrary JSON claim.
// node bsd/heat-weber-general-split-check.mjs | node bsd/heat-weber-faithful-check.mjs
import {readFileSync} from 'node:fs';
function project(r){
 const p=BigInt(r.p),m=p**3n,n=(r.p-1)/2,d=2*n,mod=x=>(x%m+m)%m;
 const pow=(a,b)=>{let v=1n;while(b){if(b%2n)v=mod(v*a);a=mod(a*a);b/=2n}return v};
 const chk=(v,s)=>{if(!v)throw Error(s)};
 chk(r.relativeLogs.length===n,"length");
 let primitive=2n;for(;;primitive++){const s=new Set();let v=1n;for(let i=0;i<d;i++){s.add(v);v=v*primitive%p}if(s.size===d)break;}
 let z=pow(primitive,p*p);chk(pow(z,BigInt(d))===1n&&pow(z,BigInt(n))===m-1n,"Teich lift");
 const vals=r.relativeLogs.map(BigInt);const rs=vals.concat(vals.map(x=>mod(-x)));
 const invD=pow(BigInt(d),p*p*(p-1n)-1n);
 chk(mod(invD*BigInt(d))===1n,"inverse");
 function evalAt(k){const sum=mod(vals.reduce((s,v,j)=>s+v*pow(z,BigInt(k*j)),0n));const direct=mod(invD*rs.reduce((s,v,j)=>s+v*pow(z,BigInt(k*j)),0n));chk(mod(direct*BigInt(n))===sum,"idempotent normalization");return {sum,direct}}
 function val(x){let v=0;if(!x)return 3;while(x%p===0n){x/=p;v++}return v}
 let plus=evalAt(1),minus=evalAt(d-1);let bound=Math.max(val(plus.sum),val(minus.sum));
 chk(plus.sum===BigInt(r.eigenvalues[0])&&minus.sum===BigInt(r.eigenvalues[n-1]),"old coefficients");
 return {p:r.p,primitive:primitive.toString(),plus:plus.sum.toString(),minus:minus.sum.toString(),plusValuation:val(plus.sum),minusValuation:val(minus.sum),conventionIndependentUpper:bound<3?bound:null,exactRhoLength:bound===1?1:null,shaCriterion:bound<=2?"PASS_WITH_INHERITED_GRAS_AND_DESCENT":"INCONCLUSIVE"};
}
const rows=JSON.parse(readFileSync(process.argv[2]||0,'utf8'));
console.log(JSON.stringify(rows.map(project),null,2));
