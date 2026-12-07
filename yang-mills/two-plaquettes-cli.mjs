import {spectralCertificate,serialize,verify,rawMatrix} from "./two-plaquettes.mjs";
const args=process.argv.slice(2);
if(args[0]==="matrix"&&args.length===2){console.log(JSON.stringify(rawMatrix(args[1]),(_,v)=>typeof v==="bigint"?String(v):v,2));}
else{if(args.length<2||args.length>4||args.some(a=>!/^\d+$/.test(a)))throw Error("usage: node yang-mills/two-plaquettes-cli.mjs P Q [K [BITS]] OR matrix identity|A|B|C|V|AB");const [p,q]=args.slice(0,2).map(BigInt),c=spectralCertificate(p,q,args[2]===undefined?32:Number(args[2]),args[3]===undefined?48:Number(args[3]));if(!verify(p,q,c))throw Error("certificate replay failed");console.log(JSON.stringify(c,(_,v)=>typeof v==="bigint"?String(v):v,2));}
