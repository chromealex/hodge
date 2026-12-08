import {readFileSync,writeFileSync} from 'node:fs';
function search(data,H=2){
 if(!Number.isSafeInteger(H)||H<1||H>3)throw Error("height must be 1..3");
 function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
 const m=data.cubicMonomials;
 function outside(r,v,p){
 const mod=x=>(x%p+p)%p,cv=x=>Number((BigInt(x)%BigInt(p)+BigInt(p))%BigInt(p));
 const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a};
 const inv=x=>{for(let i=1;i<p;i++)if(mod(i*x)===1)return i;throw Error("inverse")};
 const f=r.modulus.map(cv);
 let g=trim(Array.from({length:Math.max(...r.hyperplanes.map(a=>a.length))},(_,j)=>mod(r.hyperplanes.reduce((s,a,i)=>s+cv(a[j]||"0")*v[i],0))));
 let a=f,b=g;
 while(b.length){let c=a.slice();while(c.length>=b.length){const k=c.length-b.length,h=mod(c.at(-1)*inv(b.at(-1)));for(let i=0;i<b.length;i++)c[i+k]=mod(c[i+k]-h*b[i]);trim(c)}a=b;b=c}
 return a.length===1;
 }
 return data.records.map(r=>{
 const polys=r.cubics.map(a=>a.flatMap((x,i)=>x==="0"?[]:[{c:BigInt(x),mon:m[i]}]));
 const p=101;
 const reduced=polys.map(a=>a.map(({c,mon})=>({c:Number(c%101n),mon})));
 let candidates=0,modularSurvivors=0;const points=[];
 function visit(v){
 if(v.length<7){for(let i=-H;i<=H;i++)visit([...v,i]);return}
 if((v.find(x=>x!==0)||0)<=0||v.reduce(gcd,0)!==1)return;
 candidates++;
 if(reduced.some(a=>a.reduce((s,{c,mon})=>s+c*mon.reduce((p,i)=>p*v[i],1),0)%p!==0))return;
 modularSurvivors++;
 if(polys.some(a=>a.reduce((s,{c,mon})=>s+c*mon.reduce((p,i)=>p*BigInt(v[i]),1n),0n)!==0n))return;
 const witness=[101,103,107].find(p=>outside(r,v,p))||null;
 points.push({v,outsideAll14HyperplanesModPrime:witness,classification:witness?"ON_MODULAR_CURVE":"CUBIC_LOCUS_UNCLASSIFIED"});
 }
 visit([]);
 return {name:r.name,height:H,candidates,modularSurvivors,points};
 });
}
const data=JSON.parse(readFileSync(new URL('./results/x13-10.json',import.meta.url),'utf8'));
const result={schema:1,height:Number(process.argv[2]||2),records:search(data,Number(process.argv[2]||2))};
const out=JSON.stringify(result,null,2)+'\n';
if(process.argv[3])writeFileSync(process.argv[3],out);else process.stdout.write(out);
