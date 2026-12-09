// Exact Gaussian rational height residues, using prior rank and ordinary coefficient certificates.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},mod=(a,m)=>(a%m+m)%m;
 const norm=([a,b])=>a*a+b*b,gm=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],gc=([a,b])=>[a,-b],gs=([a,b],[c,d])=>[a-c,b-d];
 const near=(a,b)=>{let r=abs(a),n=(2n*r+b)/(2n*b);return a<0n?-n:n};
 function gg(a,b){while(norm(b)){let n=norm(b),v=gm(a,gc(b)),q=v.map(t=>near(t,n)),r=gs(a,gm(q,b));ok(norm(r)<n,"Euclidean norm decrease");[a,b]=[b,r]}return a}
 const fr=(a,b=0n,c=1n)=>{ok(c!==0n,"denominator");if(c<0n){a=-a;b=-b;c=-c}let g=gcd(gcd(a,b),c);return [a/g,b/g,c/g]};
 const eq=(a,b)=>a.every((x,i)=>x===b[i]),neg=a=>[-a[0],-a[1],a[2]],add=(a,b)=>fr(a[0]*b[2]+b[0]*a[2],a[1]*b[2]+b[1]*a[2],a[2]*b[2]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>fr(...gm(a,b),a[2]*b[2]),inv=a=>fr(a[0]*a[2],-a[1]*a[2],norm(a)),div=(a,b)=>mul(a,inv(b)),sq=a=>mul(a,a),sc=(a,n)=>mul(a,fr(n));
 function roots(p){let a=[];for(let i=0n;i<p;i++)if(mod(i*i+1n,p)===0n)a.push(i);return a}
 function evalUnit(x,p,branch,prec){let [a,b,c]=x;ok(a!==0n||b!==0n,"nonzero evaluated element");let r=0,aa,den=c;while(den%p===0n){den/=p;r--}let k=1,w=branch,M=p;while(true){aa=mod(a+b*w,M);if(aa!==0n){let v=0;while(aa%p===0n){aa/=p;v++}if(k-v>=prec){r+=v;break}}let t=0n;while(t<p&&mod((w+t*M)**2n+1n,M*p)!==0n)t++;ok(t<p,"Hensel lift");w+=t*M;M*=p;k++;ok(k<1000,"evaluation precision")}let PP=p**BigInt(prec);let u=0n;for(let i=1n;i<PP;i++)if(mod(i*den,PP)===1n){u=i;break}ok(u!==0n,"inverse unit");return {v:r,u:mod(aa*u,PP)}}
 let results=[];
 for(const [D,p,M,params,bad,c2] of [[34n,5n,8n,[[9n,8n,6n],[25n,9n,60n]],[2n,17n],3n],[210n,13n,20n,[[5n,2n,1n],[6n,1n,1n]],[2n,3n,5n,7n],7n]]){
 const A=fr(-D*D),points=params.map(([m,n,s])=>{ok(m*n*(m*m-n*n)===D*s*s,"triangle");return [fr(D*m,0n,n),fr(D*D*s,0n,n*n)]}),[P,Q]=points;
 const on=P=>!P||eq(sq(P[1]),add(mul(sq(P[0]),P[0]),mul(A,P[0])));
 function plus(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(eq(x,u)&&eq(y,neg(v)))return null;let m=eq(x,u)?div(add(sc(sq(x),3n),A),sc(y,2n)):div(sub(v,y),sub(u,x));let X=sub(sub(sq(m),x),u);return [X,sub(mul(m,sub(x,X)),y)]}
 const cm=([x,y])=>[neg(x),mul(fr(0n,1n),y)];
 function times(P,m){let R=null;while(m){if(m&1n)R=plus(R,P);m>>=1n;if(m)P=plus(P,P)}return R}
 function logp(x){let a=1n;for(let k=0n;k<p-1n;k++)a=mod(a*x,p*p);ok(mod(a-1n,p)===0n,"Fermat");return mod(-(a-1n)/p,p)}
 function ip(a){for(let i=1n;i<p;i++)if(mod(a*i,p)===1n)return i;throw Error("inverse")}
 const half=ip(2n),scale=ip(M*M),r=roots(p);ok(r.length===2,"split p");
 function rationalVal(x,l){ok(x[1]===0n,"rational");let [a,,c]=x,v=0;ok(a!==0n,"nonzero rational");while(a%l===0n){a/=l;v++}while(c%l===0n){c/=l;v--}let u=1n;while(mod(c*u,l)!==1n)u++;return {v,u:mod(a*u,l)}}
 function goodComponent(x,y,l){if(x.v<0){ok(3*x.v===2*y.v,"formal bad")}else{let X=x.v===0?x.u:0n,Y=y.v===0?y.u:0n;ok(y.v>=0&&(mod(2n*Y,l)!==0n||mod(3n*X*X-D*D,l)!==0n),"smooth bad reduction")}}
 function height(P,rational){let R=times(P,M);ok(R&&on(R),"point equation");for(let l of bad){if(rational)goodComponent(rationalVal(R[0],l),rationalVal(R[1],l),l);else if(l!==2n)for(let w of roots(l))goodComponent(evalUnit(R[0],l,w,1),evalUnit(R[1],l,w,1),l)}
 let t=neg(div(R[0],R[1]));let [a,b,c]=R[0];let g=gg([a,b],[c,0n]),d=div(fr(c),fr(...g));ok(d[2]===1n,"integral denominator");
 let tp=evalUnit(t,p,r[0],2),tm=evalUnit(t,p,r[1],2),dp=evalUnit(d,p,r[0],2),dm=evalUnit(d,p,r[1],2);
 ok(tp.v>=1&&tm.v>=1&&dp.v===2*tp.v&&dm.v===2*tm.v,"denominator valuation");
 let a1=mod(-scale*(logp(tp.u)-logp(tm.u)-half*(logp(dp.u)-logp(dm.u))),p);
 let c1=mod(-scale*(logp(tp.u)+logp(tm.u)-half*(logp(dp.u)+logp(dm.u))),p);
 return {anti:Number(a1),cycl:Number(c1),t:[tp,tm].map(v=>[v.v,String(v.u)]),d:[dp,dm].map(v=>[v.v,String(v.u)]),digits:R[0][2].toString().length}}
 const inputs=[P,Q,plus(P,Q),cm(P),plus(cm(P),Q)];
 ok(inputs.every(on),"points");let h=inputs.map((x,i)=>height(x,i<3));
 const j=mod(half*BigInt(h[4].anti-h[3].anti-h[1].anti),p);
 const H12=mod(half*BigInt(h[2].cycl-h[0].cycl-h[1].cycl),p);const det=mod(BigInt(h[0].cycl*h[1].cycl)-H12*H12,p);
 const squares=new Set(Array.from({length:Number(p-1n)},(_,i)=>String(mod(BigInt(i+1)**2n,p))));
 let directions=0;for(let a=0n;a<p;a++)if(mod(det*(a-1n)**2n-j*j*(a+1n)**2n,p)===0n)directions++;if(mod(det-j*j,p)===0n)directions++;
 let count=1n;for(let x=0n;x<p;x++)for(let y=0n;y<p;y++)if(mod(y*y-x*x*x+D*D*x,p)===0n)count++;
 ok(count===M,"point count");let ap=p+1n-count,eps=mod((1n-ip(ap))**2n,p),qp=mod(c2*ip(eps*det),p);
 ok(j!==0n&&det!==0n&&!squares.has(String(det))&&directions===0,"anisotropic");
 ok(D===34n?j===4n&&det===3n&&qp===1n&&h[0].cycl===1&&H12===2n&&h[1].cycl===2:j===2n&&det===11n&&qp===3n&&h[0].cycl===3&&H12===9n&&h[1].cycl===9,"exact residues");
 results.push({D:Number(D),p:Number(p),M:Number(M),heights:h,j:Number(j),det:Number(det),H:[[h[0].cycl,Number(H12)],[Number(H12),h[1].cycl]],detNonsquare:det!==0n&&!squares.has(String(det)),directions,qp:Number(qp)});
 }
 return {status:"PASS",results}
}
console.log(JSON.stringify(verify(),null,2));
