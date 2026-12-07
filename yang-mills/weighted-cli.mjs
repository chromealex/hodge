import {weightedCertificate,checkCertificate} from "./weighted.mjs";
const args=process.argv.slice(2);
if(args.length<2||args.length>3||args.some(a=>!/^\d+$/.test(a)))throw Error("usage: node yang-mills/weighted-cli.mjs BETA_NUM BETA_DEN [BITS]");
const n=BigInt(args[0]),d=BigInt(args[1]),bits=args.length===3?Number(args[2]):40;
const certificate=weightedCertificate(n,d,bits);
if(certificate.certified&&!checkCertificate(n,d,certificate))throw Error("certificate replay failed");
console.log(JSON.stringify({beta:{num:String(n),den:String(d)},...certificate,units:"a*Delta"},null,2));
