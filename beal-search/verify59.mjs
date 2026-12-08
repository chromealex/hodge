import {readFileSync} from 'node:fs';
function verify59(data){
const mod=x=>(x%3+3)%3;
function solve(n,rows){
 let a=new Map();
 for(const input of rows){
  let r=input.map(mod);
  for(const [j,b] of [...a.entries()].sort((x,y)=>x[0]-y[0]))if(r[j])r=r.map((v,k)=>mod(v-r[j]*b[k]));
  let j=r.slice(0,n).findIndex(v=>v);
  if(j<0){if(r[n])throw Error("inconsistent");continue;}
  r=r.map(x=>mod(x*r[j]));
  for(const [k,b] of a)if(b[j])a.set(k,b.map((v,i)=>mod(v-b[j]*r[i])));
  a.set(j,r);
 }
 if(a.size!==n)throw Error("incomplete");
 return Array.from({length:n},(_,i)=>a.get(i)[n]);
}
let checks=0,negative=0;
for(const f of data.fields){
 let n=f.dimension,p=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)p.push([i,j]);
 const e=i=>Array.from({length:n},(_,j)=>Number(i===j));
 const wedge=(x,y)=>p.map(([i,j])=>mod(x[i]*y[j]-x[j]*y[i]));
 const rows=f.witnesses.map(w=>w.kind==="Steinberg"?[...wedge(w.X,w.Y),0]:w.kind==="unramifiedFrobenius"?[...wedge(e(0),e(n-1)),w.value]:[...wedge(e(w.i),e(n-1)),0]);
 let result=solve(p.length,rows);
 if(result.some((v,k)=>v!==f.H[p[k][0]][p[k][1]]))throw Error("matrix mismatch");
 checks+=rows.length;
 for(let test of [rows.slice(1),[...rows,[...rows[0].slice(0,-1),mod(rows[0].at(-1)+1)]]]){
  let rejected=false;try{solve(p.length,test)}catch(e){rejected=true}
  if(!rejected)throw Error("failed negative test");negative++;
 }
}
return {status:"PASS",replayedSmallEquations:checks,negativeSystemsRejected:negative,degreeTwelveDriverImplemented:true,degreeTwelveDriverExecuted:false,degreeTwelveMatricesComputed:0,newGlobalObstructionRank:false};
}
const data=JSON.parse(readFileSync(new URL('./results/hilbert58.json',import.meta.url),'utf8'));
process.stdout.write(JSON.stringify(verify59(data),null,2)+'\n');
