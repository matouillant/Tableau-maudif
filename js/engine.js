import {panelNumber,braceletInks,lensOrder,litSigns} from './deductions.js?v=19'
import {traceIssue,restoreTrace} from './cases.js?v=19'
import {instruments,labValid,opposite,labIssue,atLab} from './prism.js?v=19'
                                         
                                                                                                                                
                                                                                                                                 
                                                                                                                                                                           
                                                                                                                                                                                                                                                                                                               
export function fresh(l      ){
 return {id:l.id,version:l.version,errors:0,prints:l.mural.cast.map(()=>-1)            ,inks:{}         ,lab:{}                         ,colors:{}         ,details:{}         ,flat:{}                          ,plain:true,notes:{}                           ,proofs:[]            ,help:{}         ,
  symbol:'',letters:[]            ,digits:l.orderMarks.map(()=>0),places:l.names.map(()=>0),who:0,proof:0,brush:0,number:1,free:false,
  active:'room',pinned:'',camera:{x:500,y:650,z:1}}
}
                                         
export const count=(a     )=>Object.values(a.colors).filter(Boolean).length
export const available=(s     ,a     )=>s.requires.every(id=>a.proofs.includes(id))
export const derived=(l      ,a     )=>{
 const c=a.colors
 if(l.lock)return {ids:[],word:'',digits:lensOrder(a.prints.at(-1) ).map(i=>c[l.lock[i]]?opposite(c[l.lock[i]]):0),places:[],who:0,proof:0}
 const ids=[...l.letters].map((_,i)=>'L'+(i+1)).filter(k=>c[k]===1||c[k]===2)
 const word=ids.map(k=>l.letters[Number(k.slice(1))-1]).join('')
 const digits=litSigns(l.orderMarks,c).map(({mark:m})=>l.marks[m].filter(k=>c[k]===1).length)
 const places=l.names.map((_,i)=>l.seats.indexOf(c['D'+(i+1)])+1)
 const seat=panelNumber(l,a)
 return {ids,word,digits,places,who:seat?places.indexOf(seat)+1:0,proof:braceletInks.indexOf(l.seats[seat-1])+1}
}
// Toutes les dispositions d'une seule ligne obéissant à sa légende.
export function patterns(r     ){
 const size=r.ids .length
 return Array.from({length:2**size},(_,i)=>Array.from({length:size},(_,j)=>1+((i>>j)&1)))
  .filter(row=>row.filter(v=>v===1).length===r.total)
}
export function violation(s     ,c      ,rules=s.rules){
 for(const r of rules){
  const a=c[r.left ],b=c[r.right ],values=(r.ids||[]).map(k=>c[k])
  switch(r.op){
   case 'columns':if([0,1,2].some(i=>new Set([values[i],values[i+3],values[i+6]]).size!==3))return r.text;break
   case 'gap':if(values.indexOf(r.values [1])-values.indexOf(r.values [0])!==2)return r.text;break
   case 'amount':if(values.filter(x=>x===r.value).length!==r.total)return r.text;break
   case 'sum':if(values[0]+values[1]!==r.total)return r.text;break
   case 'double':if(values[1]!==2*values[0])return r.text;break
   case 'less':if(values[0]>=values[1])return r.text;break
   case 'before':case 'beside':{
    const [i,j]=r.values .map(v=>values.indexOf(v))
    if(i<0||j<0||(r.op==='before'?i>=j:Math.abs(i-j)!==1))return r.text
    break
   }
   case 'matches':if(values.filter((v,i)=>v===r.values [i]).length!==r.total)return r.text;break
   case 'is':if(a!==r.value)return r.text;break
   case 'ban':if(values.includes(r.value ))return r.text;break
   case 'eq':if(a!==b)return r.text;break
   case 'neq':if(a===b)return r.text;break
   case 'same':if(values.some(v=>v!==a))return r.text;break
   case 'different':if(new Set(values).size!==values.length)return r.text;break
   case 'total':if(values.filter(v=>v===1).length!==r.total)return r.text;break
   default:throw Error('Opération inconnue '+r.op)
  }
 }
 return ''
}
export function check(l      ,a     ,id       )       {
 const s=l.steps.find(x=>x.id===id),d=derived(l,a)
 if(!s||!available(s,a))return 'Il reste des indices à rassembler.'
 switch(s.kind){
  case 'trace':return traceIssue(l.mural,a.prints)
  case 'paint':{
   const missing=s.zones.find(k=>!a.colors[k])
   return missing?'Il reste à peindre '+l.zones.find(z=>z.id===missing) .label+'.':violation(s,a.colors)
  }
  case 'symbol':return a.symbol===l.motif?'':'Regarde à nouveau la silhouette des carreaux fraise.'
  case 'letters':return a.letters.join()===d.ids.join()?'':'Lis les dos Fraise et Ciel de gauche à droite, sans les dos Sauge.'
  case 'instrument':return labIssue(id,atLab(s,a))
  case 'lock':return a.digits.join()===d.digits.join()?'':'Une lentille au moins ne fait pas face à son rayon sur le cercle.'
  case 'code':return a.digits.join()===d.digits.join()?'':'Recompte les gravures sur le motif fraise et vérifie leur ordre.'
  case 'seats':return a.places.join()===d.places.join()?'':'Chaque broche doit être assortie au bracelet de sa place.'
  case 'verdict':return a.who===d.who&&a.proof===d.proof?'':'Compare le plan de table et le rapport du commissaire.'
  default:throw Error(s.kind)
 }
}
// Seule une validation demandée par le joueur peut coûter un point.
export function attempt(l      ,g     ,id       ){
 const s=l.steps.find(v=>v.id===id)
 if(!s||!available(s,g)||g.proofs.includes(id))return ''
 const issue=check(l,g,id)
 if(issue)g.errors++
 return issue
}
export function commit(l      ,a     ,id       ,sim=false){
 if(sim||a.proofs.includes(id)||check(l,a,id))return false
 a.proofs.push(id);a.brush=0;a.pinned='';return true
}
export function restore(l      ,data    ){
 const a=fresh(l)
 if(!data||a.id!==data.id||a.version!==data.version||!Array.isArray(data.proofs))throw Error('Version incompatible')
 if(data.errors!==undefined&&(!Number.isSafeInteger(data.errors)||data.errors<0))throw Error('Score')
 data={...data,proofs:[...data.proofs]};restoreTrace(l,data)
 for(const k of Object.keys(a))if(k!=='errors'&&k!=='lab'&&k!=='inks'&&!(k in data))throw Error('Fichier incomplet')
 Object.assign(a,data,{proofs:[]})
 if(!a.inks||typeof a.inks!=='object'||Array.isArray(a.inks))throw Error('Atelier invalide')
 for(const [id,n] of Object.entries(a.inks)){
  const pigment=n>32?n-32:n
  if(!Number.isInteger(n)||pigment<1||pigment>l.palette.length||!l.zones.some(z=>z.id===id&&z.type==='puzzle'))throw Error('Pigment invalide')
 }
 if(!labValid(l,a))throw Error('Instrument')
 for(const [k,v] of Object.entries(a.colors))if(!l.zones.find(z=>z.id===k)?.domain.includes(v))throw Error('Couleur inconnue')
 for(const [k,notes] of Object.entries(a.notes))if(!Array.isArray(notes)||notes.length>2||!notes.every(v=>l.zones.some(z=>z.id===k&&z.domain.includes(v))))throw Error('Notes incompatibles')
 const valid=(n       ,max       )=>Number.isInteger(n)&&n>=0&&n<=max
 if(!Array.isArray(a.digits)||a.digits.length!==l.orderMarks.length||!a.digits.every(x=>valid(x,l.lock?6:5))||
    !Array.isArray(a.places)||a.places.length!==l.names.length||!a.places.every(x=>valid(x,l.names.length))||
    !Array.isArray(a.letters)||a.letters.length>6||new Set(a.letters).size!==a.letters.length||a.letters.some(k=>!l.steps.find(s=>s.kind==='letters')?.zones.includes(k))||
    !valid(a.proof,l.proofs.length)||!valid(a.who,l.names.length)||!valid(a.number+1,l.palette.length+1)||!valid(a.brush+1,6)||
    !['room','decor',...(l.lock?[]:['verdict']),...l.steps.map(s=>s.object)].includes(a.active)||
    ![a.camera.x,a.camera.y,a.camera.z].every(Number.isFinite)||a.camera.z<1||a.camera.z>8)throw Error('Saisie incorrecte')
 if(typeof a.plain!=='boolean'||typeof a.free!=='boolean'||!a.details||!a.flat)throw Error('Atelier incomplet')
 for(const [id,n] of Object.entries(a.details))if(!Object.hasOwn(l.details,id)||!valid(n,l.palette.length)||!n)throw Error('Détail invalide')
 for(const [id,flat] of Object.entries(a.flat))if(flat!==true||!(a.details[id]||a.colors[id]&&l.zones.some(z=>z.id===id&&z.type==='decor')))throw Error('Finition incompatible')
 for(const id of data.proofs){
  if(a.proofs.includes(id)||check(l,a,id))throw Error('Progression incohérente')
  a.proofs.push(id)
 }
 return a
}
// Un clic sur un numéro indique lui-même la peinture demandée.
export function brushFor(z     ,a     ){
 if(z.type!=='decor')return a.brush
 return a.free||a.number===-1?a.number:z.number 
}
export function paint(l      ,a     ,id       ,v       ){
 if(Object.hasOwn(l.details,id)){
  if(!a.free||a.active!=='decor'||!Number.isInteger(v)||v<0||v>l.palette.length)return false
  if(v)a.details[id]=v;else delete a.details[id]
  if(v&&a.plain)a.flat[id]=true;else delete a.flat[id]
  return true
 }
 const z=l.zones.find(z=>z.id===id)
 // Comme dans les sauvegardes, +32 indique une teinte unie.
 if(z?.type==='puzzle'&&a.free&&a.active==='decor'){
  if(!Number.isInteger(v)||v<0||v>l.palette.length)return false
  if(v)a.inks[id]=v+(a.plain?32:0)
  else delete a.inks[id]
  return true
 }
 if(!z||v&&!z.domain.includes(v))return false
 if(z.type==='decor'){
  if(!a.free&&v&&v!==z.number)return false
  if(v&&a.free&&a.plain)a.flat[id]=true;else delete a.flat[id]
 }else{
  const s=l.steps.find(x=>x.kind==='paint'&&x.zones.includes(id))
  if(!s||!available(s,a)||a.proofs.includes(s.id))return false
 }
 if(v){a.colors[id]=v;delete a.notes[id]}else delete a.colors[id]
 return true
}

