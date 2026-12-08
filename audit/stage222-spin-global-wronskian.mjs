// Stage 222: exact rational interval certificate for the third weight Wronskian.
// This does not certify higher-index normality or specialized period independence.
function audit(){
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),cmp=(a,b)=>{let v=sub(a,b)[0];return v<0n?-1:v>0n?1:0};
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,sq=a=>mul(a,a),K=(k,a)=>mul(Q(k),a),sum=a=>a.reduce(add,Q(0));
const S=10n**36n, floor=(a,b)=>{ck(b>0n,"floor den");let q=a/b;return a<0n&&a%b?q-1n:q},ceil=(a,b)=>-floor(-a,b);
const fl=q=>floor(q[0]*S,q[1]),ce=q=>ceil(q[0]*S,q[1]);
const isqrt=n=>{ck(n>=0n,"sqrt negative");if(n===0n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}};
const sqrtLo=q=>Q(isqrt(floor(q[0]*S*S,q[1])),S),sqrtHi=q=>add(sqrtLo(q),Q(1,S));
function expBounds(x){
 let t=Q(1),s=t;const N=24;
 for(let i=1;i<=N;i++){t=div(mul(t,x),Q(i));s=add(s,t)}
 let tail=div(div(mul(t,x),Q(N+1)),sub(Q(1),div(x,Q(N+2))));
 return [fl(s),ce(add(s,tail))];
}
const step=expBounds(Q(1,100)),substep=expBounds(Q(1,1200));
const emul=(a,b)=>[floor(a[0]*b[0],S),ceil(a[1]*b[1],S)];
let exp=[S,S],slow=[S,S];for(let i=0;i<25;i++){exp=emul(exp,step);slow=emul(slow,substep)}
let U=Q(11n*576n+1n,576n),worst=Q(100),worstI=0;const H0=Q(648,541),m2=Q(27,112),C=div(Q(1),mul(Q(2),mul(Q(17,10),sq(Q(31,10)))));
let cells=0,mode=[0,0],blocks=[],blockMin=Q(100);
for(let i=25;i<3600;i++){
 const a=Q(i,100),b=Q(i+1,100),next=emul(exp,step);
 const sa=Q(exp[0],S),sb=Q(next[1],S),qa=sub(sa,Q(1)),qb=sub(sb,Q(1));
 const vb=mul(mul(b,sqrtHi(b)),Q(S,slow[0]));
 const P1=div(mul(mul(C,vb),sq(add(Q(1),mul(qb,m2)))),mul(sqrtLo(qa),sq(H0)));
 const iq=cmp(qa,Q(1))>=0?div(Q(1),sqrtLo(qa)):div(Q(1),qa);
 const g=mul(mul(H0,Q(5,12)),sub(Q(217,100),mul(Q(2,3),iq)));
 let P=P1;if(g[0]>0n){const P2=div(mul(C,vb),sq(g));if(cmp(P2,P)<0){P=P2;mode[1]++}else mode[0]++}else mode[0]++;
 U=min(Q(25),Q(ce(add(U,mul(Q(1,100),P))),S));
 const d=add(sub(sub(div(Q(3,2),a),Q(1,12)),mul(Q(1,2),add(Q(1),div(Q(1),qb)))),K(2,min(mul(sb,m2),mul(Q(3,8),add(Q(1),div(Q(1),qa))))));
 const B=sub(Q(3),mul(U,max(Q(0),d))),p0=min(P,max(Q(0),div(neg(B),Q(4))));
 const low=sum([Q(1),mul(B,p0),K(2,sq(p0))]);
 test(cmp(low,Q(1,3))>0,"Wronskian cell "+i);
 if(cmp(low,worst)<0){worst=low;worstI=i}blockMin=min(blockMin,low);
 if((i+1)%500===0||i===3599){blocks.push({end:(i+1)/100,lowerScaled:String(fl(blockMin)/10n**30n)});blockMin=Q(100)}
 cells++;exp=next;slow=emul(slow,substep);
}
let atan=Q(0);for(let n=0;n<100;n++)atan=add(atan,Q(n%2?-1:1,2*n+1));
test(cmp(K(4,atan),Q(31,10))>0,"pi bound");
test(cmp(sq(Q(17,10)),Q(3))<0&&cmp(sq(Q(10,7)),Q(2))>0,"square roots");
const A=Q(1,2),B=Q(5,6),tot=add(A,B);
test(cmp(div(A,tot),Q(3,8))===0,"beta mean");
test(cmp(div(mul(A,add(A,Q(1))),mul(tot,add(tot,Q(1)))),m2)===0,"beta second moment");
test(cmp(div(add(A,mul(Q(2,3),Q(3,8))),Q(2)),Q(3,8))===0,"elasticity arithmetic");
test(cmp(Q(exp[0],S),Q(101))>0,"tail exp");
const tailD=add(sub(div(Q(3,2),Q(36)),Q(1,12)),mul(Q(1,4),Q(101,100)));
const tailB=sub(Q(3),K(25,tailD)),tailLow=sub(Q(1),div(sq(tailB),Q(8)));
test(cmp(tailLow,Q(1,3))>0,"tail lower");
return {status:"PASS",checks,cells,worstCell:[worstI/100,(worstI+1)/100],worstLowerMillionths:String(fl(worst)/10n**30n),UUpperAt36CeilMillionths:String(ceil(ce(U),10n**30n)),mode,blocks,tailLower:tailLow.join("/")};
}
console.log(JSON.stringify(audit(),null,2));
