// AR66 exact finite-ring unit class certificate; no curve point computation.
function verifyAR66(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const mod=(a,m)=>(a%m+m)%m;
 const sp=(a,n,m)=>{let b=1;a=mod(a,m);while(n){if(n%2)b=mod(b*a,m);a=mod(a*a,m);n=Math.floor(n/2)}return b};
 const specs=[
  [2,[-1,1,0],[0,1,6],[1,2,3,4,5,6,7,8,9,10]],
  [3,[-2,0,1],[0,6,2],[1,6,9]],
  [4,[-1,0,61],[0,6,6],[1,2,3,4,5,6,7,8,9,10]],
  [5,[1,-4,2],[0,6,4],[4,10]]
 ];
 let regularChecks=0,singularChecks=0,auxChecks=0,scaleChecks=0,reciprocityChecks=0;const results=[];
 for(const [D,eps,expectedLog,expected] of specs){
  const mul=(a,b,M=121)=>{let c=[0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[(i+j)%3]=mod(c[(i+j)%3]+a[i]*b[j]*(i+j>=3?D:1),M);return c};
  const pow=(a,n,M=121)=>{let b=[1,0,0];while(n){if(n%2)b=mul(a,b,M);a=mul(a,a,M);n=Math.floor(n/2)}return b};
  const log=a=>pow(a,120).map((v,i)=>{const x=v-(i===0?1:0);assert(x%11===0,"nonunit log");return mod(x/11,11)});
  const L=log(eps);assert(L.join(",")===expectedLog.join(","),"unit log");
  const roots=Array.from({length:121},(_,i)=>i).filter(i=>mod(i**3-D,121)===0);
  assert(roots.length===1,"unique lifted root");const R=roots[0];
  const quad=(a,b)=>[mod(a[0]*b[0]-a[1]*b[1],121),mod(a[0]*b[1]+a[1]*b[0]-a[1]*b[1],121)];
  const qp=(a,n)=>{let b=[1,0];while(n){if(n%2)b=quad(b,a);a=quad(a,a);n=Math.floor(n/2)}return b};
  const ev=a=>[mod(a[0]-a[2]*R*R,121),mod(a[1]*R-a[2]*R*R,121)];
  const U=qp(ev(eps),120);assert(U[1]%11===0,"quadratic log");
  const ulog=mod(U[1]/11,11);assert(ulog!==0&&ulog===mod(L[1]*R-L[2]*R*R,11),"nonzero singular projection");
  const l=67,lr=Array.from({length:l},(_,i)=>i).filter(i=>sp(i,3,l)===D);
  assert(lr.length===0||lr.length===3,"67 factorization");
  const auxRoots=lr.length===3?lr:[];
  let g=0;for(let i=2;i<l;i++){g=sp(i,6,l);if(g!==1)break}
  assert(g!==1&&sp(g,11,l)===1,"character generator");
  const eps67= D===4?[-1,0,34]:eps;
  const charE=auxRoots.map(x=>sp(eps67[0]+eps67[1]*x+eps67[2]*x*x,6,l));
  assert(charE.every(Boolean),"unit at67");
  const fieldRows=[];
  for(const s of [1,2]){
   const Xs=s===1?[0,1,0]:[0,0,1],T=mod(R**s,121);
   const sub=t=>Xs.map((x,i)=>mod(x-(i===0?t:0),121));
   const sing=qp(ev(sub(T)),120);
   assert(sing[1]===0,"singular projection vanishes");singularChecks++;
   const regular=[];
   for(let t=1;t<121;t++)if(t%11!==0&&mod(D**s-t**3,11)!==0){
    const z=log(sub(t));let hits=[];
    for(let j=0;j<11;j++){regularChecks++;if(mod(z[1]-j*L[1],11)===0&&mod(z[2]-j*L[2],11)===0)hits.push(j);}
    assert(hits.length<=1,"unit class unique");
    if(hits.length){
     const j=hits[0];regular.push([t,j]);
     for(const r of s===1?[7,13,19]:[5,17,23]){
      for(let c0=1;c0<11;c0++){
       let count=0;
       for(let v=0;v<11;v++){
        const c=c0+11*v,a=mod(sp(c,r,121)*sp(D,Math.floor(r/3),121),121);
        const zz=log(sub(t).map(x=>mod(a*x,121)));
        if(zz.every((x,i)=>mod(x-j*L[i],11)===0))count++;
       }
       assert(count===1,"unique scale lift");scaleChecks++;
      }
     }
    }
   }
   const regularClasses=[...new Set(regular.map(x=>x[1]))].sort((a,b)=>a-b);
   const auxClasses=[];
   if(auxRoots.length){
    for(let j=0;j<11;j++){
     let witness=null;
     // t=-1 denotes infinity; zero residue components impose no condition.
     for(let t=-1;t<67;t++){
      const values=auxRoots.map(x=>t===-1?1:mod(sp(x,s,67)-t,67));
      for(let h=0;h<11;h++){
       auxChecks++;
       if(values.every((x,i)=>x===0||mod(sp(x,6,67)*sp(g,h,67),67)===sp(charE[i],j,67))&&!witness)witness=[t,h];
      }
     }
     if(witness)auxClasses.push(j);
    }
   }else auxClasses.push(...Array.from({length:11},(_,i)=>i));
   const remaining=regularClasses.filter(j=>j!==0&&auxClasses.includes(j));
   assert(remaining.join(",")===expected.join(","),"remaining class regression D="+D+" s="+s);
   fieldRows.push({s,T,regular,regularClasses,auxClasses,remaining});
  }
  for(const [t,j] of fieldRows[0].regular){
   const t2=mod(D*sp(t,109,121),121);
   assert(fieldRows[1].regular.some(([x,k])=>x===t2&&k===j),"reciprocal local chart");reciprocityChecks++;
  }
  assert(fieldRows[0].regular.length===fieldRows[1].regular.length,"chart count");
  results.push({D,R,unitLog:L,quadraticUnitLog:ulog,roots67:auxRoots,unitCharacters67:charE,charts:fieldRows});
 }
 return {status:"PASS_EXACT_UNIT_FILTER",regularChecks,singularChecks,auxChecks,scaleChecks,reciprocityChecks,results};
}
console.log(JSON.stringify(verifyAR66(),null,2));
