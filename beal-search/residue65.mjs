import {readFileSync} from 'node:fs';
function residue65(input){
function pow(a,n,p){let r=1n;while(n){if(n&1n)r=r*a%p;a=a*a%p;n>>=1n;}return r;}
function rank(rows,n){const m=x=>(x%3+3)%3;let a=rows.map(r=>r.map(m)),h=0;for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=a[h][j];a[h]=a[h].map(x=>m(x*u));for(let k=h+1;k<a.length;k++){let v=a[k][j];a[k]=a[k].map((x,t)=>m(x-v*a[h][t]));}h++;}return h;}
const factors=[
 {name:"gP",terms:[[8,0,0,0],[2,1,0,0],[6,0,1,0],[3,1,1,0],[-1,0,0,1]]},
 {name:"gR",terms:[[1,2,1,0],[2,1,1,0],[2,1,0,0],[4,0,1,0],[4,0,0,0],[1,1,0,1]]}
];
function prime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;}
function evaluate(f,v,w,s,p){const m=x=>(x%p+p)%p;return m(f.terms.reduce((a,[c,i,j,k])=>a+BigInt(c)*pow(v,BigInt(i),p)*pow(w,BigInt(j),p)*pow(m(s),BigInt(k),p),0n));}
let models=[];
for(const model of input.models){
 let rows=[],checks=0,skips=0,selected=[],conjugateChecks=0,productChecks=0;
 for(let pn=7;pn<=500;pn++){
  if(pn===13||pn%3!==1||!prime(pn))continue;
  const p=BigInt(pn),m=x=>(x%p+p)%p;
  const vs=[],ws=[],roots=new Map();
  for(let x=0n;x<p;x++){
   if(model.field_polynomial_descending.reduce((a,c)=>m(a*x+BigInt(c)),0n)===0n)vs.push(x);
   if(m(x*x+x+1n)===0n)ws.push(x);
   const k=String(m(x*x));if(!roots.has(k))roots.set(k,x);
  }
  for(const v of vs)for(const w of ws){
   const d=m(((v+2n)**2n+4n)*(3n*w-1n)),s=roots.get(String(d));
   if(s===undefined||s===0n)continue;
   const char=x=>{const y=pow(x,(p-1n)/3n,p);if(y===1n)return 0;if(y===w)return 1;if(y===m(w*w))return 2;throw Error("bad cubic character");};
   let row=[],values=[];
   for(const f of factors){const a=evaluate(f,v,w,s,p),b=evaluate(f,v,w,-s,p);if(!a||!b)break;const x=m(a*pow(b,p-2n,p));row.push(char(x));values.push(x);if(char(m(b*pow(a,p-2n,p)))!==(3-row.at(-1))%3)throw Error("conjugation");conjugateChecks++;}
   if(row.length!==2){skips++;continue;}
   for(let a=0;a<3;a++)for(let b=0;b<3;b++){if(char(m(pow(values[0],BigInt(a),p)*pow(values[1],BigInt(b),p)))!==(a*row[0]+b*row[1])%3)throw Error("product");productChecks++;}
   const rec={p:pn,v:Number(v),omega:Number(w),s:Number(s),characters:row};
   if(rank([...selected.map(x=>x.characters),row],2)>selected.length)selected.push(rec);
   rows.push(rec);checks++;
  }
 }
 if(selected.length!==2)throw Error("rank not two");
 models.push({model:model.name,primePairChecks:checks,skips,conjugateChecks,productChecks,rank:selected.length,witnesses:selected,rows,ordinaryBoth:model.name!=="864c1",unitBasisCertified:false});
}
return {status:"PASS",primeBound:500,models};
}
const input=JSON.parse(readFileSync(new URL('./results/descent13-12.json',import.meta.url),'utf8'));
process.stdout.write(JSON.stringify(residue65(input),null,2)+'\n');
