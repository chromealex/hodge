function run(){
 const assert=(x,s)=>{if(!x)throw Error(s)},m=(x,p)=>(x%p+p)%p;
 const inv=(x,p)=>{for(let i=1;i<p;i++)if(m(x*i,p)===1)return i;throw Error("nonunit")};
 const det=(B,p)=>m(B[0][0]*B[1][1]-B[0][1]*B[1][0],p);
 function verify(B,v,zq,p){
 const d=det(B,p);if(!d)return false;
 const a=m((B[1][1]*v[0]-B[0][1]*v[1])*inv(d,p),p),
 b=m((-B[1][0]*v[0]+B[0][0]*v[1])*inv(d,p),p);
 const z=[m(-a*zq,p),m(-b*zq,p),zq];
 assert(m(B[0][0]*z[0]+B[0][1]*z[1]+v[0]*z[2],p)===0&&m(B[1][0]*z[0]+B[1][1]*z[1]+v[1]*z[2],p)===0,"reciprocity");
 const c=[det([[B[0][1],v[0]],[B[1][1],v[1]]],p),m(-det([[B[0][0],v[0]],[B[1][0],v[1]]],p),p),d];
 assert(c.every((x,j)=>m(x*zq*inv(d,p),p)===z[j]),"cofactor");
 if(zq!==0){
 const d1=det([[v[0],B[0][1]],[v[1],B[1][1]]],p),
 d2=det([[B[0][0],v[0]],[B[1][0],v[1]]],p);
 assert((d1!==0)===(z[0]!==0)&&(d2!==0)===(z[1]!==0),"replacement");
 }
 return true;
 }
 let count=0,matrices=0;
 const p=5;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
 const B=[[a,b],[c,d]];if(!det(B,p))continue;matrices++;
 for(let i=0;i<p;i++)for(let j=0;j<p;j++)for(let z=0;z<p;z++){verify(B,[i,j],z,p);count++;}
 }
 let random=0,seed=421;
 const next=p=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%p};
 for(const p of [13,29,61,997])for(let n=0;n<1000;n++){
 let B;do{B=[[next(p),next(p)],[next(p),next(p)]]}while(!det(B,p));
 verify(B,[next(p),next(p)],next(p),p);random++;
 }
 const densities=[];
 for(const p of [5,13,61]){
 let both=0,one=0;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let z=0;z<p;z++){if(a!==0&&z!==0)one++;if(a!==0&&b!==0&&z!==0)both++}
 assert(one===p*(p-1)**2&&both===(p-1)**3,"density count");
 densities.push({p,total:p**3,oneReplacement:one,bothReplacements:both});
 }
 assert(count===60000&&matrices===480&&random===4000,"coverage");
 return {status:"PASS_EXACT_COFACTOR_EXCHANGE",matricesF5:matrices,exhaustiveF5Cases:count,deterministicSampleCases:random,densities,scope:"synthetic finite-field identities and counting, not arithmetic Chebotarev samples or Selmer computation"};
}
console.log(JSON.stringify(run(), null, 2));
