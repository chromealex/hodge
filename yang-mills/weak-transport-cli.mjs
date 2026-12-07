import {Q} from "./two-plaquettes.mjs";
import {transportCertificate,verifyTransport,coldObstruction,verifyCold,fieldCertificate,verifyField,weakFieldTail,annealedBudget,rareChain,coldDiagnostic} from "./weak-transport.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="tilt"&&[2,3].includes(v.length)){const H=Q(v[0],v[1]);out=transportCertificate(H,Number(v[2]??64n));if(!verifyTransport(H,out))throw Error("replay failed");}
else if(cmd==="cold"&&[2,3].includes(v.length)&&[0n,1n].includes(v[2]??0n)){const b=Q(v[0],v[1]),aux=v[2]===1n;out=coldObstruction(b,aux);if(!verifyCold(b,aux,out))throw Error("replay failed");}
else if(["field","rooted","annealed"].includes(cmd)&&v.length===(cmd==="field"?8:cmd==="rooted"?9:10)){const b=Q(v[0],v[1]),d=Q(v[2],v[3]),s=v.slice(4,8),c=fieldCertificate(b,s,d);if(!verifyField(b,s,d,c))throw Error("replay failed");out=cmd==="field"?c:{reference:c,result:cmd==="rooted"?weakFieldTail(c,v[8],true):annealedBudget(c,Q(v[8],v[9]))};}
else if(cmd==="rare"&&v.length===4)out=rareChain(Q(v[0],v[1]),Q(v[2],v[3]));
else if(cmd==="diagnostic"&&v.length===2)out=coldDiagnostic(Number(v[0])/Number(v[1]));
else throw Error("usage: node yang-mills/weak-transport-cli.mjs tilt H_NUM H_DEN [BITS] | cold BETA_NUM BETA_DEN [AUXILIARY_0_OR_1] | field BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN L0 L1 L2 L3 | rooted (field args) K | annealed (field args) DIST_NUM DIST_DEN | rare P_NUM P_DEN EPS_NUM EPS_DEN | diagnostic BETA_NUM BETA_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
