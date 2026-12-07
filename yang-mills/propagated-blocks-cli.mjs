import {Q} from "./two-plaquettes.mjs";
import {kineticPlan,verifyKinetic,anisotropic,verifyAnisotropic,hamiltonian,verifyHamiltonian,coverFn} from "./propagated-blocks.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="kinetic"&&v.length===2){const b=Q(...v);out=kineticPlan(b);if(!verifyKinetic(b,out))throw Error("replay failed")}
else if(cmd==="block"&&[4,6].includes(v.length)){const bs=Q(v[0],v[1]),bt=Q(v[2],v[3]),a=Q(v[4]??1n,v[5]??1n);out=anisotropic(bs,bt,a);if(!verifyAnisotropic(bs,bt,a,out))throw Error("replay failed")}
else if(cmd==="hamiltonian"&&v.length===4){const k=Q(v[0],v[1]),l=Q(v[2],v[3]);out=hamiltonian(k,l);if(!verifyHamiltonian(k,l,out))throw Error("replay failed")}
else if(cmd==="cover"&&v.length===6)out=coverFn(Number(v[0]),Number(v[1]),Q(v[2],v[3]),Q(v[4],v[5]));
else throw Error("usage: node yang-mills/propagated-blocks-cli.mjs kinetic BT_NUM BT_DEN | block BS_NUM BS_DEN BT_NUM BT_DEN [A_NUM A_DEN] | hamiltonian K_NUM K_DEN LAMBDA_NUM LAMBDA_DEN | cover ELL M Q_NUM Q_DEN P_NUM P_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
