import {contradiction} from './retours.js?v=27'
import {cases,range,scene,locate} from './cases.js?v=27'
import {pigments,rooms} from './toiles.js?v=27'
import {tracks,studioStep,chapters,readCanvas,startCanvas,playInk,grade,canPlay,freeIds,levelSize,finales,disc,portraitTries,ticketPairs,signatureCards,dialHours,tickRoute,blend,sockets} from './escape.js?v=27'
import {guideInstrument,screenFor,atLab,instruments,strokeLab,hours,stops,traces,eclipses,fillLab,screens,beam,spectrum,letters5} from './prism.js?v=27'
import {startScreen,titleTools} from './title.js?v=27'
import {litSigns,braceletInks,panelNumber,knots} from './deductions.js?v=27'
import {prizeAt,crownReady} from './prizes.js?v=27'
import {pack,unpack} from './saves.js?v=27'
import {stagesFor,stagesDone,collectClues,salonMissing,validateStage} from './rounds.js?v=27'
import {canvasCount,detailColor,isLens,fresh,attempt,check,commit,restore,derived,count,paint,brushFor,badge,nearestNumber,violation,infer,available,scaleAt,clampCamera} from './engine.js?v=27'
export function launch(catalogue,booksArt){
// plans



                                                  
let fileIndex=-1,ink=0,stipple=false,notice='',undoPaint      =[],textPaint=false,priorPath=-1,notesOpen=false
const file=()=>cases[fileIndex]
const painting=()    =>draftPaint||states[file().id]
const paintedCount=g=>g.layers.flat().filter(Boolean).length+Object.keys(g.colors).length
const paintValue=(g,k)=>k[0]==='d'?g.colors[k]||0:g.layers[tracks.indexOf(k[0])][+k.slice(1)]
const ropeTint=(g,k)=>blend(g.layers[3][k],g.layers[3][k+1])
const smallArt=(i,g,view='0 0 1000 1300')=>booksArt[i].svg.replace('0 0 1000 1300',view).replace('<svg ','<svg aria-hidden="true" ').replace(/data-(ink|rope)="([^"]+)"/g,(_,type,k)=>'fill="'+(pal(type==='rope'?ropeTint(g,+k):paintValue(g,k)%32)?.hex||'#fffdf8')+'"')
const orderFor=j=>[[0,1,3,4,5,2],[0,1,3,4,5,6,2],[0,1,3,4,5,7,6,2]][j]
const intros=['Victor a été tué au dernier salut. Retrouve l’artiste qui partageait sa lumière et peins le piano pour le démasquer.','La restauratrice a laissé une piste dans la galerie avant le vol. Restaure les œuvres pour retrouver la signature du voleur.','Le registre du Grand Hôtel a disparu. Diane, la propriétaire, est inconsciente. Parmi les appels de cette nuit, lequel trahit le voleur ?']
function openFile(i       ){
 viewAt(i+2)
 fileIndex=i;home=blocked=full=textPaint=false;modal=notice='';priorPath=-1;undoPaint=[];stipple=false
 const c=file()
 states[c.id]=(states[c.id]?readCanvas(states[c.id],i):startCanvas(i))       
 l=catalogue[0];a=fresh(l);clearTrial()
 phoneKey='';app.className='paintRoom'
 if(dlg.open)dlg.close()
 setPath(painting().step)
 mount(booksArt[i].svg)
 app.scrollTop=byId('panel').scrollTop=0;save()
}
function setPath(n       ){
 const g=states[file().id]       ,items=chapters[fileIndex]
 if(!canPlay(fileIndex,g,n)){
  const pending=items[n].needs.filter(i=>!g.solved[i])
  fileDialog(items[n].name,'<p>Pour trouver les couleurs de cette piste, termine d’abord ces énigmes.</p>'+join(pending,i=>btn('path:'+i,items[i].name,'secondary'))+btn('close','Retour','primary'));return
 }
 resetDesk();priorPath=g.step===studioStep?-1:g.step;g.step=n;undoPaint=[];notesOpen=false
 if(n===2)evidenceTab=Math.max(0,g.layers[2].indexOf(0))
 ink=n===studioStep?1:0
 const [x,y,z]=items[n]?.focus||[500,650,1]
 a.camera={x,y,z}
}
function fileDialog(title       ,html       ){
 modal='file'
 dlg.innerHTML='<div class="dlghead"><h2>'+title+'</h2>'+ib('close','close','Fermer')+'</div>'+html
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function recap(i       ){
 const t=chapters[fileIndex][i],p=painting().layers[i]
 const path=t.mode==='fold'&&(painting().step!==4||painting().solved[4])?ropesDiagram(p):t.mode==='clock'&&painting().solved[i]?'<div>Ronde · '+tickRoute(p).path.map(k=>dialHours[k]).join(' → ')+'</div>':''
 return path+'<div class="recap">'+join(t.keys,(key,j)=>{
  const name=t.mode==='owner'&&p[j]?file().cast[pigments.indexOf(p[j])]+' · ':''
  return '<span>'+bubble(p[j])+(t.mode==='landscape'?(j+1)+'. ':'')+key+' · '+name+(p[j]?hue(p[j]):'—')+'</span>'
 })+'</div>'
}
function trailButtons(){
 const g=painting(),j=fileIndex
 return '<div class="illustrated">'+join(orderFor(j),i=>{
  const t=chapters[j][i],drawing=smallArt(j,g,t.sample)
  return btn('path:'+i,'<span class="peek">'+drawing+'</span><span>'+t.name+'</span>'+(g.solved[i]?'<i>'+icon('check')+'</i>':!canPlay(j,g,i)?'<small>À débloquer</small>':'<small>'+g.layers[i].filter(Boolean).length+' / '+t.keys.length+'</small>'),'trail')
 })+'</div>'
}
const dropName=v=>'<span>'+bubble(v)+hue(v)+'</span>'
function paintEvidence(t,p){
 const recipes='<div class="swatchRows">'+join([[1,4],[1,2],[2,4]],([x,y])=>'<div>'+dropName(x)+' + '+dropName(y)+' = '+dropName(blend(x,y))+'</div>')+'</div>'
 switch(t.mode){
  case 'fold':return pullCords(p)
  case 'tickets':return '<div class="tickets">'+join(ticketPairs,([x,y])=>'<div>'+dropName(x)+' → '+dropName(y)+'</div>')+'</div>'
  case 'mix':return recipes
  case 'rope':return recipes+'<div class="recap">'+join(sockets,(v,k)=>'<span>'+bubble(ropeTint(painting(),k))+'Cordon '+(k+1)+' · '+(p[k]&&p[k+1]?hue(ropeTint(painting(),k)):'—')+'</span>')+'</div>'
  case 'portrait':
   return '<div class="sketchLog"><span class="sketchHead"><small>Fond</small><small>Cheveux</small><small>Visage</small><small>Vêtement</small></span><small>Bien placées</small><small>Mal placées</small>'+join(portraitTries,([guess,a,b])=>'<span>'+join(Array.from(guess,Number),v=>'<i>'+bubble(v)+'<small>'+hue(v)+'</small></i>')+'</span><b>'+a+'</b><b>'+b+'</b>')+'</div>'
  case 'wheel':case 'turn':case 'negative':return colorCompass()
  case 'messenger':
   return '<div class="pigWheel">'+join([5,1,6,2,4,3],(v,i)=>(i===4?'<b>↻ +1</b>':'')+dropName(v))+'</div>'
  case 'clock':{
   const {path,stop}=tickRoute(p)
   return '<div class="proofBook"><strong>Trajet de la ronde</strong><div>'+path.map(k=>dialHours[k]).join(' → ')+(stop<0?' → …':' → '+dialHours[stop]+' · arrêt')+'</div></div>'
  }
  case 'signature':return '<div class="swatchRows"><strong>Signature → suspect et couleur</strong>'+join(signatureCards,([name,x,y,z])=>'<div>'+dropName(x)+' › '+dropName(y)+' → '+name+' '+dropName(z)+'</div>')+'</div>'
  default:return ''
 }
}
function filePanel(){
 const j=fileIndex,items=chapters[j],c=file(),g=painting(),n=g.step,t=items[n]
 const title='<div class="meta">Niveau 0'+(j+3)+' · '+c.rank+' · '+g.solved.filter(Boolean).length+' / '+items.length+' étapes</div><h1>'+c.title+'</h1>'
 const status=notice?'<p role="status" class="paintNote">'+notice+'</p>':''
 const homeBtn=ib('path:-1','back','Retour au tableau')
 if(n<0)return title+(g.won?'<h2>Enquête résolue</h2>'+finishScore(g)+'<p class="story">'+finales[j]+'</p>'+awardLink():'<p class="story">'+intros[j]+'</p><p>Touche un objet ou choisis une piste à peindre.</p>')+
 (g.revised?'<p class="paintNote">Nouvelles énigmes ! Les pistes inchangées et ton compteur sont conservés.</p>':'')+status+trailButtons()+
 btn('path:9',icon('brush')+' Colorier le décor','secondary')+'<div class="row progress"><b>'+paintedCount(g)+' / '+levelSize(j)+' zones</b><meter max="'+levelSize(j)+'" value="'+paintedCount(g)+'"></meter></div>'+
 (g.solved.some(Boolean)?lightSwitch():'')+(g.won?btn(j<2?'file:'+(j+1):'gallery',j<2?'Tableau suivant →':'Retour aux enquêtes','primary'):'')
 const head='<div class="heading">'+homeBtn+'<h2>'+(t?stageTitle(t.name):'Colorier le décor')+'</h2>'+(t&&!g.solved[n]?hintButton():'')+'</div>'
 const undo=(t?.mode==='fold'?btn('resetFolds','À blanc','secondary'):btn('wipeInk',icon('erase'),ink===-1?'sel':'',false,'Gomme'))+btn('rewind',icon('undo'),'',!undoPaint.length,'Annuler')
 const next=orderFor(j).find(i=>!g.solved[i]&&canPlay(j,g,i))
 if(g.solved[n])return head+'<strong class="okPaint">Piste résolue</strong>'+recap(n)+'<p>'+(n===2?finales[j]:t.action)+'</p>'+status+
 (g.won?'':btn('path:'+next,'Continuer · '+items[next].name,'primary'))+btn('path:-1',g.won?'Voir la toile':'Choisir une autre piste','secondary')
 const pots=t?t.inks:range(18).map(i=>i+1)
 const strip='<div class="potStrip '+(!t?'brushBox':'')+'">'+join(pots,x=>btn('color:'+x,bubble(x)+(t?hue(x):''),ink===x?'lit':'',false,hue(x)))+'</div>'
 let list=''
 if(textPaint){
  const ids=t?range(t.keys.length):freeIds(j),prefix=t?tracks[n]:'d'
  list=(t?.alt?'<p>'+t.alt+'</p>':'')+'<div class="altPaint">'+join(ids,k=>btn('touch:'+prefix+k,(t?t.keys[k]:'Détail '+(k+1))+' · '+(paintValue(g,prefix+k)?hue(paintValue(g,prefix+k)%32):'Vierge'),'choice'))+'</div>'
 }
 if(!t)return head+'<p>Peins le décor librement. Les objets des pistes gardent leurs couleurs d’enquête.</p>'+strip+'<div class="row controls">'+undo+btn('dots',stipple?'À motifs':'Uni','secondary')+'</div><strong>'+(ink>0?hue(ink):'Gomme')+' · '+Object.keys(g.colors).length+' / '+freeIds(j).length+' détails</strong>'+status+finishingTouches()+list+btn('backPaint',priorPath>=0?'Reprendre la piste':'Retour au tableau','secondary')
 const owner=t.mode==='owner',fold=t.mode==='fold'
 const clues=owner?'<div class="stains">'+join(c.cast,(name,i)=>{
  const index=g.layers[n].indexOf(pigments[i])
  return btn('color:'+pigments[i],bubble(pigments[i],name[0])+'<span><b>'+name+' · '+hue(pigments[i])+(i===c.cast.length-1?' · Victime':'')+'</b>'+t.rules[i]+'</span><b>'+(t.keys[index]||'–')+'</b>',ink===pigments[i]?'lit':'')
 })+'</div>':'<ul class="paintRules">'+join(t.rules,x=>'<li>'+x+'</li>')+'</ul>'
 const summary=t.needs.length?'<details class="proofBook" '+(notesOpen?'open':'')+'><summary>Mes indices en couleur</summary>'+join(t.needs,i=>'<b>'+items[i].name+'</b>'+recap(i))+'</details>':''
 const notebook=crossStages.includes(t.mode)?crossPanel(t,g)+summary:summary+clues+workshop(t,g)+paintEvidence(t,g.layers[n])
 return head+deskTools()+'<p>'+(n===2?endActions[j]:t.action)+'</p>'+notebook+(owner||fold?'':strip)+list+status+
 '<div class="row controls">'+undo+btn('checkFile',n===2?'Valider mon verdict':'Vérifier','primary',g.layers[n].includes(0))+'</div>'+
 (owner?'':recap(n))+btn('path:-1','Retour au tableau','secondary')
}
function renderFile(){
 const g=painting(),p=byId('panel'),n=g.step,old=app.dataset.scene,offset=p.scrollTop,focus=(document.activeElement               )?.dataset?.a
 app.classList.toggle('full',full)
 app.dataset.scene=n===-1?'room':'paint'+n
 byId('score').textContent=score(g)
 const tool=app.querySelector('.tools [data-a="studio"]') 
 tool.setAttribute('aria-pressed',String(n===studioStep))
 app.querySelector('.tools [data-a="list"]') .setAttribute('aria-pressed',String(textPaint))
 tool.setAttribute('aria-label',n===studioStep?'Quitter le coloriage libre':'Coloriage libre')
 for(const e of art().querySelectorAll            ('[data-ink]')){
  const k=e.dataset.ink ,v=paintValue(g,k),t=tracks.indexOf(k[0])
  e.setAttribute('fill',v>32?'url(#c'+(v-32)+')':v?pal(v).hex:'#fffdf8')
  e.classList.remove('neighbour');e.classList.toggle('working',t>=0&&t===n&&!g.solved[n])
  e.classList.toggle('lastInk',t===0&&n===0&&fileIndex!==1&&ink===v&&ink>0)
 }
 for(const e of art().querySelectorAll            ('[data-rope]')){
  const v=ropeTint(g,+e.dataset.rope )
  e.setAttribute('fill',v?pal(v).hex:'#fffdf8')
 }
 p.className=n<0?'hub':'work'
 byId('overlay').innerHTML=lateDrawing();p.innerHTML=filePanel();deskPost()
 p.scrollTop=app.dataset.scene===old&&!(notice&&phoneMedia.matches)?offset:0
 for(const el of p.querySelectorAll             ('[data-a^="color:"]'))el.setAttribute('aria-pressed',String(el.classList.contains('lit')||el.classList.contains('on')))
 if(focus)Array.from(p.querySelectorAll             ('[data-a]')).find(el=>el.dataset.a===focus)?.focus({preventScroll:true})
 camera(a.camera)
 if(notice)byId('live').textContent=notice
}
function fileAct(op       ,v       ){
 const j=fileIndex,items=chapters[j],g=painting(),n=g.step,i=+v,part=g.layers[n],t=items[n],answer=t?.target
 notesOpen=!!byId('panel').querySelector('details[open]')
 const go=(k       )=>{setPath(k);if(k!==n){byId('panel').scrollTop=0;app.scrollTop=0}}
 const close=()=>{modal='';dlg.close()}
 const hint=()=>{const k=n===2?evidenceTab:part.findIndex((x,b)=>x!==answer[b]);return k<0?'Tout est en place.':t.keys[k]+' · '+hue(answer[k])+(t.mode==='owner'?' ('+file().cast[pigments.indexOf(answer[k])]+')':'')}
 const record=()=>{undoPaint.push(structuredClone({colors:g.colors,layers:g.layers}));if(undoPaint.length>80)undoPaint.shift()}
 notice=''
 switch(op){
  case 'close':close();break
  case 'restart':fileDialog('Recommencer ce niveau ?','<p>Cette toile, son compteur et ses récompenses seront remis à zéro.</p>'+btn('wipe','Recommencer','primary')+btn('close','Annuler','secondary'));return
  case 'wipe':close();states[file().id]=startCanvas(j)       ;openFile(j);return
  case 'book':fileDialog(file().title,btn('journal','Mes preuves illustrées','secondary')+'<p>'+intros[j]+'</p>'+join(orderFor(j),k=>'<h3>'+items[k].name+'</h3><p>'+items[k].action+'</p>')+'<p>Pour déplacer une couleur de personnage, sélectionne-la et touche un autre objet. La gomme et les indices ne coûtent rien. Seule une vérification erronée compte.</p>'+btn('close','Compris','primary'));return
  case 'help':if(!t)return;fileDialog('Indice','<p>'+(n===2?endTips[j][evidenceTab][0]:t.hint)+'</p>'+btn('explainPaint','Expliquer la méthode','secondary')+btn('close','Retour','primary'));return
  case 'explainPaint':fileDialog('Le raisonnement','<p>'+(n===2?endTips[j][evidenceTab][1]:methodTip(j,n))+'</p>'+btn('revealPaint','Révéler une couleur','secondary')+btn('close','Reprendre','primary'));return
  case 'revealPaint':fileDialog('Une couleur','<p>'+hint()+'</p>'+btn('close','Retour','primary'));return
  case 'in':case 'out':camera({...a.camera,z:a.camera.z*(op==='in'?1.4:1/1.4)});return
  case 'fit':a.camera={x:500,y:650,z:1};break
  case 'full':full=!full;break
  case 'list':if(n<0){fileDialog('Choisis une piste',trailButtons()+btn('close','Retour','secondary'));return}textPaint=!textPaint;break
  case 'path':if(dlg.open)close();go(i);break
  case 'studio':case 'backPaint':go(n===studioStep?priorPath:studioStep);break
  case 'dots':stipple=!stipple;break
  case 'color':ink=i;if(pickZone){const key=pickZone;pickZone='';fileAct('touch',key);return}break
  case 'wipeInk':ink=-1;pickZone='';break
  case 'rewind':if(undoPaint.length){const prev=undoPaint.pop();g.colors=prev.colors;g.layers=prev.layers}break
  case 'evidenceTab':if(t&&i>=0&&i<t.keys.length){evidenceTab=i;pickZone='';byId('panel').scrollTop=0}break
  case 'resetFolds':if(t?.mode==='fold'&&!g.solved[n]){record();part.fill(0)}break
  case 'touch':{
   pickZone=''
   const lane=v[0]==='d'?studioStep:tracks.indexOf(v[0]),k=+v.slice(1)
   if(lane!==n){
    if(n===studioStep){notice='Objet d’enquête · '+items[lane].name+'. Reprends la piste pour le peindre.';break}
    if(lane===studioStep&&n>=0){notice='Cette zone fait partie du décor. Utilise le pinceau libre pour la peindre.';break}
    go(lane);break
   }
   if(g.solved[n]){notice='Ces couleurs sont validées.';break}
   if(t&&crossStages.includes(t.mode))evidenceTab=k
   if(!ink&&t?.mode!=='fold'){if(t?.mode!=='mix')pickZone=v;notice=t?.mode==='owner'?'Choisis d’abord une personne.':'Choisis d’abord une couleur.';break}
   record();lastTouch=v
   if(n===studioStep){if(ink<0)delete g.colors[v];else g.colors[v]=ink+(stipple?32:0)}
   else{
    g.layers[n]=playInk(part,k,ink,t.mode)
    if(n===2&&ink>0){
     if(g.layers[n].includes(0))evidenceTab=g.layers[n].indexOf(0)
     byId('panel').scrollTop=0
    }
    if(t.mode==='mix'&&g.layers[n][k]===part[k]&&ink>0)notice='Deux filtres au maximum. Retouche avec un pigment déjà posé pour le retirer.'
   }
   break
  }
  case 'checkFile':{
   const result=grade(j,g,n)
   if(result==='incomplete')return
   if(result==='wrong'){
    notice=contradiction(j,n,part,hue)+' Ton coloriage reste en place. +1 erreur.'
    break
   }
   undoPaint=[];ink=0;delete g.revised;byId('panel').scrollTop=0
   if(n===2)go(-1)
   break
  }
 }
 renderFile();save()
}

// night

                                     
const hue=(n       )=>n?pal(n).name:'Éteinte'
const bubble=(n       ,label='')=>'<i aria-hidden="true" class="hue c'+n+'" style="--dye:'+(n?pal(n).hex:'#fffcf6')+'" title="'+hue(n)+'">'+label+'</i>'
const labRow=(values         )=>'<div class="labRow">'+join(values,(n,j)=>'<span>'+bubble(n,letters5[j])+hue(n)+'</span>')+'</div>'
const selectedInk=()=>sel.startsWith('ink')?+sel[3]:-1
function paintLight(s     ,i       ){
 const n=selectedInk(),letter=letters5[i],first=sel[4],brush='ink'+n
 if(!first||letter===first){
  if(!screens.some(([c,p])=>c===n&&p.includes(letter))){say('Aucune paire '+hue(n)+' ne passe par '+letter+'.');return}
  sel=first?brush:brush+letter
  announce(first?'Sélection annulée':letter+' · Choisis la seconde lanterne.')
  return
 }
 const j=screenFor(n,first,letter)
 if(j<0){say('Paire indisponible. Retouche '+first+' pour changer de départ.');return}
 dab(s,j)
 sel=brush
}
function dab(s     ,i       ){
 const id=s.id,n=selectedInk()
 if(i>=0&&n<0){say('Choisis d’abord une couleur dans la palette.');return}
 const before=atLab(s,a)
 let after=i<0?instruments[id].start:strokeLab(id,before,i,n)
 if(before===after)return
 if(id==='clock'&&i>=0&&n>0){
  const used=before.indexOf(String(n))
  if(used!==-1){
   if(before[i]==='0'){say('Le pot +'+hours[n]+' h est déjà sur '+letters5[used]+'. Choisis un autre pot.');return}
   // Une correction échange les durées, sans superposer deux tours de cadran.
   after=strokeLab(id,after,used,+before[i])
  }
 }
 snapshot()
 fillLab(s,a,after)
 if(i<0){sel='';announce('Instrument effacé.');return}
 announce(id==='lights'?beam(id,after).map(hue).join(' · '):zone(s.zones[i]).label+' · '+(n?hue(n):'Vierge'))
}
function clockFace(v       ){
 const times=stops(v)
 let shapes=''
 for(let i=1;i<=12;i++){
  const t=i*Math.PI/6,x=210+171*Math.sin(t),y=603-171*Math.cos(t)
  const hit=times.includes(i),goal=i===4||i===7,banned=i===5
  const color=banned?'#f6b6b2':goal?'#ffde81':'#fffdf8'
  shapes+='<circle cx="'+x+'" cy="'+y+'" r="14" fill="'+color+'" stroke="'+(hit?'#106c59':'#64462f')+'" stroke-width="'+(hit?4:1.6)+'"/>'+textMark(x,y,i,16).replace('stroke="#fffdf8"','stroke="none"')
 }
 const h=times.at(-1)||0
 return shapes+drawHand(h)
}
function labClues(s     ){
 const id=s.id,v=atLab(s,a)
 if(id==='clock')return clockSteps(v)
 if(id==='orbits')return eclipseCards()
 if(id==='vials')return glassNotes(s,v)
 return wireBoard(s)
}
function panelLab(s     ,textMode=false){
 const id=s.id,v=atLab(s,a),now=beam(id,v),ink=selectedInk()
 const palette='<div class="labBtns paints">'+join(instruments[id].inks,(n       )=>btn('pigment:'+n,bubble(n)+hue(n)+(id==='clock'?'<b>+'+hours[n]+' h</b>':''),ink===n?'lit':'',false,'Peindre en '+hue(n)+(id==='clock'?' · '+hours[n]+' h':'')))+'</div>'
 const advice=guideInstrument(id,v)
 const choices=textMode?'<div class="gridClues">'+join(s.zones,(k,i)=>btn('dab:'+k,zone(k).label+' · '+(now[i]?hue(now[i]):'Vierge'),'choice'))+'</div>':''
 return '<div class="lab"><strong>'+(ink<0?'Choisis ton pinceau':ink?'Pinceau · '+hue(ink):'Gomme')+' · '+now.filter(Boolean).length+' / '+now.length+'</strong>'+palette+(advice?'<small role="status" class="entryTip">'+advice+'</small>':'')+labClues(s)+choices+'</div><div class="row controls">'+(id==='lights'?'':btn('pigment:0',icon('erase'),ink===0?'sel':'',false,'Gomme'))+btn('labReset',icon('restart'),'keep',false,'Effacer cet instrument sans effacer les erreurs')+btn('undo',icon('undo'),'keep',!historyStack.length,'Annuler')+validation(s)+'</div>'
}
function mirrors(textMode=false){return lensGuide(textMode)}

// galerie

// Accueil de l’édition statique. Les aperçus reprennent les couleurs du profil actif.
const pageSlugs=['salon','observatoire','theatre','musee','hotel']
const venueNames=['Salon','Observatoire','Théâtre','Musée','Hôtel']
const pageTitle='Le Tableau maudit · Les enquêtes de Céleste'
const resumeKey=()=>base+':dernier:'+profile
const visited=new Map               ()
function remember(i       ){
 visited.set(profile,i)
 try{if(localOK)localStorage.setItem(resumeKey(),String(i))}catch{}
}
function viewAt(i       ){
 const address=i===-2?'#tableaux':i<0?'':('#'+pageSlugs[i])
 if(location.hash!==address)try{history.pushState(null,'',address||location.href.split('#')[0])}catch{}
 document.title=i<0?pageTitle:venueNames[i]+' · Le Tableau maudit'
 if(i>=0)remember(i)
}
function navigateSite(){
 if(exhibitDialog.open)exhibitDialog.close()
 resetDesk()
 const i=pageSlugs.indexOf(location.hash.slice(1))
 if(!home)save()
 if(i<0||profileIssue)menu()
 else if(i<2)load(catalogue[i])
 else openFile(i-2)
}
function exhibition(previews=true){
 const one=catalogue.map(v=>{
  const g=states[v.id]||fresh(v)
  const source=previews&&v.lock?v.svg.replace(/d="M210 603" id="H([1-4])"/g,(_,id)=>'d="'+dialPath(stops(g.lab.clock||'0000'),+id-1)+'" id="H'+id+'"'):v.svg
  const cover=!previews?'':source.replace(/ id="[^"]+"/g,'').replace(/url\(#wall\)/g,'none').replace('<svg ','<svg aria-hidden="true" ').replace(/<defs>[^]*?<\/defs>/,'')
   .replace(/data-(?:zone|detail)="([^"]+)"/g,(attr,k)=>{
    const n=(!v.lock||g.proofs.includes('verdict')?(g.inks[k]||0)%32:0)||detailColor(g,k)||g.colors[k]
    return n?attr+' style="fill:'+v.palette[n-1].hex+'"':attr
   })
   .replace('<g data-object="trace" class="windowGrid"></g>',muralSVG(v,g))
  return {id:v.id,action:'level:'+v.id,cover,title:v.title,rank:v.difficulty,count:stagesDone(v,g),total:stagesFor(v).length,won:g.proofs.includes('verdict'),errors:g.errors,painted:canvasCount(g),size:canvasSize(v)}
 })
 return one.concat(cases.map((c,i)=>{
  const g=states[c.id]?readCanvas(states[c.id],i):startCanvas(i)
  return {id:c.id,action:'file:'+i,cover:previews?smallArt(i,g):'',title:c.title,rank:c.rank,count:g.solved.filter(Boolean).length,total:chapters[i].length,won:g.won,errors:g.errors,painted:paintedCount(g),size:levelSize(i)}
 }))
}
function galleryCard(v    ,i       ){
 const begun=!!states[v.id]
 const label=v.won?'Revoir':begun?'Reprendre':'Jouer'
 const frame=['0 65 1000 760','0 55 1000 760','0 65 1000 760','0 240 1000 760','0 0 1000 760'][i]
 const art=v.cover.replace('viewBox="0 0 1000 1300"','preserveAspectRatio="xMidYMid slice" viewBox="'+frame+'"')
 return btn(v.action,`<span class="sketch" aria-hidden="true">${art}</span>
 <span class="cardBody"><span class="pos"><b>0${i+1}</b> ${venueNames[i]}</span>
 <strong>${v.title}</strong>
 <span class="rank"><span aria-hidden="true">${join(range(5),j=>'<i class="'+(j<=i?'lit':'')+'"></i>')}</span>${v.rank}</span>
 <span class="ticks" aria-hidden="true">${join(range(v.total),j=>'<i class="'+(j<v.count?'lit':'')+'"></i>')}</span>
 <span class="sum">${v.count} / ${v.total} étapes <b>${label} →</b></span></span>`,'plate',!!profileIssue,
 'Niveau 0'+(i+1)+' · '+venueNames[i]+' · '+v.title+' · '+v.rank+' · '+v.count+' / '+v.total+' étapes · '+v.painted+' / '+v.size+' zones · '+score(v)+' · '+label)
}
function menu(showBoards=location.hash==='#tableaux'){
 resetDesk()
 home=true;full=false;modal='';fileIndex=-1;clearTrial();viewAt(showBoards?-2:-1)
 if(dlg.open)dlg.close()
 dlg.innerHTML=''
 app.className='index';app.dataset.scene='menu'
 const all=exhibition(showBoards).map(v=>({...v,begun:!!states[v.id]}))
 let i=visited.get(profile)??-1
 try{if(i<0&&localOK)i=Number(localStorage.getItem(resumeKey())??-1)}catch{}
 const note=profileIssue||feedback||(localOK?'':'Stockage bloqué. Garde ton code de reprise avant de quitter le jeu.')
 feedback=''
 if(!showBoards){
  app.innerHTML=startScreen(all,i,profile,note,!!profileIssue)
  return
 }
 const done=all.reduce((a,b)=>a+b.count,0),total=all.reduce((a,b)=>a+b.total,0)
 app.innerHTML=`<div class="levelHall"><div class="folio">
 ${titleTools(profile)}
 <main><div class="galleryHead">${btn('title','← Accueil','goHome')}<h2>Les cinq tableaux</h2><span>${icon('brush')} ${done} / ${total} étapes</span></div>
 ${note?'<p class="saveWarning" role="status">'+note+'</p>':''}
 <div class="shelf">${join(all,galleryCard)}</div>${treasureBar()}</main>
 <footer><span id="saveStatus">${localOK&&!profileIssue?icon('check')+'Progression enregistrée sur ce navigateur.':'Utilise « Ma sauvegarde » pour transférer ta partie.'}</span>
 <span>${score({errors:all.reduce((a,v)=>a+v.errors,0)})} au total</span></footer>
 </div></div>`
}
function playGuide(){
 modal='guide'
 dlg.innerHTML='<div class="dlghead"><h2>Comment jouer</h2>'+ib('close','close','Fermer')+'</div><div class="guide"><h3>Choisis un tableau</h3><p>Commence par le salon pour apprendre à jouer. Chaque tableau est indépendant. À plusieurs sur cet appareil, choisissez chacun un profil.</p><h3>Observe et colorie</h3><p>Choisis une piste dans le décor ou la liste. Lis les indices, sélectionne une couleur et touche la zone à peindre. Utilise + et − pour zoomer. Fais glisser le dessin pour le déplacer.</p><h3>Résous l’enquête</h3><p>Tu peux modifier tes couleurs avant de vérifier. Chaque réponse incorrecte validée ajoute une erreur. Les indices sont gratuits. Les lumières apparaissent en résolvant les énigmes. Coupe-les depuis la vue du tableau pour voir seulement ta peinture. La pipette reprend une couleur peinte. Dans le carnet, touche une couleur compatible pour la prélever. Le mode Essai crée un calque provisoire. Garde-le avant de changer de piste. Les pistes résolues te donnent les éléments pour conclure.</p><h3>Restaure les cinq tableaux</h3><p>Chaque victoire débloque un sceau et une carte à enregistrer. Fais glisser le doigt sur le tableau pour comparer le dessin et la peinture. Une étoile distingue un sans-faute. Pour les lauriers, complète aussi le décor libre. Les récompenses suivent la partie de ton profil. Recommencer un tableau réinitialise son sceau.</p><h3>Change d’appareil</h3><p>Dans « Ma sauvegarde », copie ton code de reprise et charge-le dans un profil vide sur l’autre appareil.</p></div>'+btn('close','J’ai compris','primary')
 dlg.showModal()
}

