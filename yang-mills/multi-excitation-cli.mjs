import {Q} from "./two-plaquettes.mjs";
import {ranks,bands,verifyBands,sixSubbands,verifySix,geometryAudit,pairSectors,resonanceAudit} from "./multi-excitation.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};let out;
if(cmd==="pair"&&args.length===1)out=pairSectors(args[0]);
else {const v=args.map(int);
 if(cmd==="geometry"&&!v.length)out=geometryAudit();
 else if(cmd==="resonance"&&!v.length)out=resonanceAudit();
 else if(cmd==="ranks"&&v.length===3)out=ranks(v);
 else if(["bands","six"].includes(cmd)&&[4,7].includes(v.length)){const k=Q(v[0],v[1]),l=Q(v[2],v[3]),s=v.length===7?v.slice(4):[10n,10n,10n];out=cmd==="bands"?bands(k,l,s):sixSubbands(k,l,s);if(!(cmd==="bands"?verifyBands(k,l,s,out):verifySix(k,l,s,out)))throw Error("replay failed")}
 else throw Error("usage: node yang-mills/multi-excitation-cli.mjs geometry | resonance | pair adjacent|disjoint|self | ranks L0 L1 L2 | bands|six K_NUM K_DEN LAMBDA_NUM LAMBDA_DEN [L0 L1 L2]");
}
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));