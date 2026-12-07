import {boundaryCertificate,verifyBoundary} from "./boundary.mjs";
const args=process.argv.slice(2);
if(![2,5,9].includes(args.length)||args.some(a=>!/^\d+$/.test(a)))throw Error("usage: node yang-mills/boundary-cli.mjs P Q [NX NY NZ [ORIGIN MU NU ALONG]]");
const [p,q]=args.slice(0,2).map(BigInt),shape=args.length>=5?args.slice(2,5).map(Number):[4,4,4],opts=args.length===9?args.slice(5).map(Number):[],c=boundaryCertificate(p,q,shape,...opts);
if(!verifyBoundary(p,q,c))throw Error("certificate replay failed");
console.log(JSON.stringify(c,(_,v)=>typeof v==="bigint"?String(v):v,2));
