// Exact conductor profile and local witness at 17; not a computation of class groups.
function verify(){
 const mod=(a,m)=>(a%m+m)%m;let checks=0;const ok=(b,s)=>{if(!b)throw Error(s);checks++};
 const pow=(a,n,m)=>{let r=1;for(;n;n=Math.floor(n/2),a=a*a%m)if(n%2)r=r*a%m;return r};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 function jac(a,n){a=mod(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
 function primary(a,b){let u=0;while(!(mod(a,2)===1&&mod(b,2)===0&&mod(a+b,4)===1)){[a,b]=[-b,a];u++;ok(u<4,"primary")}return pow(13,u,17)}
 const psi=(a,b)=>mod(primary(a,b)*jac(34,a*a+b*b)*mod(a-4*b,17),17);
 const dy=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++){if((a+b)%2===0)continue;let A=Array.from({length:68},(_,i)=>i).find(i=>i%4===a&&i%17===1),B=Array.from({length:68},(_,i)=>i).find(i=>i%4===b&&i%17===0);
 dy.push({a,b,value:psi(A,B)})}
 function divisible(a,b,k){for(let j=0;j<k;j++){if((a+b)%2)return false;[a,b]=[(a+b)/2,(b-a)/2]}return true}
 const levels=[];for(let k=0;k<=4;k++)levels.push(dy.filter(({a,b})=>divisible(a-1,b,k)).map(x=>x.value));
 const profiles=[];for(let k=0;k<16;k++){
 const c2=levels.findIndex(vals=>vals.every(v=>pow(v,k,17)===1));
 const cm=Array.from({length:16},(_,i)=>i+1).some(t=>pow(t,9*k,17)!==1)?1:0;
 const cp=Array.from({length:16},(_,i)=>i+1).some(t=>pow(t,8*k,17)!==1)?1:0;
 profiles.push([k,c2,cm,cp])}
 let classes=0;for(let a=0;a<68;a++)for(let b=0;b<68;b++){if(gcd(a*a+b*b,68)!==1)continue;let dyv=dy.find(x=>x.a===a%4&&x.b===b%4).value;const v=mod(dyv*pow(mod(a-4*b,17),9,17)*pow(mod(a+4*b,17),8,17),17);ok(v===psi(a,b),"CRT character");classes++}
 const sums=profiles.reduce((s,x)=>s.map((v,i)=>v+x[i+1]),[0,0,0]);ok(classes===2048&&sums.join(",")==="40,15,8","conductor sums");
 ok(new Set(dy.map(x=>x.value)).size===4,"dyadic inertia image");
 ok(new Set(Array.from({length:16},(_,i)=>pow(i+1,9,17))).size===16,"mbar inertia image");
 ok(new Set(Array.from({length:16},(_,i)=>pow(i+1,8,17))).size===2,"m inertia image");
 const P=[-16,120],Q=[-2,48];for(const [x,y] of [P,Q])ok(y*y===x*x*x-1156*x,"basis point");
 const X=mod(P[0],17),Y=mod(P[1],17);ok(X===1&&Y===1&&mod(Y*Y-X*X*X,17)===0,"nonidentity smooth reduction");
 ok(mod(1-4*(-4),17)===0&&mod(12*(-X),17)!==0,"nonzero localization witness");
 return {status:"PASS",checks,classes,dy,profiles,sums,absDiscriminantExponents:[32+sums[0],sums[1]+sums[2]],localizationWitness:{P,reduction:[X,Y],parameter:16}}
}
console.log(JSON.stringify(verify(),null,2));
