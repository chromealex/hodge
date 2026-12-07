import {characterCertificate,characterTail,kineticCertificate,fullCertificate,verify} from "./characters.mjs";
const args=process.argv.slice(2);
if(args.length!==5&&args.length!==6||args.some(a=>!/^\d+$/.test(a)))throw Error("usage: node yang-mills/characters-cli.mjs BETA_NUM BETA_DEN NX NY NZ [K]");
const [p,q]=args.slice(0,2).map(BigInt),shape=args.slice(2,5).map(Number),K=args.length===6?Number(args[5]):32;
const kinetic=kineticCertificate(p,q,shape,K);
if(!verify(p,q,shape,kinetic))throw Error("witness replay failed");
console.log(JSON.stringify({kinetic,full:fullCertificate(p,q,shape,K),fundamental:characterCertificate(p,q,1,K),characterTail:characterTail(p,q,32)},null,2));
