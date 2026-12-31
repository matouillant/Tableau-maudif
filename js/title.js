// Ce module pur ne lit ni le navigateur ni les sauvegardes.
export function nextCanvas(boards      ,last       ){
 const active=(b    )=>b?.begun&&!b.won
 if(active(boards[last]))return last
 const started=boards.findIndex(active)
 return started<0?boards.findIndex(b=>!b.won):started
}

const titleArt=`<svg viewBox="0 0 760 383" aria-hidden="true" class="wordmark">
 <defs>
 <linearGradient id="vanilla" x2="0" y2="1"><stop stop-color="#fffef2"/><stop offset="1" stop-color="#ffe4ae"/></linearGradient>
 <linearGradient id="marigold" x2="0" y2="1"><stop stop-color="#fff7a4"/><stop offset=".45" stop-color="#ffce55"/><stop offset="1" stop-color="#ff9849"/></linearGradient>
 <path id="arcOfInk" d="M56 159 Q375 98 704 159"/>
 <path id="arcOfGold" d="M96 289 Q380 248 664 289"/>
 <g id="titleLetters" font-family="Fraunces,Georgia,serif" text-anchor="middle" font-weight="700" stroke-linejoin="round">
 <text font-size="119" letter-spacing="-5"><textPath href="#arcOfInk" startOffset="50%" textLength="605" lengthAdjust="spacingAndGlyphs">Le Tableau</textPath></text>
 <text font-size="157" letter-spacing="-6"><textPath href="#arcOfGold" startOffset="50%" textLength="542" lengthAdjust="spacingAndGlyphs">maudit</textPath></text></g>
 <path id="glimmer" d="M0 -34Q6 -4 23 0Q5 5 0 34Q-5 5 -23 0Q-5 -3 0 -34Z" stroke-linejoin="round"/>
 </defs>
 <g fill="#ffce61" stroke="#542234" stroke-width="5">
 <use href="#glimmer" transform="translate(57 210)"/><use href="#glimmer" transform="translate(98 176) scale(.5)"/>
 <use href="#glimmer" transform="translate(692 229) scale(.8)"/><use href="#glimmer" transform="translate(718 184) scale(.52)"/>
 <use href="#glimmer" transform="translate(597 29) scale(.48)"/><use href="#glimmer" transform="translate(134 54) scale(.62)"/>
 </g>
 <g stroke-linejoin="round" fill="#40182a">
 <use href="#titleLetters" stroke="#421829" stroke-width="25" y="12"/>
 <use href="#titleLetters" stroke="#892f29" stroke-width="11" y="9"/>
 <use href="#titleLetters" stroke="#401827" stroke-width="15"/>
 <use href="#titleLetters" stroke="#d07943" stroke-width="3" y="5" fill="#d07943"/>
 </g>
 <g font-family="Fraunces,Georgia,serif" text-anchor="middle" font-weight="700" stroke-linejoin="round">
 <text font-size="119" letter-spacing="-5" fill="url(#vanilla)" stroke="#fffae3" stroke-width="2.8"><textPath href="#arcOfInk" startOffset="50%" textLength="605" lengthAdjust="spacingAndGlyphs">Le Tableau</textPath></text>
 <text font-size="157" letter-spacing="-6" fill="url(#marigold)" stroke="#ffe592" stroke-width="3.3"><textPath href="#arcOfGold" startOffset="50%" textLength="542" lengthAdjust="spacingAndGlyphs">maudit</textPath></text></g>
 <g fill="#ffdda3"><path d="M58 341q31-12 77-2-45-1-77 2M702 341q-31-12-77-2 45-1 77 2"/>
 <use href="#glimmer" transform="translate(150 339) scale(.36)"/><use href="#glimmer" transform="translate(610 339) scale(.36)"/></g>
 <text x="380" y="351" font-size="49" stroke="#542136" stroke-width="8" stroke-linejoin="round" paint-order="stroke fill" fill="#ffebbc" text-anchor="middle" font-weight="700" font-family="Caveat,cursive" textLength="410" lengthAdjust="spacingAndGlyphs">Les enquêtes de Céleste</text>
 </svg>`

