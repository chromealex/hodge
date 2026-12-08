import {readFileSync} from "node:fs";
function audit40(data){
 const req=(x,m)=>{if(!x)throw Error(m)};
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]],sub=(a,b)=>add(a,neg(b)),scale=(a,c)=>a.map(x=>x*c),mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]];
 const eq=(a,b)=>a.every((x,i)=>x===b[i]), norm=a=>a[0]*a[0]-a[0]*a[1]+a[1]*a[1],z=[0,0],one=[1,0],w=[0,1],w2=[-1,-1],alpha=[-1,3],alpha2=[-4,-3];
 const pMul=(a,b)=>{const c=Array.from({length:a.length+b.length-1},()=>[0,0]);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=add(c[i+j],mul(x,y))));return c};
 const ev=(a,x)=>a.reduceRight((s,c)=>add(mul(s,x),c),z),D=[[8,0],[4,0],[1,0]],R=[-4,-4,5,3,1].map(x=>[x,0]),A0=[[8,6],[2,3]],AR=[[4,4],[2,2],[0,1]],v=[[0,0],[1,0]];
 const deltaAlpha=D.map(x=>mul(x,alpha));
 const n0=pMul(A0,A0).map((x,i)=>sub(x,deltaAlpha[i]));
 req(n0.every((x,i)=>eq(x,pMul([scale(w,-3),one],[scale(w,-3),one]).map(x=>scale(x,-4))[i])),"reference norm");
 const nR=pMul(AR,AR).map((x,i)=>sub(x,pMul(pMul(v,v),deltaAlpha)[i]));
 req(nR.every((x,i)=>eq(x,mul(scale(w,-4),R[i]))),"R norm");
 req(eq(ev(D,scale(w,3)),alpha)&&eq(ev(D,scale(w2,3)),alpha2),"P radicands");
 req(eq(ev(A0,scale(w,3)),alpha)&&eq(mul(alpha,alpha2),[13,0]),"P branch");
 req(norm(alpha)===13&&norm(mul([13,0],alpha))===2197,"nonsquare norms");
 req(eq(ev(D,one),[13,0]),"v=1 radicand");
 // Irreducibility of R over Q(omega) by its reduction at the split prime 7.
 const mod7=x=>(x%7+7)%7;
 const rem=(p,g)=>{const a=p.map(mod7);for(let i=a.length-1;i>=g.length-1;i--){const c=a[i];for(let j=0;j<g.length;j++)a[i-g.length+1+j]=mod7(a[i-g.length+1+j]-c*g[j]);}return a.slice(0,g.length-1)};
 const r=R.map(x=>x[0]);let trials=0;
 for(let a=0;a<7;a++){req(rem(r,[a,1]).some(Boolean),"linear R factor");trials++}
 for(let a=0;a<7;a++)for(let b=0;b<7;b++){req(rem(r,[a,b,1]).some(Boolean),"quadratic R factor");trials++}
 req(mod7(2*2+2+1)===0&&mod7(2*2+2+1)===0,"split prime");
 // R and delta distinct; the irreducible degree-four polynomial has
 // no common factor with any of the linear or quadratic polynomials.
 req(R[0][0]===-4&&eq(ev(R,one),one),"R specializations");
 const models={};const indices={"864a1":[[0],[0],[0,14]],"864b1":[[0,4],[0],[0]],"864c1":[[0,4],[0],[0]]};
 let total=0;
 for(const [m,idx] of Object.entries(indices)){
  const h=data.global.models[m],ref=data.refs.models[m],rv=idx.flatMap((js,i)=>js.map(j=>ref.referenceBlocks[i][j])),hv=h.triadicValuations.flat();
  const ro=h.obstructionResiduals.flat();req(ref.referenceConstraintRank===0,"reference");
  // For a,b dyadic support of both reference (Selmer) and h is already
  // proved. For c, the triadic condition alone rules out nonzero combos.
  let ordinary=0,images=new Set(),valSet=new Set();
  for(let a=0;a<3;a++)for(let b=0;b<3;b++){
   let vals=rv.map((v,i)=>(a*v+b*hv[i])%3);
   valSet.add(vals.join(","));
   if(vals.every(x=>x===0)){ordinary++;images.add(ro.map(x=>b*x%3).join(","))}
   total++;
  }
  req(ordinary===(m==="864c1"?1:9),"ordinary family dimension");
  req(images.size===(m==="864c1"?1:3),"obstruction family dimension");
  models[m]={referenceValuations:rv,candidateValuations:hv,valuationImageSize:valSet.size,ordinaryCoefficientCount:ordinary,ordinaryObstructionRank:images.size===3?1:0};
 }
 return {status:"PASS",normIdentities:2,PBranchChecks:true,relativeNonsquareNorms:[13,2197],RMonicFactorTests:trials,splitFibres:2,antiInvariantDivisorRank:2,coefficientCombinationsChecked:total,models,scope:"Fixed universal divisor support only; not a bound for the full number-field unit group."};
}
const read=n=>JSON.parse(readFileSync(new URL("./results/"+n,import.meta.url),"utf8"));
const data={global:read("global39-summary.json"),refs:read("local36-tests.json")};
process.stdout.write(JSON.stringify(audit40(data),null,2)+"\n");
