// Stages 263–264: split metric and reconstruction discriminant.
function run(){
let checks=0;const ck=b=>{if(!b)throw Error('identity');checks++};
for(let a=-12n;a<=12n;a++)for(let b=-12n;b<=12n;b++){
 // symmetric coordinate vector (32a,32b,27b-a,32b,32a)
 const z=27n*b-a;
 ck(16n*(2n*(32n*a)**2n-54n*(32n*b)**2n+64n*z*z)===3n*1024n*(a-3n*b)*(11n*a+15n*b));
 for(let c=-2n;c<=2n;c++)for(let d=-2n;d<=2n;d++){
 const v=27n*d-c;
 ck(32n*(2n*1024n*a*c-54n*1024n*b*d+64n*z*v)===3n*1024n*((a-3n*b)*(11n*c+15n*d)+(c-3n*d)*(11n*a+15n*b)));
 }
}
for(let a=-20n;a<=20n;a++)for(let b=-20n;b<=20n;b++){
 // rho=a/60, sigma=b/60. Clear 3*60^2 from k,M,C.
 const D=3n*60n**2n, K=32n*60n**2n-864n*a*a, M=192n*60n**2n-864n*b*b, C=1728n*a*b;
 ck(C*C-4n*K*M===-8192n*D*D/3n+12288n*b*b*D*3n+73728n*a*a*D*3n);
}
const S=1000000n,boxes=[[-7286626n,-7286625n,31738810n,31738811n],[-5712892n,-5712891n,11756594n,11756595n]];
for(const [al,ah,bl,bh] of boxes){
 const ul=132n*S+36n*al+9n*bl,uh=132n*S+36n*ah+9n*bh,vl=4n*S+4n*al+3n*bl,vh=4n*S+4n*ah+3n*bh;
 ck(ul>0n&&vl>0n&&27n*vl>12n*uh&&27n*vh<14n*ul);
 ck(2n*27n**2n*vl**2n>54n*uh**2n);
}
return {status:'PASS',checks}
}
console.log(JSON.stringify(run(),null,2));
