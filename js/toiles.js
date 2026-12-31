import {range} from './cases.js?v=26'
export const pigments=[1,2,3,4,5,8,7]
const sums=(v         ,n       )=>v.reduce((a,t,i)=>a+(t===n?i+1:0),0)
// Les positions sont données de gauche à droite, à partir de 1.
// Chaque indice est associé à son prédicat de vérification.
                                        
                                                                                                                                                               
export const rooms       =[
 {names:['Les masques','La rampe','Le piano'],focus:[[500,300,1.29],[500,1000,1.09],[483,727,1.48]],marks:['A','B','C','D','E'],parts:['Couvercle','Caisse','Banquette'],
 actions:['Attribue un masque par artiste, de A à E. Choisis un nom puis peins sa place.',
 'La rampe comptait deux feux Miel, deux Ciel et un Sauge. Peins les cinq lampes au bord de la scène.',
 'Chaque masque était éclairé par la lampe de même lettre. Seul le coupable était sous la même couleur de lumière que Victor. Reconstitue le dernier accord.'],
 clues:[[
 ['Juste à côté du masque de Victor.',p=>Math.abs(p[0]-p[4])===1],
 ['Juste à côté de celui de Dario.',p=>Math.abs(p[1]-p[3])===1],
 ['À droite de celui de Basile.',p=>p[2]>p[1]],
 ['Juste à côté de celui d’Alba.',p=>Math.abs(p[3]-p[0])===1],
 ['En position impaire (A, C ou E).',p=>p[4]%2===1]
 ],[
 ['Les lampes A et D sont de la même couleur.',p=>p[0]===p[3]],
 ['La lampe C n’est pas Ciel.',p=>p[2]!==2],
 ['La lampe A n’est pas Ciel.',p=>p[0]!==2]
 ]],inks:[4,4,2,2,3],
 tips:['Victor, Alba, Dario et Basile forment une chaîne de quatre masques voisins. Où reste-t-il une place pour Cléo ?','Le feu Sauge est unique. Il ne peut donc pas éclairer le duo A et D.','Cherche le masque de Victor. Compare la lampe de même lettre aux quatre autres.'],
 final:['I · Couvercle — lumière de Victor','II · Caisse — couleur du coupable','III · Banquette — couleur de Victor'],
 end:'Basile et Victor étaient les seuls sous les feux Miel. La trace de maquillage sur les touches confirme que le pianiste était auprès de Victor.'},
 {names:['Les vases','La verrière','La toile volée'],focus:[[500,930,1.02],[500,225,1.32],[500,590,2.4]],marks:['Étoile','Lune','Cœur','Losange','Fleur','Goutte'],parts:['Ciel','Montagne','Rivière','Soleil'],
 actions:['Chaque invité a examiné un vase. Peins-les aux couleurs des invités. Lis les motifs des six vases de gauche à droite, sans tenir compte de la hauteur des socles.',
 'Peins deux vitres de chaque couleur. Imagine la verrière pliée au milieu. Les vitres qui se superposent doivent être identiques.',
 'Chaque vase était exposé sous la lumière de la vitre qui porte son motif. Le voleur et Esther ont reçu la même lumière. Peins le paysage du cadre central pour désigner le voleur.'],
 clues:[[
 ['Un vase à deux anses.',p=>[1,3,6].includes(p[0])],
 ['Deux places à droite du vase de Jeanne.',p=>p[1]===p[0]+2],
 ['Deux places à gauche de celui de Lucie.',p=>p[2]===p[4]-2],
 ['À droite du vase de Noé.',p=>p[3]>p[1]],
 ['À droite de celui d’Esther.',p=>p[4]>p[5]],
 ['Un vase à deux anses.',p=>[1,3,6].includes(p[5])]
 ],[
 ['La première vitre va avec la dernière, la deuxième avec l’avant-dernière et les deux du milieu vont ensemble.',p=>p[2]===p[3]&&p[4]===p[1]&&p[0]===p[5]],
 ['Aucune des deux extrémités n’est Miel.',p=>p[2]!==4&&p[3]!==4],
 ['Les deux vitres Miel ne se touchent pas.',p=>![2,4,0,5,1,3].some((j,i,a)=>i&&p[j]===4&&p[a[i-1]]===4)],
 ['La vitre ornée du cœur n’est pas Fraise.',p=>p[2]!==1]
 ]],inks:[1,1,2,2,4,4],
 tips:['Le vase de Jeanne doit laisser deux places jusqu’à Noé, puis au moins une autre pour Oscar. Quels vases à anses restent possibles ?','Les deux vitres du milieu se touchent. Où peuvent se placer les deux vitres Miel ?','Repère le motif du vase d’Esther, puis retrouve sa vitre. Cherche le motif de l’autre vitre de cette couleur.'],
 final:['Ciel — lumière du cœur','Montagne — couleur d’Esther','Rivière — lumière commune','Soleil — couleur du voleur'],
 end:'La goutte et l’étoile ont projeté la même lumière Fraise sur Oscar et Esther. Le vernis retrouvé sur le trousseau du gardien le relie au vol.'},
 {names:['Les clés','Les bagages','La réception'],focus:[[500,548,1.2],[500,1090,1],[453,761,1.77]],marks:['1','2','3','4','5','6','7'],parts:['Registre','Plume','Sonnette'],
 actions:['Choisis un voyageur et peins sa clé. Chacun a sa propre clé. Utilise les numéros et la forme des porte-clés.',
 'Lis les numéros sur les sept valises avant de les peindre. Il y a une valise Fraise et deux de chacune des trois autres couleurs.',
 'Chacun a la valise portant le numéro de sa clé. Dans la brume, Diane a suivi la seule personne dont la valise était de la même couleur que la sienne. Qui a sonné à la réception ?'],
 clues:[[
 ['Sa clé porte un numéro pair.',p=>p[0]%2===0],
 ['Son numéro est inférieur à celui de Sam.',p=>p[1]<p[5]],
 ['Son numéro vaut celui d’Hugo moins deux.',p=>p[2]+2===p[3]],
 ['Son porte-clés est rond.',p=>[1,5].includes(p[3])],
 ['Son numéro est inférieur à celui d’Hugo.',p=>p[4]<p[3]],
 ['Son numéro et celui de Diane font neuf.',p=>p[5]+p[6]===9],
 ['Son numéro est supérieur à celui de Rose.',p=>p[6]>p[0]]
 ],[
 ['La somme des deux numéros Miel vaut 10.',p=>sums(p,4)===10],
 ['La somme des deux numéros Ciel vaut 7.',p=>sums(p,2)===7],
 ['La valise Fraise est au sommet d’une pile.',p=>[3,4,6].some(i=>p[i]===1)],
 ['Les deux valises de droite sont de la même couleur.',p=>p[1]===p[4]],
 ['La valise 1 n’est pas Sauge.',p=>p[0]!==3]
 ]],inks:[1,2,2,3,3,4,4],
 tips:['Hugo ne peut pas avoir la clé 1. Une fois sa clé trouvée, regarde les couples de numéros qui font neuf.','Les valises de droite totalisent 7. Essaie de les peindre en Ciel, puis cherche les deux valises Miel. Que resterait-il pour la 1 ?','Le numéro de la clé de Diane désigne sa valise. Cherche sa jumelle et remonte jusqu’au propriétaire de la clé.'],
 final:['I · Registre — couleur de Diane','II · Plume — couleur des deux valises','III · Sonnette — couleur du coupable'],
 end:'La valise de Nina et celle de Diane sont les seules de couleur Miel. Une corde de violon oubliée sur le comptoir confirme le passage de Nina.'}
]
export function arrangements(pool         ,rules       ,skip=-1){
 const matches           =[]
 function visit(v         ,left         ){
  if(!left.length){if(rules.every(([,rule],j)=>j===skip||rule(v)))matches.push(v);return}
  for(const n of new Set(left))visit([...v,n],left.toSpliced(left.indexOf(n),1))
 }
 visit([],pool)
 return matches
}
export function solutionFor(j       ){
 const d=rooms[j],n=d.marks.length
 const [v,w]=d.clues.map((checks,i)=>{
  const pool=i?d.inks:range(n).map(k=>k+1)
  const solutions=arrangements(pool,checks)
  if(solutions.length!==1)throw Error('Piste ambiguë '+j+' '+i+' '+solutions.length)
  return solutions[0]
 })
 const owners=range(n).map(i=>pigments[v.indexOf(i+1)])
 const shared=w[v[n-1]-1],others=v.slice(0,-1).map((k,i)=>w[k-1]===shared?i:-1).filter(i=>i>=0)
 if(others.length!==1)throw Error('Accusation ambiguë')
 const culprit=others[0],victim=pigments[n-1],thief=pigments[culprit]
 const proof=[[shared,thief,victim],[w[2],victim,shared,thief],[victim,shared,thief]][j]
 return {culprit,values:[owners,w,proof],positions:v}
}
export const solutions=rooms.map((_,j)=>solutionFor(j))
export const decorCounts=[118,95,70]
export function blankPainting(j       ){
 const [a,b,c]=solutions[j].values
 return {edition:10,errors:0,colors:{},layers:[a,b,c].map(v=>v.map(()=>0)),solved:[false,false,false],step:-1,won:false}
}
export function readPainting(g    ,j       ,limit       ){
 const expected=solutions[j].values
 const a=blankPainting(j)
 if(g.edition!==10){
  a.errors=g.errors
  if(g.won){a.layers=structuredClone(expected);a.solved.fill(true);a.won=true}
  else a['legacy']=true
  return a
 }
 const check=(v       )=>Number.isInteger(v)&&v>=0&&v<=18
 if(!Number.isSafeInteger(g.errors)||g.errors<0||!Number.isInteger(g.step)||g.step< -1||g.step>3||!Array.isArray(g.solved)||g.solved.length!==3||!g.solved.every(b=>typeof b==='boolean')||g.won!==g.solved[2]||
 (g.step===2||g.won)&&!g.solved.slice(0,2).every(Boolean)||!g.colors||typeof g.colors!=='object'||Array.isArray(g.colors)||
 Object.entries(g.colors).some(([k,v])=>!/^d(0|[1-9]\d*)$/.test(k)||+k.slice(1)>=limit||!Number.isInteger(v)||+v<1||+v>50||+v===32||+v%32>18)||
 !Array.isArray(g.layers)||g.layers.length!==3||g.layers.some((v,i)=>!Array.isArray(v)||v.length!==expected[i].length||v.some((x,k)=>!check(x)||x&&!(i===2?[...expected[0],...expected[1]]:expected[i]).includes(x)||g.solved[i]&&x!==expected[i][k])))throw Error('Toile invalide')
 if(g.layers[0].some((n,i,v)=>n&&v.indexOf(n)!==i))throw Error('Doublon')
 return {...a,errors:g.errors,colors:g.colors,layers:g.layers,solved:g.solved,step:g.step,won:g.won,...(g.legacy===true?{legacy:true}:{})}
}