// patine
// Les lavis d'ambiance restent séparés de la couleur logique, des motifs et du coloriage libre.
let illuminate=true,previousProgress=-1
const finishNames=['Salon aux lanternes','Nuit d’indigo','Velours et or','Galerie de jade','Brumes violettes']
const patinas={
 brass:['#92542c','#ffe5a0','#d29948','#ffda7e','#90512a'],
 cherry:['#571f36','#b94450','#832741','#451b35'],
 spruce:['#193740','#386967','#1b424c'],leaf:['#357267','#90b993','#36786c'],
 dusk:['#172743','#284363','#45758b','#b0c9bd'],
 velvet:['#3c253d','#8a3853','#d46459','#983148','#62273f'],
 wood:['#844837','#d1935d','#ad6140','#723b30'],ink:['#31324c','#66617b','#373047'],
 amber:['#c98451','#ffce7e','#e7ac54'],pearl:['#d6b98a','#fff3d4','#dfc396'],
 mint:['#a4c7af','#d8e2c3','#8db2a4'],stone:['#ad9581','#f4e3bf','#c7aa8e'],
 jade:['#2e5e5c','#689881','#3d7974'],blush:['#ecbfa0','#ffedcd','#df8c7c'],
 fog:['#817d9c','#cdb9c1','#e6bca3'],plum:['#412947','#725071','#413149']
}
const varnish=(key       )=>'url(#paint-'+key+')'
function groundDefs(){
 const linear=(key       ,stops         ,vertical=false)=>'<linearGradient id="paint-'+key+'" x2="'+(vertical?0:1)+'" y2="'+(vertical?1:.22)+'">'+join(stops,(x,i)=>'<stop offset="'+i/(stops.length-1)+'" stop-color="'+x+'"/>')+'</linearGradient>'
 return join(Object.entries(patinas),([name,tones])=>linear(name,tones,['dusk','fog','wood','mint'].includes(name)))+
 join(l.palette,(p,i)=>linear(String(i+1),['color-mix(in srgb,'+p.hex+' 80%,#fff5cd)',p.hex,p.hex,'color-mix(in srgb,'+p.hex+' 81%,#441a27)']))+
 '<radialGradient id="litGold"><stop stop-color="#fffad3" stop-opacity=".85"/><stop offset=".48" stop-color="#ffce73" stop-opacity=".32"/><stop offset="1" stop-color="#ffbc40" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="glassSheen" x2="0.88" y2="1"><stop stop-color="#fff" stop-opacity=".4"/><stop offset=".45" stop-color="#fff9ce" stop-opacity="0"/><stop offset=".85" stop-color="#481936" stop-opacity=".07"/><stop offset="1" stop-color="#301b35" stop-opacity=".18"/></linearGradient>'
}
function styleScene(){
 const j=fileIndex+2,g=fileIndex>=0?painting():a
 const progress=fileIndex>=0?g.solved.filter(Boolean).length:stagesDone(l,a)
 const free=fileIndex>=0?g.step===studioStep:isDecor()
 const on=illuminate&&progress>0&&(!free||full),won=fileIndex>=0?g.won:has('verdict')
 const svg=art()
 const rank=fileIndex>=0?j:l.lock?1:0
 app.dataset.canvas=String(rank)
 app.style.setProperty('--accent',['#94412c','#295a77','#973445','#246452','#66406c'][rank])
 const env=svg.querySelector             ('#ambience') 
 let lights=''
 const shine=(x       ,y       ,r       ,alpha=1)=>'<circle opacity="'+alpha+'" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#litGold)" stroke="none"/>'
 const sparks=(x       ,y       ,w       ,h       ,n       )=>join(range(n),i=>{
  const px=x+(i*137+34)%w,py=y+(i*i*31+29)%h,z=2+(i*13)%6
  return '<path class="spark" style="animation-delay:-'+(i%11)*.4+'s" transform="translate('+px+' '+py+')" d="M0 -'+2*z+' Q0 0 '+z+' 0 Q0 0 0 '+2*z+' Q0 0 -'+z+' 0 Q0 0 0 -'+2*z+'Z" fill="#ffefb0" stroke="none"/>'
 })
 if(fileIndex<0){
  const roomTones=['jade','jade','jade','jade','ink','stone','brass','pearl','blush','pearl','pearl','blush','velvet','velvet','brass','brass','blush','leaf','leaf','leaf','leaf']
  const ciel={Z1:'dusk',Z2:'brass',Z3:'fog',Z4:'spruce',Z5:'wood',Z6:'brass',Z7:'velvet',Z8:'mint',Z9:'ink',S0:'wood',S1:'wood',S2:'wood',S3:'ink',S4:'jade',S5:'brass',S6:'brass',S7:'brass',K1:'ink',K2:'ink',K3:'pearl',K4:'ink',K5:'velvet'}
  for(const node of svg.querySelectorAll            ('[data-zone],[data-detail]')){
   const k=node.dataset.zone||node.dataset.detail ,n=+k.slice(1)
   node.style.fill=''
   if(g.colors[k]||g.inks[k]||detailColor(g,k)||trial[k]||!on)continue
   if(k[0]==='T'){
    if(l.lock&&n>=55&&n<=58)continue
    if(l.lock&&n<22)node.style.fill=varnish(n===1?'spruce':'brass')
    else if(!l.lock&&n<9)node.style.fill=varnish(['','mint','wood','brass','wood','velvet','blush','dusk','brass'][n])
    else if(progress>1||won)node.style.fill=node.dataset.tint||''
   }else if(zone(k).type==='decor'){
    const name=l.lock?ciel[k]:roomTones[n-1]
    if(name&&(won||progress>=3||l.lock&&k[0]==='Z'||!l.lock&&n>=13))node.style.fill=varnish(name)
   }
  }
  if(on&&!l.lock){
   if(has('lamp'))lights+=shine(163,472,280)+sparks(20,315,285,208,15)
   if(has('trace'))lights+=join(g.prints,(k,i)=>'<path d="M'+(108+28*(k%4))+' '+(142+28*Math.floor(k/4))+'l'+(200+42*i)+' 388h70Z" fill="'+dryInk(l.mural.inks[i])+'" opacity=".14" stroke="none"/>')
   if(has('patch'))lights+=sparks(331,716,342,334,14)
  }else if(on){
   lights+=sparks(50,41,910,512,32)
   if(has('lights'))lights+=join(range(5),i=>{const z=zone('N'+(i+1));return shine(z.x,z.y,114,.39)})
   if(has('trace'))lights+='<path d="M95 339L213 248L351 183L502 157L643 190L782 245L891 162" fill="none" stroke="#ffe8b1" stroke-width="3" stroke-dasharray="6 12"/>'+sparks(85,89,831,265,14)
   if(won)lights+=shine(672,371,145)
  }
 }else{
  for(const e of svg.querySelectorAll            ('[data-ink]')){
   const k=e.dataset.ink ,v=paintValue(g,k),n=+k.slice(1)
   e.style.fill=''
   if(k[0]!=='d'){
    if(v)e.style.fill=varnish(String(v))
    continue
   }
   if(!on||v)continue
   let tone=''
   if(j===2){
    if(n===0)tone='dusk'
    else if(n===1)tone='ink'
    else if(n<12)tone='brass'
    else if(n<40)tone=e.tagName==='path'?'velvet':e.getAttribute('width')==='20'?'amber':n%3?'jade':'spruce'
    else if(n===40||n===89)tone='wood'
    else if([41,46,51,60].includes(n))tone='cherry'
    else if(n===71)tone='spruce'
    else if(n<73)tone='brass'
    else if(n===81)tone='pearl'
    else if(n===85)tone='leaf'
    else if(n>=86&&n<=88)tone='velvet'
    else if(n<101)tone=n%3?'brass':'ink'
    else tone=n%2?'velvet':'brass'
   }else if(j===3){
    tone=n===0||n===2?'spruce':n===57?'mint':[9,27,45].includes(n)?'jade':n>=58&&n<76?(n-58)%3?'brass':'stone':n>=79?'brass':[13,14,15,31,32,33,1,3].includes(n)?'stone':n===46?'ink':'brass'
   }else{
    tone=n===0?'plum':n>=7&&n<=13?'spruce':n===16?'velvet':n===19?'ink':n===21?'pearl':n===24?'fog':n>=39&&n<=47?'leaf':[35,36,38,63].includes(n)?'wood':n===53||n===58||n>=64?'ink':'brass'
   }
   if(tone&&(n<7||progress>=2||won))e.style.fill=varnish(tone)
  }
  if(on&&j===2){
   lights+=shine(299,555,127)+sparks(179,370,604,278,25)
   for(let k=0;k<5;k++)if(curtainLit(g,k))lights+=shine(136+182*k,1025,110,.42)
  }
  if(on&&j===3){
   if(g.solved[1])lights+=join([2,4,0,5,1,3],(k,i)=>'<path d="M'+(204+i*114)+' 306 l-170 886 h128 l84 -886Z" opacity=".115" fill="'+dryInk(g.layers[1][k])+'" stroke="none"/>')
   if(g.solved[3])lights+=sparks(40,1008,939,205,20)
  }
  if(on&&j===4){
   if(!g.solved[5])lights+='<g class="fogBank" stroke="none" fill="#ede5ee" opacity=".42"><path d="M65 177Q120 97 310 160T466 138V233H65Z"/><path d="M82 251Q245 171 460 252V303H82Z"/></g>'
   else lights+=shine(310,116,133)
   if(g.solved[6])lights+=shine(185,350,112,.5)+shine(816,350,112,.5)+sparks(155,294,701,111,20)
  }
 }
 if(on)lights+='<rect width="1000" height="1300" fill="url(#glassSheen)" opacity=".42" stroke="none"/>'
 const key=[rank,on,progress,won].join('-')
 if(env.dataset.state!==key){env.innerHTML=lights;env.dataset.state=key}
 if(previousProgress>=0&&progress>previousProgress&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  byId('canvas').animate([{filter:'brightness(1)'},{filter:'brightness(1.13)'},{filter:'brightness(1)'}],{duration:570})
 }
 previousProgress=progress
}
const curtainLit=(g    ,k       )=>g.solved[1]&&g.layers[1][k]
function lightSwitch(){
 return btn('ambience',illuminate?'Lumière du décor · active':'Rallumer le décor','atmosphere',false,'Éclairage décoratif · tes couleurs sont conservées')
}

// evidence


