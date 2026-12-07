import {readFileSync,writeFileSync} from "node:fs";
import {run} from "./quartic.mjs";
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),"utf8"));
const saved=read("./stage11.json"),rows=run(read("./stage09.json"));
if(JSON.stringify(rows)!==JSON.stringify(saved.rows))throw Error("quartic replay mismatch");
if(process.argv.includes("--magma")){
 const controls=process.argv.includes("--all")?rows:rows.filter(r=>[17,41,113].includes(r.n));
 const data=controls.flatMap(r=>r.covers.map((c,i)=>`<${r.n},${i+1},${r.pairingRank},[${c.coefficients.join(",")}]>`));
 writeFileSync(new URL("./eight-input.m",import.meta.url),"cases := [\n"+data.join(",\n")+"\n];\n");
}
console.log(JSON.stringify({curves:rows.length,quartics:rows.reduce((s,r)=>s+r.covers.length,0),tests:"PASS"},null,2));
