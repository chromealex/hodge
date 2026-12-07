import {Q} from "./two-plaquettes.mjs";
import {sliceCertificate,verifySlice,decimatedCertificate,massBudget,ratioBudget,susceptibility,binaryBridge,gaugeToy,strongCertificate,verifyStrong} from "./physical-mixing.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="slice"&&[2,4,5].includes(v.length)){const C=Q(v[0],v[1]),L=Q(v[2]??1n,v[3]??1n);out=sliceCertificate(C,L,Number(v[4]??64n));if(!verifySlice(C,L,out))throw Error("replay failed");}
else if(cmd==="decimated"&&v.length===5)out=decimatedCertificate(Q(v[0],v[1]),v[2],Q(v[3],v[4]));
else if(cmd==="target-ratio"&&v.length===2)out=ratioBudget(Q(...v));
else if(cmd==="target-mass"&&v.length===4)out=massBudget(Q(v[0],v[1]),Q(v[2],v[3]));
else if(cmd==="window"&&v.length===3)out=susceptibility(Q(v[0],v[1]),Number(v[2]));
else if(cmd==="binary"&&v.length===2)out=binaryBridge(Q(...v));
else if(cmd==="toy"&&v.length===4)out=gaugeToy(Q(v[0],v[1]),Q(v[2],v[3]));
else if(cmd==="strong"&&[2,4].includes(v.length)){const b=Q(v[0],v[1]),a=Q(v[2]??1n,v[3]??1n);out=strongCertificate(b,a);if(!verifyStrong(b,a,out))throw Error("replay failed");}
else throw Error("usage: node yang-mills/physical-mixing-cli.mjs slice C_NUM C_DEN [L_NUM L_DEN [BITS]] | decimated C_NUM C_DEN B A_NUM A_DEN | target-ratio R_NUM R_DEN | target-mass L_NUM L_DEN M_NUM M_DEN | window R_NUM R_DEN M | binary R_NUM R_DEN | toy R_NUM R_DEN S_NUM S_DEN | strong B_NUM B_DEN [A_NUM A_DEN]");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
