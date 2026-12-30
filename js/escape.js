import {seamNumber,identifyCaller} from './deductions.js?v=21'
import {cases,range} from './cases.js?v=21'
import {pigments,rooms,solutions,arrangements,readPainting,decorCounts} from './toiles.js?v=21'
// Les lettres sont des identifiants de calques, indépendants de l’ordre des pistes.
export const tracks='abcefghi'
export const studioStep=9
export const paintedObjects=[
 {e:[113,114,115,116,117],f:[42,52,69,61,47],g:[6,7,8,9,10]},
 {e:[82,86,90,94],f:[23,24,25,26],g:[47,48,50,49],h:[41,44,42,43]},
 {e:[],f:[],g:[2,3,4,5,6],h:[26,25,27],i:[51,52,50,54,55,56]}
]
export const disc=[1,6,4,3,2,5]
export const advance=(v       ,steps       )=>disc[(disc.indexOf(v)+steps+12)%6]
const colourBits=[0,1,2,5,4,6,3],bitsOf=(v       )=>colourBits.indexOf(v)
export function overlay(v       ,b       ){
 if(b<1)return 0
 const mask=bitsOf(v)^bitsOf(b)
 return mask===7?v:colourBits[mask]
}
export const blend=(a       ,b       )=>a&&b?colourBits[bitsOf(a)|bitsOf(b)]:0
export function playInk(values         ,k       ,ink       ,mode       ){
 const v=values.slice()
 if(mode==='fold'){
  for(const h of [k,(k+1)%5])v[h]=[0,1,4][([0,1,4].indexOf(v[h])+1)%3]
 }else if(mode==='mix')v[k]=overlay(v[k],ink)
 else{
  if(mode==='owner'&&ink>0&&v.includes(ink))v[v.indexOf(ink)]=0
  v[k]=Math.max(0,ink)
 }
 return v
}
export function tickRoute(v         ){
 const path         =[]
 let pos=0
 while(!path.includes(pos)){
  path.push(pos)
  if(!v[pos])return {path,stop:-1}
  pos=(pos+({1:1,2:3,4:5})[v[pos]])%6
 }
 return {path,stop:pos}
}
export const trueCalls=[p=>p[2]===p[4],p=>p[2]===2,p=>p[0]===p[1],p=>p[1]!==p[5],p=>p[2]===p[3],p=>p[0]===2]
export const ticketPairs=[[1,2],[3,1],[4,1],[1,3]]
export const signatureCards=[['Jeanne',2,3,1],['Noé',3,5,2],['Maïa',3,2,3],['Oscar',1,2,4],['Lucie',2,5,5]]
export const sockets=[6,5,3]
export const dialHours=['12 h','2 h','4 h','6 h','8 h','10 h']
export const digits={1:2,2:1,3:4,4:3}
export const vaultNumber=(v         )=>1+(v.reduce((sum,n)=>sum+digits[n],0)-1)%7
const serial=(n       )=>range(n).map(i=>String(i+1))
const chooseOne=(pool         ,fn                      )=>{
 const result=arrangements(pool,[['règles',fn]])
 if(result.length!==1)throw Error('Plusieurs réponses ou piste impossible · '+result.length)
 return result[0]
}
const job=(name       ,mode       ,keys         ,inks         ,target         ,focus         ,sample       ,action       ,rules         ,hint       ,needs         =[],alt='')=>({name,mode,keys,inks,target,focus,sample,action,rules,hint,needs,alt})
function carry(j       ,i       ,sample       ,alt       ){
 const d=rooms[j]
 return job(d.names[i],i?'paint':'owner',d.marks,i?[...new Set(d.inks)]:pigments.slice(0,d.marks.length),solutions[j].values[i],d.focus[i],sample,d.actions[i],d.clues[i].map(r=>r[0]),d.tips[i],[],alt)
}
const allPrior=(count       )=>range(count).filter(i=>i!==2)
export function theatreActs(){
 const masks=carry(0,0,'160 268 118 118','De gauche à droite, A, B, C, D et E.')
 const seats=job('Les billets déchirés','tickets',serial(5),[1,2,3,4],chooseOne([4,1,1,2,3],p=>ticketPairs.every(([x,y])=>p.some((v,i)=>v===x&&p[i+1]===y))),[500,1245,1.12],'245 1190 110 110',
 'Peins les cinq fauteuils numérotés tout en bas du dessin. Les flèches des billets vont de gauche à droite et relient deux sièges voisins.',
 ['Fais coïncider la fin d’un morceau avec le début du suivant. La couleur commune ne compte que pour un seul siège.','Utilise chaque morceau une fois, sans le retourner.'],
 'Une couleur apparaît à gauche d’un billet sans jamais apparaître à droite. C’est le début de la rangée.',[],'Les fauteuils 1 à 5 vont de gauche à droite.')
 const lamps=job('La rampe à filtres','mix',masks.keys,[1,2,4],chooseOne([5,3,6,5,3],p=>p[0]===p[3]&&p[1]===p[4]&&p[0]!==3&&p[0]!==6),[500,1000,1.09],'781 963 168 160',
 'Pose deux filtres différents sur chaque lampe. Retouche avec le même pinceau pour retirer son filtre. Le mélange se voit sur scène.',
 ['Chaque paire de filtres sert deux fois, sauf Fraise + Miel qui ne sert qu’une fois.','A et D sont identiques, tout comme B et E.','La lampe A utilise un filtre Fraise.'],
 'Le seul mélange sans Ciel doit être en C. Quel autre mélange contient Fraise ?',[],'Les cinq lampes A à E se lisent de gauche à droite.')
 const cloth=job('Les rideaux liés','fold',['1','2','3','4','5'],[1,4],[4,1,1,4,1],[500,210,1.04],'340 0 137 137',
 'Touche un pan numéroté. Les cordes font avancer ce pan ET le suivant d’une teinte. Le 5 entraîne le 1.',
 ['Cycle du tissu · blanc → Fraise → Miel → blanc.','Le régisseur veut du Miel sur les pans 1 et 4. Les trois autres doivent être Fraise.'],
 'Pars du blanc. Les pans 2 et 3 finissent identiques et reçoivent tous deux les touches du 2. Il faut donc toucher 1 et 3 autant de fois. Compare ensuite les pans 1 et 4.',[],'Les deux pans latéraux sont 1 et 5. Les trois pans du haut sont 2, 3 et 4.')
 const offset=lamps.target.filter(x=>x===6).length
 const stars=job('Le reflet des coulisses','stars',serial(5),[1,2,3,4,5],range(5).map(k=>masks.target[(4-k+offset)%5]),[553,493,2.65],'425 512 125 125',
 'Peins les cinq étoiles numérotées à droite de la lune. La toile de fond reflète les masques, puis elle glisse sur un rail.',
 ['Lis les couleurs des masques de E à A. Place-les mentalement de gauche à droite.','Décale ensuite toute la rangée vers la droite d’une étoile par lampe Pêche. Chaque teinte qui sort à droite revient à gauche.'],
 'Il y a une seule lampe Pêche. Après inversion, la dernière couleur de la rangée revient donc sur l’étoile 1.',[0,1],'Lis les étoiles 1 à 5 de gauche à droite, sans tenir compte de leur hauteur.')
 const victim=masks.target.indexOf(5),other=lamps.target.findIndex((v,i)=>i!==victim&&v===lamps.target[victim])
 const finale=job('Le dernier accord','final',rooms[0].parts,[1,2,3,4,5],[stars.target[seamNumber(cloth.target)-1],masks.target[other],seats.target[victim]],[483,727,1.46],'378 628 242 242',
 'Peins les trois parties du piano et de sa banquette. Chaque masque dépend de la lampe de même lettre. Victor et le coupable ont reçu la même lumière. Les fauteuils 1 à 5 correspondent aux masques A à E.',
 ['I · Couvercle — additionne les nœuds pleins des cinq cordes. Prends la couleur de l’étoile portant ce total.','II · Caisse — couleur du masque du coupable.','III · Banquette — teinte du fauteuil de Victor.'],
 'Cherche la lettre de Victor, compare les lampes, puis remonte de la seconde lampe au masque qui lui correspond.',allPrior(6))
 return [masks,lamps,finale,seats,cloth,stars]
}
export const portraitTries=[['3651',0,2],['1625',0,3],['3542',2,1],['2635',0,3]]         
export function matchPortrait(v         ){
 return portraitTries.every(([guess,good,other])=>{
  const tones=Array.from(guess,Number)
  return tones.filter((x,i)=>x===v[i]).length===good&&tones.filter(x=>v.includes(x)).length===good+other
 })
}
const portraitSolutions=()=>{
 const options=arrangements(disc,[['constat',v=>matchPortrait(v.slice(0,4))]])
 if(!options.length||new Set(options.map(v=>v.slice(0,4).join(''))).size!==1)throw Error('Portrait ambigu')
 return options[0].slice(0,4)
}
export function museumActs(){
 const glass=carry(1,1,'481 56 171 171','De gauche à droite, cœur, fleur, étoile, goutte, lune, losange.')
 const vases=job('Les pigments codés','wheel',rooms[1].marks,disc,chooseOne(disc,p=>[1,6,4].includes(p[0])&&[3,2,5].includes(p[2])&&p[5]===advance(p[0],2)&&p[1]===advance(p[5],1)&&p[4]===advance(p[1],1)&&p[3]===advance(p[4],3)&&p[2]===advance(p[3],-2)),[500,910,1.04],'181 875 157 157',
 'Six vases, six pigments différents. Sur le cercle, + avance et − recule. Après Lilas, reviens à Fraise.',
 ['L’étoile est chaude (Fraise, Pêche ou Miel). Le cœur est froid (Sauge, Ciel ou Lilas).','Étoile + 2 → Goutte. Goutte + 1 → Lune.','Lune + 1 → Fleur. Fleur + 3 → Losange.','Losange − 2 → Cœur.'],
 'En cumulant les déplacements, tu arrives au cœur cinq pas après l’étoile, donc un pas avant. Cherche le passage du froid au chaud.',[],'De gauche à droite, étoile, lune, cœur, losange, fleur et goutte.')
 const rope=job('Les cordons','rope',serial(4),[1,2,4],[4,1,2,4],[500,1114,1.04],'286 1010 118 118',
 'Peins les quatre boules des poteaux. Chaque cordon prend automatiquement le mélange des boules qui le bordent.',
 ['Il faut un cordon Pêche, un cordon Lilas et un cordon Sauge. À toi de trouver leur ordre.','Le cordon Sauge n’est pas au milieu.','Le cordon Pêche est à gauche du cordon Lilas, sans être forcément juste à côté.','La boule 1 n’est pas Ciel.'],
 'Deux cordons voisins partagent la boule qui les sépare. Elle porte donc le pigment commun à leurs deux mélanges.',[],'Les quatre boules se lisent de gauche à droite.')
 const source=[2,0,1,3]
 const negative=job('Le négatif','negative',['Ciel du tableau','Soleil','Pic gauche','Colline'],disc,source.map(i=>advance(glass.target[i],3)),[234,599,3.55],'144 494 173 173',
 'Dans le petit paysage de gauche, restitue le négatif de la verrière. Pour chaque motif, prends la teinte diamétralement opposée sur le cercle.',
 ['Le ciel vient du cœur et le soleil de l’étoile.','Le pic gauche vient de la lune. La colline au premier plan vient du losange.'],
 'Sur un cercle de six pigments, la teinte opposée se trouve à trois pas.',[1])
 const roses=job('Le cadre tournant','turn',['Haut gauche','Haut droit','Bas droit','Bas gauche'],disc,[3,0,1,2].map(i=>advance(rope.target[i],1)),[500,590,2.24],'308 433 92 92',
 'Les quatre boules des poteaux, de gauche à droite, donnent le motif du cadre. Place-les mentalement aux quatre coins, en partant du haut gauche et en tournant dans le sens horaire.',
 ['Fais tourner le motif entier d’un quart de tour vers la droite.','Puis avance chaque couleur d’un pas sur le cercle. Peins les quatre roses.'],
 'La boule 1 arrive en haut à droite. Celle qui était en bas à gauche passe en haut à gauche.',[3])
 const portrait=job('Les quatre esquisses','portrait',['Fond','Cheveux','Visage','Vêtement'],disc,portraitSolutions(),[765,592,3.8],'670 477 210 240',
 'Restaure le petit portrait à droite. Le peintre a testé quatre palettes. Chaque ligne décrit un essai dans le même ordre.',
 ['Fond → cheveux → visage → vêtement. Choisis quatre teintes différentes parmi les six.','Le premier nombre compte les couleurs à la bonne place. Le second compte celles qui sont présentes mais mal placées. Les autres sont absentes.'],
 'Compare les essais 2 et 4. En remplaçant Fraise par Sauge, le total ne change pas. Ces deux pigments sont donc tous les deux présents ou tous les deux absents.')
 const pair=vases.target.filter((_,k)=>glass.target[k]===rope.target[0])
 const hits=signatureCards.filter(([,a,b])=>a===pair[0]&&b===pair[1])
 if(hits.length!==1)throw Error('Signature ambiguë')
 const finale=job('La signature volée','signature',rooms[1].parts,[1,2,3,4,5,6,8],[negative.target[0],+hits[0][3],roses.target[2],portrait.target[0]],[500,595,2.45],'330 423 340 340',
 'Restaure le grand paysage central. Cherche les deux vitres de la couleur du premier poteau. Retrouve les deux vases portant leurs motifs. Lis les couleurs des VASES de gauche à droite pour identifier le voleur.',
 ['Ciel — reprends le ciel du petit négatif.','Montagne — couleur personnelle du voleur indiquée après son nom.','Rivière — couleur de la rose en bas à droite.','Soleil — teinte du fond du portrait restauré.'],
 'La signature est ordonnée. Regarde la disposition des vases sur les socles, pas l’ordre des vitres.',allPrior(7))
 return [vases,glass,finale,rope,negative,roses,portrait]
}
export function hotelActs(){
 const keys=carry(2,0,'437 408 126 126','Les porte-clés 1 et 5 sont ronds, 2 et 6 carrés, 3 et 7 en losange. Le 4 est en forme de cœur.')
 const bags=carry(2,1,'27 907 251 251','De haut en bas, les piles contiennent à gauche 4 et 1, au centre 7, 3 et 6, à droite 5 et 2.')
 const clock=job('La ronde de nuit','clock',dialHours,[1,2,4],chooseOne([1,1,2,2,4,4],v=>{
 const {path,stop}=tickRoute(v)
 return stop===0&&path.length===6&&path[1]===1&&path[3]===3
 }),[733,162,3.2],'593 25 280 280',
 'Peins les six pastilles de la pendule. Depuis midi, la couleur de chaque arrêt dicte le saut suivant. Ton itinéraire se met à jour sous les indices.',
 ['Fraise avance de 2 h. Ciel avance de 6 h. Miel recule de 2 h.','Utilise chaque couleur deux fois. Passe une fois par chaque arrêt, puis reviens à midi.','Midi est le premier arrêt. Le deuxième est 2 h et le quatrième est 6 h.'],
 'Le premier saut impose Fraise. Depuis 2 h, Miel te ramènerait trop tôt au départ. Passer par 4 h puis 6 h demanderait trois Fraise. Quelle couleur reste possible à 2 h ?',[],'Les pastilles tournent dans le sens horaire en partant du haut.')
 const calls=range(64).map(i=>range(6).map(k=>(i>>k)&1?2:1)).filter(v=>trueCalls.every((fn,k)=>fn(v)===(v[k]===2)))
 if(calls.length!==1)throw Error('Standard ambigu')
 const phone=job('Les appels suspects','calls',Array.from('ABCDEF'),[2,1],calls[0],[731,165,1.97],'503 40 112 112',
 'Les six voyants encadrent la pendule. Peins en Ciel ceux qui disent vrai et en Fraise ceux qui mentent. Chaque voix parle de la véracité des autres.',
 ['A · C et E sont du même camp.','B · C dit vrai.','C · A et B sont du même camp.','D · B et F sont de camps opposés.','E · C et D sont du même camp.','F · A dit vrai.'],
 'B affirme que C dit vrai. Les deux sont donc du même camp. Que dit alors la phrase de C sur A, que B et C mentent ou non ?',[],'À gauche A, B, C de haut en bas. À droite D, E, F.')
 const vista=job('La fenêtre givrée','landscape',['Ciel','Disque','Montagne','Neige','Colline'],[1,2,3,4],chooseOne([1,4,3,2,2],p=>p.slice(1).every(v=>v!==p[0])&&p[2]!==p[3]&&p[2]!==p[4]&&p[1]!==1&&p[1]!==2&&p[2]!==4&&p[4]!==4&&p[2]!==1),[254,158,2.1],'25 28 421 421',
 'Reconstitue la vue derrière les sapins. Deux surfaces qui partagent un bord ne peuvent pas avoir la même couleur. Ignore le cadre de la fenêtre.',
 ['Emploie deux fois Ciel et une fois chacune des autres couleurs.','Le disque ne reçoit ni Fraise ni Ciel.','Ni la montagne ni la colline ne sont Miel. La montagne n’est pas Fraise.','Le ciel touche les quatre autres zones. La montagne touche aussi la neige et la colline.'],
 'Le ciel ne peut pas porter la teinte répétée. La montagne non plus, car seule la petite forme du disque ne la touche pas et celle-ci exclut Ciel.',[],'La neige est sur la pointe du sommet de gauche. La colline est derrière les sapins.')
 const scramble=tickRoute(clock.target).path.map((k,i)=>advance(clock.target[k],phone.target[i]===2?0:3))
 const cat=job('Le messager de nuit','messenger',['Queue','Tête','Corps','Médaille','Patte gauche','Patte droite'],disc,scramble,[833,708,2.84],'702 580 286 286',
 'Le chat porte six traces. Suis la ronde depuis midi sans compter le retour. Associe le premier arrêt à A, le deuxième à B et ainsi de suite jusqu’à F.',
 ['Dans cet ordre, peins la queue, la tête, le corps, la médaille, puis les pattes gauche et droite vues de face.','Si la voix dit vrai (Ciel), copie la couleur de l’arrêt. Si elle ment (Fraise), peins la teinte opposée sur le cercle, à trois pas.'],
 'Le premier arrêt est midi. A dit vrai, la queue reproduit donc la teinte de midi. Le deuxième arrêt se lit avec B, quelle que soit sa position sur le cadran.',[3,4])
 const seal=job('L’enseigne secrète','seal',['Étoile gauche','Plaque','Étoile droite'],[1,2,3,4],[bags.target[keys.target.indexOf(7)],cat.target[5],vista.target[phone.target.filter(x=>x===1).length-1]],[500,364,1.18],'130 295 112 112',
 'Peins les deux étoiles et la plaque GRAND HÔTEL pour retrouver les trois indices du registre. Croise tes relevés pour retrouver leur couleur.',
 ['À gauche, peins la couleur de la valise qui porte le numéro de clé de Diane.','Sur la plaque, reprends la couleur de la patte qui correspond à l’appel F.','À droite, compte les menteurs. Ce nombre indique la zone à recopier dans la liste de la fenêtre, en commençant à 1.'],
 'La voix F correspond à la patte de droite. Pour l’étoile de droite, utilise l’ordre des surfaces dans le relevé de la fenêtre.',[0,1,4,5,7])
 const id=identifyCaller(keys.target,bags.target,phone.target,seal.target)
 const final=job('Le dernier appel','decode',rooms[2].parts,pigments,[keys.target[id-1],phone.target[id-1],bags.target[id-1]],[453,761,1.77],'498 629 220 220',
 'Diane est la victime. Les six autres clés correspondent aux appels A à F, dans cet ordre. Chaque voyageur a la valise de même numéro. Écarte les innocents grâce à l’enseigne puis peins les trois objets.',
 ['L’appel du voleur a la couleur de la plaque.','Sa valise est de la famille de l’étoile droite. Froides · Ciel, Sauge, Lilas. Chaudes · Fraise, Miel, Pêche.','Sa clé n’a pas la couleur de l’étoile gauche.','I · Registre — couleur de la clé trouvée.','II · Plume — couleur de l’appel de même rang (1 pour A, 2 pour B, etc.).','III · Sonnette — teinte de la valise de même numéro.'],
 'Commence par les appels de la couleur de la plaque. Parmi eux, écarte les valises de la mauvaise famille, puis vérifie la couleur des clés.',allPrior(8))
 return [keys,bags,final,clock,phone,vista,seal,cat]
}
export const chapters=[theatreActs(),museumActs(),hotelActs()]
export const finales=['Le masque D de Basile et celui de Victor partagent la lumière Lilas. La peinture de la banquette confirme le témoignage du premier rang.','La lune et la fleur signent le vol. Leurs vases donnent Sauge puis Ciel, la marque de Maïa. La restauratrice avait caché sa preuve dans le cadre.','Seul Sam réunit les trois preuves. Son appel B est Fraise, sa valise Sauge est froide et sa clé Brique échappe au Miel. Le registre était caché dans sa valise.']
export const freeIds=(j       )=>range(decorCounts[j]).filter(k=>!Object.values(paintedObjects[j]).flat().includes(k)&&!(j===1&&[76,77,78].includes(k)))
export const levelSize=(j       )=>freeIds(j).length+chapters[j].reduce((s,t)=>s+t.keys.length,0)
export function startCanvas(j       ){
 return {edition:12,step:-1,errors:0,colors:{},layers:chapters[j].map(t=>t.target.map(()=>0)),solved:chapters[j].map(()=>false),won:false}
}
export const canPlay=(j       ,g    ,i       )=>i===-1||i===studioStep||!!chapters[j][i]&&chapters[j][i].needs.every(k=>g.solved[k])
export function grade(j       ,g    ,i       ){
 const row=g.layers[i]
 if(!row||g.solved[i]||!canPlay(j,g,i)||row.includes(0))return 'incomplete'
 if(row.some((v,k)=>v!==chapters[j][i].target[k])){g.errors++;return 'wrong'}
 g.solved[i]=true;g.won=g.solved[2]
 return 'ok'
}
export function readCanvas(old    ,j       ){
 const g=startCanvas(j),valid=freeIds(j).map(k=>'d'+k)
 if(old.edition===11){
  const n=chapters[j].length-1
  if(!Array.isArray(old.solved)||old.solved.length!==n||!Array.isArray(old.layers)||old.layers.length!==n||!old.colors||typeof old.colors!=='object'||Array.isArray(old.colors)||old.step===n)throw Error('Ancienne toile invalide')
  const complete=old.won===true||(j===2&&(old.solved[6]||old.step===6||old.layers[6]?.some(Boolean)))||old.step===2||old.layers[2]?.some(Boolean)
  const colors={...old.colors}
  for(const id of Object.values(paintedObjects[j]).at(-1) )delete colors['d'+id]
  return readCanvas({...old,edition:12,colors,solved:[...old.solved,complete],layers:[...old.layers,complete?chapters[j][n].target.slice():g.layers[n]],revised:!complete},j)
 }
 if(old.edition!==12){
  const prev=readPainting(old,j,decorCounts[j])
  g.errors=prev.errors
  for(const [k,v] of Object.entries(prev.colors))if(valid.includes(k))g.colors[k]=v
  for(const i of [0,1]){
   if((j===0&&i===0)||(j===1&&i===1)||j===2){g.layers[i]=prev.layers[i];g.solved[i]=prev.solved[i]}
  }
  if(prev.won){
   g.layers=chapters[j].map(t=>t.target.slice());g.solved.fill(true);g.won=true
  }else if(prev.solved.some(Boolean)||prev.layers.flat().some(Boolean)||prev.legacy)g['revised']=true
  return g
 }
 const {solved,layers,step,won,errors,colors}=old
 if(!Number.isSafeInteger(errors)||errors<0||!Number.isInteger(step)||!Array.isArray(solved)||solved.length!==g.solved.length||solved.some(v=>typeof v!=='boolean')||won!==solved[2]||!canPlay(j,old,step)||!colors||typeof colors!=='object'||Array.isArray(colors)||Object.entries(colors).some(([k,v])=>!valid.includes(k)||!Number.isInteger(v)||+v<1||+v>50||+v%32===0||+v%32>18))throw Error('Sauvegarde invalide')
 if(!Array.isArray(layers)||layers.length!==g.layers.length)throw Error('Pistes manquantes')
 chapters[j].forEach((t,i)=>{
  const v=layers[i]
  if(!Array.isArray(v)||v.length!==t.keys.length||v.some((x,k)=>x&&!(t.mode==='mix'?[1,2,3,4,5,6]:t.inks).includes(x)||!Number.isInteger(x)||solved[i]&&x!==t.target[k])||
    !canPlay(j,old,i)&&(solved[i]||v.some(Boolean))||t.mode==='owner'&&v.some((x,k)=>x&&v.indexOf(x)!==k))throw Error('Couleur invalide')
 })
 return {...g,errors,step,won,colors,layers,solved,...(old.revised===true?{revised:true}:{})}
}
