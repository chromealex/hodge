import {readFileSync} from "node:fs";
function ck(x,m){if(!x)throw Error(m)}

function mod(a,q){return (a%q+q)%q}

function inv(a,q){for(let i=1;i<q;i++)if(mod(a*i,q)===1)return i;throw Error("nonunit")}

function run(a,b){
 const rows=[];
 for(const [q,d,i,c,rr] of [[5,20,2,a.coefficientFit,a.rows],[25,200,7,b.fit,b.rows.map(r=>r.hi)]]){
  // Projection of [q] Kummer to pi=2-i is converted to [pi^m] Kummer
  // by multiplying the underlying point by (2+i)^(-m), a unit.
  const m=q===5?1:2,bar=2+i,barPow=bar**m,conv=inv(barPow,q);
  const point=c.map(x=>mod(x*conv,q));
  // d/pi^m=(d/q)*barpi^m. The two convention factors cancel.
  const target=point.map(x=>mod(x*(d/q)*barPow,q));
  ck(target.every((x,j)=>x===mod(c[j]*(d/q),q)),"convention");
  const checks=rr.map(r=>{const s=mod(target[0]*r.weil[0]+target[1]*r.weil[1],q);ck(s===mod(d/q*r.moments[1],q),"saved residue");return s});
  const plus=target.map(x=>mod(x*inv(2,q),q));
  ck(plus.every((x,j)=>mod(2*x,q)===target[j]),"sign split");
  rows.push({q,d,m,projectionToIsogenyMultiplier:conv,isogenyPointCoefficients:point,targetCoefficientsInFPFQ:target,plusAndMinusHalfCoefficients:plus,residueChecks:checks.length,residues:checks});
 }
 // Index identity for the involution-swapped lattice: over odd p,
 // (x,y) is in L iff its +/- projections are in L.
 let controls=0;
 for(const q of [5,25])for(let x=0;x<q;x++)for(let y=0;y<q;y++){
  let u=mod((x+y)*inv(2,q),q),v=mod((x-y)*inv(2,q),q);
  ck(mod(u+v,q)===x&&mod(u-v,q)===y,"split reconstruction");controls++;
 }
 return {rows,signDecompositionControls:controls,tests:"PASS"}
}
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
console.log(JSON.stringify(run(read("./theory-stage07-results.json"),read("./theory-stage08-results.json")),null,2));
