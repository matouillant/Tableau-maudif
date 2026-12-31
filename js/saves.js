import {readCanvas} from './escape.js?v=24'
import {decorCounts,readPainting} from './toiles.js?v=24'
import {instruments,fillLab} from './prism.js?v=24'
import {cases,restoreFiles} from './cases.js?v=24'
import {fresh,restore,derived} from './engine.js?v=24'
                                           
// Les identifiants des zones et leur ordre sont stables à version égale.
export function encodeGame(l      ,g     ){
 const keys=[...l.zones.map(z=>z.id), ...Object.keys(l.details)]
 const marks=keys.map(k=>(g.colors[k]||g.details[k]||0)+(g.flat[k]?32:0))
 while(marks.at(-1)===0)marks.pop()
 const notes=Object.entries(g.notes).filter(([,v])=>v.length).map(([k,v])=>[keys.indexOf(k),...v])
 return [l.version,btoa(String.fromCharCode(...marks)),g.proofs.map(k=>l.steps.findIndex(s=>s.id===k)),notes,l.symbols?.indexOf(g.symbol)??-1,g.letters,g.digits,g.places,g.who,g.proof,g.active,g.number,g.free,g.plain,g.brush,[g.camera.x,g.camera.y,g.camera.z].map(x=>+x.toFixed(5)),g.pinned,l.steps.map(s=>g.help[s.id]||0),g.errors,g.lab,g.inks,g.prints]
}
export function decodeGame(l      ,parts      ){
 const [version,marks,steps,notes,si,letters,digits,places,who,proof,active,number,free,plain,brush,coords,pinned,help,errors=0,lab={},inks={},prints]=parts
 const symbol=si===-1?'':l.symbols?.[si]
 const [x,y,z]=coords
 if(typeof marks!=='string'||typeof symbol!=='string'||(symbol&&!l.symbols?.includes(symbol))||typeof pinned!=='string'||!/^([0-9]{1,2})?$/.test(pinned)||!Array.isArray(help)||!help.every(n=>[0,1,2,3].includes(n)))throw Error('Format')
 const g=Object.assign(fresh(l),{version,errors,lab,inks,prints,symbol,letters,digits,places,who,proof,active,number,free,plain,brush,camera:{x,y,z},pinned})
 g.proofs=steps.map((i       )=>l.steps[i].id)
 const oldNight=l.id==='minuit'&&l.version===3&&(version===1||version===2)
 const zoneCount=oldNight?40:l.zones.length
 const details=Object.keys(l.details)
 Array.from(atob(marks)).forEach((ch,i)=>{
  const n=ch.charCodeAt(0)
  if(!n)return
  const k=i<zoneCount?l.zones[i].id:details[i-zoneCount]
  if(!k||n>50||!(n%32))throw Error('Zone')
  if(n>32)g.flat[k]=true
  if(i<zoneCount)g.colors[k]=n%32
  else g.details[k]=n%32
 })
 for(const [i,...v] of notes)g.notes[l.zones[i].id]=v
 l.steps.forEach((s,i)=>{if(help[i])g.help[s.id]=help[i]})
 if(oldNight){
  g.version=3
  const prev=g.lab
  g.lab={};g.notes={};g.brush=0;g.help={};g.pinned=''
  for(const s of l.steps.filter(s=>s.kind==='instrument')){
   for(const k of s.zones)delete g.colors[k]
   if(g.proofs.includes(s.id))fillLab(s,g,instruments[s.id].goal)
   else if(version===2&&prev[s.id]){
    let v=prev[s.id]
    if(s.id==='vials'){
     const tubes=v.split('.').slice(0,4)
     v=[2,1,0].map(h=>tubes.map(t=>t[h]||'0').join('')).join('')
    }
    fillLab(s,g,v)
   }
  }
  if(version===1)g.digits=g.proofs.includes('verdict')?derived(l,g).digits:[0,0,0,0]
 }
 return restore(l,g)
}
export function pack(levels        ,states                    ){
 const data=levels.map(v=>states[v.id]?encodeGame(v,states[v.id]):null)
 if(cases.some(c=>states[c.id]))data.push(cases.map(c=>states[c.id]||null))
 return 'TM4-'+btoa(JSON.stringify(data)).replace(/=+$/,'')
}
export function unpack(levels        ,raw       ){
 const t=raw.replace(/\s/g,'')
 if(t.length>20000||!t.startsWith('TM4-'))throw Error('Code')
 const data=JSON.parse(atob(t.slice(4)))
 if(!Array.isArray(data)||![levels.length,levels.length+1].includes(data.length)||!data.some(Boolean))throw Error('Format')
 const result=Object.fromEntries(levels.filter((_,i)=>data[i]).map(v=>[v.id,decodeGame(v,data[levels.indexOf(v)])]))
 if(data.length>levels.length){
  const files=data[levels.length]
  Object.assign(result,restoreFiles(files.map(g=>[10,11,12].includes(g?.edition)?null:g)))
  files.forEach((g,j)=>{if([11,12].includes(g?.edition))result[cases[j].id]=readCanvas(g,j);else if(g?.edition===10)result[cases[j].id]=readPainting(g,j,decorCounts[j])})
 }
 return result
}
export function migrate(l      ,old    ){
 if(l.id!=='celeste'||old?.id!=='celeste'||old.version!==3)throw Error('Version')
 const g=structuredClone(old)
 g.version=l.version
 for(const k of l.steps.find(s=>s.id==='books') .zones){delete g.colors[k];delete g.notes[k]}
 if(g.proofs.includes('books')){
  ;[1,3,2,2,1,3,3,2,1].forEach((n,i)=>g.colors['L'+(i+1)]=n)
 }
 g.letters=g.proofs.includes('letters')?['L1','L3','L4','L5','L8','L9']:[]
 g.pinned=''
 return restore(l,g)
}
