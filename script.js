'use strict';
(() => {
const $=s=>document.querySelector(s), make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el};
const shell=$('#radial'), source=$('#reference'), stage=$('#map-stage'), panel=$('#map-panel'), status=$('#map-status'), search=$('#search'), clear=$('#clear');
if(!shell||!source||!stage||!panel||!search)return;
const ns='http://www.w3.org/2000/svg';
const icons={home:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-5 0h10M7 8l3 3-3 3m6 0h4"/>',sistemas:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',procedimentos:'<path d="M4 4h6a2 2 0 0 1 2 2v15a3 3 0 0 0-3-3H4zM20 4h-6a2 2 0 0 0-2 2v15a3 3 0 0 1 3-3h5z"/>',contatos:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',ferramentas:'<path d="m4 7 5 5-5 5m9 0h7"/>',comunicados:'<path d="M18 8a6 6 0 0 0-12 0c0 8-3 8-3 10h18c0-2-3-2-3-10M10 21h4"/>'};
const short={sistemas:['SEI','GLPI / CITi','GEA / CAC','Cervello','Microsoft 365','Portal PMSP'],procedimentos:['Erro 403','Indisponibilidade','Usuários','Inventário','Componentes','Impressão'],contatos:['Suporte local','Infraestrutura','Identidades','Gestor do sistema','Gestão de ativos','Fornecedor'],ferramentas:['Configuração IP','DNS','TCP / portas','HTTP','Rota de rede','Windows','Políticas'],comunicados:['VPN','Qualidade cadastral','Links']};
const categories=['sistemas','procedimentos','contatos','ferramentas','comunicados'].map(id=>{const section=document.getElementById(id);return {id,title:section.querySelector('h2').textContent,description:section.querySelector(':scope > p').textContent,entries:[...section.querySelectorAll('.entry')].map((el,i)=>({el,title:el.querySelector('h3,summary').textContent,short:short[id][i]}))}});
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let category=null,selected=null,mode='home',lastQuery='';
function icon(id){const el=document.createElementNS(ns,'svg');el.setAttribute('viewBox','0 0 24 24');el.setAttribute('fill','none');el.setAttribute('stroke-width','1.6');el.setAttribute('stroke-linecap','round');el.setAttribute('stroke-linejoin','round');el.setAttribute('aria-hidden','true');el.innerHTML=icons[id]||icons.home;return el}
function pos(i,n){const a=-Math.PI/2+i*2*Math.PI/n;const r=n<=3?31:36;return [50+r*Math.cos(a),50+r*Math.sin(a)]}
function shape(tag,attrs){const el=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));return el}
function setStatus(t){status.textContent=t}
const visual={sistemas:'systems',procedimentos:'procedures',contatos:'contacts',ferramentas:'tools',comunicados:'news'};
const glyphs={sistemas:['file','monitor','lock','globe','grid','globe'],procedimentos:['globe','activity','user','monitor','wrench','file'],contatos:['user','monitor','lock','user','grid','wrench'],ferramentas:['monitor','globe','activity','globe','activity','monitor','lock'],comunicados:['lock','grid','globe']};
const extra={file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-5 0h10"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',grid:icons.sistemas,user:icons.contatos,activity:'<path d="M2 12h5l3-7 4 14 3-7h5"/>',wrench:'<path d="m4 20 9-9a6 6 0 0 1 7-7l-4 4 2 2 4-4a6 6 0 0 1-7 7l-9 9Z"/>'};
Object.assign(icons,extra);
function draw(){
 stage.replaceChildren();stage.classList.toggle('is-topic',!!category);stage.dataset.system=category?visual[category.id]:'home';shell.dataset.mode=mode;
 const svg=shape('svg',{viewBox:'0 0 100 100',class:'map-lines','aria-hidden':'true'});stage.append(svg);
 // Decorative orbital field, not a topology of actual infrastructure.
 for(let i=0;i<48;i++){const x=(i*37.17+13)%100,y=(i*61.73+7)%100;svg.append(shape('circle',{class:'star-dot',cx:x.toFixed(2),cy:y.toFixed(2),r:i%9===0?.27:.12,opacity:i%4===0?.85:.3}))}
 [22,29,36,45].forEach((r,i)=>svg.append(shape('circle',{class:'orbit-ring ring-'+i,cx:50,cy:50,r})));
 const nodes=category?category.entries:categories;
 const positions=nodes.map((_,i)=>pos(i,nodes.length));
 if(positions.length>1)svg.append(shape('polygon',{class:'constellation',points:positions.map(p=>p.join(',')).join(' ')}));
 const core=make('button','map-core');core.type='button';
 core.append(make('span','core-label',category?'CONSTELAÇÃO':'ATLAS TÉCNICO'),icon(category?category.id:'home'),make('strong','',category?category.title:'PGM Suporte'),make('span','core-hint',category?'↶ Visão geral':'5 áreas de conhecimento'));
 core.setAttribute('aria-label',category?'Voltar ao mapa principal':'Mostrar início');core.addEventListener('click',()=>home(true));stage.append(core);
 nodes.forEach((item,i)=>{
 const [x,y]=positions[i];const ray=shape('line',{class:'star-ray',x1:50,y1:50,x2:x,y2:y});if(selected===item)ray.setAttribute('class','star-ray is-lit');svg.append(ray);
 const btn=make('button','map-node');btn.type='button';btn.style.left=x+'%';btn.style.top=y+'%';btn.style.setProperty('--node-index',i);btn.dataset.index=i;btn.setAttribute('aria-label',item.title);
 const orb=make('span','node-orb');orb.append(icon(category?(glyphs[category.id][i]||category.id):item.id));btn.append(orb,make('span','node-label',category?(item.short||item.title):item.title));
 if(!category)btn.append(make('small','node-count',item.entries.length+' tópicos'));
 if(selected===item)btn.setAttribute('aria-current','true');
 btn.addEventListener('pointerenter',()=>ray.classList.add('is-lit'));btn.addEventListener('pointerleave',()=>{if(selected!==item)ray.classList.remove('is-lit')});btn.addEventListener('focus',()=>ray.classList.add('is-lit'));btn.addEventListener('blur',()=>{if(selected!==item)ray.classList.remove('is-lit')});
 btn.addEventListener('click',()=>category?openEntry(category,item,true):openCategory(item,true));stage.append(btn);
 });
}
function heading(k,t,d){panel.replaceChildren(make('p','panel-kicker',k),make('h2','',t));panel.querySelector('h2').tabIndex=-1;if(d)panel.append(make('p','',d));panel.scrollTop=0}
function link(t,action){const b=make('button','panel-link');b.type='button';b.append(make('span','',t),make('span','','→'));b.addEventListener('click',action);return b}
function back(t,action){const b=make('button','panel-back',t);b.type='button';b.addEventListener('click',action);panel.prepend(b)}
function list(items){const el=make('div','panel-list');items.forEach(i=>el.append(i));panel.append(el)}
function focusPanel(scroll=false){panel.querySelector('h2')?.focus({preventScroll:true});if(scroll&&matchMedia('(max-width:850px)').matches)panel.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function resetSearch(){search.value='';lastQuery=''}
function home(focus=false){resetSearch();category=null;selected=null;mode='home';draw();heading('Mapa de conhecimento','O que você precisa resolver?','Selecione uma das cinco constelações para explorar seus tópicos. Use a pesquisa para ir diretamente ao conteúdo.');setStatus('Visão geral · 5 constelações · '+categories.reduce((n,c)=>n+c.entries.length,0)+' referências');if(focus)stage.querySelector('.map-core').focus({preventScroll:true})}
function openCategory(c,focus=false){resetSearch();category=c;selected=null;mode='category';draw();heading('Área de conhecimento',c.title,c.description);back('← Mapa principal',()=>home(true));panel.append(make('p','panel-tip','Selecione uma estrela na órbita para abrir sua referência.'));setStatus(c.title+' · '+c.entries.length+' estrelas');if(focus){stage.querySelector('.map-node')?.focus({preventScroll:true})}}
function openEntry(c,e,focus=false){resetSearch();category=c;selected=e;mode='detail';draw();heading(c.title,e.title);back('← '+c.title,()=>openCategory(c,true));const clone=e.el.cloneNode(true);const title=clone.querySelector('h3,summary');if(clone.tagName==='DETAILS'){clone.open=true;if(title)title.textContent=e.title}else title?.remove();panel.append(clone);panel.append(make('p','panel-tip','Selecione outra estrela para consultar um tópico desta constelação.'));setStatus(c.title+' · '+e.title);if(focus)focusPanel(true)}
function showSearch(){const q=search.value.trim();if(!q){if(lastQuery)home();return}lastQuery=q;mode='search';shell.dataset.mode='search';const terms=normalize(q).split(/\s+/);const matches=categories.flatMap(c=>c.entries.filter(e=>terms.every(t=>normalize(c.title+' '+e.el.textContent+' '+(e.el.dataset.keywords||'')).includes(t))).map(e=>({c,e})));heading('Busca global',matches.length+' resultado(s)',matches.length?'Selecione um resultado para abrir a referência.':'Tente outro termo, como VPN, GLPI ou 403.');back('← Limpar busca',()=>{home();search.focus()});list(matches.map(({c,e})=>link(c.title+' · '+e.title,()=>openEntry(c,e,true))));setStatus('Busca · '+matches.length+' resultado(s)')}
search.addEventListener('input',showSearch);search.addEventListener('keydown',e=>{if(e.key==='Enter'&&mode==='search'){e.preventDefault();focusPanel(true)}});clear.addEventListener('click',()=>{home();search.focus()});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href').slice(1);const c=categories.find(x=>x.id===id);if(c||id==='main'){e.preventDefault();c?openCategory(c,true):home(true);shell.scrollIntoView({block:'start',behavior:'auto'})}}));
document.addEventListener('click',async e=>{const b=e.target.closest('.cmd button');if(!b)return;const code=b.parentElement.querySelector('code');try{await navigator.clipboard.writeText(code.textContent);b.textContent='Copiado';setTimeout(()=>b.textContent='Copiar',1500)}catch{const range=document.createRange();range.selectNodeContents(code);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);b.textContent='Ctrl+C'}});
let scale=1;function resize(delta){scale=Math.max(.9,Math.min(1.3,scale+delta));document.documentElement.style.setProperty('--scale',scale)}$('#minus').addEventListener('click',()=>resize(-.1));$('#plus').addEventListener('click',()=>resize(.1));$('#contrast').addEventListener('click',e=>e.currentTarget.setAttribute('aria-pressed',String(document.body.classList.toggle('contrast'))));
home();source.hidden=true;shell.hidden=false;document.documentElement.classList.add('atlas-ready');
})();