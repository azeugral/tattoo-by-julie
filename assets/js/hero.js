/* Hero: a agulha passa a limpo. A foto real começa como pele, a tinta aparece atrás da agulha
   seguindo as linhas da própria foto (mapa: R = tempo, G = tinta) e a peça fica inteira. */
(()=>{
const hero=document.querySelector('[data-hero]');if(!hero)return;
const jan=hero.querySelector('.janela'),cv=hero.querySelector('#gl'),vid=hero.querySelector('video'),leg=hero.querySelector('[data-legenda]'),fio=hero.querySelector('[data-fio]');
const P=JSON.parse(hero.dataset.pecas);const N=P.length,D=8.4;
const rec=/[?&]rec=1/.test(location.search),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cel=matchMedia('(max-width:760px)').matches&&!rec;
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const io=x=>.5-.5*Math.cos(Math.PI*x);
let legAt=-1;
const poeLeg=(k,p)=>{if(k!==legAt){legAt=k;leg.classList.remove('ok');void leg.offsetWidth;leg.textContent=P[k].t;leg.classList.add('ok')}fio.style.transform='scaleX('+p.toFixed(3)+')'};
// estado do tempo: peça, saída da anterior, avanço da agulha, sombras
const estado=(t,primeira)=>{const k=Math.floor(t/D)%N,l=t%D;return{k,prev:primeira&&t<D?-1:(k+N-1)%N,sai:sm(0,1.2,l),prog:io(Math.min(1,Math.max(0,(l-.7)/4))),fim:sm(4.1,5.6,l)}};
// vídeo no celular
const OFS=.6;const usaVideo=()=>{const tick=()=>{const t=(vid.currentTime||0)+OFS;const e=estado(t,false);poeLeg(e.k,Math.min(1,e.prog*.85+e.fim*.15));requestAnimationFrame(tick)};requestAnimationFrame(tick)};
if(cel&&vid){vid.muted=true;vid.playsInline=true;let feito=false;
 const cai=()=>{if(feito)return;feito=true;vid.remove();gl()};
 const ok=()=>{if(feito)return;feito=true;jan.classList.add('em-video');usaVideo()};
 vid.addEventListener('error',cai,true);setTimeout(()=>{if(!feito&&vid.paused)cai()},3500);
 const pr=vid.play();if(pr&&pr.then)pr.then(ok).catch(cai);else setTimeout(()=>vid.paused?cai():ok(),300);return}
gl();
function gl(){
 const g=cv.getContext('webgl',{premultipliedAlpha:false,antialias:false,preserveDrawingBuffer:rec});if(!g){jan.classList.add('sem-gl');return}
 const vs=`attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}`;
 const fs=`precision mediump float;varying vec2 v;uniform sampler2D uF,uP,uM,uA;uniform float uSai,uProg,uFim,uTemA;
 void main(){vec3 f=texture2D(uF,v).rgb,p=texture2D(uP,v).rgb;vec4 m=texture2D(uM,v);float t=m.r,ink=m.g;
  float on=ink*smoothstep(uProg+.035,uProg-.035,t)*smoothstep(0.,.03,uProg);
  float fresco=ink*smoothstep(uProg+.035,uProg-.035,t)*smoothstep(.16,0.,uProg-t)*(1.-uFim);
  vec3 c=mix(p,f,on);
  c=mix(c,c*vec3(.86,.80,1.04)+vec3(.015,0,.04),fresco*.5);
  c=mix(c,f,uFim);
  vec3 a=texture2D(uA,v).rgb;c=mix(mix(p,a,uTemA),c,uSai);
  gl_FragColor=vec4(c,1.);}`;
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o};
 const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,vs));g.attachShader(pr,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(pr);g.useProgram(pr);
 const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);
 const lp=g.getAttribLocation(pr,'p');g.enableVertexAttribArray(lp);g.vertexAttribPointer(lp,2,g.FLOAT,false,0,0);
 const U={};['uF','uP','uM','uA','uSai','uProg','uFim','uTemA'].forEach(n=>U[n]=g.getUniformLocation(pr,n));
 g.uniform1i(U.uF,0);g.uniform1i(U.uP,1);g.uniform1i(U.uM,2);g.uniform1i(U.uA,3);
 const suf=cel?'-p':'';const T=P.map(()=>null);
 const tex=im=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);
  [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T].forEach(w=>g.texParameteri(g.TEXTURE_2D,w,g.CLAMP_TO_EDGE));g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);return t};
 const img=u=>new Promise((r,j)=>{const i=new Image();i.decoding='async';i.onload=()=>i.decode().then(()=>r(i),()=>r(i));i.onerror=j;i.src=u});
 const carrega=k=>T[k]||(T[k]=Promise.all(['foto','pele','mapa'].map(s=>img(`assets/hero/${P[k].id}-${s}${suf}.webp`))).then(a=>a.map(tex)));
 const tam=()=>{const r=jan.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);g.viewport(0,0,cv.width,cv.height)};
 tam();addEventListener('resize',tam);
 let prontas=[];
 const desenha=(e)=>{const c=prontas[e.k];if(!c)return false;const a=e.prev>=0&&prontas[e.prev]?prontas[e.prev][0]:c[1];
  [c[0],c[1],c[2],a].forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});
  g.uniform1f(U.uSai,e.prev<0?1:e.sai);g.uniform1f(U.uTemA,1);g.uniform1f(U.uProg,e.prog);g.uniform1f(U.uFim,e.fim);g.drawArrays(g.TRIANGLE_STRIP,0,4);return true};
 const todas=()=>Promise.all(P.map((_,k)=>carrega(k).then(c=>prontas[k]=c)));
 if(rec){todas().then(()=>{window.__N=N;window.__P=D;window.__quadro=t=>{tam();desenha(estado(t,false))};window.__pronto=true});return}
 carrega(0).then(c=>{prontas[0]=c;jan.classList.add('viva');
  if(calmo){desenha({k:0,prev:-1,sai:1,prog:1,fim:1});poeLeg(0,1);return}
  let t0=null,vis=true,parado=0,ult=0;
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(hero);
  setTimeout(todas,900);
  const loop=ts=>{requestAnimationFrame(loop);if(!vis||document.hidden){ult=ts;return}
   if(t0===null)t0=ts;if(ult&&ts-ult>200)t0+=ts-ult;ult=ts;
   let t=(ts-t0)/1000;const e=estado(t,true);
   if(!prontas[e.k]){t0+=16;return}
   desenha(e);poeLeg(e.k,Math.min(1,e.prog*.85+e.fim*.15))};
  requestAnimationFrame(loop)}).catch(()=>jan.classList.add('sem-gl'));
}
})();
