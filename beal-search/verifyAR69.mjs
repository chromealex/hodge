// AR69 joint cubic unit / Frey trace filters. Exact finite field arithmetic; no newform computation.
function verifyAR69(){
 const assert=(ok,m)=>{if(!ok)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const pow=(a,n,m)=>{let b=1;a=mod(a,m);while(n){if(n%2)b=mod(b*a,m);a=mod(a*a,m);n=Math.floor(n/2)}return b};
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 const expected={67:{4:[4,7],10:[1,10]},199:{4:[1,2,5,6,9,10],10:[2,5,6,9]},1123:{4:[2,3,4,5,6,7,8,9],10:[0,3,4,5,6,7,8]}};
 const rows=[];let projectiveChecks=0,characterChecks=0,traceChecks=0,boundaryChecks=0,cmChecks=0;
 for(const l of [67,199,1123]){
  assert(prime(l)&&l%33===1,"auxiliary prime");
  const roots=Array.from({length:l},(_,i)=>i).filter(x=>pow(x,3,l)===5);
  assert(roots.length===3&&new Set(roots).size===3,"split roots");
  const chi=x=>pow(x,(l-1)/11,l);
  const eps=roots.map(x=>chi(1-4*x+2*x*x));
  assert(eps.every(x=>x!==0&&pow(x,11,l)===1)&&mod(eps.reduce((a,b)=>mod(a*b,l),1),l)===1,"unit characters");
  const characters=[...new Set(Array.from({length:l-1},(_,i)=>chi(i+1)))];
  assert(characters.length===11,"complete scalar characters");
  const sq=Array(l).fill(-1);sq[0]=0;for(let i=1;i<l;i++)sq[i*i%l]=1;
  function trace(d,a,z){
   const w=mod(d*pow(z,3,l)-pow(a,3,l),l);
   if(w===0)return l+1;
   let t=0;for(let x=0;x<l;x++)t-=sq[mod(x**3-3*d*a*z*x+d*(d*z**3+a**3),l)];
   return t;
  }
  for(const s of [1,2]){
   const d=5**s;
   const cm=trace(d,-1,0),cmOther=trace(s===1?25:5,-1,0);
   if(l===67){
    const hits=[];
    for(let t=0;t<=l;t++){
     const a=t===l?1:t,z=t===l?0:1,ap=trace(d,a,z);
     if([cm,cmOther].some(v=>mod(ap-v,11)===0||mod(-ap-v,11)===0))hits.push(t);
     cmChecks++;
    }
    assert(hits.join(",")==="0,67","CM projective classes");
    for(let j=1;j<11;j++)for(const t of hits){
     const a=t===l?1:t,z=t===l?0:1;
     const v=roots.map(x=>mod(z*pow(x,s,l)-a,l));
     assert(v.every(Boolean),"CM boundary is unit");
     assert(new Set(v.map(chi)).size===1,"rational or pure radical characters");
     assert(new Set(eps.map(x=>pow(x,j,l))).size>1,"nontrivial unit characters");
     boundaryChecks++;
    }
   }
   for(const j of [4,10]){
    const passing=[],S=new Set();
    for(let t=0;t<=l;t++){
     projectiveChecks++;
     const a=t===l?1:t,z=t===l?0:1;
     const values=roots.map(x=>mod(z*pow(x,s,l)-a,l));
     assert(values.some(Boolean),"zero vector");
     let hits=0;
     for(const h of characters){
      characterChecks++;
      if(values.every((v,i)=>v===0||mod(h*chi(v),l)===pow(eps[i],j,l)))hits++;
     }
     assert(hits<=1,"unique scalar character");
     if(!hits)continue;
     const ap=trace(d,a,z);traceChecks++;
     S.add(mod(ap,11));S.add(mod(-ap,11));
     passing.push([t===l?"inf":t,ap]);
    }
    const allowed=[...S].sort((a,b)=>a-b);
    assert(allowed.join(",")===expected[l][j].join(","),"joint trace set");
    if(l===67)assert(!allowed.some(a=>a===5||a===6),"CM trace excluded");
    rows.push({l,d,j,roots,unitCharacters:eps,passing,allowed});
   }
  }
 }
 return {status:"PASS_EXACT_JOINT_FILTER",projectiveChecks,characterChecks,traceChecks,boundaryChecks,cmChecks,rows};
}
console.log(JSON.stringify(verifyAR69(),null,2));
