import { Q, add, sub, mul, div, cmp, pow, min, max, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import { rational, shapeCheck, precision, floorDyadic, ceilDyadic, piDyadic, sinPoint, sinePiRatio, modeTerm, openCounts, openCertificate, verifyOpen, hessianCertificate, verifyHessian, sqrtLower, oscillatorEnergy, gaussianCertificate, verifyGaussian, enumerateModes, incidenceAudit, hessianDiagnostic } from "./fluctuations.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=x=>Number(x[0]*1000000000000n/x[1])/1e12,contains=(v,x)=>num(v[0])-2e-12<=x&&x<=num(v[1])+2e-12;
 t("sine endpoints exact",()=>sinePiRatio(0n,7n).every(x=>eq(x,Q(0n)))&&sinePiRatio(3n,6n).every(x=>eq(x,Q(1n))));
 t("sine Taylor intervals contain representative angles",()=>[[1n,6n],[1n,4n],[2n,5n],[7n,16n],[999n,2000n]].every(([j,d])=>contains(sinePiRatio(j,d),Math.sin(Math.PI*Number(j)/Number(d)))));
 t("sine tiny argument retains positive analytic lower",()=>{const v=sinePiRatio(1n,10n**50n);return cmp(v[0],Q(0n))>0&&cmp(v[1],v[0])>=0});
 t("periodic reflection and Nyquist",()=>{const a=modeTerm(9n,2n,true),b=modeTerm(9n,7n,true);return serialize(a)===serialize(b)&&modeTerm(8n,4n,true).every(x=>eq(x,Q(4n)))});
 t("open box dimensions and Euler rank",()=>{const c=openCounts([2n,2n,2n,2n]);return c.vertices===16n&&c.edges===32n&&c.faces===24n&&c.gradientDimension===15n&&c.transverseDimension===17n&&c.colorTransverseDimension===51n});
 for(const shape of [[2,2,2,2],[2,3,4,5],[3,4,3,2]]){
  t("open Fourier dimension trace and incidence "+shape,()=>{const a=enumerateModes(shape),b=incidenceAudit(shape),c=openCertificate(shape.map(BigInt));return b.chainOK&&b.maxLinkFaces<=6&&a.dimension===b.transverseDimension&&BigInt(a.dimension)===c.geometry.transverseDimension&&Math.abs(a.trace-b.trace)<1e-8&&b.trace===4*b.faces&&contains(c.smallestPositiveInterval,a.smallestPositive)});
  t("periodic Fourier trace and harmonic count "+shape,()=>{const a=enumerateModes(shape,true),V=shape.reduce((x,y)=>x*y,1);return a.harmonicDimension===4&&a.dimension===3*(V-1)&&Math.abs(a.trace-24*V)<1e-8});
 }
 t("isotropic exact eigen formula",()=>[2n,4n,8n,16n,32n].every(L=>{const c=openCertificate(Array(4).fill(L));return contains(c.smallestPositiveInterval,8*Math.sin(Math.PI/(2*Number(L)))**2)&&verifyOpen(Array(4).fill(L),c)}));
 t("rectangular gap uses two longest axes",()=>{const c=openCertificate([3n,10n,5n,8n]);return c.minimizingAxes.join(",")==="1,3"&&contains(c.smallestPositiveInterval,4*Math.sin(Math.PI/20)**2+4*Math.sin(Math.PI/16)**2)});
 t("open eigenvalue vanishes with volume",()=>{const a=openCertificate(Array(4).fill(16n)),b=openCertificate(Array(4).fill(1024n));return cmp(b.smallestPositiveInterval[1],a.smallestPositiveInterval[0])<0&&cmp(b.elementaryUpper,Q(1n,10000n))<0});
 t("Hessian strict small chart and failure at fixed radius",()=>{const a=hessianCertificate(Array(4).fill(8n),Q(1n,10000n)),b=hessianCertificate(Array(4).fill(1024n),Q(1n,10000n));return a.strictConvexityOnLinearSlice&&!b.strictConvexityOnLinearSlice&&eq(a.hessianOperatorErrorUpper,Q(6n,625n))&&verifyHessian(Array(4).fill(8n),Q(1n,10000n),a)});
 t("zero-field Hessian equals free bound",()=>{const c=hessianCertificate(Array(4).fill(5n),Q(0n));return eq(c.restrictedHessianLower,c.free.smallestPositiveInterval[0])&&eq(c.relativeErrorUpper,Q(0n))});
 t("noncommuting Wilson Hessian smoke diagnostics",()=>[0,.0001,.02,.4].every(s=>hessianDiagnostic([2,2,2,2],s).smokePass));
 t("free dispersion exact formula enclosure and singlet",()=>{const c=gaussianCertificate([8n,8n,8n],Q(1n,2n)),x=4*Math.asinh(Math.sin(Math.PI/8));return contains(c.oneQuantumEnergyInterval,x)&&contains(c.globalColorSingletGapInterval,2*x)&&c.colorOscillators===6n*(512n-1n)&&c.removedHarmonicModes===9n&&verifyGaussian([8n,8n,8n],Q(1n,2n),c)});
 t("free color singlet no volume-uniform gap",()=>{const a=gaussianCertificate([8n,8n,8n]),b=gaussianCertificate([1024n,1024n,1024n]);return cmp(b.elementarySingletGapUpper,a.globalColorSingletGapInterval[0])<0&&cmp(b.elementarySingletGapUpper,Q(1n,50n))<0});
 t("physical size scaling of elementary upper",()=>{const a=gaussianCertificate([16n,16n,16n],Q(1n,16n)),b=gaussianCertificate([32n,32n,32n],Q(1n,32n));return eq(a.elementarySingletGapUpper,b.elementarySingletGapUpper)});
 t("forged mass gap flags refused",()=>{const c=openCertificate([2n,2n,2n,2n]);c.physicalGapCertified=true;if(verifyOpen([2n,2n,2n,2n],c))return false;const b=gaussianCertificate([2n,2n,2n]);b.continuumCertified=true;return !verifyGaussian([2n,2n,2n],Q(1n),b)});
 t("invalid arguments rejected",()=>[()=>openCertificate([1n,2n,2n,2n]),()=>openCertificate([2n,2n,2n]),()=>hessianCertificate(Array(4).fill(2n),Q(-1n)),()=>gaussianCertificate([2n,2n,2n],Q(0n)),()=>modeTerm(4n,4n),()=>sinePiRatio(3n,5n),()=>enumerateModes([100,100,100,100]),()=>openCertificate(Array(4).fill(2n),1)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));
