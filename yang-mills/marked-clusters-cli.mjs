import {markedCertificate,verify,correlationTail,tubeFaces,temporalCutAudit} from "./marked-clusters.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};
let result;
if(cmd==="gap"&&args.length>=2&&args.length<=8){const [p,q,wp=5n,wq=4n,A=4n,B=4n,K=24n,n=8n]=args.map(int);const c=markedCertificate(p,q,Number(K),wp,wq,Number(A),Number(B));if(!verify(p,q,c))throw Error("certificate replay failed");result={...c,correlationTail:c.certified?correlationTail(c,Number(n)):null};}
else if(cmd==="tube"&&args.length===2){const [n,N]=args.map(x=>Number(int(x)));if(n<1||n>N/2)throw Error("tube distance in [1,N/2]");result=temporalCutAudit([tubeFaces([0,0,0,0],0,1,n)],[4,4,4],N,0,n);}
else throw Error("usage: node yang-mills/marked-clusters-cli.mjs gap P Q [WP WQ SUPPORT_A SUPPORT_B K DISTANCE] | tube DISTANCE TIME_EXTENT");
console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v,2));
