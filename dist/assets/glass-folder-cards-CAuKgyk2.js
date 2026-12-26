import{r as h,j as t}from"./vendor-motion-BxVAoBuB.js";import{E as Ne}from"./vendor-icons-Dx0K653E.js";const Ae={aurora:{style:"streak",colors:["#f4efe9","#e9c2b8","#c2433f","#2a1e2a","#22395e","#6f97c2","#e5edf4"],scale:.7,warp:1.4,angle:-.62,gloss:.18,veins:0},ember:{style:"marble",colors:["#07090c","#16252c","#3d5f68","#1a1416","#a3201a","#ef4a2b","#ff8a5c"],scale:.62,warp:3.2,angle:-.5,gloss:.55,veins:.6},dusk:{style:"marble",colors:["#120c18","#3e2850","#8f6c9c","#2b1a24","#b3502f","#eab08a","#fbe7d2"],scale:.75,warp:3.6,angle:.8,gloss:.5,veins:.5},glacier:{style:"streak",colors:["#f7f8fa","#d9e2ea","#9fb4c7","#e8edf2","#bccbd8","#ffffff"],scale:.7,warp:1.6,angle:.35,gloss:.25,veins:0},verdant:{style:"marble",colors:["#070b08","#173024","#4f7a5a","#141812","#a7843a","#e9cf87","#fbf3d6"],scale:.7,warp:3.4,angle:2.1,gloss:.5,veins:.5}};function Ee(g){let n=g.trim().replace(/^#/,"");n.length===3&&(n=n[0]+n[0]+n[1]+n[1]+n[2]+n[2]);const a=/^[0-9a-f]{6}$/i.test(n)?parseInt(n,16):8421504;return[a>>16&255,a>>8&255,a&255]}function ue(g){let n=g>>>0;return()=>{n=n+1831565813>>>0;let a=n;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function me(g){let n=2166136261;for(let a=0;a<g.length;a++)n=Math.imul(n^g.charCodeAt(a),16777619);return n>>>0}function Se(g){const n=ue(g),a=new Uint8Array(512),c=new Float32Array(512),r=[];for(let o=0;o<256;o++)r.push(o);for(let o=255;o>0;o--){const f=Math.floor(n()*(o+1)),j=r[o];r[o]=r[f],r[f]=j}for(let o=0;o<512;o++)a[o]=r[o&255];for(let o=0;o<256;o++){const f=n()*Math.PI*2;c[o*2]=Math.cos(f),c[o*2+1]=Math.sin(f)}const m=(o,f)=>{const j=Math.floor(o),N=Math.floor(f),M=o-j,k=f-N,E=j&255,S=N&255,T=a[E+a[S]]*2,P=a[E+1+a[S]]*2,_=a[E+a[S+1]]*2,W=a[E+1+a[S+1]]*2,B=c[T]*M+c[T+1]*k,Q=c[P]*(M-1)+c[P+1]*k,X=c[_]*M+c[_+1]*(k-1),C=c[W]*(M-1)+c[W+1]*(k-1),R=M*M*M*(M*(M*6-15)+10),O=k*k*k*(k*(k*6-15)+10);return B+R*(Q-B)+O*(X-B+R*(C-X-Q+B))};return(o,f,j)=>{let N=0,M=.5;for(let k=0;k<j;k++){N+=M*m(o,f);const E=1.6*o+1.2*f+7.1;f=-1.2*o+1.6*f+3.3,o=E,M*=.5}return N}}function Ce(g,n,a,c){const r=Math.max(1,Math.round(g)),m=Math.max(1,Math.round(n)),o=a.colors.length>=2?a.colors:["#111111","#eeeeee"],f=o.map((v,x)=>({t:x/(o.length-1),c:Ee(v)})),j=a.scale??.7,N=a.warp??3,M=a.gloss??.4,k=a.veins??0,E=a.style==="streak",S=Se(c*977+13),T=ue(c+1),P=T()*50,_=T()*50,W=(a.angle??0)+(T()-.5)*.5,B=Math.cos(W),Q=Math.sin(W),X=Math.min(r,m),C=Math.ceil(r/2)+3,R=Math.ceil(m/2)+3,O=new Float32Array(C*R),K=new Float32Array(C*R),I=new Float32Array(r*m),Z=new Float32Array(r*m),D=new Uint8ClampedArray(r*m*4);let q=0;const de=v=>{for(let x=0;x<C;x++){const u=((x-1)*2-r/2)/X,p=((v-1)*2-m/2)/X;let l=(u*B-p*Q)*j,i=(u*Q+p*B)*j;E&&(l*=.14,i*=2.2),l+=P,i+=_;const F=S(l,i,3),b=S(l+5.2,i+1.3,3),L=S(l+N*F+1.7,i+N*b+9.2,3),z=S(l+N*F+8.3,i+N*b+2.8,3);O[v*C+x]=S(l+N*L,i+N*z,4),K[v*C+x]=Math.sqrt(F*F+b*b)}},ae=()=>{const v=(u,p,l,i)=>(-u+9*p+9*l-i)/16,x=new Float32Array(r*R);for(let u=0;u<R;u++){const p=u*C;for(let l=0;l<r;l++){const i=(l>>1)+1;x[u*r+l]=l&1?v(O[p+i-1],O[p+i],O[p+i+1],O[p+i+2]):O[p+i]}}for(let u=0;u<m;u++){const p=(u>>1)+1;for(let l=0;l<r;l++){I[u*r+l]=u&1?v(x[(p-1)*r+l],x[p*r+l],x[(p+1)*r+l],x[(p+2)*r+l]):x[p*r+l];const i=(l>>1)+1,F=K[p*C+i],b=l&1?(F+K[p*C+i+1])/2:F,L=u&1?l&1?(K[(p+1)*C+i]+K[(p+1)*C+i+1])/2:K[(p+1)*C+i]:b;Z[u*r+l]=(b+L)/2}}},pe=()=>{const v=[],x=Math.max(1,Math.floor(I.length/4096));for(let z=0;z<I.length;z+=x)v.push(I[z]);v.sort((z,Y)=>z-Y);const u=v[Math.floor(v.length*.02)],l=1/(v[Math.floor(v.length*.98)]-u||1),i=-.55,F=-.65,b=.52,L=l*X*.012;for(let z=0;z<m;z++)for(let Y=0;Y<r;Y++){const y=z*r+Y;let G=(I[y]-u)*l;G=G<0?0:G>1?1:G;let V=1;for(;V<f.length-1&&f[V].t<G;)V++;const U=f[V-1],oe=f[V];let A=(G-U.t)/(oe.t-U.t||1);A=A<0?0:A>1?1:A,A=A*A*(3-2*A);const J=(I[Y<r-1?y+1:y]-I[Y>0?y-1:y])*L,$=(I[z<m-1?y+r:y]-I[z>0?y-r:y])*L,re=(-J*i-$*F+b)/Math.sqrt(J*J+$*$+1),se=Math.pow(re>0?re:0,24)*M*255,e=1+.035*Math.sin(G*150+Z[y]*24),s=k*Math.max(0,1-Math.abs(Z[y]-.42)*14)*.6,d=(.82+.28*re)*e*(1-s);D[y*4]=(U.c[0]+(oe.c[0]-U.c[0])*A)*d+se,D[y*4+1]=(U.c[1]+(oe.c[1]-U.c[1])*A)*d+se,D[y*4+2]=(U.c[2]+(oe.c[2]-U.c[2])*A)*d+se,D[y*4+3]=255}};return{width:r,height:m,pixels:D,step:v=>{if(q>=R)return!0;const x=Math.min(R,q+Math.max(1,v));for(;q<x;)de(q++);return q<R?!1:(ae(),pe(),!0)}}}function Re(g,n){return n<=1?0:g/(n-1)*2-1}const Fe=g=>typeof g=="string"?Ae[g]:g,be=new Map,te=[];let xe=!1;function ze(){if(xe)return;xe=!0;const g=()=>{const n=performance.now()+7;for(;te.length&&performance.now()<n;){const a=te[0];if(a.job.step(4)){te.shift();const c=document.createElement("canvas");c.width=a.job.width,c.height=a.job.height;const r=new ImageData(new Uint8ClampedArray(a.job.pixels),c.width,c.height);c.getContext("2d")?.putImageData(r,0,0),a.done(c)}}te.length?requestAnimationFrame(g):xe=!1};requestAnimationFrame(g)}function Oe(g,n,a,c,r){const m=JSON.stringify([g,n,a,c]);let o=be.get(m);return o||(o=new Promise(f=>{let j=te.length;for(;j>1&&te[j-1].priority>r;)j--;te.splice(j,0,{job:Ce(a,c,g,n),priority:r,done:f}),ze()}),be.set(m,o)),o}function ve({art:g,seed:n,w:a,h:c,density:r,priority:m,className:o}){const f=h.useRef(null),[j,N]=h.useState(!1),M=Fe(g),k=JSON.stringify(M),E=Math.round(a*r),S=Math.round(c*r);return h.useEffect(()=>{let T=!0;return N(!1),Oe(JSON.parse(k),n,E,S,m).then(P=>{const _=f.current;!T||!_||(_.width=P.width,_.height=P.height,_.getContext("2d")?.drawImage(P,0,0),N(!0))}),()=>{T=!1}},[k,n,E,S,m]),t.jsx("canvas",{ref:f,"aria-hidden":"true",className:o,"data-ready":j||void 0,style:{width:a,height:c,maxWidth:"none"}})}const le=340,ge=272,ye=54,Le=74,ce=ge-Le,ke=272,we=184,je="M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z",Me="M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 "+(ce-22)+"A22 22 0 0 1 318 "+ce+"L22 "+ce+"A22 22 0 0 1 0 "+(ce-22)+"Z",Te=[{name:"Cover — final",meta:"PNG · 4.8 MB",art:"ember"},{name:"Moodboard",meta:"24 images",art:"dusk"},{name:"Brief.pdf",meta:"PDF · 1.2 MB"}];function _e({label:g="Certifications",meta:n,tone:a="dark",art:c="aurora",seed:r=3,image:m,files:o=Te,action:f="none",onAdd:j,onFilesChange:N,menu:M=[],labelPlacement:k="bottom-left",open:E,defaultOpen:S=!1,onOpenChange:T,onFileSelect:P,maxVisible:_=6,width:W=340,appear:B=!0,appearDelay:Q=0,className:X,style:C}){const R=h.useId().replace(/:/g,""),O=h.useRef(null),K=h.useRef(null),I=h.useRef(null),Z=h.useRef(null),D=h.useRef(null),[q,de]=h.useState(o),ae=h.useRef(o.map((e,s)=>s)),pe=h.useRef(o.length),[he,v]=h.useState(null),[x,u]=h.useState(0);h.useEffect(()=>{de(o),ae.current=o.map((e,s)=>s),pe.current=o.length},[o]);const[p,l]=h.useState(S),i=E??p,F=h.useCallback(e=>{E===void 0&&l(e),T?.(e)},[E,T]),[b,L]=h.useState(!1),[z,Y]=h.useState(!B),y=W/le,G=Math.min(1.5,Math.max(1,typeof window>"u"?1:window.devicePixelRatio||1))*y;h.useEffect(()=>{if(!B)return;const e=O.current;if(!e||typeof IntersectionObserver>"u"){Y(!0);return}let s=0;const d=new IntersectionObserver(w=>{w.some(H=>H.isIntersecting)&&(d.disconnect(),s=window.setTimeout(()=>Y(!0),Q))},{threshold:.15});return d.observe(e),()=>{d.disconnect(),window.clearTimeout(s)}},[B,Q]),h.useEffect(()=>{const e=O.current;if(!e)return;let s=0,d=0,w=0;const H=()=>{s=0,e.style.setProperty("--gf-px",d.toFixed(3)),e.style.setProperty("--gf-py",w.toFixed(3))},ie=ne=>{if(ne.pointerType==="touch")return;const ee=e.getBoundingClientRect();d=(ne.clientX-ee.left)/ee.width*2-1,w=(ne.clientY-ee.top)/ee.height*2-1,s||(s=requestAnimationFrame(H))},fe=()=>{d=0,w=0,s||(s=requestAnimationFrame(H))};return e.addEventListener("pointermove",ie),e.addEventListener("pointerleave",fe),()=>{e.removeEventListener("pointermove",ie),e.removeEventListener("pointerleave",fe),cancelAnimationFrame(s)}},[]),h.useEffect(()=>{K.current?.toggleAttribute("inert",!i)},[i]),h.useEffect(()=>{if(!i&&!b)return;const e=d=>{d.key==="Escape"&&(b?(L(!1),Z.current?.focus()):(F(!1),I.current?.focus()))},s=d=>{const w=d.target;b&&!D.current?.contains(w)&&!Z.current?.contains(w)&&L(!1),i&&!b&&!O.current?.contains(w)&&F(!1)};return document.addEventListener("keydown",e),document.addEventListener("pointerdown",s),()=>{document.removeEventListener("keydown",e),document.removeEventListener("pointerdown",s)}},[i,b,F]),h.useEffect(()=>{b&&D.current?.querySelector("[role=menuitem]")?.focus()},[b]);const V=()=>{const s=j?.(q)||{name:"Untitled "+(q.length+1),meta:"Just now"},d=[...q,s],w=pe.current++;ae.current=[...ae.current,w],de(d),v(w),u(H=>H+1),N?.(d)},U=[{label:i?"Close folder":"Open folder",onSelect:()=>F(!i)},...M],oe=e=>{const s=Array.from(D.current?.querySelectorAll("[role=menuitem]")??[]),d=s.indexOf(document.activeElement),w=H=>{e.preventDefault(),s[(H+s.length)%s.length]?.focus()};e.key==="ArrowDown"?w(d+1):e.key==="ArrowUp"?w(d-1):e.key==="Home"?w(0):e.key==="End"?w(s.length-1):e.key==="Tab"&&L(!1)},A=Math.max(0,q.length-_),J=q.slice(A),$=q.length,re=n??$+($===1?" item":" items"),se=J.length<=2?36:J.length>4?Math.max(22,Math.round(108/J.length)):30;return t.jsxs("div",{ref:O,className:"gf-root"+(X?" "+X:""),"data-tone":a,"data-open":i||void 0,"data-entered":z||void 0,"data-place":k,"data-no-action":f==="none"||void 0,style:{width:W,height:(ge+ye)*y,"--gf-open-stack":se+"px",...C},children:[t.jsx("style",{children:Ie}),t.jsx("div",{className:"gf-stage",style:{transform:"translateY("+ye*y+"px) scale("+y+")"},children:t.jsxs("div",{className:"gf-tilt",children:[t.jsx("div",{className:"gf-shadow","aria-hidden":"true"}),t.jsxs("div",{className:"gf-back",style:{clipPath:"path('"+je+"')"},"aria-hidden":"true",children:[m?t.jsx("img",{className:"gf-art",src:m,alt:"",width:le+24,height:ge+24,draggable:!1}):c!=="none"?t.jsx(ve,{className:"gf-art",art:c,seed:r,w:le+24,h:ge+24,density:G,priority:0}):null,t.jsx("div",{className:"gf-back-sheen"})]}),t.jsx("svg",{className:"gf-rim gf-back-rim",viewBox:"0 0 "+le+" "+ge,"aria-hidden":"true",children:t.jsx("path",{d:je})}),t.jsxs("div",{className:"gf-front"+(x?" gf-front--bump":""),style:{clipPath:"path('"+Me+"')"},children:[t.jsx("div",{className:"gf-tint","aria-hidden":"true"}),t.jsx("div",{className:"gf-spec","aria-hidden":"true"}),t.jsxs("svg",{className:"gf-rim gf-front-rim",viewBox:"0 0 "+le+" "+ce,"aria-hidden":"true",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:"gf-rim-"+R,x1:"0",y1:"0",x2:"0",y2:"1",children:[t.jsx("stop",{offset:"0",stopColor:"#fff",stopOpacity:"0.95"}),t.jsx("stop",{offset:"0.35",stopColor:"#fff",stopOpacity:"0.35"}),t.jsx("stop",{offset:"1",stopColor:"#fff",stopOpacity:"0.12"})]})}),t.jsx("path",{d:Me,stroke:"url(#gf-rim-"+R+")"})]}),t.jsx("button",{ref:I,type:"button",className:"gf-hit","aria-expanded":i,"aria-label":(i?"Close ":"Open ")+g+", "+$+($===1?" item":" items"),onClick:()=>{L(!1),F(!i)}}),t.jsxs("div",{className:"gf-label",children:[t.jsx("span",{className:"gf-title",children:g}),t.jsx("span",{className:"gf-meta",children:re},re)]})]},x),t.jsx("div",{ref:K,className:"gf-files",role:"list","aria-label":g+" contents",children:J.map((e,s)=>{const d=ae.current[A+s]??s,w=Re(s,J.length),H=ue(me(e.name)+d),ie=!!(e.art||e.image),fe=e.external??(e.href?/^https?:\/\//i.test(e.href):!1),ne=t.jsxs(t.Fragment,{children:[ie?e.image?t.jsx("img",{className:"gf-sheet-art",src:e.image,alt:"",width:ke,height:we,draggable:!1}):t.jsx(ve,{className:"gf-sheet-art",art:e.art,seed:me(e.name)%997,w:ke,h:we,density:Math.min(G,1.25),priority:1}):t.jsxs("span",{className:"gf-lines","aria-hidden":"true",children:[t.jsx("i",{style:{width:"86%"}}),t.jsx("i",{style:{width:"92%"}}),t.jsx("i",{style:{width:"64%"}}),t.jsx("i",{style:{width:"88%"}}),t.jsx("i",{style:{width:"42%"}})]}),t.jsxs("span",{className:"gf-sheet-head",children:[t.jsx("span",{className:"gf-sheet-name",children:e.name}),t.jsxs("span",{className:"gf-sheet-right",children:[e.meta?t.jsx("span",{className:"gf-sheet-meta",children:e.meta}):null,e.href?t.jsx(Ne,{className:"gf-sheet-ext",size:11,"aria-hidden":"true"}):null]})]})]}),ee={className:"gf-sheet"+(ie?" gf-sheet--art":"")+(d===he?" gf-sheet--drop":""),style:{"--gf-slot":w,"--gf-depth":J.length-1-s,"--gf-jx":((H()-.5)*10).toFixed(2)+"px","--gf-jr":((H()-.5)*3.2).toFixed(2)+"deg",zIndex:s+1},onAnimationEnd:d===he?()=>v(null):void 0};return t.jsx("div",{role:"listitem",className:"gf-sheet-slot",children:e.href?t.jsx("a",{...ee,href:e.href,target:fe?"_blank":void 0,rel:fe?"noopener noreferrer":void 0,onClick:()=>P?.(e,A+s),children:ne}):t.jsx("button",{...ee,type:"button",onClick:()=>P?.(e,A+s),children:ne})},d)})}),f!=="none"?t.jsx("button",{ref:Z,type:"button",className:"gf-key gf-key--"+f,"aria-label":f==="add"?"Add a file to "+g:"More options for "+g,"aria-haspopup":f==="more"?"menu":void 0,"aria-expanded":f==="more"?b:void 0,"aria-controls":f==="more"?"gf-menu-"+R:void 0,onClick:()=>f==="add"?V():L(e=>!e),children:f==="add"?t.jsx("svg",{className:"gf-glyph gf-glyph--plus",viewBox:"0 0 24 24","aria-hidden":"true",children:t.jsx("path",{d:"M12 4.5v15M4.5 12h15"})},x):t.jsxs("svg",{className:"gf-glyph gf-glyph--more",viewBox:"0 0 30 12","aria-hidden":"true",children:[t.jsx("rect",{x:"1",y:"1.5",width:"8",height:"9",rx:"3.4"}),t.jsx("rect",{x:"11",y:"1.5",width:"8",height:"9",rx:"3.4"}),t.jsx("rect",{x:"21",y:"1.5",width:"8",height:"9",rx:"3.4"})]})}):null,f==="more"?t.jsx("div",{ref:D,id:"gf-menu-"+R,role:"menu","aria-label":g+" options",className:"gf-menu","data-open":b||void 0,onKeyDown:oe,children:U.map((e,s)=>t.jsx("button",{type:"button",role:"menuitem",tabIndex:b?-1:void 0,disabled:!b,className:"gf-menu-item"+(e.danger?" gf-menu-item--danger":""),onClick:()=>{L(!1),Z.current?.focus(),e.onSelect?.()},children:e.label},e.label+s))}):null]})})]})}const Ie=`
.gf-root {
  --gf-px: 0;
  --gf-py: 0;
  --gf-ease: cubic-bezier(.2, .8, .2, 1);
  --gf-spring: cubic-bezier(.34, 1.36, .5, 1);
  --gf-hinge: 0deg;
  --gf-lift: 42px;
  --gf-spread: 0px;
  --gf-fan: 0deg;
  --gf-stack: 15px;
  --gf-open-stack: 30px;
  --gf-ink: #141416;
  --gf-ink-soft: rgba(20, 20, 22, .55);
  position: relative;
  display: inline-block;
  flex: none;
  vertical-align: top;
  z-index: 1;
  font-family: ui-sans-serif, system-ui, -apple-system, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  isolation: isolate;
}
.gf-root[data-tone="dark"] { --gf-ink: #f5f5f7; --gf-ink-soft: rgba(245, 245, 247, .64); }
.gf-root:hover, .gf-root:focus-within { --gf-hinge: -11deg; --gf-lift: -34px; --gf-spread: 8px; --gf-fan: 1.4deg; --gf-stack: 10px; z-index: 20; }
.gf-root[data-open] { --gf-hinge: -24deg; --gf-lift: -96px; --gf-spread: 40px; --gf-fan: 5deg; --gf-stack: var(--gf-open-stack); z-index: 30; }

.gf-stage {
  position: absolute;
  left: 0;
  top: 0;
  width: 340px;
  height: 272px;
  transform-origin: 0 0;
}
.gf-tilt {
  position: absolute;
  inset: 0;
  transform: perspective(1400px) rotateX(calc(var(--gf-py) * -3deg)) rotateY(calc(var(--gf-px) * 4deg));
  transition: transform .9s var(--gf-ease);
}

.gf-shadow {
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: -6px;
  height: 60px;
  border-radius: 40px;
  background: rgba(16, 18, 24, .34);
  filter: blur(22px);
  transform: translateX(calc(var(--gf-px) * -8px));
  transition: transform .9s var(--gf-ease), opacity .9s var(--gf-ease);
}
.gf-root[data-tone="dark"] .gf-shadow { background: rgba(0, 0, 0, .62); }

.gf-back {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: linear-gradient(180deg, #f3f3f4 0%, #e3e3e6 100%);
}
.gf-root[data-tone="dark"] .gf-back { background: linear-gradient(180deg, #2a2a2e 0%, #121214 100%); }
.gf-art {
  position: absolute;
  left: -12px;
  top: -12px;
  max-width: none;
  object-fit: cover;
  transform: translate(calc(var(--gf-px) * -7px), calc(var(--gf-py) * -6px)) scale(1.02);
  transition: transform 1.1s var(--gf-ease), opacity 1.2s var(--gf-ease), filter 1.2s var(--gf-ease);
}
canvas.gf-art { opacity: 0; filter: blur(14px) saturate(.6); }
canvas.gf-art[data-ready] { opacity: 1; filter: none; }
.gf-back-sheen {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .22) 0%, rgba(255, 255, 255, 0) 22%),
    radial-gradient(120% 80% at 80% 0%, rgba(255, 255, 255, .16), rgba(255, 255, 255, 0) 60%);
  pointer-events: none;
}

.gf-rim {
  position: absolute;
  left: 0;
  top: 0;
  max-width: none;
  overflow: visible;
  pointer-events: none;
  fill: none;
}
.gf-back-rim { width: 340px; height: 272px; }
.gf-back-rim path { stroke: rgba(255, 255, 255, .45); stroke-width: 1; }
.gf-root[data-tone="dark"] .gf-back-rim path { stroke: rgba(255, 255, 255, .16); }

/* ---- files ---------------------------------------------------------------- */
.gf-files {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  clip-path: inset(-400px -400px 10px -400px);
}
.gf-sheet-slot { display: contents; }
.gf-sheet {
  all: unset;
  box-sizing: border-box;
  position: absolute;
  left: 34px;
  top: 96px;
  width: 272px;
  height: 184px;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  pointer-events: auto;
  text-decoration: none;
  background: linear-gradient(180deg, #ffffff 0%, #f2f2f0 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .9),
    0 0 0 .5px rgba(0, 0, 0, .1),
    0 10px 26px -8px rgba(10, 12, 20, .28);
  transform-origin: 50% 100%;
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1))
    rotate(calc(var(--gf-jr) + var(--gf-slot) * var(--gf-fan)));
  transition:
    transform .75s var(--gf-spring) calc(var(--gf-depth) * 40ms),
    box-shadow .4s var(--gf-ease),
    translate .9s var(--gf-ease),
    opacity .9s var(--gf-ease);
}
.gf-root[data-tone="dark"] .gf-sheet { background: linear-gradient(180deg, #2c2c30 0%, #1c1c1f 100%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .14), 0 0 0 .5px rgba(255, 255, 255, .08), 0 12px 28px -8px rgba(0, 0, 0, .7); }
.gf-sheet--art { background: #1a1a1d; }
.gf-root[data-open] .gf-sheet:hover,
.gf-root[data-open] .gf-sheet:focus-visible {
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1 - 18px))
    rotate(calc(var(--gf-slot) * var(--gf-fan) * .6));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9), 0 0 0 .5px rgba(0, 0, 0, .1), 0 22px 40px -12px rgba(10, 12, 20, .42);
  transition-delay: 0s;
}
.gf-sheet:focus-visible { outline: 2px solid #e8702a; outline-offset: 2px; }
.gf-sheet-art {
  position: absolute;
  left: 0;
  top: 0;
  width: 272px;
  height: 184px;
  max-width: none;
  object-fit: cover;
  transition: opacity .9s var(--gf-ease), filter .9s var(--gf-ease);
}
canvas.gf-sheet-art { opacity: 0; filter: blur(10px); }
canvas.gf-sheet-art[data-ready] { opacity: 1; filter: none; }
.gf-sheet--art::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(180deg, rgba(0, 0, 0, .54) 0%, rgba(0, 0, 0, .12) 28%, rgba(0, 0, 0, 0) 44%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .2);
  pointer-events: none;
}
.gf-sheet-head {
  position: absolute;
  left: 14px;
  right: 14px;
  top: 10px;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  white-space: nowrap;
}
.gf-sheet-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 11.75px;
  font-weight: 560;
  letter-spacing: -.005em;
  color: #18181b;
}
.gf-sheet-right {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.gf-sheet-meta {
  flex: none;
  font-family: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9.5px;
  letter-spacing: .02em;
  color: rgba(24, 24, 27, .5);
}
.gf-sheet-ext {
  flex: none;
  opacity: .55;
  color: #18181b;
  transition: opacity .2s var(--gf-ease), transform .2s var(--gf-ease);
}
.gf-sheet:hover .gf-sheet-ext {
  opacity: 1;
  transform: translate(1px, -1px);
}
.gf-root[data-tone="dark"] .gf-sheet-name, .gf-sheet--art .gf-sheet-name { color: #fafafa; }
.gf-root[data-tone="dark"] .gf-sheet-meta, .gf-sheet--art .gf-sheet-meta { color: rgba(250, 250, 250, .72); }
.gf-root[data-tone="dark"] .gf-sheet-ext, .gf-sheet--art .gf-sheet-ext { color: #fafafa; }
.gf-lines {
  position: absolute;
  left: 14px;
  right: 14px;
  top: 40px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.gf-lines i {
  display: block;
  height: 5px;
  border-radius: 3px;
  background: rgba(24, 24, 27, .08);
}
.gf-lines i:first-child { height: 9px; margin-bottom: 4px; background: rgba(24, 24, 27, .14); }
.gf-root[data-tone="dark"] .gf-lines i { background: rgba(255, 255, 255, .08); }
.gf-root[data-tone="dark"] .gf-lines i:first-child { background: rgba(255, 255, 255, .16); }

.gf-sheet--drop { animation: gf-drop .85s var(--gf-ease) both; }
@keyframes gf-drop {
  0% { translate: 0 -190px; rotate: -9deg; opacity: 0; }
  35% { opacity: 1; }
  72% { translate: 0 10px; rotate: 1deg; }
  100% { translate: 0 0; rotate: 0deg; opacity: 1; }
}

/* ---- front glass ----------------------------------------------------------- */
.gf-front {
  position: absolute;
  left: 0;
  top: 74px;
  width: 340px;
  height: 198px;
  z-index: 10;
  -webkit-backdrop-filter: blur(22px) saturate(1.5);
  backdrop-filter: blur(22px) saturate(1.5);
  transform-origin: 50% 100%;
  transform: perspective(760px) rotateX(var(--gf-hinge));
  transition: transform .8s var(--gf-spring), translate 1s var(--gf-ease), opacity 1s var(--gf-ease);
}
.gf-front--bump { animation: gf-bump .7s var(--gf-ease) .38s both; }
@keyframes gf-bump {
  0% { scale: 1; }
  35% { scale: 1.018 .975; }
  70% { scale: .996 1.006; }
  100% { scale: 1; }
}
.gf-tint {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .16) 0%, rgba(255, 255, 255, .5) 42%, rgba(252, 252, 252, .93) 100%);
}
.gf-root[data-tone="dark"] .gf-tint {
  background: linear-gradient(180deg, rgba(18, 18, 20, .18) 0%, rgba(14, 14, 16, .62) 46%, rgba(8, 8, 10, .94) 100%);
}
.gf-spec {
  position: absolute;
  inset: 0;
  background: radial-gradient(260px 200px at calc(50% + var(--gf-px) * 46%) calc(30% + var(--gf-py) * 40%), rgba(255, 255, 255, .5), rgba(255, 255, 255, 0) 70%);
  mix-blend-mode: soft-light;
  opacity: .9;
  transition: background-position .6s var(--gf-ease);
  pointer-events: none;
}
.gf-root[data-tone="dark"] .gf-spec { mix-blend-mode: screen; opacity: .16; }
.gf-front-rim { width: 340px; height: 198px; }
.gf-front-rim path { stroke-width: 2.4; transition: stroke-width .3s var(--gf-ease); }
.gf-root[data-tone="dark"] .gf-front-rim { opacity: .55; }

.gf-hit {
  all: unset;
  position: absolute;
  inset: 0;
  z-index: 1;
  cursor: pointer;
}
.gf-hit:focus-visible ~ .gf-label .gf-title { text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px; }
.gf-front:has(.gf-hit:focus-visible) .gf-front-rim path { stroke-width: 5; }

.gf-label {
  position: absolute;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 200px;
  pointer-events: none;
  color: var(--gf-ink);
}
.gf-root[data-no-action] .gf-label { max-width: 284px; }
.gf-root[data-place="bottom-left"] .gf-label { left: 28px; bottom: 32px; }
.gf-root[data-place="top-left"] .gf-label { left: 28px; top: 34px; }
.gf-root[data-place="top-right"] .gf-label { right: 32px; top: 52px; align-items: flex-start; }
.gf-title {
  font-size: 18px;
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -.012em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gf-meta {
  font-family: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: .03em;
  color: var(--gf-ink-soft);
  white-space: nowrap;
  animation: gf-roll .5s var(--gf-ease) both;
}
@keyframes gf-roll {
  from { opacity: 0; translate: 0 7px; filter: blur(3px); }
  to { opacity: 1; translate: 0 0; filter: blur(0); }
}

/* ---- the key: + or ··· ------------------------------------------------------ */
.gf-key {
  all: unset;
  box-sizing: border-box;
  position: absolute;
  right: 22px;
  bottom: 22px;
  z-index: 12;
  width: 58px;
  height: 58px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform .35s var(--gf-spring), box-shadow .35s var(--gf-ease), background .35s var(--gf-ease);
}
.gf-key:hover { transform: translateY(-2px); }
.gf-key:active { transform: translateY(0) scale(.93); transition-duration: .12s; }
.gf-key:focus-visible { outline: 2px solid #4c8dff; outline-offset: 3px; }
.gf-key--add {
  color: #fff;
  background: radial-gradient(120% 90% at 50% 0%, #3a3a3f 0%, #121214 55%, #050506 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .22),
    inset 0 -3px 8px rgba(0, 0, 0, .7),
    0 0 0 1px rgba(0, 0, 0, .75),
    0 14px 22px -8px rgba(0, 0, 0, .55),
    0 3px 6px -2px rgba(0, 0, 0, .35);
}
.gf-root[data-tone="dark"] .gf-key--add {
  color: #111113;
  background: radial-gradient(120% 90% at 50% 0%, #ffffff 0%, #ececee 55%, #d2d2d6 100%);
  box-shadow: inset 0 1px 0 #fff, inset 0 -3px 8px rgba(0, 0, 0, .14), 0 0 0 1px rgba(0, 0, 0, .4), 0 14px 22px -8px rgba(0, 0, 0, .7);
}
.gf-key--more {
  color: #111113;
  background: linear-gradient(180deg, rgba(255, 255, 255, .92) 0%, rgba(226, 226, 230, .82) 100%);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  box-shadow:
    inset 0 1px 0 #fff,
    inset 0 -2px 4px rgba(0, 0, 0, .06),
    0 0 0 1px rgba(0, 0, 0, .16),
    0 10px 18px -8px rgba(0, 0, 0, .3);
}
.gf-root[data-tone="dark"] .gf-key--more {
  color: #f5f5f7;
  background: linear-gradient(180deg, rgba(255, 255, 255, .16) 0%, rgba(255, 255, 255, .06) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 0 0 1px rgba(255, 255, 255, .1), 0 10px 18px -8px rgba(0, 0, 0, .6);
}
.gf-key--more[aria-expanded="true"] { transform: scale(.96); }
.gf-glyph { display: block; max-width: none; fill: none; stroke: currentColor; stroke-linecap: round; }
.gf-glyph--plus { width: 26px; height: 26px; stroke-width: 1.6; animation: gf-turn .6s var(--gf-spring); }
.gf-glyph--more { width: 30px; height: 12px; stroke-width: 1.7; }
@keyframes gf-turn { from { rotate: -90deg; } to { rotate: 0deg; } }

/* ---- menu ------------------------------------------------------------------- */
.gf-menu {
  position: absolute;
  right: 22px;
  bottom: 90px;
  z-index: 20;
  min-width: 176px;
  padding: 6px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  background: rgba(252, 252, 253, .72);
  -webkit-backdrop-filter: blur(24px) saturate(1.6);
  backdrop-filter: blur(24px) saturate(1.6);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9), 0 0 0 .5px rgba(0, 0, 0, .14), 0 24px 48px -16px rgba(10, 12, 20, .4);
  transform-origin: 100% 100%;
  opacity: 0;
  visibility: hidden;
  transform: translateY(6px) scale(.94);
  transition: opacity .2s var(--gf-ease), transform .32s var(--gf-spring), visibility 0s .32s;
}
.gf-menu[data-open] { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.gf-root[data-tone="dark"] .gf-menu { background: rgba(30, 30, 34, .72); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .1), 0 0 0 .5px rgba(255, 255, 255, .1), 0 24px 48px -16px rgba(0, 0, 0, .8); }
.gf-menu-item {
  all: unset;
  box-sizing: border-box;
  padding: 9px 12px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 450;
  color: #18181b;
  cursor: pointer;
}
.gf-root[data-tone="dark"] .gf-menu-item { color: #f4f4f5; }
.gf-menu-item:hover, .gf-menu-item:focus-visible { background: rgba(24, 24, 27, .07); }
.gf-root[data-tone="dark"] .gf-menu-item:hover, .gf-root[data-tone="dark"] .gf-menu-item:focus-visible { background: rgba(255, 255, 255, .09); }
.gf-menu-item--danger { color: #d92d20; }
.gf-root[data-tone="dark"] .gf-menu-item--danger { color: #ff6b5e; }

/* ---- entrance: the folder assembles itself ---------------------------------- */
.gf-root:not([data-entered]) .gf-back,
.gf-root:not([data-entered]) .gf-back-rim { translate: 0 22px; opacity: 0; }
.gf-root:not([data-entered]) .gf-sheet { translate: 0 -120px; opacity: 0; }
.gf-root:not([data-entered]) .gf-front { translate: 0 46px; opacity: 0; }
.gf-root:not([data-entered]) .gf-key { opacity: 0; scale: .6; }
.gf-root:not([data-entered]) .gf-shadow { opacity: 0; }
.gf-back, .gf-back-rim { transition: translate 1s var(--gf-ease), opacity .9s var(--gf-ease); }
.gf-root[data-entered] .gf-sheet { transition-delay: calc(var(--gf-depth) * 40ms), 0s, calc(.18s + var(--gf-depth) * 90ms), calc(.18s + var(--gf-depth) * 90ms); }
.gf-root[data-entered] .gf-front { transition-delay: 0s, .42s, .42s; }
.gf-key { transition: transform .35s var(--gf-spring), box-shadow .35s var(--gf-ease), opacity .6s var(--gf-ease) .7s, scale .7s var(--gf-spring) .7s; }

@media (max-width: 768px), (pointer: coarse) {
  .gf-front { -webkit-backdrop-filter: blur(8px) saturate(1.25); backdrop-filter: blur(8px) saturate(1.25); }
  .gf-menu, .gf-key--more { -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
}

@media (prefers-reduced-motion: reduce) {
  .gf-root *, .gf-root *::before, .gf-root *::after {
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    animation: none !important;
  }
  .gf-tilt { transform: none; }
}
`;export{Ae as ART_PRESETS,Ce as createArtJob,_e as default,Re as fanSlot,me as hashString,Ee as hexToRgb,ue as rng};
