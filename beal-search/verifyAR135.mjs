function log135(p,X0,start,scalar=p+1,t=-2){
 const M=p*p,mod=x=>(x%M+M)%M,mp=x=>(x%p+p)%p;
 const as=(b,m)=>{if(!b)throw Error(m)};
 as(p===241,"supported prime");
 function inv(a){a=mod(a);if(a%p===0)throw Error("nonunit pivot");let r=M,s=a,x=0,y=1;while(s){let q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}as(r===1,"inverse");return mod(x)}
 function pw(a,n){let r=1;a=mod(a);while(n){if(n%2)r=mod(r*a);a=mod(a*a);n=Math.floor(n/2)}return r}
 const trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a};
 const add=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0))));
 const sc=(a,c)=>trim(a.map(v=>mod(v*c))),sub=(a,b)=>add(a,sc(b,-1));
 function mul(a,b){if(!a.length||!b.length)return [];let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return trim(c)}
 function div(a,b){if(!b.length)throw Error("zero divisor");a=a.slice();let q=Array(Math.max(0,a.length-b.length+1)).fill(0),bi=inv(b.at(-1));while(a.length>=b.length){let j=a.length-b.length,v=mod(a.at(-1)*bi);q[j]=v;for(let i=0;i<b.length;i++)a[i+j]=mod(a[i+j]-v*b[i]);trim(a)}return [trim(q),a]}
 const rem=(a,b)=>div(a,b)[1],ex=(a,b)=>{let [q,r]=div(a,b);as(!r.length,"exact div");return q},monic=a=>sc(a,inv(a.at(-1)));
 function invpoly(a,b){let r=b,s=rem(a,b),u=[],v=[1];while(s.length){let [q,z]=div(r,s);[r,s]=[s,z];[u,v]=[v,sub(u,mul(q,v))]}if(r.length!==1)throw Error("not coprime");return rem(sc(u,inv(r[0])),b)}
 function ev(a,x){let r=0;for(let i=a.length-1;i>=0;i--)r=mod(r*x+a[i]);return r}
 const deriv=a=>a.slice(1).map((v,i)=>mod(v*(i+1)));
 function lift(f,x){let v=ev(f,x);as(v%p===0,"root");let y=mod(x-p*mp(v/p*mp(inv(ev(deriv(f),x)))));as(ev(f,y)===0,"Hensel");return y}
 function reduce(u,v,f){as(!rem(sub(f,mul(v,v)),u).length,"divisor valid");while(u.length>6){u=monic(ex(sub(f,mul(v,v)),u));v=rem(sc(v,-1),u)}as(u.length===6&&!rem(sub(f,mul(v,v)),u).length,"chart");return [u,v]}
 function compose(A,B,f){let [u,v]=A,[w,z]=B;if(JSON.stringify(A)===JSON.stringify(B)){let h=rem(mul(ex(sub(f,mul(v,v)),u),invpoly(sc(v,2),u)),u);return reduce(mul(u,u),add(v,mul(u,h)),f)}let h=rem(mul(sub(z,v),invpoly(u,w)),w);return reduce(mul(u,w),add(v,mul(u,h)),f)}
 const neg=D=>[D[0],sc(D[1],-1)];
 function interp(points){let u=[1],v=[];for(let [x,y] of points){let h=mod((y-ev(v,x))*inv(ev(u,x)));v=add(v,sc(u,h));u=mul(u,[mod(-x),1])}return [u,v]}
 let X=lift([mod(-5),0,0,1],X0),e=mod(1-4*X+2*X*X),a=mod(12*inv(e)),Y=mod((t-X)*inv(t+X)),u11=mod(mod(e*mod(1+3*mod(Y*Y)))*inv(4)),U=lift([mod(-u11),...Array(10).fill(0),1],1),xP=mod(a*U),yP=mod(mod(3*pw(a,5))*Y),f=[mod(-3*pw(a,10)),...Array(10).fill(0),1],P=[[mod(-xP),1],[yP]];
 as(ev(f,xP)===mod(yP*yP),"point");
 let sq=new Map();for(let j=1;j<p;j++)if(!sq.has(j*j%p))sq.set(j*j%p,j);
 let points=[];for(let x=start;x<p&&points.length<5;x++){let v=mp(ev(f,x));if(x===mp(xP)||!sq.has(v))continue;points.push([x,lift([mod(-ev(f,x)),0,1],sq.get(v))])}
 as(points.length===5,"points");let R=interp(points),D=R;as(!rem(sub(f,mul(R[1],R[1])),R[0]).length,"R");
 for(let bit of scalar.toString(2)){D=compose(D,D,f);D=compose(D,neg(R),f);if(bit==="1")D=compose(D,P,f)}
 for(let j=0;j<6;j++){as(mp((D[0][j]||0)-(R[0][j]||0))===0,"u reduction");as(mp((D[1][j]||0)-(R[1][j]||0))===0,"v reduction")}
 let diffs=points.map(([x,y])=>{let xx=lift(D[0],x),yy=ev(D[1],xx);as(mp(yy)===mp(y)&&mod(yy*yy)===ev(f,xx),"matching point");return mod(xx-x)/p});
 let log=Array.from({length:5},(_,j)=>{let s=0;for(let i=0;i<points.length;i++){let [x,y]=points[i];s=mp(s+mp(diffs[i]*mp(pw(x,j)))*mp(inv(y)))}return mp(mp(3*mp(pw(a,4-j)))*s)});
 return {X:X0,start,scalar,t,support:points.map(x=>x[0]),diffs,log};
}

