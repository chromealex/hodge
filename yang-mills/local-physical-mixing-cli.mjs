import {Q} from "./two-plaquettes.mjs";
import {spatialCertificate,verifySpatial,remoteInfluence,skeletonCertificate,verifySkeleton,orbitWasserstein,verifyWasserstein,bridgePower,ladderAmplification,spatialAudit} from "./local-physical-mixing.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="skeleton"&&[3,5,7].includes(v.length)){const b=Q(v[0],v[1]),B=v[2],a=Q(v[3]??1n,v[4]??1n),w=Q(v[5]??1n,v[6]??1n);out=skeletonCertificate(b,B,a,w);if(!verifySkeleton(b,B,a,w,out))throw Error("replay failed");}
else if(cmd==="remote"&&v.length===6){const b=Q(v[0],v[1]),B=v[2],w=Q(v[3],v[4]),c=spatialCertificate(b,B,w);if(!verifySpatial(b,B,w,c))throw Error("replay failed");out={bridge:c,remote:c.certified?remoteInfluence(c,v[5]):null};}
else if(cmd==="metric"&&[4,6].includes(v.length)){const l=Q(v[0],v[1]),r=Q(v[2],v[3]),L=Q(v[4]??1n,v[5]??1n);out=orbitWasserstein(l,r,L);if(!verifyWasserstein(l,r,L,out))throw Error("replay failed");}
else if(cmd==="power"&&[3,4].includes(v.length))out=bridgePower(Q(v[0],v[1]),v[2],Number(v[3]??64n));
else if(cmd==="ladder"&&v.length===1)out=ladderAmplification(v[0]);
else if(cmd==="audit"&&v.length===5)out=spatialAudit(v.slice(0,3).map(Number),Q(v[3],v[4]));
else throw Error("usage: node yang-mills/local-physical-mixing-cli.mjs skeleton BETA_NUM BETA_DEN B [A_NUM A_DEN [W_NUM W_DEN]] | remote BETA_NUM BETA_DEN B W_NUM W_DEN DISTANCE | metric LEFT_NUM LEFT_DEN RIGHT_NUM RIGHT_DEN [L_NUM L_DEN] | power ALPHA_NUM ALPHA_DEN B [BITS] | ladder N | audit L0 L1 L2 W_NUM W_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
