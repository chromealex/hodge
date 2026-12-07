import {Q} from "./two-plaquettes.mjs";
import {weightedCertificate,verifyWeighted,kineticBlock,anisotropic,verifyAnisotropic,hamiltonianCertificate,verifyHamiltonian,resolventTail,coverAudit,kineticDiagnostic} from "./anisotropic-transfer.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(["weighted","block"].includes(cmd)&&[4,6].includes(v.length)){const bs=Q(v[0],v[1]),bt=Q(v[2],v[3]),a=Q(v[4]??1n,v[5]??1n);out=cmd==="weighted"?weightedCertificate(bs,bt,a):anisotropic(bs,bt,a);if(!(cmd==="weighted"?verifyWeighted(bs,bt,a,out):verifyAnisotropic(bs,bt,a,out)))throw Error("replay failed");}
else if(cmd==="kinetic"&&v.length===2)out=kineticBlock(Q(...v));
else if(cmd==="hamiltonian"&&v.length===4){const k=Q(v[0],v[1]),l=Q(v[2],v[3]);out=hamiltonianCertificate(k,l);if(!verifyHamiltonian(k,l,out))throw Error("replay failed");}
else if(cmd==="resolvent"&&[5,7].includes(v.length))out=resolventTail(Q(v[0],v[1]),Q(v[2],v[3]),v[4],Q(v[5]??1n,v[6]??1n));
else if(cmd==="cover"&&v.length===2)out=coverAudit(Number(v[0]),Number(v[1]));
else if(cmd==="diagnostic"&&v.length===2)out=kineticDiagnostic(Number(v[0]),Number(v[1]));
else throw Error("usage: node yang-mills/anisotropic-transfer-cli.mjs weighted|block BS_NUM BS_DEN BT_NUM BT_DEN [A_NUM A_DEN] | kinetic BT_NUM BT_DEN | hamiltonian K_NUM K_DEN LAMBDA_NUM LAMBDA_DEN | resolvent BT_NUM BT_DEN K_NUM K_DEN N [Z_NUM Z_DEN] | cover ELL N | diagnostic BETA LABEL");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