// Petites tables locales de deux ou trois positions. Les relations du même
// groupe (par exemple deux livres différents) éliminent les cas impossibles.
function localPatterns(s     ,r     ,domains                        ){
 const ids=r.ids 
 const related=s.rules.filter(q=>q===r||
   (q.op==='different'||q.op==='neq'||q.op==='eq')&&
   [q.left,q.right,...q.ids||[]].every(k=>!k||ids.includes(k)))
 let rows           =[[]]
 for(const k of ids)rows=rows.flatMap(row=>domains[k].map(v=>row.concat(v)))
 return rows.filter(row=>!violation(s,Object.fromEntries(ids.map((k,i)=>[k,row[i]])),related))
}
// Propagation locale, sans recherche. Chaque retrait garde sa cause et les essais dont il dépend.
export function infer(l      ,s     ,colors      ,trial      ={}){
 const domains                        ={},excluded                                     ={}, origins                           ={}
 const bad=new Set        (), order         =[],forced      ={},why                      ={}
 let conflict='',changed=true
 const roots=(keys         )=>keys.flatMap(k=>[...(origins[k]||[])])
 for(const z of l.zones){
  const k=z.id,v=trial[k]||colors[k]
  domains[k]=v?[v]:z.domain.slice();excluded[k]={};origins[k]=new Set(trial[k]?[k]:[])
 }
 function drop(k       ,v       ,cause       ,keys         ){
  if(!domains[k].includes(v))return
  const trail=roots(keys)
  if(domains[k].length===1){
   if(trail.length||origins[k].size||!Object.keys(trial).length){
    if(!conflict)conflict=cause
    for(const id of [k,...keys,...trail,...origins[k]])if(s.zones.includes(id))bad.add(id)
   }
   return
  }
  changed=true
  trail.forEach(id=>origins[k].add(id))
  if(trail.length)excluded[k][v]=cause
  domains[k]=domains[k].filter(x=>x!==v)
  if(domains[k].length===1){order.push(k);forced[k]=domains[k][0];why[k]=cause}
 }
 const only=(k       )=>domains[k].length===1?domains[k][0]:0
 function pair(a       ,b       ,same        ,text       ){
  for(const [x,y] of [[a,b],[b,a]]){
   const v=only(x)
   if(!v)continue
   const color=l.palette[v-1].alias
   if(same)domains[y].filter(n=>n!==v).forEach(n=>drop(y,n,text,[x]))
   else {
    let msg=text
    if(x[0]==='L'&&y[0]==='L'){
     let nums=[x.slice(1),y.slice(1)].sort()
     msg=only(y)===v?'Les livres '+nums.join(' et ')+' seraient tous les deux '+color+'s. Ils doivent être différents.':'Si le livre '+x.slice(1)+' est '+color+', le '+y.slice(1)+' ne peut pas être '+color+', car leurs couleurs diffèrent.'
    }
    drop(y,v,msg,[x])
   }
  }
 }
 // Relations entre objets de cette étape avant les repères déjà acquis.
 const rules=[...s.rules].sort((a,b)=>Number(!s.zones.includes(a.right ))-Number(!s.zones.includes(b.right )))
 while(changed){
  changed=false
  for(const r of rules){
   const x=r.left ,y=r.right ,list=r.ids||[],t=r.text
   switch(r.op){
    case 'eq':case 'neq':pair(x,y,r.op==='eq',t);break
    case 'same':list.forEach(k=>pair(x,k,true,t));break
    case 'different':list.forEach((k,i)=>list.slice(i+1).forEach(j=>pair(k,j,false,t)));break
    case 'is':domains[x].forEach(n=>{if(n!==r.value)drop(x,n,t,[])});break
    case 'ban':list.forEach(k=>drop(k,r.value ,t,[]));break
    case 'columns':for(let i=0;i<3;i++){
     const column=[list[i],list[i+3],list[i+6]]
     column.forEach((k,j)=>column.slice(j+1).forEach(h=>pair(k,h,false,t)))
    }break
    case 'gap':case 'amount':case 'sum':case 'double':case 'less':case 'before':case 'beside':case 'matches':case 'total':{
     const options=r.op!=='total'?localPatterns(s,r,domains):patterns(r).filter(row=>row.every((v,i)=>domains[list[i]].includes(v)))
     if(!options.length){
      if(roots(list).length||!Object.keys(trial).length){
       if(!conflict)conflict='Cette hypothèse contredit la règle suivante. '+t
       for(const key of [...list,...roots(list)])bad.add(key)
      }
      break
     }
     list.forEach((k,i)=>{
      const others=list.filter(j=>k!==j&&(only(j)||origins[j].size))
      for(const v of domains[k])if(options.every(row=>row[i]!==v))drop(k,v,t,others)
     })
     break
    }
   }
  }
 }
 if(!conflict&&l.lock&&s.kind==='paint'&&s.zones.some(k=>!only(k))){
  const options=localPatterns(s,{ids:s.zones,op:'all',text:''},domains).filter(row=>!violation(s,Object.fromEntries(s.zones.map((k,i)=>[k,row[i]]))))
  const reason='En croisant les indices de cette piste, les autres possibilités sont éliminées.'
  if(!options.length){conflict='Ces couleurs ne permettent pas de respecter tous les indices.';s.zones.filter(k=>trial[k]||colors[k]).forEach(k=>bad.add(k))}
  else s.zones.forEach((k,i)=>domains[k].forEach(v=>{if(options.every(row=>row[i]!==v))drop(k,v,reason,s.zones)}))
 }
 return {domains,excluded,conflict,bad:[...bad],order,forced,why}
}

                                               
export function clampCamera({x,y,z}       )       {
 z=Math.min(8,Math.max(1,z))
 const clamp=(n       ,h       )=>Math.max(h/z,Math.min(2*h-h/z,n))
 return {x:clamp(x,500),y:clamp(y,650),z}
}
// Conserve le point visé par la molette ou le centre du pincement.
export function scaleAt(camera       ,factor       ,x       ,y       )       {
 const z=Math.min(8,Math.max(1,camera.z*factor)),r=camera.z/z
 return clampCamera({x:x+(camera.x-x)*r,y:y+(camera.y-y)*r,z})
}

