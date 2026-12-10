function run() {
 const assert=(x,m)=>{if(!x)throw Error(m)}, mod=(a,m)=>(a%m+m)%m;
 const p=5,q=607087681,pi=[-21759,-11560],a=[3,2],ell=[1,10],M=[-544,1428],F=[pi[0]-1,pi[1]];
 const prime=n=>{if(n<2||n%2===0)return n===2;for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return true};
 const base=1048576;
 assert(prime(q)&&pi[0]**2+pi[1]**2===q&&(q-1)%5===0&&2*q*base<Number.MAX_SAFE_INTEGER,"field");
 const m=x=>mod(x,q),mul=(x,y)=>{x=m(x);y=m(y);return m(m(Math.floor(x/base)*y)*base+(x%base)*y)};
 function pow(a,n){assert(Number.isInteger(n)&&n>=0,"exponent");let r=1;for(a=m(a);n;n=Math.floor(n/2),a=mul(a,a))if(n%2)r=mul(r,a);return r}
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
 function generator(f,nonzeroCheck){let co=gdiv(F,f);for(let n=0;n<100;n++){let x=nextx++,y=sqrt(m(mul(mul(x,x),x)-x));if(y===null)continue;let P=[x,y];assert(!gm(P,F),"CM Frobenius");let T=gm(P,co);if(!T||!nonzeroCheck(T))continue;assert(!gm(T,f),"annihilator");return T}throw Error("generator")}
 const P4=generator([4,0],P=>!!gm(P,[2,-2])), P17a=generator([4,1],P=>!!P),P17b=generator([4,-1],P=>!!P),P5=generator([2,1],P=>!!P),Pl=generator(ell,P=>!!P),Pa=generator(a,P=>!!P);
 const gpoints=[P4,P17a,P17b,P5,Pl,Pa];
 assert(gpoints.every(([x,y])=>mul(y,y)===m(mul(mul(x,x),x)-x)),"curve points");
 const roots=Array.from({length:6},(_,j)=>sm(Pa,j+1)[0]);assert(new Set(roots).size===6,"theta roots");
 const table=(P,n)=>Array.from({length:n},(_,i)=>sm(P,i));
 const A=table(P17a,17),B=table(P17b,17),C=table(P5,5),D=table(Pl,101);
 const U=[[1,0],[3,2]];
 const leg=new Set(Array.from({length:8},(_,i)=>(i+1)**2%17));
 let primitive=2;for(;primitive<101;primitive++){let s=new Set(),x=1;for(let j=0;j<100;j++){s.add(x);x=x*primitive%101}if(s.size===100)break}
 let h=1;for(let j=0;j<4;j++)h=h*primitive%101;let tame=1;for(let j=0;j<25;j++)tame=tame*primitive%101;
 const weights=new Map();let hj=1;for(let j=0;j<25;j++){let t=1;for(let k=0;k<4;k++){weights.set(hj*t%101,j%5);t=t*tame%101}hj=hj*h%101}assert(weights.size===100,"ell decomposition");
 const inv5=[0,1,3,2,4];
 const zetas=[];let zeta=1;for(let x=2;zeta===1;x++)zeta=pow(x,(q-1)/5);for(let i=0;i<5;i++)zetas.push(pow(zeta,i));assert(new Set(zetas).size===5&&pow(zeta,5)===1,"mu5");
 let product=1,weightSum=0,checked=0,nonzeroWeights=0;
 const bins=Array(5).fill(1),sumPsi=Array(5).fill(0);
 for(const u of U)for(let i=1;i<17;i++)for(let j=1;j<17;j++)for(let k=1;k<5;k++){
 const norm2=mod(u[0]*u[0]+u[1]*u[1],8);const s2=norm2===1||norm2===7?1:-1;
 const s17=leg.has(i*j%17)?1:-1;const psi=mod(s2*s17*k,5);const prefix=add(add(add(gm(P4,u),A[i]),B[j]),C[k]);
 for(let l=1;l<101;l++){
 const w=mod(inv5[psi]*weights.get(l),5);
 const T=add(prefix,D[l]);assert(T,"primitive torsion");
 let f=1;for(const x of roots)f=mul(f,m(T[0]-x));assert(f!==0,"theta nonzero");
 checked++;weightSum=mod(weightSum+w,5);sumPsi[psi]++;
 if(w){bins[w]=mul(bins[w],f);nonzeroWeights++}
 }
 }
 for(let w=1;w<5;w++)product=mul(product,pow(bins[w],w));
 const residue=pow(product,(q-1)/5),log=zetas.indexOf(residue);
 assert(checked===204800&&weightSum===0&&log>=0,"coverage "+checked+" "+weightSum+" "+log);
 return {status:"PASS_EXACT_RAY_ORBIT",p,q,pi,ell,a,M,i:I,points:gpoints,thetaXRoots:roots,ellPrimitive:primitive,ellPro5Generator:h,ellTameGenerator:tame,orbitSize:checked,nonzeroWeights,weightSum,characterCounts:sumPsi,bins,product,zeta,residue,log,nonzero:log!==0};
}
console.log(JSON.stringify(run(), null, 2));
