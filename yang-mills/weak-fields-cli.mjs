import {Q} from "./two-plaquettes.mjs";
import {certificate,verify,blockBound,densityTail,badFractionTail,flatHolonomy} from "./weak-fields.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};
const v=args.map(int);let out;
if(cmd==="flat"&&v.length===4)out=flatHolonomy(v.map(Number));
else if(["mean","block","density","bad-fraction"].includes(cmd)&&v.length>=6){
 const [p,q,...rest]=v,shape=rest.slice(0,4),extra=rest.slice(4),beta=Q(p,q),c=certificate(beta,shape);
 if(!verify(beta,shape,c))throw Error("witness replay failed");
 if(cmd==="mean"&&!extra.length)out=c;
 else if(cmd==="block"&&extra.length===6)out={reference:c,block:blockBound(c,extra.slice(0,4),Q(extra[4],extra[5]))};
 else if(cmd==="density"&&extra.length===2)out={reference:c,tail:densityTail(c,Q(...extra))};
 else if(cmd==="bad-fraction"&&extra.length===4)out={reference:c,tail:badFractionTail(c,Q(extra[0],extra[1]),Q(extra[2],extra[3]))};
 else throw Error("wrong argument count");
}else throw Error("usage: node yang-mills/weak-fields-cli.mjs mean P Q L0 L1 L2 L3 | block P Q L0 L1 L2 L3 B0 B1 B2 B3 DELTA_NUM DELTA_DEN | density P Q L0 L1 L2 L3 U_NUM U_DEN | bad-fraction P Q L0 L1 L2 L3 CHORD_NUM CHORD_DEN FRACTION_NUM FRACTION_DEN | flat L0 L1 L2 L3");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
