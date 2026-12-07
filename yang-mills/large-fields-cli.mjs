import {Q} from "./two-plaquettes.mjs";
import {certificate,verify,jointTail,connectedTail,frustrationAudit,frustrationBound} from "./large-fields.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};
const v=args.map(int);let out;
if(cmd==="frustration"&&v.length===2)out={audit:frustrationAudit(),bound:frustrationBound(Q(...v))};
else if(["joint","rooted","anywhere"].includes(cmd)&&v.length===9){
 const [p,q,d,e,L0,L1,L2,L3,k]=v,beta=Q(p,q),delta=Q(d,e),shape=[L0,L1,L2,L3],c=certificate(beta,shape,delta);
 if(!verify(beta,shape,delta,c))throw Error("witness replay failed");
 out={reference:c,tail:cmd==="joint"?jointTail(c,k):connectedTail(c,k,cmd==="anywhere")};
}else throw Error("usage: node yang-mills/large-fields-cli.mjs joint|rooted|anywhere BETA_NUM BETA_DEN CHORD_NUM CHORD_DEN L0 L1 L2 L3 K | frustration P Q");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
