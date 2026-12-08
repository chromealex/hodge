// Character and branch-bound bookkeeping only; no arithmetic specialization claimed.
function verify(){
 const parity=x=>{let s=0;while(x){s^=1;x&=x-1;}return s;};
 let rows=[],checks=0;
 for(let b=1;b<=8;b++){
  const n=1<<b,chi=(a,g)=>parity(a&g)?-1:1;
  for(let a=0;a<n;a++)for(let c=0;c<n;c++){
   let s=0;for(let g=0;g<n;g++)s+=chi(a,g)*chi(c,g);
   if(s!==(a===c?n:0))throw Error("orthogonality");checks++;
  }
  for(let a=1;a<n;a++)for(let g=0;g<n;g++){
   let s=1;for(let i=0;i<b;i++)if(a>>i&1)s*=chi(1<<i,g);
   if(s!==chi(a,g))throw Error("descent");checks++;
  }
  const m=Array.from({length:b},(_,i)=>Math.ceil(6/2**i)).reduce((a,c)=>a+c,0);
  const twoGenus=2+(n/2)*(m-4);
  if(twoGenus<4*(n-1))throw Error("branch lower bound");
  rows.push({b,vertices:n,abelianDimension:2*(n-1),nontrivialQuadraticCovers:n-1,divisionCovers:14*(n-1),griesmerBranchLower:m,coverGenusLower:twoGenus/2});
 }
 // All nonzero coefficient pairs modulo 13 are represented by 14 lines.
 let classes=new Set();for(let x=0;x<13;x++)for(let y=0;y<13;y++){if(!x&&!y)continue;if(!x){classes.add("0:1");continue;}let k=1;while(x*k%13!==1)k++;classes.add("1:"+y*k%13);}
 if(classes.size!==14)throw Error("projective lines");
 return {status:"PASS",checks,rows,projectiveCoefficientLines:classes.size,rationalSpecializationsComputed:false};
}
console.log(JSON.stringify(verify(),null,2));
