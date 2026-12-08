import {Q} from "./two-plaquettes.mjs";
import {halfTwist,verifyHalf,tailBound,smallRotor,softModeBudget,latticePotential,continuumPartial,walkAudit} from "./holonomy-gaussian.mjs";
const [cmd,...args]=process.argv.slice(2);let out;
if(cmd==="lattice"&&args.length===6)out=latticePotential(args.slice(0,3).map(Number),args.slice(3).map(Number));
else if(cmd==="continuum"&&args.length===7)out=continuumPartial(args.slice(0,3).map(Number),args.slice(3,6).map(Number),Number(args[6]));
else {const v=args.map(BigInt);if(cmd==="half"&&v.length===8){const r=[Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5])],m=Number(v[6]),J=Number(v[7]);out=halfTwist(r,m,J);if(!verifyHalf(r,m,J,out))throw Error("replay")}
else if(cmd==="rotor"&&v.length===4)out=smallRotor(Q(v[0],v[1]),v[2],Number(v[3]));
else if(cmd==="soft"&&v.length===3)out=softModeBudget(v);
else if(cmd==="walk"&&v.length===5)out=walkAudit(v.slice(0,3).map(Number),Number(v[3]),Number(v[4]));
else throw Error("lattice L0 L1 L2 THETA0 THETA1 THETA2 | continuum R0 R1 R2 THETA0 THETA1 THETA2 J | half R0_NUM R0_DEN R1_NUM R1_DEN R2_NUM R2_DEN MASK J | rotor R_NUM R_DEN N MASK | soft L0 L1 L2 | walk L0 L1 L2 STEPS MASK")}
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));