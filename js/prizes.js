import {freeIds} from './escape.js?v=21'
import {isLens} from './engine.js?v=21'
// Les sceaux appartiennent à la partie courante. Une reprise TM4 suffit à les reconstruire.
export function prizeAt(index       ,g    ,levels      ){
 const early=index<2
 const ids=early?[...levels[index].zones.filter(z=>z.type==='decor').map(z=>z.id),
  ...Object.keys(levels[index].details).filter(k=>!isLens({id:levels[index].id}       ,k))]:freeIds(index-2).map(i=>'d'+i)
 const won=!!g&&(early?g.proofs.includes('verdict'):g.won===true)
 const colored=ids.filter(k=>g?.colors?.[k]||early&&g?.details?.[k]).length
 return {won,perfect:won&&g.errors===0,decorated:won&&colored===ids.length,colored,total:ids.length}
}
export const crownReady=(prizes      )=>prizes.length===5&&prizes.every(p=>p.won)
