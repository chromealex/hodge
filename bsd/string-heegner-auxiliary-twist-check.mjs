// STRING-08: certified central value for the -15 twist of the cubic CM newform.
function cert(){
const S=10n**60n,N=16000,ck=(v,s)=>{if(!v)throw Error(s)},div=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-div(-a,b);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],mul=(a,b)=>{let v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((a,b)=>a<b?-1:a>b?1:0);return [div(v[0],S),ceil(v[3],S)]},rat=(a,b)=>[div(S*a,b),ceil(S*a,b)],scale=(a,b)=>[b>=0n?a[0]*b:a[1]*b,b>=0n?a[1]*b:a[0]*b],D=(a,b)=>[div(a[0],b),ceil(a[1],b)];
function atan(k){let s=[0n,0n];for(let j=0;j<90;j++){let v=rat(1n,BigInt(2*j+1)*k**BigInt(2*j+1));s=add(s,j%2?neg(v):v)}return [s[0],s[1]+rat(1n,181n*k**181n)[1]]}
const pi=add(scale(atan(5n),16n),scale(atan(239n),-4n)),c=D(pi,1020n);
function expminus(x){ck(x[0]>=0n&&x[1]<=S,"alternating exp domain");let q=[S,S],term=[S,S];for(let j=1;j<=80;j++){term=D(mul(term,x),BigInt(j));q=add(q,j%2?neg(term):term)}return [q[0]-D(mul(term,x),81n)[1],q[1]]}
const q=expminus(c);ck(q[0]>0n&&q[1]*400n<399n*S&&c[1]<S,"q and c bounds");
const chi=n=>[0,1,1,0,1,0,0,-1,1,0,0,-1,0,-1,-1][n%15];
for(let n=0;n<15;n++){let a=[0,1,-1][n%3],b=[0,1,-1,-1,1][n%5];ck(chi(n)===a*b,"quadratic character");}
ck(chi(2)===1&&chi(17)===1,"Heegner splitting");
const B=Array(N+1).fill(0n);B[1]=1n;const sp=Array(N+1).fill(0),T={};let primeCount=0;
for(let p=2;p<=N;p++)if(!sp[p]){for(let k=p;k<=N;k+=p)if(!sp[k])sp[k]=p;if(p===2||p===17||p===3||p===5){T[p]=0n;continue}let a=0;if(p%4===1){const sq=new Uint8Array(p);for(let x=1;x<p;x++)sq[x*x%p]=1;for(let x=0;x<p;x++){let v=((x*x*x-1156*x)%p+p)%p;if(v)a-=sq[v]?1:-1}}let A=BigInt(a),P=BigInt(p);T[p]=BigInt(chi(p))*(A**3n-3n*P*A);primeCount++}
for(let n=2;n<=N;n++){let p=sp[n],m=n,k=0;while(m%p===0){m/=p;k++}if(!T[p]&&(p===2||p===17||p===3||p===5))continue;let a=1n,b=T[p];for(let j=2;j<=k;j++)[a,b]=[b,T[p]*b-BigInt(p)**3n*a];B[n]=B[m]*b;ck((B[n]<0n?-B[n]:B[n])<=2n*BigInt(n)**2n,"bound")}
let th=[0n,0n],val=[0n,0n],qn=[S,S];for(let n=1;n<=N;n++){qn=mul(qn,q);th=add(th,scale(qn,B[n]));val=add(val,D(mul(scale(qn,2n*B[n]),add([S,S],scale(c,BigInt(n)))),BigInt(n)**2n))}
const t=BigInt(N+1),r=399n**t,R=400n**t;
const thetaTail=ceil(2n*S*r*(400n*t*t+319200n*t+127520400n),R);
const valTail=ceil(4n*S*r*(400n*(1n+t)+159600n),R);
th=[th[0]-thetaTail,th[1]+thetaTail];val=[val[0]-valTail,val[1]+valTail];
ck(th[0]>0n||th[1]<0n,"negative sign excluded");
ck(val[0]*10000000000n>10203554209n*S&&val[1]*10000000000n<10203554212n*S,"display interval");
return {status:"PASS_EXACT_TWIST_CENTRAL_VALUE",discriminant:-15,level:4161600,rootNumber:1,centralOrder:0,theta:th.map(String),L:val.map(String),scale:String(S),N,primeCount,thetaTail:String(thetaTail),valueTail:String(valTail),displayInterval:["1.0203554209","1.0203554212"]};
}
console.log(JSON.stringify(cert(),null,2));
