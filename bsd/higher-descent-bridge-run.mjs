import {readFileSync,writeFileSync,mkdirSync,existsSync} from "node:fs";
import {join} from "node:path";
import {certificate} from "./bsd.mjs";
import {emit,importJobs,selftest} from "./higher-descent-bridge.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s42=read("./stage42.json"),s43=read("./stage43.json"),s44=read("./stage44.json"),saved=read("./stage45.json");
const rows=s44.rows,control=s43.rows.find(r=>r.n===9281);
const ck=(ok,msg)=>{if(!ok)throw Error(msg)},same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
ck(same(selftest(control,rows),saved.controls),"control mismatch");
ck(rows.every(r=>same(certificate(r.n,r.points),r.certificate)),"prior certificate mismatch");
const args=process.argv.slice(2);
const emitJob=(n,mode)=>{const r=s42.rows.find(r=>r.n===n);ck(rows.some(r=>r.n===n)&&r,"unknown target");return emit(n,mode,r.models[0].quartic)};
if(args[0]==="--emit"){
 ck(args.length===3,"usage: --emit n auto|targeted");process.stdout.write(emitJob(Number(args[1]),args[2]));
}else if(args[0]==="--prepare"){
 ck(args.length===2,"usage: --prepare NEW-DIRECTORY");const dir=args[1];ck(!existsSync(dir),"directory already exists");mkdirSync(dir,{recursive:true});
 for(const r of rows)for(const mode of ["auto","targeted"])writeFileSync(join(dir,r.n+"-"+mode+".m"),emitJob(r.n,mode),{flag:"wx"});
 console.log(JSON.stringify({jobs:rows.length*2,directory:dir,backend:"not run"},null,2));
}else if(args[0]==="--import"){
 ck(args.length>=2,"usage: --import log-file [log-file ...]");const out=importJobs(rows,args.slice(1).map(p=>readFileSync(p,"utf8")));
 for(const r of out.rows){r.certificate=certificate(r.n,r.points);ck(r.certificate.lower===r.rankLower&&r.certificate.upper===r.rankUpper,"independent certificate mismatch")}
 console.log(JSON.stringify(out,null,2));
}else{
 ck(!args.length||args.length===1&&args[0]==="--selftest","unknown arguments");
 console.log(JSON.stringify({summary:saved.summary,controls:saved.controls,tests:"PASS",backend:"not run"},null,2));
}
