import {Q} from "./two-plaquettes.mjs";
import {spectrumCertificate,verifySpectrum,firstBand,verifyBand,eliminationBudget,verifyElimination,plaquetteParityAudit,toy} from "./dynamic-hamiltonian.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(["spectrum","band"].includes(cmd)&&[4,7].includes(v.length)){const k=Q(v[0],v[1]),l=Q(v[2],v[3]),shape=v.length===7?v.slice(4):[6n,6n,6n];out=cmd==="spectrum"?spectrumCertificate(k,l,shape):firstBand(k,l,shape);if(!(cmd==="spectrum"?verifySpectrum(k,l,shape,out):verifyBand(k,l,shape,out)))throw Error("replay failed")}
else if(cmd==="eliminate"&&v.length===7){const e=Q(v[0],v[1]),L=Q(v[2]),H=Q(v[3]),z=Q(v[4],v[5]);out=eliminationBudget(e,L,H,z,Number(v[6]));if(!verifyElimination(e,L,H,z,out))throw Error("replay failed")}
else if(cmd==="geometry"&&v.length===3)out=plaquetteParityAudit(v.map(Number));
else if(cmd==="toy"&&v.length<=1)out=toy(Number(v[0]??8n));
else throw Error("usage: node yang-mills/dynamic-hamiltonian-cli.mjs spectrum|band K_NUM K_DEN LAMBDA_NUM LAMBDA_DEN [L0 L1 L2] | eliminate EPS_NUM EPS_DEN LOW_MAX HIGH_MIN Z_NUM Z_DEN ORDER | geometry L0 L1 L2 | toy [ORDER]");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
