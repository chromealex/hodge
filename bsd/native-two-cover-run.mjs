import {readFileSync,mkdtempSync,rmSync} from "node:fs";
import {spawn,spawnSync} from "node:child_process";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import {manifest,parseLog,fnv} from "./native-quartic-search.mjs";
import {certificate} from "./bsd.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
function prepare(s40,s41,s42,s43){
 const ns=new Set(s43.rows.filter(r=>r.rank<2).map(r=>r.n));
 const used=new Set(s43.passes.map(p=>[p.n,p.stage,p.j,p.k].join(" ")));
 const direct=s42.rows.filter(r=>ns.has(r.n)).flatMap(r=>r.models.map(m=>({n:r.n,stage:42,j:m.k,k:0,f:m.quartic.map(Number)})));
 const canonical=f=>[f,[...f].reverse(),f.map((x,i)=>i%2?-x:x),[...f].reverse().map((x,i)=>i%2?-x:x)].map(x=>x.join(",")).sort()[0];
 const uniq=new Map();
 for(const [stage,s] of [[40,s40],[41,s41]])for(const r of s.rows.filter(r=>ns.has(r.n)))for(let j=0;j<r.reports.length;j++)for(let k=0;k<r.reports[j].models.length;k++){
  const f=r.reports[j].models[k].reduction.quartic.map(Number);
  if(!f.every(x=>Number.isSafeInteger(x)&&Math.abs(x)<1e9))continue;
  const m={n:r.n,stage,j,k,f},key=r.n+":"+canonical(f);
  if(!uniq.has(key)||used.has([r.n,stage,j,k].join(" ")))uniq.set(key,m)
 }
 const height=m=>Math.max(...m.f.map(Math.abs));
 const norm=[...uniq.values()].sort((a,b)=>a.n-b.n||height(a)-height(b));
 return [...direct,...norm]
}
function ck(ok,msg){if(!ok)throw Error(msg)}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function sorted(d){return d.slice().sort((a,b)=>a.n-b.n||a.stage-b.stage||a.j-b.j||a.k-b.k)}
function normalize(d){return sorted(d).map(p=>[p.n,p.stage,p.j,p.k,p.H,p.L,p.tested,p.roots].join(" ")+"\n").join("")}
const s40=read("./stage40.json"),s41=read("./stage41.json"),s42=read("./stage42.json"),s43=read("./stage43.json"),saved=read("./stage44.json");
const models=prepare(s40,s41,s42,s43),expected=models.map(m=>({...m,H:131072,L:0}));
ck(models.length===46&&models.filter(m=>m.stage===42).length===15,"model coverage");
ck(new Set(models.map(m=>[m.n,m.stage,m.j,m.k].join(" "))).size===models.length,"duplicate jobs");
ck(fnv(manifest(models))===saved.manifestHash&&saved.manifestHash==="ee72a2e7463c1354","manifest mismatch");
const source=fileURLToPath(new URL("./native-quartic-search.cpp",import.meta.url));
ck(fnv(readFileSync(source,"utf8"))===saved.nativeSourceHash&&saved.nativeSourceHash==="5e33b9724ba4977f","native source changed");
const keys=new Set(expected.map(p=>[p.n,p.stage,p.j,p.k,p.H,p.L].join(" ")));
ck(saved.passes.length===keys.size,"pass count");
for(const p of saved.passes)ck(keys.delete([p.n,p.stage,p.j,p.k,p.H,p.L].join(" "))&&p.tested===0&&p.roots===0,"invalid pass");
ck(keys.size===0&&fnv(normalize(saved.passes))===saved.resultHash&&saved.resultHash==="164e9b5211495395","result mismatch");
const rows=s43.rows.filter(r=>r.rank<2).map(({n,rank,analyticRank,points,certificate:c})=>({n,rank,analyticRank,points,certificate:c}));
ck(same(rows,saved.rows)&&rows.length===5&&rows.every(r=>r.rank===1&&r.analyticRank===2&&same(certificate(r.n,r.points),r.certificate)),"prior rank certificate");
const args=process.argv.slice(2);
ck(args.every(a=>a==="--recompute"||a==="--native-selftest"||a==="--emit"),"unknown option");
if(args.includes("--emit")){process.stdout.write(manifest(models));process.exit(0)}
function launch(bin,H,group){
 return new Promise((resolve,reject)=>{
  const child=spawn(bin,[String(H),"0"],{stdio:["pipe","pipe","pipe"]});
  let out="",err="";
  child.stdout.setEncoding("utf8");child.stderr.setEncoding("utf8");
  child.stdout.on("data",x=>out+=x);child.stderr.on("data",x=>err+=x);
  child.on("error",reject);child.stdin.on("error",reject);
  child.on("close",(code,signal)=>code===0&&!err?resolve(out):reject(Error("native failure "+code+" "+signal+" "+err)));
  child.stdin.end(manifest(group))
 })
}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
async function selftest(bin){
 const H=64,fixtures=[[1,0,2,0,1],[1,0,0,0,1],[1,2,-3,4,5],[-1,0,2,0,1]].map((f,j)=>({n:41,stage:99,j,k:0,f}));
 const got=parseLog(await launch(bin,H,fixtures),fixtures.map(m=>({...m,H,L:0})));
 let count=0;
 for(const m of fixtures){
  const found=new Set(got.roots.filter(r=>r.j===m.j).map(r=>r.a+","+r.b)),want=new Set();
  for(let a=0;a<=H;a++)for(let b=-H;b<=H;b++){
   if(gcd(a,b)!==1)continue;
   const v=m.f.reduce((s,c,i)=>s+c*a**(4-i)*b**i,0);
   const y=v>0?Math.floor(Math.sqrt(v)):0;
   if(v>0&&y*y===v)want.add(a+","+b)
  }
  ck(found.size===want.size&&[...want].every(k=>found.has(k)),"fixture mismatch");count+=found.size
 }
 ck(count===5052,"fixture count");return {height:H,models:fixtures.length,roots:count}
}
let nativeControls=null,recomputed=false;
if(args.length){
 const dir=mkdtempSync(join(tmpdir(),"bsd44-"));
 try{
  const bin=join(dir,"native"),compile=spawnSync(process.env.CXX||"c++",["-std=c++20","-O3",source,"-o",bin],{stdio:"inherit"});
  ck(!compile.error&&compile.status===0,"C++ compiler failure");
  nativeControls=await selftest(bin);ck(same(nativeControls,saved.fixture),"fixture report mismatch");
  if(args.includes("--recompute")){
   const chunks=Array.from({length:4},(_,i)=>expected.filter((_,j)=>j%4===i));
   const logs=await Promise.all(chunks.map(x=>launch(bin,131072,x)));
   const actual=parseLog(logs.join("\n"),expected);
   ck(actual.roots.length===0&&normalize(actual.dones)===normalize(saved.passes),"search replay differs");recomputed=true
  }
 }finally{rmSync(dir,{recursive:true,force:true})}
}
console.log(JSON.stringify({...saved.summary,manifestHash:saved.manifestHash,resultHash:saved.resultHash,nativeControls,recomputed,tests:"PASS"},null,2));