// Projections dérivées des gestes, sans comparer une hypothèse à la réponse.
const signRune=['☽','✿','★']
function lampRays(){
 const rays=litSigns(l.orderMarks,a.colors)
 return '<div class="sources">'+join([1,2,3,4],n=>'<span>'+bubble(n)+n+' · '+(rays.filter(r=>r.n===n).map(r=>r.mark).join(' + ')||'—')+'</span>')+'</div>'
}
function liveClues(s     ){
 if(s.id==='lamp')return lampRays()
 if(s.id==='pins')return '<div class="sources">'+join(l.names,(name,i)=>{
  const v=a.colors['D'+(i+1)]
  return '<span>'+bubble(v)+name+' · '+(v?hue(v):'—')+'</span>'
 })+'</div>'
 if(s.id==='patch'&&!sim)return btn('strokeMode',toolMode==='line'?'Trait actif · revenir au déplacement':'Peindre en glissant',toolMode==='line'?'primary':'secondary')
 if(s.id==='vials')return btn('tracing',tracingGlass?'Masquer les points':'Afficher les cinq points','traceToggle')
 return ''
}
function evidenceAction(op       ,v       ){
 const n=+v
 const toggle=(s       )=>{if(memoMarks.has(s))memoMarks.delete(s);else memoMarks.add(s)}
 switch(op){
 case 'dossier':casePage=n;pickZone=toolMode='';byId('panel').scrollTop=0;break
 case 'countPot':
  toolMode='count'+n
  if(pickZone.startsWith('notch')){a.digits[+pickZone.slice(5)]=n;pickZone=''}
  break
 case 'notch':if(!has('code')){
  if(toolMode.startsWith('count'))a.digits[n]=+toolMode.slice(5)
  else pickZone='notch'+n
 }break
 case 'wax':casePage=1;a.proof=braceletInks.indexOf(n)+1;break
 case 'strokeMode':toolMode=toolMode==='line'?'':'line';break
 case 'tracing':tracingGlass=!tracingGlass;break
 case 'slide':shadowSlide=(shadowSlide+1)%5;break
 case 'rotateFrame':wheelTurn=(wheelTurn+1)%4;break
 case 'noteOff':toggle(v);break
 case 'compare':
  if(memoMarks.has(v))memoMarks.delete(v)
  else{const used=[...memoMarks].filter(x=>x.length===1);if(used.length>=2)memoMarks.delete(used[0]);memoMarks.add(v)}
  break
 case 'proofInk':
  if(proofPair.length===2)proofPair=[]
  proofPair.push(n);break
 case 'clearPair':proofPair=[];for(const k of range(6))memoMarks.delete('vit'+k);break
 case 'pane':{
  const used=range(6).filter(k=>memoMarks.has('vit'+k))
  if(!memoMarks.has('vit'+v)&&used.length===2)for(const k of used)memoMarks.delete('vit'+k)
  toggle('vit'+v);proofPair=[];break
 }
 case 'anchorVase':scratchKey=scratchKey===v?'':v;if(scratchKey&&painting().layers[0][n])paintPointer=disc.indexOf(painting().layers[0][n]);break
 default:return false
 }
 if(['countPot','notch'].includes(op)&&!a.digits.includes(0)&&casePage!==1){casePage=1;byId('panel').scrollTop=0}
 if(dlg.open&&modal!=='list')dismiss()
 save();refreshDesk();return true
}
const dotInk=(x       ,y       ,n       ,r=12,label='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+dryInk(n)+'" stroke="#67432c" stroke-width="2"/>'+(label?textMark(x,y,label,r*1.14):'')
const inkPath=(d       ,n       ,w=5)=>'<path d="'+d+'" stroke="'+dryInk(n)+'" stroke-width="'+w+'" fill="none"/>'
const paintCommand=(cmd       ,svg       )=>'<g class="guide" data-paintcmd="'+cmd+'">'+svg+'</g>'
function earlyDrawing(s      ){
 const id=full||done(a.active)?'':s?.id
 let out=''
 if(!l.lock){
  if(!full&&(id==='lamp'||has('lamp')&&a.active==='lamp')){
   const rays=litSigns(l.orderMarks,a.colors)
   out+=join(rays.filter(r=>r.n),r=>inkPath('M165 434L'+(33+r.n*61)+' 363',r.n,9))
   out+=join([1,2,3,4],n=>dotInk(33+61*n,363,n,22,rays.filter(x=>x.n===n).map(x=>signRune['ABC'.indexOf(x.key)]).join('')||'·'))
  }
  if(id==='books'||has('books')&&!isDecor()){
   for(let i=1;i<=9;i++){
    const z=zone('L'+i)
    if(a.colors[z.id]===3)out+='<rect x="'+(z.x-20)+'" y="426" width="40" height="52" stroke="none" fill="'+dryInk(3)+'"/>'
   }
  }
  if(id==='verdict'&&!salonMissing(a).length){
   out+='<rect x="719" y="674" width="264" height="94" rx="20" fill="#573e32" stroke="#ba8548" stroke-width="6"/>'
  out+=join(range(3),i=>paintCommand('notch:'+i,dotInk(766+85*i,720,a.digits[i],35,String(a.digits[i]||'?'))))
   out+=join(l.names,(name,i)=>{
    const x=766+85*i,y=829
    const portrait=art().querySelectorAll('[data-object="portraits"]>g')[i]?.cloneNode(true)              
    if(!portrait)return ''
    portrait.removeAttribute('transform')
    for(const node of portrait.querySelectorAll('[id]'))node.removeAttribute('id')
    for(const node of portrait.querySelectorAll('[data-zone],[data-detail],text'))node.remove()
    return paintCommand('who:'+(i+1),'<rect x="'+(x-41)+'" y="790" width="82" height="96" opacity="0"/><g transform="translate('+x+' '+y+') scale(.38)">'+portrait.outerHTML+'</g>'+textMark(x,872,name,19)+(a.who===i+1?dotInk(x+20,y+10,braceletInks[a.proof-1],17,'✓'):''))
   })
  }
 }else if(id==='clock'){
  let start=0
  for(const [i,t] of stops(atLab(s ,a)).entries()){
   const at=(h       )=>[210+141*Math.sin(h*Math.PI/6),603-141*Math.cos(h*Math.PI/6)].join(' ')
   const mid=(start+t)*Math.PI/12
   out+=inkPath('M'+at(start)+'A141 141 0 0 1 '+at(t),+atLab(s ,a)[i],6)
   out+=textMark(210+97*Math.sin(mid),603-97*Math.cos(mid),letters5[i],24)
   start=t
  }
 }else if(id==='orbits'){
  for(const [idx,j] of [line,duo].entries())if(j>=0){
   const [ids,tones]=eclipses[j]
   for(const c of ids){
    const z=zone('O'+(letters5.indexOf(c)+1))
    out+=join([...tones],(v,i)=>dotInk(z.x+(i-1)*32,z.y+74+idx*32,+v,14))
   }
  }
 }else if(id==='lights'){
  out+=wireDiagram(s )
  const v=atLab(s ,a),filter=selectedInk()
  for(const [j,[n,pair]] of screens.entries()){
   const [x,y]=[...pair].map(c=>zone('N'+(1+letters5.indexOf(c))))
   if(sel[4]&&pair.includes(sel[4])&&n===filter)out+=inkPath('M'+x.x+' '+x.y+'Q'+(x.x+y.x)/2+' 270 '+y.x+' '+y.y,n,7)
   if(v[j]==='1')for(const z of [x,y])out+=dotInk(z.x+([1,4,2].indexOf(n)-1)*25,z.y+60,n,11)
  }
 }else if(id==='vials'){
  for(const [i,k] of s .zones.entries()){
   const z=zone(k),focus=s .zones.indexOf(pickZone||lastTouch)
   if(focus>=0&&(focus%4===i%4||Math.floor(i/4)===Math.floor(focus/4)))out+='<rect x="'+(z.x-39)+'" y="'+(z.y-21)+'" width="78" height="42" rx="8" fill="none" stroke="#217163" stroke-width="3"/>'
   if(tracingGlass&&+traces[i])out+='<circle class="knownInk" cx="'+(z.x+22)+'" cy="'+z.y+'" r="17" stroke="#fff9ee" stroke-width="4" fill="none"/>'+dotInk(z.x+22,z.y,+traces[i],14)
  }
 }else if(s?.kind==='lock'&&available(s,a)){
  out+=lensDialArt()
  out+=join(a.digits,(v,i)=>v?inkPath('M'+(423+i*88)+' 852L790 569L'+(628+100*i)+' '+(380+i%2*72),v,7):'')
 }
 return out
}
function workshop(t    ,g    ){
 const v=g.layers[g.step],c=g.layers
 const chip=(x       )=>bubble(x)+hue(x)
 const pen=(key       ,label       )=>btn('noteOff:'+key,label,memoMarks.has(key)?'struck':'')
 switch(t.mode){
 case 'stars':return mirrorRail(c)
 case 'tickets':return '<div class="sources">'+join(range(4),i=>'<span>'+bubble(v[i])+' → '+bubble(v[i+1])+'</span>')+'</div>'
 case 'wheel':return '<details class="proofBook"><summary>Choisir un vase pour voir où mène sa flèche</summary><div class="chips">'+join(t.keys,(key,i)=>btn('anchorVase:'+i,bubble(v[i])+key,scratchKey===String(i)?'on':''))+'</div></details>'
 case 'turn':return btn('rotateFrame','Tourner le calque ↻ · '+wheelTurn*90+'°','secondary')+'<div class="sources">'+join(t.keys,(key,i)=>'<span>'+key+' · '+chip(c[3][(i+4-wheelTurn)%4])+'</span>')+'</div>'
 case 'portrait':return '<div class="chips">'+join(range(4),i=>btn('compare:'+i,'Calque '+(i+1),memoMarks.has(String(i))?'on':''))+'</div><small>Compare deux essais sur le portrait. Les motifs superposés sont des repères.</small><details class="proofBook"><summary>Barrer des couleurs par zone</summary>'+join(t.keys,(key,k)=>'<b>'+key+'</b><div class="chips">'+join(disc,n=>pen('x'+k+n,chip(n)))+'</div>')+'</details>'
 case 'calls':return v.some(Boolean)?'<small>Les fils traduisent les phrases des voix peintes. Fil plein : même camp. Fil creux : camps opposés. Le fil a la couleur de la voix qui parle.</small>':''
 default:return ''
 }
}
function lateDrawing(){
 const g=painting(),j=fileIndex,i=g.step,c=g.layers,p=c[i]
 const active=(k       )=>!full&&k===i
 let out=''
 if(j===0){
  if(active(5))out+='<path d="M383 456 Q395 483 421 493T489 576 Q523 576 557 418 Q590 406 625 463 Q663 469 693 414L728 393" fill="none" stroke="#f8d883" stroke-width="4" stroke-dasharray="3 9" opacity=".8"/>'
  const mx=[219,357,500,643,781],my=[339,279,241,279,339]
  mx.forEach((x,k)=>{
   const n=c[1][k],sx=136+182*k
   if(n)out+='<path d="M'+(sx-23)+' 993 L'+(x-67)+' '+(my[k]-48)+' q67 -68 134 0 L'+(sx+23)+' 993Z" fill="'+dryInk(n)+'" stroke="none" opacity=".14"/>'
   if(c[0][k]&&(active(0)||active(5)))out+=dotInk(679-58*k,626,c[0][k],21,active(0)?letters5[k]:'')
   if(active(5))out+=dotInk(447+58*k,668,c[0][(4-k+shadowSlide)%5],16,String(k+1))
   if(active(3)&&k<4){
    const l=200*(k+1)
    out+=dotInk(l-19,1205,c[3][k],17)+dotInk(l+19,1205,c[3][k+1],17)
   }
  })
  if(active(4)&&!g.solved[4])out+=curtainArt(p)
  if(active(5)&&!g.solved[5])out+='<rect data-rail="true" x="420" y="597" width="290" height="102" fill="transparent" opacity="0" pointer-events="all" cursor="grab"/>'+paintCommand('slideBack',dotInk(394,668,4,36,'←'))+paintCommand('slide',dotInk(737,668,4,36,'→'))
 }else if(j===1){
  if(active(2)&&!g.solved[2])out+=join([[399,546],[468,603],[536,662],[564,545]],([x,y],k)=>
   '<g class="landmark">'+dotInk(x,y,k===evidenceTab?4:0,17,String(k+1))+'</g>')
  const xx=[100,260,420,580,740,900],yy=[863,954,894,980,913,845]
  if(active(0)&&scratchKey==='2')out+=dotInk(xx[2],yy[2]-55,p[2],23,'♥')
  else if(active(0)&&scratchKey!==''){
   const k=+scratchKey,end=[5,4,0,2,3,1][k]
   out+=inkPath('M'+xx[k]+' '+yy[k]+' Q'+(xx[k]+xx[end])/2+' 610 '+xx[end]+' '+yy[end],p[k]||4,8)
   out+=dotInk(xx[end],yy[end],p[k],28,['+2','+1','?','−2','+3','+1'][k])
  }
  if(active(1)||active(2)||active(0)){
   ;[2,4,0,5,1,3].forEach((k,b,ids)=>{
    const angle=(b+.5)*Math.PI/6,x=500-Math.cos(angle)*248,y=392-Math.sin(angle)*248
    if(active(1)&&!p[k]&&p[ids[5-b]])out+='<g opacity=".6">'+dotInk(x,y+42,p[ids[5-b]],18)+'</g>'
    if(c[1][k]&&(active(0)||active(2)))out+='<g opacity=".35">'+inkPath('M'+x+' '+y+' L'+xx[k]+' '+yy[k],c[1][k],11)+'</g>'+dotInk(xx[k],yy[k]-56,c[1][k],16)
   })
  }
  if(active(3))out+=join(range(3),k=>dotInk(112+k*294,1127,c[3][k],14)+dotInk(300+k*294,1127,c[3][k+1],14))
  if(active(4))out+=join([2,0,1,3],(k,h)=>dotInk([282,228,215,261][h],[528,561,616,676][h],c[1][k],12,['♥','★','☽','◆'][h]))
  if(active(5))out+=join(range(4),k=>dotInk([396,603,603,396][k],[497,497,704,704][k],c[3][(k+4-wheelTurn)%4],20,String(1+(k+4-wheelTurn)%4)))
  if(active(5)&&!g.solved[5]){
   out+='<path d="M398 497H603V704H396Z" fill="none" stroke="#99653e" stroke-dasharray="6 7" opacity=".65" stroke-width="4"/>'
   out+=paintCommand('rotateFrame',dotInk(500,600,4,37,'↻'))
  }
  if(active(6))out+=join([...memoMarks].filter(x=>/^\d$/.test(x)),(x,h)=>'<g opacity=".85">'+join([...portraitTries[+x][0]],(m,k)=>dotInk([724,765,762,768][k]+h*24,[532,563,610,666][k],+m,11,String(+x+1)))+'</g>')
 }else{
  if(active(0))out+=join(p,(n,k)=>n?dotInk(155+k*115,388+32*Math.abs(3-k),n,20,file().cast[pigments.indexOf(n)][0]):'')
  if(active(1)){
   const xs=[170,826,499,169,819,497,504],ys=[1175,1180,1064,1013,1014,1203,942]
   for(const n of [2,3,4]){
    const ids=range(7).filter(k=>p[k]===n)
    for(let k=1;k<ids.length;k++){
     const [a,b]=ids.slice(k-1,k+1)
     out+=inkPath('M'+xs[a]+' '+(ys[a]-38)+' Q500 828 '+xs[b]+' '+(ys[b]-38),n,10)
    }
   }
  }
  if(active(3)){
   const {path,stop}=tickRoute(p),at=k=>[733+Math.sin(k*Math.PI/3)*53,162-Math.cos(k*Math.PI/3)*53]
   path.forEach((k,h)=>{
    const next=path[h+1]??stop
    if(next<0)return
    const [x,y]=at(k),[u,v]=at(next)
    const sign=p[k]===4?-1:1,dx=(x-u)*.13,dy=(y-v)*.13
    out+=inkPath('M'+x+' '+y+'Q'+[(x+u)/2-dy*sign,(y+v)/2+dx*sign]+' '+u+' '+v,p[k],5)
    out+=inkPath('M'+[u+2*dx-dy,v+2*dy+dx]+'L'+[u,v]+' '+[u+2*dx+dy,v+2*dy-dx],p[k],3)
   })
  }
  if(active(4)){
   const pt=k=>[k<3?588:875,94+k%3*71]
   ;[[2,4],[1,2],[0,1],[1,5],[2,3],[5,0]].forEach(([a,b],k)=>{
    if(!p[k])return
    const [x,y]=pt(a),[u,v]=pt(b),mid=a<3&&b<3?625:733
    const path='M'+x+' '+y+' Q'+mid+' '+(54+k*44)+' '+u+' '+v
    out+=inkPath(path,p[k],8)
    if((p[k]===1)!==(k===3))out+=inkPath(path,0,3)
   })
  }
  if(active(5)&&!g.solved[5])out+=join([[205,78],[309,120],[196,184],[142,146],[273,232]],([x,y],k)=>'<g class="landmark">'+dotInk(x,y,0,14,String(k+1))+'</g>')
  if(active(5)&&lastTouch){
   const k=+lastTouch.slice(1)
   for(const node of art().querySelectorAll            ('[data-ink^="g"]')){
    const h=+node.dataset.ink [1]
    node.classList.toggle('neighbour',k!==h&&(!k||!h||k===2&&h>2||h===2&&k>2))
   }
  }
  if(active(7)&&!g.solved[7])out+=trackDrawing(c)
 }
 return out
}
function methodTip(j       ,i       ){
 return [
 ['La chaîne peut se lire dans un sens ou dans l’autre. Cléo doit rester à droite de Basile et Victor sur une place impaire. Essaie les deux sens.','Deux paires occupent déjà quatre lampes. Le mélange qui ne sert qu’une fois se trouve sur la lampe isolée.','Les nœuds donnent un numéro, la lumière désigne un autre masque, et le fauteuil dépend de Victor. Lis chaque source séparément.','Mets de côté le billet qui finit par Ciel. Intercale une boucle avant ce dernier billet.','Compare les deux paires de pans identiques. Les cordes D et E ont autant de nœuds. Leur total doit faire avancer le pan 5 d’un cran après les tours complets.','Lis les masques de droite à gauche puis déplace la frise. Chaque lampe Pêche vaut un seul cran.'],
 ['Le cœur précède immédiatement l’étoile. Sur le cercle, une seule frontière passe du froid au chaud dans ce sens.','Le Miel ne peut être ni au milieu ni aux extrémités. Utilise ensuite le cœur pour trancher.','Repère la couleur du premier poteau. Sélectionne les vases des deux motifs de cette couleur puis relève le nom dans le catalogue.','Le cordon Sauge est à un bout et Pêche passe avant Lilas. Il reste deux ordres possibles. Pour chacun, cherche la couleur de la première boule.','Compare les motifs à la verrière. Sur le cercle, les opposés sont séparés par trois intervalles.','Après un quart de tour horaire, le bas gauche devient le haut gauche. Avance les teintes seulement après la rotation.','Si Fraise et Sauge étaient présentes, le premier essai exclurait Pêche et Lilas. Le deuxième ne pourrait alors pas contenir trois bonnes couleurs.'],
 ['La clé ronde de Hugo doit laisser une clé deux numéros plus bas. Puis retire ces deux clés avant de former la somme de neuf.','Si les deux valises de droite sont Ciel, aucun sommet ne peut être la valise 1 et elle ne peut compléter aucune paire Miel. Que lui reste-t-il ?','Compare d’abord les appels à la plaque. Parmi ceux de la bonne couleur, élimine la mauvaise famille de valise. La clé donne le dernier critère.','Après 2 h, le saut de 6 h est imposé. Cherche ensuite comment atteindre le quatrième arrêt à temps.','A est sincère dans les deux cas possibles de B et C. F suit A. Compare alors D à C pour évaluer la phrase de E.','La teinte répétée ne peut aller ni sur le fond, ni sur le disque, ni sur la montagne. Deux surfaces restent disponibles.','Lis la valise de Diane, la dernière patte du chat et la zone de la fenêtre dont le rang est le nombre de menteurs.','Les lettres suivent la chronologie de la ronde. B correspond au deuxième arrêt. Si B ment, fais un demi-tour sur le cercle.']
 ][j][i]
}

// atelier

// Outils de travail. Un essai ne remplace jamais le profil avant « Garder ».
let draftPaint    =null, sampling=false, pickZone='',skyGuide=false,toolNote='',toolMode='',memoMarks=new Set        ()
let duo=-1, tracingGlass=true, wheelTurn=0, shadowSlide=0, proofPair         =[],lastTouch='',scratchKey=''
const liveStage=()=>fileIndex<0?current():chapters[fileIndex][painting().step]
const dryInk=(n       )=>pal(n)?.hex||'#fffdf8'
const fmtPaint=(n       )=>n?desc(n):'Vierge'
function resetDesk(){
 if(draftPaint&&fileIndex<0)a=states[l.id]
 draftPaint=null;sampling=false;skyGuide=false;pickZone=toolNote=toolMode=lastTouch=scratchKey=''
 casePage=-1; evidenceTab=dialStart=paintPointer=0
 memoMarks.clear();sector=0;lastHour=0;duo=-1;tracingGlass=true;wheelTurn=shadowSlide=0;proofPair=[]
}
function refreshDesk(){
 if(fileIndex<0)render();else renderFile()
}
function tryLayer(op       ){
 if(op==='essay'){
  if(fileIndex<0){save();a=structuredClone(a);draftPaint=a}
  else draftPaint=structuredClone(painting())
 }else{
  if(op==='keep'){
   if(fileIndex>=0)states[file().id]=draftPaint
   else states[l.id]=a
  }else if(fileIndex<0)a=states[l.id]
  draftPaint=null
 }
 pickZone=toolNote='';sampling=false;undoPaint=[];historyStack=[];clearTrial()
 save();refreshDesk()
}
function inkList(){
 const t=liveStage()
 if(!t)return []
 if(fileIndex>=0)return t.mode==='fold'?[]:t.inks
 switch(t.kind){
 case 'instrument':return instruments[t.id].inks
 case 'lock':return available(t,a)?spectrum:[]
 case 'paint':return zone(t.zones[0]).domain
 case 'trace':return l.mural.inks
 default:return []
 }
}
function activePot(){
 const s=liveStage()
 return fileIndex>=0?ink:s?.kind==='trace'?l.mural.inks[a.brush-1]:s?.kind==='paint'?a.brush:selectedInk()
}
function potCommand(n       ){
 const s=liveStage()
 return fileIndex>=0||s?.kind==='paint'?'color:'+n:s?.kind==='trace'?'tint:'+l.mural.inks.indexOf(n):'pigment:'+n
}
function deskTools(){
 const t=liveStage()
 if(!t||full||(fileIndex>=0?painting().solved[painting().step]:done(a.active)))return ''
 const colors=inkList(),hasInk=colors.length>0,grid=t.kind==='trace'
 if(!hasInk&&t.mode!=='fold')return ''
 const notes=grid&&l.lock?btn('skyLines',skyGuide?'Masquer les lignes':'Lignes liées',skyGuide?'on':''):''
 const opts=draftPaint?btn('keep','Garder','on')+btn('discard','Abandonner'):!sim&&t.kind!=='paint'?btn('essay','Essai'):''
 const undo=fileIndex>=0?'rewind':'undo'
 const tools=btn('journal',icon('book')+'<span>Preuves</span>','',false,'Carnet illustré')+(hasInk&&!sim?btn('sample',icon('pipette')+'<span>Pipette</span>',sampling?'on':'',false,'Pipette'):'')+opts+notes
 const quick=hasInk&&!sim?'<div class="quickRow"><div class="quickPots">'+join(colors,n=>btn(potCommand(n),swatch(n)+(t.mode==='owner'?file().cast[pigments.indexOf(n)][0]:t.id==='lamp'?String(n):grid?l.mural.cast[l.mural.inks.indexOf(n)][0]:''),activePot()===n?'on':'',false,(t.mode==='owner'?file().cast[pigments.indexOf(n)]+' · ':'')+desc(n)))+'</div>'+btn(undo,icon('undo'),'ib',!(fileIndex>=0?undoPaint:historyStack).length,'Annuler')+'</div>':''
 const tip=sampling?'Touche une couleur peinte ou ouvre les preuves.':toolNote|| (draftPaint?'Essai translucide · sans sauvegarde avant « Garder ».':'')
 return '<div class="desk'+(t.kind==='paint'?' simplePaint':'')+'">'+quick+'<div class="deskTools">'+tools+'</div>'+(tip?'<small role="status">'+tip+'</small>':'')+'</div>'+(skyGuide&&grid?'<div class="entryTip">Deneb → Altaïr · 1 → 3, 2 → 4 ou 3 → 5. Essaie un couple et garde deux lignes voisines pour la diagonale de Véga et Sirius.</div>':'')
}
function deskPost(){
 styleScene()
 const p=byId('panel')
 app.classList.toggle('trying',!!draftPaint)
 if(draftPaint)for(const button of p.querySelectorAll                   ('[data-a="checkFile"],[data-a^="validate:"]'))button.disabled=true
 if(fileIndex>=0){
  for(const node of art().querySelectorAll            ('[data-ink]')){
   const k=node.dataset.ink 
   node.classList.toggle('chosenSpot',k===pickZone)
   node.classList.toggle('finalTarget',!full&&painting().step===2&&!painting().solved[2]&&k==='c'+evidenceTab)
   node.style.fillOpacity=draftPaint&&paintValue(draftPaint,k)!==paintValue(states[file().id],k)?'.48':''
  }
 }
 if(skyGuide&&fileIndex<0&&current()?.kind==='trace'){
  const grid=art().querySelector('.windowGrid>g')
  const rows=l.mural.cast.map((_,i)=>a.prints[i]===-1?-1:Math.floor(a.prints[i]/5))
  const candidates=range(3).filter(i=>(rows[1]<0||rows[1]===i+2)&&(rows[3]<0||rows[3]===i))
  grid?.insertAdjacentHTML('beforeend',join(candidates,i=>'<path pointer-events="none" fill="none" stroke="'+['#a72344','#116b6a','#7f4394'][i]+'" stroke-width="4" opacity=".8" d="M25 '+(30+64*i)+'h'+(302+i*7)+'v128h-44"/>'))
 }
 scopeDrawing()
 prepareLesson(p)
 layoutPhone(p)
}
function takeSample(n       ){
 sampling=false
 if(dlg.open){dlg.close();modal=''}
 if(!inkList().includes(n)||sim){
  toolNote=n?hue(n)+' · pigment indisponible sur cette piste.':'Cette surface est encore vierge.'
  refreshDesk();return
 }
 act(potCommand(n));announce('Pipette · '+desc(n))
}
function sampleObject(t        ){
 if(!sampling)return false
 const attr=(name       )=>t.closest('[data-'+name+']')?.getAttribute('data-'+name)
 let n=0
 if(fileIndex>=0){
  const k=attr('part')||attr('ink')
  if(k)n=paintValue(painting(),k)%32
  else if(attr('rope')!=null)n=ropeTint(painting(),+attr('rope') )
 }else{
  const k=attr('zone')||attr('target')||attr('cell')||attr('book')
  if(k)n=a.colors[k]
  else if(attr('print')!=null)n=l.mural.inks[a.prints.indexOf(+attr('print') )]
  else if(attr('detail'))n=detailColor(a,attr('detail') )
  else if(attr('lens')!=null)n=a.digits[+attr('lens') ]
 }
 takeSample(n);return true
}
function notebook(){
 const page=(name       ,svg       ,items      ,note='')=>'<section class="leaf"><div class="cutout">'+svg+'</div><div><h3>'+name+'</h3>'+note+'<div class="chips">'+join(items,([key,n])=>n?btn('take:'+n,swatch(n)+key+' · '+hue(n),'',!inkList().includes(n)||sim,key+' · '+desc(n)):'')+'</div></div></section>'
 const pages=fileIndex<0?join(stagesFor(l),id=>{
  if(!has(id))return ''
  const s=step(id)
  const items=id==='trace'?l.mural.cast.map((x,i)=>[x+' '+scene(l.mural).xy(a.prints[i]),l.mural.inks[i]]):s.zones.map(k=>[k,a.colors[k]])
  return page(s.title,mini(s.object,s.view),items,'<p>'+reveal(id==='verdict'?id:finishedBy[s.object]||id)+'</p>')
 }):join(orderFor(fileIndex),i=>{
  const g=painting(),t=chapters[fileIndex][i]
  if(!g.solved[i])return ''
  return page(t.name,smallArt(fileIndex,g,t.sample),t.keys.map((x,k)=>[x+(t.mode==='owner'?' · '+file().cast[pigments.indexOf(g.layers[i][k])] :''),g.layers[i][k]]),t.mode==='clock'||t.mode==='fold'?recap(i):'')
 })
 fileDialog('Carnet de Céleste','<p>'+(pages?'Touche un pigment compatible pour reprendre sa couleur.':'Les objets résolus et leurs couleurs apparaîtront ici.')+'</p>'+pages+btn('close','Reprendre','primary'))
 modal='journal'
}
function deskAction(op       ,v       ){
 if(home)return false
 if(['gallery','title','reset','wipe','level','file','studio','resume','backPaint','open','room','byNumber','replace','import'].includes(op))resetDesk()
 if(op==='journal'){notebook();return true}
 if(op==='close'&&modal==='journal'){dismiss();return true}
 if(op==='take'){takeSample(+v);return true}
 if(op==='sample'){sampling=!sampling;toolNote='';refreshDesk();return true}
 if(op==='skyLines'){skyGuide=!skyGuide;refreshDesk();return true}
 if(['essay','keep','discard'].includes(op)){tryLayer(op);return true}
 if(draftPaint&&['validate','checkFile','backup','sim'].includes(op)){
  toolNote='Garde ou abandonne ton essai avant de continuer.';if(dlg.open)dismiss();else refreshDesk();return true
 }
 if(['color','tint','pigment','erase','wipeInk','touch','spot','zone','rewind','undo','dab','lens'].includes(op)){
  sampling=false;toolNote=''
  if(['rewind','undo','erase','wipeInk'].includes(op))pickZone=''
 }
 return false
}
function ropesDiagram(p         ){
 return '<div class="knots">'+join(knots(p),(n,i)=>btn('touch:f'+i,'<b>'+letters5[i]+'</b><span>'+['○ ○','● ○','● ●'][n]+'</span>','',painting().step!==4||painting().solved[4],'Corde '+letters5[i]+' · '+n+' nœud(s)'))+'</div><small>● nœud fait · ○ nœud vide. Compte seulement les nœuds pleins.</small>'
}

// restoration

const exhibitDialog=document.createElement('dialog')
exhibitDialog.id='exposition'
exhibitDialog.setAttribute('aria-labelledby','exhibitTitle')
document.body.append(exhibitDialog)
const enamel=['#b14b34','#385b88','#973955','#15675e','#664579']
const relics=['La théière de Céleste','La comète d’argent','Le masque de velours','Le cadre de jade','La clé des brumes']
const filigree=[
 '<path d="M25 51Q9 35 9 50T26 62M54 46L69 38L62 53Q59 60 53 60" fill="none" stroke-width="4"/><path d="M21 43H59Q60 60 49 64H31Q20 61 21 43ZM23 39Q39 23 57 39Z"/><circle cx="40" cy="28" r="4"/><path d="M40 46l3 5 5 2-5 2-3 5-3-5-5-2 5-2Z" fill="#a84737"/>',
 '<path d="M31 49Q30 28 62 22Q43 30 31 49M34 55Q48 35 66 32Q53 37 34 55M21 43Q29 23 43 20" fill="none" stroke-width="3"/><path d="M27 36Q30 51 43 51Q31 54 27 66Q24 54 11 51Q24 49 27 36ZM54 44L57 51L63 54L56 56L54 64L51 56L45 54L51 51Z"/>',
 '<path d="M13 29Q25 23 40 33Q55 23 67 29Q68 53 40 64Q12 53 13 29Z"/><path d="M20 36Q28 34 35 43Q24 48 20 36M60 36Q52 34 45 43Q56 48 60 36" fill="#732945"/><path d="M33 53Q40 59 47 53" fill="none" stroke="#732945" stroke-width="2.7"/>',
 '<rect x="17" y="23" width="46" height="40" rx="4"/><rect x="21" y="27" width="38" height="32" fill="#155c54"/><circle cx="47" cy="36" r="5"/><path d="M23 56L35 38L45 50L50 44L57 56Z"/>',
 '<path d="M39 42L24 57M27 54L32 59M21 60L25 64" stroke-width="6" fill="none"/><path d="M37 39C28 33 32 23 41 23C47 13 59 22 58 28C71 40 55 51 49 45Q39 49 37 39Z"/><circle cx="47" cy="33" r="6" fill="#634179"/>'
]
function sealsNow(){
 return [...catalogue,...cases].map((v,i)=>prizeAt(i,states[v.id],catalogue))
}
function seal(i       ,s    ){
 const gold=s.won?'#ffe2a1':'#c3b294',rim=s.won?'#ae7131':'#93836e'
 return `<svg class="seal" aria-hidden="true" viewBox="0 0 80 84" stroke-linejoin="round" stroke-linecap="round">
 <circle cx="40" cy="43" r="37" fill="${rim}"/><circle cx="40" cy="41" r="36" fill="${gold}" stroke="${rim}" stroke-width="2"/>
 <circle cx="40" cy="41" r="31" fill="${s.won?enamel[i]:'#605849'}" stroke="#fff1ba" stroke-width="2"/>
 <circle cx="40" cy="41" r="28" fill="none" stroke="${gold}" stroke-dasharray="1 4.86"/>
 <g fill="${gold}" stroke="${gold}" stroke-width="1.25">${s.won?filigree[i]:'<rect x="28" y="38" width="24" height="19" rx="3"/><path d="M33 38V32a7 7 0 0 1 14 0v6" stroke-width="4" fill="none"/><path stroke="#605849" d="M40 45v5" stroke-width="4"/>'}</g>
 ${s.perfect?'<path d="M40 1l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" stroke="#895424" stroke-width="1.5" fill="#ffda67"/>':''}
 ${s.decorated?'<path d="M40 80Q17 77 9 52Q25 56 26 68L29 60L40 80Q63 77 71 52Q55 56 54 68L51 60Z" fill="#9adbb9" stroke="#305d4b"/>':''}</svg>`
}
function treasureBar(){
 const ss=sealsNow(),n=ss.filter(s=>s.won).length
 return btn('collection','<span><strong>'+(crownReady(ss)?'Le vitrail de Céleste':'Mes sceaux')+'</strong><small>'+n+' / 5 · '+(n===5?'Voir l’épilogue':'Voir la collection')+' →</small></span><span class="sealRow">'+join(ss,(s,i)=>seal(i,s))+'</span>','treasureBar',!!profileIssue)
}
function awardLink(){
 const i=fileIndex<0?catalogue.indexOf(l):fileIndex+2,s=sealsNow()[i]
 return btn('restoreArt',seal(i,s)+'<span>Revoir la restauration<small>Décor libre · '+s.colored+' / '+s.total+'</small></span> →','awardLink')
}
// Le vitrail se compose des cinq couleurs d’émail autour du chat de l’atelier.
function roseWindow(ss      ){
 return '<svg class="roseWindow" viewBox="0 0 400 400" aria-hidden="true"><defs><radialGradient id="lune"><stop stop-color="#fffdd5"/><stop offset="1" stop-color="#efac4b"/></radialGradient></defs><g stroke="#d89e53" stroke-width="3"><circle cx="200" cy="200" r="192" fill="#192d3c"/><circle cx="200" cy="200" r="183" fill="none" stroke-width="7" stroke-dasharray="2 7.12"/>'+
 join(ss,(s,i)=>'<g transform="rotate('+(72*i)+' 200 200)" fill="'+(s.won?enamel[i]:'#2c424a')+'"><path d="M200 25Q313 74 226 140L200 162L174 140Q87 74 200 25Z"/><path d="M200 25L200 151M144 86Q200 46 256 86Q200 132 144 86" fill="none"/><path fill="'+(s.won?'#ffda84':'#394755')+'" d="M200 60L212 86L200 112L188 86Z"/><path d="M268 107L301 62L303 121L247 137Z"/><circle cx="279" cy="92" r="6" fill="#ffdf91"/></g>')+
 '<circle cx="200" cy="200" r="80" fill="#192d3c"/><circle cx="200" cy="200" r="72" fill="url(#lune)"/></g><g fill="#273242"><path d="M152 194L150 150L179 172Q201 164 221 172L249 150L247 195Q260 240 200 245Q140 239 152 194Z"/><path d="M163 249Q200 221 237 249Q210 276 163 249Z"/></g><g stroke="#ffda84" stroke-width="3" fill="none" stroke-linecap="round"><path d="M169 202Q179 212 187 202M212 202Q221 212 231 202M195 216L200 219L205 216M170 220L144 215M170 226L141 231M230 220L256 215M230 226L259 231"/><circle cx="200" cy="251" r="7" fill="#ffc16b"/></g>'+(crownReady(ss)?'<g class="awakening"><ellipse cx="178" cy="202" rx="13" ry="9" fill="#ffd675"/><ellipse cx="178" cy="202" rx="3" ry="8" fill="#263544"/><circle cx="181" cy="198" r="2" fill="#fff"/></g>':'')+'</svg>'
}
function exhibitionPage(body       ,kind       ){
 exhibitDialog.className=kind
 exhibitDialog.innerHTML=ib('dismissArt','close','Fermer')+body
 if(!exhibitDialog.open)exhibitDialog.showModal()
 exhibitDialog.scrollTop=0
 exhibitDialog.querySelector             ('[data-a="dismissArt"]') .focus({preventScroll:true})
}
function collectionPage(){
 const ss=sealsNow(),all=crownReady(ss)
 exhibitionPage('<div class="cabinet">'+roseWindow(ss)+'<div class="letter"><small>Collection · Profil '+profile+'</small><h2 id="exhibitTitle">'+(all?'La malédiction est levée':'Le vitrail de Céleste')+'</h2><p>'+
 (all?'Les cinq sceaux se rejoignent. Le chat ouvre un œil. Dans le reflet du vitrail, tu reconnais une écriture familière.':'Chaque enquête résolue rend sa couleur à un pétale du vitrail. Réunis les cinq sceaux pour découvrir le dernier mot de Céleste.')+
 '</p>'+(all?'<blockquote>« J’avais oublié de signer mes tableaux. Maintenant, chacun porte un peu de toi. »<br><em>Céleste</em></blockquote>':'')+
 '<div class="cabinetRow">'+join(ss,(s,i)=>btn('inspect:'+i,seal(i,s)+venueNames[i],'token',!s.won,s.won?relics[i]+' · Revoir la restauration':venueNames[i]+' · À résoudre'))+'</div>'+
 '<p class="legend">Une étoile récompense le sans-faute. Les lauriers distinguent un décor entièrement colorié.</p>'+btn('exitShow',home?'Retour aux tableaux':'Retour à la toile','goldBtn')+'</div></div>','album')
}
function pictureSource(before        ){
 // Deux SVG autonomes, avec des identifiants isolés du document et des profils.
 const box=document.createElement('template')
 if(before)box.innerHTML=fileIndex<0?l.svg:booksArt[fileIndex].svg
 else box.content.append(art().cloneNode(true))
 const svg=box.content.querySelector('svg') 
 svg.setAttribute('viewBox','0 0 1000 1300')
 svg.setAttribute('width','1000');svg.setAttribute('height','1300')
 if(before&&fileIndex<0){
  svg.querySelector('.windowGrid') .innerHTML=muralSVG(l,fresh(l))
  svg.querySelector('.comet')?.remove()
  svg.querySelectorAll('[data-mark]').forEach(x=>x.remove())
 }
 if(!before)svg.querySelectorAll('text').forEach(x=>x.style.removeProperty('visibility'))
 if(!before)svg.querySelectorAll('[data-mark=""]').forEach(x=>x.remove())
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))
}
function revealCanvas(justWon=false){
 const i=fileIndex<0?catalogue.indexOf(l):fileIndex+2,ss=sealsNow(),s=ss[i]
 if(!s?.won)return
 const g=fileIndex<0?a:painting(),title=fileIndex<0?l.title:file().title
 const story=fileIndex<0?step('verdict').reveal:finales[fileIndex]
 const next=ss.findIndex(x=>!x.won)
 const details=(s.perfect?'★ Sans faute':score(g))+' · '+(s.decorated?'Lauriers du décor':'Décor libre '+s.colored+' / '+s.total)
 exhibitionPage(`<div class="unveil"><div class="diptych">
 <div class="printFrame"><div class="comparison"><img class="paperPrint" alt="Dessin initial"><img class="finalPrint" alt="Tableau restauré"><i></i>
 <input aria-label="Part du tableau restauré" type="range" min="0" max="100" value="100"></div></div>
 <div class="printControls">${btn('showPart:0','Avant')}${btn('showPart:50','Comparer')}${btn('showPart:100','Après')}</div>
 </div><div class="letter"><div class="emblem">${seal(i,s)}<div><small>${justWon?'Sceau obtenu':'Sceau de collection'}</small><strong>${relics[i]}</strong></div></div>
 <h2 id="exhibitTitle">${title}</h2><p>${story}</p>
 <div class="awardStats">${details}</div>
 <div class="printActions">${next<0?btn('collection','Découvrir l’épilogue →','goldBtn'):btn('visit:'+next,'Continuer · '+venueNames[next]+' →','goldBtn')}
 ${btn('printPost','Enregistrer en PNG','glassBtn')}${btn('finishDecor','Colorier le décor','glassBtn')}
 ${btn('exitShow','Retour à la toile','backShow')}${next<0?'':btn('collection','Mes sceaux · '+ss.filter(x=>x.won).length+' / 5','backShow')}</div>
 <span role="status" class="savedPrint"></span></div></div>`,'exhibitArt')
 const before=exhibitDialog.querySelector                  ('.paperPrint') ,after=exhibitDialog.querySelector                  ('.finalPrint') 
 before.src=pictureSource(true);after.src=pictureSource(false)
 const rangeBar=exhibitDialog.querySelector('input') 
 rangeBar.oninput=()=>setSplit(+rangeBar.value)
 setSplit(100)
 if(justWon&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  after.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:1380,easing:'ease-in-out'})
 }
}
function setSplit(n       ){
 const pane=exhibitDialog.querySelector             ('.comparison') 
 const bar=pane.querySelector('input') 
 bar.value=String(n)
 bar.setAttribute('aria-valuetext',n+' % restauré')
 pane.style.setProperty('--seam',n+'%')
 pane.querySelector('i') .hidden=n===0||n===100
 pane.querySelector('.finalPrint') .getAnimations().forEach(x=>x.cancel())
 exhibitDialog.querySelectorAll('[data-a^="showPart:"]').forEach(b=>b.setAttribute('aria-pressed',String(b.getAttribute('data-a')==='showPart:'+n)))
}
async function printPostcard(){
 const img=exhibitDialog.querySelector                  ('.finalPrint') 
 const status=exhibitDialog.querySelector             ('.savedPrint') 
 const i=fileIndex<0?catalogue.indexOf(l):fileIndex+2,title=fileIndex<0?l.title:file().title
 const s=sealsNow()[i]
 try{
  const stamp=new Image()
  stamp.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(seal(i,s).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="80" height="84" '))
  await Promise.all([img.decode(),stamp.decode(),document.fonts.ready])
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d') 
  canvas.width=1600;canvas.height=2240
  ctx.fillStyle='#153835';ctx.fillRect(0,0,1600,2240)
  ctx.strokeStyle='#e2b875';ctx.lineWidth=4;ctx.strokeRect(26,26,1548,2188)
  ctx.fillStyle='#fff9eb';ctx.fillRect(60,60,1480,1924)
  ctx.drawImage(img,60,60,1480,1924);ctx.lineWidth=9;ctx.strokeRect(56,56,1488,1932)
  ctx.drawImage(stamp,92,2025,137,144)
  ctx.fillStyle='#ffd992';ctx.font='700 36px Nunito, sans-serif';ctx.fillText('LE TABLEAU MAUDIT   /   0'+(i+1),268,2075)
  ctx.fillStyle='#fff2d6';ctx.font='700 66px Fraunces, Georgia, serif';ctx.fillText(title,268,2150,1240)
  const blob=await new Promise           (resolve=>canvas.toBlob(resolve,'image/png'))
  if(!blob)throw Error()
  const link=document.createElement('a')
  link.download='Celeste-'+pageSlugs[i]+'.png';link.href=URL.createObjectURL(blob)
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
  status.textContent='Carte de collection prête · 1 600 × 2 240 px'
 }catch{status.textContent='Enregistrement impossible sur ce navigateur. Essaie de nouveau depuis la galerie.'}
}
function displayAction(op       ,v       ){
 if(op==='collection'){collectionPage();return true}
 if(op==='restoreArt'){revealCanvas();return true}
 if(!exhibitDialog.open)return false
 if(op==='printPost'){void printPostcard();return true}
 if(op==='showPart'){setSplit(+v);return true}
 exhibitDialog.close()
 if(op==='inspect'||op==='visit'){
  const i=+v
  if(!home)save()
  if(i<2)load(catalogue[i]);else openFile(i-2)
  if(op==='inspect'){act(i<2?'room':'path:-1');revealCanvas()}
 }else if(op==='finishDecor')act('studio')
 return true
}
exhibitDialog.addEventListener('close',()=>{if(!exhibitDialog.open)exhibitDialog.innerHTML=''})
function finishingTouches(){
 const i=fileIndex<0?catalogue.indexOf(l):fileIndex+2,g=fileIndex<0?a:painting()
 const s=prizeAt(i,g,catalogue)
 if(!s.won)return ''
 if(s.decorated)return '<div class="laurelNote" role="status">'+seal(i,s)+'<b>Lauriers obtenus · décor complet</b></div>'
 const next=fileIndex<0?
  [...l.zones.filter(z=>z.type==='decor'&&!g.colors[z.id]).map(z=>['zone:'+z.id,z.label]),
  ...Object.keys(l.details).filter(k=>!isLens(g,k)&&!g.details[k]).map(k=>['detail:'+k,l.details[k]])]:
  freeIds(fileIndex).filter(n=>!g.colors['d'+n]).map(n=>['touch:d'+n,'Détail '+(n+1)])
 const color=fileIndex<0?a.number:ink
 return '<div class="laurelNote"><span>Vers les lauriers · '+s.colored+' / '+s.total+'</span>'+
 (color>0&&next.length?btn(next[0][0],icon('brush')+next[0][1]+' · '+hue(color),'secondary',false,'Peindre en '+hue(color)+' · '+next[0][1]):'')+'</div>'
}

// phone
// Géométrie du dessin utile dans les coordonnées des cinq SVG (1000 × 1300).
// Les rectangles incluent les nombres, repères et projections propres à la piste.
// Certains navigateurs mobiles annoncent une largeur de bureau (souvent 980 px).
// Utiliser aussi les proportions de la fenêtre, même si le pointeur annonce une souris.
const phoneMedia=matchMedia('(max-width:820px), (max-width:1050px) and (max-height:550px), (max-aspect-ratio:4/5), (orientation:portrait) and (any-pointer:coarse)')
function sizePhoneTools(){
 const scale=phoneMedia.matches&&innerHeight>=innerWidth&&CSS.supports('zoom','2')
  ?Math.max(1,Math.min(innerWidth/400,innerHeight/730)):1
 document.documentElement.style.setProperty('--ui-scale',String(scale))
}
sizePhoneTools()
const earlyViews                         = {
 lamp:[0,325,338,452],patch:[252,635,447,445],books:[430,312,570,280],
 portraits:[330,12,670,350],chest:[669,558,331,362],
 clock:[22,412,380,386],orbits:[114,38,772,360],lights:[432,183,568,382],
 vials:[0,798,456,224],scope:[331,555,509,418]
}
const lateViews=[
 [[116,104,768,560],[35,840,930,328],[135,403,702,535],[0,1010,1000,290],[0,0,1000,575],[337,338,449,396]],
 [[0,656,1000,470],[114,0,772,451],[327,452,346,293],[0,899,1000,323],[126,464,210,284],[292,423,416,363],[657,455,216,295]],
 [[61,346,878,412],[0,814,1000,486],[153,561,600,338],[606,24,254,278],[502,16,477,298],[0,0,496,454],[85,248,830,216],[677,513,323,377]]
]
function phoneTarget(){
 if(fileIndex>=0)return lateViews[fileIndex][painting().step]
 if(a.active==='trace')return l.lock?[12,99,138,138]:[82,105,164,164]
 return earlyViews[a.active]
}
let phoneKey='',reading=false
function framePhone(){
 const canvas=art(),box=phoneTarget()
 if(!box){camera({x:500,y:650,z:1});return}
 const [x,y,w,h]=box,ratio=canvas.clientWidth/Math.max(1,canvas.clientHeight)
 camera({x:x+w/2,y:fileIndex===0&&painting().step===4?0:y+h/2,z:1000/Math.max(w,h*ratio)})
}
function resizePhone(){
 sizePhoneTools()
 if(home)return
 const enabled=phoneMedia.matches&&!full
 if(enabled!==app.classList.contains('phone')){
  phoneKey=''
  if(modal==='phoneMenu'||modal==='stages'){modal='';dlg.close()}
  if(!modal)refreshDesk()
 }else if(enabled&&!reading&&phoneTarget()){fitPhone();framePhone()}
 else camera(a.camera)
}
function phoneMenu(){
 const t=liveStage(),room=app.dataset.scene==='room'
 const studio=app.querySelector                   ('.tools [data-a=studio]') 
 const option=(cmd       ,key       ,text       )=>btn(cmd,icon(key)+text,'phoneOption')
 const group=(title       ,content       )=>'<h3>'+title+'</h3><div class="phoneOptions">'+content+'</div>'
 const desk=byId('panel').querySelector('.deskTools')?.innerHTML||''
 const paint=(desk||!room||studio.style.display!=='none')?group('Atelier',desk+
  (fileIndex<0&&t?option('clues','list','Règles'):'')+(!room?option('stages','fit','Changer d’énigme'):'')+
  (studio.style.display==='none'?'':option('studio','brush',studio.getAttribute('aria-pressed')==='true'?'Quitter le coloriage':'Coloriage libre'))):''
 const title=fileIndex>=0?file().title:l.title
 fileDialog(title,'<p>Profil '+profile+' · '+byId('score').textContent+'</p>'+
 '<div class="phoneZoom">'+ib('out','minus','Réduire')+btn('refocus',icon('fit')+'Recentrer')+ib('in','plus','Agrandir')+'</div>'+
 group('Affichage',option('full','expand','Plein écran')+option('list','list',fileIndex>=0&&textPaint?'Masquer le texte':'Mode texte'))+
 paint+group('Enquête',option('book','book','Carnet')+option('gallery','gallery','Tableaux')+
 option('backup','save','Sauvegarde')+option('title','palette','Accueil'))+
 btn('restart',icon('restart')+'Recommencer ce tableau','secondary'))
 modal='phoneMenu'
}
// Passer d’une énigme à l’autre sans revenir au tableau.
function stageTitle(name       ){
 return btn('stages',name+icon('down'),'stageTitle',false,name+' · Changer d’énigme').replace('<button','<button aria-haspopup="dialog"')
}
// Énigme voisine dans l’ordre du tableau, en boucle, sans s’arrêter sur une piste verrouillée.
function neighbour(way       ){
 const early=fileIndex<0,ids=early?paths:orderFor(fileIndex).filter(i=>canPlay(fileIndex,states[file().id],i))
 const k=ids.indexOf(early?a.active:painting().step)
 return k<0||ids.length<2?null:ids[(k+way+ids.length)%ids.length]
}
function hopButton(way       ){
 const id=neighbour(way)
 if(id===null)return ''
 const name=fileIndex<0?labels[id]:chapters[fileIndex][id].name
 return btn('hop:'+way,icon(way<0?'back':'next'),'hop',false,(way<0?'Énigme précédente · ':'Énigme suivante · ')+name)
}
function stageMenu(){
 const early=fileIndex<0,list=early?'<div class="stageList">'+join(paths,id=>trail(id))+'</div>':trailButtons().replace('illustrated','illustrated stageList')
 fileDialog('Changer d’énigme',list+btn(early?'room':'path:-1',icon('fit')+'Voir tout le tableau','secondary'))
 modal='stages'
 const now=dlg.querySelector('[data-a="'+(early?'open:'+a.active:'path:'+painting().step)+'"]')
 if(now){now.classList.add('current');now.setAttribute('aria-current','step')}
}
function phoneAction(cmd       ){
 if(home)return false
 if(modal==='stages'){
  modal='';dlg.close();dlg.innerHTML=''
  const current=fileIndex<0?'open:'+a.active:'path:'+painting().step
  if(cmd==='close'||cmd===current){app.querySelector             ('.stageTitle')?.focus();return true}
 }
 if(cmd==='stages'){stageMenu();return true}
 if(cmd.startsWith('hop:')){
  const id=neighbour(+cmd.slice(4))
  if(id!==null)gameCommand((fileIndex<0?'open:':'path:')+id)
  return true
 }
 if(modal==='phoneMenu'){
  modal='';dlg.close();dlg.innerHTML=''
  if(cmd==='close'){byId('phoneMenu')?.focus();return true}
 }
 if(cmd==='phoneMenu'){phoneMenu();return true}
 if(cmd==='refocus'){framePhone();return true}
 if(reading&&cmd.startsWith('color:')&&app.querySelector('.studioBand'))reading=false
 if(cmd==='readPanel'){
  reading=!reading
  app.classList.toggle('reading',reading)
  const toggle=byId('readPanel')
  toggle.innerHTML=readLabel()
  toggle.setAttribute('aria-expanded',String(reading))
  if(reading)byId('panel').scrollTop=0
  if(phoneTarget())framePhone()
  else camera(a.camera)
  return true
 }
 if(cmd==='list'&&fileIndex>=0&&painting().step>=0&&phoneMedia.matches){
  reading=!textPaint
  if(reading)requestAnimationFrame(()=>{
   const list=byId('panel')?.querySelector('.altPaint')
   if(list)list.scrollIntoView({block:'start'})
  })
 }
 return false
}
function readLabel(){
 return icon(reading?'down':'up')+(reading?'Dessin':app.dataset.scene==='room'?'Pistes':phoneTarget()?'Consignes':'Palette')
}
function phonePots(t    ){
 if(!t||sim)return ''
 const colors=inkList()
 if(!colors.length)return ''
 return join(colors,n=>{
  const who=t.mode==='owner'?file().cast[pigments.indexOf(n)]:t.kind==='trace'?l.mural.cast[l.mural.inks.indexOf(n)]:null
  const label=who|| (t.id==='clock'?'+'+hours[n]+' h':hue(n))
  const num=t.id==='lamp'?'<b>'+n+'</b>':''
  const active=activePot()===n
  return btn(potCommand(n),'<span>'+swatch(n)+num+'</span><small>'+label+'</small>',active?'chosen':'',false,(who?who+' · ':'')+(num?'Pot '+n+' · ':'')+desc(n))
 })
}
function layoutPhone(panel            ){
 const main=app.querySelector('main') 
 const old=main.querySelector             ('.phonePots')?.scrollLeft||0
 for(const el of main.querySelectorAll('.phoneTop,.phonePots,.phoneDock'))el.remove()
 const enabled=phoneMedia.matches&&!full
 app.classList.toggle('phone',enabled)
 if(!enabled){app.classList.remove('reading');phoneKey='';return}
 const room=app.dataset.scene==='room',t=liveStage()
 app.classList.toggle('simulation',sim)
 const solved=fileIndex<0?done(a.active):!!painting().solved[painting().step]
 const key=app.dataset.canvas+'-'+app.dataset.scene+'-'+!!solved
 const changed=key!==phoneKey
 if(changed)reading=false
 phoneKey=key
 app.classList.toggle('reading',reading)
 const heading=panel.querySelector(room?'h1':'.heading h2'),title=heading?.textContent||''
 const meta=panel.querySelector('.meta')
 if(room&&meta){
  const tally=meta.textContent .split(' · ').at(-1)
  meta.textContent=tally+' · '+score(fileIndex<0?a:painting())
 }
 const progress=panel.querySelector('.heading>b')?.textContent
 const badge=progress?'<small>'+progress+'</small>':''
 const back=room?btn('title',logo,'phoneHome',false,'Le Tableau maudit'):ib(fileIndex<0?'room':'path:-1','back','Retour au tableau')
 const help=panel.querySelector('[data-a=help]')
 const tools=ib('phoneMenu','menu','Menu et outils').replace('<button','<button id="phoneMenu"')
 const extra=room?ib('gallery','gallery','Choisir une enquête'):''
 const top='<div class="phoneTop">'+back+'<h2>'+(room?title:heading?.innerHTML||title)+badge+'</h2>'+extra+(help?.outerHTML||'')+tools+'</div>'
 main.insertAdjacentHTML('afterbegin',top)
 panel.querySelector('.heading')?.remove()
 // Les témoignages nommés et le cercle des couleurs servent déjà de pots.
 const cards=!solved&&!sim&&!!panel.querySelector(':scope > :is(.stains,.spectrum,.starLens)')
 app.classList.toggle('cards',cards)
 const pots=solved||cards?'':phonePots(t)
 const band=document.createElement('div')
 band.className='phonePots'
 band.innerHTML=pots
 for(const button of band.querySelectorAll('button'))button.setAttribute('aria-pressed',String(button.classList.contains('chosen')))
 const dock=document.createElement('div')
 dock.className='phoneDock'
 dock.innerHTML='<button data-a="readPanel" id="readPanel" aria-expanded="'+reading+'">'+readLabel()+'</button>'
 const take=(parent            ,selector       )=>{
  const el=panel.querySelector             (selector)
  if(el)parent.append(el)
  return el
 }
 const guide=panel.querySelector('.explain')
 if(guide){
  const stroke=take(guide,'[data-a=strokeMode]')
  if(stroke){
   stroke.setAttribute('aria-pressed',String(toolMode==='line'))
   stroke.textContent=toolMode==='line'?'Désactiver le trait':'Peindre en glissant'
  }
 }
 if(room){
  dock.innerHTML+=ib('book','book','Carnet')
  const color=take(dock,':scope > [data-a="studio"],:scope > [data-a="byNumber"],:scope > [data-a="path:9"]')
  if(color){color.innerHTML=icon('brush')+'Colorier';color.className='primary'}
 }else if(solved){
  const next=take(dock,':scope > .primary')
  if(next)next.textContent='Continuer'
  else dock.innerHTML+=btn(fileIndex<0?'room':'path:-1','Voir la toile','primary')
 }else{
  if(!t){
   take(band,'.swatches,.brushBox')
   band.classList.add('studioBand')
  }
  const undo=take(dock,'.controls [data-a=undo],.controls [data-a=rewind]')
  const erase=take(dock,'.controls [data-a=erase],.controls [data-a=wipeInk],.controls [data-a="pigment:0"],.controls [data-a="tint:-2"]')
  if(undo){undo.className='';undo.innerHTML=icon('undo');undo.setAttribute('aria-label','Annuler')}
  if(erase){erase.classList.remove('secondary');erase.innerHTML=icon('erase');erase.setAttribute('aria-label','Gomme')}
  const whiten=take(dock,'.controls [data-a=resetFolds]')
  if(whiten){whiten.innerHTML=icon('restart');whiten.className='';whiten.setAttribute('aria-label','Remettre les pans à blanc')}
  const check=take(dock,'[data-a^="validate:"],[data-a="checkFile"],[data-a="search"]')
  if(check&&check.textContent .length>12)check.textContent=t?.kind==='verdict'||fileIndex>=0&&painting().step===2?'Valider':'Vérifier'
  if(!check){
   const resume=fileIndex<0&&resumeScene?'resume':fileIndex>=0&&painting().step===studioStep&&priorPath>=0?'backPaint':''
   dock.innerHTML+=btn(resume||(fileIndex<0?'room':'path:-1'),resume?'Reprendre':'Retour','primary')
  }
  if(draftPaint&&check){
   check.remove()
   take(dock,'[data-a=keep]')
   const discard=take(dock,'[data-a=discard]')
   if(discard){discard.textContent='Jeter';discard.setAttribute('aria-label','Abandonner l’essai')}
  }
 }
 for(const empty of panel.querySelectorAll('.controls:empty,.row:empty'))empty.remove()
 for(const status of panel.querySelectorAll('.warn,.notice,.paintNote,.desk small[role=status]'))panel.prepend(status)
 if(!room&&panel.querySelector('.desk'))panel.append(panel.querySelector('.desk') )
 const fitted=!!t&&!room&&!solved&&!sim&&!!phoneTarget()
 app.classList.toggle('fitted',fitted)
 if(fitted){
  // Tout ce qui répète la toile ou relève des outils passe après les indices.
  const extras=document.createElement('div')
  extras.className='extras'
  // Le calque des esquisses et le prélèvement des vases sont des aides, pas des indices.
  if(['portrait','signature'].includes(t.mode)){
   for(const el of panel.querySelectorAll(':scope > :is(.chips,.sources,.chips + small,.chips + small + .proofBook)'))extras.append(el)
   const label=panel.querySelector(':scope > .paintRules + b')
   if(label)extras.prepend(label)
  }
  extras.append(...panel.querySelectorAll(':scope > :is(.switch,.shelfGrid,.recap,.rays,.controls,.altPaint,.secondary,.traceToggle,.desk)'))
  panel.append(extras)
 }
 if(!room&&!draftPaint){
  dock.insertAdjacentHTML('afterbegin',hopButton(-1))
  dock.insertAdjacentHTML('beforeend',hopButton(1))
 }
 dock.classList.toggle('hops',!!dock.querySelector('.hop'))
 main.append(band,dock)
 if(band.children.length&&(!changed||band.classList.contains('studioBand'))){
  band.scrollLeft=old
  const active=band.querySelector             ('.chosen,.sel,.lit')
  if(active&&band.scrollWidth>band.clientWidth){
   const b=active.getBoundingClientRect(),r=band.getBoundingClientRect()
   if(b.left<r.left||b.right>r.right)band.scrollLeft+=(b.left-r.left-(r.width-b.width)/2)*band.offsetWidth/r.width
  }
 }
 const box=phoneTarget()
 const aspect=box?Math.max(.63,Math.min(1.3,box[3]/box[2]+.12)):1.3
 app.style.setProperty('--drawing',aspect*100+'vw')
 const needsFit=changed||(!reading&&fitted&&(t?.kind==='verdict'||fileIndex>=0&&painting().step===2)&&panel.dataset.proof!==String(fileIndex>=0?evidenceTab:sealPage()))
 if(needsFit){
  panel.dataset.proof=String(fileIndex>=0?painting().step===2?evidenceTab:-1:t?.kind==='verdict'?sealPage():-1)
  fitPhone()
 }
 if(needsFit&&box)framePhone()
 else camera(a.camera)
}
// Partage la hauteur entre le dessin et les indices : le dessin cède d’abord la
// place superflue, puis le texte se resserre (14 px, 13 px en dernier recours).
function fitPhone(){
 app.style.removeProperty('--fit')
 app.dataset.density='0'
 const box=phoneTarget(),panel=byId('panel')
 if(!box||!app.classList.contains('fitted')||innerWidth>innerHeight)return
 const main=app.querySelector             ('main') ,extras=panel.querySelector             ('.extras') 
 const scale=Number(document.documentElement.style.getPropertyValue('--ui-scale'))||1
 const bars=()=>['.phoneTop','.phonePots','.phoneDock'].reduce((sum,k)=>sum+(main.querySelector             (k)?.offsetHeight||0),0)
 const width=main.clientWidth,shape=box[3]/box[2]
 const ideal=Math.min(width*Math.max(.63,Math.min(1.3,shape+.12)),innerHeight*.6)
 let least=Math.max(130*scale,Math.min(width*shape+8,width*.5,innerHeight*.32))
 const steady=fileIndex>=0&&painting().step===2
 if(steady&&fileIndex===2)least*=.72
 const good=steady?least:Math.max(least,Math.min(ideal*.7,width*shape))
 const wasReading=reading
 app.classList.remove('reading')
 extras.style.display='none';panel.style.height='auto';panel.style.maxHeight='none'
 let height=0
 for(const density of steady?['2','3']:['0','1','2','3']){
  app.dataset.density=density
  height=main.clientHeight-(bars()+panel.offsetHeight)*scale
  if(height>=(density<'2'?good:least))break
 }
 // Trop de texte pour un seul écran (le coffre) : garder une lecture confortable.
 if(least-height>200*scale){app.dataset.density='1';height=ideal*.7}
 extras.style.display=panel.style.height=panel.style.maxHeight=''
 app.classList.toggle('reading',wasReading)
 app.style.setProperty('--fit',Math.floor(steady?least:Math.max(least,Math.min(ideal,height)))+'px')
}

// guides
// Les exemples sont de petites situations indépendantes. Ils ne lisent jamais la cible.
const lessons={
 lamp:['Peindre un numéro','X + Y = 3 | X •1   Y •2','Chaque pot porte un numéro. Si X et Y font 3 et que X est plus petit, peins X avec le pot 1 et Y avec le pot 2.'],
 books:['Comparer deux rangées','•1 •2 •3 | •2 ? ?','Une couleur ne revient ni dans une même collection, ni au même rang dans une autre. Ici, la place sous Ciel ne peut donc pas être Ciel.'],
 pins:['Lire une position','•3 •1 •2','Sauge est à gauche de Ciel, sans le toucher. Sauge et Fraise sont côte à côte. Choisis un pot, puis touche une broche.'],
 chest:['Compter sur une couleur','•1 ★   •2 ★   •1 ★','Deux étoiles ont un fond Fraise. Choisis le pot 2 et touche l’encoche étoile. Le chiffre du pot indique combien de motifs tu as comptés.'],
 clock:['Un saut sur le cadran','3 h •4 +'+hours[4]+' h → '+(3+hours[4])+' h','Un pot de 5 h peint cinq intervalles du cadran. Depuis 3 h, son arc se termine à 8 h. Survoler 5 h est permis.'],
 orbits:['Comparer deux lignes','X Y   •3 •4 | X Z   •2 •3','La planète X figure sur les deux lignes. Seule Sauge figure dans les deux palettes.'],
 lights:['Deux lumières à la fois','X ⎯ •1 ⎯ Y | •1 + •2 → •5','Le fil Fraise relie X et Y. Si un fil Ciel arrive aussi en Y, Y devient Lilas. Les croisements entre fils ne mélangent rien.'],
 vials:['Une rangée, une fois chaque teinte','•4 •1 ? •3 → •2','Si une rangée doit réunir Miel, Sauge, Ciel et Fraise, il manque Ciel. Vérifie aussi la colonne.'],
 trace:['Reconnaître un secteur','① ① ② | ① ② ② | ③ ③ ③','Les trois cases ① forment un L. Elles sont dans le même secteur, même sur deux lignes différentes. Les grandes lettres en haut indiquent les colonnes.'],
 verdict:['Lentilles en boucle','3 → 4 → 1 → 2 | •2 ↔ •6','Si le départ était en C, la fiole irait en 3. Si cette fiole est Ciel, sa lentille reçoit Pêche. Les deux couleurs forment une paire.'],
 owner:['Placer une personne','Léa •1   ·   Noé •2 | X •1   Y •2','Si Noé doit être juste après Léa, leurs deux couleurs se touchent. Sélectionne une personne puis peins son emplacement.'],
 mix:['Superposer deux filtres','•4 + •2 → •3 | •3 − •2 → •4','Sur une même lampe, pose deux filtres différents. Repasse un filtre pour le retirer.'],
 tickets:['Raccorder deux morceaux','•2 → •4    •4 → •1 | •2 → •4 → •1','Les deux bouts Miel se superposent sur un seul siège. Deux billets occupent donc trois sièges.'],
 fold:['Deux tissus liés','•1  •4  •1 | ↓     ↓     · | •4  ○  •1','Actionne la première corde. Le premier tissu passe à Miel, le deuxième revient au blanc et le troisième reste en place.'],
 stars:['Le rail du miroir','•1 •4 •2  →  •2 •4 •1 | ↻ 1    •1 •2 •4','Le miroir inverse les trois teintes. Une poussée vers la droite ramène celle du bout à gauche.'],
 final:['Une colonne par artiste','X   ·   Y   ·   Z | •4   •2   •4','X et Z partagent une lumière. Si X est la victime, prends la couleur du masque de Z pour la caisse du piano.'],
 wheel:['Suivre les flèches','•6 → •4 → •3','Deux pas après Pêche, tu arrives à Sauge. Pour reculer, remonte les flèches.'],
 glass:['Deux formes voisines','▣ ▣    ✓   | ◇   ◇   ×','Deux vitres voisines ont un bord commun. Un simple point de contact ne suffit pas.'],
 rope:['Un poteau commun','•4 ━ •2 ━ •1 | •3     •5','Une boule Ciel entre Miel et Fraise crée un cordon Sauge et un cordon Lilas.'],
 negative:['Traverser la roue','•4 → •3 → •2 → •5','Trois pas suffisent pour atteindre le côté opposé. Miel devient Lilas.'],
 turn:['Faire pivoter les repères','X    Y       ↻       W    X | W    Z                Z    Y','Après un quart de tour, le repère du haut gauche arrive en haut à droite. Applique ensuite le changement de couleur.'],
 portrait:['Un essai sur trois zones','Modèle   •1 •4 •2 | Essai   •1 •2 •3','Fraise est bien placée. Ciel est présente ailleurs. Sauge est absente. Le relevé indique donc 1 bien placée et 1 mal placée.'],
 signature:['Lire les bons motifs','Vitrail   ◆  ★  ♥ | Vases   ♥  ◆  ★','Si tu cherches le cœur et le losange, relève le cœur en premier sur les vases, même si les vitres sont inversées.'],
 luggage:['Compter les exemplaires','•3 •4 •3 ? | •4 •4   •3 •3','Si tu dois avoir deux Miel et deux Sauge, le dernier bagage sera Miel. Vérifie ensuite les indices de position.'],
 round:['Faire un saut','8 h   •4   →   6 h','Sur une case Miel, recule de deux heures. La pastille d’arrivée indique le saut suivant.'],
 calls:['Comprendre un mensonge','X •1    « Y ment »    Y •2','La phrase de X est fausse. Y dit donc vrai. Chaque phrase doit être cohérente avec la couleur du témoin.'],
 landscape:['Observer les bords','•3 │ •1 │ •3','Deux surfaces séparées peuvent avoir la même teinte. Deux surfaces qui partagent un bord doivent être différentes.'],
 messenger:['Lire une empreinte','Arrêt •4   Voix •1   →   •5','Si la voix ment, la vraie trace est à l’opposé de la couleur du trajet. Ici, Miel devient Lilas.'],
 seal:['Suivre un numéro','Clé X · 8    →    Valise 8 •2','Utilise le numéro comme lien. Dans cet exemple, c’est la valise qui fournit la peinture.'],
 decode:['Rayer un innocent','Plaque •2    ≠    Appel X •1','Si la plaque est Ciel, barre chaque fiche où la colonne Appel indique Fraise. Répète le tri avec les deux étoiles.']
}
function lessonId(){
 const t=liveStage()
 if(!t)return ''
 if(fileIndex<0&&!l.lock)return t.kind==='verdict'?salonMissing(a).length?'':'chest':lessons[t.id]?t.id:''
 if(fileIndex<0)return t.id
 if(t.mode==='paint')return fileIndex===1?'glass':'luggage'
 return fileIndex===2&&t.mode==='clock'?'round':t.mode
}
function showLesson(){
 const [title,diagram,body]=lessons[lessonId()]
 const demo=diagram.split('|').map(line=>'<div>'+line.replace(/•(\d)/g,(_,n)=>'<span aria-label="'+hue(+n)+'">'+bubble(+n)+'</span>')+'</div>').join('')
 fileDialog('Comment jouer ?', '<section class="littleLesson"><small>Exemple indépendant</small><h3>'+title+'</h3><div class="paperDemo">'+demo+'</div><p>'+body+'</p>'+btn('close','À mes pinceaux','primary')+'</section>')
}
function prepareLesson(panel            ){
 if(!panel.querySelector('[data-a="help"]')||!lessonId())return
 const target=panel.querySelector('p.prompt')||panel.querySelector(':scope > p:not([role])')
 if(target)target.insertAdjacentHTML('afterbegin',btn('lesson','Comment jouer ?','learnPaint'))
}

// instruments
// Instruments manipulables. Ils relisent la peinture sans toucher aux solutions.
let dialStart=0,paintPointer=0
function wireDiagram(s     ){
 const v=atLab(s,a),pig=selectedInk()
 // Deux attaches distinctes par fil. Les étiquettes sont rendues au-dessus de tous les fils.
 const links=screens.map(([color,pair],j)=>{
  const y=[222,281,340][[1,4,2].indexOf(color)]
  const x=[728,600,856,530,795,660,690,871][j]
  const on=v[j]==='1',muted=pig>0&&pig!==color&&!on
  const path=join([...pair],(c,i)=>{
   const z=zone('N'+(1+letters5.indexOf(c))),end=z.x+(j%3-1)*11,top=z.y-48
   return 'M'+(x+(i?32:-32))+' '+y+' Q'+end+' '+(y+6)+' '+end+' '+top
  })
  return {x,y,path,color,pair,on,j,muted}
 })
 const cords=join(links,({path,color,j,on,muted})=>paintCommand('thread:'+j,
  '<g opacity="'+(muted?.36:1)+'" fill="none" stroke-linecap="round"><path d="'+path+'" stroke="#49382d" stroke-width="'+(on?12:7)+'"/><path d="'+path+'" stroke="'+dryInk(color)+'" stroke-width="'+(on?8:4)+'" '+(on?'':'stroke-dasharray="6 6"')+'/></g>'))
 return cords+join(links,({x,y,color,pair,on,j,muted})=>paintCommand('thread:'+j,
  '<rect x="'+(x-43)+'" y="'+(y-24)+'" width="86" height="48" rx="18" stroke="#483129" stroke-width="3" fill="'+(on?dryInk(color):'#fff9e9')+'"/>'+
  (on?'':dotInk(x-28,y,color,10))+textMark(x+(on?0:10),y,pair+(on?'✓':''),23)))
}
function wireBoard(s     ){
 const v=atLab(s,a),pig=selectedInk()
 return '<b>Modèle à obtenir</b>'+labRow([6,4,3,5,1])+
 '<div class="threadTray">'+join([1,4,2],n=>'<div class="'+(n===pig?'hot':'')+'"><b>'+bubble(n)+hue(n)+'</b><div>'+join(screens,([c,pair],j)=>c!==n?'':btn('thread:'+j,pair,v[j]==='1'?'woven':'',false,(v[j]==='1'?'Retirer':'Peindre')+' le fil '+hue(c)+' '+pair))+'</div></div>')+'</div>'+
 '<small>Même couleur deux fois → elle reste pure. Trois couleurs → Nuit.</small>'+mixStrip()
}
function mixStrip(){
 return '<div class="mixStrip">'+join([[1,4],[4,2],[2,1]],([x,y])=>'<span>'+bubble(x)+'+'+bubble(y)+'='+bubble(blend(x,y))+'<b>'+hue(blend(x,y))+'</b></span>')+'</div>'
}
function lensDialArt(){
 const x=590,y=699
 return '<circle cx="590" cy="699" r="115" fill="#faf0d7" stroke="#754329" stroke-width="7"/>'+
 join(range(4),i=>{
  const r=i*Math.PI/2,key=(i+7-dialStart)%4
  return '<g transform="translate('+(x+Math.sin(r)*78)+' '+(y-Math.cos(r)*78)+')">'+dotInk(0,0,a.colors[l.lock[key]],31)+
  '<g transform="translate(-18 -18) scale(.72)">'+pic(paths[key]).replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</g>'+textMark(33,-12,String(i+1),22)+'</g>'
 })+paintCommand('dial',dotInk(x,y,4,42,'↻'))
}
function pullCords(p         ){
 const goal=liveStage().target
 const row=(name,values)=>'<b>'+name+'</b>'+join(values,(n,i)=>'<span class="'+(name==='Maintenant'&&n===goal[i]?'match':'')+'" title="Pan '+(i+1)+' · '+(n?hue(n):'blanc')+'">'+bubble(n)+'</span>')
 return '<div class="clothRows"><b>Pan</b>'+join(goal,(_,i)=>'<b>'+(i+1)+'</b>')+row('Maintenant',p)+row('Objectif',goal)+'</div><div class="pulls">'+join(knots(p),(count,i)=>{
  const next=playInk(p,i,0,'fold'),k=(i+1)%5
  return btn('touch:f'+i,'<b>'+letters5[i]+'</b><small class="pullsOn">pans '+(i+1)+' et '+(k+1)+'</small><span>→'+bubble(next[i])+bubble(next[k])+'</span><small>'+['○ ○','● ○','● ●'][count]+'</small>','pullCord',false,'Corde '+letters5[i]+' · pans '+(i+1)+' et '+(k+1)+' · après la traction '+[next[i],next[k]].map(x=>x?hue(x):'blanc').join(' et '))
 })+'</div><small>La flèche → annonce les deux pans après la traction. Chaque traction fait un nœud ●. À la troisième, la corde revient à zéro.</small>'
}
function curtainArt(p         ){
 return join(knots(p),(n,i)=>{
  const x=[68,207,425,793,932][i],y=[387,139,145,139,387][i]
  return paintCommand('touch:f'+i,'<g transform="translate('+x+' '+y+')"><path d="M0 -42 V58" stroke="#80512f" stroke-width="14"/><path d="M0 -42 V58" stroke="#efd196" stroke-width="7" stroke-dasharray="7 3"/><path d="M0 37Q-30 47 -39 106Q0 130 39 106Q30 47 0 37" fill="#f3c76f" stroke="#653928" stroke-width="5"/>'+dotInk(0,0,n?4:0,13)+dotInk(0,29,n>1?4:0,13)+textMark(0,84,letters5[i],34)+'<rect x="-47" y="-35" width="94" height="155" rx="30" fill="transparent" opacity="0"/></g>')
 })
}
function mirrorRail(c           ){
 return '<div class="swatchRows"><div>Rampe '+join(c[1],(n,i)=>bubble(n))+'</div></div>'+
 '<div class="mirrorRail">'+btn('slideBack','←','',false,'Reculer le miroir')+join(range(5),i=>'<span>'+bubble(c[0][(4-i+shadowSlide)%5])+String(i+1)+'</span>')+btn('slide','→','',false,'Décaler le miroir')+'</div><small>Miroir · '+shadowSlide+' cran'+(shadowSlide>1?'s':'')+' vers la droite</small>'
}
function colorCompass(){
 const selected=disc[paintPointer]
 return '<div class="compass"><div class="paintDisk">'+join(disc,(n,i)=>{
  const ang=i*Math.PI/3
  return '<span style="left:'+(50+35*Math.sin(ang))+'%;top:'+(50-35*Math.cos(ang))+'%">'+btn('orient:'+i,bubble(n),i===paintPointer?'north':'',false,hue(n))+'</span>'
 })+'<b>↻</b></div><div><b>'+hue(selected)+'</b><div>'+btn('stride:-1','↶ −1','',false,'Reculer d’une couleur')+btn('stride:1','+1 ↷','',false,'Avancer d’une couleur')+'</div>'+btn('color:'+selected,'Peindre','secondary')+'</div></div>'
}
function instrumentAction(op       ,v       ){
 if(op==='dial')dialStart=(dialStart+1)%4
 else if(op==='slideBack')shadowSlide=(shadowSlide+4)%5
 else if(op==='orient')paintPointer=+v
 else if(op==='stride')paintPointer=(paintPointer+6+Number(v))%6
 else return false
 refreshDesk()
 return true
}

// enquete
// Les cartes de recoupement ne consultent que les calques du profil actif.
// L’onglet affiche les observations utiles. Il ne valide ni ne remplit une couleur.
let evidenceTab=0
const crossStages=['final','signature','messenger','seal','decode']
const printIcon=(n       )=>'<svg class="paw" viewBox="0 0 46 44" fill="'+dryInk(n)+'" stroke="#674130" stroke-width="1.8" aria-hidden="true"><ellipse cx="7" cy="17" rx="4.6" ry="6.4" transform="rotate(-23 7 17)"/><ellipse cx="17" cy="9" rx="5" ry="7"/><ellipse cx="30" cy="9" rx="5" ry="7"/><ellipse cx="39" cy="17" rx="4.6" ry="6.4" transform="rotate(23 39 17)"/><path d="M23 18C17 18 15 24 11 28C3 38 13 43 19 40Q23 38 27 40C34 43 43 37 35 28C31 24 29 18 23 18Z"/></svg>'
const keepTrace=(n       )=>n===2?'Vrai':'Faux'
const routeSigns=(c           )=>tickRoute(c[3]).path.map((k,i)=>({hour:dialHours[k],tint:c[3][k],voice:c[4][i],letter:'ABCDEF'[i]}))
function inkTracks(t,g){
 const c=g.layers
 return '<div class="footpath">'+join(routeSigns(c),({hour,tint,voice,letter},i)=>{
  const n=c[7][i],name=t.keys[i]
  return btn('touch:i'+i,'<span>'+hour+' '+bubble(tint)+'</span><span>'+letter+' '+bubble(voice)+' '+keepTrace(voice)+'</span>'+printIcon(n)+'<b>'+name+'</b>',lastTouch==='i'+i||pickZone==='i'+i?'traced':'',false,letter+' · '+hour+' '+hue(tint)+' · '+keepTrace(voice)+' · '+name+' · '+(n?hue(n):'à peindre'))
 })+'</div><div class="opposites"><b>Opposés</b>'+join(range(3),k=>'<span>'+bubble(disc[k])+' ↔ '+bubble(disc[k+3])+'</span>')+'</div>'
}
function evidenceRow(label,values,keys=[]){
 return '<div class="inkSource"><b>'+label+'</b><div>'+join(values,(n,i)=>'<span>'+bubble(n)+String(keys[i]??(i+1))+'</span>')+'</div></div>'
}
function crossPanel(t,g){
 const c=g.layers,mode=t.mode
 if(mode==='messenger')return '<div class="testimony"><span>'+bubble(2)+'Vrai · copie</span><span>'+bubble(1)+'Faux · inverse</span></div><small>Pars de la couleur de l’heure. Gauche et droite sont celles de l’image.</small>'+inkTracks(t,g)
 if(g.step===2)return conclusionTabs(t,g)
 const k=evidenceTab,labels=t.keys
 const tabs='<div class="tabsInk">'+join(labels,(key,i)=>btn('evidenceTab:'+i,bubble(c[g.step][i])+key,i===k?'opened':'',false,key+' · Voir les preuves'))+'</div>'
 let clue=t.rules[k],body=''
 if(mode==='seal'){
  const letters=[...'ABCDEF'],t0=chapters[2][5].keys
  if(k===0)body=evidenceRow('Clés',c[0],c[0].map((n,i)=>(i+1)+' '+file().cast[pigments.indexOf(n)]))+evidenceRow('Valises',c[1])
  if(k===1)body=evidenceRow('Chat',c[7],letters)
  if(k===2)body=evidenceRow('Appels',c[4],letters)+evidenceRow('Fenêtre',c[5],t0.map((key,i)=>(i+1)+' '+key))
 }
 const allRules='<div class="overviewRules">'+join(labels,(label,i)=>{
  const rule=t.rules[i]
  return '<p class="'+(k===i?'focusRule':'')+'">'+(mode==='seal'?'<b>'+label+' · </b>':'')+rule+'</p>'
 })+'</div>'
 return allRules+tabs+'<div class="leadCard"><p>'+clue+'</p>'+body+'</div>'
}
function trackDrawing(c           ){
 // Les traces suivent la ronde. Le dessin du chat reste accessible au pinceau.
 return join(c[7],(n,i)=>{
  const x=704+i*48,y=i%2?562:542
  return paintCommand('touch:i'+i,'<g transform="translate('+x+' '+y+')"><circle r="23" fill="#ffefce" stroke="#734132" stroke-width="2"/><g transform="translate(-17 -17) scale(.74)">'+printIcon(n).replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</g>'+textMark(0,7,'ABCDEF'[i],15)+'</g>')
 })
}

// carnet
// Repères de lecture temporaires. Aucun de ces états ne fait partie du profil.
let lastHour=0,sector=0
function drawHand(hour       ){
 const animate=lastHour!==hour&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 const turn=animate?'<animateTransform attributeName="transform" type="rotate" from="'+lastHour*30+'" to="'+hour*30+'" dur=".48s" fill="freeze"/>':''
 lastHour=hour
 return '<g transform="translate(210 603)" pointer-events="none"><g transform="rotate('+hour*30+')">'+turn+
 '<path d="M-5 24 L-4 -113 L-14 -110 L0 -146 L14 -110 L4 -113 L5 24 Z" fill="#453026" stroke="#fff4d8" stroke-width="2.5"/><path d="M0 -28V-112" stroke="#e8a741" stroke-width="2"/></g><circle r="11" fill="#fed18c" stroke="#453026" stroke-width="4"/></g>'
}
function clockSteps(v       ){
 const t=stops(v),pos=t.at(-1)||0
 const pending=v.slice(t.length).replaceAll('0','').length
 const math=t.length?(t.at(-2)||0)+' + '+hours[+v[t.length-1]]+' = '+pos+' h':'Minuit'
 const state=t.length===4?'Tour terminé':(pending?'En attente de ':'À peindre · ')+letters5[t.length]
 return '<div class="timeTrack" role="status"><strong>Aiguille · '+math+' &nbsp; ↻ &nbsp; '+state+'</strong><div>'+join(range(4),i=>{
  const n=+v[i],at=t[i]
  return btn('dab:H'+(i+1),letters5[i]+(n?' +'+hours[n]+' h':'')+'<b>'+(at===undefined?(n?'En attente':'—'):at+' h')+'</b>',i===t.length?'nextStop':at===5?'badStop':'',false,'Saut '+letters5[i]+' · '+(n?hue(n):'à peindre'))
 })+'</div><small>'+[4,7].map(h=>(t.includes(h)?'✓ ':'○ ')+h+' h').join('　')+'　× 5 h　·　Touche A à D pour corriger</small></div>'
}
function eclipseCards(){
 return '<div class="eclipses">'+join(eclipses,([ids,tones],i)=>{
  const on=line===i||duo===i
  return btn('eclipse:'+i,'<b>'+[...ids].join(' · ')+'</b>'+join([...tones],n=>'<span>'+bubble(+n)+hue(+n)+'</span>'),on?'lit':'')
   .replace('<button','<button aria-pressed="'+on+'"')
 })+'</div><small>Touche une ligne pour voir ses couleurs sous les planètes. Touche une autre ligne pour les comparer.</small>'
}
function glassNotes(s     ,v       ){
 const count=[...traces].filter((n,i)=>+n&&v[i]===n).length
 return '<strong role="status">Points recopiés · '+count+' / 5</strong><div class="traces"><b></b><b>A</b><b>B</b><b>C</b><b>D</b>'+join(['Haut','Milieu','Bas'],(h,r)=>'<b>'+h+'</b>'+join([...traces.slice(r*4,r*4+4)],(n,k)=>{
  const pen=+v[4*r+k],ref=+n
  const sample=ref||pen,ok=ref&&ref===pen
  const label=h+' de '+letters5[k]+(ref?' · point '+hue(ref):'')+' · '+(pen?hue(pen):'vierge')
  return btn('dab:'+s.zones[4*r+k],sample?bubble(sample)+(ref?hue(ref):''):'·',ok?'copied':'',false,label)
 }))+'</div>'
}
function sectorPicker(){
 return '<div class="sectorPicker"><b>Voir le secteur</b>'+join(range(5),i=>btn('sector:'+(i+1),String(i+1),sector===i+1?'on':'',false,'Secteur '+(i+1)).replace('<button','<button aria-pressed="'+(sector===i+1)+'"'))+'</div>'
}
function sectorBadge(n       ){
 const active=sector===n
 return '<g pointer-events="none" stroke="none">'+(active?'<rect x="3" y="3" width="58" height="58" fill="#e9ac28" fill-opacity=".26" stroke="#c57a18" stroke-width="2" rx="6"/>':'')+
 '<circle data-sector-key="" pointer-events="all" cursor="pointer" cx="14" cy="14" r="11" fill="'+(active?'#885119':sectorEdge[n-1])+'"/><text x="14" y="20" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="17" fill="'+'white'+'">'+n+'</text></g>'
}
// Attribution des cartouches du dessin source. Les calques de l’énigme active restent intacts.
function legendOwner(node               ){
 if(fileIndex<0)return node.closest('[data-object]')?.getAttribute('data-object')
 const track=node.dataset.track||node.closest('[data-part]')?.getAttribute('data-part')?.[0]
 return track?String(tracks.indexOf(track)):null
}
function scopeDrawing(){
 const svg=art(),step=fileIndex<0?a.active:String(painting().step)
 const overview=full||['room','decor','9','-1'].includes(step)
 for(const node of svg.querySelectorAll                ('text')){
  if(node.closest('#overlay,defs,#ambience'))continue
  const owner=legendOwner(node)
  if(owner)node.style.visibility=overview||owner===step?'':'hidden'
 }
 if((fileIndex>=0||l.lock)&&!svg.querySelector('.pencilGrain')){
  // Traits de mine indépendants de la logique et des zones tactiles.
  const strokes=join(range(64),i=>{
   const x=i*73%137,y=i*i*41%113,w=5+i*7%26
   return '<path d="M'+x+' '+y+'q'+(-w/2)+' '+(w*.39+i%3)+' '+(-w)+' '+(w*.88)+'" stroke="'+(i%3?'#fff5ce':'#6d3925')+'" stroke-width="'+(.6+i%4*.39)+'"/>'
  })
  svg.querySelector('#ambience')?.insertAdjacentHTML('beforebegin','<g pointer-events="none" class="pencilGrain" opacity=".105" stroke="none"><defs><pattern id="crayon25" width="137" height="113" patternUnits="userSpaceOnUse" stroke-linecap="round" fill="none">'+strokes+'</pattern></defs><rect width="1000" height="1300" fill="url(#crayon25)"/></g>')
 }
}
// Le titre est une poignée. La position reste dans la fenêtre même après un changement de page.
function moveHints(box                  ){
 let pos              =null,drag              =null
 const place=(x       ,y       )=>{
  const r=box.getBoundingClientRect(),scale=r.width/box.offsetWidth||1
  x=Math.max(0,Math.min(x,innerWidth-r.width))
  y=Math.max(0,Math.min(y,innerHeight-r.height))
  pos=[x,y]
  box.style.setProperty('--hint-x',x/scale+'px')
  box.style.setProperty('--hint-y',y/scale+'px')
 }
 const update=()=>{
  const header=box.querySelector             ('.dlghead')
  const title=header?.querySelector('h2')?.textContent
  const on=!!(box.open&&header&&['Indice','Le raisonnement','La réponse','Une couleur','Comment jouer ?'].includes(title||''))
  box.classList.toggle('floatingHint',on)
  if(!on){pos=drag=null;box.style.removeProperty('--hint-x');box.style.removeProperty('--hint-y');return}
  header .tabIndex=0
  header .title='Déplacer par glissement ou avec les flèches du clavier'
  if(pos)place(pos[0],pos[1])
 }
 new MutationObserver(update).observe(box,{childList:true,attributes:true,attributeFilter:['open']})
 box.addEventListener('pointerdown',e=>{
  const el=e.target           
  if(!e.isPrimary||e.button!==0||!el.closest('.floatingHint .dlghead')||el.closest('button'))return
  const r=box.getBoundingClientRect()
  drag=[e.pointerId,e.clientX-r.left,e.clientY-r.top]
  box.setPointerCapture(e.pointerId)
  e.preventDefault()
 })
 box.addEventListener('pointermove',e=>{
  if(drag&&drag[0]===e.pointerId)place(e.clientX-drag[1],e.clientY-drag[2])
 })
 box.addEventListener('lostpointercapture',()=>{drag=null})
 box.addEventListener('keydown',e=>{
  if(!(e.target           ).matches('.floatingHint .dlghead')||!/^Arrow/.test(e.key))return
  e.preventDefault()
  const r=box.getBoundingClientRect()
  place(r.left+36*(Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft')),r.top+36*(Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp')))
 })
 window.addEventListener('resize',()=>{if(pos)place(pos[0],pos[1])})
}

// parcours
// Les seules données persistantes restent les pigments des quatre sauts.
const sectorPaper=['#fff1c6','#dff0f7','#f7dad5','#e2f0d7','#ebe1f8']
const sectorEdge=['#885020','#245775','#963c42','#315c37','#604988']
function dialPath(times         ,i       ){
 const tip=(h       )=>[210+145*Math.sin(h*Math.PI/6),603-145*Math.cos(h*Math.PI/6)].join(' ')
 return times[i]?'M210 603L'+tip(times[i-1]||0)+'A145 145 0 0 1 '+tip(times[i])+'Z':'M210 603'
}
function dialSectors(svg              ,v       ){
 const times=stops(v)
 for(let i=0;i<4;i++){
  const path=svg.querySelector('[data-zone="H'+(i+1)+'"]') 
  path.setAttribute('d',dialPath(times,i))
  path.setAttribute('stroke-width',times[i]?'4':'0')
 }
}

// verdicts
// Les dernières déductions utilisent uniquement les preuves déjà peintes.
let casePage=-1
const sealPage=()=>casePage<0?Number(!a.digits.includes(0)):casePage
const inkWord=(n       )=>'<span class="inkWord">'+bubble(n)+hue(n)+'</span>'
function salonFinal(){
 const missing=salonMissing(a)
 if(missing.length)return '<div class="need"><b>Indices à réunir</b>'+join(missing,id=>trail(step(id).object,true))+'</div>'
 const page=sealPage(),symbols=litSigns(l.orderMarks,a.colors)
 const tabs='<div class="caseTabs">'+join(['Le code','Le coupable'],(name,i)=>btn('dossier:'+i,(i+1)+' · '+name+(!i&&!a.digits.includes(0)?' : '+a.digits.join('-'):''),i===page?'opened':''))+'</div>'
 const code='<div class="codeBook"><b>La lampe donne l’ordre des motifs.</b><div class="motifOrder">'+join(symbols,({mark,key},i)=>'<span>'+(i?'→ ':'')+signRune['ABC'.indexOf(key)]+' '+mark+'</span>')+'</div>'+
 '<div class="codeWork"><div class="tinyQuilt">'+join(range(25),i=>{
  const id='P'+(Math.floor(i/5)+1)+(1+i%5),idx=l.orderMarks.findIndex(m=>l.marks[m].includes(id))
  return '<span style="background:'+dryInk(a.colors[id])+'" title="'+zone(id).label+' · '+hue(a.colors[id])+'">'+(idx<0?'':signRune[idx])+'</span>'
 })+'</div><div><b>Sur les cases Fraise</b><p>Compte chaque motif. Ignore les cases bleues. Garde l’ordre de la lampe pour remplir les trois encoches.</p>'+btn('quilt','Agrandir la mosaïque','secondary')+'</div></div>'+
 (has('code')?'<b>Code déjà peint · '+a.digits.join('')+'</b>':'<small>Choisis un nombre puis touche son emplacement sur le coffre.</small><div class="numberPots">'+join(range(5),i=>btn('countPot:'+(i+1),bubble(i+1,i+1),toolMode==='count'+(i+1)?'on':'',false,'Peindre le nombre '+(i+1)))+'</div><div class="notchKeys">'+join(symbols,(_,i)=>btn('notch:'+i,['1re','2e','3e'][i]+' encoche · '+(a.digits[i]||'?'),pickZone==='notch'+i?'on':''))+'</div>')+'</div>'
 const seat='<div class="sealBook"><b>Une caméra a filmé la main qui versait le poison. Elle portait un bracelet.</b><p>Cherche Céleste (C) sur le vitrail. Le numéro de son panneau est la place du coupable à table.</p>'+
 '<div class="codeWork"><div class="tinyGlass">'+join(range(16),k=>{
  const who=a.prints.indexOf(k),plan=scene(l.mural),side=(on,name)=>on?'border-'+name+'-width:3px;':''
  return '<span style="'+side(k%4&&plan.room(k)!==plan.room(k-1),'left')+side(k>3&&plan.room(k)!==plan.room(k-4),'top')+(who<0?'':'background:'+dryInk(l.mural.inks[who]))+'"><small>'+(plan.room(k)+1)+'</small>'+(who<0?'':l.mural.cast[who][0])+'</span>'
 })+'</div>'+
 '<div class="witness">'+join(l.seats,(n,i)=>'<span>Place '+(i+1)+inkWord(n)+'</span>')+'</div></div>'+
 '<p>Choisis le bracelet de cette place, puis la personne qui porte la broche assortie.</p>'+
 '<div class="waxRow">'+join([1,2,3],n=>btn('wax:'+n,inkWord(n),braceletInks[a.proof-1]===n?'on':''))+'</div>'+
 '<div class="waxRow">'+join(l.names,(name,i)=>btn('who:'+(i+1),bubble(a.colors['D'+(i+1)])+name,a.who===i+1?'on':''))+'</div></div>'
 return '<section class="twoProofs phase'+page+'">'+tabs+code+seat+validation(step('verdict'))+'</section>'
}
function lensGuide(textMode        ){
 const coord=scene(l.mural).xy(a.prints[4])
 const ring='<section class="starLens"><div class="lensTurn"><b>1 · Comète en '+coord+'</b>'+btn('dial','↻ Tourner','secondary',false,'Tourner les quatre objets')+'</div>'+(scene(l.mural).col(a.prints[4])===dialStart?'<strong class="wheelSet" role="status">✓ La fiole est à la bonne place.</strong>':'')+
 '<p>Place la fiole au numéro de la colonne de la comète. A = 1, B = 2, C = 3, D = 4.</p>'+
 '<div class="turnTable">'+join(range(4),i=>{
  const key=(i+7-dialStart)%4,n=a.colors[l.lock[key]]
  return '<div><b>'+(i+1)+'</b>'+pic(paths[key])+'<small>'+['Saut B','Planète B','Lanterne C','Fiole A ↑'][key]+'</small>'+inkWord(n)+'</div>'
 })+'</div><b>2 · Peins les lentilles 1 à 4.</b><p>Ces paires sont aussi tes pots. Pour chaque objet, prends la couleur à l’autre bout de sa flèche et peins la lentille de même numéro.</p>'+
 '<div class="mirrorPairs">'+join(range(3),i=>'<div>'+[spectrum[i],spectrum[i+3]].map(n=>btn('pigment:'+n,inkWord(n),selectedInk()===n?'on':'')).join('<span aria-hidden="true">↔</span>')+'</div>')+'</div></section>'
 const list='<div class="rays">'+join(a.digits,(n,i)=>btn('lens:'+i,'Lentille '+(i+1)+' · '+(n?hue(n):'Vierge')))+'</div>'
 return ring+list+'<div class="row controls">'+btn('pigment:0',icon('erase')+'Gomme',selectedInk()===0?'sel':'')+btn('undo',icon('undo')+'Annuler','secondary',!historyStack.length)+'</div>'
}
const endActions=[
 'Le coupable partageait la lumière de Victor. Retrouve son masque en peignant les trois parties du piano.',
 'Le voleur a laissé sa signature dans deux vases. Peins les quatre zones du tableau central pour l’identifier.',
 'Trouve le voleur. Touche une ligne pour barrer un innocent, puis recopie les couleurs de la dernière fiche.'
]
const endRules=[
 ['Compte tous les nœuds pleins ● des cinq cordes. Le total est le numéro de l’étoile dont tu dois copier la couleur.',
  'Trouve l’autre artiste éclairé comme Victor. Peins la caisse de la couleur du masque de cet artiste.',
  'Retrouve Victor dans la liste. Peins la banquette de la couleur de son siège.'],
 ['Copie la couleur du ciel du petit paysage de gauche.',
  'Reconnais la signature du voleur en trois étapes.',
  'Copie la couleur de la rose du coin inférieur droit du cadre.',
  'Copie la couleur du fond derrière le personnage du portrait.'],
 ['Copie la couleur de la clé du voleur sur le registre.',
  'Copie la couleur de son appel sur la plume.',
  'Copie la couleur de sa valise sur la sonnette.']
]
const finalTags=[['I','II','III'],['1','2','3','4'],['I','II','III']]
function conclusionTabs(t,g){
 const k=evidenceTab,j=fileIndex,labels=t.keys
 const tabs='<div class="tabsInk conclusionTabs">'+join(labels,(key,i)=>btn('evidenceTab:'+i,'<b>'+finalTags[j][i]+' · '+key+'</b>'+bubble(g.layers[2][i]),i===k?'opened':'',false,key+' · Voir les indices').replace('<button','<button aria-pressed="'+(k===i)+'"'))+'</div>'
 const all='<div class="overviewRules">'+join(labels,(key,i)=>'<p class="'+(k===i?'focusRule':'')+'"><b>'+key+' · </b>'+endRules[j][i]+'</p>')+'</div>'
 const body=j===0?pianoEvidence(g.layers,k):j===1?signatureEvidence(t,g,k):hotelEvidence(g.layers)
 return all+tabs+'<div class="leadCard endClue"><p>'+endRules[j][k]+'</p>'+body+'</div>'
}
function pianoEvidence(c           ,k       ){
 if(k===0)return '<div class="knotLine"><b>Nœuds</b>'+join(knots(c[4]),(n,i)=>'<span>'+letters5[i]+' '+['○○','●○','●●'][n]+'</span>')+'</div>'+
 '<div class="fiveStars">'+join(c[5],(n,i)=>'<span>★ '+(i+1)+bubble(n)+hue(n)+'</span>')+'</div>'
 const names=c[0].map(n=>file().cast[pigments.indexOf(n)])
 return '<div class="pianoList '+(k===2?'chair':'')+'"><b>Artiste</b>'+(k===1?'<b>Lumière</b><b>Masque</b>':'<b>Siège</b>')+
 join(names,(name,i)=>'<strong>'+name+'</strong>'+(k===1?inkWord(c[1][i])+inkWord(c[0][i]):inkWord(c[3][i])))+'</div>'
}
function signatureEvidence(t,g,k       ){
 const c=g.layers
 if(k!==1){
  const [values,labels]=k===0?[c[4],['Ciel','Soleil','Pic','Colline']]:k===2?[c[5],['↖ Haut G','↗ Haut D','↘ Bas D','↙ Bas G']]:[c[6],['Fond','Cheveux','Visage','Habit']]
  return '<div class="sourceFour">'+join(values,(n,i)=>'<span>'+labels[i]+bubble(n)+hue(n)+'</span>')+'</div>'
 }
 const names=rooms[1].marks,order=[2,4,0,5,1,3]
 const panes=range(6).filter(i=>memoMarks.has('vit'+i)),found=panes.length===2&&panes.every(i=>c[1][i]===c[3][0])
 const vases=proofPair.map(n=>c[0].indexOf(n)),read=vases.length===2&&vases[0]<vases[1]&&vases.every(i=>panes.includes(i))
 const say=text=>'<small role="status">'+text+'</small>'
 const first=found?'<div class="signSource"><b>✓ '+(read?vases:order.filter(i=>panes.includes(i))).map(i=>names[i]).join(read?' puis ':' et ')+'</b>'+(read?'<span class="inkPair">'+join(proofPair,n=>inkWord(n))+'</span>':'')+btn('clearPair','Refaire','secondary')+'</div>':
  '<div class="signSource"><b>1 · Touche les deux vitres de la couleur du poteau 1.</b>'+inkWord(c[3][0])+'</div><div class="sixMarks">'+join(order,i=>btn('pane:'+i,bubble(c[1][i])+names[i],panes.includes(i)?'marked':''))+'</div>'+
  (panes.length===2?say('Ces deux vitres n’ont pas la couleur du poteau 1.'):'')
 if(!found)return first
 const second=read?'':
  '<b>2 · Touche les vases qui portent ces deux motifs, de gauche à droite.</b><div class="sixMarks">'+join(c[0],(n,i)=>btn('proofInk:'+n,bubble(n,proofPair.includes(n)?proofPair.indexOf(n)+1:'')+names[i],proofPair.includes(n)?'marked':''))+'</div>'+
  (proofPair.length===2?say(vases.every(i=>panes.includes(i))?'Ce sont les bons vases. Touche d’abord celui de gauche.':'Vérifie les motifs de ces deux vases.'):'')
 return first+second+(read?'<b>3 · Trouve cette signature dans la liste. Peins la montagne de la couleur du suspect.</b><div class="fiveStars">'+join(signatureCards,([name,x,y,z])=>'<span><b>'+name+'</b><span class="inkPair">'+bubble(x)+bubble(y)+'</span>↓'+bubble(z)+hue(z)+'</span>')+'</div>':'')
}
function hotelEvidence(c           ){
 const [left,plate,right]=c[6]
 return '<div class="hotelList"><div class="hotelHead"><b>Suspect</b>'+
 '<span><b>Clé</b>pas '+bubble(left)+'<small>★ gauche</small></span>'+
 '<span><b>Appel</b>égal à '+bubble(plate)+'<small>plaque</small></span>'+
 '<span><b>Valise</b>'+([2,3,5].includes(right)?'froide':'chaude')+' '+bubble(right)+'<small>★ droite</small></span></div>'+
 join(range(6),i=>{
  const name=file().cast[pigments.indexOf(c[0][i])],off=memoMarks.has('sus'+i)
  return btn('noteOff:sus'+i,'<b>'+(off?'× ':'')+name+'</b>'+bubble(c[0][i])+'<span class="callMark">'+bubble(c[4][i])+'ABCDEF'[i]+'</span>'+bubble(c[1][i]),off?'eliminated':'',false,name+' · clé '+hue(c[0][i])+' · appel '+hue(c[4][i])+' · valise '+hue(c[1][i])).replace('<button','<button aria-pressed="'+off+'"')
 })+'</div><small>L’appel A est celui du porteur de la clé 1, B celui de la clé 2, et ainsi de suite. Familles : Ciel, Sauge, Lilas sont froides. Fraise, Miel, Pêche sont chaudes.</small>'
}
const endTips=[
 [
  ['Les cercles noirs sont les nœuds à compter. Les cercles vides ne comptent pas.','Additionne les nœuds des cinq cordes, même si deux sont sur la même corde. Cherche cette somme dans la rangée des étoiles.'],
  ['Commence dans la colonne Lumière, à la ligne de Victor.','Une autre ligne porte la même lumière. Sur cette ligne, lis la dernière colonne pour savoir quel pot utiliser.'],
  ['Le siège recherché est celui de la victime.','Cherche le nom de Victor et lis la couleur du siège sur la même ligne. Son masque ne sert pas ici.']
 ],
 [
  ['Le petit paysage de gauche est celui du négatif.','Lis la première couleur sous Ciel. Elle a déjà été inversée. Recopie-la telle quelle.'],
  ['Le même motif peut changer de place entre la vitre et le vase.','Les vitres Miel montrent une fleur et une lune. Sur les socles, la lune vient en premier. Touche ces deux vases dans cet ordre, puis cherche leurs deux couleurs dans la liste des signatures.'],
  ['Oriente-toi comme sur le cadre que tu as restauré.','La flèche ↘ indique le coin inférieur droit. Recopie sa rose sans refaire de rotation.'],
  ['Cherche la surface qui entoure le visage du portrait.','Le fond est la première des quatre teintes. Le soleil reprend directement cette couleur.']
 ],
 [
  ['Commence par la plaque centrale et la colonne Appel.','Barre les appels qui diffèrent de la plaque. Écarte ensuite les valises de la mauvaise famille et les clés identiques à l’étoile gauche. Recopie la clé restante.'],
  ['Le registre, la plume et la sonnette appartiennent à une seule ligne.','Sur la fiche restante, la colonne Appel donne la couleur de la plume. Elle doit correspondre à la plaque.'],
  ['Deux couleurs d’une même famille peuvent être différentes.','Regarde la dernière colonne de la fiche retenue. Copie la couleur exacte de sa valise, même si elle diffère de celle de l’étoile droite.']
 ]
]

// app




                                                                  
                                
const app=document.querySelector             ('#app') ,dlg=document.querySelector('dialog') 
moveHints(dlg)
const ico={
 save:'M3 3H17L21 7V21H3ZM7 3V10H16V3M7 21V14H17V21',
 bulb:'M9 18H15M10 21H14M8 15C8 12 5 12 5 8A7 7 0 0 1 19 8C19 12 16 12 16 15Z',
 next:'M9 5L16 12L9 19',
 menu:'M4 6H20M4 12H20M4 18H20',up:'M5 15L12 8L19 15',down:'M5 9L12 16L19 9',
 pipette:'M3 21l4-1L19 8l-3-3L4 17zM12 5l7 7M16 5l2-2q3-2 4 2l-3 3',
 restart:"M4 10a8.5 8.5 0 1 1 1.8 7M4 4v6h6", fit:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6 M8 8h8v8H8z",move:"M12 2V22M2 12H22M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4", 
 gallery:'M3 4h18v16H3z M3 16l5-5 5 5 3-3 5 5 M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0',
 book:'M4 3h15a1 1 0 0 1 1 1v17H5a2 2 0 0 1-2-2V5q0-2 2-2M3 19q0-2 2-2h15M8 3v14M13 3v8l2-2 2 2V3',
 lamp:'M5 13l3-10h8l3 10H5M12 13v7m-5 1h10M7 13v4',
 palette:'M12 2a10 10 0 1 0 0 20q4 0 2-4t3-4q6 1 5-4A10 10 0 0 0 12 2 M6 13h.5M8 8h.5M13 6h.5M17 9h.5',
 brush:'M9 14C8 10 19 1 21 3S16 15 12 16zM9 14C3 13 6 19 2 21Q12 23 12 16',
 list:'M4 5h1M9 5h12M4 12h1m4 0h12M4 19h1m4 0h12',minus:'M5 12h14',plus:'M5 12h14M12 5v14',close:'M5 5l14 14M19 5L5 19',back:'M15 5l-7 7 7 7',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 undo:'M3 10h11a6 6 0 0 1 0 12h-2M9 4l-6 6 6 6',erase:'M3 13L14 2l8 8-11 11H9zM8 8l8 8M9 21h13',
 help:'M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3v.2',
 pin:'M7 3h10l-2 8 4 5H5l4-5zM12 16v6',zoom:'M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0M15 15l6 6',
 check:'M4 13l5 5 11-12',star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z'
}
const icon=(k       )=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ico[k]}"/></svg>`
const logo=`<svg class="logo" viewBox="0 0 64 64" stroke="#483027" stroke-linejoin="round" stroke-width="2.6"><path fill="#f3bc75" d="M22 10C-6 17 0 55 27 58Q43 60 39 48Q37 39 49 41C68 44 60 1 22 10Z"/><ellipse cx="30" cy="38" rx="5" ry="6" fill="#fff5e4"/><g stroke-width="2"><circle cx="13" cy="31" r="5" fill="#ce5a4f"/><circle cx="23" cy="20" r="5" fill="#719bbb"/><circle cx="16" cy="45" r="5" fill="#769879"/><circle cx="30" cy="50" r="4" fill="#ac78a2"/></g><path fill="#bb6442" d="M36 29Q56 -1 60 3T43 35Z"/><path fill="#ffe5b5" d="M36 28l8 7-6 6-7-6Z"/><path fill="#485644" d="M31 35Q25 37 26 44L21 48Q38 50 38 41Z"/></svg>`
const sprig=`<svg viewBox="0 0 90 90" fill="#82906c" stroke="#586b4b" stroke-width="1.7" stroke-linecap="round"><path fill="none" d="M7 82Q33 40 77 17M25 57L31 29M44 40L68 42M18 65L52 64"/><path d="M26 56Q3 32 19 16Q36 28 26 56ZM35 49Q30 19 48 7Q56 28 35 49ZM48 37Q64 6 82 12Q76 29 48 37ZM42 43Q66 29 81 48Q62 60 42 43ZM18 66Q45 50 63 70Q42 82 18 66Z"/><g fill="#c85f48" stroke="#a54938"><circle cx="56" cy="34" r="6"/><circle cx="48" cy="27" r="5"/><circle cx="45" cy="38" r="5"/></g></svg>`
const btn=(a       ,t       ,cl='',off=false,label='')=>`<button data-a="${a}" class="${cl}" ${off?'disabled':''} ${label?'aria-label="'+label+'" title="'+label+'"':''}>${t}</button>`
const ib=(a       ,k       ,label       )=>btn(a,icon(k),'ib',false,label)
const join=(list      ,fn         )=>list.map((x,i)=>fn(x,i)).join('')
const swatch=(n       )=>`<i class="sw c${n}" style="--color:${pal(n).hex}">${n>6?'<svg width="100%" height="100%" aria-hidden="true"><rect width="100%" height="100%" fill="url(#c'+n+')"/></svg>':''}</i>`
function marks(n       ){
 return ['<circle cx="3" cy="3" r="1.65"/>','<path d="M-1 5Q2 1 5 5T11 5"/>','<path d="M0 10L10 0M-5 5L5 -5M5 15L15 5"/>','<path d="M5 1L9 5 5 9 1 5Z"/>','<path d="M2 5H8M5 2V8"/>','<circle cx="5" cy="5" r="3"/>',
 '<path d="M0 2Q5 10 10 2"/>','<path d="M0 6L5 2 10 6"/>','<path d="M5 0V10M1 4L5 8 9 4"/>',
 '<path d="M3 2L5 4M7 6L9 8"/>','<path d="M2 5H8"/>','<path d="M5 8Q-2 2 5 2Q12 2 5 8Z"/>',
 '<path d="M5 1V9M1 5H9M2 2L8 8M2 8L8 2"/>','<path d="M0 0L10 10M0 10L10 0"/>','<path d="M0 2H10M0 7H10M3 2V7M8 0V2M8 7V10"/>',
 '<circle cx="5" cy="5" r="2"/><path d="M0 5H1M9 5H10M5 0V1M5 9V10"/>','<path d="M2 8Q1 2 8 2Q8 9 2 8Z"/>','<path d="M6 2L4 7"/>'][n-1]
}
const icons={
 clock:'<circle cx="25" cy="25" r="22" fill="#efb95c"/><circle cx="25" cy="25" r="17" fill="#fff5da"/><path d="M25 14V25L34 30"/>',
 orbits:'<circle cx="25" cy="25" r="17" fill="#bcadd9"/><ellipse cx="25" cy="25" rx="25" ry="6" transform="rotate(-30 25 25)"/>',
 lights:'<path d="M25 2V46M15 10H35Q49 25 35 38H15Q1 25 15 10Z" fill="#df836d"/><path d="M17 7H33M18 41H32M20 11Q12 26 20 38M30 11Q38 26 30 38"/>',
 vials:'<path d="M19 6H31V19Q53 44 31 45H19Q-3 44 19 19Z" fill="#abcfb5"/><path d="M15 9H35M14 30Q23 34 36 30"/>',
 scope:'<path d="M13 44L24 25 35 44M24 25V45M5 26L39 5 46 20 9 34Z" fill="#94c2d0"/><path d="M33 8L40 22M14 21L19 30"/>',
 lamp:'<path d="M25 25v17m-11 0h22" stroke-width="4"/><path d="M9 25L16 7h18l7 18Q38 30 33 26Q28 30 25 26Q20 30 17 26Q12 30 9 25Z" fill="#efb95c"/><path d="M19 24L22 8M31 24L28 8M12 20Q25 23 38 20" fill="none" stroke-width="1.5"/><path d="M25 32Q9 23 17 37L24 34 32 37Q39 23 25 32Z" fill="#d97461"/>',
 patch:'<rect x="5" y="5" width="40" height="40" rx="6" fill="#f3d9b2"/>'+Array.from({length:9},(_,i)=>'<rect x="'+(8+12*(i%3))+'" y="'+(8+12*Math.floor(i/3))+'" width="10" height="10" rx="2" fill="'+['#d87762','#83b2ae','#edc470','#83b2ae','#edc470','#d87762','#edc470','#d87762','#83b2ae'][i]+'" stroke-width="1.5"/>').join(''),
 books:'<rect x="6" y="7" width="11" height="36" rx="2" fill="#cc6a56"/><rect x="17" y="11" width="10" height="32" rx="2" fill="#f4c368"/><path d="M27 10L37 7L46 40L36 43Z" fill="#88b4a1"/><path d="M7 14H16M7 37H16M18 18H26M18 37H26M30 16L38 14M35 37L44 34" stroke-width="2"/>',
 portraits:'<rect x="8" y="4" width="34" height="42" rx="7" fill="#efba74"/><rect x="12" y="8" width="26" height="34" rx="4" fill="#faecd2"/><path d="M14 41Q14 23 26 26Q37 27 36 41Z" fill="#709e95"/><circle cx="25" cy="21" r="9" fill="#f9c5a6"/><path d="M16 23Q12 12 23 12Q37 10 34 23L28 17Q24 22 16 23Z" fill="#94573b"/><circle cx="25" cy="35" r="3" fill="#f1bc53"/>',
 chest:'<rect x="4" y="15" width="42" height="26" rx="4" fill="#b6774f"/><path d="M4 23Q2 8 16 8H34Q48 8 46 23Z" fill="#d6945b"/><path d="M10 10h5v31h-5ZM35 10h5v31h-5Z" fill="#ffd379" stroke-width="2"/><rect x="20" y="20" width="10" height="12" rx="3" fill="#f4c76d"/><path d="M25 25v3"/>',
 decor:'<path d="M15 30L39 6Q46 1 43 10L23 36Z" fill="#b7654d"/><path d="M16 27L23 21L31 28L24 36Z" fill="#f6c471"/><path d="M5 43Q11 41 11 34Q13 24 22 33Q31 45 5 43Z" fill="#70a499"/>',
 verdict:'<circle cx="21" cy="20" r="15" fill="#a2c6c7"/><path d="M12 20Q11 13 19 11" stroke="white" fill="none"/><path d="M30 32L35 27L46 39Q47 47 41 45Z" fill="#c17d54"/>'
}
icons.trace='<rect x="4" y="4" width="42" height="42" rx="4" fill="#fdf6e3"/><path d="M5 18H45M5 32H45M18 5V45M32 5V45"/><path fill="#9ccee1" d="M19 6h12v11H19Z"/><path fill="#eaa38d" d="M6 19H17V31H6Z"/><path fill="#eec776" d="M33 33H44V44H33Z"/>'
const pic=(id       )=>'<svg viewBox="0 0 50 50" class="pic" fill="none" aria-hidden="true" stroke="#48372c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+icons[id]+'</svg>'
const originalPaths=['lamp','patch','books','portraits','trace','chest']
const finishedBy={trace:'trace',clock:'clock',orbits:'orbits',lights:'lights',vials:'vials',scope:'verdict',lamp:'lamp',patch:'symbol',books:'letters',portraits:'seats',chest:'verdict',verdict:'verdict'}
const labels={trace:'Le vitrail',clock:'L’horloge',orbits:'Les planètes',lights:'Les lanternes',vials:'Les fioles',scope:'Le télescope',lamp:'La lampe',patch:'La mosaïque',books:'Les livres',portraits:'Les portraits',chest:'Le coffre et le verdict',decor:'Le décor',verdict:'Le verdict',room:'Le salon'}
const focusPoints={lamp:[213,536,2.08],patch:[482,858,2.13],books:[721,441,1.74],portraits:[660,180,1.48],chest:[807,686,2.6],cat:[235,918,3.1],chair:[500,884,1.36],window:[185,312,1.94],tea:[775,1110,2.12],plant:[160,1095,3.2],room:[500,650,1],decor:[500,650,1],verdict:[500,650,1]}
let paths=originalPaths,names=['room',...paths,'decor','verdict']
let line=-1
let resumeScene=''
let l      =catalogue[0],a     =fresh(l),modal='',message='',error=false,sim=false,trial      ={},sel='',person=0,
 blocked=false,warning='',origin='',helpPage=0,review='',historyStack      =[],simHistory      =[],lastKind='',full=false
