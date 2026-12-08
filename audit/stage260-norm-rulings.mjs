// Stages 259–260: exact norm and ruled-plane chart checks.
function run(){
let checks=0;const ck=b=>{if(!b)throw Error('norm or ruling identity');checks++};
const q=(d,p,r)=>3n*p*p+30n*d*p+6n*d*r+59n*d*d;
for(let d=1n;d<=8n;d++)for(let p=-10n;p<=10n;p++)for(let r=-7n;r<=7n;r++){
 // A,u,v in units 1/96, from stage 164
 const A=9n*r,u=132n*d+36n*p+9n*r,v=4n*d+4n*p+3n*r;
 const N=12n*A*A+6n*u*u-162n*v*v;
 ck(16n*N===3n*96n**2n*q(d,p,r));
 const Q=12n*3456n*(A*A+3n*u*u)-3n*373248n*(A*A+3n*v*v)+1152n**2n*A*A;
 ck(Q===20736n*N);ck(Q===3888n*96n**2n*q(d,p,r));
}
// Build integer scaled eigenplane frames for both charts, exact rational eigenvalues.
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0n)));
const eq=(A,B)=>A.every((r,i)=>r.every((v,j)=>v===B[i][j]));
const C=b=>[[b[2],12n*b[4],-3n*b[3],0n],[b[0],-b[2],0n,3n*b[3]],[b[1],0n,-b[2],12n*b[4]],[0n,-b[1],b[0],b[2]]];
const pl=(E,i,j)=>E[i][0]*E[j][1]-E[j][0]*E[i][1];
const weights=[3n,1n,2n,0n];let charts=[0,0];
for(let a=1n;a<=4n;a++)for(let b=1n;b<=4n;b++)for(let c=1n;c<=4n;c++)for(let k=-4n;k<=4n;k++){
 // choose b3=4*a, b4=b to make nonzero norm-square fixtures with b1=b and b2=k.
 // instead force b1=b0? 12*a*b4 -3*b1*b3=0 when b1=b4=b.
 const v=[a,b,k,4n*a,b];if(k===0n)continue;
 for(let eta of [k,-k]){
 const m=k+eta,n=eta-k;
 const E=m!==0n?[[m,0n],[a,3n*v[3]],[b,12n*v[4]],[0n,m]]:[[12n*v[4],-3n*v[3]],[n,0n],[0n,n],[-b,a]];
 charts[m!==0n?0:1]++;
 ck(eq(mm(C(v),E),E.map(r=>r.map(x=>eta*x))));
 ck(pl(E,1,3)!==0n&&pl(E,0,2)!==0n);
 ck(a*pl(E,2,3)===b*pl(E,1,3));
 for(let t of [2n,3n,7n]){const F=E.map((r,i)=>r.map(x=>x*t**weights[i]));
 ck(a*pl(F,2,3)===b*t*pl(F,1,3));
 ck(pl(F,0,2)===t**5n*pl(E,0,2));ck(pl(F,1,3)===t*pl(E,1,3));}
 }
}
return {status:'PASS',checks,charts}
}
console.log(JSON.stringify(run(),null,2));
