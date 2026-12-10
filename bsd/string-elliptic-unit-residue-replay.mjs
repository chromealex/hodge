import {readFileSync} from 'node:fs';
function replay(data) {
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const q=BigInt(data.q),mod=(x,m=q)=>(x%m+m)%m;
 function pow(x,n){let r=1n;for(x=mod(x);n;n>>=1n,x=mod(x*x))if(n&1n)r=mod(r*x);return r}
 function inv(a){let b=q,u=1n,v=0n;a=mod(a);while(b){let k=a/b;[a,b]=[b,a-k*b];[u,v]=[v,u-k*v]}assert(a===1n,"inverse");return mod(u)}
 function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&mod(y+v)===0n)return null;let k=x===u?mod((3n*x*x-1n)*inv(2n*y)):mod((v-y)*inv(u-x));let z=mod(k*k-x-u);return[z,mod(k*(x-z)-y)]}
 const I=BigInt(data.i),neg=P=>P?[P[0],mod(-P[1])]:null,ii=P=>P?[mod(-P[0]),mod(I*P[1])]:null;
 function sm(P,n){if(n<0)return sm(neg(P),-n);let r=null;for(;n;n=Math.floor(n/2),P=add(P,P))if(n%2)r=add(r,P);return r}
 const gm=(P,[a,b])=>add(sm(P,a),sm(ii(P),b));
 const pts=data.points.map(P=>P.map(BigInt));
 assert(mod(I*I)===q-1n&&mod(BigInt(data.pi[0])+I*BigInt(data.pi[1]))===0n,"embedding");
 const factors=[[4,0],[4,1],[4,-1],[2,1],[1,10],[3,2]];
 for(let j=0;j<6;j++){let P=pts[j];assert(mod(P[1]*P[1]-P[0]**3n+P[0])===0n&&!gm(P,factors[j]),"torsion")}
 assert(!!gm(pts[0],[2,-2]),"exact lambda^4");
 const roots=Array.from({length:6},(_,j)=>sm(pts[5],j+1)[0]);
 assert(roots.every((v,i)=>v===BigInt(data.thetaXRoots[i])),"roots");
 const lists=[17,17,5,101].map((n,i)=>{let a=[null];for(let j=1;j<n;j++)a.push(add(a[j-1],pts[i+1]));assert(!add(a[n-1],pts[i+1]),"order");return a});
 const [A,B,C,D]=lists;
 let exponent=new Map(),l=1;for(let t=0;t<100;t++){exponent.set(l,(4*t)%5);l=l*2%101}assert(exponent.size===100,"generator");
 const zeta=BigInt(data.zeta),zetas=Array.from({length:5},(_,i)=>pow(zeta,BigInt(i)));
 assert(zeta!==1n&&pow(zeta,5n)===1n,"zeta");
 let sum=0,checked=0;const orbit=new Set();
 const squares=new Set(Array.from({length:8},(_,i)=>(i+1)**2%17));
 for(const u of [[1,0],[3,2]])for(let a=1;a<17;a++)for(let b=1;b<17;b++)for(let c=1;c<5;c++){
 const s=u[0]===1?1:-1;const chi=((s*(squares.has(a*b%17)?1:-1)*c)%5+5)%5;
 const inverse=[0,1,3,2,4][chi],P=add(add(add(gm(pts[0],u),A[a]),B[b]),C[c]);
 for(let l=1;l<101;l++){const T=add(P,D[l]);assert(T,"orbit");const key=T[0].toString()+":"+T[1].toString();assert(!orbit.has(key),"duplicate");orbit.add(key);checked++;
 const weight=inverse*exponent.get(l)%5;if(!weight)continue;
 let f=1n;for(const x of roots)f=mod(f*(T[0]-x));
 assert(f!==0n,"unit");let d=zetas.indexOf(pow(f,(q-1n)/5n));assert(d>=0,"residue");sum=(sum+weight*d)%5;
 }
 }
 assert(checked===204800&&sum===data.log,"replay");
 return {status:"PASS_INDEPENDENT_BIGINT_RESIDUE_SUM",checked,distinctPoints:orbit.size,log:sum,residue:zetas[sum].toString(),sameAsPrimary:zetas[sum]===BigInt(data.residue)};
}
console.log(JSON.stringify(replay(JSON.parse(readFileSync(new URL('./string-elliptic-unit-residue-check.json',import.meta.url),'utf8'))),null,2));