const byId=(id       )=>document.getElementById(id) 

const pal=(n       )=>l.palette[n-1]
const desc=(n       )=>n?pal(n).name+' · '+pal(n).pattern:'Vierge'
const zone=(id       )=>l.zones.find(z=>z.id===id) 
const step=(id       )=>l.steps.find(s=>s.id===id) 
const has=(id       )=>a.proofs.includes(id)
const done=(id       )=>has(finishedBy[id])
const numberLeft=(n       )=>l.zones.filter(z=>z.number===n&&!a.colors[z.id])
const painted=(list         )=>list.filter(k=>a.colors[k]).length
const decor=()=>l.zones.filter(z=>z.type==='decor')
const pending=(id       )=>id==='verdict'&&!l.lock?salonMissing(a):step(id).requires.filter(k=>!has(k))
const isDecor=()=>a.active==='decor'
const current=()=>!l.lock&&a.active==='chest'&&!has('verdict')?step('verdict'):l.steps.find(s=>s.object===a.active&&!has(s.id)&&(l.lock||s.id!=='verdict'))

const announce=(s       )=>{byId('live').textContent=s}
function say(t       ,bad=false){message=t;error=bad;announce(t)}
const base='tableau:atelier:profils:4:'+location.pathname.replace(/index[.]html$/i,'')
let localOK=false,profile=1,states                    ={},home=true,feedback='',transfer='',profileIssue=''
const slots=new Map                            ()
function readProfile(id       ){
 profileIssue=''
 if(slots.has(id))return slots.get(id) 
 let data                    ={}
 try{
  const raw=localOK&&localStorage.getItem(base+':'+id)
  if(raw)data=unpack(catalogue,raw)
 }catch{profileIssue='Cette sauvegarde est illisible. Choisis un autre profil ou importe un code valide.'}
 if(!profileIssue)slots.set(id,data)
 return data
}
function pickProfile(id       ){
 profile=id;states=readProfile(id)
 try{if(localOK)localStorage.setItem(base,String(profile))}catch{localOK=false}
}
function save(){
 if(draftPaint||blocked||home||profileIssue)return
 if(fileIndex<0)states[l.id]=a
 slots.set(profile,states)
 persist()
}
function persist(){
 const code=pack(catalogue,states)
 if(localOK)try{localStorage.setItem(base+':'+profile,code)}catch{localOK=false}
 const status=byId('saveStatus')
 if(status)status.textContent=saveLabel()
}
function saveLabel(){
 return localOK?'Profil '+profile+' · Sauvegarde auto':'Ma sauvegarde'
}
function clearTrial(){pickZone='';trial={};sim=false;sel='';simHistory=[]}
function load(level      ){
 viewAt(catalogue.indexOf(level))
 resumeScene='';phoneKey='';app.className='';home=false;line=-1;l=level;a=states[l.id]||fresh(l);modal='';warning='';blocked=false;message='';person=0;historyStack=[];clearTrial()
 full=false;error=false;lastKind='';helpPage=0;review=''
 if(dlg.open)dlg.close()
 dlg.innerHTML=''
 collectClues(l,a)
 fileIndex=-1;labels.trace=l.lock?'Carte du ciel':'Le vitrail'
 paths=l.lock?['clock','orbits','lights','vials','trace','scope']:originalPaths
 names=['room',...paths,'decor','verdict']
 mount();save()
}
                           