const drawings={
 paw:'<g fill="#d97756"><ellipse cx="9" cy="17" rx="4" ry="5" transform="rotate(-20 9 17)"/><ellipse cx="18" cy="10" rx="4" ry="5"/><ellipse cx="29" cy="10" rx="4" ry="5"/><ellipse cx="38" cy="18" rx="4" ry="5" transform="rotate(22 38 18)"/><path d="M14 28Q24 11 34 28Q46 42 31 41Q24 38 17 41Q3 41 14 28Z"/></g>',
 save:'<path d="M7 6H34L42 14V42H7Z" fill="#88baba"/><path d="M15 6H32V19H15Z" fill="#fff2c9"/><path d="M26 9V15"/><rect x="14" y="25" width="21" height="17" rx="2" fill="#ffefc8"/><path d="M19 31H30M19 36H28"/>',
 help:'<path d="M14 16C14 2 37 2 35 16C34 24 24 22 24 30" stroke-width="7" fill="none"/><circle cx="24" cy="39" r="3.5" fill="#542834" stroke-width="1"/>',
 play:'<path d="M11 8Q11 2 17 5L41 20Q46 24 41 28L17 43Q11 46 11 40Z" fill="#fff6c4"/><path d="M16 12L27 19" stroke="white" stroke-width="3"/>',
 levels:'<rect x="4" y="7" width="40" height="34" rx="5" fill="#e69f58"/><rect x="9" y="12" width="30" height="24" rx="2" fill="#addee0"/><circle cx="30" cy="19" r="4" stroke-width="1.7" fill="#fff098"/><path d="M9 33L18 22L26 30L31 26L39 33V36H9Z" fill="#80b487" stroke-width="2"/>',
 award:'<path d="M16 25L9 44L18 41L22 46L26 26M32 25L39 44L30 41L26 46L22 26" fill="#e46258"/><circle cx="24" cy="19" r="16" fill="#ffcf5f"/><path d="M24 8L27 15L35 16L29 22L31 30L24 26L17 30L19 22L13 16L21 15Z" fill="#fff5ae" stroke-width="2"/>'
}
const charm=(kind       )=>`<svg aria-hidden="true" viewBox="0 0 48 48" stroke="#522534" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${drawings[kind]}</svg>`
export function titleTools(profile       ){
 return `<div class="gameTools">
 <label class="playerSlot">${charm('paw')}<select id="profiles" aria-label="Profil du joueur">${[1,2,3,4,5,6].map(k=>`<option value="${k}" ${k===profile?'selected':''}>Profil ${k}</option>`).join('')}</select><i></i></label>
 <button data-a="backup" class="ivoryCoin" aria-label="Ma sauvegarde" title="Ma sauvegarde">${charm('save')}</button>
 <button data-a="guide" class="ivoryCoin" aria-label="Comment jouer" title="Comment jouer">${charm('help')}</button></div>`
}
export function startScreen(boards      ,last       ,profile       ,warn       ,blocked        ){
 const b=boards[nextCanvas(boards,last)]
 const n=boards.filter(b=>b.won).length
 const cta=!b?'Épilogue':b.begun?'Continuer':'Jouer'
 return `<div class="splash">
 <div aria-hidden="true" class="motes">${[0,1,2,3,4,5,6,7].map(()=>'<i></i>').join('')}</div>
 ${titleTools(profile)}
 <h1 class="gameTitle"><span class="sr">Le Tableau maudit · Les enquêtes de Céleste</span>${titleArt}</h1>
 <div class="gameMenu">
 <button class="menuKey mainKey" data-a="${b?.action||'collection'}" ${blocked?'disabled':''}>${charm('play')}<span>${cta}</span></button>
 <button class="menuKey" data-a="gallery">${charm('levels')}<span>Choisir un tableau</span></button>
 <button class="menuKey prizeKey" data-a="collection" ${blocked?'disabled':''}>${charm('award')}<span>Mes sceaux</span><b>${n}/5</b></button>
 ${b?.begun?`<div class="lastPlayed">${b.title} · ${b.count}/${b.total}</div>`:''}
 </div>
 ${warn?`<div class="saveWarning" role="status">${warn}</div>`:''}
 <span class="edition">V${document.querySelector('meta[name="application-version"]').content}</span></div>`
}
