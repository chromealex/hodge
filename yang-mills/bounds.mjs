import {fixedVolumeBound,strongCouplingBound} from "./lattice.mjs";
const args=process.argv.slice(2);
if(args.length!==3||args.some(s=>!/^\d+$/.test(s)))throw Error("usage: node yang-mills/bounds.mjs BETA_NUM BETA_DEN SPATIAL_LINKS");
const [num,den,edges]=args.map(BigInt);
console.log(JSON.stringify({beta:{num:String(num),den:String(den)},spatialLinks:String(edges),finiteVolume:fixedVolumeBound(num,den,edges),strongCoupling:strongCouplingBound(num,den),units:"a*Delta",continuumCertified:false},null,2));