const score=(g       )=>g.errors+' erreur'+(g.errors>1?'s':'')
const scoreBadge=(g       )=>'<span class="scoreTag" title="Chaque réponse incorrecte ajoute une erreur à cette enquête."><b id="score" role="status">'+score(g)+'</b></span>'
const finishScore=(g       )=>'<p class="finishScore">'+(g.errors?score(g)+' · Rejoue pour améliorer ton score.':'Sans faute !')+'</p>'
const canvasSize=(v      )=>v.zones.length+Object.keys(v.details).length+v.mural.cast.length
function backup(){
 modal='backup'
 transfer=Object.keys(states).length?pack(catalogue,states):''
 dlg.innerHTML='<div class="dlghead"><h2>Profil '+profile+' · Ma sauvegarde</h2>'+ib('close','close','Fermer')+'</div>'+
 '<p>'+(localOK?'Tes enquêtes sont enregistrées sur ce navigateur. Pour jouer ailleurs, copie le code et charge-le sur l’autre appareil.':'Ton profil reste en mémoire tant que la page est ouverte. Copie ton code après avoir joué pour retrouver tes enquêtes.')+'</p>'+
 (transfer?'<label>Code de reprise actuel<textarea id="export" readonly rows="3" spellcheck="false">'+transfer+'</textarea></label>'+btn('copy','Copier le code','secondary'):'')+
 '<label>Reprendre une partie<textarea id="import" rows="2" placeholder="Colle ton code ici" maxlength="20000" spellcheck="false"></textarea></label><p id="response" role="status"></p>'+btn('import','Charger ce code','primary')
 if(!dlg.open)dlg.showModal()
}
function dismiss(){
 modal='';if(dlg.open)dlg.close();dlg.innerHTML=''
 if(home)menu();else if(fileIndex>=0)renderFile();else render()
}
function storageAction(op       ,v       ){
 if(op==='ambience'){illuminate=!illuminate;refreshDesk();return true}
 if(op==='backup'){save();backup();return true}
 if(op==='copy'){const box=byId('export')                       ;box.focus();box.select();const reply=byId('response')
 reply.textContent='Copie le texte sélectionné et garde-le dans tes notes.'
 navigator.clipboard?.writeText(box.value).then(()=>reply.textContent='Code copié. Garde-le dans tes notes.').catch(()=>{})
 return true}
 if(op==='guide'){playGuide();return true}
 if(op==='close'&&modal==='guide'){dismiss();return true}
 if(op==='import'||op==='replace'){
  try{
   const next=unpack(catalogue,(byId('import')                       ).value)
   if(op==='import'&&(profileIssue||Object.keys(states).length)){
    byId('response').innerHTML='Remplacer toutes les enquêtes de ce profil ?'+btn('replace','Oui, restaurer','secondary')
    return true
   }
   profileIssue='';states=next;slots.set(profile,states);persist();feedback='Partie restaurée.';menu()
  }catch{byId('response').textContent='Code invalide ou incomplet. Ta partie actuelle reste intacte.'}
  return true
 }
 if(op==='close'&&modal==='backup'){dismiss();return true}
 if(op==='file'){save();openFile(+v);return true}
 if(op==='gallery'||op==='title'){save();menu(op==='gallery');return true}
 if(op==='level'){save();load(catalogue.find(x=>x.id===v) );return true}
 return home
}
function mount(image=l.svg){
 previousProgress=-1
 app.innerHTML=`<header><div class="top">${btn('title',logo+'<span>Le Tableau maudit</span>','brand',false,'Le Tableau maudit')}${scoreBadge(a)}<nav>${btn('backup','<span id="saveStatus">'+saveLabel()+'</span><b>⇩</b>','nav saveBtn',false,'Ma sauvegarde')}${btn('gallery',icon('gallery')+'<span>Enquêtes</span>','nav',false,'Choisir une enquête')}${btn('restart',icon('restart')+'<span>Recommencer</span>','nav',false,'Recommencer le niveau')}${btn('book',icon('book')+'<span>Carnet</span>','nav notebook',false,'Carnet')}</nav></div></header>
 <main><div class="easel"><div class="frame"><div id="canvas" tabindex="0" role="group" aria-label="Le tableau. Utilise plus et moins pour zoomer et les touches fléchées pour te déplacer.">${image}</div></div>
 <div class="tools">${ib('hop:-1','back','Énigme précédente')}${ib('hop:1','next','Énigme suivante')}<i></i>${ib('out','minus','Réduire')}${btn('fit','100 %','scale',false,'Vue entière')}${ib('in','plus','Agrandir')}<i></i>${ib('fit','fit','Recadrer la toile')}${ib('full','expand','Plein écran')}${ib('studio','brush','Coloriage libre')}${ib('list','list','Mode texte')}</div></div>
 <aside><div id="panel"></div></aside></main><div id="warning"></div>`
 const svg=art()
 svg.classList.add('art');svg.setAttribute('aria-hidden','true')
 svg.querySelector('defs') .insertAdjacentHTML('beforeend',join(l.palette,(p,i)=>
 `<pattern id="c${i+1}" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="${p.hex}" stroke="none"/><g fill="${i===0?'#75253c':'none'}" stroke="${[9,13,14,15].includes(i+1)?'#fff8e9':'#49362f'}" opacity="${i===0?.38:.23}" stroke-width="1.2">${marks(i+1)}</g></pattern>`)+
 '<pattern id="target" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#ebe7e0" stroke="none"/><path d="M0 14L14 0" stroke="#aba59b" stroke-width="3"/></pattern>')
 svg.querySelector('defs') .insertAdjacentHTML('beforeend',groundDefs())
 svg.insertAdjacentHTML('beforeend','<g id="ambience" pointer-events="none"></g><g id="overlay" pointer-events="none"></g>')
 for(const node of svg.querySelectorAll            ('[data-tint]'))node.dataset.base=node.getAttribute('fill')??'#fffdf8'
 bindGestures();if(fileIndex>=0)renderFile();else render()
}
const art=()=>document.querySelector               ('#canvas svg') 
function camera(c       ){
 const svg=art()
 app.classList.toggle('magnified',c.z>1.1)
 const ratio=svg.clientWidth/Math.max(1,svg.clientHeight)
 // Sur téléphone la fenêtre de détail s’élargit sans étirer la toile.
 const p=clampCamera(c),w=1000/p.z
 const detail=app.classList.contains('phone')&&!!phoneTarget()&&!full
 const h=detail?Math.min(1300,w/ratio):p.z>1.1?Math.min(1300/p.z,w/ratio):1300/p.z
 p.y=Math.max(h/2,Math.min(1300-h/2,c.y))
 a.camera=p
 svg.setAttribute('viewBox',[p.x-w/2,p.y-h/2,w,h].join(' '))
 if(fileIndex<0&&isDecor()&&!a.free){
  const scale=svg.getScreenCTM()?.a||1
  for(const node of svg.querySelectorAll             ('[data-target]')){
   const b=badge(zone(node.dataset.target ),scale)
   node.setAttribute('transform','translate('+b.x+' '+b.y+') scale('+(b.r/20)+')')
  }
 }
 app.querySelector('.scale') .textContent=Math.round(100*p.z)+' %'
}
function focusObject(id       ){
 const [x,y,z]=l.focus?.[id]||focusPoints[id]||focusPoints.room
 camera({x,y,z:window.innerWidth<350&&id==='patch'?2.0:z})
}
function choose(id       ,aim=id){
 resetDesk()
 resumeScene=''
 line=-1;clearTrial();historyStack=[];modal='';message='';error=false;person=0
 a.active=id;a.pinned='';a.brush=0
 app.dataset.scene=id
 focusObject(aim)
 if(id==='decor'&&!a.free&&aim!=='decor'){
  const target=decor().find(z=>z.group===aim&&!a.colors[z.id])
  if(target)a.number=target.number 
 }
 
}
function textMark(x       ,y       ,t              ,size=25){
 return `<text x="${x}" y="${y+size*.35}" fill="#382e2a" stroke="#fffdf8" stroke-width="5" paint-order="stroke" font-size="${size}" font-family="Nunito,sans-serif" font-weight="bold" text-anchor="middle">${t}</text>`
}
function muralSVG(v      ,g     ,playing=false){
 const c=v.mural,{n,items,col,row,room,cells,cross}=scene(c),[x,y,w]=c.center
 const label=(x       ,y       ,t              ,size=17)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" fill="#402f27" stroke="none" font-family="sans-serif" font-weight="bold">'+t+'</text>'
 const size=n*64+32,scale=w/size
 const border='M0 0H64M64 0V64M0 64H64M0 0V64'.split('M').slice(1)
 return '<g transform="translate('+(x-w/2)+' '+(y-w/2)+') scale('+scale+')" stroke-width="2" stroke="#48372e"><rect x="-7" y="-7" width="'+(size+14)+'" height="'+(size+14)+'" rx="13" fill="#fffdf7" stroke-width="6"/>'+join(range(n),i=>label(56+i*64,18,letters5[i])+label(12,62+i*64,i+1))+join(cells,k=>{
  const r=row(k),b=col(k),j=g.prints.indexOf(k),p=room(k)
  const taken=playing&&j===-1&&g.prints.some((t,h)=>t>=0&&h!==g.brush-1&&cross(t,k))
  const fill=j>=0?v.palette[c.inks[j]-1].hex:playing&&v.lock?sectorPaper[p]:'#fffdf8'
  const edges=border.filter((_,i)=>[r===0||room(k-n)!==p,b===n-1||room(k+1)!==p,r===n-1||room(k+n)!==p,b===0||room(k-1)!==p][i])
  return '<g data-sector="'+(p+1)+'" data-print="'+k+'" transform="translate('+(24+b*64)+' '+(24+r*64)+')"><rect width="64" height="64" fill-opacity="'+(playing&&draftPaint&&j>=0&&states[l.id].prints[j]!==k?.5:1)+'" fill="'+fill+'" stroke="#b09b85"/>'+
  (items[k]?'<path d="M22 22L46 46M46 22L22 46" stroke-width="5"/>':j>=0?'<path d="M33 8Q36 28 56 33Q36 38 33 57Q30 38 10 33Q30 28 33 8Z" fill="#fff9ef"/>'+label(33,40,c.cast[j][0],19):taken?'<path d="M13 53L54 12M29 56L55 30" stroke="#d7ccc1"/>':'')+
  (playing&&v.lock?sectorBadge(p+1):label(12,17,p+1,14))+(edges.length?'<path d="M'+edges.join('M')+'" fill="none" stroke-width="4"/>':'')+'</g>'
 })+'</g>'
}
function muralTools(list=false){
 const c=l.mural,m=scene(c)
 return (l.lock&&list?sectorPicker():'')+'<div class="stains">'+join(c.cast,(name,i)=>{
  const k=a.prints[i],n=c.inks[i]
  return btn('tint:'+i,bubble(n,name[0])+'<span><b>'+name+' · '+hue(n)+'</b>'+c.hints[i]+'</span><b>'+(k<0?'–':m.xy(k))+'</b>',a.brush===i+1?'lit':'')
 })+'</div>'+(list?'<div class="gridClues">'+join(m.cells,k=>m.items[k]?'':btn('spot:'+k,m.xy(k)+' · '+(l.lock?'Secteur ':'Panneau ')+(m.room(k)+1)+' · '+(c.cast[a.prints.indexOf(k)]||'Vierge'),'choice'))+'</div>':'')+
 '<div class="row controls">'+btn('tint:-2',icon('erase'),a.brush===-1?'sel':'',false,'Gomme')+btn('undo',icon('undo'),'',!historyStack.length,'Annuler')+validation(step('trace'))+'</div>'
}
function paintMural(k       ){
 const owner=a.prints.indexOf(k),i=a.brush===-1?owner:a.brush-1
 if(i<0){if(a.brush===0){pickZone=String(k);say(scene(l.mural).xy(k)+' · Choisis la couleur d’un nom.')};return}
 const p=a.prints.slice()
 const issue=locate(l.mural,p,i,k)
 if(issue){say(issue);return}
 snapshot();a.prints=p
 announce(l.mural.cast[i]+' · '+(p[i]<0?'effacé':scene(l.mural).xy(k)))
}

