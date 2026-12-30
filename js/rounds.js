import {check,commit,derived,attempt} from './engine.js?v=20'
                                           
// Les index des preuves sont stables dans les codes TM4. Seuls les objectifs
// qui nécessitent une validation du joueur sont des étapes.
export const stagesFor=(l      )=>l.lock?['clock','orbits','lights','vials','trace','verdict']:['lamp','patch','books','pins','trace','verdict']
export const stagesDone=(l      ,g     )=>stagesFor(l).filter(k=>g.proofs.includes(k)).length
export const salonMissing=(g     )=>['lamp','patch','books','pins','trace'].filter(k=>!g.proofs.includes(k))
export function collectClues(l      ,g     ){
 if(l.lock)return
 const d=derived(l,g)
 if(g.proofs.includes('patch')&&!g.proofs.includes('symbol')){g.symbol=l.motif;commit(l,g,'symbol')}
 if(g.proofs.includes('books')&&!g.proofs.includes('letters')){g.letters=d.ids;commit(l,g,'letters')}
 if(g.proofs.includes('pins')&&!g.proofs.includes('seats')){g.places=d.places;commit(l,g,'seats')}
 if(g.active==='verdict')g.active='chest'
}
export function validateStage(l      ,g     ,id       ){
 if(!stagesFor(l).includes(id)||g.proofs.includes(id))return 'Étape indisponible.'
 if(!l.lock&&id==='verdict'){
  if(salonMissing(g).length||!g.who||!g.proof||g.digits.includes(0))return 'Complète le code et ton accusation.'
  // Un seul essai, sans valider partiellement le coffre.
  const test={...g,proofs:[...g.proofs]}
  if(!test.proofs.includes('code')&&!commit(l,test,'code')){
   g.errors++
   return check(l,g,'code')
  }
  const problem=attempt(l,test,'verdict')
  if(problem){g.errors=test.errors;return problem}
  if(!g.proofs.includes('code'))commit(l,g,'code')
 }else{
  const problem=attempt(l,g,id)
  if(problem)return problem
 }
 if(!commit(l,g,id))return 'Termine les autres pistes.'
 collectClues(l,g)
 return ''
}
