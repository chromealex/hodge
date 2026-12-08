// Stages 261–262: secant identity and certified-box replay.
function run(){
let checks=0;const ck=b=>{if(!b)throw Error('secant audit');checks++};
const w=[1n,-27n,64n,-27n,1n];
// Exact scaled jump coefficients: 13824*m_j = (2048,2304,768,162,27).
const M=[2048n,2304n,768n,162n,27n],J=[1n,-4n,6n,-4n,1n];
for(let j=0;j<5;j++)ck(J[j]*M[j]*M[4-j]===55296n*w[j]);
const P=c=>w.reduce((s,v,j)=>s+v*c**BigInt(j),0n);
for(let c=-20n;c<=20n;c++){
 ck(P(c)-12n*c*c===(c-1n)**2n*(c*c-25n*c+1n));
 ck(P(c)+12n*c*c===c**4n-27n*c**3n+76n*c*c-27n*c+1n);
 if(c!==0n)ck(c**2n*((c*c+1n)**2n)-27n*c**3n*(c*c+1n)+74n*c**4n===c*c*(P(c)+12n*c*c));
}
const scale=1000000n,boxes=[[-7286626n,-7286625n,31738810n,31738811n],[-5712892n,-5712891n,11756594n,11756595n]];
let ranges=[];
for(const [al,ah,bl,bh] of boxes){
 const ul=132n*scale+36n*al+9n*bl,uh=132n*scale+36n*ah+9n*bh,vl=4n*scale+4n*al+3n*bl,vh=4n*scale+4n*ah+3n*bh;
 ck(ul>0n&&vl>0n);ck(27n*vl>12n*uh);ck(27n*vh<14n*ul);ranges.push([Number(27n*vl*1000000n/uh)/1e6,Number((27n*vh*1000000n+ul-1n)/ul)/1e6]);
}
ck(12n*12n-27n*12n+74n<0n);ck(14n*14n-27n*14n+74n<0n);
// Convex quadratic is negative on [12,14], while 2 and 25 lie outside.
return {status:'PASS',checks,ranges}
}
console.log(JSON.stringify(run(),null,2));