function jets135(p,xs,ell){
 const as=(b,m)=>{if(!b)throw Error(m)};
 const mod=x=>(x%p+p)%p;
 const inv=a=>{a=mod(a);if(!a)throw Error("zero");let t=1,n=p-2;while(n){if(n%2)t=mod(t*a);a=mod(a*a);n=Math.floor(n/2)}return t};
 function rref(A){let B=A.map(a=>a.map(mod)),r=0,pivots=[];for(let j=0;j<B[0].length&&r<B.length;j++){let i=r;while(i<B.length&&!B[i][j])i++;if(i===B.length)continue;[B[i],B[r]]=[B[r],B[i]];let u=inv(B[r][j]);B[r]=B[r].map(x=>mod(x*u));for(let k=0;k<B.length;k++)if(k!==r&&B[k][j]){let c=B[k][j];B[k]=B[k].map((x,l)=>mod(x-c*B[r][l]))}pivots.push(j);r++}return {rank:r,pivots}};
 const H=[-3,12,-6,1].map(mod),Hprime=[12,-12,3].map(mod),rows=Array.from({length:8},()=>[]);
 function conv(a,b){let r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=mod(r[i+j]+a[i]*b[j]);return r}
 function binomialSeries(alpha,Q){let a=Array(8).fill(0);a[0]=1;let term=[1],coef=1;for(let k=1;k<=7;k++){coef=mod(coef*mod(alpha-k+1)*inv(k));term=conv(term,Q).slice(0,8);for(let j=0;j<term.length;j++)a[j]=mod(a[j]+coef*term[j])}return a}
 for(let X of xs){as(mod(X**3)===5,"root");let e=mod(1-4*X+2*X*X),V=[mod(X-2),1],HV=conv(H,V),HVp=conv(Hprime,V);for(let j=0;j<5;j++){let A=mod((j-10)*inv(11)),B=mod(-2-3*A),rhs=Array.from({length:4},(_,i)=>mod(A*(HVp[i]||0)+B*(H[i]||0)));
 let c=[mod(3*e*X*inv(11)*inv(V[0])*inv(V[0]))];for(let n=0;n<7;n++){let z=0;for(let k=0;k<=Math.min(n,rhs.length-1);k++)z=mod(z+rhs[k]*c[n-k]);for(let k=1;k<=Math.min(n,HV.length-1);k++)z=mod(z-HV[k]*(n-k+1)*c[n-k+1]);c.push(mod(z*inv(HV[0])*inv(n+1)))}
 let direct=conv(binomialSeries(A,[0,...H.slice(1).map(x=>mod(x*inv(H[0])))]),binomialSeries(B,[0,inv(V[0])])).slice(0,8).map(x=>mod(x*c[0]));as(c.every((x,i)=>x===direct[i]),"independent binomial check");
 for(let i=0;i<8;i++)rows[i].push(c[i])}}
 let r8=rref(rows),r7ell=rref([...rows.slice(0,7),ell]),r6ell=rref([...rows.slice(0,6),ell]);
 as(r8.rank===8&&r7ell.rank===8&&r6ell.rank===7,"jet independence");
 return {rows,rank8:r8,rank7PlusLog:r7ell,rank6PlusLog:r6ell,binomialChecks:120};
}

function verifyAR135(){
 const p=241,xs=[108,174,200],N=242,mp=x=>(x%p+p)%p;
 const as=(b,m)=>{if(!b)throw Error(m)},eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
 function attempt(X,scalar,t,needed){let out=[],rejected=0;for(let start=1;start<p&&out.length<needed;start++){try{let z=log135(p,X,start,scalar,t);if(!out.some(x=>eq(x.support,z.support)))out.push(z)}catch(e){if(!["nonunit pivot","not coprime","chart","points","zero divisor"].includes(e.message))throw e;rejected++}}as(out.length===needed,"insufficient valid translations");return {out,rejected}}
 const checks=xs.map(X=>{let a=attempt(X,N,-2,2),b=attempt(X,2*N,-2,1),c=attempt(X,N,-2+p,1),v=a.out[0].log;as(eq(v,a.out[1].log),"translation invariance");as(eq(b.out[0].log,v.map(x=>mp(2*x))),"doubling");
 let e=mp(1-4*X+2*X*X),den=mp(11*(X-2)**2),inv=1;while(mp(inv*den)!==1)inv++;let tangent=mp(3*e*X*inv);as(eq(c.out[0].log.map((x,i)=>mp(x-v[i])),Array(5).fill(mp(N*tangent))),"parameter shift");return {X,translations:a.out,doubled:b.out[0],shifted:c.out[0],tangent,rejected:[a.rejected,b.rejected,c.rejected]}});
 const ell=checks.flatMap(x=>x.translations[0].log);as(ell.some(Boolean),"nonzero log");as(eq(ell,[40,133,199,33,143,30,67,106,108,146,188,78,118,51,171]),"expected log");
 let jets=jets135(p,xs,ell);
 return {status:"PASS",p,roots:xs,scalar:N,logNPDivP:ell,checks,jets,globalRankUpper:7,tracePointUpper:7,reducedPrimitiveCoefficientQuadrupleUpper:6,classParityCertified:false};
}
console.log(JSON.stringify(verifyAR135(),null,2));
