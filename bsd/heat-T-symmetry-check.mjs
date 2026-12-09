// HEAT-049 Lemma A: the norm-17 weight w is invariant under conjugation by i,j,k on all invertible residues mod 17 (78,336 cases). Usage: node bsd/heat-T-symmetry-check.mjs
function quaternionFixtures(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const prime=n=>{if(n<2||n%2===0)return n===2;for(let i=3;i*i<=n;i+=2)if(n%i===0)return false;return true};
 const pf=n=>{let v=[];for(let i=2;i*i<=n;i++){if(n%i===0){v.push(i);while(n%i===0)n/=i}}if(n>1)v.push(n);return v};
 const pow=(a,n,m)=>{let r=1;a=mod(a,m);while(n){if(n%2)r=r*a%m;a=a*a%m;n=Math.floor(n/2)}return r};
 const root=q=>{for(let i=1;i<q;i++)if(i*i%q===q-1)return i;throw Error("root")};
 const leg=(a,q)=>{let u=pow(a,(q-1)/2,q);return u===q-1?-1:u};
 const sign=(r,a2)=>((r%8===1||r%8===7)?1:-1)*((a2/2)%2===0?1:-1);
 function each(r,fn){
  const k=(r-1)/4,R=Math.floor(Math.sqrt(k)),side=2*R+1;
  let head=new Int32Array(k+1);head.fill(-1);
  let next=new Int32Array(side*side);let nn=0;
  for(let u=-R;u<=R;u++)for(let v=-R;v<=R;v++,nn++){const t=u*u+v*v;if(t<=k){next[nn]=head[t];head[t]=nn}}
  let count=0;
  for(let a0=1;a0*a0<=r;a0+=2){const m=(r-a0*a0)/4;for(let u=-Math.floor(Math.sqrt(m));u*u<=m;u++){
   for(let j=head[m-u*u];j>=0;j=next[j]){
    const a2=2*(Math.floor(j/side)-R),a3=2*(j%side-R);fn(a0,2*u,a2,a3);count++;
   }
  }}
  ok(count===r+1,"normal form count "+r);
 }
 const ker=(a0,a1,a2,a3,r,b)=>{
  const A=mod(a0+a1*b,r),B=mod(a2+a3*b,r),C=mod(-a2+a3*b,r),D=mod(a0-a1*b,r);
  ok(mod(A*D-B*C,r)===0,"rank one");
  if(B)return mod(-A*pow(B,r-2,r),r);if(D)return mod(-C*pow(D,r-2,r),r);
  ok(A||C,"nonzero matrix");return r;
 };
 const J=new Int8Array(18);each(17,(a,b,c,d)=>{let h=ker(a,b,c,d,17,4);ok(!J[h],"unique norm17 kernel");J[h]=sign(17,c)});
 ok(Array.from(J).every(v=>v!==0),"full norm17 map");
 ok(Array.from({length:17},(_,j)=>j).filter(j=>J[j]===-1).join(",")==="2,3,6,8,9,11,14,15","published sign check");
 const W=new Int8Array(17**4);W.fill(99);
 function weight(A,B,C,D){let key=((A*17+B)*17+C)*17+D;if(W[key]!==99)return W[key];let s=0;for(let z=1;z<17;z++){let x=(A+B*z)%17,y=(C+D*z)%17;let h=x?y*pow(x,15,17)%17:17;s+=leg(z,17)*J[h]}ok(s%2===0,"integer weight");return W[key]=s/2}
 {let bad=0,tot=0,zeroDet=0;for(let A=0;A<17;A++)for(let B=0;B<17;B++)for(let C=0;C<17;C++)for(let D=0;D<17;D++){const det=mod(A*D-B*C,17);if(!det){zeroDet++;continue}tot++;if(weight(A,B,C,D)!==weight(D,C,B,A))bad++}console.log(JSON.stringify({kconj:{tot,bad}}));
 let bi=0,bj=0;for(let A=0;A<17;A++)for(let B=0;B<17;B++)for(let C=0;C<17;C++)for(let D=0;D<17;D++){if(!mod(A*D-B*C,17))continue;if(weight(A,B,C,D)!==weight(A,mod(-B,17),mod(-C,17),D))bi++;if(weight(A,B,C,D)!==weight(D,mod(-C,17),mod(-B,17),A))bj++}console.log(JSON.stringify({iconj_bad:bi,jconj_bad:bj}));return {rows:[]};}
 const rows=[];
 const PMAX=+process.env.PMAX||200,PMIN=+process.env.PMIN||5,QPER=+process.env.QPER||3,EXP=+process.env.EXP||1,QMAX=+process.env.QMAX||3e6,pairs=[];
 const QMIN=+process.env.QMIN||5;for(let q=QMIN+((1-QMIN)%4+4)%4;q<QMAX;q+=4){if(!prime(q)||q===17)continue;
  let sq=new Uint8Array(q);for(let y=1;y<q;y++)sq[y*y%q]=1;let N=1;for(let x=0;x<q;x++){let v=mod(x*x%q*x-1156*x,q);N+=v===0?1:2*sq[v]}
  let P=(q-1);while(P%2===0)P/=2;for(const r of pf(P)){if(N%r===0||r===17)while(P%r===0)P/=r}
  if(P>1)pairs.push([P,q]);}
 for(const [p0,q] of pairs){const p=p0;
  ok(prime(q)&&q%4===1&&q!==17&&(q-1)%(2*p)===0,"prime conditions");
  ok(8*q*q<Number.MAX_SAFE_INTEGER,"exact integer range");
  let b=root(q),g=2,factors=pf(q-1);while(factors.some(r=>pow(g,(q-1)/r,q)===1))g++;
  let logs=new Int32Array(q);logs.fill(-1);let x=1;for(let j=0;j<q-1;j++){ok(logs[x]<0,"primitive root");logs[x]=j;x=x*g%q}ok(x===1,"primitive cycle");
  let sq=new Uint8Array(q);for(let y=1;y<q;y++)sq[y*y%q]=1;
  let N=1;for(let x=0;x<q;x++){let v=mod(x*x%q*x-1156*x,q);N+=v===0?1:2*sq[v]}
  let admissible=N%p0!==0;
  let seen=new Uint8Array(q+1),S=0;const cv=new Int32Array(q-1);let cinf=0,c0=0;
  each(q,(a0,a1,a2,a3)=>{
   const A=mod(a0+a1*b,q),B=mod(a2+a3*b,q),C=mod(-a2+a3*b,q),D=mod(a0-a1*b,q);
   let h,k;
   if(B){if(!A){h=0;k=-1}else{k=mod(logs[mod(-A,q)]-logs[B],q-1);h=k}}
   else if(D){if(!C){h=0;k=-1}else{k=mod(logs[mod(-C,q)]-logs[D],q-1);h=k}}
   else{ok(A||C,"matrix nonzero");h=q;k=-1}
   const idx=k>=0?k+1:(h===0?0:q);
   ok(!seen[idx],"one quaternion per line");seen[idx]=1;
   if(k<0){const ww=weight(mod(a0+4*a1,17),mod(a2+4*a3,17),mod(-a2+4*a3,17),mod(a0-4*a1,17));if(h===0)c0+=sign(q,a2)*ww;else cinf+=sign(q,a2)*ww;return;}
   const w=weight(mod(a0+4*a1,17),mod(a2+4*a3,17),mod(-a2+4*a3,17),mod(a0-4*a1,17));
   const u=k%p;S=mod(S+u*u*sign(q,a2)*w,p);cv[k]+=sign(q,a2)*w;
  });
  const filled=seen.reduce((a,b)=>a+b,0);ok(filled===q+1,"all projective lines");
  const M=mod(leg(34,q)*S*((p+1)/2),p);
  ok(admissible,"admissibility");
  rows.push({cv:Array.from(cv),c0,cinf,p,p0,q,b,g,N,admissible,SmodP:S,M2modP:M,quaternions:filled,conditionalVanishing:admissible&&M!==0});
 }
 
 return {status:"PASS",rows};
}

quaternionFixtures();
