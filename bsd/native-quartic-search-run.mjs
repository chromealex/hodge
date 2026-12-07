import {readFileSync,mkdtempSync,rmSync} from "node:fs";
import {spawn,spawnSync} from "node:child_process";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import {prepare,manifest,jobs,parseLog,report,fnv} from "./native-quartic-search.mjs";

const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s36=read("./stage36.json"),s39=read("./stage39.json"),s40=read("./stage40.json"),s41=read("./stage41.json"),s42=read("./stage42.json"),saved=read("./stage43.json");
const P=prepare(s36,s39,s40,s41,s42),expected=jobs(P.models);
function ck(x,m){if(!x)throw Error(m)}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
const verified=report(s42,P,saved.passes,saved.roots);
ck(same(verified,saved),"stage43 report mismatch");
const source=fileURLToPath(new URL("./native-quartic-search.cpp",import.meta.url));
ck(fnv(readFileSync(source,"utf8"))==="5e33b9724ba4977f","native source changed; re-audit required");
const args=process.argv.slice(2);
if(args.includes("--emit-full")){process.stdout.write(manifest(P.models));process.exit(0)}
if(args.includes("--emit-wide")){process.stdout.write(manifest(expected.filter(j=>j.L===65536)));process.exit(0)}
ck(args.every(a=>a==="--recompute"||a==="--native-selftest"),"unknown option");

function launch(bin,H,L,models){
 return new Promise((resolve,reject)=>{
  const child=spawn(bin,[String(H),String(L)],{stdio:["pipe","pipe","pipe"]});
  let out="",err="";
  child.stdout.setEncoding("utf8");child.stderr.setEncoding("utf8");
  child.stdout.on("data",x=>out+=x);child.stderr.on("data",x=>err+=x);
  child.on("error",reject);child.stdin.on("error",reject);
  child.on("close",(code,signal)=>code===0&&!err?resolve(out):reject(Error("native failure "+code+" "+signal+" "+err)));
  child.stdin.end(manifest(models))
 })
}
const fixtures=[[1,0,2,0,1],[1,0,0,0,1],[1,2,-3,4,5],[-1,0,2,0,1],[0,0,0,0,0],[4,0,0,0,9],[-28,-12,14,18,-21],[-1,-7,12,14,20],[-24,-1,8,1,8],[-29,2,-3,6,-7],[9,24,30,5,26],[18,30,-3,-5,-19],[-27,24,-24,22,-23],[-6,-21,-24,-20,2],[23,1,-22,19,-6],[8,2,-13,6,-19],[-6,-26,-27,7,-27],[-19,30,-27,23,-20],[-12,-13,26,-26,3],[9,-24,24,22,7],[11,29,11,13,-27],[-24,24,9,-1,20],[11,27,16,-9,-9],[3,12,14,-2,-20]];
async function selftest(bin){
 const models=fixtures.map((f,j)=>({n:41,stage:99,j,k:0,f})),controls=[];
 for(const [H,L,want] of [[16,0,345],[25,12,619],[64,0,5072]]){
  const res=parseLog(await launch(bin,H,L,models),models.map(m=>({...m,H,L})));
  let count=0;
  for(const m of models){
   const got=new Set(res.roots.filter(r=>r.j===m.j).map(r=>r.a+","+r.b)),expected=new Set();
   for(let a=0;a<=H;a++)for(let b=-H;b<=H;b++){
    if(L&&Math.max(a,Math.abs(b))<=L||gcd(a,b)!==1)continue;
    const v=m.f.reduce((s,c,i)=>s+c*a**(4-i)*b**i,0);
    const y=v>0?Math.floor(Math.sqrt(v)):0;
    if(v>0&&y*y===v)expected.add(a+","+b)
   }
   ck(got.size===expected.size&&[...expected].every(k=>got.has(k)),"native brute-force mismatch "+m.j);
   count+=got.size
  }
  ck(count===want,"fixture count");controls.push({H,L,models:models.length,roots:count})
 }
 return controls
}
let nativeControls=null,recomputed=false;
if(args.length){
 const dir=mkdtempSync(join(tmpdir(),"bsd43-"));
 try{
  const bin=join(dir,"native"),compile=spawnSync(process.env.CXX||"c++",["-std=c++20","-O3",source,"-o",bin],{stdio:"inherit"});
  ck(!compile.error&&compile.status===0,"C++ compiler failure");
  nativeControls=await selftest(bin);
  if(args.includes("--recompute")){
   const logs=[];
   for(const [H,L] of [[65536,0],[131072,65536]]){
    const group=expected.filter(x=>x.H===H&&x.L===L),chunks=Array.from({length:4},(_,i)=>group.filter((_,j)=>j%4===i)).filter(x=>x.length);
    logs.push(...await Promise.all(chunks.map(x=>launch(bin,H,L,x))))
   }
   const actual=parseLog(logs.join("\n"),expected);
   ck(same(report(s42,P,actual.dones,actual.roots),saved),"native search replay mismatch");
   recomputed=true
  }
 }finally{rmSync(dir,{recursive:true,force:true})}
}
console.log(JSON.stringify({...saved.summary,manifestHash:saved.manifestHash,resultHash:saved.resultHash,nativeControls,tests:"PASS",recomputed},null,2));
