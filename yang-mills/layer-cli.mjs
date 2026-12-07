import {layerCertificate,verifyLayer,walkCertificate} from "./layer.mjs";
const args=process.argv.slice(2);
if(args.length!==2&&args.length!==3&&args.length!==7||args.some(a=>!/^\d+$/.test(a)))throw Error("usage: node yang-mills/layer-cli.mjs P Q [BITS] OR P Q NX NY NZ SOURCE K");
const [p,q]=args.slice(0,2).map(BigInt);
if(args.length===7){const a=args.slice(2).map(Number);console.log(JSON.stringify(walkCertificate(a.slice(0,3),a[3],p,q,a[4]),null,2));}else{const c=layerCertificate(p,q,args.length===3?Number(args[2]):40);if(c.certified&&!verifyLayer(p,q,c))throw Error("witness replay failed");console.log(JSON.stringify(c,null,2));}
