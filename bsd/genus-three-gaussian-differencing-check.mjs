// Exact Gaussian norm Fourier checks, with NON-RIGOROUS shifted spectrum diagnostics.
function mod(x,p){return (x%p+p)%p;}
function jac(x,p){x=mod(x,p);let s=1;while(x){while(x%2===0){x/=2;if(p%8===3||p%8===5)s=-s;}[x,p]=[p,x];if(x%4===3&&p%4===3)s=-s;x%=p;}return p===1?s:0;}
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return Math.abs(a);};
let primes=0,coeff=0,corr=0,diagnostic=0,max=0;
for(const p of [3,5,7,11,13,17,19,23,29,31]){
 let g=Array.from({length:p},(_,a)=>Array.from({length:p},(_,b)=>jac(a*a+b*b,p)));
 let dft=Array.from({length:p},(_,k)=>[Math.cos(2*Math.PI*k/p),Math.sin(2*Math.PI*k/p)]);
 for(let A=0;A<p;A++)for(let B=0;B<p;B++){
 let hist=Array(p).fill(0);
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)hist[mod(A*a+B*b,p)]+=g[a][b];
 let expected=p*g[A][B];
 if(hist.some((v,j)=>v-(j===0?expected:0)!==hist[0]-expected))throw Error("exact Fourier");
 coeff++;
 }
 for(let h=1;h<p;h++){
 let f=g.map((row,a)=>row.map((v,b)=>v*g[(a+h)%p][b]));
 let c=f.reduce((s,row)=>s+row.reduce((x,y)=>x+y,0),0);
 if(c!==jac(-1,p))throw Error("zero mode correlation");corr++;
 if(h===1||h===p-1)for(let A=0;A<p;A++)for(let B=0;B<p;B++){
 let re=0,im=0;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++){let [r,i]=dft[mod(A*a+B*b,p)];re+=f[a][b]*r;im+=f[a][b]*i;}
 let mag=Math.hypot(re,im);if(mag>4*p+1e-8)throw Error("correlation bound diagnostic");max=Math.max(max,mag/p);diagnostic++;
 }
 }
 primes++;
}
let crt=0;
for(let q of [15,21,35,77])for(let [A,B] of [[0,0],[1,0],[0,1],[1,1],[3,5],[q-1,4],[5,7]]){
 let hist=Array(q).fill(0);
 for(let a=0;a<q;a++)for(let b=0;b<q;b++)hist[mod(A*a+B*b,q)]+=jac(a*a+b*b,q);
 let phi=Array.from({length:q},(_,i)=>i).filter(i=>gcd(i,q)===1).length;
 let ram=Array.from({length:q},(_,j)=>{let g=gcd(j,q),d=q/g;let mu=1;for(let p=2;p<=d;p++)if(d%p===0){mu=-mu;d/=p;if(d%p===0)throw Error("squarefree");}let e=q/g,ph=Array.from({length:e},(_,i)=>i).filter(i=>gcd(i,e)===1).length;return mu*phi/ph;});
 let val=hist.reduce((s,h,i)=>s+h*ram[i],0);
 if(val!==phi*q*jac(A*A+B*B,q))throw Error("CRT Fourier");crt++;
}
let parity=0;
for(let a=-40;a<=40;a++)for(let b=-40;b<=40;b+=1){
 let n=a*a+b*b;if(n%2!==1||a%2===0)continue;
 function h(a,b){return mod(a+b,4)===1?(b%4===0?1:-1):0;}
 let target=mod(a,4)===1?1:-1;
 if(h(a,b)-h(-a,b)!==target)throw Error("parity");parity++;
}
let divisorChecks=0;
for(let q of [15,21,35,77,105,1155])for(let M=1;M<=100;M++){
 let tau=0;for(let d=1;d<=q;d++)if(q%d===0)tau++;
 let s=0;for(let d=1;d<=M;d++)s+=gcd(d,q);
 if(s>M*tau)throw Error("average gcd");divisorChecks++;
}
if(primes!==10||coeff!==3354||corr!==148||diagnostic!==6708||crt!==28||parity!==1640||divisorChecks!==600)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",primes,exactFourier:coeff,exactZeroModeCorrelations:corr,correlationDiagnostics:diagnostic,maxNormalizedDiagnostic:max,crt,parity,divisorChecks,diagnosticsRigorous:false},null,2));
