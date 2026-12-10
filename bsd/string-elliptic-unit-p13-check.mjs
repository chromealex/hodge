function run() {
 const assert=(x,m)=>{if(!x)throw Error(m)}, mod=(a,m)=>(a%m+m)%m;
 const p=13,q=13007107049,pi=[-114035,-1768],P=[3,2],a=[2,1],ell=[25,52],M=[-1972,14008],F=[pi[0]-1,pi[1]];
 const prime=n=>{if(n<2||n%2===0)return n===2;for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return true};
 const base=131072;assert(prime(q)&&pi[0]**2+pi[1]**2===q&&(q-1)%p===0&&q<base*base&&2*q*base<Number.MAX_SAFE_INTEGER,"field");
 const m=x=>mod(x,q),mul=(x,y)=>{x=m(x);y=m(y);return m(m(Math.floor(x/base)*y)*base+(x%base)*y)};
 function pow(a,n){let r=1;for(a=m(a);n;n=Math.floor(n/2),a=mul(a,a))if(n%2)r=mul(r,a);return r}
 function inv(a){let b=q,u=1,v=0;a=m(a);while(b){let k=Math.floor(a/b);[a,b]=[b,a-k*b];[u,v]=[v,u-k*v]}assert(a===1,"inverse");return m(u)}
 const I=mul(-pi[0],inv(pi[1]));assert(mul(I,I)===q-1,"i");
 function sqrt(n){n=m(n);if(!n)return 0;if(pow(n,(q-1)/2)!==1)return null;let s=0,d=q-1;while(d%2===0){s++;d/=2}let z=2;while(pow(z,(q-1)/2)!==q-1)z++;let c=pow(z,d),r=pow(n,(d+1)/2),t=pow(n,d);while(t!==1){let i=1,u=mul(t,t);while(u!==1){u=mul(u,u);i++;assert(i<s,"sqrt")}let b=pow(c,2**(s-i-1));r=mul(r,b);c=mul(b,b);t=mul(t,c);s=i}return r}
 function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&m(y+v)===0)return null;let k=x===u?mul(m(3*mul(x,x)-1),inv(2*y)):mul(m(v-y),inv(u-x));let z=m(mul(k,k)-x-u);return [z,m(mul(k,x-z)-y)]}
 const neg=P=>P?[P[0],m(-P[1])]:null;
 function sm(P,n){if(n<0)return sm(neg(P),-n);let r=null;for(;n;n=Math.floor(n/2),P=add(P,P))if(n%2)r=add(r,P);return r}
 const ii=P=>P?[m(-P[0]),mul(I,P[1])]:null;
 const gm=(P,[a,b])=>add(sm(P,a),sm(ii(P),b));
 const gdiv=([a,b],[c,d])=>{let n=c*c+d*d,u=(a*c+b*d)/n,v=(b*c-a*d)/n;assert(Number.isInteger(u)&&Number.isInteger(v),"Gaussian division");return [u,v]};
 let nextx=2;
 function generator(f,nonzeroCheck){let co=gdiv(F,f);for(let n=0;n<100;n++){let x=nextx++,y=sqrt(m(mul(mul(x,x),x)-x));if(y===null)continue;let T=gm([x,y],co);assert(!gm([x,y],F),"CM Frobenius");if(!T||!nonzeroCheck(T))continue;assert(!gm(T,f),"annihilator");return T}throw Error("generator")}
 const points=[generator([4,0],P=>!!gm(P,[2,-2])),generator([4,1],P=>!!P),generator([4,-1],P=>!!P),generator(P,P=>!!P),generator(ell,P=>!!P),generator(a,P=>!!P)];
 const [P4,P17a,P17b,Pp,Pl,Pa]=points,roots=[Pa[0],sm(Pa,2)[0]];
 assert(roots[0]!==roots[1]&&m(roots[0]+roots[1])===0,"theta roots");
 const rootSq=mul(roots[0],roots[0]);
 const table=(P,n)=>{let r=[null];for(let i=1;i<n;i++)r.push(add(r[i-1],P));assert(!add(r[n-1],P),"order");return r};
 const A=table(P17a,17),B=table(P17b,17),C=table(Pp,p),D=table(Pl,3329);
 const leg=new Set(Array.from({length:8},(_,i)=>(i+1)**2%17));
 let primitive=2;for(;primitive<3329;primitive++){let s=new Set(),x=1;for(let j=0;j<3328;j++){s.add(x);x=x*primitive%3329}if(s.size===3328)break}
 let weights=new Int32Array(3329),d=1;for(let t=0;t<3328;t++){weights[d]=t%p;d=d*primitive%3329}
 const invp=Array.from({length:p},(_,x)=>x?Array.from({length:p},(_,i)=>i).find(i=>x*i%p===1):0);
 const pairs=[];for(let l=1;l<=1664;l++){assert(weights[l]===weights[3329-l],"opposite tame pair");if(weights[l])pairs.push([D[l][0],D[l][1],weights[l],mul(D[l][1],D[l][1])])}
 let product=1,checked=0,nonzeroWeights=0,bin=Array(p).fill(1),directChecks=0;
 const pre=new Float64Array(pairs.length),den=new Float64Array(pairs.length);
 for(const u of [[1,0],[3,2]])for(let i=1;i<17;i++)for(let j=1;j<17;j++){
 const prefix=add(add(gm(P4,u),A[i]),B[j]),s=(u[0]===1?1:-1)*(leg.has(i*j%17)?1:-1);
 for(let k=1;k<p;k++){
 const [x,y]=add(prefix,C[k]),y2=mul(y,y),y4=mul(2,y),chi=mod(s*k,p),ic=invp[chi];
 let acc=1;
 for(let l=0;l<pairs.length;l++){let delta=m(pairs[l][0]-x);assert(delta!==0,"disjoint torsion x");den[l]=delta;pre[l]=acc;acc=mul(acc,delta)}
 let invAcc=inv(acc);
 for(let l=pairs.length-1;l>=0;l--){
 const [xx,yy,w,yy2]=pairs[l],iv=mul(invAcc,pre[l]);invAcc=mul(invAcc,den[l]);
 const d2=mul(iv,iv),aa=m(mul(m(y2+yy2),d2)-x-xx),cc=mul(mul(y4,yy),d2),aa2=mul(aa,aa),cc2=mul(cc,cc),t=m(aa2+cc2-rootSq);
 const f=m(mul(t,t)-mul(4,mul(aa2,cc2)));assert(f!==0,"theta nonzero");
 const wt=ic*w%p;bin[wt]=mul(bin[wt],f);nonzeroWeights+=2;
 if(directChecks<2000){const pp=add([x,y],[xx,yy]),pm=add([x,y],[xx,m(-yy)]);assert(pp&&pm,"direct points");const direct=mul(m(mul(pp[0],pp[0])-rootSq),m(mul(pm[0],pm[0])-rootSq));assert(direct===f,"paired product");directChecks++}
 }
 assert(invAcc===1,"batch inverse");checked+=3328;
 }}
 for(let w=1;w<p;w++)product=mul(product,pow(bin[w],w));
 let zeta=1;for(let x=2;zeta===1;x++)zeta=pow(x,(q-1)/p);
 assert(pow(zeta,p)===1,"mu p");const residue=pow(product,(q-1)/p),log=Array.from({length:p},(_,i)=>pow(zeta,i)).indexOf(residue);
 assert(checked===20447232&&log>=0,"coverage");
 return {status:"PASS_EXACT_PAIRED_RAY_ORBIT",p,q,pi,P,ell,a,M,i:I,points,thetaXRoots:roots,ellPrimitive:primitive,orbitSize:checked,nonzeroWeights,pairedEvaluations:nonzeroWeights/2,directChecks,bins:bin,product,zeta,residue,log,nonzero:log!==0};
}
console.log(JSON.stringify(run(), null, 2));
