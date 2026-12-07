import {readFileSync} from "node:fs";
import {run,crt} from "./cross-prime.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
for(let a=0;a<8;a++)for(let b=0;b<9;b++){
 const x=crt(a,8,b,9);if(x%8!==a||x%9!==b)throw Error("CRT oracle");
}
const saved=read("./stage27.json"),actual=run(read("./stage24.json"),read("./stage25.json"),read("./stage26.json"));
if(JSON.stringify(actual)!==JSON.stringify(saved))throw Error("cross-prime replay mismatch");
console.log(JSON.stringify({...actual.summary,tests:"PASS"},null,2));
