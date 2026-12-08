// Consequences of the previously certified local height/logarithm residues.
// This does not independently compute the heights or a global class group.
const p=13,mod=x=>(x%p+p)%p;
const H=[[11,4],[4,4]],l=[1,12];
const det=mod(H[0][0]*H[1][1]-H[0][1]*H[1][0]);
const inv=a=>{for(let k=1;k<p;k++)if(mod(k*a)===1)return k;throw Error("inverse");};
const matvec=(A,v)=>A.map(row=>mod(row.reduce((s,x,i)=>s+x*v[i],0)));
const dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0));
const q=[mod(-l[1]),l[0]],v=matvec([[4*inv(det),-4*inv(det)],[-4*inv(det),11*inv(det)]],l);
const data={det,fineVector:q,fineNorm:dot(q,matvec(H,q)),dual:v,dualNorm:dot(v,matvec(H,v)),dualLocalization:dot(l,v),cross:dot(q,matvec(H,v)),basisDet:mod(q[0]*v[1]-q[1]*v[0])};
if(JSON.stringify(data)!==JSON.stringify({det:2,fineVector:[1,1],fineNorm:10,dual:[4,12],dualNorm:5,dualLocalization:5,cross:0,basisDet:8}))throw Error("certificate");
console.log(JSON.stringify({status:"PASS",...data,complexRankCertified:false},null,2));