// Taille en pixels bornée au zoom. À petite échelle, écarter les chiffres
// du bord pour ne pas en couper la moitié dans le cadre.
export function badge(z     ,scale       ){
 const r=Math.min(16,Math.max(7,Math.min(10,scale*37),scale*20))/scale
 return {x:Math.max(r+2,Math.min(998-r,z.x)),y:z.y,r}
}
export function nearestNumber(zones       ,a     ,p                    ,scale       ){
 let best='',distance=Infinity
 for(const z of zones){
  if(!z.number||a.colors[z.id])continue
  const b=badge(z,scale),d=Math.hypot(p.x-b.x,p.y-b.y)
  if(d<=Math.max(15/scale,b.r*1.1)&&d<distance){distance=d;best=z.id}
 }
 return best
}

// Les quatre verres numérotés sont des détails du télescope dans le SVG.
export const isLens=(g     ,k       )=>g.id==='minuit'&&/^T5[5-8]$/.test(k)
export function detailColor(g     ,k       ){
 if(!isLens(g,k))return g.details[k]||0
 const lens=g.digits[+k.slice(1)-55]
 return g.proofs.includes('verdict')?g.details[k]||lens:lens
}
export function canvasCount(g     ){
 const painted=new Set(Object.keys(g.colors).filter(id=>g.colors[id]))
 if(g.id!=='minuit'||g.proofs.includes('verdict'))for(const id of Object.keys(g.inks))painted.add(id)
 for(const id of Object.keys(g.details))if(detailColor(g,id))painted.add(id)
 if(g.id==='minuit')g.digits.forEach((v,i)=>{if(v)painted.add('T'+(55+i))})
 return painted.size+g.prints.filter(k=>k>=0).length
}
