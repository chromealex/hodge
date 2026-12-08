// Finite local/CRT checks for the joint divisor lattice decomposition.
function mod(a,p){return (a%p+p)%p;}
const forms=(m,n,p)=>[m,n,m-n,m+n,3*m-n,3*m+n,3*m*m+n*n].map(x=>mod(x,p));
function line(p,v){if(v===p)return (m,n)=>n===0;return(m,n)=>mod(m-v*n,p)===0;}
let cases=0,checks=0,coeffs=0;
for(let p of [11,13,17,19,23,29,31]){
 let dirs=Array.from({length:7},()=>[]);
 for(let t=0;t<=p;t++){let f=forms(t===p?1:t,t===p?0:1,p);for(let i=0;i<7;i++)if(f[i]===0)dirs[i].push(t);}
 if(dirs.slice(0,6).some(x=>x.length!==1)||new Set(dirs.flat()).size!==dirs.flat().length||![0,2].includes(dirs[6].length))throw Error("directions");
 for(let mask=1;mask<128;mask++){
  let selected=dirs.filter((_,i)=>mask>>i&1), common=selected[0].filter(t=>selected.every(d=>d.includes(t)));
  let terms=common.map(t=>[1,line(p,t)]);if(common.length!==1)terms.push([1-common.length,(m,n)=>m===0&&n===0]);
  for(let m=0;m<p;m++)for(let n=0;n<p;n++){
    let actual=+forms(m,n,p).every((f,i)=>!(mask>>i&1)||f===0);
    let pred=terms.reduce((s,[c,f])=>s+c*Number(f(m,n)),0);
    if(actual!==pred)throw Error("local inclusion exclusion");checks++;
  }
  cases++;coeffs+=terms.length;
 }
}
let crtChecks=0;
let mods=[11,13];for(let masks of [[1,64],[64,64],[3,32],[17,65]]){
 let termsByP=mods.map((p,j)=>{let selected=Array.from({length:7},(_,i)=>i).filter(i=>masks[j]>>i&1);let common=Array.from({length:p+1},(_,t)=>t).filter(t=>{let f=forms(t===p?1:t,t===p?0:1,p);return selected.every(i=>!f[i]);});let terms=common.map(t=>[1,line(p,t)]);if(common.length!==1)terms.push([1-common.length,(m,n)=>m===0&&n===0]);return terms;});
 for(let m=0;m<143;m++)for(let n=0;n<143;n++){
  let exact=mods.every((p,j)=>forms(m,n,p).every((v,i)=>!(masks[j]>>i&1)||v===0));
  let approx=termsByP.reduce((s,terms,j)=>s*terms.reduce((t,[c,f])=>t+c*Number(f(m%mods[j],n%mods[j])),0),1);
  if(+exact!==approx)throw Error("CRT");crtChecks++;
 }
}
if(cases!==889||checks!==415417||coeffs!==895||crtChecks!==81796)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",primes:7,localMasks:cases,localPointChecks:checks,localLatticeTerms:coeffs,crtChecks},null,2));
