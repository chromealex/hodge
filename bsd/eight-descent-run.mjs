import {readFileSync,writeFileSync} from "node:fs";
import {run,verifyReport,selftest,emitMagma,importLog} from "./eight-descent.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const s29=read("./stage29.json"),s41=read("./stage41.json"),s26=read("./stage26.json"),saved=read("./stage42.json");
const args=process.argv.slice(2);
verifyReport(s29,s41,s26,saved);
const control=selftest(read("./stage39.json"));
if(args[0]==="--emit-magma"){
 const n=Number(args[1]),row=saved.rows.find(r=>r.n===n);
 if(!row)throw Error("unknown target");
 const option=(name,d)=>{const a=args.find(x=>x.startsWith(name+"="));return a?Number(a.slice(name.length+1)):d};
 process.stdout.write(emitMagma(row,{two:option("--two",10000),four:option("--four",100000),eight:option("--eight",100000000)},args.includes("--grh")));
}else if(args[0]==="--import"){
 if(!args[1])throw Error("usage: --import log-file [output-json]");
 const result=importLog(saved,readFileSync(args[1],"utf8"));
 if(args[2])writeFileSync(args[2],JSON.stringify(result,null,2)+"\n",{flag:"wx"});
 console.log(JSON.stringify(result,null,2));
}else if(args.length)throw Error("unknown argument");
else console.log(JSON.stringify({...saved.summary,control,tests:"PASS",backend:"Magma not executed"},null,2));
