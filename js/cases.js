// Grille en ordre de lecture. Les lettres des coordonnées désignent les colonnes.
export const cases=[
 {id:'rideau',title:'Le dernier rappel',rank:'Intermédiaire',story:'Au théâtre, le rideau tombe. On retrouve le metteur en scène sans vie. Où se tenaient les quatre artistes au dernier salut ?',
 map:['00111','00111','22211','22333','22333'],rooms:['Loge','Scène','Foyer','Atelier'],
 items:{p:[0,14],t:[6,18,3],b:[4,21],f:[5,23]},
 cast:['Alba','Basile','Cléo','Dario','Victor'],jobs:['Costumière','Pianiste','Actrice','Mime','Victime'],rules:['r0','p','E','K'],
 tip:'Dans la loge, trois cases sont prises par des objets. Où peut se tenir Alba ?',
 ending:'Une touche du piano porte une trace du maquillage de Victor. Le pianiste était seul avec lui sur scène.'},
 {id:'vernis',title:'Le cadre vide',rank:'Avancé',story:'Un tableau disparaît le soir du vernissage. La restauratrice est retrouvée morte dans le musée. Reconstitue la scène avant le départ des invités.',
 map:['000111','000111','002211','332244','332244','333444'],rooms:['Galerie','Salon','Patio','Réserve','Atelier'],
 items:{p:[1,27,22],b:[11,18,34],t:[7,14,29],f:[4,31]},
 cast:['Jeanne','Noé','Maïa','Oscar','Lucie','Esther'],jobs:['Peintre','Guide','Mécène','Gardien','Critique','Victime'],rules:['r4','p','r2','E','z0'],
 tip:'Oscar occupe la colonne F. Dans l’atelier, il ne reste donc que deux cases pour Jeanne. Pour chacune, cherche la ligne de Lucie, puis les cases libres du patio pour Maïa.',
 ending:'Le gardien était seul avec Esther dans le salon. Une empreinte de vernis sur son trousseau le relie au cadre vide.'},
 {id:'hotel',title:'La chambre des brumes',rank:'Expert',story:'L’orage a plongé le Grand Hôtel dans le noir. À la lueur des bougies, on découvre la propriétaire inanimée. Recoupe les six témoignages.',
 map:['0000111','0002111','3302221','3322224','3355244','5555444','5555444'],rooms:['Hall','Suite','Verrière','Bureau','Bar','Jardin'],
 items:{p:[0,12,25,36,47],b:[6,21,30,39],t:[8,18,26,44],f:[10,29,41]},
 cast:['Rose','Émile','Nina','Hugo','Inès','Sam','Diane'],jobs:['Fleuriste','Concierge','Violoniste','Chef','Romancière','Photographe','Victime'],rules:['t','r1','b','f','s0','d0'],
 tip:'Commence par le trio Rose, Inès et Sam. Essaie les cases voisines des tables. Sam doit trouver une diagonale libre, même derrière un mur. Inès doit rester dans la pièce de Rose.',
 ending:'Dans le jardin, Nina était la seule personne près de Diane. Une corde de violon oubliée sur le banc confirme ta reconstitution.'}
]
                                         
export const objectsMap={p:'plante',b:'banc',f:'lampe',t:'table'}
export const range=(n       )=>Array.from({length:n},(_,i)=>i)
export function scene(c         ){
 const n=c.map.length,room=(k       )=>+c.map[Math.floor(k/n)][k%n],row=(k       )=>Math.floor(k/n),col=(k       )=>k%n
 const cells=range(n*n),items=Object.fromEntries(Object.entries(c.items).flatMap(([o,ids])=>ids.map(k=>[k,o])))
 const xy=(k       )=>String.fromCharCode(65+col(k))+(row(k)+1)
 const cross=(a       ,b       )=>row(a)===row(b)||col(a)===col(b)
 const clue=(i       )=>{
  const t=c.rules[i]
  if(!t)return 'En tête-à-tête avec le coupable.'
  if(t[0]==='r')return 'Dans la pièce « '+c.rooms[+t[1]]+' ».'
  if(t==='K')return 'Dans un des quatre coins du plan.'
  if(t==='E')return 'Dans la colonne la plus à droite.'
  if(t[0]==='z')return 'Deux lignes au-dessus de '+c.cast[+t[1]]+'.'
  if(t[0]==='s')return 'Dans la même pièce que '+c.cast[+t[1]]+'.'
  if(t[0]==='u')return 'Une case en diagonale de '+c.cast[+t[1]]+', sur la ligne du dessus.'
  if(t[0]==='d')return 'Une case en diagonale de '+c.cast[+t[1]]+', même à travers un mur.'
  return 'Juste à côté '+(t==='b'?'d’un banc':'d’une '+objectsMap[t])+'.'
 }
 function fits(i       ,k       ,p         ){
  const t=c.rules[i]
  if(!t)return true
  const b=p[+t[1]]
  if(t[0]==='r')return room(k)===+t[1]
  if(t==='K')return [0,n-1].includes(row(k))&&[0,n-1].includes(col(k))
  if(t==='E')return col(k)===n-1
  if(t[0]==='z')return b<0||row(k)+2===row(b)
  if(t[0]==='s')return b<0||room(k)===room(b)
  if(t[0]==='u')return b<0||row(k)+1===row(b)&&Math.abs(col(k)-col(b))===1
  if(t[0]==='d')return b<0||Math.abs(row(k)-row(b))===1&&Math.abs(col(k)-col(b))===1
  return c.items[t].some(b=>room(k)===room(b)&&Math.abs(row(k)-row(b))+Math.abs(col(k)-col(b))===1)
 }
 function culprit(p         ){
  const v=p[n-1]
  if(v<0)return -1
  const ids=range(n-1).filter(i=>p[i]>=0&&room(p[i])===room(v))
  return ids.length===1?ids[0]:-1
 }
 function valid(p         ,skip=-1){
  for(const [i,k] of p.entries()){
   if(k<0)continue
   if(items[k]||p.slice(0,i).some(b=>b>=0&&cross(k,b))||i!==skip&&!fits(i,k,p))return false
  }
  if(skip===n-1||p[n-1]<0)return true
  const others=p.slice(0,-1).filter(k=>k>=0&&room(k)===room(p[n-1])).length
  return others===1||others===0&&p.includes(-1)
 }
 function solve(skip=-1,cap=2){
  const p=Array(n).fill(-1),solutions           =[]
  const options=range(n).map(i=>cells.filter(k=>!items[k]&&(skip===i||fits(i,k,p))))
  function visit(i       ){
   if(i===n){if(valid(p,skip))solutions.push([...p]);return}
   for(const k of options[i]){
    if(i!==skip&&!fits(i,k,p)||p.some(b=>b>=0&&cross(k,b)))continue
    p[i]=k;visit(i+1);p[i]=-1
    if(solutions.length>=cap)return
   }
  }
  visit(0);return solutions
 }
 return {n,cells,room,row,col,xy,cross,items,clue,fits,culprit,valid,solve}
}
export const newFile=(c         )=>({errors:0,pos:c.cast.map(()=>-1),marks:c.cast.map(()=>[]            ),colors:c.rooms.map(()=>0),won:false})
                                                             
