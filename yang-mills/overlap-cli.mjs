import {certificate,verify,cover} from "./overlap.mjs";
const args=process.argv.slice(2);
if(args[0]==="cover"&&args.length===4&&args.slice(1).every(a=>/^\d+$/.test(a))){console.log(JSON.stringify(cover(args.slice(1).map(Number)),null,2));}
else{if(args.length<2||args.length>4||args.some(a=>!/^\d+$/.test(a)))throw Error("usage: node yang-mills/overlap-cli.mjs P Q [K [BITS]] OR cover NX NY NZ");const [p,q]=args.slice(0,2).map(BigInt),[K=24,bits=48]=args.slice(2).map(Number),c=certificate(p,q,K,bits);if(!verify(p,q,c))throw Error("certificate replay failed");console.log(JSON.stringify(c,(_,v)=>typeof v==="bigint"?String(v):v,2));}
