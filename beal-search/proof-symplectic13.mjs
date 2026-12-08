function local(a,b,d,name){
 // a is a square modulo 36. Table 1 and Lemma 5.2, p=13.
 const m=(n,p)=>(n%p+p)%p;
 const a4=m(a,4),b8=m(b,8),a9=m(a,9),b3=m(b,3);
 if(a4!==0&&a4!==1)return false;
 if(name==="96a2")return false; // square a rules out line 3; line 5 is anti to 96a2.
 if(name==="864a1"){if(!(a4===0&&[3,7].includes(b8)&&Math.abs(d)%2===0))return false;}
 else if(name==="864b1"){if(!(a4===1&&b8===6&&Math.abs(d)%2===0))return false;}
 else if(name==="864c1"){if(!(a4===1&&b8===2&&Math.abs(d)%2===0))return false;}
 else return false;
 // Table 2 + Table 3. (3/13)=1; no further restriction from Lemma 5.3.
 if(name==="864a1")return [1,4,7].includes(a9)&&b3===1;
 return [1,7].includes(a9)&&b3===0;
}

function generate(data){
 const sq=[...new Set(Array.from({length:36},(_,u)=>u*u%36))].sort((a,b)=>a-b);
 const survivors=[],rejected=[];
 for(const t of data.survivors){
   if(Math.abs(t.d)%13===0){rejected.push({...t,reason:"twist-support-lemma-2.3"});continue;}
   const classes=[];for(const a of sq)for(let b=0;b<24;b++)if(local(a,b,t.d,t.name))classes.push([a,b]);
   if(classes.length)survivors.push({...t,classes});else rejected.push({...t,reason:"square-and-symplectic-2-3"});
 }
 const mod=(a,p)=>(a%p+p)%p;
 const chi=(d,q)=>{let r=mod(d,q);for(let x=1;x<q;x++)if(x*x%q===r)return 1;return -1;};
 const forbidden=[];
 for(const row of data.rows)for(const kind of ["fourth","cube","thirteenth","unit"]){
 if(!survivors.some(t=>row.counts[kind+":"+mod(chi(t.d,row.q)*row.target.find(x=>x.name===t.name).trace,13)]))forbidden.push({q:row.q,kind});
 }
 return {schema:1,source:"frey13-07.json",initial:data.survivors.length,survivors,rejected,forbidden,previousForbidden:data.forbidden.length,newForbidden:forbidden.filter(r=>!data.forbidden.some(t=>t.q===r.q&&t.kind===r.kind))};
}
export {local,generate};