export function correctVote(c         ,g      ){
 const m=scene(c)
 return !!g.vote&&g.vote[0]===m.culprit(g.pos)&&g.vote[1]===m.room(g.pos[m.n-1])
}
export function restoreFiles(data    ){
 if(!Array.isArray(data)||data.length!==cases.length)throw Error('Dossiers')
 const saved={}
 cases.forEach((c,j)=>{
  if(data[j]===null)return
  const {n,items,valid,cross}=scene(c),{pos,marks,colors,won,errors=0}=data[j]
  const tile=(k       )=>Number.isInteger(k)&&k>=0&&k<n*n&&!items[k]
  if(!Number.isSafeInteger(errors)||errors<0||!Array.isArray(pos)||pos.length!==n||!pos.every(k=>k===-1||tile(k))||pos.some((k,i)=>k>=0&&pos.slice(0,i).some(b=>b>=0&&cross(k,b)))||
   !Array.isArray(marks)||marks.length!==n||!marks.every(m=>Array.isArray(m)&&m.length<=n*n&&m.every(tile))||
   !Array.isArray(colors)||colors.length!==c.rooms.length||!colors.every(v=>Number.isInteger(v)&&v>=0&&v<=12)||
   typeof won!=='boolean'||won&&(pos.includes(-1)||!valid(pos)))throw Error('Plan')
  const vote=data[j].vote
  if(vote!==undefined&&(won||!Array.isArray(vote)||vote.length!==2||!vote.every(Number.isInteger)||vote[0]<0||vote[0]>=n-1||vote[1]<-1||vote[1]>=c.rooms.length||pos.includes(-1)||!valid(pos)))throw Error('Accusation')
  saved[c.id]={pos,marks,colors,won,errors,...(vote?{vote}:{})}
 })
 return saved
}

// Les deux tableaux utilisent le même moteur de placement que les trois autres scènes.
export function locate(c         ,p         ,i       ,k       ){
 const m=scene(c)
 if(m.items[k]||k<0||k>=m.n*m.n)return 'Cette case est fermée.'
 const j=p.findIndex((b,h)=>h!==i&&b>=0&&m.cross(k,b))
 if(j>=0)return c.cast[j]+' occupe déjà cette '+(m.col(k)===m.col(p[j])?'colonne.':'ligne.')
 p[i]=k===p[i]?-1:k
 return ''
}
export function traceIssue(c         ,p         ){
 if(p.includes(-1))return 'Chaque couleur doit apparaître une fois.'
 const m=scene(c)
 const i=p.findIndex((k,i)=>!m.fits(i,k,p))
 if(i>=0)return 'Relis l’indice de '+c.cast[i]+'.'
 return m.valid(p)?'':c.cast.at(-1)+' doit partager son '+(c.cast.length===4?'panneau':'secteur')+' avec une seule autre couleur.'
}
export function restoreTrace(l    ,g    ){
 if(!g.prints){
  g.prints=l.mural.cast.map(()=>-1)
  if(g.proofs.includes('verdict')){
   g.prints=scene(l.mural).solve()[0]
   g.proofs.splice(g.proofs.indexOf('verdict'),0,'trace')
  }
 }
 const {n,items,cross}=scene(l.mural)
 if(!Array.isArray(g.prints)||g.prints.length!==n||g.prints.some((v,i)=>v!==-1&&(!Number.isInteger(v)||v<0||v>=n*n||items[v]||g.prints.slice(0,i).some(b=>b>=0&&cross(b,v)))))throw Error('Placement invalide')
}
