import {projector,invariantDimension,fusion,graph,countSectors,insertionCandidates} from "./spin-networks.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s)||!Number.isSafeInteger(Number(s)))throw Error("nonnegative integer expected");return Number(s)};
let result;
if(cmd==="vertex"){const ns=args.map(int);result={labels:ns,dimension:invariantDimension(ns),fusion:[...fusion(ns)],projector:projector(ns)};}
else if(cmd==="cycle"&&args.length===2){const [n,cutoff]=args.map(int);if(n<2||n>16)throw Error("cycle length in [2,16]");const G=graph(n,Array.from({length:n},(_,i)=>[i,(i+1)%n]));result={count:countSectors(G,cutoff),vacuumInsertion:insertionCandidates(G,Array(n).fill(0),Array.from({length:n},(_,i)=>i))};}
else throw Error("usage: node yang-mills/spin-networks-cli.mjs vertex [2j ...] OR cycle LENGTH CUTOFF");
console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v,2));
