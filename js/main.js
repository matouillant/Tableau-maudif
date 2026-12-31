import {launch} from './ui.js?v=24'

async function resource(name) {
 const url=new URL('./niveaux/'+name,document.baseURI)
 if(name==='catalogue.json')url.search=new URL(import.meta.url).search
 const response=await fetch(url)
 if(!response.ok)throw Error(name+' · '+response.status)
 return name.endsWith('.json') ? response.json() : response.text()
}

try {
 const [catalogue,salon,observatoire,...other]=await Promise.all([
  'catalogue.json','salon.svg','observatoire.svg','theatre.svg','musee.svg','hotel.svg'
 ].map(resource))
 catalogue[0].svg=salon
 catalogue[1].svg=observatoire
 launch(catalogue,other.map(svg=>({svg})))
} catch(error) {
 document.getElementById('app').textContent='Impossible d’ouvrir l’atelier. Vérifie ta connexion et recharge la page.'
 throw error
}
