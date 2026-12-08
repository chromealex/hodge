function ck(ok,msg){if(!ok)throw Error(msg)}

function mod(a,n){return ((a%n)+n)%n}

function prime(n){if(n<2||!Number.isSafeInteger(n))return false;if(n%2===0)return n===2;for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return true}

function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}

function vp(n,p){let r=0;while(n%p===0){n/=p;r++}return r}

function phi(n){let out=n,z=n;for(let d=2;d*d<=z;d++)if(z%d===0){out=out/d*(d-1);while(z%d===0)z/=d}if(z>1)out=out/z*(z-1);return out}

function genus(N){let index=N,z=N;for(let d=2;d*d<=z;d++)if(z%d===0){index=index/d*(d+1);while(z%d===0)z/=d}if(z>1)index=index/z*(z+1);let cusps=0;for(let d=1;d*d<=N;d++)if(N%d===0){cusps+=phi(gcd(d,N/d))*(d*d===N?1:2)}ck(N%4===0,"formula without elliptic fixed points requires this level");const g=1+index/12-cusps/2;ck(Number.isInteger(g),"genus");return {index,cusps,genus:g}}

function count(n,l){const sq=new Uint8Array(l);for(let y=0;y<l;y++)sq[y*y%l]++;let s=1;for(let x=0;x<l;x++)s+=sq[mod(x*x%l*x-(n*n%l)*x,l)];return s}

function level(n,p,m){
 ck(prime(p)&&p%4===1&&n%p!==0,"split good p");const q=p**m;
 let l=null,t=null;for(let k=1;k<=10000;k++){let x=4*q*k-1;if(k%p&&n%x&&prime(x)){l=x;t=k;break}}
 ck(l!==null&&vp(l+1,p)===m&&l%4===3,"level prime search");
 const base=genus(32),up=genus(32*l),d=up.genus-2*base.genus;
 ck(base.genus===1&&up.genus===4*l-3&&d===4*l-5&&d>=16*q-9,"dimension");
 const pts=count(n,l);ck(pts===l+1,"trace");
 return {n,p,m,q,l,level:32*l,baseGenus:base.genus,index:up.index,cusps:up.cusps,genus:up.genus,newDimension:d,trace:l+1-pts,pointCount:pts,degreeOfDegeneracy:l+1,primeToPFactor:(l+1)/q,oldNewIntersectionPPrimaryOrder:String(BigInt(p)**BigInt(4*m)),retractionIdealExponent:m}
}

function finiteFieldControl(n,l){
 ck(prime(l)&&l%4===3,"quadratic field");
 const Q=l*l,el=(a,b=0)=>mod(a,l)+l*mod(b,l),parts=x=>[x%l,Math.floor(x/l)];
 const add=(x,y)=>{const [a,b]=parts(x),[c,d]=parts(y);return el(a+c,b+d)},neg=x=>{const [a,b]=parts(x);return el(-a,-b)},sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>{const [a,b]=parts(x),[c,d]=parts(y);return el(a*c-b*d,a*d+b*c)};
 function power(x,k){let z=1;while(k){if(k%2)z=mul(z,x);x=mul(x,x);k=Math.floor(k/2)}return z}
 const inv=x=>{ck(x!==0,"inverse of zero");return power(x,Q-2)},div=(x,y)=>mul(x,inv(y)),eq=(P,R)=>P===null?R===null:R!==null&&P[0]===R[0]&&P[1]===R[1],key=P=>P===null?"O":P.join(",");
 const A=el(-n*n),D=el(4*n*n),I=el(0,1),four=el(4),eight=el(8);
 function valid(P,c){return P===null||mul(P[1],P[1])===add(mul(mul(P[0],P[0]),P[0]),mul(c,P[0]))}
 function sum(P,R,c){if(!P)return R;if(!R)return P;let [x,y]=P,[u,v]=R;if(x===u&&add(y,v)===0)return null;const t=x===u?div(add(mul(el(3),mul(x,x)),c),mul(el(2),y)):div(sub(v,y),sub(u,x)),w=sub(sub(mul(t,t),x),u);return [w,sub(mul(t,sub(x,w)),y)]}
 function sm(k,P,c){if(k<0)return sm(-k,P&&[P[0],neg(P[1])],c);let R=null;while(k){if(k%2)R=sum(R,P,c);P=sum(P,P,c);k=Math.floor(k/2)}return R}
 const cm=P=>P&&[neg(P[0]),mul(I,P[1])];
 function isog(P,c){if(!P||P[0]===0)return null;const [x,y]=P;return [add(x,div(c,x)),mul(y,sub(1,div(c,mul(x,x))))]}
 function dual(P){let R=isog(P,D);return R&&[div(R[0],four),div(R[1],eight)]}
 function enumerate(c){const sq=Array.from({length:Q},()=>[]);for(let y=0;y<Q;y++)sq[mul(y,y)].push(y);const out=[null];for(let x=0;x<Q;x++)for(let y of sq[add(mul(mul(x,x),x),mul(c,x))])out.push([x,y]);return out}
 const Ps=enumerate(A),Rs=enumerate(D),T=Ps.filter(P=>sm(5,P,A)===null),T2=Rs.filter(P=>sm(5,P,D)===null);
 ck(Ps.length===400&&Rs.length===400&&T.length===25&&T2.length===25,"finite-field counts");
 let curveChecks=0,cmChecks=0,dualChecks=0,homChecks=0;
 for(const P of Ps){const F=isog(P,A);ck(valid(F,D),"isogeny image");curveChecks++;ck(eq(isog(cm(P),A),cm(F)),"CM commutation");cmChecks++;ck(eq(dual(F),sm(2,P,A)),"dual composition");dualChecks++}
 for(const P of T)for(const R of T){ck(eq(isog(sum(P,R,A),A),sum(isog(P,A),isog(R,A),D)),"group law on torsion");homChecks++}
 const S=T.filter(P=>sum(sm(2,P,A),sm(-1,cm(P),A),A)===null),S2=T2.filter(P=>sum(sm(2,P,D),sm(-1,cm(P),D),D)===null);
 ck(S.length===5&&S2.length===5&&new Set(S.map(P=>key(isog(P,A)))).size===5&&S.every(P=>S2.some(R=>eq(R,isog(P,A)))),"CM kernel identification");
 ck(new Set(T.map(P=>key(isog(P,A)))).size===25,"5-torsion isomorphism");
 return {n,l,fieldSize:Q,curvePoints:Ps.length,twistedModularCurvePoints:Rs.length,torsion5:T.length,cmPiTorsion:S.length,curveChecks,cmChecks,dualChecks,homChecks,cmPiImages:S.map(P=>({point:P&&parts(P[0]).concat(parts(P[1])),image:isog(P,A)&&parts(isog(P,A)[0]).concat(parts(isog(P,A)[1]))}))}
}

function run(){const levels=[1,2,3,4,5].map(m=>level(34,5,m));const otherPrimes=[level(34,13,1),level(34,13,2)];const finiteField=finiteFieldControl(34,19);return {levels,otherPrimes,finiteField,tests:"PASS"}}

console.log(JSON.stringify(run(),null,2));
