/* Fundo do hero: tinta violeta se abrindo na água, em laço perfeito de 48 s, bem lento.
   Desktop: WebGL ao vivo em meia resolução, pausa fora da tela. Celular: MP4 gravado daqui (?fundo=rec). */
(()=>{
const box=document.querySelector('[data-fundo]');if(!box)return;
const cv=box.querySelector('canvas'),vid=box.querySelector('video');
const rec=/[?&]fundo=rec/.test(location.search),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cel=matchMedia('(max-width:760px),(hover:none) and (pointer:coarse)').matches&&!rec;
const T=48;
if(cel&&vid){vid.muted=true;vid.playsInline=true;let feito=false;
 const ok=()=>{if(feito)return;feito=true;box.classList.add('em-video')};
 const cai=()=>{if(feito)return;feito=true;vid.remove();gl()};
 vid.addEventListener('error',cai,true);
 vid.addEventListener('playing',ok,{once:true});
 const pr=vid.play();if(pr&&pr.catch)pr.catch(()=>{box.classList.add('em-video');vid.removeAttribute('loop')});
 setTimeout(()=>{if(!feito)box.classList.add('em-video')},2500);return}
gl();
function gl(){
 const g=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:rec});if(!g){box.classList.add('sem-gl');return}
 const vs='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}';
 const fs=`precision highp float;varying vec2 v;uniform vec2 uR;uniform float uA;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 p){float s=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){s+=a*n(p);p=m*p;a*=.5;}return s;}
 void main(){
  vec2 asp=vec2(uR.x/uR.y,1.);vec2 p=(v-.5)*asp*1.55;
  vec2 c1=vec2(cos(uA),sin(uA)),c2=vec2(cos(uA+2.1),sin(uA+2.1));
  vec2 q=vec2(fb(p+.32*c1),fb(p+vec2(5.2,1.3)+.32*c2));
  vec2 r=vec2(fb(p+2.2*q+vec2(1.7,9.2)+.16*c2),fb(p+2.2*q+vec2(8.3,2.8)-.16*c1));
  float f=fb(p+2.4*r);
  // tinta concentrada nas bordas; o eixo central fica limpo para a peça
  vec2 e=(v-.5)*vec2(1.,1.15);float borda=smoothstep(.2,.75,length(e*vec2(1.2,1.)));
  float d=clamp(f*1.3-.5+borda*.62-.12,0.,1.)*mix(.35,1.,borda);
  vec3 papel=vec3(.953,.949,.937),lil=vec3(.84,.81,.95),vio=vec3(.353,.247,.816),noite=vec3(.24,.2,.42);
  vec3 c=mix(papel,lil,smoothstep(.15,.6,d)*.85);
  c=mix(c,vio,smoothstep(.5,1.,d)*.38);
  c=mix(c,noite,smoothstep(.82,1.,d)*.35);
  // filamentos finos, como traço de fine line na água
  float fio=1.-smoothstep(0.,.045,abs(f-.56));c=mix(c,vio,fio*.12*smoothstep(.25,.7,d));
  c+= (h(v*uR+uA)-.5)*.012;
  gl_FragColor=vec4(c,1.);}`;
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o};
 const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,vs));g.attachShader(pr,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(pr);
 if(!g.getProgramParameter(pr,g.LINK_STATUS)){box.classList.add('sem-gl');return}
 g.useProgram(pr);
 const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);
 const lp=g.getAttribLocation(pr,'p');g.enableVertexAttribArray(lp);g.vertexAttribPointer(lp,2,g.FLOAT,false,0,0);
 const uR=g.getUniformLocation(pr,'uR'),uA=g.getUniformLocation(pr,'uA');
 const ESC=rec?1:Math.min(devicePixelRatio||1,1.5)*.6;
 const tam=()=>{const w=Math.max(2,Math.round(box.clientWidth*ESC)),hh=Math.max(2,Math.round(box.clientHeight*ESC));if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh;g.viewport(0,0,w,hh)}g.uniform2f(uR,w,hh)};
 const desenha=t=>{tam();g.uniform1f(uA,(t%T)/T*6.2831853);g.drawArrays(g.TRIANGLE_STRIP,0,4)};
 if(rec){window.__fundo=desenha;window.__fundoT=T;window.__fundoPronto=true;box.classList.add('vivo');return}
 desenha(3);box.classList.add('vivo');if(calmo)return;
 let vis=true,t0=performance.now()-3000,ult=0;
 new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(box);
 addEventListener('resize',()=>{ult=0});
 const loop=a=>{requestAnimationFrame(loop);if(!vis||document.hidden||a-ult<15)return;ult=a;desenha((a-t0)/1000)};
 requestAnimationFrame(loop);
}
})();