function draw(){
 const svg=art(),s=current(),numbered=isDecor()&&!a.free&&!full
 svg.classList.toggle('engraved',has('patch'))
 svg.classList.toggle('studio',isDecor()&&a.free&&!full)
 const analysis=sim&&s?infer(l,s,a.colors,trial):null
 let overlay=''
 const instrument=!full&&s?.kind==='instrument'?s:null
 svg.querySelector('.windowGrid') .innerHTML=muralSVG(l,a,!full&&s?.kind==='trace')
 const live=instrument?beam(s.id,atLab(s,a)):[]
 if(l.lock){
  dialSectors(svg,atLab(step('clock'),a))
  const hands=svg.querySelector            ('.hands') 
  hands.style.display=instrument?.id==='clock'?'none':''
  hands.setAttribute('d',has('clock')?'M210 603V475':'M174 528L210 603L324 566')
 }
 if(instrument?.id==='clock')overlay+=clockFace(atLab(instrument,a))
 if(!full&&s?.kind==='lock'&&available(s,a)){
  overlay+='<rect x="370" y="841" width="370" height="106" rx="45" fill="#f3d9a8" stroke-width="5"/>'
  a.digits.forEach((n,i)=>{
   const x=423+i*88
   overlay+='<g class="guide" data-lens="'+i+'"><circle cx="'+x+'" cy="894" r="37" stroke-width="4" fill="'+(n?pal(n).hex:'#fffdf8')+'"/>'+textMark(x,894,i+1,29)+'</g>'
  })
 }
 for(const node of svg.querySelectorAll            ('[data-zone]')){
  const k=node.dataset.zone ,z=zone(k),v=instrument?.zones.includes(k)?live[instrument.zones.indexOf(k)]:trial[k]||a.colors[k]
  const ink=(full||isDecor()||a.active==='room')&&(!l.lock||has('verdict'))?a.inks[k]:0
  const fill=ink?(ink>32?pal(ink-32).hex:'url(#c'+ink+')'):v?(a.flat[k]||instrument?.zones.includes(k)?pal(v).hex:'url(#c'+v+')'):numbered&&a.number===z.number?'url(#target)':'#fffdf8'
  if(node.getAttribute('fill')!==fill)node.setAttribute('fill',fill)
  node.style.fillOpacity=trial[k]||draftPaint&&a.colors[k]!==states[l.id].colors[k]?'.55':'1'
  node.classList.toggle('selected',!full&&(sel===k||instrument?.id==='lights'&&sel.endsWith(letters5[instrument.zones.indexOf(k)]||'!')||instrument?.id==='orbits'&&[line,duo].some(j=>j>=0&&eclipses[j][0].includes(letters5[instrument.zones.indexOf(k)]||'!'))||s?.kind==='seats'&&person===+k.slice(1)&&k.startsWith('D')||s?.kind==='letters'&&a.letters.includes(k)))
  node.classList.toggle('wrong',!!analysis?.bad.includes(k))
 }
 for(const g of svg.querySelectorAll             ('[data-object]')){
  const id=g.dataset.object ,zones=l.zones.filter(z=>z.group===id)
  const tinted=id==='room'?count(a)===l.zones.length:id==='chest'?has('code'):zones[0]?.type==='decor'?zones.every(z=>a.colors[z.id]):has(id==='portraits'?'pins':id)
  for(const node of g.querySelectorAll            ('[data-tint]')){
   const id=node.dataset.detail ,v=detailColor(a,id),lens=isLens(a,id)&&(!has('verdict')||!a.details[id])
   node.setAttribute('fill',v?(a.flat[id]||lens?pal(v).hex:'url(#c'+v+')'):tinted&&!l.lock?node.dataset.tint :node.dataset.base )
  }
 }
 for(const z of l.zones){
  const k=z.id
  if(numbered&&!a.colors[k]&&z.number)overlay+='<g data-target="'+k+'" class="badge"><circle r="20" fill="'+(a.number===z.number?'#ffe199':'#fffdf8')+'" stroke="#513a2b" stroke-width="2.8"/>'+textMark(0,0,z.number,z.number>=10?23:28).replace('stroke="#fffdf8"','stroke="none"')+'</g>'
  if(full||z.group!==a.active)continue
  if(s?.kind==='letters'&&a.letters.includes(k))overlay+=textMark(z.x,483,'✓',22)
  if(s?.id==='lamp')overlay+=textMark(z.x,z.y,k,innerWidth<541?33:27)
  if(s?.object==='books')overlay+='<g class="guide" data-target="'+k+'"><rect x="'+(z.x-21)+'" y="321" width="42" height="38" rx="12" fill="#fffdf8" stroke-width="2"/>'+textMark(z.x,340,k.slice(1),25)+'</g>'
  if(s?.kind==='paint'){
   const dots=(a.notes[k]||[]).map(n=>({n,cross:false}))
   for(const v of Object.keys(analysis?.excluded[k]||{}))dots.push({n:+v,cross:true})
   dots.forEach(({n,cross},i)=>{
    const dx=z.x+22*(i%3-(Math.min(dots.length,3)-1)/2),dy=z.y+(k[0]==='P'?18:k[0]==='D'?-26:0)+22*Math.floor(i/3)
    overlay+=`<g transform="translate(${dx} ${dy})" ${cross?'data-reason="'+k+'-'+n+'" style="pointer-events:all;cursor:help"':''}><circle r="10" fill="url(#c${n})" stroke-width="2"/>${cross?'<path d="M-8 8L8 -8" stroke="#fff" stroke-width="5"/><path d="M-8 8L8 -8" stroke-width="3"/>':''}</g>`
   })
  }
 }
 if(!full&&s?.id==='patch'){
  overlay+='<rect x="263" y="713" height="336" width="57" rx="12" fill="#fff5dc" stroke-width="3"/><rect x="334" y="645" width="335" height="54" rx="12" fill="#fff5dc" stroke-width="3"/>'
  for(let i=0;i<10;i++){
   const row=i<5,x=row?291:367.5+67*(i-5),y=row?747.5+67*i:673
   const complete=s.rules[i].ids .every(k=>a.colors[k])&&!violation(s,a.colors,[s.rules[i]])
   const bg=complete?'#cae6c6':i===line?'#f8cb72':'transparent'
   overlay+='<g class="guide" data-line="'+i+'"><rect x="'+(x-(row?27:33))+'" y="'+(y-(row?33:26))+'" width="'+(row?54:66)+'" height="'+(row?66:52)+'" rx="10" stroke="none" fill="'+bg+'"/>'+textMark(x,y,s.rules[i].total ,30)+'</g>'
  }
  if(line>=0){
   const row=line<5,x=row?334:334+(line-5)*67,y=row?714+line*67:714
   overlay+='<rect x="'+x+'" y="'+y+'" width="'+(row?335:67)+'" height="'+(row?67:335)+'" rx="6" fill="none" stroke="#146756" stroke-width="5"/>'
  }
 }
 if(l.lock)svg.querySelector            ('.comet') .style.display=has('verdict')?'':'none'
 if(count(a)===l.zones.length)overlay+='<text x="962" y="1281" text-anchor="end" font-family="Caveat" font-size="54" stroke="#ffe8be" stroke-width="5" paint-order="stroke" fill="#49362f">Céleste</text>'
 if(!l.lock)svg.querySelector            ('.flap') .style.display=has('symbol')?'none':''
 if(!l.lock)svg.querySelector('.lid') .setAttribute('transform',has('code')?'translate(0 -45)':'translate(0 0)')
 byId('overlay').innerHTML=overlay+earlyDrawing(s)
 camera(a.camera)
}
function mini(group       ,box          ){
 const clone=art().cloneNode(true)                 
 clone.querySelector('#overlay')?.remove()
 for(const node of clone.querySelectorAll                ('[data-object] text'))node.style.visibility=legendOwner(node)===group?'':'hidden'
 const frame=box||l.steps.find(s=>s.object===group)?.view||[0,0,1000,1300]
 clone.setAttribute('viewBox',frame.join(' '))
 clone.classList.add('miniature')
 return clone.outerHTML.replaceAll(' id="',' data-copy="')
}

