// Exact mixed p-adic height residue computation, see accompanying proof.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},mod=(a,m)=>(a%m+m)%m;
 function eg(a,b){let u=1n,v=0n,w=0n,z=1n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,w]=[w,u-q*w];[v,z]=[z,v-q*z]}return a<0n?[-a,-u,-v]:[a,u,v]}
 const N=28n;
 const pairMul=([a,b],[c,d])=>[a*c-N*b*d,a*d+b*c+b*d],conj=([a,b])=>[a+b,-b],norm=([a,b])=>a*a+a*b+N*b*b;
 const fr=(a,b=0n,c=1n)=>{ok(c!==0n,"denominator");if(c<0n){a=-a;b=-b;c=-c}let g=gcd(gcd(a,b),c);return [a/g,b/g,c/g]};
 const eq=(a,b)=>a.every((v,i)=>v===b[i]),neg=a=>[-a[0],-a[1],a[2]],add=(a,b)=>fr(a[0]*b[2]+b[0]*a[2],a[1]*b[2]+b[1]*a[2],a[2]*b[2]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>fr(...pairMul(a,b),a[2]*b[2]),inv=a=>fr((a[0]+a[1])*a[2],-a[1]*a[2],norm(a)),div=(a,b)=>mul(a,inv(b)),sq=a=>mul(a,a),sc=(a,n)=>mul(a,fr(n));
 const A=fr(-1156n),on=P=>!P||eq(sq(P[1]),add(mul(sq(P[0]),P[0]),mul(A,P[0])));
 function plus(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(eq(x,u)&&eq(y,neg(v)))return null;let m=eq(x,u)?div(add(sc(sq(x),3n),A),sc(y,2n)):div(sub(v,y),sub(u,x));let X=sub(sub(sq(m),x),u);return [X,sub(mul(m,sub(x,X)),y)]}
 function times8(P){for(let i=0;i<3;i++)P=plus(P,P);return P}
 function isqrt(a){let x=1n<<BigInt(Math.ceil(a.toString(2).length/2));while(true){let y=(x+a/x)/2n;if(y>=x)return x;x=y}}
 let m=131072n,n=106097n,D=3774n,V=m*n*(m*m-n*n),s=isqrt(V/D);ok(V===D*s*s,"triangle");let S=[fr(-34n*m,0n,n),fr(-34n*34n*s,2n*34n*34n*s,n*n)];
 const P=[fr(306n,0n,8n),fr(6936n,0n,64n)],Q=[fr(850n,0n,9n),fr(69360n,0n,81n)];ok([P,Q,S].every(on),"point equations");
 function hnf(gens){let C=0n,b=0n;for(let [x,y] of gens){let [d,u,v]=eg(C,y);b=u*b+v*x;C=d}let I=0n;for(let i=0;i<gens.length;i++)for(let j=0;j<i;j++)I=gcd(I,gens[i][0]*gens[j][1]-gens[j][0]*gens[i][1]);ok(C>0n&&I%C===0n,"HNF index");let a=I/C;return [[a,0n],[mod(b,a),C]]}
 function imul(I,J){return hnf(I.flatMap(a=>J.map(b=>pairMul(a,b))))}
 function generator(I){let [a,b]=I,ind=a[0]*b[1];const dot2=(a,b)=>2n*a[0]*b[0]+a[0]*b[1]+a[1]*b[0]+2n*N*a[1]*b[1];while(true){if(norm(a)>norm(b))[a,b]=[b,a];let d=2n*norm(a),e=dot2(a,b);if(abs(e)<=d/2n)break;let k=(abs(e)+d/2n)/d*(e<0n?-1n:1n);b=b.map((v,i)=>v-k*a[i])}ok(norm(a)===ind,"principal ideal generator");return a}
 function denom8(x){let [a,b,c]=x,I=hnf([[c,0n],[0n,c],[a,b],[-N*b,a+b]]);let G=I;for(let i=0;i<3;i++)G=imul(G,G);let g=generator(G);return fr(...conj(g).map(v=>v*c**8n),norm(g))}
 function evalUnit(x,p,branch,prec){let [a,b,c]=x;let r=0,aa,den=c;while(den%p===0n){den/=p;r--}let k=1,w=branch,M=p;while(true){aa=mod(a+b*w,M);if(aa!==0n){let v=0;while(aa%p===0n){aa/=p;v++}if(k-v>=prec){r+=v;break}}let t=0n;while(mod((w+t*M)**2n-(w+t*M)+N,M*p)!==0n)t++;w+=t*M;M*=p;k++;ok(k<500,"evaluation precision")}let PP=p**BigInt(prec),[g,u]=eg(den,PP);ok(g===1n,"inverse unit");return {v:r,u:mod(aa*u,PP)}}
 function log5(x){let a=x**4n;ok(mod(a-1n,5n)===0n,"Fermat");return mod((a-1n)/5n*4n,5n)}
 function height(P){let R=times8(P);ok(on(R),"multiplied point");for(let p of [2n,17n])for(let w=0n;w<p;w++)if(mod(w*w-w+N,p)===0n){let x=evalUnit(R[0],p,w,1),y=evalUnit(R[1],p,w,1);if(x.v<0){ok(3*x.v===2*y.v,"formal bad")}else{let X=x.v===0?x.u:0n,Y=y.v===0?y.u:0n;ok(y.v>=0&&(mod(2n*Y,p)!==0n||mod(3n*X*X-1156n,p)!==0n),"smooth bad reduction")}}
 let t=neg(div(R[0],R[1])),d=denom8(R[0]);let tp=evalUnit(t,5n,4n,2),tm=evalUnit(t,5n,2n,2),dp=evalUnit(d,5n,4n,2),dm=evalUnit(d,5n,2n,2);
 ok(tp.v>=1&&tm.v>=1&&dp.v===16*tp.v&&dm.v===16*tm.v,"denominator valuation");
 // divide by 8^2 = 4 mod 5
 let anti=mod(4n*(log5(tp.u)-log5(tm.u)+log5(dm.u)-log5(dp.u)),5n);
 let cycl=mod(4n*(log5(tp.u)+log5(tm.u)-log5(dp.u)-log5(dm.u)),5n);
 return {anti:Number(anti),cycl:Number(cycl),t:[tp,tm].map(v=>[v.v,String(v.u)]),d:[dp,dm].map(v=>[v.v,String(v.u)]),digits:R[0][2].toString().length}}
 let inputs=[P,Q,plus(P,Q),S,plus(P,S),plus(Q,S)];ok(inputs.every(on),"sums");
 let heights=inputs.map(height);
 return {s:String(s),S:S.map(x=>x.map(String)),heights};
}
console.log(JSON.stringify(verify(),null,2));
