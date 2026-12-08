const animeData = [
 {id:1,title:"Attack on Titan",year:2013,genre:"Ação",rating:"9.1",episodes:"87 eps.",status:"Finalizado",desc:"A humanidade vive protegida por enormes muralhas contra criaturas gigantes conhecidas como Titãs. Quando a segurança dessas muralhas é quebrada, uma jornada de sobrevivência, mistérios e escolhas impossíveis começa.",color:"#6d3d48",art:"linear-gradient(135deg,#9b6c55,#292c43 55%,#10131f)",url:"https://myanimelist.net/anime/16498/Shingeki_no_Kyojin"},
 {id:2,title:"Demon Slayer",year:2019,genre:"Ação",rating:"8.7",episodes:"55 eps.",status:"Em andamento",desc:"Após uma tragédia mudar sua vida, Tanjiro parte em uma jornada para salvar sua irmã e enfrentar demônios. Uma aventura de coragem, família e determinação.",color:"#294c4d",art:"linear-gradient(135deg,#4e9c88,#202b4c 55%,#171327)",url:"https://myanimelist.net/anime/38000/Kimetsu_no_Yaiba"},
 {id:3,title:"Jujutsu Kaisen",year:2020,genre:"Fantasia",rating:"8.6",episodes:"47 eps.",status:"Em andamento",desc:"Maldições nascidas de sentimentos humanos ameaçam a sociedade. Yuji Itadori entra nesse mundo perigoso após um encontro que muda completamente seu destino.",color:"#42345f",art:"linear-gradient(135deg,#9c5b9b,#282044 60%,#11101d)",url:"https://myanimelist.net/anime/40748/Jujutsu_Kaisen"},
 {id:4,title:"Frieren",year:2023,genre:"Aventura",rating:"9.3",episodes:"28 eps.",status:"Em andamento",desc:"Depois de salvar o mundo, uma maga élfica encara o tempo de uma maneira diferente de seus antigos companheiros. Uma jornada delicada sobre memória, amizade e humanidade.",color:"#426d75",art:"linear-gradient(135deg,#a3c8b7,#456c87 60%,#252d4b)",url:"https://myanimelist.net/anime/52991/Sousou_no_Frieren"},
 {id:5,title:"Spy x Family",year:2022,genre:"Comédia",rating:"8.4",episodes:"37 eps.",status:"Em andamento",desc:"Um espião, uma assassina e uma telepata formam uma família nada convencional. Cada um esconde sua verdadeira identidade — menos a pequena Anya, que sabe de tudo.",color:"#71533d",art:"linear-gradient(135deg,#e5b76d,#587a75 55%,#28253b)",url:"https://myanimelist.net/anime/50265/Spy_x_Family"},
 {id:6,title:"Your Lie in April",year:2014,genre:"Drama",rating:"8.6",episodes:"22 eps.",status:"Finalizado",desc:"Um jovem pianista que perdeu a capacidade de ouvir sua própria música conhece uma violinista cheia de vida. Uma história emocionante sobre arte, amor e recomeços.",color:"#8a6b77",art:"linear-gradient(135deg,#e5a8ae,#7599b2 60%,#393b64)",url:"https://myanimelist.net/anime/23273/Shigatsu_wa_Kimi_no_Uso"},
 {id:7,title:"Haikyuu!!",year:2014,genre:"Esporte",rating:"8.7",episodes:"85 eps.",status:"Finalizado",desc:"Baixinho, determinado e apaixonado por vôlei, Hinata sonha em chegar ao topo. Com novos companheiros e rivais, ele descobre a força de jogar em equipe.",color:"#a45b36",art:"linear-gradient(135deg,#f4a44c,#3f687b 60%,#22243b)",url:"https://myanimelist.net/anime/20583/Haikyuu"},
 {id:8,title:"Death Note",year:2006,genre:"Suspense",rating:"8.6",episodes:"37 eps.",status:"Finalizado",desc:"Um estudante encontra um caderno sobrenatural capaz de matar qualquer pessoa cujo nome seja escrito nele. Um intenso jogo de estratégia começa.",color:"#4b4358",art:"linear-gradient(135deg,#77718c,#292537 55%,#0c0b13)",url:"https://myanimelist.net/anime/1535/Death_Note"},
 {id:9,title:"One Piece",year:1999,genre:"Aventura",rating:"9.0",episodes:"1000+ eps.",status:"Em andamento",desc:"Monkey D. Luffy reúne uma tripulação e parte pelos mares em busca do maior tesouro do mundo: o lendário One Piece. Uma aventura épica sobre sonhos e amizade.",color:"#5a7890",art:"linear-gradient(135deg,#edbd71,#5a9caa 55%,#263b5a)",url:"https://myanimelist.net/anime/21/One_Piece"},
 {id:10,title:"Violet Evergarden",year:2018,genre:"Drama",rating:"8.7",episodes:"13 eps.",status:"Finalizado",desc:"Uma jovem ex-soldado começa a trabalhar escrevendo cartas para outras pessoas, tentando compreender o significado de palavras que nunca conseguiu entender: eu te amo.",color:"#6b718f",art:"linear-gradient(135deg,#e8b8c2,#7f9fbc 55%,#3c4667)",url:"https://myanimelist.net/anime/33352/Violet_Evergarden"},
 {id:11,title:"Mob Psycho 100",year:2016,genre:"Ação",rating:"8.8",episodes:"37 eps.",status:"Finalizado",desc:"Shigeo é um garoto com poderes psíquicos extraordinários que só quer levar uma vida normal. Entre espíritos e desafios, ele aprende a crescer como pessoa.",color:"#65538d",art:"linear-gradient(135deg,#d18ee2,#6856a0 55%,#222039)",url:"https://myanimelist.net/anime/32182/Mob_Psycho_100"},
 {id:12,title:"Made in Abyss",year:2017,genre:"Fantasia",rating:"8.6",episodes:"25 eps.",status:"Em andamento",desc:"Uma garota e seu companheiro robótico descem em um abismo colossal repleto de maravilhas e perigos. Uma aventura misteriosa em um mundo fascinante.",color:"#597c78",art:"linear-gradient(135deg,#9dc9a8,#547f9d 55%,#29334d)",url:"https://myanimelist.net/anime/34599/Made_in_Abyss"}
];
const $ = s => document.querySelector(s);
const saved = new Set(JSON.parse(localStorage.getItem('otakuhub-list') || '[]'));
let activeAnime = null;
let activeGenre = 'Todos';
function save(){localStorage.setItem('otakuhub-list',JSON.stringify([...saved]));$('#nav-count').textContent=saved.size;}
function posterStyle(a){return `--poster:${a.color};--poster-art:${a.art}`}
function card(a){return `<article class="anime-card" data-id="${a.id}" tabindex="0" aria-label="Ver ${a.title}"><div class="poster" style="${posterStyle(a)}"><span class="poster-badge">${a.year} • ${a.status==='Finalizado'?'CONCLUÍDO':'EM EXIBIÇÃO'}</span><button class="favorite ${saved.has(a.id)?'saved':''}" data-fav="${a.id}" aria-label="Adicionar ${a.title} à lista">${saved.has(a.id)?'♥':'♡'}</button><div class="poster-title">${a.title}</div></div><div class="anime-details"><h3>${a.title}</h3><div class="anime-meta"><span>${a.genre} · ${a.year}</span><span class="rating">★ ${a.rating}</span></div></div></article>`}
function render(){
 const query=$('#search').value.toLowerCase().trim(), sort=$('#sort-filter').value;
 let list=animeData.filter(a=>(activeGenre==='Todos'||a.genre===activeGenre)&&(a.title.toLowerCase().includes(query)||a.genre.toLowerCase().includes(query)));
 if(sort==='rating')list.sort((a,b)=>Number(b.rating)-Number(a.rating));
 if(sort==='az')list.sort((a,b)=>a.title.localeCompare(b.title));
 if(sort==='popular')list.sort((a,b)=>a.id-b.id);
 $('#anime-grid').innerHTML=list.map(card).join('');
 $('#result-count').textContent=`${list.length} ${list.length===1?'título':'títulos'}`;
 $('#empty').classList.toggle('hidden',list.length!==0);
 $('#anime-grid').classList.toggle('hidden',list.length===0);
 document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('selected',c.dataset.genre===activeGenre));
 renderSaved();save();
}
function renderSaved(){
 const list=animeData.filter(a=>saved.has(a.id));
 $('#watchlist-content').innerHTML=list.length?`<div class="saved-list">${list.map(a=>`<div class="saved-item"><div class="saved-thumb" style="${posterStyle(a)}"></div><div><strong>${a.title}</strong><small>${a.genre} · ${a.year}</small></div><button data-fav="${a.id}" aria-label="Remover ${a.title}">♥</button></div>`).join('')}</div>`:`<div class="empty-list"><span>♡</span><div><strong>Sua lista está esperando por você</strong><p>Toque no coração de um anime para guardá-lo aqui.</p></div><a href="#catalogo">Explorar animes →</a></div>`;
}
function toggleFavorite(id){saved.has(id)?saved.delete(id):saved.add(id);render();if(activeAnime)openModal(activeAnime.id)}
function openModal(id){
 activeAnime=animeData.find(a=>a.id===id);const a=activeAnime;
 $('#modal-poster').setAttribute('style',posterStyle(a));$('#modal-title').textContent=a.title;
 $('#modal-meta').innerHTML=`<span>★ ${a.rating}</span><span>${a.year}</span><span>${a.genre}</span><span>${a.episodes}</span><span>${a.status}</span>`;
 $('#modal-description').textContent=a.desc;
 $('#modal-favorite').textContent=saved.has(id)?'♥ Remover da lista':'♡ Adicionar à lista';
 $('#more-info').href=a.url;$('#modal').classList.remove('hidden');document.body.style.overflow='hidden';
}
function closeModal(){$('#modal').classList.add('hidden');document.body.style.overflow='';activeAnime=null}
$('#anime-grid').addEventListener('click',e=>{const fav=e.target.closest('[data-fav]');if(fav){e.stopPropagation();toggleFavorite(Number(fav.dataset.fav));return}const item=e.target.closest('[data-id]');if(item)openModal(Number(item.dataset.id))});
$('#watchlist-content').addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(b)toggleFavorite(Number(b.dataset.fav))});
$('#featured-grid').innerHTML=[animeData[3],animeData[2],animeData[5]].map((a,i)=>`<article class="feature-card" data-id="${a.id}" tabindex="0" style="--art:${a.art}"><span class="feature-arrow">↗</span><span class="feature-tag">${['✦ ESCOLHA DA SEMANA','✦ AÇÃO E FANTASIA','✦ PARA SE EMOCIONAR'][i]}</span><h3>${a.title}</h3><p>${a.genre} · ${a.year} &nbsp; <span class="rating">★ ${a.rating}</span></p></article>`).join('');
$('#featured-grid').addEventListener('click',e=>{const c=e.target.closest('[data-id]');if(c)openModal(Number(c.dataset.id))});
$('#search').addEventListener('input',render);$('#genre-filter').addEventListener('change',e=>{activeGenre=e.target.value;render()});$('#sort-filter').addEventListener('change',render);
$('#chips').addEventListener('click',e=>{const c=e.target.closest('[data-genre]');if(c){activeGenre=c.dataset.genre;$('#genre-filter').value=activeGenre;render()}});
$('#clear-filters').addEventListener('click',()=>{$('#search').value='';$('#genre-filter').value='Todos';activeGenre='Todos';render()});
$('#modal-favorite').addEventListener('click',()=>{if(activeAnime)toggleFavorite(activeAnime.id)});
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#search').focus()}});
$('#mobile-menu').addEventListener('click',()=> $('nav').classList.toggle('open'));
$('nav').addEventListener('click',e=>{if(e.target.tagName==='A')$('nav').classList.remove('open')});
render();