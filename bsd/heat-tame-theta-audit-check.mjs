// HEAT-029: independent finite computations; tame implication is conditional on Jaswal's unverified preprint.
function verify(){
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
 const rows=[];
 for(const [p,q] of [[5,41],[7,29],[11,89],[13,53],[840139,3360557]]){
  ok(prime(p)&&prime(q)&&q%4===1&&q!==17&&(q-1)%(2*p)===0,"prime conditions");
  ok(8*q*q<Number.MAX_SAFE_INTEGER,"exact integer range");
  let b=root(q),g=2,factors=pf(q-1);while(factors.some(r=>pow(g,(q-1)/r,q)===1))g++;
  let logs=new Int32Array(q);logs.fill(-1);let x=1;for(let j=0;j<q-1;j++){ok(logs[x]<0,"primitive root");logs[x]=j;x=x*g%q}ok(x===1,"primitive cycle");
  let sq=new Uint8Array(q);for(let y=1;y<q;y++)sq[y*y%q]=1;
  let N=1;for(let x=0;x<q;x++){let v=mod(x*x%q*x-1156*x,q);N+=v===0?1:2*sq[v]}
  let admissible=N%p!==0;
  let seen=new Uint8Array(q+1),S=0;
  each(q,(a0,a1,a2,a3)=>{
   const A=mod(a0+a1*b,q),B=mod(a2+a3*b,q),C=mod(-a2+a3*b,q),D=mod(a0-a1*b,q);
   let h,k;
   if(B){if(!A){h=0;k=-1}else{k=mod(logs[mod(-A,q)]-logs[B],q-1);h=k}}
   else if(D){if(!C){h=0;k=-1}else{k=mod(logs[mod(-C,q)]-logs[D],q-1);h=k}}
   else{ok(A||C,"matrix nonzero");h=q;k=-1}
   const idx=k>=0?k+1:(h===0?0:q);
   ok(!seen[idx],"one quaternion per line");seen[idx]=1;
   if(k<0)return;
   const w=weight(mod(a0+4*a1,17),mod(a2+4*a3,17),mod(-a2+4*a3,17),mod(a0-4*a1,17));
   const u=k%p;S=mod(S+u*u*sign(q,a2)*w,p);
  });
  const filled=seen.reduce((a,b)=>a+b,0);ok(filled===q+1,"all projective lines");
  const M=mod(leg(34,q)*S*((p+1)/2),p);
  ok(admissible&&M!==0,"nonzero certificate");
  rows.push({p,q,b,g,N,admissible,SmodP:S,M2modP:M,quaternions:filled,conditionalVanishing:admissible&&M!==0});
 }
 ok(rows[0].M2modP===4&&rows[4].M2modP===833016,"fixture residues");
 return {status:"PASS",rows};
}
function verifyAt3(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
 const canon=(c,d)=>{let k=1024;for(let u=1;u<32;u+=2)k=Math.min(k,32*mod(c*u,32)+mod(d*u,32));return k};
 const P=[...new Set(Array.from({length:1024},(_,i)=>i).filter(i=>(i%32)%2||Math.floor(i/32)%2).map(i=>canon(Math.floor(i/32),i%32)))].sort((a,b)=>a-b);
 const I=new Map(P.map((x,i)=>[x,i])),idx=Array.from({length:1024},(_,i)=>I.get(canon(i>>5,i%32)));
 const vec=[-1,1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-2,0,0,2,2,0,0,-2,-1,1,1,-1,0,0,1];
 function sym(a,b){a=mod(a,b);const g=gcd(a,b);a/=g;b/=g;let h0=0,h1=1,k0=1,k1=0,out=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];let h=q*h1+h0,k=q*k1+k0,det=h*k1-h1*k;ok(Math.abs(det)===1,"edge");out+=vec[idx[32*mod(det*k,32)+mod(k1,32)]];[h0,h1,k0,k1]=[h1,h,k1,k]}return out}
 function jac(a,n){a=mod(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
 const D=34,p=5,disc=136,chi=Array.from({length:disc},(_,u)=>u).filter(u=>gcd(u,disc)===1).map(u=>[u,jac(disc,u)]);
 const cache=new Map();
 function twist(a,b){a=mod(a,b);let g=gcd(a,b);a/=g;b/=g;let key=a+"/"+b;if(cache.has(key))return cache.get(key);let v=chi.reduce((s,[u,v])=>s+v*sym(a*disc+u*b,b*disc),0);cache.set(key,v);return v}
 ok(sym(0,1)===1&&twist(0,1)===0,"symbol normalization");

 const bins=Array(3).fill(0);
 for(let a=1;a<9;a++)if(a%3){let x=a%3===1?a:9-a,j=[1,4,7].indexOf(x);ok(j>=0,"class");bins[j]+=twist(a,9)}
 let h=[bins.reduce((a,b)=>a+b,0),bins[1]+2*bins[2],bins[2]];
 ok(twist(0,1)===0&&h[0]===0&&h[1]%3===0&&h[2]%3!==0,"3-adic signed coefficient");
 ok(bins.join(",")==="128,-64,-64","exact bins");
 return {bins,rawMoments:h,LPlusC2mod3:(((-h[2])%3)+3)%3};
}
console.log(JSON.stringify({tame:verify(),signed3:verifyAt3()},null,2));
