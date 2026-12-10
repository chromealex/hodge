function local(d){
const mod=x=>(x%8+8)%8,K=(a=0,b=0)=>[mod(a),d===2?mod(b):0],add=(a,b)=>K(a[0]+b[0],a[1]+b[1]),neg=a=>K(-a[0],-a[1]),sc=(a,s)=>K(a[0]*s,a[1]*s),mul=(a,b)=>K(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]);
const pow=(a,n)=>{let r=K(1);while(n){if(n%2)r=mul(r,a);a=mul(a,a);n=Math.floor(n/2)}return r};
const X=d===1?K(5):K(0,5),eps=add(add(K(1),sc(X,-4)),sc(mul(X,X),2)),ei=add(add(K(41),sc(X,24)),sc(mul(X,X),14)),rad=sc(pow(eps,5),2);
const Z=()=>Array.from({length:11},()=>K()),term=(c,r)=>{let a=Z();a[r%11]=mul(c,pow(rad,Math.floor(r/11)));return a},plus=(a,b)=>a.map((v,i)=>add(v,b[i])),negative=a=>a.map(neg);
function times(a,b){let r=Z();for(let i=0;i<11;i++)for(let j=0;j<11;j++){let v=mul(a[i],b[j]);if(i+j>=11)v=mul(v,rad);r[(i+j)%11]=add(r[(i+j)%11],v)}return r}
function residue(a,r){let q=Math.floor(r/11),i=r%11,s=2**q;if(a[i].some(v=>v%s))throw Error("depth");return a[i].map(v=>v/s%2)}
function bits(a){const one=term(K(1),0);let v=a;let res=0;for(let r=1;r<22;r++){let c=residue(plus(v,negative(one)),r);if(!c.some(Boolean))continue;if(r%2){for(let j=0;j<d;j++)if(c[j]){res|=1<<(((r-1)/2)*d+j);v=times(v,plus(one,term(K(j===0?1:0,j===1?1:0),r)))}}else{let b=K(...c);if(d===2)b=mul(b,b);let s=plus(one,term(b,r/2));v=times(v,times(s,s))}if(residue(plus(v,negative(one)),r).some(Boolean))throw Error("elimination")}
let c=residue(plus(v,negative(one)),22);return res|((d===1?c[0]:c[1])<<(11*d))}
let out=[];for(let a=0;a<4;a++)for(let b=0;b<(d===1?1:4);b++){let u=K(a,b),mask=bits(plus(term(K(-3),0),term(sc(mul(ei,u),3),2)));for(let i of [0,4])for(let j of (d===1?[0]:[0,4])){let v=K(a+i,b+j);if(bits(plus(term(K(-3),0),term(sc(mul(ei,v),3),2)))!==mask)throw Error("lift")}out.push({a,b,mask})}
let p=out.find(x=>x.a===1&&x.b===0).mask;if(p!==(d===1?1792:4169728)||out.filter(x=>x.mask===p).length!==1)throw Error("P profile");
const eq4=(a,b)=>a.every((v,i)=>(v-b[i])%4===0);
let even=[],reciprocal=[];for(let s of [0,2]){let v=add(X,K(s));if(eq4(mul(eps,K(s**3+5)),pow(v,3)))even.push(s);if(eq4(mul(eps,K(1+5*s**3)),pow(add(K(1),sc(X,s)),3)))reciprocal.push(s)}
if(even.join()!=="2"||reciprocal.join()!==(d===1?"2":""))throw Error("parameter filter");
return {d,out,knownPointMask:p,even,reciprocal};
}
console.log(JSON.stringify({status:"PASS",tables:[local(1),local(2)],rank22Certified:false,rankBounds:[1,7],conditionalChart2Exclusion:true},null,2));
