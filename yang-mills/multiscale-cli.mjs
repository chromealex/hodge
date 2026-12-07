import {certificate,verify,scaleBound,summedScaleBound} from "./multiscale.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};
if(!["disk","scale"].includes(cmd)||args.length<2||args.length>(cmd==="disk"?6:8))throw Error("usage: node yang-mills/multiscale-cli.mjs disk P Q [MIN_B WP WQ K] | scale P Q [MIN_B WP WQ K LEVEL CUTOFF]");
const [p,q,B=2n,wp=2n,wq=1n,K=24n,level=1n,cutoff=0n]=args.map(int),c=certificate(p,q,Number(B),wp,wq,Number(K));
if(!verify(p,q,c))throw Error("certificate replay failed");
const result=cmd==="scale"&&c.certified?{disk:c,scale:scaleBound(c,Number(level),cutoff),summed:summedScaleBound(c,Number(level))}:c;
console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v,2));
