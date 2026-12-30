                                                
export const spectrum=[1,6,4,3,2,5]
export const opposite=(n       )=>spectrum[(spectrum.indexOf(n)+3)%6]
export const screens                  =[[1,'BE'],[1,'AD'],[1,'DE'],[4,'AB'],[4,'CE'],[4,'BC'],[2,'AE'],[2,'CD']]
export const letters5='ABCDE'
export const hours=[0,1,2,4,5]
export const eclipses=[['ACD','341'],['ACE','214'],['BCD','463']]
export const traces='021010042000'
export const instruments={
 clock:{start:'0000',goal:'3214',inks:[1,2,3,4]},
 orbits:{start:'00000',goal:'16432',inks:[1,2,3,4,6]},
 lights:{start:'00000000',goal:'01110101',inks:[1,4,2]},
 vials:{start:'000000000000',goal:'421313242431',inks:[1,2,3,4]}
}
export const atLab=(s     ,g     )       =>g.lab[s.id]||instruments[s.id].start
export function beam(id       ,value       )         {
 if(id==='lights')return [...letters5].map(x=>{
  let mask=0
  screens.forEach(([n,z],j)=>{if(value[j]==='1'&&z.includes(x))mask|=n})
  return [0,1,2,5,4,6,3,13][mask]
 })
 return [...value].map(Number)
}
export function stops(v       ){
 let t=0
 return [...v.split('0')[0]].map(n=>t+=hours[+n])
}
export function labIssue(id       ,v       ){
 if(id==='lights')return beam(id,v).join('')==='64351'?'':'Compare les mélanges au modèle des cinq lanternes.'
 if(v.includes('0'))return 'Certaines zones sont encore vierges.'
 if(id==='clock'){
  if(new Set(v).size!==4)return 'Utilise chaque durée une seule fois.'
  const t=stops(v)
  return t.includes(5)?'L’aiguille s’arrête à 5 h.':!t.includes(4)||!t.includes(7)?'Il manque un arrêt à 4 h ou à 7 h.':''
 }
 if(id==='orbits'){
  if(new Set(v).size!==5)return 'Deux planètes partagent une couleur.'
  for(const [ids,tones] of eclipses)if([...ids].some(c=>!tones.includes(v[letters5.indexOf(c)])))return 'Vérifie les trois couleurs de l’éclipse '+ids+'.'
  return ''
 }
 if([...traces].some((n,i)=>n!=='0'&&n!==v[i]))return 'Une des cinq traces du carnet est mal placée.'
 for(let i=0;i<3;i++)if(new Set(v.slice(i*4,i*4+4)).size!==4)return 'Une couleur se répète sur la ligne du '+['haut','milieu','bas'][i]+'.'
 for(let i=0;i<4;i++)if(new Set([v[i],v[i+4],v[i+8]]).size!==3)return 'Une couleur se répète dans la fiole '+letters5[i]+'.'
 return ''
}
export function strokeLab(id       ,v       ,i       ,n       ){
 if(i<0||i>=v.length||!Number.isInteger(i))return v
 if(id==='lights'){
  if(screens[i][0]!==n)return v
  n=v[i]==='0'?1:0
 }else if(n!==0&&!instruments[id].inks.includes(n))return v
 return v.slice(0,i)+n+v.slice(i+1)
}
export function fillLab(s     ,g     ,v       ){
 if(v===instruments[s.id].start)delete g.lab[s.id]
 else g.lab[s.id]=v
 const c=beam(s.id,v)
 s.zones.forEach((k,i)=>{if(c[i])g.colors[k]=c[i];else delete g.colors[k]})
}
export function labValid(l      ,g     ){
 if(!g.lab||typeof g.lab!=='object'||Array.isArray(g.lab))return false
 if(Object.keys(g.lab).some(id=>!l.steps.some(s=>s.id===id&&s.kind==='instrument')))return false
 for(const s of l.steps.filter(s=>s.kind==='instrument')){
  const id=s.id,v=g.lab[id]??instruments[id].start
  if(typeof v!=='string'||v.length!==instruments[id].start.length)return false
  if(id==='lights'?!/^[01]{8}$/.test(v):[...v].some(n=>!'012346'.includes(n)||n!=='0'&&!instruments[id].inks.includes(+n)))return false
  const row=beam(id,v)
  if(s.zones.some((k,i)=>row[i]!==(g.colors[k]||0)))return false
 }
 return true
}
export function screenFor(n       ,first       ,last       ){
 return screens.findIndex(([ink,pair])=>ink===n&&(pair===first+last||pair===last+first))
}

export function guideInstrument(id       ,v       ){
 const repeats=(values       )=>new Set(values.replaceAll('0','')).size<values.replaceAll('0','').length
 if(id==='clock'){
  if(repeats(v))return 'Chaque durée ne sert qu’une fois.'
  if(stops(v).includes(5))return 'L’aiguille s’arrête à 5 h. Change le saut précédent.'
 }
 if(id==='orbits'){
  if(repeats(v))return 'Deux planètes partagent une couleur.'
  for(const [ids,tones] of eclipses)for(const letter of ids){
   const code=v[letters5.indexOf(letter)]
   if(code!=='0'&&!tones.includes(code))return 'La teinte de '+letter+' ne figure pas sur le relevé '+ids+'.'
  }
 }
 if(id==='vials'){
  for(const [k,n] of [...traces].entries())if(n!=='0'&&v[k]!=='0'&&v[k]!==n)return 'Le carnet indique une autre teinte dans la fiole '+letters5[k%4]+'.'
  for(let i=0;i<3;i++)if(repeats(v.slice(4*i,4*i+4)))return 'Une couleur revient deux fois sur la ligne du '+['haut','milieu','bas'][i]+'.'
  for(let i=0;i<4;i++)if(repeats(v[i]+v[i+4]+v[i+8]))return 'La fiole '+letters5[i]+' contient deux fois la même couleur.'
 }
 if(id==='lights'){
  const colors=beam(id,v)
  for(const i of [1,4])if(colors[i]&&colors[i]!==[6,4,3,5,1][i])return 'La lanterne '+letters5[i]+' doit rester pure. Retire le filtre en trop.'
 }
 return ''
}
