import {Q} from "./two-plaquettes.mjs";
import {boxSurface} from "./clusters.mjs";
import {twoCubes,boundActivity,factorizedActivity,verifyBound} from "./spin-foam.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};
if(!["cube","double-cube"].includes(cmd)||args.length<2||args.length>5)throw Error("usage: node yang-mills/spin-foam-cli.mjs cube|double-cube P Q [N K BUDGET]");
const [p,q,N=8n,K=24n,budget=100000n]=args.map(int),beta=Q(p,q),D=cmd==="double-cube"?twoCubes():{faces:boxSurface([0,0,0,0],[0,1,2],[1,1,1]),groups:[[0,1,2,3,4,5]]},c=boundActivity(beta,D.faces,Number(N),Number(K),Number(budget));
if(!verifyBound(beta,D.faces,c))throw Error("certificate replay failed");
console.log(JSON.stringify({bound:c,factorization:factorizedActivity(beta,D.faces,D.groups,Number(N),Number(K))},(_,v)=>typeof v==="bigint"?String(v):v,2));
