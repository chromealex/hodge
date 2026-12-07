import {certificate,verifyCertificate} from "./theta-spectrum.mjs";
import {serialize} from "./two-plaquettes.mjs";
const args=process.argv.slice(2);
if(args.length<2||args.length>5||args.some(a=>!/^\d+$/.test(a)))throw Error("usage: node yang-mills/theta-spectrum-cli.mjs P Q [CUTOFF [TAYLOR_ORDER [BITS]]]");
const [p,q]=args.slice(0,2).map(BigInt),[N=3,K=24,bits=32]=args.slice(2).map(Number);
const c=certificate(p,q,N,K,bits);
if(!verifyCertificate(p,q,c))throw Error("certificate replay failed");
console.log(JSON.stringify(c,(_,v)=>typeof v==="bigint"?String(v):v,2));
