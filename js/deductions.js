// Les cordes sont cycliques. Chaque état de tissu correspond à cinq
// compteurs uniques, réduits modulo trois, même dans une ancienne partie.
export function knots(pans         ){
 const phase=pans.map(n=>[0,1,4].indexOf(n))
 for(let i=0;i<3;i++){
  const out=[i]
  for(let k=1;k<5;k++)out[k]=(phase[k]-out[k-1]+3)%3
  if((i+out[4])%3===phase[0])return out
 }
 throw Error('Rideaux incohérents')
}
export const seamNumber=(p         )=>knots(p).reduce((a,b)=>a+b,0)
export const coldTone=(n       )=>[2,3,5].includes(n)
export function hotelSuspects(keys         ,bags         ,calls         ,sign         ,skip=-1){
 return calls.map((v,k)=>[v===sign[1],coldTone(bags[k])===coldTone(sign[2]),keys[k]!==sign[0]]
  .every((ok,i)=>i===skip||ok)?k+1:0).filter(Boolean)
}
export function identifyCaller(keys         ,bags         ,calls         ,sign         ){
 const ids=hotelSuspects(keys,bags,calls,sign)
 if(ids.length!==1||[0,1,2].some(i=>hotelSuspects(keys,bags,calls,sign,i).length<2))throw Error('Dernier appel ambigu ou preuve inutile')
 return ids[0]
}
export const braceletInks=[3,1,2]
export const panelNumber=(l    ,g    )=>{
 const k=g.prints.at(-1),n=l.mural.map.length
 return k<0?0:1+Number(l.mural.map[Math.floor(k/n)][k%n])
}
export const lensOrder=(spot       )=>[0,1,2,3].map(i=>(i+3-(spot<0?3:spot%5)+4)%4)
export const litSigns=(marks         ,c    )=>['A','B','C'].map((key,i)=>({key,n:c[key]||0,mark:marks[i]})).sort((a,b)=>a.n-b.n)
