(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const solta=r=>$$('img[data-src]',r).forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')});
// topo
const topo=$('[data-topo]'),flu=$('.flutua'),marcar=$('#marcar');
const rola=()=>{topo.classList.toggle('rolou',scrollY>30);flu.classList.toggle('ver',scrollY>innerHeight*.8&&marcar.getBoundingClientRect().top>innerHeight)};
addEventListener('scroll',rola,{passive:true});rola();
const mb=$('[data-menu]'),menu=$('#menu');
const abreMenu=v=>{menu.classList.toggle('aberto',v);mb.setAttribute('aria-expanded',v);mb.textContent=v?'Fermer':'Menu';topo.classList.toggle('rolou',v||scrollY>30)};
mb.addEventListener('click',()=>abreMenu(!menu.classList.contains('aberto')));
$$('a',menu).forEach(a=>a.addEventListener('click',()=>abreMenu(false)));
// tatouages
const obras=$$('.obra'),mais=$('[data-mais]');let filtro='todos',todas=false;
const aplica=()=>{let n=0;obras.forEach(o=>{const ok=filtro==='todos'||o.dataset.cat===filtro;if(ok)n++;o.hidden=!ok||(!todas&&n>24)});mais.parentElement.hidden=todas||n<=24};
$$('[data-filtro]').forEach(b=>b.addEventListener('click',()=>{$$('[data-filtro]').forEach(x=>x.setAttribute('aria-pressed',x===b));filtro=b.dataset.filtro;todas=false;aplica()}));
mais.addEventListener('click',()=>{todas=true;aplica()});aplica();
let soltou=false;const grade=$('.grade'),g=()=>{if(!soltou){soltou=true;solta(grade)}};
setTimeout(g,2600);['scroll','pointerdown','keydown'].forEach(e=>addEventListener(e,g,{once:true,passive:true}));
// lightbox
const cx=$('[data-caixa]'),ci=$('[data-ci]');let i0=0,volta=null;
const vis=()=>obras.filter(o=>!o.hidden).map(o=>$('button',o));
const abre=i=>{const l=vis();i0=(i+l.length)%l.length;const b=l[i0];ci.src=b.dataset.grande;ci.alt=b.dataset.titulo;$('[data-ct]').textContent=b.dataset.titulo;$('[data-ce]').textContent=b.dataset.estilo;cx.hidden=false;document.body.style.overflow='hidden'};
const fecha=()=>{cx.hidden=true;document.body.style.overflow='';volta&&volta.focus({preventScroll:true})};
obras.forEach(o=>$('button',o).addEventListener('click',e=>{volta=e.currentTarget;abre(vis().indexOf(volta));$('[data-fechar]').focus()}));
$('[data-fechar]').addEventListener('click',fecha);$('[data-ant]').addEventListener('click',()=>abre(i0-1));$('[data-prox]').addEventListener('click',()=>abre(i0+1));
cx.addEventListener('click',e=>{if(e.target===cx)fecha()});
addEventListener('keydown',e=>{if(cx.hidden)return;if(e.key==='Escape')fecha();if(e.key==='ArrowLeft')abre(i0-1);if(e.key==='ArrowRight')abre(i0+1)});
const ideia=$('#f-ideia'),pre=/^Je voudrais un tatouage comme « [^»]*», vu sur le site\. /;
$('[data-quero]').addEventListener('click',()=>{const b=vis()[i0];ideia.value='Je voudrais un tatouage comme « '+b.dataset.titulo+' », vu sur le site. '+ideia.value.replace(pre,'');fecha();marcar.scrollIntoView({behavior:'smooth'})});
$('[data-cobrir]').addEventListener('click',()=>{$('input[value="Oui, un tatouage"]').checked=true});
$('[data-areole]').addEventListener('click',()=>{$('input[value="Aréole 3D"]').checked=true;$('input[value="Oltingue"]').checked=true});
// demande -> Instagram (copie le message et ouvre le Direct)
const f=$('#form'),aviso=$('[data-aviso]');
f.addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(f),nome=(d.get('nome')||'').trim(),er=$('.erro',f);
 er.hidden=!!nome;if(!nome){$('#f-nome').focus();return}
 const L=['Bonjour Julie ! Je suis '+nome+' et j’aimerais un devis.'],add=(r,v)=>{v=(v||'').trim();if(v)L.push(r+' : '+v)};
 add('Style',d.get('estilo'));add('Recouvrement',d.get('cobertura'));add('Atelier',d.get('atelier'));add('Emplacement',d.get('local'));add('Taille',d.get('tamanho'));add('Disponibilités',d.get('disp'));add('Idée',d.get('ideia'));
 L.push('','(demande envoyée depuis le site)');const txt=L.join('\n');
 const t=document.createElement('textarea');t.value=txt;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0;top:0';document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(_){}t.remove();
 try{navigator.clipboard&&navigator.clipboard.writeText(txt).catch(()=>{})}catch(_){}
 aviso.hidden=false;window.__ultimaMensagem=txt;
 window.open('https://www.instagram.com/m/tattoobyjulie/','_blank','noopener')});
// entrée
if(!calmo){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ok');io.unobserve(x.target)}}),{rootMargin:'0px 0px -6% 0px'});
 $$('.cab,.pares>li,.prix>*,.dates,.duo>*,.lieux,.aussi>li,.etapas,.form').forEach(el=>{el.classList.add('sobe');io.observe(el)})}
})();
