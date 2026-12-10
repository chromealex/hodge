// QM-42 algebra/variational and explicit-bound arithmetic, not PDE certification.
let moment=0,allocation=0,scaling=0,minorization=0;
const ck=x=>{if(!x)throw Error("QM42 assertion")};
const k=4.5;
const M=n=>{let p=1;for(let i=0;i<n;i++)p*=k+i;return p};
ck(M(2)*2/11===4.5);moment++;
ck(Math.abs((M(3)-k*M(2))*2/(11*Math.sqrt(k))-2*Math.sqrt(k))<1e-12);moment++;
ck(Math.abs((M(4)-2*k*M(3)+k*k*M(2))*2/(11*k)-10.5)<1e-12);moment++;
const alpha=Math.cbrt(2), e0=4.5*alpha+4.5/alpha**2, e1=6.5*alpha+10.5/alpha**2;
ck(Math.abs(-alpha*Math.sqrt(k)+2*Math.sqrt(k)/alpha**2)<1e-12&&e0<e1&&e1<15);moment++;
for(let n=2;n<=30;n++)for(let j=1;j<100;j++){
 const eta=j/100, A=eta/(n-1),B=.5;
 ck(Math.abs((n-1)*A-eta)<1e-12);allocation++;
 ck(Math.abs((n-1)*2*Math.sqrt(A*B)-Math.sqrt(2*eta*(n-1)))<1e-12);allocation++;
}
for(const g of [.001,.01,.1,.5,1,2,10,100])for(const L of [.01,.1,1,10,100]){
 const b=g**(2/3),f=b/(2*L);
 ck(Math.abs((g*g/(2*L*b*b))/f-1)<1e-12);scaling++;
 ck(Math.abs((b**4/(2*L*g*g))/f-1)<1e-12);scaling++;
}
const R=48,t=1/16,tail=15/(Math.sqrt(2)*R),logDelta=Math.log(.5/t)+(9/2)*Math.log(2)-2*t*15-R*R/t-t*(R+3)**4/2+Math.log1p(-18*Math.exp(-1/t));
ck(tail<.25);minorization++;
ck((1-tail)**2-tail**2>.5);minorization++;
ck(18*Math.exp(-1/t)<1);minorization++;
ck(Number.isFinite(logDelta)&&logDelta>-250000);minorization++;
console.log(JSON.stringify({status:"PASS",moment,allocation,scaling,minorization,total:moment+allocation+scaling+minorization,e0,e1,tail,logDelta}));