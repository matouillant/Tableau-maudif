import {chapters,advance,tickRoute,trueCalls,ticketPairs,portraitTries,blend} from './escape.js?v=27'
import {rooms,pigments} from './toiles.js?v=27'
import {cases,range} from './cases.js?v=27'
// Après une erreur, nomme un indice contredit sans donner la bonne couleur.
const quote=text=>'Relis cet indice : « '+text+' »'
const amounts=v=>[...v].sort().join()
const broken=(rules,checks)=>{
 const k=checks.findIndex(ok=>!ok)
 return k<0?'':quote(rules[k])
}
const checkers={
 mix:(v,t)=>{
  if(v.some(n=>![3,5,6].includes(n)))return 'Chaque lampe doit mélanger deux filtres différents.'
  return broken(t.rules,[amounts(v)===amounts(t.target),v[0]===v[3]&&v[1]===v[4],v[0]!==3])
 },
 tickets:(v,t,hue)=>{
  const lost=ticketPairs.find(([x,y])=>!v.some((n,i)=>n===x&&v[i+1]===y))
  return lost?'Le billet '+hue(lost[0])+' → '+hue(lost[1])+' ne se retrouve pas sur deux sièges voisins.':''
 },
 fold:()=>'Compare la ligne « Maintenant » à la ligne « Objectif », pan par pan.',
 wheel:(v,t)=>new Set(v).size<6?'Chaque vase doit avoir une couleur différente.':broken(t.rules,[
  [1,6,4].includes(v[0])&&[3,2,5].includes(v[2]),
  v[5]===advance(v[0],2)&&v[1]===advance(v[5],1),
  v[4]===advance(v[1],1)&&v[3]===advance(v[4],3),
  v[2]===advance(v[3],-2)]),
 rope:(v,t)=>{
  const cords=range(3).map(i=>blend(v[i],v[i+1]))
  return broken(t.rules,[amounts(cords)==='3,5,6',cords[1]!==3,cords.indexOf(6)<cords.indexOf(5),v[0]!==2])
 },
 portrait:v=>{
  if(new Set(v).size<4)return 'Les quatre teintes du portrait doivent être différentes.'
  const k=portraitTries.findIndex(([guess,good,other])=>{
   const tones=Array.from(guess,Number),placed=tones.filter((n,i)=>n===v[i]).length
   return placed!==good||tones.filter(n=>v.includes(n)).length!==good+other
  })
  return k<0?'':'Compare ton portrait à l’essai '+(k+1)+' du peintre. Les nombres ne correspondent pas.'
 },
 clock:(v,t)=>{
  const {path,stop}=tickRoute(v)
  return broken(t.rules.slice(1),[amounts(v)===amounts(t.target)&&path.length===6&&stop===0,path[1]===1&&path[3]===3])
 },
 calls:v=>{
  const k=trueCalls.findIndex((says,i)=>says(v)!==(v[i]===2))
  return k<0?'':'La couleur de la voix '+'ABCDEF'[k]+' ne va pas avec sa phrase. Une voix Ciel dit vrai, une voix Fraise ment.'
 },
 landscape:(v,t)=>v.slice(1).includes(v[0])||v[2]===v[3]||v[2]===v[4]?'Deux zones qui se touchent ont la même couleur.':
  broken(t.rules,[amounts(v)===amounts(t.target),![1,2].includes(v[1]),v[2]!==4&&v[4]!==4&&v[2]!==1])
}
export function contradiction(j,i,v,hue){
 const t=chapters[j][i],rules=rooms[j].clues[i]
 let text=''
 if(t.mode==='owner'){
  const place=pigments.slice(0,v.length).map(n=>v.indexOf(n)+1),k=rules.findIndex(([,ok])=>!ok(place))
  if(k>=0)text='Relis la fiche « '+cases[j].cast[k]+' ».'
 }else if(t.mode==='paint'){
  const rule=rules.find(([,ok])=>!ok(v))
  text=amounts(v)!==amounts(t.target)?'Compte les couleurs. Leur nombre ne correspond pas à la consigne.':rule?quote(rule[0]):''
 }else if(checkers[t.mode])text=checkers[t.mode](v,t,hue)
 if(text)return text
 const k=v.findIndex((n,h)=>n!==t.target[h])
 return k<0?'':'Revois « '+(t.mode==='stars'?'Étoile '+t.keys[k]:t.keys[k])+' ».'
}
