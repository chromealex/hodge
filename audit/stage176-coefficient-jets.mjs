// Stage 176: exact rational witnesses for the two-jet orbit construction.
// The all-complex dominance proof is in the handoff; this is not a special-value theorem.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,s)=>a.map(x=>mul(x,s)),va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>va(a,scale(b,Q(-1))),bil=(a,b)=>sum(a.map((x,i)=>mul(Q(i<3?1:-1),mul(x,b[i]))));
function solve(A,b){
 let n=A.length,M=A.map((r,i)=>[...r,b[i]]);
 for(let j=0;j<n;j++){
 let k=M.findIndex((r,i)=>i>=j&&r[j][0]!==0n);ck(k>=0,"invertible");[M[k],M[j]]=[M[j],M[k]];
 let a=M[j][j];M[j]=M[j].map(v=>div(v,a));
 for(let k=0;k<n;k++)if(k!==j){let a=M[k][j];M[k]=M[k].map((v,i)=>sub(v,mul(a,M[j][i])))}
 }
 return M.map(r=>r[n]);
}
const v=a=>a.map(x=>Q(x)),embed=a=>[...a,Q(0),Q(0)];
let checks=0,rows=[];
const fixtures=[[[1,2,2],3,[0,3,-1],[0,2,7]],[[1,0,0],1,[0,1,1],[0,2,-3]],[[1,4,8],9,[0,-1,2],[0,4,-1]],[[1,-2,2],3,[0,-4,1],[0,3,5]]];
for(const [q0,norm,q10,q20] of fixtures){
 const q=v(q0),u=v(q10),w=v(q20),nu=dot(q,q),s=Q(2),kappa=mul(mul(s,s),nu),eta=Q(13,7),gamma=Q(5,11);
 const a0=solve([q,u,w],[Q(0),Q(0),mul(s,nu)]);
 const a1=solve([q,u,w],[Q(0),neg(mul(s,nu)),Q(0)]);
 const e1=v([1,0,0]),h=vs(scale(q,Q(1,norm)),e1);
 const reflect=a=>dot(h,h)[0]===0n?a:vs(a,scale(h,div(mul(Q(2),dot(h,a)),dot(h,h))));
 const lift=a=>[...a,...reflect(a).slice(1)];
 const p0=lift(a0),p1=lift(a1),Q0=embed(q),Q1=embed(u),Q2=embed(w);
 const mu=div(add(add(dot(a1,w),mul(mul(Q(2),s),dot(q,u))),div(eta,s)),mul(s,nu));
 const p2=va(scale(Q0,s),scale(p1,mu));
 const p3s=solve([a0,a1,q],[Q(0),neg(kappa),div(add(eta,mul(mu,kappa)),s)]);
 let p3=embed(p3s);
 p3=va(p3,scale(p1,div(sub(bil(p3,p3),gamma),mul(Q(2),kappa))));
 const gram=[[Q(0),Q(0),Q(0),Q(0)],[Q(0),Q(0),Q(0),neg(kappa)],[Q(0),Q(0),kappa,eta],[Q(0),neg(kappa),eta,gamma]];
 const ps=[p0,p1,p2,p3];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){ck(eq(bil(ps[i],ps[j]),gram[i][j]),"jet Gram identity");checks++}
 const eqs=[bil(Q0,p0),bil(Q0,p1),add(bil(Q1,p0),bil(Q0,p1)),add(bil(Q1,p1),bil(Q0,p2)),sum([bil(Q2,p0),mul(Q(2),bil(Q1,p1)),bil(Q0,p2)]),sum([bil(Q2,p1),mul(Q(2),bil(Q1,p2)),bil(Q0,p3)])];
 for(const a of eqs){ck(eq(a,Q(0)),"kernel differentiation");checks++}
 const restrict=[a0.slice(1),a1.slice(1)],D=sub(mul(restrict[0][0],restrict[1][1]),mul(restrict[0][1],restrict[1][0]));
 ck(D[0]!==0n,"normalization chart");checks++;
 const reconstructed=solve(restrict,[Q(0),neg(bil(Q0,p2))]);
 ck(reconstructed.every((x,i)=>eq(x,u[i+1])),"reconstruct first derivative");checks++;
 const rec2=solve(restrict,[neg(bil(Q1,p1)),neg(add(mul(Q(2),bil(Q1,p2)),bil(Q0,p3)))]);
 ck(rec2.every((x,i)=>eq(x,w[i+1])),"reconstruct second derivative");checks++;
 rows.push({q:q0,first:q10,second:q20,kappa:kappa.join("/"),mu:mu.join("/")});
}
return {status:"PASS",checks,rows};
}
console.log(JSON.stringify(audit(),null,2));
