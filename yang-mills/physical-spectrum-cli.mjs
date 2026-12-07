import {Q} from "./two-plaquettes.mjs";
import {wardBound,verifyWard,wilsonBudget,spectralCertificate,verifySpectral,signature,fundamentalHolonomies} from "./physical-spectrum.mjs";
import {lattice,field} from "./lattice.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(["ward","wilson"].includes(cmd)&&[5,6].includes(v.length)){const [p,q,...s]=v,J=cmd==="wilson"?wilsonBudget(s.length,Q(p,q)):Q(p,q);out=wardBound(s,J);if(!verifyWard(s,J,out))throw Error("replay failed");}
else if(cmd==="spectrum-example"&&!v.length){const G=[[Q(1n),Q(1n)],[Q(1n),Q(2n)]],C=[[Q(1n,4n),Q(1n,4n)],[Q(1n,4n),Q(3n,8n)]],r=Q(1n,4n),R=Q(7n,16n),L=Q(2n);out=spectralCertificate(G,C,r,R,L);if(!verifySpectral(G,C,r,R,L,out))throw Error("replay failed");out={...out,exampleOnly:true};}
else if(cmd==="signature"&&v.length===3){if(v.some(n=>n<2n)||2n*v.reduce((a,b)=>a*b,1n)+1n>64n)throw Error("signature diagnostic budget exceeded");const s=v.map(Number),L=lattice(s),a=fundamentalHolonomies(s,field(L));out={rank:a.rank,generatorCount:signature(a.holonomies).generatorCount};}
else throw Error("usage: node yang-mills/physical-spectrum-cli.mjs ward|wilson P Q L0 L1 L2 [L3] | spectrum-example | signature L0 L1 L2");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
