import {Q} from "./two-plaquettes.mjs";
import {tiltGap,verifyTilt,mixtureCertificate,verifyMixture,wilsonLocal,latentBudget,collectiveBudget,uvAudit,verifyUV,antipodalCertificate,tiltDiagnostic,antipodalDiagnostic} from "./tilted-diffusion.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="tilt"&&v.length===2){const H=Q(...v);out=tiltGap(H);if(!verifyTilt(H,out))throw Error("replay failed");}
else if(cmd==="mixture"&&[4,5].includes(v.length)){const H=Q(v[0],v[1]),R=Q(v[2],v[3]),m=v[4]??1n;out=mixtureCertificate(H,R,m);if(!verifyMixture(H,R,m,out))throw Error("replay failed");}
else if(["stationary","transition"].includes(cmd)&&[2,4,5].includes(v.length))out=wilsonLocal(Q(v[0],v[1]),cmd,Q(v[2]??0n,v[3]??1n),v[4]??1n);
else if(cmd==="latent"&&v.length===4)out=latentBudget(Q(v[0],v[1]),Q(v[2],v[3]));
else if(cmd==="collective"&&v.length===8)out=collectiveBudget(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]),Q(v[6],v[7]));
else if(cmd==="uv"&&[6,8,10].includes(v.length)){const b0=Q(v[0],v[1]),b=Q(v[2],v[3]),D=Q(v[4],v[5]),E=Q(v[6]??1n,v[7]??1n),a0=Q(v[8]??1n,v[9]??1n);out=uvAudit(b0,b,D,E,a0);if(!verifyUV(b0,b,D,E,a0,out))throw Error("replay failed");}
else if(cmd==="antipodal"&&v.length===2)out=antipodalCertificate(Q(...v));
else if(cmd==="tilt-diagnostic"&&v.length===2)out=tiltDiagnostic(Number(v[0])/Number(v[1]));
else if(cmd==="antipodal-diagnostic"&&v.length===2)out=antipodalDiagnostic(Number(v[0])/Number(v[1]));
else throw Error("usage: node yang-mills/tilted-diffusion-cli.mjs tilt H_NUM H_DEN | mixture H0_NUM H0_DEN R_NUM R_DEN [M] | stationary|transition B_NUM B_DEN [H0_NUM H0_DEN [M]] | latent HMIN_NUM HMIN_DEN C_NUM C_DEN | collective B_NUM B_DEN A_NUM A_DEN AMU_NUM AMU_DEN ANU_NUM ANU_DEN | uv B0_NUM B0_DEN B_NUM B_DEN D_NUM D_DEN [E_NUM E_DEN [A0_NUM A0_DEN]] | antipodal|tilt-diagnostic|antipodal-diagnostic H_NUM H_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
