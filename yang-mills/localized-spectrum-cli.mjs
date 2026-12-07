import {Q} from "./two-plaquettes.mjs";
import {bandCertificate,jointTail,rootedTail,regionTail,curvatureCertificate,scoreCertificate,localConditionalBudget,scalingBudget,mixtureExample,verifyBand,verifyCurvature,verifyScore} from "./localized-spectrum.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(["joint","rooted","region"].includes(cmd)&&v.length===(cmd==="region"?7:6)){const [p,q,N,r,s,m,k]=v,beta=Q(p,q),band=Q(r,s),c=bandCertificate(beta,N,band);if(!verifyBand(beta,N,band,c))throw Error("replay failed");out={band:c,tail:cmd==="joint"?jointTail(c,m):cmd==="rooted"?rootedTail(c,m):regionTail(c,m,k)};}
else if(cmd==="curvature"&&[2,4].includes(v.length)){const beta=Q(v[0],v[1]),a=Q(v[2]??1n,v[3]??1n);out=curvatureCertificate(beta,a);if(!verifyCurvature(beta,a,out))throw Error("replay failed");}
else if(cmd==="score"&&[6,8].includes(v.length)){const beta=Q(v[0],v[1]),C=Q(v[2],v[3]),K=Q(v[4],v[5]),a=Q(v[6]??1n,v[7]??1n);out=scoreCertificate(beta,C,K,a);if(!verifyScore(beta,C,K,a,out))throw Error("replay failed");}
else if(cmd==="local"&&v.length===2)out=localConditionalBudget(Q(...v));
else if(cmd==="scaling"&&v.length===6)out=scalingBudget(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]));
else if(cmd==="mixture"&&v.length===3)out=mixtureExample(v[0],Q(v[1],v[2]));
else throw Error("usage: node yang-mills/localized-spectrum-cli.mjs joint|rooted P Q N R_NUM R_DEN K | region P Q N R_NUM R_DEN M K | curvature P Q [A_NUM A_DEN] | score P Q C_NUM C_DEN K_NUM K_DEN [A_NUM A_DEN] | local P Q | scaling P Q A_NUM A_DEN M_NUM M_DEN | mixture N EPS_NUM EPS_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