function progress(){
 return `<div class="progress">${icon('brush')} <span>Zones coloriées</span><meter min="0" max="${canvasSize(l)}" value="${canvasCount(a)}" aria-label="Surfaces peintes"></meter><b>${canvasCount(a)} / ${canvasSize(l)}</b></div>`
}
function trail(id       ,compact=false){
 const group=id==='decor'?decor().map(z=>z.id):l.steps.find(s=>s.object===id&&['paint','instrument'].includes(s.kind))?.zones||[]
 const n=painted(group)
 const checked=done(id)||id==='decor'&&n===group.length
 let sub=checked?'Terminé':n&&group.length?n+' / '+group.length:''
 if(a.lab[id]&&!checked&&!n)sub='En cours'
 if(id==='books'&&!checked&&has('books'))sub='Mot à lire'
 if(id==='trace'&&!checked)sub=a.prints.filter(k=>k>=0).length+' / '+a.prints.length
 if(id==='scope'&&!checked)sub=(5-pending('verdict').length)+' / 5 pistes'
 if(id==='chest'&&!checked)sub=(5-pending('verdict').length)+' / 5 indices'
 return btn('open:'+id,pic(id)+'<span data-short="'+(id==='trace'&&l.lock?'Carte':id==='chest'?'Coffre':labels[id].replace('L’','').split(' ').at(-1))+'">'+labels[id]+'</span>'+(checked?'<i>'+icon('check')+'</i>':sub?'<small>'+sub+'</small>':'')+(compact?'':icon('zoom')),'trail '+(id===a.active?'active ':'')+(checked?'complete':''),false,labels[id]+(sub?' · '+sub:''))
}
function evidence(fullReport=true){
 return (fullReport&&(!salonMissing(a).length||has('code'))?'<h3>Rapport du commissaire</h3><p>'+l.report+'</p>':'')+
 (has('pins')?'<h3>Plan de table</h3><div class="row">'+join(l.seats,(n,i)=>'<div class="seat">'+swatch(n)+'Place '+(i+1)+'<small>'+desc(n)+'</small>'+(has('seats')?'<b>'+l.names[a.places.indexOf(i+1)]+'</b>':'')+'</div>')+'</div>':'')
}
function hub(){
 const ended=has('verdict'),ready=!pending('verdict').length
 return `<div class="meta">Niveau 0${l.order} · ${l.difficulty} · ${stagesDone(l,a)} / ${stagesFor(l).length} étapes</div><h1>${l.title}</h1>
 ${ended?'<div class="success"><h3>Enquête résolue</h3>'+finishScore(a)+'<p>'+step('verdict').reveal+'</p></div>'+awardLink():ready?btn(l.lock?'open:scope':'open:chest',icon('check')+(l.lock?'Régler le télescope':'Rendre mon verdict'),'primary'):'<p class="story">'+l.intro+'</p>'}
 <div class="hand"><span>${ended?'La toile a livré son secret.':'Par où commencer ?'}</span>${sprig}</div>
 <p class="subtitle">${l.lock?'Choisis une piste et peins ta réponse sur la toile.':'Touche un objet pour explorer sa piste.'}</p>
 <div class="trails">${join(paths,id=>trail(id))}</div>
 ${(l.lock&&!ended?'':btn('studio',icon('brush')+'Colorier la toile','primary'))+btn('byNumber',icon('palette')+(l.lock?'Colorier le décor':'Coloriage par numéros'),'secondary')}
 ${ended?btn('full','Admirer la toile','secondary')+btn('restart',icon('restart')+'Rejouer','text')+(catalogue[catalogue.indexOf(l)+1]?btn('level:'+catalogue[catalogue.indexOf(l)+1].id,'Tableau suivant','secondary'):btn('file:0','Tableau suivant','secondary')):''}${progress()}${stagesDone(l,a)?lightSwitch():''}`
}
function strip(block       ,example       ,description       ){
 return '<div class="strip"><b>'+block+'</b><span aria-hidden="true">'+join([...example],n=>swatch(+n))+'</span><span>'+description+'</span></div>'
}
function examples(){
 return '<div class="examples">'+strip('2','21122','Deux cases fraise côte à côte.')+
 strip('2','12212','Deux cases fraise séparées.')+'</div>'
}
function patchGuide(s     ){
 const r=s.rules[line],num=r?.ids?.filter(k=>a.colors[k]===1).length
 const text=r?r.text+' '+num+' sur '+r.total+' actuellement.':'Chaque nombre donne le total de cases fraise, où qu’elles soient. Peins le reste en ciel.'
 return '<div class="explain"><p class="prompt">'+text+'</p>'+
 '<div class="desktopRules"><strong>Deux exemples pour le même total</strong>'+examples()+
 '<p>Touche un nombre pour repérer les cases de la ligne ou de la colonne.</p></div>'+
 btn('clues','Comment lire la grille ?','text')+'</div>'
}
function ruleBody(r                      ){
 return r.text
}
function rules(s     ){
 if(s.id==='patch')return '<p>Les cases fraise peuvent se toucher ou être séparées. Seul leur nombre compte.</p><h3>Deux exemples pour le même total</h3>'+examples()+
  '<p>Chaque case compte à la fois pour sa ligne et sa colonne. Touche un nombre pour les repérer. Il passe au vert quand les cinq cases sont peintes et que le total est juste.</p>'+
  '<div class="gridClues">'+join([0,5],base=>'<div>'+join(s.rules.slice(base,base+5),(r,i)=>btn('line:'+(base+i),(base?'Colonne ':'Ligne ')+(i+1)+' · '+r.total,'choice '+(line===base+i?'sel':''),false,r.text))+'</div>')+'</div>'
 const items=join(s.rules,(r,i)=>r.op==='different'?'':'<div>'+(['lamp','pins'].includes(s.id)?'<b class="ordinal" aria-hidden="true">◆</b>':btn('pin:'+i,icon('pin'),'ib '+(a.pinned===String(i)?'sel':''),false,'Épingler la règle '+(i+1)))+'<span>'+ruleBody(r)+'</span></div>')
 return '<div class="rules">'+items+'</div>'
}
function simInfo(){
 const result=infer(l,current() ,a.colors,trial),notes=a.notes[sel]||[]
 const words=notes.map(n=>pal(n).alias).join(' ou ')
 return '<div class="simline">Essai en cours · '+(sel?zone(sel).label:'Touche une zone')+(words?' · '+words:'')+'</div>'+
 (result.conflict?'<div class="warn">'+result.conflict+' '+btn('undo','Annuler le dernier essai','text')+'</div>':'')+
 join(Object.entries(result.excluded[sel]||{}),([n,t])=>btn('why:'+sel+'-'+n,'⊘ '+pal(+n).name+' · Pourquoi ?','text',false,t))
}
function palette(s      ){
 const numbered=isDecor()&&!a.free,studio=isDecor()&&a.free,pots=s?.id==='lamp'||!!(s&&l.lock)
 const colors=s?zone(s.zones[0]).domain:l.palette.map((_,i)=>i+1).filter(n=>!numbered||decor().some(z=>z.number===n))
 const active=isDecor()?a.number:a.brush
 return `<div class="switch">${isDecor()?btn('numbers','Par numéros',numbered?'on':'')+btn('free','Couleurs libres',!numbered?'on':''):btn('real',icon('brush')+'Peindre',!sim?'on':'')+btn('sim','Simuler',sim?'on':'')}</div>
 ${sim?simInfo():''}
 ${studio?'<div class="finish">'+btn('plain','Uni',a.plain?'sel':'')+btn('texture','À motifs',!a.plain?'sel':'')+'<b>'+(active>0?pal(active).name:'Gomme')+'</b></div>':''}
 <div class="swatches ${isDecor()?'six expanded'+(studio?' studioPalette':'')+(studio&&a.plain?' solid':''):pots?'pots':''}">${join(colors,n=>{
  const left=numberLeft(n).length,chosen=sim?a.notes[sel]?.includes(n):active===n
  const label=(pots?'Pot '+n+' · ':'')+(studio&&a.plain?pal(n).name:desc(n))+(numbered?' · numéro '+n+' · '+left+' à faire':'')+(chosen?' · sélectionnée':'')
  return btn('color:'+n,swatch(n)+(numbered||pots?'<b>'+n+'</b>':'')+'<span>'+pal(n).name+'</span><small>'+(numbered?(left?left+' à faire':'✓'):pal(n).pattern)+'</small>',chosen?'sel':'',sim&&!sel,label)
 })}</div>
 <div class="row controls">${sim?btn('clear','Effacer l’essai','secondary'):btn('erase',icon('erase')+'<span>Gomme</span>',active===-1?'sel':'',false,'Gomme')}${btn('undo',icon('undo')+'<span>Annuler</span>','',!(sim?simHistory:historyStack).length,'Annuler')}
 ${isDecor()?(numbered?btn('search',icon('zoom')+'Trouver','primary'):''):validation(s )}</div>
 ${sim?'<div class="row">'+join(colors,n=>btn('try:'+n,'Si '+pal(n).alias,trial[sel]===n?'sel':'',!sel))+'</div>':''}`
}
function validation(s     ){
 if(s.kind==='verdict')return btn('validate:verdict','Ouvrir et accuser','primary',!!salonMissing(a).length||a.digits.includes(0)||!a.who||!a.proof)
 const incomplete={trace:a.prints.includes(-1),instrument:s.kind==='instrument'&&s.zones.some(k=>!a.colors[k]),lock:a.digits.includes(0),paint:s.zones.some(k=>!a.colors[k]),letters:a.letters.length<6,code:a.digits.includes(0),seats:a.places.includes(0),symbol:!a.symbol,verdict:!a.who||!a.proof}
 return btn('validate:'+s.id,s.kind==='code'?'Ouvrir le coffre':s.kind==='lock'?'Observer la comète':'Vérifier','primary',sim||incomplete[s.kind]||!available(s,a))
}
function shelfGrid(){
 return '<div class="shelfGrid">'+join([1,2,3],i=>'<b>Collection '+i+'</b>'+join([1,2,3],j=>{
  const n=3*(i-1)+j,k='L'+n,v=trial[k]||a.colors[k]
  return btn('zone:'+k,'<span style="background:'+(v?pal(v).hex:'#fffcf6')+'">'+n+'</span>',sel===k?'sel':'',false,'Livre '+n+' · '+desc(v))
 }))+'</div>'
}
function chestClues(){
 const lines=[
 ['letters','books','Les livres',has('letters')?'Les lettres désignent le '+derived(l,a).word.toLowerCase()+'.':has('books')?'Lis les six lettres pour identifier le meuble.':'Colorie les collections pour révéler le mot.'],
 ['symbol','patch','La mosaïque',has('symbol')?'Compte chaque symbole sur les cases Fraise uniquement.':has('patch')?'Identifie la silhouette pour soulever le rabat.':'Peins la grille pour soulever le rabat.'],
 ['lamp','lamp','La lampe',has('lamp')?'Projections · '+litSigns(l.orderMarks,a.colors).map(x=>x.mark).join(' · '):'Résous la lampe pour connaître l’ordre des symboles.']]
 return '<div class="clueStack">'+join(lines,([id,group,title,detail])=>btn(id==='symbol'&&has('symbol')?'quilt':'open:'+group,pic(group)+'<span><b>'+title+'</b> · '+(has(id)?'✓':'À faire')+'<br>'+detail+'</span>'+icon(has(id)?'zoom':'back'),has(id)?'ready':''))+'</div>'
}
function answer(s     ){
 let html=''
 switch(s.kind){
  case 'lock':{
   if(!available(s,a))return '<div class="need"><b>Pistes à résoudre</b>'+join(pending('verdict'),id=>trail(id,true))+'</div>'
   html=mirrors()
   break
  }
  case 'trace':return muralTools()
  case 'instrument':return liveClues(s)+panelLab(s)
  case 'paint':return liveClues(s)+(s.id==='books'?shelfGrid():'')+palette(s)
  case 'verdict':return salonFinal()

 }
 return html+'<div class="row">'+validation(s)+'</div>'
}
function reveal(id       ){
 const t=step(id).reveal
 if(id==='trace')return t+' '+l.mural.cast.at(-1)+' · '+scene(l.mural).xy(a.prints.at(-1) )+' · '
 if(l.lock&&id!=='verdict'){
  const i=paths.indexOf(id),k=l.lock[i]
  return t+'<div class="inscription">'+zone(k).label+' · '+pal(a.colors[k]).name+'</div>'
 }
 if(id==='lamp')return t+lampRays()
 if(id==='letters')return t+'<div class="word">'+derived(l,a).word+'</div>'
 if(id==='seats')return t+evidence(false)
 if(id==='code')return t+evidence()
 return t
}
function hintButton(){
 return btn('help',icon('bulb')+'Indice','hintButton')
}
function panel(){
 const s=current(),d=isDecor(),end=done(a.active)
 const total=canvasSize(l)
 const custom=canvasCount(a)
 if(a.active==='room')return hub()
 const nav=join([...paths,'decor'],id=>trail(id,true))
 return `<div class="heading">${btn('room',icon('back')+'<span>Retour</span>','back',false,'Tout le tableau')}<h2>${d&&a.free?'Coloriage libre':d?labels[a.active]:stageTitle(s?.kind==='verdict'?labels.chest:s?.title||labels[a.active])}</h2>${s?.kind==='paint'?'<b>'+painted(s.zones)+'/'+s.zones.length+'</b>':d&&a.free?'<b>'+custom+'/'+total+'</b>':d?'<b>'+decor().filter(z=>a.colors[z.id]).length+'/'+decor().length+'</b>':''}
 ${s&&!end?btn('clues',icon('book')+'Règles','clue')+hintButton():''}</div>
 ${d&&resumeScene?btn('resume',icon('back')+'Reprendre la piste','secondary'):''}
 ${deskTools()}${message?'<div class="'+(error?'warn':'notice')+'">'+message+'</div>':''}
 ${end?'<div class="success"><h3>'+icon('check')+' Piste résolue</h3>'+reveal(finishedBy[a.active])+'</div>':
 d?'<p>'+ (a.free?(l.lock&&!has('verdict')?'Peins le décor. Touche un instrument pour reprendre son énigme.':'Choisis une couleur et touche le dessin, même sur les objets des énigmes. Tes réponses restent intactes.'):'Touche un numéro pour le colorier.<span class="extraTip"> Choisis une pastille pour repérer les zones de même numéro.</span>')+'</p>'+palette()+(a.free?finishingTouches():'')+(a.free&&(!l.lock||has('verdict'))?'<p class="detailCount">Les énigmes affichent leurs propres couleurs. Retrouve les tiennes sur la toile.</p>':'')+progress():
 s?(s.id==='patch'?patchGuide(s):'<p class="prompt">'+(s.kind==='verdict'?'Les livres désignent le coffre. Peins son code, puis identifie le coupable.':s.prompt)+'</p>')+
 (s.rules.length&&s.id!=='patch'?'<div class="desktopRules '+(['lamp','pins'].includes(s.id)?'always':'')+'">'+rules(s)+'</div>':'')+
 (a.pinned!==''&&s.rules[+a.pinned]&&!['lamp','pins'].includes(s.id)?btn('pin:'+a.pinned,icon('pin')+'<span>'+ruleBody(s.rules[+a.pinned])+'</span>','pin'):'')+answer(s):''}
 ${!pending('verdict').length&&!has('verdict')&&!['scope','chest','verdict'].includes(a.active)?btn(l.lock?'open:scope':'open:chest',l.lock?'Régler le télescope':'Rendre mon verdict','primary'):''}
 ${!l.lock&&!d?btn('studio',icon('brush')+'Colorier la toile','secondary'):''}
 ${end?btn('room','Explorer la toile','secondary'):''}
 <div class="shortcuts"><strong>Explorer</strong><div>${nav}</div></div>`
}
function zoneList(){
 const s=current(),analysis=s&&sim?infer(l,s,a.colors,trial):null
 if(a.active==='room')return join(Object.entries(l.objects),([id,n])=>btn('open:'+id,n,'choice'))
 if(s?.kind==='trace')return '<p>'+s.prompt+'</p>'+muralTools(true)
 if(s?.kind==='instrument')return '<p>'+s.prompt+'</p>'+panelLab(s,true)
 if(s?.kind==='lock'&&available(s,a))return '<p>'+s.prompt+'</p>'+mirrors(true)+validation(s)
 if(s?.kind==='lock')return '<p>'+l.note+'</p>'+join(s.requires.filter(has),id=>'<p>'+reveal(id)+'</p>')
 if(a.active==='chest'&&has('verdict'))return reveal('verdict')+evidence(false)
 if(s?.kind==='verdict')return salonFinal()+(!salonMissing(a).length?mosaicText():'')
 if(s?.kind==='code')return chestClues()+(has('symbol')?mosaicText():'')
 const list=isDecor()?(a.free&&(!l.lock||has('verdict'))?l.zones:decor()):l.zones.filter(z=>z.group===a.active)
 return (s?.id==='patch'?rules(s):s?.id==='pins'?'<p>De gauche à droite, les portraits représentent Lise, Malo et Iris.</p>':'')+join(list,z=>{
  const k=z.id,notes=a.notes[k]||[],t=isDecor()&&a.free&&a.inks[k]?pal(a.inks[k]%32).name:desc(a.colors[k])
  const label=(s?.id==='patch'?z.label.split(' · ')[0]:z.label)+' · '+t+(isDecor()&&!a.free&&!a.colors[k]?' · n° '+z.number:'')+(notes.length?' · Notes '+notes.map(desc).join(' ou '):'')+(trial[k]?' · Essai '+desc(trial[k]):'')+(analysis?.bad.includes(k)?' · Conflit':'')+(s?.kind==='letters'&&a.letters.includes(k)?' · retenu en position '+(a.letters.indexOf(k)+1):'')
  return btn('zone:'+k,label,'choice '+(sel===k?'sel':''))+join(Object.entries(analysis?.excluded[k]||{}),([n,reason])=>'<p>'+pal(+n).name+' exclu. '+reason+'</p>')
 })+(isDecor()&&a.free?'<h3>Détails facultatifs</h3>'+join(Object.entries(l.details).filter(([id])=>!isLens(a,id)||has('verdict')),([id,name])=>btn('detail:'+id,name+' · '+(a.details[id]?pal(a.details[id]).name:'Original'),'choice')):'')+(s?.kind==='symbol'?'<p>Le contour en escalier présente quatre pointes, en haut, en bas et sur les côtés.</p>':'')
}
function mosaicText(){
 return join([1,2,3,4,5],r=>'<p>Ligne '+r+' · '+join([1,2,3,4,5],c=>{
  const z=zone('P'+r+c)
  return (z.label.split(' · ')[1]||'Sans gravure')+' '+pal(a.colors[z.id]).name.toLowerCase()+' '
 })+'</p>')
}
function hint(){
 const s=current() ,d=derived(l,a),h=s.help.slice()
 if(s.kind==='verdict'){
  if(salonMissing(a).length)return salonFinal()
  return '<p>'+[sealPage()?'Le numéro du panneau de Céleste correspond à une place à table. Regarde le bracelet à cette place.':'La lampe place la lune en premier. Le chiffre de la première encoche est le nombre de lunes sur fond Fraise.',sealPage()?'Cherche le numéro du panneau commun dans le plan de table. Utilise le bracelet de cette place sur le portrait qui porte la même broche.':'Pour la première encoche, cherche les lunes sur les cases rouges. Une seule convient. Peins le nombre 1, puis fais la même chose pour les deux autres motifs.',d.digits.join('')+' · '+l.names[d.who-1]+' · '+l.proofs[d.proof-1]][helpPage]+'</p>'+(helpPage===2?'':btn('more',helpPage===0?'Expliquer':'Voir la réponse','secondary'))
 }
 if(s.kind==='code'&&!available(s,a))return chestClues()
 if(!available(s,a))return '<p>Commence par rassembler les indices manquants.</p>'+join(pending(s.id),id=>trail(step(id).object))
 if(s.kind==='paint'){
  const plan=infer(l,s,{}),sequence=s.id==='pins'?['D3','D2','D1']:s.id==='lamp'?['B','A','C']:plan.order
  const k=sequence.find(k=>plan.forced[k]!==a.colors[k])
  if(!k)return '<p>Tu peux vérifier ce groupe.</p>'
  if(s.id==='patch'&&painted(s.zones)>0)h[0]=plan.why[k]
  if(s.id==='lamp'&&k!=='B')h[1]=k==='A'?'Retire le numéro du ruban de 5 pour trouver celui de l’abat-jour.':'Double le numéro de l’abat-jour pour trouver celui du socle.'
  if(s.id==='pins'&&k!=='D3')h[1]=k==='D2'?'La voisine immédiate de Ciel doit porter Sauge.':'Il reste une seule couleur disponible pour le dernier portrait.'
  if(s.id==='books'&&Number(k.slice(1))>3)h[1]=plan.why[k]
  if(l.lock&&painted(s.zones)>0)h[1]=plan.why[k]
  h[1]+=' Observe '+(s.id==='patch'?zone(k).label.split(' · ')[0]:zone(k).label)+'.'
  h[2]=(s.id==='patch'?zone(k).label.split(' · ')[0]:zone(k).label)+' · '+(s.id==='lamp'?'pot '+plan.forced[k]+' · ':'')+desc(plan.forced[k])+'.'
 }else if(s.kind==='trace'){
  const m=scene(l.mural)
  h[2]=m.solve()[0].map((k,i)=>l.mural.cast[i]+' · '+m.xy(k)).join('<br>')
 }else if(s.kind==='instrument'){
  const answer=beam(s.id,instruments[s.id].goal).map(hue)
  h[2]=s.id==='lights'?'Peins uniquement Fraise AD, Fraise DE, Miel AB, Miel BC et Ciel CD.':s.id==='vials'?['Haut','Milieu','Bas'].map((h,i)=>h+' de A à D · '+answer.slice(4*i,4*i+4).join(' – ')).join('<br>'):answer.map((c,i)=>letters5[i]+' · '+c).join('<br>')
 }else if(s.kind==='lock')h[2]='Lentilles · '+d.digits.map(hue).join(' – ')
 else h[2]=({symbol:l.motif,letters:d.ids.map(k=>k.slice(1)).join(' · '),code:d.digits.join(''),seats:l.names.map((n,i)=>n+' · '+d.places[i]).join(', '),verdict:l.names[d.who-1]+' · '+l.proofs[d.proof-1]})[s.kind]
 return '<p>'+h[helpPage]+'</p>'+(helpPage===2?'':btn('more',helpPage===0?'Expliquer':'Confirmer et voir la réponse','secondary'))
}
function dialogBody(){
 const s=current()
 switch(modal){
  case 'restart':return ['Recommencer le niveau ?', '<p>Les couleurs, les notes, les indices et les récompenses de cette enquête seront effacés. La toile sera vierge et le compteur d’erreurs de ce tableau repartira à zéro.</p>'+btn('reset','Oui, recommencer','primary')+btn('close','Annuler','secondary')]
  case 'incompatible':return ['Sauvegarde incompatible','<p>Remplacer la partie locale ou continuer sans sauvegarder ?</p>'+btn('reset','Remplacer et recommencer','primary')+btn('close','Continuer sans sauvegarder','secondary')]
  case 'list':return ['Mode texte',zoneList()]
  case 'help':return [['Indice','Le raisonnement','La réponse'][helpPage],hint()+btn('close','Reprendre','primary')]
  case 'quilt':return ['Les gravures','<p>Compte seulement les gravures des cases <b>Fraise</b>. Ignore les cases Ciel et les losanges.</p>'+mini('patch')+'<details><summary>Lire les gravures en texte</summary>'+mosaicText()+'</details>'+btn('close','Retour au coffre','secondary')]
  case 'review':{
   const r=step(review)
   return [r.title,mini(r.object)+'<section>'+reveal(r.id)+'</section>'+btn('open:'+r.object,'Voir sur la toile','primary')+btn('book','Retour au carnet','secondary')]
  }
  case 'clues':if(s .kind==='trace')return [s .title,'<p>'+s .prompt+'</p><p>Le petit numéro indique le '+(l.lock?'secteur':'panneau')+'. Les hachures repèrent les lignes et colonnes prises par les autres couleurs. Pour déplacer une teinte, sélectionne-la et repeins une case. Retouche sa case pour l’effacer.</p>'+join(l.mural.hints,(h,i)=>'<p><b>'+l.mural.cast[i]+'</b> · '+h+'</p>')+btn('close','Continuer','secondary')]
   if(s .kind==='instrument')return [s .title,'<p>'+s .prompt+'</p><div class="lab">'+labClues(s )+'</div><p>Tu peux annuler ou rétablir cet instrument sans pénalité. Seules les vérifications incorrectes ajoutent une erreur.</p>'+btn('close','Continuer','secondary')]
   if(s .kind==='lock')return [s .title,'<p>'+l.note+'</p>'+join(s .requires.filter(has),id=>'<section>'+reveal(id)+'</section>')+btn('close','Retour au télescope','secondary')]
   return [s .id==='patch'?'Lire la mosaïque':s .title,'<p>'+s .prompt+'</p>'+rules(s )+(s .id==='symbol'?'<p>Observe la silhouette qui se détache du fond ciel.</p>':'')+(s .id==='letters'?'<p>'+step('books').reveal+'</p>':'')+(['code','verdict'].includes(s .id)?chestClues():'')+(['seats','verdict'].includes(s .id)?evidence():'')+btn('close','Retour à la toile','secondary')]
  case 'book':return ['Carnet de Céleste','<p>'+l.intro+'</p><p>« '+l.note+' »</p><h3>Mes pistes</h3><div class="booknav">'+join(paths,id=>trail(id,true))+'</div>'+btn('journal','Prélever une couleur','secondary')+'<h3>Découvertes</h3>'+
   join(a.proofs,id=>'<div class="proof"><div>'+mini(step(id).object,step(id).view)+'</div><section>'+reveal(id)+'</section>'+btn('review:'+id,'Revoir','text')+'</div>')+progress()+btn('restart',icon('restart')+'Recommencer le niveau','secondary')]
 }
 return ['','']
}

