// Stage 220: exact rational checks for endpoint Wronskian bounds and positive kernel identity.
// This does not certify the interior Wronskian or special-value independence.
function audit(){
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n,lt=(a,b)=>sub(a,b)[0]<0n;
const sum=xs=>xs.reduce(add,Q(0)),K=(k,a)=>mul(Q(k),a),sq=a=>mul(a,a);
const pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r};
const expSum=(x,N)=>{let t=Q(1),s=t;for(let i=1;i<=N;i++){t=div(mul(t,x),Q(i));s=add(s,t)}return {s,t}};
const expUpper=(x,N)=>{const {s,t}=expSum(x,N);return add(s,div(div(mul(t,x),Q(N+1)),sub(Q(1),div(x,Q(N+2)))))};
test(lt(expUpper(Q(1),5),Q(11,4)),"e upper");
test(lt(sq(Q(11,4)),Q(8)),"e squared");
test(lt(expUpper(Q(1,2),4),Q(5,3)),"sqrt e upper");
test(lt(Q(6),expSum(Q(11,6),5).s),"log six");
test(lt(sq(Q(5,3)),Q(3)),"sqrt three");
test(lt(Q(5,2),expSum(Q(1),3).s),"e lower");
test(eq(mul(Q(5,6),Q(2,3)),Q(5,9)),"beta product");
test(lt(Q(324,25),Q(13)),"global large-v coefficient");
test(lt(sum([Q(11),Q(2,9),Q(13)]),Q(25)),"global U upper");
const smallU=add(Q(11),Q(1,576)),smallBound=div(smallU,Q(12));
const tailBound=mul(Q(41600),pow(Q(2,5),12));
test(lt(smallBound,Q(1)),"small endpoint Wronskian");
test(lt(tailBound,Q(1)),"large endpoint Wronskian");
for(const [bn,bd,cn,cd,hn,hd] of [[1,6,1,3,7,2],[1,2,2,3,5,4],[3,4,1,8,2,1],[0,1,1,1,1,2]]){
 const b=Q(bn,bd),c=Q(cn,cd),h=Q(hn,hd);
 const v=mul(sub(Q(1),b),sub(Q(1),c)),A=add(Q(1),v),B=sub(Q(1),v);
 test(!lt(add(b,c),B),"union bound");
 test(!lt(add(b,c),div(B,A)),"ratio bound");
 const z=mul(h,add(b,c)),prod=mul(add(Q(1),mul(h,b)),add(Q(1),mul(h,c)));
 test(!lt(sq(prod),add(Q(1),sq(z))),"kernel denominator majorant");
 const H=div(K(2,A),add(sq(A),sq(mul(B,h))));
 test(!lt(H,div(Q(1),sq(prod))),"kernel lower");
}
for(const [ell0,L,v,U,C] of [[11,2,1,8,45],[11,1,5,9,47],[10,0,9,12,48],[9,4,3,10,42]]){
 const ellX=Q(ell0+L),ell=Q(ell0-v),u=Q(U),w1=sub(u,ell),w2=sub(sub(Q(C),mul(ell,w1)),div(sq(ell),Q(2))),t=Q(L+v);
 test(eq(sum([sq(ellX),K(2,mul(ellX,w1)),K(2,w2)]),add(Q(2*C),mul(t,add(t,K(2,u))))),"positive kernel identity");
}
return {status:"PASS",checks,smallWronskianLower:sub(Q(1),smallBound).join("/"),tailWronskianLower:sub(Q(1),tailBound).join("/"),globalUUpper:25};
}
console.log(JSON.stringify(audit(),null,2));
