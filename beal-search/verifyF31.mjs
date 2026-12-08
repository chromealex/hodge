import {readFileSync} from 'node:fs';
function auditF31(inputs){
 const [f29,f30]=inputs;
 const mod=(a,l)=>(a%l+l)%l;
 function pow(a,n,l){let r=1;for(a=mod(a,l);n;n=Math.floor(n/2),a=a*a%l)if(n%2)r=r*a%l;return r;}
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
 function squares(l){let s=new Uint8Array(l);for(let y=0;y<l;y++)s[y*y%l]++;return s;}
 let pointChecks=0,ratioChecks=0,characterChecks=0;
 function trace(a,b,l,s){let n=1,t=0;for(let x=0;x<l;x++){let v=mod(mod(x*(x-a),l)*(x+b),l);n+=s[v];t+=v===0?0:pow(v,(l-1)/2,l)===1?1:-1;}
  if(l+1-n!==-t)throw Error("point count");pointChecks++;return -t;}
 function forcedGood(l){if(l===3||l===17||l===2)throw Error("reference bad prime");let a=trace(-1,-288,l,squares(l));return {l,a,forced:![l+1,-l-1].some(v=>mod(v-a,17)===0)};}
 const profiles=f29.results.find(x=>x.p===17).profiles.flatMap(x=>x.afterCoefficients||[]);
 if(JSON.stringify(profiles)!=="[{\"v\":2,\"w\":2,\"mp\":2,\"s\":5,\"ep\":1}]")throw Error("F29 profile");
 if(f30.reference.kernelDimension!==1||JSON.stringify(f30.reference.signedTerms)!=="[-1,-288,-289]")throw Error("F30 reference");
 const witnesses=[[5,11],[7,43],[11,67],[13,443],[19,419],[23,277],[29,59],[31,373],[37,149],[41,83],[43,173],[47,17579],[53,107],[59,1181],[61,367],[67,269],[71,569],[73,293],[79,2371],[83,167],[89,179],[97,389],[101,607]];
 let rows=[];
 for(const [q,l] of witnesses){
  if(!prime(q)||!prime(l)||l%q!==1)throw Error("prime witness");
  let qGood=forcedGood(q),lGood=forcedGood(l);
  if(!qGood.forced||!lGood.forced)throw Error("not forced good");
  const s=squares(l),H=[...new Set(Array.from({length:l-1},(_,i)=>pow(i+1,q,l)))].sort((a,b)=>a-b);
  if(H.length!==(l-1)/q)throw Error("subgroup size");
  const use17=q===13||q===47;
  if(use17&&l%17!==1)throw Error("17 auxiliary");
  const chi=x=>pow(x,(l-1)/17,l),inv289=pow(289,l-2,l);
  const c1=use17?chi(mod(-288*inv289,l)):null,c2=use17?chi(inv289):null;
  let table=[],admitted=[];
  for(const u of H){
   if(u===l-1)continue;
   if(pow(u,(l-1)/q,l)!==1)throw Error("subgroup");
   ratioChecks++;
   let a=trace(u,1,l,s);
   let traceOK=[a,-a].some(t=>mod(t-lGood.a,17)===0);
   let h1=use17?chi(u):null,h2=use17?chi(u+1):null;
   if(use17)characterChecks+=2;
   let ok=traceOK&&(!use17||(h1===c1&&h2===c2));
   table.push({u,a,traceOK,h1,h2,ok});
   if(ok)admitted.push(u);
  }
  if(admitted.length)throw Error("surviving q "+q);
  // Independent subgroup construction by the kernel of the power character.
  let independent=[];
  for(let u=1;u<l;u++)if(pow(u,(l-1)/q,l)===1)independent.push(u);
  if(JSON.stringify(independent)!==JSON.stringify(H))throw Error("subgroup construction");
  rows.push({q,l,qGood,lGood,use17,c1,c2,subgroupSize:H.length,table,admitted});
 }
 const tested=Array.from({length:97},(_,i)=>i+5).filter(q=>prime(q)&&q!==17);
 if(JSON.stringify(rows.map(x=>x.q))!==JSON.stringify(tested))throw Error("characteristic range");
 const ps=tested.filter(q=>q<=31).concat(17).sort((a,b)=>a-b);
 let triples=[];
 for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++)for(let k=j+1;k<ps.length;k++)triples.push([ps[i],ps[j],ps[k]]);
 const prior=f30.union3LExcludedSignatures;
 let additional=triples.filter(t=>t.includes(17));
 if(prior.length!==56||additional.length!==28||triples.length!==84)throw Error("signature count");
 return {status:"PASS",rows,pointChecks,ratioChecks,characterChecks,priorSignatures:prior.length,additionalSignatures:additional.length,totalSignatures:triples.length,additional};
}
const inputs=['fermatF29.json','fermatF30.json'].map(p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8')));
console.log(JSON.stringify(auditF31(inputs),null,2));
