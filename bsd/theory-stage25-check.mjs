import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
function run(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const weights=[[17,0],[13,4],[9,8]];
 function compute(out){
 const n=21,M=out*25,d=24,D=48,mod=(a,m=M)=>((a%m)+m)%m;
 const ipow=(a,e,m=M)=>{let r=1;for(a=mod(a,m);e;e=Math.floor(e/2),a=mod(a*a,m))if(e%2)r=mod(r*a,m);return r};
 const invNum=(a,m=M)=>{let r=m,s=mod(a,m),x=0,y=1;while(s){let q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}assert(r===1,"nonunit scalar");return mod(x,m)};
 const polyAdd=(a,b,s=1,m=M)=>Array.from({length:Math.max(a.length,b.length)},(_,j)=>mod((a[j]||0)+s*(b[j]||0),m));
 const conv=(a,b,m=M)=>{const c=Array(a.length+b.length-1).fill(0);for(let j=0;j<a.length;j++)if(a[j])for(let k=0;k<b.length;k++)if(b[k])c[j+k]+=a[j]*b[k];return c.map(v=>mod(v,m))};
 const pscale=(a,b,m=M)=>a.map(v=>mod(v*mod(b,m),m));
 const psi3=[mod(-(n**4)),0,mod(-6*n*n),0,3];
 const f=[mod(n**6),0,mod(-5*n**4),0,mod(-5*n*n),0,1];
 const yc=[0,mod(-n*n),0,1],y4=conv(yc,yc);
 const cube=a=>conv(conv(a,a),a);
 const psi5=polyAdd(pscale(conv(y4,f),32),cube(psi3),-1);
 const psi7=polyAdd(conv(psi5,cube(psi3)),pscale(conv(y4,cube(f)),128),-1);
 assert(psi7.length===25&&psi7[24]===7,"degree7 division polynomial");
 const F=pscale(psi7,invNum(7));assert(F[d]===1,"monic");
 const pad=a=>Array.from({length:d},(_,j)=>a[j]||0);
 function reduce(a,m=M){a=a.slice();for(let j=a.length-1;j>=d;j--){const t=mod(a[j],m);if(t)for(let k=0;k<d;k++)if(F[k])a[j-d+k]-=t*mod(F[k],m)}return pad(a.slice(0,d)).map(x=>mod(x,m))}
 const pmul=(a,b,m=M)=>reduce(conv(a,b,m),m);
 const R=a=>[mod(a),...Array(D-1).fill(0)],Z=R(0),O=R(1),basis=j=>Array.from({length:D},(_,k)=>+(k===j)),X=basis(1),Y=basis(d);
 const add=(a,b)=>a.map((v,j)=>mod(v+b[j])),neg=a=>a.map(v=>mod(-v)),sub=(a,b)=>add(a,neg(b)),scale=(a,c)=>a.map(v=>mod(v*mod(c))),eq=(a,b)=>a.every((v,j)=>v===b[j]),eq5=(a,b)=>a.every((v,j)=>mod(v-b[j],5)===0);
 function mul(a,b,m=M){
 const aa=a.slice(0,d),ab=a.slice(d),ba=b.slice(0,d),bb=b.slice(d);
 const ac=conv(aa,ba,m),bd=conv(ab,bb,m),adbc=polyAdd(conv(aa,bb,m),conv(ab,ba,m),1,m);
 return reduce(polyAdd(ac,conv(bd,yc,m),1,m),m).concat(reduce(adbc,m))
 }
 function pow(a,e,m=M){let r=O;e=BigInt(e);for(;e;e>>=1n,a=mul(a,a,m))if(e&1n)r=mul(r,a,m);return r}
 const trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a};
 function divrem(a,b){a=trim(a.map(x=>mod(x,5)));b=trim(b.map(x=>mod(x,5)));assert(b.length,"poly zero");let q=Array(Math.max(0,a.length-b.length+1)).fill(0),iv=invNum(b.at(-1),5);
 while(a.length>=b.length){let k=a.length-b.length,t=mod(a.at(-1)*iv,5);q[k]=t;for(let j=0;j<b.length;j++)a[k+j]=mod(a[k+j]-t*b[j],5);trim(a)}return [trim(q),a]}
 function gcd(a,b){while(trim(b).length){let r=divrem(a,b)[1];a=b;b=r}return trim(a)}
 let z=X;const frobX=[];for(let j=1;j<=24;j++){z=pow(z,5,5);if([8,12,24].includes(j))frobX.push(z)}
 assert(eq5(frobX[2],X),"Rabin power 24");for(let j=0;j<2;j++)assert(gcd(F.map(x=>mod(x,5)),sub(frobX[j],X).slice(0,d).map(x=>mod(x,5))).length===1,"Rabin gcd");
 assert(eq5(pow(Y,5n**24n,5),neg(Y)),"quadratic nonsquare");
 function inv(a){
 assert(!eq5(a,Z),"nonunit");
 const aa=a.slice(0,d),bb=a.slice(d),norm=reduce(polyAdd(conv(aa,aa,5),conv(conv(bb,bb,5),yc,5),-1,5),5);
 let r=F.map(x=>mod(x,5)),s=trim(norm),t=[],u=[1];
 while(s.length){let [q,v]=divrem(r,s);[r,s]=[s,v];[t,u]=[u,trim(polyAdd(t,conv(q.length?q:[0],u.length?u:[0],5),-1,5))]}
 assert(r.length===1&&r[0]!==0,"field inverse");const iv=reduce(pscale(t,invNum(r[0],5),5),5);
 let b=pmul(aa,iv,5).concat(pmul(pscale(bb,-1,5),iv,5));
 assert(eq5(mul(a,b),O),"inverse residue");
 for(let j=1;j<M;j*=5){b=mul(b,sub(R(2),mul(a,b)));if(eq(mul(a,b),O))return b}throw Error("inverse lift")
 }
 const div=(a,b)=>mul(a,inv(b));let i=2;for(let q=5;q<M;q*=5){let t=0;while(mod((i+t*q)**2+1,q*5)!==0)t++;assert(t<5,"i lift");i+=t*q}
 const cm=P=>P&&[neg(P[0]),scale(P[1],i)],minus=P=>P&&[P[0],neg(P[1])];
 const eqp=(P,Q)=>!P||!Q?P===Q:eq(P[0],Q[0])&&eq(P[1],Q[1]);
 const valid=P=>!P||eq(mul(P[1],P[1]),sub(pow(P[0],3),scale(P[0],n*n)));
 function sum(P,Q){if(!P)return {P:Q,s:null};if(!Q)return {P,s:null};if(eq(P[0],Q[0])&&eq(P[1],neg(Q[1])))return {P:null,s:null};const s=eqp(P,Q)?div(sub(scale(pow(P[0],2),3),R(n*n)),scale(P[1],2)):div(sub(Q[1],P[1]),sub(Q[0],P[0]));const x=sub(sub(pow(s,2),P[0]),Q[0]),y=sub(mul(s,sub(P[0],x)),P[1]);return {P:[x,y],s}}
 const plus=(P,Q)=>sum(P,Q).P;
 function scalar(P,k){let r=null;if(k<0)return scalar(minus(P),-k);for(;k;k=Math.floor(k/2),P=plus(P,P))if(k%2)r=plus(r,P);return r}
 const P7=[X,Y];assert(valid(P7)&&scalar(P7,7)===null,"7 torsion");
 const pi=P=>plus(minus(P),scalar(cm(P),-2));
 const P7f=pi(P7);assert(valid(P7f)&&eq5(P7f[0],pow(X,5,5))&&eq5(P7f[1],pow(Y,5,5)),"Frobenius orientation");
 let fx=Z;for(let j=d;j>=0;j--)fx=add(mul(fx,P7f[0]),R(F[j]));assert(eq(fx,Z),"Frobenius preserves defining polynomial");
 const columns=[];let xx=O;for(let j=0;j<d;j++){columns.push(xx);xx=mul(xx,P7f[0])}for(let j=0;j<d;j++)columns.push(mul(columns[j],P7f[1]));
 function sigma(a){const b=Array(D).fill(0);for(let j=0;j<D;j++)if(a[j])for(let k=0;k<D;k++)b[k]+=a[j]*columns[j][k];return b.map(v=>mod(v))}
 const apply=(a,k)=>{for(let j=0;j<k;j++)a=sigma(a);return a};
 assert(eq(apply(X,48),X)&&eq(apply(Y,48),Y),"Frobenius order");
 function rel(a){let b=Z;for(let j=0;j<6;j++){b=add(b,a);a=apply(a,8)}return b}
 const q8=5**8;
 let nonSq=null,baseGen=null;const baseCandidates=[];
 for(let j=1;j<D;j++){const v=rel(basis(j));assert(eq(apply(v,8),v),"relative fixed");baseCandidates.push(v);if(!baseGen&&!eq5(apply(v,4),v))baseGen=v;if(!eq5(v,Z)&&eq5(pow(v,(q8-1)/2,5),neg(O))&&!nonSq)nonSq=v;if(nonSq&&baseGen)break}
 if(!nonSq)for(let j=0;j<baseCandidates.length&&!nonSq;j++)for(let k=j+1;k<baseCandidates.length;k++){let v=add(baseCandidates[j],baseCandidates[k]);if(!eq5(v,Z)&&eq5(pow(v,(q8-1)/2,5),neg(O))){nonSq=v;break}}
 assert(nonSq&&baseGen,"degree 8 base generator and nonsquare");
 function sqrt(a){
 if(eq5(a,Z)){assert(eq(a,Z),"zero residue nonzero lift");return Z}
 assert(eq(apply(a,8),a)&&eq5(pow(a,(q8-1)/2,5),O),"square in base");
 let Q=q8-1,s=0;while(Q%2===0){Q/=2;s++}
 let c=pow(nonSq,Q,5),r=pow(a,(Q+1)/2,5),t=pow(a,Q,5),m=s;
 while(!eq5(t,O)){let h=1,tt=mul(t,t,5);while(!eq5(tt,O)){tt=mul(tt,tt,5);h++;assert(h<m,"sqrt search")}const b=pow(c,2**(m-h-1),5);r=mul(r,b,5);c=mul(b,b,5);t=mul(t,c,5);m=h}
 for(let j=1;j<M;j*=5){r=scale(add(r,div(a,r)),invNum(2));if(eq(pow(r,2),a))break}
 assert(eq(pow(r,2),a)&&eq(apply(r,8),r),"sqrt lift");return r
 }
 const sqrt3=sqrt(R(3)),x3=sqrt(scale(add(O,scale(sqrt3,mod(2*invNum(3)))),n*n)),y3=sqrt(sub(pow(x3,3),scale(x3,n*n))),P3=[x3,y3];
 assert(valid(P3)&&scalar(P3,3)===null&&!eqp(cm(P3),P3)&&!eqp(cm(P3),minus(P3)),"3 torsion");
 assert(eq(sigma(x3),pi(P3)[0])&&eq(sigma(y3),pi(P3)[1]),"Frobenius on 3");
 let sqrtN=1;for(let q=5;q<M;q*=5){let t=0;while(mod((sqrtN+t*q)**2-n,q*5)!==0)t++;assert(t<5,"sqrt n");sqrtN+=t*q}
 const P2=[R(n*i),R(n*sqrtN*(1-i))];assert(valid(P2)&&eqp(scalar(P2,2),[Z,Z])&&scalar(P2,4)===null,"4 torsion");
 const fixed=plus(P2,P7);assert(scalar(fixed,28)===null&&scalar(fixed,14)!==null&&scalar(fixed,4)!==null,"fixed order");
 function f1(P,N){let r=P,c=Z;for(const bit of (N-1).toString(2).slice(1)){let v=sum(r,r);assert(v.P&&v.s,"F1 double");r=v.P;c=add(scale(c,2),v.s);if(bit==="1"){v=sum(r,P);assert(v.P&&v.s,"F1 add");r=v.P;c=add(c,v.s)}}assert(eqp(r,minus(P)),"F1 terminal");return scale(c,-invNum(N))}
 const fact=[1];for(let j=1;j<=17;j++)fact.push(fact[j-1]*j);const C=(a,b)=>b<0||b>a?0:Math.round(fact[a]/fact[b]/fact[a-b]);
 function deriv(P,N){
 const ds=[P[0],scale(P[1],2)];for(let r=0;r<=15;r++){let t=Z;for(let j=0;j<=r;j++)t=add(t,scale(mul(ds[j],ds[r-j]),6*C(r,j)));ds.push(r===0?sub(t,R(2*n*n)):t)}
 const f1p=f1(P,N),h=(a,b)=>{if(a===0&&b===1)return f1p;let t=scale(neg(ds[a+b-2]),5**Math.floor(b/4));if(a===0&&b===4)t=add(t,R(2*n*n));if(a===0&&b===8)t=add(t,R(240*n**4));return t};
 const U=Array.from({length:18},()=>Array.from({length:10},()=>Z));U[0][0]=O;
 for(let a=0;a<=16;a++)for(let b=1;b<=9&&a+b<=17;b++){let t=Z;for(let j=0;j<=a;j++)for(let v=0;v<b;v++){if(eq(U[a-j][b-1-v],Z))continue;const c=5**(Math.floor(b/4)-Math.floor((v+1)/4)-Math.floor((b-v-1)/4));t=add(t,scale(mul(h(j,v+1),U[a-j][b-1-v]),C(a,j)*C(b-1,v)*c))}U[a][b]=t}
 return weights.map(([k,l])=>{const b=l+1,p5=5**(Math.floor(b/4)+(b===5?1:0)),d=b===5?1:b,v=U[k-1][b];assert(v.every(x=>x%p5===0),"EK integral");return v.map(x=>mod(x/p5*invNum(d,out),out))})
 }
 const radd=(a,b)=>a.map((v,j)=>mod(v+b[j],out)),rscale=(a,k)=>a.map(v=>mod(v*k,out)),req=(a,b)=>a.every((v,j)=>v===b[j]),rsigma=a=>sigma(a).map(v=>mod(v,out));
 function rapply(a,k){for(let j=0;j<k;j++)a=rsigma(a);return a}
 function sumTrace(a,count,step){let t=Z;for(let j=0;j<count;j++){t=radd(t,a);a=rapply(a,step)}return t}
 const sums=[24];for(let k=1;k<24;k++){let s=k*F[d-k];for(let j=1;j<k;j++)s+=F[d-j]*sums[k-j];sums.push(mod(-s,out))}
 const algTrace=a=>mod(2*a.slice(0,d).reduce((s,v,j)=>s+v*sums[j],0),out);
 let unweighted=deriv(fixed,28),weighted=[0,0,0],checks=0,seedRows=[];
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a||b){
 const T=plus(scalar(P3,a),scalar(cm(P3),b)),P=plus(fixed,T);assert(valid(P)&&scalar(P,84)===null&&scalar(P,42)!==null&&scalar(P,28)!==null&&scalar(P,12)!==null,"CRT point");
 const sign=mod(a*a+b*b,3)===1?1:-1,K=deriv(P,84);unweighted=unweighted.map((v,j)=>radd(v,K[j]));
 const values=K.map((v,j)=>{const inner=sumTrace(v,6,8);assert(req(rapply(inner,8),inner),"inner invariant");const outer=sumTrace(inner,8,1),direct=sumTrace(v,48,1);assert(req(outer,direct)&&outer.slice(1).every(x=>x===0),"nested trace");assert(outer[0]===algTrace(v),"algebraic trace");weighted[j]=mod(weighted[j]+sign*outer[0],out);checks++;return outer[0]});
 seedRows.push({a,b,sign,traces:values});
 if(a===1&&b===0){const Fp=pi(P),next=deriv(Fp,84);assert(next.every((v,j)=>req(v,rsigma(K[j]))),"EK Frobenius equivariance")}
 }
 const distrib=deriv(scalar(fixed,3),28);for(let j=0;j<3;j++)assert(req(unweighted[j],rscale(distrib[j],ipow(3,weights[j][0]-weights[j][1],out))),"distribution");
 const pi0=mod(-1-2*i,out),pibar=mod(-1+2*i,out);
 const values=weights.map(([k,l],j)=>{const e2=mod(1-ipow(pi0,l,out)*ipow(invNum(pibar,out),k,out),out);return {k,l,trace:weighted[j],V:mod(mod(weighted[j]*ipow(8*n*n,l,out),out)*e2,out),euler2:e2}});
 return {precision:out,degree:D,baseDegree:8,relativeDegree:6,seedCount:8,representedPoints:384,nestedTraceChecks:checks,distributionChecks:3,frobeniusEKChecks:3,seedRows,values};
 }
 const a=compute(125),b=compute(625);for(let j=0;j<3;j++)assert(a.values[j].V===b.values[j].V%125&&a.values[j].trace===b.values[j].trace%125,"precision replay");assert(new Set(a.values.map(v=>v.V%5)).size===1,"common residue");return {curve:21,p:5,runs:[a,b],actualTarget10011KatzValuesComputed:0,newRankEqualities:0,tests:"PASS"};
}
const result=run();
assert.deepEqual(result,JSON.parse(readFileSync(new URL("theory-stage25-results.json",import.meta.url),"utf8")));
console.log(JSON.stringify(result,null,2));