function render(){
 const old=document.activeElement               ,active=old?.dataset.a,scroll=dlg.scrollTop,previous=dlg.dataset.name
 const p=byId('panel'),offset=p.scrollTop,kind=a.active+':'+(current()?.id||'')
 app.classList.toggle('full',full)
 app.dataset.scene=a.active
 byId('score').textContent=score(a)
 app.classList.toggle('freeMode',isDecor()&&a.free)
 const tool=app.querySelector             ('.tools [data-a="studio"]') 
 tool.style.display=l.lock&&!has('verdict')?'none':''
 tool.setAttribute('aria-pressed',String(isDecor()&&a.free))
 tool.title=isDecor()&&a.free?(resumeScene?'Reprendre la piste':'Retour au tableau'):'Coloriage libre'
 tool.setAttribute('aria-label',isDecor()&&a.free?'Quitter le coloriage libre':tool.title)
 draw()
 p.className=a.active==='room'?'hub':'work'+(isDecor()&&a.free?' coloring':'')
 p.innerHTML=panel();deskPost()
 p.scrollTop=kind===lastKind&&!error?offset:0
 lastKind=kind
 byId('warning').textContent=warning
 if(modal){
  const [title,body]=dialogBody()
  dlg.innerHTML='<div class="dlghead"><h2 id="dlgtitle">'+title+'</h2>'+ib('close','close','Fermer')+'</div>'+body
  dlg.setAttribute('aria-labelledby','dlgtitle')
  if(!dlg.open){origin=active||'';dlg.showModal()}
  dlg.scrollTop=previous===modal?scroll:0
 }else if(dlg.open){dlg.close();dlg.innerHTML=''}
 dlg.dataset.name=modal
 const target=previous&&!modal?origin:active
 if(target)(modal?dlg:app).querySelector             ('[data-a="'+target+'"]')?.focus({preventScroll:true})
 if(!modal&&active?.startsWith('open:')&&app.dataset.scene===active.slice(5))p.scrollTop=0
 if(modal&&!dlg.contains(document.activeElement))dlg.querySelector('button')?.focus({preventScroll:true})
 if(isDecor()&&a.number>0){
  const strip=app.querySelector('.swatches'),item=strip?.querySelector('.sel')
  if(item&&strip){const b=item.getBoundingClientRect(),r=strip.getBoundingClientRect();if(b.right>r.right||b.left<r.left)strip.scrollLeft+=b.left-r.left-(r.width-b.width)/2}
 }
}
function nextNumber(from       ){
 for(let i=1;i<=l.palette.length;i++){const n=(from+i-1)%l.palette.length+1;if(numberLeft(n).length)return n}
 return from
}
function snapshot(){
 if(sim)simHistory.push(structuredClone({trial,notes:a.notes,sel}))
 else historyStack.push(structuredClone({prints:a.prints,lab:a.lab,inks:a.inks,digits:a.digits,colors:a.colors,notes:a.notes,number:a.number,flat:a.flat,details:a.details}))
}
function hit(k       ){
 const z=zone(k),s=current()
 if(!z)return
 if(isDecor()){
  if(z.type!=='decor'){
   if(!a.free||l.lock&&!has('verdict')){choose(z.group);return}
   const value=Math.max(0,a.number)
   if((a.inks[k]||0)!==(value&&a.plain?value+32:value)){
    snapshot();paint(l,a,k,value);announce(z.label+' · '+(value?pal(value).name:'Couleur d’origine'))
   }
   return
  }
 }else{
  if(z.group!==a.active){choose(z.type==='decor'?'decor':z.group,z.group);return}
  if(!s)return
  if(s.kind==='instrument'){
   const i=s.zones.indexOf(k)
   if(selectedInk()<0){if(s.id!=='lights'){pickZone=k;say(z.label+' · Choisis la couleur.')}else say('Touche un fil ou son étiquette pour colorer les deux lanternes.');return}
   if(s.id==='lights'){paintLight(s,i);return}
   if(i>=0){lastTouch=k;dab(s,i)}
   return
  }
  if(s.kind==='letters'){
   if(!a.letters.includes(k)&&a.letters.length<6)a.letters.push(k)
   announce(a.letters.map(x=>l.letters[Number(x.slice(1))-1]).join(''));return
  }
  if(s.kind==='seats'){person=+k.slice(1);announce(l.names[person-1]);return}
  if(s.kind!=='paint')return
 }
 if(sim){sel=k;announce(z.label+' · '+(a.notes[k]||[]).map(desc).join(' ou '));return}
 const v=brushFor(z,a)
 if(!v){
  sel=sel===k?'':k
  if(sel)say((s?.id==='patch'?z.label.split(' · ')[0]:z.label)+' · Choisis sa couleur.')
  return
 }
 sel=''
 if(isDecor()&&!a.free&&v===-1&&!a.colors[k]){say('La gomme est active. Touche une couleur pour reprendre.');return}
 if((a.colors[k]||0)===Math.max(0,v)&&(!v||!!a.flat[k]===(isDecor()&&a.free&&a.plain)))return
 snapshot()
 if(paint(l,a,k,Math.max(0,v))){
  announce(z.label+' · '+desc(a.colors[k])+' · '+count(a)+' sur '+l.zones.length)
  if(isDecor()&&!a.free&&v>0)a.number=numberLeft(v).length?v:nextNumber(v)
  if(count(a)===l.zones.length)say('La toile est signée par Céleste !')
 }
}
function act(cmd       ){
 if(cmd==='lesson'){showLesson();return}
 if(phoneAction(cmd))return
 const [event,value]=cmd.split(':')
 if(displayAction(event,value))return
 const final=!home&&(fileIndex<0?event==='validate'&&value==='verdict'&&!has('verdict'):event==='checkFile'&&painting().step===2&&!painting().won)
 gameCommand(cmd)
 if(final&&(fileIndex<0?has('verdict'):painting().won))revealCanvas(true)
}
function gameCommand(cmd       ){
 const [op,v]=cmd.split(':'),n=Number(v)
 if(!home&&fileIndex<0&&has('verdict')&&['wax','notch','countPot','who','proof','lens'].includes(op))return
 if(instrumentAction(op,v))return
 if(deskAction(op,v)||storageAction(op,v)||evidenceAction(op,v))return
 if(fileIndex>=0){fileAct(op,v);return}
 const s=current()
 message='';error=false
 switch(op){
  case 'byNumber':a.free=false;choose('decor');if(a.number<1||!numberLeft(a.number).length)a.number=nextNumber(0);break
  case 'studio':case 'resume':{
   const cameraBefore={...a.camera},previous=a.active
   if(op==='resume'||isDecor()&&a.free){
    const target=resumeScene||'room'
    choose(target)
    if(target!=='room')a.camera=cameraBefore
   }else{
    a.free=true;if(a.number<1)a.number=1
    choose('decor')
    if(!['room','decor'].includes(previous))resumeScene=previous
    a.camera=cameraBefore
   }
   break
  }
  case 'room':choose('room');break
  case 'open':if(names.includes(v))choose(v);else if(l.objects[v])choose('decor',v);break
  case 'fit':focusObject('room');break
  case 'full':full=!full;if(full){focusObject('room');clearTrial()}break
  case 'close':modal='';break
  case 'book':case 'list':case 'quilt':case 'restart':case 'clues':modal=op;break
  case 'reset':blocked=false;warning='';a=fresh(l);full=false;choose('room');lastKind='';announce('Niveau recommencé. Toile vierge.');break
  case 'pin':a.pinned=a.pinned===v?'':v;modal='';break
  case 'review':if(has(v)){review=v;modal='review'}break
  case 'help':if(!s)return;helpPage=0;modal='help';a.help[s .id]=Math.max(1,a.help[s .id]||0);break
  case 'more':helpPage=Math.min(2,helpPage+1);a.help[s .id]=Math.max(a.help[s .id],helpPage+1);break
  case 'zone':hit(v);break
  case 'tint':if(s?.kind==='trace'){sector=0;a.brush=n+1;if(pickZone){paintMural(+pickZone);pickZone=''}}break
  case 'spot':if(s?.kind==='trace')paintMural(n);break
  case 'thread':if(s?.id==='lights'&&screens[n]){sel='ink'+screens[n][0];dab(s,n)}break
  case 'pigment':sel='ink'+n;if(pickZone){const k=pickZone;pickZone='';if(k.startsWith('lens')){act('lens:'+k.slice(4));return}else hit(k)}announce(n?'Pinceau · '+hue(n):'Gomme');break
  case 'lens':if(s?.kind==='lock'&&available(s,a)&&n>=0&&n<4){
   const pigment=selectedInk()
   if(pigment<0){pickZone='lens'+n;say('Lentille '+(n+1)+' · Choisis une couleur dans les paires.');break}
   if(a.digits[n]!==pigment){snapshot();a.digits[n]=pigment}
   announce('Lentille '+(n+1)+' · '+(pigment?hue(pigment):'Vierge'))
  }break
  case 'dab':if(s?.kind==='instrument')hit(v);break
  case 'sector':sector=sector===n?0:n;pickZone='';break
  case 'eclipse':if(line===n){line=duo;duo=-1}else if(duo===n)duo=-1;else{duo=line;line=n}break
  case 'labReset':if(s?.kind==='instrument')dab(s,-1);break
  case 'validate':{
   if(modal==='list')modal=''
   if(!s||s.id!==v||sim)break
   const issue=validateStage(l,a,s.id)
   if(issue){
    if(s.id==='patch')line=s.rules.findIndex(r=>r.text===issue)
    say(issue+' · '+score(a),true)
   }
   else{
    historyStack=[];clearTrial()
    if(v==='verdict'){choose('room');announce(s.reveal)}
    else if(done(a.active))announce(s.reveal)
    else say(s.reveal)
   }
   break
  }
  case 'sim':sim=true;break
  case 'line':if(s?.id==='patch'){line=line===n?-1:n;modal='';byId('panel').scrollTop=0;announce(line<0?'Repère retiré.':s.rules[n].text)}break
  case 'real':clearTrial();announce('Peinture · '+count(a)+' surfaces peintes.');break
  case 'clear':snapshot();trial={};break
  case 'try':if(sim&&sel){
   snapshot();trial[sel]=n
   const r=infer(l,s ,a.colors,trial)
   announce(r.conflict||zone(sel).label+' · '+desc(n)+' · '+[...new Set(Object.values(r.excluded).flatMap(Object.values))].join(' '))
  }break
  case 'why':{const [k,num]=v.split('-');say(infer(l,s ,a.colors,trial).excluded[k][num]);break}
  case 'color':
   if(sim&&sel){
    snapshot();const marks=a.notes[sel]||[]
    if(marks.includes(n))a.notes[sel]=marks.filter(x=>x!==n)
    else if(marks.length<2)a.notes[sel]=[...marks,n]
    else say('Retire une des deux notes pour en changer.')
    announce(zone(sel).label+' · '+a.notes[sel].map(desc).join(' ou '))
   }else if(isDecor())a.number=n
   else {a.brush=n;if(sel)hit(sel)}
   break
  case 'plain':case 'texture':a.plain=op==='plain';break
  case 'detail':if(isDecor()&&a.free&&l.details[v]&&(!isLens(a,v)||has('verdict'))){
   modal=''
   snapshot()
   paint(l,a,v,Math.max(0,a.number))
   announce(l.details[v]+' · '+(a.number>0?pal(a.number).name:'Couleur d’origine'))
  }break
  case 'numbers':case 'free':a.free=op==='free';if(a.number<1)a.number=1;if(!a.free&&!numberLeft(a.number).length)a.number=nextNumber(a.number);break
  case 'erase':if(isDecor())a.number=a.number===-1?nextNumber(0):-1;else {a.brush=a.brush===-1?0:-1;if(sel)hit(sel)}break
  case 'undo':if(sim&&simHistory.length){
   const b=simHistory.pop();trial=b.trial;a.notes=b.notes;sel=b.sel
  }else if(!sim&&historyStack.length){sel=l.lock&&sel.startsWith('ink')?sel.slice(0,4):'';Object.assign(a,historyStack.pop())}break
  case 'symbol':a.symbol=l.symbols[n];break
  case 'remove':a.letters.pop();break
  case 'person':person=n;break
  case 'seat':if(person){a.places=a.places.map(x=>x===n?0:x);a.places[person-1]=n;person=0}break
  case 'who':casePage=1;a.who=n;break
  case 'proof':a.proof=n;break
  case 'search':{
   if(a.number<1||!numberLeft(a.number).length)a.number=nextNumber(Math.max(0,a.number))
   const target=numberLeft(a.number)[0]
   if(target){camera({...target,z:3.5});say(target.label)}else say('Tout le décor est peint.')
  }break
  case 'in':case 'out':camera({...a.camera,z:a.camera.z*(op==='in'?1.4:1/1.4)});break
 }
 save();render()
 if(op==='zone'&&isDecor()&&(a.colors[v]||a.inks[v]))for(const el of art().querySelectorAll('[data-zone="'+v+'"]')){
  el.classList.remove('painted');el.getBoundingClientRect();el.classList.add('painted')
 }
}
document.addEventListener('change',ev=>{
 const el=ev.target                     
 if(el.id==='profiles'){pickProfile(+el.value);menu();return}
 if(el.dataset.dial!==undefined){a.digits[+el.dataset.dial]=+el.value;message='';save();render();document.querySelector             ('[data-dial="'+el.dataset.dial+'"]')?.focus({preventScroll:true})}
})
dlg.addEventListener('cancel',e=>{e.preventDefault();act('close')})
document.addEventListener('keydown',e=>{
 if(dlg.open||exhibitDialog.open)return
 if(home){if(e.key==='Escape'&&location.hash==='#tableaux')menu(false);return}
 if(fileIndex>=0&&e.key==='Escape'){act(full?'full':painting().step<0?'gallery':'path:-1');return}
 if(e.key==='Escape'){act(full?'full':'room');return}
 if(e.target!==byId('canvas'))return
 if(e.key==='+'||e.key==='=')act('in')
 else if(e.key==='-')act('out')
 else if(e.key==='Home')act('fit')
 else if(e.key.startsWith('Arrow')){
  e.preventDefault();const p=a.camera
  camera({...p,x:p.x+((e.key==='ArrowRight'?1:0)-(e.key==='ArrowLeft'?1:0))*140/p.z,y:p.y+((e.key==='ArrowDown'?1:0)-(e.key==='ArrowUp'?1:0))*140/p.z});save()
 }
})
document.addEventListener('click',ev=>{
 const el=ev.target           
 const cmd=el.closest             ('[data-a]')?.dataset.a
 if(cmd){act(cmd);return}
 if(el===dlg&&ev.clientY<dlg.getBoundingClientRect().top)act('close')
})
function tap(t        ,point         ){
 if(full){act('full');return}
 if(sampleObject(t))return
 const cmd=t.closest            ('[data-paintcmd]')?.dataset.paintcmd;if(cmd){act(cmd);return}
 if(fileIndex>=0){
  if(t.closest('[data-rope]')){if(painting().step!==3)act('path:3');return}
  let hit=t.closest            ('[data-ink]')?.dataset.ink
  // Les sapins et la croisée laissent passer le pinceau vers le paysage.
  if(chapters[fileIndex][painting().step]?.mode==='landscape'&&/^d([7-9]|1[0-5])$/.test(hit||'')){
   const under=[...art().querySelectorAll('[data-ink^="g"]')].reverse().find(node=>
    node.isPointInFill(point.matrixTransform(art().getScreenCTM()).matrixTransform(node.getScreenCTM().inverse())))
   if(under)hit=under.dataset.ink
  }
  const part=t.closest            ('[data-part]')?.dataset.part
  const k=part&&!(painting().step===studioStep&&hit?.startsWith('d'))?part:hit
  if(k)act('touch:'+k)
  return
 }
 if(!l.lock&&a.active==='chest'&&!salonMissing(a).length&&t.closest('[data-object="portraits"]')&&!has('verdict')){
  act('who:'+Math.max(1,Math.min(3,Math.floor((point.x-356)/211)+1)));return
 }
 if(t.closest('.windowGrid')){
  if(a.active!=='trace'){act('open:trace');return}
  const k=t.closest            ('[data-print]')?.dataset.print
  if(k!==undefined){
   if(l.lock&&(a.brush===0||t.closest("[data-sector-key]"))){act('sector:'+(scene(l.mural).room(+k)+1));return}
   act('spot:'+k)
  }
  return
 }
 const lens=t.closest            ('[data-lens]')?.dataset.lens
 if(lens!==undefined){act('lens:'+lens);return}
 const why=t.closest            ('[data-reason]')?.dataset.reason
 if(why){act('why:'+why);return}
 if(isDecor()&&!a.free){
  const k=nearestNumber(decor(),a,point,art().getScreenCTM()?.a||1)
  if(k){act('zone:'+k);return}
 }
 if(current()?.id==='patch'){
  const i=t.closest            ('[data-line]')?.dataset.line
  if(i!==undefined){act('line:'+i);return}
  if(point.x>=334&&point.x<669&&point.y>=714&&point.y<1049){
   act('zone:P'+(1+Math.floor((point.y-714)/67))+(1+Math.floor((point.x-334)/67)));return
  }
 }
 if(l.lock&&a.active==='clock'&&!isDecor()&&Math.hypot(point.x-210,point.y-603)<=193&&!t.closest('[data-zone]')){
  const index=stops(atLab(step('clock'),a)).length
  if(index<4)act('dab:H'+(index+1))
  return
 }
 const group=t.closest            ('[data-object]')?.dataset.object
 if(l.lock&&group==='scope'&&isDecor()&&!has('verdict')&&/^T5[5-8]$/.test(t.closest            ('[data-detail]')?.dataset.detail||'')){act('open:scope');return}
 if(l.lock&&group==='scope'&&t.closest('[data-zone]')&&isDecor()){act('zone:'+t.closest            ('[data-zone]') .dataset.zone);return}
 if(isDecor()&&a.free){
  const detail=t.closest            ('[data-detail]')?.dataset.detail
  if(detail){act('detail:'+detail);return}
  const id=t.closest            ('[data-zone]')?.dataset.zone
  if(id){act('zone:'+id);return}
  if(!group||group==='room')return
 }
 const target=t.closest            ('[data-target]')?.dataset.target
 if(target){act('zone:'+target);return}
 if(!group||group==='room'){if(a.active!=='room')act('room');else if(a.camera.z!==1)act('fit');return}
 const d=decor().some(z=>z.group===group)
 if(l.lock&&group==='scope'&&!isDecor()){act('open:scope');return}
 if(!(isDecor()&&(d||a.free))&&a.active!==group){act('open:'+group);return}
 let k=t.closest            ('[data-zone]')?.dataset.zone
 if(l.lock&&['orbits','lights','vials','clock'].includes(group)&&!k){
  const ranked=l.zones.filter(z=>z.group===group).map(z=>({id:z.id,d:Math.hypot(point.x-z.x,point.y-z.y)})).sort((u,v)=>u.d-v.d)
  if(group==='clock'){
   const i=stops(atLab(step('clock'),a)).length
   if(i<4)k='H'+(i+1)
  }else if(ranked[0].d<=63)k=ranked[0].id
 }
 if(group==='portraits')k='D'+Math.max(1,Math.min(3,Math.floor((point.x-356)/211)+1))
 if(group==='books')k=t.closest            ('[data-book]')?.dataset.book
 if(group==='patch')k=t.closest            ('[data-cell]')?.dataset.cell
 if(group==='lamp'&&!k&&point.y<760)k=point.y<573?'A':point.y<699?'B':'C'
 if(d&&!k){
  const g=t.closest('[data-object]') 
  const z=[...g.querySelectorAll                    ('[data-zone]')].reverse().find(node=>{
   const p=point.matrixTransform(art().getScreenCTM() ).matrixTransform(node.getScreenCTM() .inverse());return node.isPointInFill(p)
  });k=z?.dataset.zone
 }
 if(k)act('zone:'+k)
 else if(d&&!isDecor())act('open:'+group)
}
// Les coordonnées du geste restent dans le repère du SVG, même en mode portrait.
function bindGestures(){
 const surface=byId('canvas'),points=new Map                 ()
 let gesture    =null,skip=false,stroke    =null
 const tile=(p         )=>p.x>=334&&p.x<669&&p.y>=714&&p.y<1049?'P'+(1+Math.floor((p.y-714)/67))+(1+Math.floor((p.x-334)/67)):''
 function swipeTo(q         ){
  const from=stroke.last,steps=Math.max(1,Math.ceil(Math.hypot(q.x-from.x,q.y-from.y)/12))
  for(let i=1;i<=steps;i++){
   const k=tile(new DOMPoint(from.x+(q.x-from.x)*i/steps,from.y+(q.y-from.y)*i/steps))
   if(!k||stroke.used.has(k))continue
   stroke.used.add(k)
   if(paint(l,a,k,Math.max(0,a.brush)))art().querySelector('[data-zone="'+k+'"]')?.setAttribute('fill',a.brush>0?'url(#c'+a.brush+')':'#fffdf8')
  }
  stroke.last=q
 }
 const coords=(e             )=>new DOMPoint(e.clientX,e.clientY)
 const midpoint=()=>{
  const [p,q]=[...points.values()]
  return q?new DOMPoint((p.x+q.x)/2,(p.y+q.y)/2):p
 }
 const distance=()=>{const [p,q]=[...points.values()];return q?Math.max(1,Math.hypot(p.x-q.x,p.y-q.y)):1}
 const start=(target                 )=>{
  const matrix=art().getScreenCTM() .inverse()
  gesture={target,matrix,at:midpoint(),distance:distance(),camera:{...a.camera}}
 }
 surface.addEventListener('pointerdown',e=>{
  if(e.button!==0)return
  points.set(e.pointerId,coords(e));surface.setPointerCapture(e.pointerId)
  skip=points.size>1;start(e.target)
  if(stroke&&skip){Object.assign(a,historyStack.pop());stroke=null;render()}
  if(!skip&&fileIndex<0&&!sampling&&!sim&&!full&&toolMode==='line'&&current()?.id==='patch'&&a.brush){
   const q=gesture.at.matrixTransform(gesture.matrix)
   if(tile(q)){snapshot();stroke={last:q,used:new Set()};swipeTo(q)}
  }
 })
 surface.addEventListener('pointermove',e=>{
  if(!gesture||!points.has(e.pointerId))return
  points.set(e.pointerId,coords(e))
  const g=gesture,p=midpoint()
  if(stroke){swipeTo(p.matrixTransform(g.matrix));return}
  if(Math.hypot(p.x-g.at.x,p.y-g.at.y)>8)skip=true
  if(!skip)return
  if(points.size===1&&g.target?.hasAttribute?.('data-rail'))return
  const anchor=g.at.matrixTransform(g.matrix)
  const c=scaleAt(g.camera,distance()/g.distance,anchor.x,anchor.y)
  c.y=anchor.y+(g.camera.y-anchor.y)*g.camera.z/c.z
  const unit=g.matrix.a*g.camera.z/c.z
  camera({x:c.x-(p.x-g.at.x)*unit,y:c.y-(p.y-g.at.y)*unit,z:c.z})
 })
 function finish(e             ){
  if(!points.has(e.pointerId))return
  points.delete(e.pointerId)
  if(points.size){skip=true;start(null);return}
  const g=gesture;gesture=null
  if(stroke){
   if(e.type==='pointerup')swipeTo(coords(e).matrixTransform(g.matrix))
   else Object.assign(a,historyStack.pop())
   stroke=null;save();render();return
  }
  if(g?.target?.hasAttribute?.('data-rail')&&e.type==='pointerup'&&Math.abs(e.clientX-g.at.x)>15){
   act(e.clientX>g.at.x?'slide':'slideBack');return
  }
  if(g&&!skip&&e.type==='pointerup'&&Math.hypot(e.clientX-g.at.x,e.clientY-g.at.y)<=8)tap(g.target,g.at.matrixTransform(g.matrix))
  else save()
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(type,finish)
 surface.addEventListener('wheel',e=>{
  e.preventDefault()
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(art().getScreenCTM() .inverse())
  const c=scaleAt(a.camera,Math.exp(-Math.max(-180,Math.min(180,e.deltaY))*.0025),p.x,p.y)
  c.y=p.y+(a.camera.y-p.y)*a.camera.z/c.z
  camera(c);save()
 },{passive:false})
}
window.addEventListener('resize',resizePhone)
try{localStorage.setItem(base+':probe','1');localStorage.removeItem(base+':probe');localOK=true;profile=Number(localStorage.getItem(base))||1}catch{}
pickProfile(Number.isInteger(profile)&&profile>=1&&profile<=6?profile:1)
window.addEventListener('hashchange',navigateSite)
navigateSite()

}
