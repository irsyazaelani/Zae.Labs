const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/works-wheel-BTVNUdqB.js","assets/vendor-motion-BxVAoBuB.js","assets/utils-DdwWbjLO.js","assets/glyph-portal-CT3Tlw1k.js","assets/timeline-BUBm0HS_.js","assets/vendor-three-BBpPJFR6.js","assets/vendor-react-CgmdtFrQ.js","assets/vendor-icons-Dx0K653E.js","assets/glass-folder-cards-CAuKgyk2.js","assets/chat-view-Cify5--_.js","assets/builds-prompts-showcase-D9vdrBDC.js"])))=>i.map(i=>d[i]);
import{g as Ul,r as I,j as f,u as Xl,b as $l,c as dn,m as cr,d as Zl,e as Kl,R as Ql}from"./vendor-motion-BxVAoBuB.js";import{r as Jl}from"./vendor-react-CgmdtFrQ.js";import{G as It,a as ec,W as tc,S as nc,C as Bn,b as rc,c as Po,E as ic}from"./vendor-icons-Dx0K653E.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var Ri={},Ao;function ac(){if(Ao)return Ri;Ao=1;var o=Jl();return Ri.createRoot=o.createRoot,Ri.hydrateRoot=o.hydrateRoot,Ri}var oc=ac();const sc=Ul(oc),lc="modulepreload",cc=function(o){return"/"+o},Io={},Gr=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let l=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),s=a?.nonce||a?.getAttribute("nonce");r=l(t.map(c=>{if(c=cc(c),c in Io)return;Io[c]=!0;const u=c.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":lc,u||(m.as="script"),m.crossOrigin="",m.href=c,s&&m.setAttribute("nonce",s),document.head.appendChild(m),u)return new Promise((d,g)=>{m.addEventListener("load",d),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(a){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=a,window.dispatchEvent(s),!s.defaultPrevented)throw a}return r.then(a=>{for(const s of a||[])s.status==="rejected"&&i(s.reason);return e().catch(i)})};function Mn(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function vs(o,e){o.prototype=Object.create(e.prototype),o.prototype.constructor=o,o.__proto__=e}var nn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},mi={duration:.5,overwrite:!1,delay:0},to,gt,Ne,hn=1e8,Ae=1/hn,Ma=Math.PI*2,uc=Ma/4,dc=0,_s=Math.sqrt,fc=Math.cos,pc=Math.sin,ht=function(e){return typeof e=="string"},Xe=function(e){return typeof e=="function"},Dn=function(e){return typeof e=="number"},no=function(e){return typeof e>"u"},Cn=function(e){return typeof e=="object"},Lt=function(e){return e!==!1},ro=function(){return typeof window<"u"},Mi=function(e){return Xe(e)||ht(e)},ys=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},wt=Array.isArray,hc=/random\([^)]+\)/g,mc=/,\s*/g,Oo=/(?:-?\.?\d|\.)+/gi,ws=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Rr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,pa=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ts=/[+-]=-?[.\d]+/,gc=/[^,'"\[\]\s]+/gi,xc=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,We,_n,Pa,io,rn={},Qi={},ks,Ss=function(e){return(Qi=Fr(e,rn))&&Wt},ao=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},gi=function(e,t){return!t&&console.warn(e)},Es=function(e,t){return e&&(rn[e]=t)&&Qi&&(Qi[e]=t)||rn},xi=function(){return 0},bc={suppressEvents:!0,isStart:!0,kill:!1},Hi={suppressEvents:!0,kill:!1},vc={suppressEvents:!0},oo={},Vn=[],Aa={},Cs,Zt={},ha={},Do=30,Gi=[],so="",lo=function(e){var t=e[0],n,r;if(Cn(t)||Xe(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Gi.length;r--&&!Gi[r].targetTest(t););n=Gi[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new $s(e[r],n)))||e.splice(r,1);return e},ur=function(e){return e._gsap||lo(mn(e))[0]._gsap},Rs=function(e,t,n){return(n=e[t])&&Xe(n)?e[t]():no(n)&&e.getAttribute&&e.getAttribute(t)||n},Ft=function(e,t){return(e=e.split(",")).forEach(t)||e},Qe=function(e){return Math.round(e*1e5)/1e5||0},Be=function(e){return Math.round(e*1e7)/1e7||0},Ar=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},_c=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Ji=function(){var e=Vn.length,t=Vn.slice(0),n,r;for(Aa={},Vn.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},co=function(e){return!!(e._initted||e._startAt||e.add)},Ms=function(e,t,n,r){Vn.length&&!gt&&Ji(),e.render(t,n,!!(gt&&t<0&&co(e))),Vn.length&&!gt&&Ji()},Ps=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(gc).length<2?t:ht(e)?e.trim():e},As=function(e){return e},an=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},yc=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},Fr=function(e,t){for(var n in t)e[n]=t[n];return e},zo=function o(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Cn(t[n])?o(e[n]||(e[n]={}),t[n]):t[n]);return e},ea=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},ri=function(e){var t=e.parent||We,n=e.keyframes?yc(wt(e.keyframes)):an;if(Lt(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},wc=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Is=function(e,t,n,r,i){var a=e[r],s;if(i)for(s=t[i];a&&a[i]>s;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},ca=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},$n=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},dr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Tc=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Ia=function(e,t,n,r){return e._startAt&&(gt?e._startAt.revert(Hi):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},kc=function o(e){return!e||e._ts&&o(e.parent)},No=function(e){return e._repeat?jr(e._tTime,e=e.duration()+e._rDelay)*e:0},jr=function(e,t){var n=Math.floor(e=Be(e/t));return e&&n===e?n-1:n},ta=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ua=function(e){return e._end=Be(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ae)||0))},da=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Be(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ua(e),n._dirty||dr(n,e)),e},Os=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ta(e.rawTime(),t),(!t._dur||Ei(0,t.totalDuration(),n)-t._tTime>Ae)&&t.render(n,!0)),dr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Ae}},wn=function(e,t,n,r){return t.parent&&$n(t),t._start=Be((Dn(n)?n:n||e!==We?un(e,n,t):e._time)+t._delay),t._end=Be(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Is(e,t,"_first","_last",e._sort?"_start":0),Oa(t)||(e._recent=t),r||Os(e,t),e._ts<0&&da(e,e._tTime),e},Ds=function(e,t){return(rn.ScrollTrigger||ao("scrollTrigger",t))&&rn.ScrollTrigger.create(t,e)},zs=function(e,t,n,r,i){if(fo(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!gt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Cs!==Qt.frame)return Vn.push(e),e._lazy=[i,r],1},Sc=function o(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||o(t))},Oa=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Ec=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&Sc(e)&&!(!e._initted&&Oa(e))||(e._ts<0||e._dp._ts<0)&&!Oa(e))?0:1,s=e._rDelay,l=0,c,u,h;if(s&&e._repeat&&(l=Ei(0,e._tDur,t),u=jr(l,s),e._yoyo&&u&1&&(a=1-a),u!==jr(e._tTime,s)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||gt||r||e._zTime===Ae||!t&&e._zTime){if(!e._initted&&zs(e,t,r,n,l))return;for(h=e._zTime,e._zTime=t||(n?Ae:0),n||(n=t&&!h),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Ia(e,t,n,!0),e._onUpdate&&!n&&en(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&en(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&$n(e,1),!n&&!gt&&(en(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Cc=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Br=function(e,t,n,r){var i=e._repeat,a=Be(t)||0,s=e._tTime/e._tDur;return s&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:Be(a*(i+1)+e._rDelay*i):a,s>0&&!r&&da(e,e._tTime=e._tDur*s),e.parent&&ua(e),n||dr(e.parent,e),e},Lo=function(e){return e instanceof Nt?dr(e):Br(e,e._dur)},Rc={_start:0,endTime:xi,totalDuration:xi},un=function o(e,t,n){var r=e.labels,i=e._recent||Rc,a=e.duration()>=hn?i.endTime(!1):e._dur,s,l,c;return ht(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",s=t.indexOf("="),l==="<"||l===">"?(s>=0&&(t=t.replace(/=/,"")),(l==="<"?i._start:i.endTime(i._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(s<0?i:n).totalDuration()/100:1)):s<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(s-1)+t.substr(s+1)),c&&n&&(l=l/100*(wt(n)?n[0]:n).totalDuration()),s>1?o(e,t.substr(0,s-1),n)+l:a+l)):t==null?a:+t},ii=function(e,t,n){var r=Dn(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],s,l;if(r&&(a.duration=t[1]),a.parent=n,e){for(s=a,l=n;l&&!("immediateRender"in s);)s=l.vars.defaults||{},l=Lt(l.vars.inherit)&&l.parent;a.immediateRender=Lt(s.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new at(t[0],a,t[i+1])},Jn=function(e,t){return e||e===0?t(e):t},Ei=function(e,t,n){return n<e?e:n>t?t:n},_t=function(e,t){return!ht(e)||!(t=xc.exec(e))?"":t[1]},Mc=function(e,t,n){return Jn(n,function(r){return Ei(e,t,r)})},Da=[].slice,Ns=function(e,t){return e&&Cn(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Cn(e[0]))&&!e.nodeType&&e!==_n},Pc=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var i;return ht(r)&&!t||Ns(r,1)?(i=n).push.apply(i,mn(r)):n.push(r)})||n},mn=function(e,t,n){return Ne&&!t&&Ne.selector?Ne.selector(e):ht(e)&&!n&&(Pa||!Wr())?Da.call((t||io).querySelectorAll(e),0):wt(e)?Pc(e,n):Ns(e)?Da.call(e,0):e?[e]:[]},za=function(e){return e=mn(e)[0]||gi("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return mn(t,n.querySelectorAll?n:n===e?gi("Invalid scope")||io.createElement("div"):e)}},Ls=function(e){return e.sort(function(){return .5-Math.random()})},Fs=function(e){if(Xe(e))return e;var t=Cn(e)?e:{each:e},n=fr(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},s=r>0&&r<1,l=isNaN(r)||s,c=t.axis,u=r,h=r;return ht(r)?u=h={center:.5,edges:.5,end:1}[r]||0:!s&&l&&(u=r[0],h=r[1]),function(m,d,g){var p=(g||t).length,x=a[p],E,T,b,w,R,O,C,A,M;if(!x){if(M=t.grid==="auto"?0:(t.grid||[1,hn])[1],!M){for(C=-hn;C<(C=g[M++].getBoundingClientRect().left)&&M<p;);M<p&&M--}for(x=a[p]=[],E=l?Math.min(M,p)*u-.5:r%M,T=M===hn?0:l?p*h/M-.5:r/M|0,C=0,A=hn,O=0;O<p;O++)b=O%M-E,w=T-(O/M|0),x[O]=R=c?Math.abs(c==="y"?w:b):_s(b*b+w*w),R>C&&(C=R),R<A&&(A=R);r==="random"&&Ls(x),x.max=C-A,x.min=A,x.v=p=(parseFloat(t.amount)||parseFloat(t.each)*(M>p?p-1:c?c==="y"?p/M:M:Math.max(M,p/M))||0)*(r==="edges"?-1:1),x.b=p<0?i-p:i,x.u=_t(t.amount||t.each)||0,n=n&&p<0?Hc(n):n}return p=(x[m]-x.min)/x.max||0,Be(x.b+(n?n(p):p)*x.v)+x.u}},Na=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=Be(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Dn(n)?0:_t(n))}},js=function(e,t){var n=wt(e),r,i;return!n&&Cn(e)&&(r=n=e.radius||hn,e.values?(e=mn(e.values),(i=!Dn(e[0]))&&(r*=r)):e=Na(e.increment)),Jn(t,n?Xe(e)?function(a){return i=e(a),Math.abs(i-a)<=r?i:a}:function(a){for(var s=parseFloat(i?a.x:a),l=parseFloat(i?a.y:0),c=hn,u=0,h=e.length,m,d;h--;)i?(m=e[h].x-s,d=e[h].y-l,m=m*m+d*d):m=Math.abs(e[h]-s),m<c&&(c=m,u=h);return u=!r||c<=r?e[u]:a,i||u===a||Dn(a)?u:u+_t(a)}:Na(e))},Bs=function(e,t,n,r){return Jn(wt(e)?!t:n===!0?!!(n=0):!r,function(){return wt(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Ac=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(i,a){return a(i)},r)}},Ic=function(e,t){return function(n){return e(parseFloat(n))+(t||_t(n))}},Oc=function(e,t,n){return qs(e,t,0,1,n)},Ws=function(e,t,n){return Jn(n,function(r){return e[~~t(r)]})},Dc=function o(e,t,n){var r=t-e;return wt(e)?Ws(e,o(0,e.length),t):Jn(n,function(i){return(r+(i-e)%r)%r+e})},zc=function o(e,t,n){var r=t-e,i=r*2;return wt(e)?Ws(e,o(0,e.length-1),t):Jn(n,function(a){return a=(i+(a-e)%i)%i||0,e+(a>r?i-a:a)})},bi=function(e){return e.replace(hc,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(mc);return Bs(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},qs=function(e,t,n,r,i){var a=t-e,s=r-n;return Jn(i,function(l){return n+((l-e)/a*s||0)})},Nc=function o(e,t,n,r){var i=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!i){var a=ht(e),s={},l,c,u,h,m;if(n===!0&&(r=1)&&(n=null),a)e={p:e},t={p:t};else if(wt(e)&&!wt(t)){for(u=[],h=e.length,m=h-2,c=1;c<h;c++)u.push(o(e[c-1],e[c]));h--,i=function(g){g*=h;var p=Math.min(m,~~g);return u[p](g-p)},n=t}else r||(e=Fr(wt(e)?[]:{},e));if(!u){for(l in t)uo.call(s,e,l,"get",t[l]);i=function(g){return mo(g,s)||(a?e.p:e)}}}return Jn(n,i)},Fo=function(e,t,n){var r=e.labels,i=hn,a,s,l;for(a in r)s=r[a]-t,s<0==!!n&&s&&i>(s=Math.abs(s))&&(l=a,i=s);return l},en=function(e,t,n){var r=e.vars,i=r[t],a=Ne,s=e._ctx,l,c,u;if(i)return l=r[t+"Params"],c=r.callbackScope||e,n&&Vn.length&&Ji(),s&&(Ne=s),u=l?i.apply(c,l):i.call(c),Ne=a,u},Zr=function(e){return $n(e),e.scrollTrigger&&e.scrollTrigger.kill(!!gt),e.progress()<1&&en(e,"onInterrupt"),e},Mr,Hs=[],Gs=function(e){if(e)if(e=!e.name&&e.default||e,ro()||e.headless){var t=e.name,n=Xe(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:xi,render:mo,add:uo,kill:Jc,modifier:Qc,rawVars:0},a={targetTest:0,get:0,getSetter:ho,aliases:{},register:0};if(Wr(),e!==r){if(Zt[t])return;an(r,an(ea(e,i),a)),Fr(r.prototype,Fr(i,ea(e,a))),Zt[r.prop=t]=r,e.targetTest&&(Gi.push(r),oo[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Es(t,r),e.register&&e.register(Wt,r,jt)}else Hs.push(e)},Pe=255,Kr={aqua:[0,Pe,Pe],lime:[0,Pe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Pe],navy:[0,0,128],white:[Pe,Pe,Pe],olive:[128,128,0],yellow:[Pe,Pe,0],orange:[Pe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Pe,0,0],pink:[Pe,192,203],cyan:[0,Pe,Pe],transparent:[Pe,Pe,Pe,0]},ma=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Pe+.5|0},Ys=function(e,t,n){var r=e?Dn(e)?[e>>16,e>>8&Pe,e&Pe]:0:Kr.black,i,a,s,l,c,u,h,m,d,g;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Kr[e])r=Kr[e];else if(e.charAt(0)==="#"){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),s=e.charAt(3),e="#"+i+i+a+a+s+s+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Pe,r&Pe,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Pe,e&Pe]}else if(e.substr(0,3)==="hsl"){if(r=g=e.match(Oo),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,a=u<=.5?u*(c+1):u+c-u*c,i=u*2-a,r.length>3&&(r[3]*=1),r[0]=ma(l+1/3,i,a),r[1]=ma(l,i,a),r[2]=ma(l-1/3,i,a);else if(~e.indexOf("="))return r=e.match(ws),n&&r.length<4&&(r[3]=1),r}else r=e.match(Oo)||Kr.transparent;r=r.map(Number)}return t&&!g&&(i=r[0]/Pe,a=r[1]/Pe,s=r[2]/Pe,h=Math.max(i,a,s),m=Math.min(i,a,s),u=(h+m)/2,h===m?l=c=0:(d=h-m,c=u>.5?d/(2-h-m):d/(h+m),l=h===i?(a-s)/d+(a<s?6:0):h===a?(s-i)/d+2:(i-a)/d+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},Vs=function(e){var t=[],n=[],r=-1;return e.split(Un).forEach(function(i){var a=i.match(Rr)||[];t.push.apply(t,a),n.push(r+=a.length+1)}),t.c=n,t},jo=function(e,t,n){var r="",i=(e+r).match(Un),a=t?"hsla(":"rgba(",s=0,l,c,u,h;if(!i)return e;if(i=i.map(function(m){return(m=Ys(m,t,1))&&a+(t?m[0]+","+m[1]+"%,"+m[2]+"%,"+m[3]:m.join(","))+")"}),n&&(u=Vs(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Un,"1").split(Rr),h=c.length-1;s<h;s++)r+=c[s]+(~l.indexOf(s)?i.shift()||a+"0,0,0,0)":(u.length?u:i.length?i:n).shift());if(!c)for(c=e.split(Un),h=c.length-1;s<h;s++)r+=c[s]+i[s];return r+c[h]},Un=(function(){var o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Kr)o+="|"+e+"\\b";return new RegExp(o+")","gi")})(),Lc=/hsl[a]?\(/,Us=function(e){var t=e.join(" "),n;if(Un.lastIndex=0,Un.test(t))return n=Lc.test(t),e[1]=jo(e[1],n),e[0]=jo(e[0],n,Vs(e[1])),!0},vi,Qt=(function(){var o=Date.now,e=500,t=33,n=o(),r=n,i=1e3/240,a=i,s=[],l,c,u,h,m,d,g=function p(x){var E=o()-r,T=x===!0,b,w,R,O;if((E>e||E<0)&&(n+=E-t),r+=E,R=r-n,b=R-a,(b>0||T)&&(O=++h.frame,m=R-h.time*1e3,h.time=R=R/1e3,a+=b+(b>=i?4:i-b),w=1),T||(l=c(p)),w)for(d=0;d<s.length;d++)s[d](R,m,O,x)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(x){return m/(1e3/(x||60))},wake:function(){ks&&(!Pa&&ro()&&(_n=Pa=window,io=_n.document||{},rn.gsap=Wt,(_n.gsapVersions||(_n.gsapVersions=[])).push(Wt.version),Ss(Qi||_n.GreenSockGlobals||!_n.gsap&&_n||{}),Hs.forEach(Gs)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(x){return setTimeout(x,a-h.time*1e3+1|0)},vi=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),vi=0,c=xi},lagSmoothing:function(x,E){e=x||1/0,t=Math.min(E||33,e)},fps:function(x){i=1e3/(x||240),a=h.time*1e3+i},add:function(x,E,T){var b=E?function(w,R,O,C){x(w,R,O,C),h.remove(b)}:x;return h.remove(x),s[T?"unshift":"push"](b),Wr(),b},remove:function(x,E){~(E=s.indexOf(x))&&s.splice(E,1)&&d>=E&&d--},_listeners:s},h})(),Wr=function(){return!vi&&Qt.wake()},de={},Fc=/^[\d.\-M][\d.\-,\s]/,jc=/["']/g,Bc=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],i=1,a=n.length,s,l,c;i<a;i++)l=n[i],s=i!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,s),t[r]=isNaN(c)?c.replace(jc,"").trim():+c,r=l.substr(s+1).trim();return t},Wc=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},qc=function(e){var t=(e+"").split("("),n=de[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Bc(t[1])]:Wc(e).split(",").map(Ps)):de._CE&&Fc.test(e)?de._CE("",e):n},Hc=function(e){return function(t){return 1-e(1-t)}},fr=function(e,t){return e&&(Xe(e)?e:de[e]||qc(e))||t},_r=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return Ft(e,function(s){de[s]=rn[s]=i,de[a=s.toLowerCase()]=n;for(var l in i)de[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=de[s+"."+l]=i[l]}),i},Xs=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ga=function o(e,t,n){var r=t>=1?t:1,i=(n||(e?.3:.45))/(t<1?t:1),a=i/Ma*(Math.asin(1/r)||0),s=function(u){return u===1?1:r*Math.pow(2,-10*u)*pc((u-a)*i)+1},l=e==="out"?s:e==="in"?function(c){return 1-s(1-c)}:Xs(s);return i=Ma/i,l.config=function(c,u){return o(e,c,u)},l},xa=function o(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?n:e==="in"?function(i){return 1-n(1-i)}:Xs(n);return r.config=function(i){return o(e,i)},r};Ft("Linear,Quad,Cubic,Quart,Quint,Strong",function(o,e){var t=e<5?e+1:e;_r(o+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});de.Linear.easeNone=de.none=de.Linear.easeIn;_r("Elastic",ga("in"),ga("out"),ga());(function(o,e){var t=1/e,n=2*t,r=2.5*t,i=function(s){return s<t?o*s*s:s<n?o*Math.pow(s-1.5/e,2)+.75:s<r?o*(s-=2.25/e)*s+.9375:o*Math.pow(s-2.625/e,2)+.984375};_r("Bounce",function(a){return 1-i(1-a)},i)})(7.5625,2.75);_r("Expo",function(o){return Math.pow(2,10*(o-1))*o+o*o*o*o*o*o*(1-o)});_r("Circ",function(o){return-(_s(1-o*o)-1)});_r("Sine",function(o){return o===1?1:-fc(o*uc)+1});_r("Back",xa("in"),xa("out"),xa());de.SteppedEase=de.steps=rn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),i=t?1:0,a=1-Ae;return function(s){return((r*Ei(0,a,s)|0)+i)*n}}};mi.ease=de["quad.out"];Ft("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(o){return so+=o+","+o+"Params,"});var $s=function(e,t){this.id=dc++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Rs,this.set=t?t.getSetter:ho},_i=(function(){function o(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Br(this,+t.duration,1,1),this.data=t.data,Ne&&(this._ctx=Ne,Ne.data.push(this)),vi||Qt.wake()}var e=o.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Br(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(Wr(),!arguments.length)return this._tTime;var i=this._dp;if(i&&i.smoothChildTiming&&this._ts){for(da(this,n),!i._dp||i.parent||Os(i,this);i&&i.parent;)i.parent._time!==i._start+(i._ts>=0?i._tTime/i._ts:(i.totalDuration()-i._tTime)/-i._ts)&&i.totalTime(i._tTime,!0),i=i.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&wn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Ae||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Ms(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+No(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+No(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var i=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*i,r):this._repeat?jr(this._tTime,i)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-Ae?0:this._rts;if(this._rts===n)return this;var i=this.parent&&this._ts?ta(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Ae?0:this._rts,this.totalTime(Ei(-Math.abs(this._delay),this.totalDuration(),i),r!==!1),ua(this),Tc(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Wr(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ae&&(this._tTime-=Ae)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=Be(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&wn(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Lt(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ta(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=vc);var r=gt;return gt=n,co(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),gt=r,this},e.globalTime=function(n){for(var r=this,i=arguments.length?n:r.rawTime();r;)i=r._start+i/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):i},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Lo(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Lo(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(un(this,n),Lt(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,Lt(r)),this._dur||(this._zTime=-Ae),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ae:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ae,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,i;return!!(!n||this._ts&&this._initted&&n.isActive()&&(i=n.rawTime(!0))>=r&&i<this.endTime(!0)-Ae)},e.eventCallback=function(n,r,i){var a=this.vars;return arguments.length>1?(r?(a[n]=r,i&&(a[n+"Params"]=i),n==="onUpdate"&&(this._onUpdate=r)):delete a[n],this):a[n]},e.then=function(n){var r=this,i=r._prom;return new Promise(function(a){var s=Xe(n)?n:As,l=function(){var u=r.then;r.then=null,i&&i(),Xe(s)&&(s=s(r))&&(s.then||s===r)&&(r.then=u),a(s),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Zr(this)},o})();an(_i.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ae,_prom:0,_ps:!1,_rts:1});var Nt=(function(o){vs(e,o);function e(n,r){var i;return n===void 0&&(n={}),i=o.call(this,n)||this,i.labels={},i.smoothChildTiming=!!n.smoothChildTiming,i.autoRemoveChildren=!!n.autoRemoveChildren,i._sort=Lt(n.sortChildren),We&&wn(n.parent||We,Mn(i),r),n.reversed&&i.reverse(),n.paused&&i.paused(!0),n.scrollTrigger&&Ds(Mn(i),n.scrollTrigger),i}var t=e.prototype;return t.to=function(r,i,a){return ii(0,arguments,this),this},t.from=function(r,i,a){return ii(1,arguments,this),this},t.fromTo=function(r,i,a,s){return ii(2,arguments,this),this},t.set=function(r,i,a){return i.duration=0,i.parent=this,ri(i).repeatDelay||(i.repeat=0),i.immediateRender=!!i.immediateRender,new at(r,i,un(this,a),1),this},t.call=function(r,i,a){return wn(this,at.delayedCall(0,r,i),a)},t.staggerTo=function(r,i,a,s,l,c,u){return a.duration=i,a.stagger=a.stagger||s,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new at(r,a,un(this,l)),this},t.staggerFrom=function(r,i,a,s,l,c,u){return a.runBackwards=1,ri(a).immediateRender=Lt(a.immediateRender),this.staggerTo(r,i,a,s,l,c,u)},t.staggerFromTo=function(r,i,a,s,l,c,u,h){return s.startAt=a,ri(s).immediateRender=Lt(s.immediateRender),this.staggerTo(r,i,s,l,c,u,h)},t.render=function(r,i,a){var s=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Be(r),h=this._zTime<0!=r<0&&(this._initted||!c),m,d,g,p,x,E,T,b,w,R,O,C;if(this!==We&&u>l&&r>=0&&(u=l),u!==this._tTime||a||h){if(s!==this._time&&c&&(u+=this._time-s,r+=this._time-s),m=u,w=this._start,b=this._ts,E=!b,h&&(c||(s=this._zTime),(r||!i)&&(this._zTime=r)),this._repeat){if(O=this._yoyo,x=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(x*100+r,i,a);if(m=Be(u%x),u===l?(p=this._repeat,m=c):(R=Be(u/x),p=~~R,p&&p===R&&(m=c,p--),m>c&&(m=c)),R=jr(this._tTime,x),!s&&this._tTime&&R!==p&&this._tTime-R*x-this._dur<=0&&(R=p),O&&p&1&&(m=c-m,C=1),p!==R&&!this._lock){var A=O&&R&1,M=A===(O&&p&1);if(p<R&&(A=!A),s=A?0:u%c?c:u,this._lock=1,this.render(s||(C?0:Be(p*x)),i,!c)._lock=0,this._tTime=u,!i&&this.parent&&en(this,"onRepeat"),this.vars.repeatRefresh&&!C&&(this.invalidate()._lock=1,R=p),s&&s!==this._time||E!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,s=A?c:-1e-4,this.render(s,!0),this.vars.repeatRefresh&&!C&&this.invalidate()),this._lock=0,!this._ts&&!E)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(T=Cc(this,Be(s),Be(m)),T&&(u-=m-(m=T._start))),this._tTime=u,this._time=m,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,s=0),!s&&u&&c&&!i&&!R&&(en(this,"onStart"),this._tTime!==u))return this;if(m>=s&&r>=0)for(d=this._first;d;){if(g=d._next,(d._act||m>=d._start)&&d._ts&&T!==d){if(d.parent!==this)return this.render(r,i,a);if(d.render(d._ts>0?(m-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(m-d._start)*d._ts,i,a),m!==this._time||!this._ts&&!E){T=0,g&&(u+=this._zTime=-Ae);break}}d=g}else{d=this._last;for(var k=r<0?r:m;d;){if(g=d._prev,(d._act||k<=d._end)&&d._ts&&T!==d){if(d.parent!==this)return this.render(r,i,a);if(d.render(d._ts>0?(k-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(k-d._start)*d._ts,i,a||gt&&co(d)),m!==this._time||!this._ts&&!E){T=0,g&&(u+=this._zTime=k?-Ae:Ae);break}}d=g}}if(T&&!i&&(this.pause(),T.render(m>=s?0:-Ae)._zTime=m>=s?1:-1,this._ts))return this._start=w,ua(this),this.render(r,i,a);this._onUpdate&&!i&&en(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&s)&&(w===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&$n(this,1),!i&&!(r<0&&!s)&&(u||s||!l)&&(en(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,i){var a=this;if(Dn(i)||(i=un(this,i,r)),!(r instanceof _i)){if(wt(r))return r.forEach(function(s){return a.add(s,i)}),this;if(ht(r))return this.addLabel(r,i);if(Xe(r))r=at.delayedCall(0,r);else return this}return this!==r?wn(this,r,i):this},t.getChildren=function(r,i,a,s){r===void 0&&(r=!0),i===void 0&&(i=!0),a===void 0&&(a=!0),s===void 0&&(s=-hn);for(var l=[],c=this._first;c;)c._start>=s&&(c instanceof at?i&&l.push(c):(a&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,i,a)))),c=c._next;return l},t.getById=function(r){for(var i=this.getChildren(1,1,1),a=i.length;a--;)if(i[a].vars.id===r)return i[a]},t.remove=function(r){return ht(r)?this.removeLabel(r):Xe(r)?this.killTweensOf(r):(r.parent===this&&ca(this,r),r===this._recent&&(this._recent=this._last),dr(this))},t.totalTime=function(r,i){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Be(Qt.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),o.prototype.totalTime.call(this,r,i),this._forcing=0,this):this._tTime},t.addLabel=function(r,i){return this.labels[r]=un(this,i),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,i,a){var s=at.delayedCall(0,i||xi,a);return s.data="isPause",this._hasPause=1,wn(this,s,un(this,r))},t.removePause=function(r){var i=this._first;for(r=un(this,r);i;)i._start===r&&i.data==="isPause"&&$n(i),i=i._next},t.killTweensOf=function(r,i,a){for(var s=this.getTweensOf(r,a),l=s.length;l--;)Wn!==s[l]&&s[l].kill(r,i);return this},t.getTweensOf=function(r,i){for(var a=[],s=mn(r),l=this._first,c=Dn(i),u;l;)l instanceof at?_c(l._targets,s)&&(c?(!Wn||l._initted&&l._ts)&&l.globalTime(0)<=i&&l.globalTime(l.totalDuration())>i:!i||l.isActive())&&a.push(l):(u=l.getTweensOf(s,i)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(r,i){i=i||{};var a=this,s=un(a,r),l=i,c=l.startAt,u=l.onStart,h=l.onStartParams,m=l.immediateRender,d,g=at.to(a,an({ease:i.ease||"none",lazy:!1,immediateRender:!1,time:s,overwrite:"auto",duration:i.duration||Math.abs((s-(c&&"time"in c?c.time:a._time))/a.timeScale())||Ae,onStart:function(){if(a.pause(),!d){var x=i.duration||Math.abs((s-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==x&&Br(g,x,0,1).render(g._time,!0,!0),d=1}u&&u.apply(g,h||[])}},i));return m?g.render(0):g},t.tweenFromTo=function(r,i,a){return this.tweenTo(i,an({startAt:{time:un(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Fo(this,un(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Fo(this,un(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Ae)},t.shiftChildren=function(r,i,a){a===void 0&&(a=0);var s=this._first,l=this.labels,c;for(r=Be(r);s;)s._start>=a&&(s._start+=r,s._end+=r),s=s._next;if(i)for(c in l)l[c]>=a&&(l[c]+=r);return dr(this)},t.invalidate=function(r){var i=this._first;for(this._lock=0;i;)i.invalidate(r),i=i._next;return o.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var i=this._first,a;i;)a=i._next,this.remove(i),i=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),dr(this)},t.totalDuration=function(r){var i=0,a=this,s=a._last,l=hn,c,u,h;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(h=a.parent;s;)c=s._prev,s._dirty&&s.totalDuration(),u=s._start,u>l&&a._sort&&s._ts&&!a._lock?(a._lock=1,wn(a,s,u-s._delay,1)._lock=0):l=u,u<0&&s._ts&&(i-=u,(!h&&!a._dp||h&&h.smoothChildTiming)&&(a._start+=Be(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),s._end>i&&s._ts&&(i=s._end),s=c;Br(a,a===We&&a._time>i?a._time:i,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if(We._ts&&(Ms(We,ta(r,We)),Cs=Qt.frame),Qt.frame>=Do){Do+=nn.autoSleep||120;var i=We._first;if((!i||!i._ts)&&nn.autoSleep&&Qt._listeners.length<2){for(;i&&!i._ts;)i=i._next;i||Qt.sleep()}}},e})(_i);an(Nt.prototype,{_lock:0,_hasPause:0,_forcing:0});var Gc=function(e,t,n,r,i,a,s){var l=new jt(this._pt,e,t,0,1,tl,null,i),c=0,u=0,h,m,d,g,p,x,E,T;for(l.b=n,l.e=r,n+="",r+="",(E=~r.indexOf("random("))&&(r=bi(r)),a&&(T=[n,r],a(T,e,t),n=T[0],r=T[1]),m=n.match(pa)||[];h=pa.exec(r);)g=h[0],p=r.substring(c,h.index),d?d=(d+1)%5:p.substr(-5)==="rgba("&&(d=1),g!==m[u++]&&(x=parseFloat(m[u-1])||0,l._pt={_next:l._pt,p:p||u===1?p:",",s:x,c:g.charAt(1)==="="?Ar(x,g)-x:parseFloat(g)-x,m:d&&d<4?Math.round:0},c=pa.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=s,(Ts.test(r)||E)&&(l.e=0),this._pt=l,l},uo=function(e,t,n,r,i,a,s,l,c,u){Xe(r)&&(r=r(i||0,e,a));var h=e[t],m=n!=="get"?n:Xe(h)?c?e[t.indexOf("set")||!Xe(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=Xe(h)?c?$c:Js:po,g;if(ht(r)&&(~r.indexOf("random(")&&(r=bi(r)),r.charAt(1)==="="&&(g=Ar(m,r)+(_t(m)||0),(g||g===0)&&(r=g))),!u||m!==r||La)return!isNaN(m*r)&&r!==""?(g=new jt(this._pt,e,t,+m||0,r-(m||0),typeof h=="boolean"?Kc:el,0,d),c&&(g.fp=c),s&&g.modifier(s,this,e),this._pt=g):(!h&&!(t in e)&&ao(t,r),Gc.call(this,e,t,m,r,d,l||nn.stringFilter,c))},Yc=function(e,t,n,r,i){if(Xe(e)&&(e=ai(e,i,t,n,r)),!Cn(e)||e.style&&e.nodeType||wt(e)||ys(e))return ht(e)?ai(e,i,t,n,r):e;var a={},s;for(s in e)a[s]=ai(e[s],i,t,n,r);return a},Zs=function(e,t,n,r,i,a){var s,l,c,u;if(Zt[e]&&(s=new Zt[e]).init(i,s.rawVars?t[e]:Yc(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=l=new jt(n._pt,i,e,0,1,s.render,s,0,s.priority),n!==Mr))for(c=n._ptLookup[n._targets.indexOf(i)],u=s._props.length;u--;)c[s._props[u]]=l;return s},Wn,La,fo=function o(e,t,n){var r=e.vars,i=r.ease,a=r.startAt,s=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,h=r.yoyoEase,m=r.keyframes,d=r.autoRevert,g=e._dur,p=e._startAt,x=e._targets,E=e.parent,T=E&&E.data==="nested"?E.vars.targets:x,b=e._overwrite==="auto"&&!to,w=e.timeline,R=r.easeReverse||h,O,C,A,M,k,j,D,$,G,J,q,Y,re;if(w&&(!m||!i)&&(i="none"),e._ease=fr(i,mi.ease),e._rEase=R&&(fr(R)||e._ease),e._from=!w&&!!r.runBackwards,e._from&&(e.ratio=1),!w||m&&!r.stagger){if($=x[0]?ur(x[0]).harness:0,Y=$&&r[$.prop],O=ea(r,oo),p&&(p._zTime<0&&p.progress(1),t<0&&u&&s&&!d?p.render(-1,!0):p.revert(u&&g?Hi:bc),p._lazy=0),a){if($n(e._startAt=at.set(x,an({data:"isStart",overwrite:!1,parent:E,immediateRender:!0,lazy:!p&&Lt(l),startAt:null,delay:0,onUpdate:c&&function(){return en(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gt||!s&&!d)&&e._startAt.revert(Hi),s&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!p){if(t&&(s=!1),A=an({overwrite:!1,data:"isFromStart",lazy:s&&!p&&Lt(l),immediateRender:s,stagger:0,parent:E},O),Y&&(A[$.prop]=Y),$n(e._startAt=at.set(x,A)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gt?e._startAt.revert(Hi):e._startAt.render(-1,!0)),e._zTime=t,!s)o(e._startAt,Ae,Ae);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&Lt(l)||l&&!g,C=0;C<x.length;C++){if(k=x[C],D=k._gsap||lo(x)[C]._gsap,e._ptLookup[C]=J={},Aa[D.id]&&Vn.length&&Ji(),q=T===x?C:T.indexOf(k),$&&(G=new $).init(k,Y||O,e,q,T)!==!1&&(e._pt=M=new jt(e._pt,k,G.name,0,1,G.render,G,0,G.priority),G._props.forEach(function(fe){J[fe]=M}),G.priority&&(j=1)),!$||Y)for(A in O)Zt[A]&&(G=Zs(A,O,e,q,k,T))?G.priority&&(j=1):J[A]=M=uo.call(e,k,A,"get",O[A],q,T,0,r.stringFilter);e._op&&e._op[C]&&e.kill(k,e._op[C]),b&&e._pt&&(Wn=e,We.killTweensOf(k,J,e.globalTime(t)),re=!e.parent,Wn=0),e._pt&&l&&(Aa[D.id]=1)}j&&nl(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!re,m&&t<=0&&w.render(hn,!0,!0)},Vc=function(e,t,n,r,i,a,s,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,m,d;if(!c)for(c=e._ptCache[t]=[],m=e._ptLookup,d=e._targets.length;d--;){if(u=m[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return La=1,e.vars[t]="+=0",fo(e,s),La=0,l?gi(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(r||r===0)&&!i?r:u.s+(r||0)+a*u.c,u.c=n-u.s,h.e&&(h.e=Qe(n)+_t(h.e)),h.b&&(h.b=u.s+_t(h.b))},Uc=function(e,t){var n=e[0]?ur(e[0]).harness:0,r=n&&n.aliases,i,a,s,l;if(!r)return t;i=Fr({},t);for(a in r)if(a in i)for(l=r[a].split(","),s=l.length;s--;)i[l[s]]=i[a];return i},Xc=function(e,t,n,r){var i=t.ease||r||"power1.inOut",a,s;if(wt(t))s=n[e]||(n[e]=[]),t.forEach(function(l,c){return s.push({t:c/(t.length-1)*100,v:l,e:i})});else for(a in t)s=n[a]||(n[a]=[]),a==="ease"||s.push({t:parseFloat(e),v:t[a],e:i})},ai=function(e,t,n,r,i){return Xe(e)?e.call(t,n,r,i):ht(e)&&~e.indexOf("random(")?bi(e):e},Ks=so+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Qs={};Ft(Ks+",id,stagger,delay,duration,paused,scrollTrigger",function(o){return Qs[o]=1});var at=(function(o){vs(e,o);function e(n,r,i,a){var s;typeof r=="number"&&(i.duration=r,r=i,i=null),s=o.call(this,a?r:ri(r))||this;var l=s.vars,c=l.duration,u=l.delay,h=l.immediateRender,m=l.stagger,d=l.overwrite,g=l.keyframes,p=l.defaults,x=l.scrollTrigger,E=r.parent||We,T=(wt(n)||ys(n)?Dn(n[0]):"length"in r)?[n]:mn(n),b,w,R,O,C,A,M,k;if(s._targets=T.length?lo(T):gi("GSAP target "+n+" not found. https://gsap.com",!nn.nullTargetWarn)||[],s._ptLookup=[],s._overwrite=d,g||m||Mi(c)||Mi(u)){r=s.vars;var j=r.easeReverse||r.yoyoEase;if(b=s.timeline=new Nt({data:"nested",defaults:p||{},targets:E&&E.data==="nested"?E.vars.targets:T}),b.kill(),b.parent=b._dp=Mn(s),b._start=0,m||Mi(c)||Mi(u)){if(O=T.length,M=m&&Fs(m),Cn(m))for(C in m)~Ks.indexOf(C)&&(k||(k={}),k[C]=m[C]);for(w=0;w<O;w++)R=ea(r,Qs),R.stagger=0,j&&(R.easeReverse=j),k&&Fr(R,k),A=T[w],R.duration=+ai(c,Mn(s),w,A,T),R.delay=(+ai(u,Mn(s),w,A,T)||0)-s._delay,!m&&O===1&&R.delay&&(s._delay=u=R.delay,s._start+=u,R.delay=0),b.to(A,R,M?M(w,A,T):0),b._ease=de.none;b.duration()?c=u=0:s.timeline=0}else if(g){ri(an(b.vars.defaults,{ease:"none"})),b._ease=fr(g.ease||r.ease||"none");var D=0,$,G,J;if(wt(g))g.forEach(function(q){return b.to(T,q,">")}),b.duration();else{R={};for(C in g)C==="ease"||C==="easeEach"||Xc(C,g[C],R,g.easeEach);for(C in R)for($=R[C].sort(function(q,Y){return q.t-Y.t}),D=0,w=0;w<$.length;w++)G=$[w],J={ease:G.e,duration:(G.t-(w?$[w-1].t:0))/100*c},J[C]=G.v,b.to(T,J,D),D+=J.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||s.duration(c=b.duration())}else s.timeline=0;return d===!0&&!to&&(Wn=Mn(s),We.killTweensOf(T),Wn=0),wn(E,Mn(s),i),r.reversed&&s.reverse(),r.paused&&s.paused(!0),(h||!c&&!g&&s._start===Be(E._time)&&Lt(h)&&kc(Mn(s))&&E.data!=="nested")&&(s._tTime=-Ae,s.render(Math.max(0,-u)||0)),x&&Ds(Mn(s),x),s}var t=e.prototype;return t.render=function(r,i,a){var s=this._time,l=this._tDur,c=this._dur,u=r<0,h=r>l-Ae&&!u?l:r<Ae?0:r,m,d,g,p,x,E,T,b;if(!c)Ec(this,r,i,a);else if(h!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(m=h,b=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(p*100+r,i,a);if(m=Be(h%p),h===l?(g=this._repeat,m=c):(x=Be(h/p),g=~~x,g&&g===x?(m=c,g--):m>c&&(m=c)),E=this._yoyo&&g&1,E&&(m=c-m),x=jr(this._tTime,p),m===s&&!a&&this._initted&&g===x)return this._tTime=h,this;g!==x&&this.vars.repeatRefresh&&!E&&!this._lock&&m!==p&&this._initted&&(this._lock=a=1,this.render(Be(p*g),!0).invalidate()._lock=0)}if(!this._initted){if(zs(this,u?r:m,a,i,h))return this._tTime=0,this;if(s!==this._time&&!(a&&this.vars.repeatRefresh&&g!==x))return this;if(c!==this._dur)return this.render(r,i,a)}if(this._rEase){var w=m<s;if(w!==this._inv){var R=w?s:c-s;this._inv=w,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=s,this._invRecip=R?(w?-1:1)/R:0,this._invScale=w?-this.ratio:1-this.ratio,this._invEase=w?this._rEase:this._ease}this.ratio=T=this._invRatio+this._invScale*this._invEase((m-this._invTime)*this._invRecip)}else this.ratio=T=this._ease(m/c);if(this._from&&(this.ratio=T=1-T),this._tTime=h,this._time=m,!this._act&&this._ts&&(this._act=1,this._lazy=0),!s&&h&&!i&&!x&&(en(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(T,d.d),d=d._next;b&&b.render(r<0?r:b._dur*b._ease(m/this._dur),i,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!i&&(u&&Ia(this,r,i,a),en(this,"onUpdate")),this._repeat&&g!==x&&this.vars.onRepeat&&!i&&this.parent&&en(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Ia(this,r,!0,!0),(r||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&$n(this,1),!i&&!(u&&!s)&&(h||s||E)&&(en(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),o.prototype.invalidate.call(this,r)},t.resetTo=function(r,i,a,s,l){vi||Qt.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||fo(this,c),u=this._ease(c/this._dur),Vc(this,r,i,a,s,u,c,l)?this.resetTo(r,i,a,s,1):(da(this,0),this.parent||Is(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,i){if(i===void 0&&(i="all"),!r&&(!i||i==="all"))return this._lazy=this._pt=0,this.parent?Zr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!gt),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,i,Wn&&Wn.vars.overwrite!==!0)._first||Zr(this),this.parent&&a!==this.timeline.totalDuration()&&Br(this,this._dur*this.timeline._tDur/a,0,1),this}var s=this._targets,l=r?mn(r):s,c=this._ptLookup,u=this._pt,h,m,d,g,p,x,E;if((!i||i==="all")&&wc(s,l))return i==="all"&&(this._pt=0),Zr(this);for(h=this._op=this._op||[],i!=="all"&&(ht(i)&&(p={},Ft(i,function(T){return p[T]=1}),i=p),i=Uc(s,i)),E=s.length;E--;)if(~l.indexOf(s[E])){m=c[E],i==="all"?(h[E]=i,g=m,d={}):(d=h[E]=h[E]||{},g=i);for(p in g)x=m&&m[p],x&&((!("kill"in x.d)||x.d.kill(p)===!0)&&ca(this,x,"_pt"),delete m[p]),d!=="all"&&(d[p]=1)}return this._initted&&!this._pt&&u&&Zr(this),this},e.to=function(r,i){return new e(r,i,arguments[2])},e.from=function(r,i){return ii(1,arguments)},e.delayedCall=function(r,i,a,s){return new e(i,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:i,onReverseComplete:i,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:s})},e.fromTo=function(r,i,a){return ii(2,arguments)},e.set=function(r,i){return i.duration=0,i.repeatDelay||(i.repeat=0),new e(r,i)},e.killTweensOf=function(r,i,a){return We.killTweensOf(r,i,a)},e})(_i);an(at.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ft("staggerTo,staggerFrom,staggerFromTo",function(o){at[o]=function(){var e=new Nt,t=Da.call(arguments,0);return t.splice(o==="staggerFromTo"?5:4,0,0),e[o].apply(e,t)}});var po=function(e,t,n){return e[t]=n},Js=function(e,t,n){return e[t](n)},$c=function(e,t,n,r){return e[t](r.fp,n)},Zc=function(e,t,n){return e.setAttribute(t,n)},ho=function(e,t){return Xe(e[t])?Js:no(e[t])&&e.setAttribute?Zc:po},el=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Kc=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},tl=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},mo=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Qc=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},Jc=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?ca(this,t,"_pt"):t.dep||(n=1),t=r;return!n},eu=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},nl=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},jt=(function(){function o(t,n,r,i,a,s,l,c,u){this.t=n,this.s=i,this.c=a,this.p=r,this.r=s||el,this.d=l||this,this.set=c||po,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=o.prototype;return e.modifier=function(n,r,i){this.mSet=this.mSet||this.set,this.set=eu,this.m=n,this.mt=i,this.tween=r},o})();Ft(so+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(o){return oo[o]=1});rn.TweenMax=rn.TweenLite=at;rn.TimelineLite=rn.TimelineMax=Nt;We=new Nt({sortChildren:!1,defaults:mi,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});nn.stringFilter=Us;var pr=[],Yi={},tu=[],Bo=0,nu=0,ba=function(e){return(Yi[e]||tu).map(function(t){return t()})},Fa=function(){var e=Date.now(),t=[];e-Bo>2&&(ba("matchMediaInit"),pr.forEach(function(n){var r=n.queries,i=n.conditions,a,s,l,c;for(s in r)a=_n.matchMedia(r[s]).matches,a&&(l=1),a!==i[s]&&(i[s]=a,c=1);c&&(n.revert(),l&&t.push(n))}),ba("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Bo=e,ba("matchMedia"))},rl=(function(){function o(t,n){this.selector=n&&za(n),this.data=[],this._r=[],this.isReverted=!1,this.id=nu++,t&&this.add(t)}var e=o.prototype;return e.add=function(n,r,i){Xe(n)&&(i=r,r=n,n=Xe);var a=this,s=function(){var c=Ne,u=a.selector,h;return c&&c!==a&&c.data.push(a),i&&(a.selector=za(i)),Ne=a,h=r.apply(a,arguments),Xe(h)&&a._r.push(h),Ne=c,a.selector=u,a.isReverted=!1,h};return a.last=s,n===Xe?s(a,function(l){return a.add(null,l)}):n?a[n]=s:s},e.ignore=function(n){var r=Ne;Ne=null,n(this),Ne=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof o?n.push.apply(n,r.getTweens()):r instanceof at&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var i=this;if(n?(function(){for(var s=i.getTweens(),l=i.data.length,c;l--;)c=i.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return s.splice(s.indexOf(u),1)}));for(s.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=i.data.length;l--;)c=i.data[l],c instanceof Nt?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof at)&&c.revert&&c.revert(n);i._r.forEach(function(u){return u(n,i)}),i.isReverted=!0})():this.data.forEach(function(s){return s.kill&&s.kill()}),this.clear(),r)for(var a=pr.length;a--;)pr[a].id===this.id&&pr.splice(a,1)},e.revert=function(n){this.kill(n||{})},o})(),ru=(function(){function o(t){this.contexts=[],this.scope=t,Ne&&Ne.data.push(this)}var e=o.prototype;return e.add=function(n,r,i){Cn(n)||(n={matches:n});var a=new rl(0,i||this.scope),s=a.conditions={},l,c,u;Ne&&!a.selector&&(a.selector=Ne.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=n;for(c in n)c==="all"?u=1:(l=_n.matchMedia(n[c]),l&&(pr.indexOf(a)<0&&pr.push(a),(s[c]=l.matches)&&(u=1),l.addListener?l.addListener(Fa):l.addEventListener("change",Fa)));return u&&r(a,function(h){return a.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},o})(),na={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return Gs(r)})},timeline:function(e){return new Nt(e)},getTweensOf:function(e,t){return We.getTweensOf(e,t)},getProperty:function(e,t,n,r){ht(e)&&(e=mn(e)[0]);var i=ur(e||{}).get,a=n?As:Ps;return n==="native"&&(n=""),e&&(t?a((Zt[t]&&Zt[t].get||i)(e,t,n,r)):function(s,l,c){return a((Zt[s]&&Zt[s].get||i)(e,s,l,c))})},quickSetter:function(e,t,n){if(e=mn(e),e.length>1){var r=e.map(function(u){return Wt.quickSetter(u,t,n)}),i=r.length;return function(u){for(var h=i;h--;)r[h](u)}}e=e[0]||{};var a=Zt[t],s=ur(e),l=s.harness&&(s.harness.aliases||{})[t]||t,c=a?function(u){var h=new a;Mr._pt=0,h.init(e,n?u+n:u,Mr,0,[e]),h.render(1,h),Mr._pt&&mo(1,Mr)}:s.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,s,1)}},quickTo:function(e,t,n){var r,i=Wt.to(e,an((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),a=function(l,c,u){return i.resetTo(t,l,c,u)};return a.tween=i,a},isTweening:function(e){return We.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=fr(e.ease,mi.ease)),zo(mi,e||{})},config:function(e){return zo(nn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(s){return s&&!Zt[s]&&!rn[s]&&gi(t+" effect requires "+s+" plugin.")}),ha[t]=function(s,l,c){return n(mn(s),an(l||{},i),c)},a&&(Nt.prototype[t]=function(s,l,c){return this.add(ha[t](s,Cn(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){de[e]=fr(t)},parseEase:function(e,t){return arguments.length?fr(e,t):de},getById:function(e){return We.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Nt(e),r,i;for(n.smoothChildTiming=Lt(e.smoothChildTiming),We.remove(n),n._dp=0,n._time=n._tTime=We._time,r=We._first;r;)i=r._next,(t||!(!r._dur&&r instanceof at&&r.vars.onComplete===r._targets[0]))&&wn(n,r,r._start-r._delay),r=i;return wn(We,n,0),n},context:function(e,t){return e?new rl(e,t):Ne},matchMedia:function(e){return new ru(e)},matchMediaRefresh:function(){return pr.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Fa()},addEventListener:function(e,t){var n=Yi[e]||(Yi[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Yi[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Dc,wrapYoyo:zc,distribute:Fs,random:Bs,snap:js,normalize:Oc,getUnit:_t,clamp:Mc,splitColor:Ys,toArray:mn,selector:za,mapRange:qs,pipe:Ac,unitize:Ic,interpolate:Nc,shuffle:Ls},install:Ss,effects:ha,ticker:Qt,updateRoot:Nt.updateRoot,plugins:Zt,globalTimeline:We,core:{PropTween:jt,globals:Es,Tween:at,Timeline:Nt,Animation:_i,getCache:ur,_removeLinkedListItem:ca,reverting:function(){return gt},context:function(e){return e&&Ne&&(Ne.data.push(e),e._ctx=Ne),Ne},suppressOverwrites:function(e){return to=e}}};Ft("to,from,fromTo,delayedCall,set,killTweensOf",function(o){return na[o]=at[o]});Qt.add(Nt.updateRoot);Mr=na.to({},{duration:0});var iu=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},au=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],a&&(a=a.d)&&(a._pt&&(a=iu(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},va=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,i,a){a._onInit=function(s){var l,c;if(ht(i)&&(l={},Ft(i,function(u){return l[u]=1}),i=l),t){l={};for(c in i)l[c]=t(i[c]);i=l}au(s,i)}}}},Wt=na.registerPlugin({name:"attr",init:function(e,t,n,r,i){var a,s,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",s=this.add(e,"setAttribute",(l||0)+"",t[a],r,i,0,0,a),s.op=a,s.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)gt?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},va("roundProps",Na),va("modifiers"),va("snap",js))||na;at.version=Nt.version=Wt.version="3.15.0";ks=1;ro()&&Wr();de.Power0;de.Power1;de.Power2;de.Power3;de.Power4;de.Linear;de.Quad;de.Cubic;de.Quart;de.Quint;de.Strong;de.Elastic;de.Back;de.SteppedEase;de.Bounce;de.Sine;de.Expo;de.Circ;var Wo,qn,Ir,go,sr,qo,xo,ou=function(){return typeof window<"u"},zn={},ir=180/Math.PI,Or=Math.PI/180,yr=Math.atan2,Ho=1e8,bo=/([A-Z])/g,su=/(left|right|width|margin|padding|x)/i,lu=/[\s,\(]\S/,kn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ja=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},cu=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},uu=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},du=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},fu=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},il=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},al=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},pu=function(e,t,n){return e.style[t]=n},hu=function(e,t,n){return e.style.setProperty(t,n)},mu=function(e,t,n){return e._gsap[t]=n},gu=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},xu=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},bu=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},qe="transform",Bt=qe+"Origin",vu=function o(e,t){var n=this,r=this.target,i=r.style,a=r._gsap;if(e in zn&&i){if(this.tfm=this.tfm||{},e!=="transform")e=kn[e]||e,~e.indexOf(",")?e.split(",").forEach(function(s){return n.tfm[s]=Pn(r,s)}):this.tfm[e]=a.x?a[e]:Pn(r,e),e===Bt&&(this.tfm.zOrigin=a.zOrigin);else return kn.transform.split(",").forEach(function(s){return o.call(n,s,t)});if(this.props.indexOf(qe)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Bt,t,"")),e=qe}(i||t)&&this.props.push(e,t,i[e])},ol=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},_u=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,i,a;for(i=0;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)==="--"?e[i]:e[i].replace(bo,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),i=xo(),(!i||!i.isStart)&&!n[qe]&&(ol(n),r.zOrigin&&n[Bt]&&(n[Bt]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},sl=function(e,t){var n={target:e,props:[],revert:_u,save:vu};return e._gsap||Wt.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},ll,Ba=function(e,t){var n=qn.createElementNS?qn.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):qn.createElement(e);return n&&n.style?n:qn.createElement(e)},tn=function o(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(bo,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&o(e,qr(t)||t,1)||""},Go="O,Moz,ms,Ms,Webkit".split(","),qr=function(e,t,n){var r=t||sr,i=r.style,a=5;if(e in i&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Go[a]+e in i););return a<0?null:(a===3?"ms":a>=0?Go[a]:"")+e},Wa=function(){ou()&&window.document&&(Wo=window,qn=Wo.document,Ir=qn.documentElement,sr=Ba("div")||{style:{}},Ba("div"),qe=qr(qe),Bt=qe+"Origin",sr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ll=!!qr("perspective"),xo=Wt.core.reverting,go=1)},Yo=function(e){var t=e.ownerSVGElement,n=Ba("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),i;r.style.display="block",n.appendChild(r),Ir.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),Ir.removeChild(n),i},Vo=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},cl=function(e){var t,n;try{t=e.getBBox()}catch{t=Yo(e),n=1}return t&&(t.width||t.height)||n||(t=Yo(e)),t&&!t.width&&!t.x&&!t.y?{x:+Vo(e,["x","cx","x1"])||0,y:+Vo(e,["y","cy","y1"])||0,width:0,height:0}:t},ul=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&cl(e))},Zn=function(e,t){if(t){var n=e.style,r;t in zn&&t!==Bt&&(t=qe),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(bo,"-$1").toLowerCase())):n.removeAttribute(t)}},Hn=function(e,t,n,r,i,a){var s=new jt(e._pt,t,n,0,1,a?al:il);return e._pt=s,s.b=r,s.e=i,e._props.push(n),s},Uo={deg:1,rad:1,turn:1},yu={grid:1,flex:1},Kn=function o(e,t,n,r){var i=parseFloat(n)||0,a=(n+"").trim().substr((i+"").length)||"px",s=sr.style,l=su.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,m=r==="px",d=r==="%",g,p,x,E;if(r===a||!i||Uo[r]||Uo[a])return i;if(a!=="px"&&!m&&(i=o(e,t,n,"px")),E=e.getCTM&&ul(e),(d||a==="%")&&(zn[t]||~t.indexOf("adius")))return g=E?e.getBBox()[l?"width":"height"]:e[u],Qe(d?i/g*h:i/100*g);if(s[l?"width":"height"]=h+(m?a:r),p=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,E&&(p=(e.ownerSVGElement||{}).parentNode),(!p||p===qn||!p.appendChild)&&(p=qn.body),x=p._gsap,x&&d&&x.width&&l&&x.time===Qt.time&&!x.uncache)return Qe(i/x.width*h);if(d&&(t==="height"||t==="width")){var T=e.style[t];e.style[t]=h+r,g=e[u],T?e.style[t]=T:Zn(e,t)}else(d||a==="%")&&!yu[tn(p,"display")]&&(s.position=tn(e,"position")),p===e&&(s.position="static"),p.appendChild(sr),g=sr[u],p.removeChild(sr),s.position="absolute";return l&&d&&(x=ur(p),x.time=Qt.time,x.width=p[u]),Qe(m?g*i/h:g&&i?h/g*i:0)},Pn=function(e,t,n,r){var i;return go||Wa(),t in kn&&t!=="transform"&&(t=kn[t],~t.indexOf(",")&&(t=t.split(",")[0])),zn[t]&&t!=="transform"?(i=wi(e,r),i=t!=="transformOrigin"?i[t]:i.svg?i.origin:ia(tn(e,Bt))+" "+i.zOrigin+"px"):(i=e.style[t],(!i||i==="auto"||r||~(i+"").indexOf("calc("))&&(i=ra[t]&&ra[t](e,t,n)||tn(e,t)||Rs(e,t)||(t==="opacity"?1:0))),n&&!~(i+"").trim().indexOf(" ")?Kn(e,t,i,n)+n:i},wu=function(e,t,n,r){if(!n||n==="none"){var i=qr(t,e,1),a=i&&tn(e,i,1);a&&a!==n?(t=i,n=a):t==="borderColor"&&(n=tn(e,"borderTopColor"))}var s=new jt(this._pt,e.style,t,0,1,tl),l=0,c=0,u,h,m,d,g,p,x,E,T,b,w,R;if(s.b=n,s.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=tn(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(p=e.style[t],e.style[t]=r,r=tn(e,t)||r,p?e.style[t]=p:Zn(e,t)),u=[n,r],Us(u),n=u[0],r=u[1],m=n.match(Rr)||[],R=r.match(Rr)||[],R.length){for(;h=Rr.exec(r);)x=h[0],T=r.substring(l,h.index),g?g=(g+1)%5:(T.substr(-5)==="rgba("||T.substr(-5)==="hsla(")&&(g=1),x!==(p=m[c++]||"")&&(d=parseFloat(p)||0,w=p.substr((d+"").length),x.charAt(1)==="="&&(x=Ar(d,x)+w),E=parseFloat(x),b=x.substr((E+"").length),l=Rr.lastIndex-b.length,b||(b=b||nn.units[t]||w,l===r.length&&(r+=b,s.e+=b)),w!==b&&(d=Kn(e,t,p,b)||0),s._pt={_next:s._pt,p:T||c===1?T:",",s:d,c:E-d,m:g&&g<4||t==="zIndex"?Math.round:0});s.c=l<r.length?r.substring(l,r.length):""}else s.r=t==="display"&&r==="none"?al:il;return Ts.test(r)&&(s.e=0),this._pt=s,s},Xo={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Tu=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=Xo[n]||n,t[1]=Xo[r]||r,t.join(" ")},ku=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,s,l,c;if(i==="all"||i===!0)r.cssText="",l=1;else for(i=i.split(","),c=i.length;--c>-1;)s=i[c],zn[s]&&(l=1,s=s==="transformOrigin"?Bt:qe),Zn(n,s);l&&(Zn(n,qe),a&&(a.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",wi(n,1),a.uncache=1,ol(r)))}},ra={clearProps:function(e,t,n,r,i){if(i.data!=="isFromStart"){var a=e._pt=new jt(e._pt,t,n,0,0,ku);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},yi=[1,0,0,1,0,0],dl={},fl=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},$o=function(e){var t=tn(e,qe);return fl(t)?yi:t.substr(7).match(ws).map(Qe)},vo=function(e,t){var n=e._gsap||ur(e),r=e.style,i=$o(e),a,s,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,i=[l.a,l.b,l.c,l.d,l.e,l.f],i.join(",")==="1,0,0,1,0,0"?yi:i):(i===yi&&!e.offsetParent&&e!==Ir&&!n.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,s=e.nextElementSibling,Ir.appendChild(e)),i=$o(e),l?r.display=l:Zn(e,"display"),c&&(s?a.insertBefore(e,s):a?a.appendChild(e):Ir.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},qa=function(e,t,n,r,i,a){var s=e._gsap,l=i||vo(e,!0),c=s.xOrigin||0,u=s.yOrigin||0,h=s.xOffset||0,m=s.yOffset||0,d=l[0],g=l[1],p=l[2],x=l[3],E=l[4],T=l[5],b=t.split(" "),w=parseFloat(b[0])||0,R=parseFloat(b[1])||0,O,C,A,M;n?l!==yi&&(C=d*x-g*p)&&(A=w*(x/C)+R*(-p/C)+(p*T-x*E)/C,M=w*(-g/C)+R*(d/C)-(d*T-g*E)/C,w=A,R=M):(O=cl(e),w=O.x+(~b[0].indexOf("%")?w/100*O.width:w),R=O.y+(~(b[1]||b[0]).indexOf("%")?R/100*O.height:R)),r||r!==!1&&s.smooth?(E=w-c,T=R-u,s.xOffset=h+(E*d+T*p)-E,s.yOffset=m+(E*g+T*x)-T):s.xOffset=s.yOffset=0,s.xOrigin=w,s.yOrigin=R,s.smooth=!!r,s.origin=t,s.originIsAbsolute=!!n,e.style[Bt]="0px 0px",a&&(Hn(a,s,"xOrigin",c,w),Hn(a,s,"yOrigin",u,R),Hn(a,s,"xOffset",h,s.xOffset),Hn(a,s,"yOffset",m,s.yOffset)),e.setAttribute("data-svg-origin",w+" "+R)},wi=function(e,t){var n=e._gsap||new $s(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a="px",s="deg",l=getComputedStyle(e),c=tn(e,Bt)||"0",u,h,m,d,g,p,x,E,T,b,w,R,O,C,A,M,k,j,D,$,G,J,q,Y,re,fe,_,xe,ue,tt,Se,Le;return u=h=m=p=x=E=T=b=w=0,d=g=1,n.svg=!!(e.getCTM&&ul(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[qe]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[qe]!=="none"?l[qe]:"")),r.scale=r.rotate=r.translate="none"),C=vo(e,n.svg),n.svg&&(n.uncache?(re=e.getBBox(),c=n.xOrigin-re.x+"px "+(n.yOrigin-re.y)+"px",Y=""):Y=!t&&e.getAttribute("data-svg-origin"),qa(e,Y||c,!!Y||n.originIsAbsolute,n.smooth!==!1,C)),R=n.xOrigin||0,O=n.yOrigin||0,C!==yi&&(j=C[0],D=C[1],$=C[2],G=C[3],u=J=C[4],h=q=C[5],C.length===6?(d=Math.sqrt(j*j+D*D),g=Math.sqrt(G*G+$*$),p=j||D?yr(D,j)*ir:0,T=$||G?yr($,G)*ir+p:0,T&&(g*=Math.abs(Math.cos(T*Or))),n.svg&&(u-=R-(R*j+O*$),h-=O-(R*D+O*G))):(Le=C[6],tt=C[7],_=C[8],xe=C[9],ue=C[10],Se=C[11],u=C[12],h=C[13],m=C[14],A=yr(Le,ue),x=A*ir,A&&(M=Math.cos(-A),k=Math.sin(-A),Y=J*M+_*k,re=q*M+xe*k,fe=Le*M+ue*k,_=J*-k+_*M,xe=q*-k+xe*M,ue=Le*-k+ue*M,Se=tt*-k+Se*M,J=Y,q=re,Le=fe),A=yr(-$,ue),E=A*ir,A&&(M=Math.cos(-A),k=Math.sin(-A),Y=j*M-_*k,re=D*M-xe*k,fe=$*M-ue*k,Se=G*k+Se*M,j=Y,D=re,$=fe),A=yr(D,j),p=A*ir,A&&(M=Math.cos(A),k=Math.sin(A),Y=j*M+D*k,re=J*M+q*k,D=D*M-j*k,q=q*M-J*k,j=Y,J=re),x&&Math.abs(x)+Math.abs(p)>359.9&&(x=p=0,E=180-E),d=Qe(Math.sqrt(j*j+D*D+$*$)),g=Qe(Math.sqrt(q*q+Le*Le)),A=yr(J,q),T=Math.abs(A)>2e-4?A*ir:0,w=Se?1/(Se<0?-Se:Se):0),n.svg&&(Y=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!fl(tn(e,qe)),Y&&e.setAttribute("transform",Y))),Math.abs(T)>90&&Math.abs(T)<270&&(i?(d*=-1,T+=p<=0?180:-180,p+=p<=0?180:-180):(g*=-1,T+=T<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=m+a,n.scaleX=Qe(d),n.scaleY=Qe(g),n.rotation=Qe(p)+s,n.rotationX=Qe(x)+s,n.rotationY=Qe(E)+s,n.skewX=T+s,n.skewY=b+s,n.transformPerspective=w+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[Bt]=ia(c)),n.xOffset=n.yOffset=0,n.force3D=nn.force3D,n.renderTransform=n.svg?Eu:ll?pl:Su,n.uncache=0,n},ia=function(e){return(e=e.split(" "))[0]+" "+e[1]},_a=function(e,t,n){var r=_t(t);return Qe(parseFloat(t)+parseFloat(Kn(e,"x",n+"px",r)))+r},Su=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,pl(e,t)},tr="0deg",Vr="0px",nr=") ",pl=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,s=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,m=n.skewX,d=n.skewY,g=n.scaleX,p=n.scaleY,x=n.transformPerspective,E=n.force3D,T=n.target,b=n.zOrigin,w="",R=E==="auto"&&e&&e!==1||E===!0;if(b&&(h!==tr||u!==tr)){var O=parseFloat(u)*Or,C=Math.sin(O),A=Math.cos(O),M;O=parseFloat(h)*Or,M=Math.cos(O),a=_a(T,a,C*M*-b),s=_a(T,s,-Math.sin(O)*-b),l=_a(T,l,A*M*-b+b)}x!==Vr&&(w+="perspective("+x+nr),(r||i)&&(w+="translate("+r+"%, "+i+"%) "),(R||a!==Vr||s!==Vr||l!==Vr)&&(w+=l!==Vr||R?"translate3d("+a+", "+s+", "+l+") ":"translate("+a+", "+s+nr),c!==tr&&(w+="rotate("+c+nr),u!==tr&&(w+="rotateY("+u+nr),h!==tr&&(w+="rotateX("+h+nr),(m!==tr||d!==tr)&&(w+="skew("+m+", "+d+nr),(g!==1||p!==1)&&(w+="scale("+g+", "+p+nr),T.style[qe]=w||"translate(0, 0)"},Eu=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,s=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,m=n.scaleY,d=n.target,g=n.xOrigin,p=n.yOrigin,x=n.xOffset,E=n.yOffset,T=n.forceCSS,b=parseFloat(a),w=parseFloat(s),R,O,C,A,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Or,c*=Or,R=Math.cos(l)*h,O=Math.sin(l)*h,C=Math.sin(l-c)*-m,A=Math.cos(l-c)*m,c&&(u*=Or,M=Math.tan(c-u),M=Math.sqrt(1+M*M),C*=M,A*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),R*=M,O*=M)),R=Qe(R),O=Qe(O),C=Qe(C),A=Qe(A)):(R=h,A=m,O=C=0),(b&&!~(a+"").indexOf("px")||w&&!~(s+"").indexOf("px"))&&(b=Kn(d,"x",a,"px"),w=Kn(d,"y",s,"px")),(g||p||x||E)&&(b=Qe(b+g-(g*R+p*C)+x),w=Qe(w+p-(g*O+p*A)+E)),(r||i)&&(M=d.getBBox(),b=Qe(b+r/100*M.width),w=Qe(w+i/100*M.height)),M="matrix("+R+","+O+","+C+","+A+","+b+","+w+")",d.setAttribute("transform",M),T&&(d.style[qe]=M)},Cu=function(e,t,n,r,i){var a=360,s=ht(i),l=parseFloat(i)*(s&&~i.indexOf("rad")?ir:1),c=l-r,u=r+c+"deg",h,m;return s&&(h=i.split("_")[1],h==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),h==="cw"&&c<0?c=(c+a*Ho)%a-~~(c/a)*a:h==="ccw"&&c>0&&(c=(c-a*Ho)%a-~~(c/a)*a)),e._pt=m=new jt(e._pt,t,n,r,c,cu),m.e=u,m.u="deg",e._props.push(n),m},Zo=function(e,t){for(var n in t)e[n]=t[n];return e},Ru=function(e,t,n){var r=Zo({},n._gsap),i="perspective,force3D,transformOrigin,svgOrigin",a=n.style,s,l,c,u,h,m,d,g;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[qe]=t,s=wi(n,1),Zn(n,qe),n.setAttribute("transform",c)):(c=getComputedStyle(n)[qe],a[qe]=t,s=wi(n,1),a[qe]=c);for(l in zn)c=r[l],u=s[l],c!==u&&i.indexOf(l)<0&&(d=_t(c),g=_t(u),h=d!==g?Kn(n,l,c,g):parseFloat(c),m=parseFloat(u),e._pt=new jt(e._pt,s,l,h,m-h,ja),e._pt.u=g||0,e._props.push(l));Zo(s,r)};Ft("padding,margin,Width,Radius",function(o,e){var t="Top",n="Right",r="Bottom",i="Left",a=(e<3?[t,n,r,i]:[t+i,t+n,r+n,r+i]).map(function(s){return e<2?o+s:"border"+s+o});ra[e>1?"border"+o:o]=function(s,l,c,u,h){var m,d;if(arguments.length<4)return m=a.map(function(g){return Pn(s,g,c)}),d=m.join(" "),d.split(m[0]).length===5?m[0]:d;m=(u+"").split(" "),d={},a.forEach(function(g,p){return d[g]=m[p]=m[p]||m[(p-1)/2|0]}),s.init(l,d,h)}});var hl={name:"css",register:Wa,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,s=e.style,l=n.vars.startAt,c,u,h,m,d,g,p,x,E,T,b,w,R,O,C,A,M;go||Wa(),this.styles=this.styles||sl(e),A=this.styles.props,this.tween=n;for(p in t)if(p!=="autoRound"&&(u=t[p],!(Zt[p]&&Zs(p,t,n,r,e,i)))){if(d=typeof u,g=ra[p],d==="function"&&(u=u.call(n,r,e,i),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=bi(u)),g)g(this,e,p,u,n)&&(C=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(p)+"").trim(),u+="",Un.lastIndex=0,Un.test(c)||(x=_t(c),E=_t(u),E?x!==E&&(c=Kn(e,p,c,E)+E):x&&(u+=x)),this.add(s,"setProperty",c,u,r,i,0,0,p),a.push(p),A.push(p,0,s[p]);else if(d!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(n,r,e,i):l[p],ht(c)&&~c.indexOf("random(")&&(c=bi(c)),_t(c+"")||c==="auto"||(c+=nn.units[p]||_t(Pn(e,p))||""),(c+"").charAt(1)==="="&&(c=Pn(e,p))):c=Pn(e,p),m=parseFloat(c),T=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),T&&(u=u.substr(2)),h=parseFloat(u),p in kn&&(p==="autoAlpha"&&(m===1&&Pn(e,"visibility")==="hidden"&&h&&(m=0),A.push("visibility",0,s.visibility),Hn(this,s,"visibility",m?"inherit":"hidden",h?"inherit":"hidden",!h)),p!=="scale"&&p!=="transform"&&(p=kn[p],~p.indexOf(",")&&(p=p.split(",")[0]))),b=p in zn,b){if(this.styles.save(p),M=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=tn(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var k=e.style.perspective;e.style.perspective=u,u=tn(e,"perspective"),k?e.style.perspective=k:Zn(e,"perspective")}h=parseFloat(u)}if(w||(R=e._gsap,R.renderTransform&&!t.parseTransform||wi(e,t.parseTransform),O=t.smoothOrigin!==!1&&R.smooth,w=this._pt=new jt(this._pt,s,qe,0,1,R.renderTransform,R,0,-1),w.dep=1),p==="scale")this._pt=new jt(this._pt,R,"scaleY",R.scaleY,(T?Ar(R.scaleY,T+h):h)-R.scaleY||0,ja),this._pt.u=0,a.push("scaleY",p),p+="X";else if(p==="transformOrigin"){A.push(Bt,0,s[Bt]),u=Tu(u),R.svg?qa(e,u,0,O,0,this):(E=parseFloat(u.split(" ")[2])||0,E!==R.zOrigin&&Hn(this,R,"zOrigin",R.zOrigin,E),Hn(this,s,p,ia(c),ia(u)));continue}else if(p==="svgOrigin"){qa(e,u,1,O,0,this);continue}else if(p in dl){Cu(this,R,p,m,T?Ar(m,T+u):u);continue}else if(p==="smoothOrigin"){Hn(this,R,"smooth",R.smooth,u);continue}else if(p==="force3D"){R[p]=u;continue}else if(p==="transform"){Ru(this,u,e);continue}}else p in s||(p=qr(p)||p);if(b||(h||h===0)&&(m||m===0)&&!lu.test(u)&&p in s)x=(c+"").substr((m+"").length),h||(h=0),E=_t(u)||(p in nn.units?nn.units[p]:x),x!==E&&(m=Kn(e,p,c,E)),this._pt=new jt(this._pt,b?R:s,p,m,(T?Ar(m,T+h):h)-m,!b&&(E==="px"||p==="zIndex")&&t.autoRound!==!1?fu:ja),this._pt.u=E||0,b&&M!==u?(this._pt.b=c,this._pt.e=M,this._pt.r=du):x!==E&&E!=="%"&&(this._pt.b=c,this._pt.r=uu);else if(p in s)wu.call(this,e,p,c,T?T+u:u);else if(p in e)this.add(e,p,c||e[p],T?T+u:u,r,i);else if(p!=="parseTransform"){ao(p,u);continue}b||(p in s?A.push(p,0,s[p]):typeof e[p]=="function"?A.push(p,2,e[p]()):A.push(p,1,c||e[p])),a.push(p)}}C&&nl(this)},render:function(e,t){if(t.tween._time||!xo())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Pn,aliases:kn,getSetter:function(e,t,n){var r=kn[t];return r&&r.indexOf(",")<0&&(t=r),t in zn&&t!==Bt&&(e._gsap.x||Pn(e,"x"))?n&&qo===n?t==="scale"?gu:mu:(qo=n||{})&&(t==="scale"?xu:bu):e.style&&!no(e.style[t])?pu:~t.indexOf("-")?hu:ho(e,t)},core:{_removeProperty:Zn,_getMatrix:vo}};Wt.utils.checkPrefix=qr;Wt.core.getStyleSaver=sl;(function(o,e,t,n){var r=Ft(o+","+e+","+t,function(i){zn[i]=1});Ft(e,function(i){nn.units[i]="deg",dl[i]=1}),kn[r[13]]=o+","+e,Ft(n,function(i){var a=i.split(":");kn[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ft("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(o){nn.units[o]="px"});Wt.registerPlugin(hl);var ml=Wt.registerPlugin(hl)||Wt;ml.core.Tween;function Mu(o,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(o,n.key,n)}}function Pu(o,e,t){return e&&Mu(o.prototype,e),o}var mt,Vi,Jt,Gn,Yn,Dr,gl,ar,zr,xl,In,bn,bl,vl=function(){return mt||typeof window<"u"&&(mt=window.gsap)&&mt.registerPlugin&&mt},_l=1,Pr=[],ce=[],En=[],oi=Date.now,Ha=function(e,t){return t},Au=function(){var e=zr.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,ce),r.push.apply(r,En),ce=n,En=r,Ha=function(a,s){return t[a](s)}},Xn=function(e,t){return~En.indexOf(e)&&En[En.indexOf(e)+1][t]},si=function(e){return!!~xl.indexOf(e)},St=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},kt=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Pi="scrollLeft",Ai="scrollTop",Ga=function(){return In&&In.isPressed||ce.cache++},aa=function(e,t){var n=function r(i){if(i||i===0){_l&&(Jt.history.scrollRestoration="manual");var a=In&&In.isPressed;i=r.v=Math.round(i)||(In&&In.iOS?1:0),e(i),r.cacheID=ce.cache,a&&Ha("ss",i)}else(t||ce.cache!==r.cacheID||Ha("ref"))&&(r.cacheID=ce.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Pt={s:Pi,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:aa(function(o){return arguments.length?Jt.scrollTo(o,lt.sc()):Jt.pageXOffset||Gn[Pi]||Yn[Pi]||Dr[Pi]||0})},lt={s:Ai,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Pt,sc:aa(function(o){return arguments.length?Jt.scrollTo(Pt.sc(),o):Jt.pageYOffset||Gn[Ai]||Yn[Ai]||Dr[Ai]||0})},zt=function(e,t){return(t&&t._ctx&&t._ctx.selector||mt.utils.toArray)(e)[0]||(typeof e=="string"&&mt.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Iu=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Qn=function(e,t){var n=t.s,r=t.sc;si(e)&&(e=Gn.scrollingElement||Yn);var i=ce.indexOf(e),a=r===lt.sc?1:2;!~i&&(i=ce.push(e)-1),ce[i+a]||St(e,"scroll",Ga);var s=ce[i+a],l=s||(ce[i+a]=aa(Xn(e,n),!0)||(si(e)?r:aa(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,s||(l.smooth=mt.getProperty(e,"scrollBehavior")==="smooth"),l},Ya=function(e,t,n){var r=e,i=e,a=oi(),s=a,l=t||50,c=Math.max(500,l*3),u=function(g,p){var x=oi();p||x-a>l?(i=r,r=g,s=a,a=x):n?r+=g:r=i+(g-i)/(x-s)*(a-s)},h=function(){i=r=n?0:r,s=a=0},m=function(g){var p=s,x=i,E=oi();return(g||g===0)&&g!==r&&u(g),a===s||E-s>c?0:(r+(n?x:-x))/((n?E:a)-p)*1e3};return{update:u,reset:h,getVelocity:m}},Ur=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Ko=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},yl=function(){zr=mt.core.globals().ScrollTrigger,zr&&zr.core&&Au()},wl=function(e){return mt=e||vl(),!Vi&&mt&&typeof document<"u"&&document.body&&(Jt=window,Gn=document,Yn=Gn.documentElement,Dr=Gn.body,xl=[Jt,Gn,Yn,Dr],mt.utils.clamp,bl=mt.core.context||function(){},ar="onpointerenter"in Dr?"pointer":"mouse",gl=et.isTouch=Jt.matchMedia&&Jt.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Jt||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,bn=et.eventTypes=("ontouchstart"in Yn?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Yn?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return _l=0},500),Vi=1),zr||yl(),Vi};Pt.op=lt;ce.cache=0;var et=(function(){function o(t){this.init(t)}var e=o.prototype;return e.init=function(n){Vi||wl(mt)||console.warn("Please gsap.registerPlugin(Observer)"),zr||yl();var r=n.tolerance,i=n.dragMinimum,a=n.type,s=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,m=n.onStopDelay,d=n.ignore,g=n.wheelSpeed,p=n.event,x=n.onDragStart,E=n.onDragEnd,T=n.onDrag,b=n.onPress,w=n.onRelease,R=n.onRight,O=n.onLeft,C=n.onUp,A=n.onDown,M=n.onChangeX,k=n.onChangeY,j=n.onChange,D=n.onToggleX,$=n.onToggleY,G=n.onHover,J=n.onHoverEnd,q=n.onMove,Y=n.ignoreCheck,re=n.isNormalizer,fe=n.onGestureStart,_=n.onGestureEnd,xe=n.onWheel,ue=n.onEnable,tt=n.onDisable,Se=n.onClick,Le=n.scrollSpeed,ze=n.capture,Oe=n.allowClicks,$e=n.lockAxis,v=n.onLockAxis;this.target=s=zt(s)||Yn,this.vars=n,d&&(d=mt.utils.toArray(d)),r=r||1e-9,i=i||0,g=g||1,Le=Le||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Jt.getComputedStyle(Dr).lineHeight)||22);var P,y,z,B,N,W,Q,S=this,Ee=0,xt=0,U=n.passive||!u&&n.passive!==!1,he=Qn(s,Pt),we=Qn(s,lt),ct=he(),qt=we(),He=~a.indexOf("touch")&&!~a.indexOf("pointer")&&bn[0]==="pointerdown",Ht=si(s),De=s.ownerDocument||Gn,Gt=[0,0,0],Ot=[0,0,0],Yt=0,er=function(){return Yt=oi()},Ge=function(K,pe){return(S.event=K)&&d&&Iu(K.target,d)||pe&&He&&K.pointerType!=="touch"||Y&&Y(K,pe)},ie=function(){S._vx.reset(),S._vy.reset(),y.pause(),h&&h(S)},L=function(){var K=S.deltaX=Ko(Gt),pe=S.deltaY=Ko(Ot),F=Math.abs(K)>=r,V=Math.abs(pe)>=r;j&&(F||V)&&j(S,K,pe,Gt,Ot),F&&(R&&S.deltaX>0&&R(S),O&&S.deltaX<0&&O(S),M&&M(S),D&&S.deltaX<0!=Ee<0&&D(S),Ee=S.deltaX,Gt[0]=Gt[1]=Gt[2]=0),V&&(A&&S.deltaY>0&&A(S),C&&S.deltaY<0&&C(S),k&&k(S),$&&S.deltaY<0!=xt<0&&$(S),xt=S.deltaY,Ot[0]=Ot[1]=Ot[2]=0),(B||z)&&(q&&q(S),z&&(x&&z===1&&x(S),T&&T(S),z=0),B=!1),W&&!(W=!1)&&v&&v(S),N&&(xe(S),N=!1),P=0},Ce=function(K,pe,F){Gt[F]+=K,Ot[F]+=pe,S._vx.update(K),S._vy.update(pe),c?P||(P=requestAnimationFrame(L)):L()},ut=function(K,pe){$e&&!Q&&(S.axis=Q=Math.abs(K)>Math.abs(pe)?"x":"y",W=!0),Q!=="y"&&(Gt[2]+=K,S._vx.update(K,!0)),Q!=="x"&&(Ot[2]+=pe,S._vy.update(pe,!0)),c?P||(P=requestAnimationFrame(L)):L()},Vt=function(K){if(!Ge(K,1)){K=Ur(K,u);var pe=K.clientX,F=K.clientY,V=pe-S.x,X=F-S.y,Z=S.isDragging;S.x=pe,S.y=F,(Z||(V||X)&&(Math.abs(S.startX-pe)>=i||Math.abs(S.startY-F)>=i))&&(z||(z=Z?2:1),Z||(S.isDragging=!0),ut(V,X))}},te=S.onPress=function(ee){Ge(ee,1)||ee&&ee.button||(S.axis=Q=null,y.pause(),S.isPressed=!0,ee=Ur(ee),Ee=xt=0,S.startX=S.x=ee.clientX,S.startY=S.y=ee.clientY,S._vx.reset(),S._vy.reset(),St(re?s:De,bn[1],Vt,U,!0),S.deltaX=S.deltaY=0,b&&b(S))},ne=S.onRelease=function(ee){if(!Ge(ee,1)){kt(re?s:De,bn[1],Vt,!0);var K=!isNaN(S.y-S.startY),pe=S.isDragging,F=pe&&(Math.abs(S.x-S.startX)>3||Math.abs(S.y-S.startY)>3),V=Ur(ee);!F&&K&&(S._vx.reset(),S._vy.reset(),u&&Oe&&mt.delayedCall(.08,function(){if(oi()-Yt>300&&!ee.defaultPrevented){if(ee.target.click)ee.target.click();else if(De.createEvent){var X=De.createEvent("MouseEvents");X.initMouseEvent("click",!0,!0,Jt,1,V.screenX,V.screenY,V.clientX,V.clientY,!1,!1,!1,!1,0,null),ee.target.dispatchEvent(X)}}})),S.isDragging=S.isGesturing=S.isPressed=!1,h&&pe&&!re&&y.restart(!0),z&&L(),E&&pe&&E(S),w&&w(S,F)}},Ut=function(K){return K.touches&&K.touches.length>1&&(S.isGesturing=!0)&&fe(K,S.isDragging)},Ye=function(){return(S.isGesturing=!1)||_(S)},Fe=function(K){if(!Ge(K)){var pe=he(),F=we();Ce((pe-ct)*Le,(F-qt)*Le,1),ct=pe,qt=F,h&&y.restart(!0)}},Ve=function(K){if(!Ge(K)){K=Ur(K,u),xe&&(N=!0);var pe=(K.deltaMode===1?l:K.deltaMode===2?Jt.innerHeight:1)*g;Ce(K.deltaX*pe,K.deltaY*pe,0),h&&!re&&y.restart(!0)}},Tt=function(K){if(!Ge(K)){var pe=K.clientX,F=K.clientY,V=pe-S.x,X=F-S.y;S.x=pe,S.y=F,B=!0,h&&y.restart(!0),(V||X)&&ut(V,X)}},xn=function(K){S.event=K,G(S)},me=function(K){S.event=K,J(S)},Nn=function(K){return Ge(K)||Ur(K,u)&&Se(S)};y=S._dc=mt.delayedCall(m||.25,ie).pause(),S.deltaX=S.deltaY=0,S._vx=Ya(0,50,!0),S._vy=Ya(0,50,!0),S.scrollX=he,S.scrollY=we,S.isDragging=S.isGesturing=S.isPressed=!1,bl(this),S.enable=function(ee){return S.isEnabled||(St(Ht?De:s,"scroll",Ga),a.indexOf("scroll")>=0&&St(Ht?De:s,"scroll",Fe,U,ze),a.indexOf("wheel")>=0&&St(s,"wheel",Ve,U,ze),(a.indexOf("touch")>=0&&gl||a.indexOf("pointer")>=0)&&(St(s,bn[0],te,U,ze),St(De,bn[2],ne),St(De,bn[3],ne),Oe&&St(s,"click",er,!0,!0),Se&&St(s,"click",Nn),fe&&St(De,"gesturestart",Ut),_&&St(De,"gestureend",Ye),G&&St(s,ar+"enter",xn),J&&St(s,ar+"leave",me),q&&St(s,ar+"move",Tt)),S.isEnabled=!0,S.isDragging=S.isGesturing=S.isPressed=B=z=!1,S._vx.reset(),S._vy.reset(),ct=he(),qt=we(),ee&&ee.type&&te(ee),ue&&ue(S)),S},S.disable=function(){S.isEnabled&&(Pr.filter(function(ee){return ee!==S&&si(ee.target)}).length||kt(Ht?De:s,"scroll",Ga),S.isPressed&&(S._vx.reset(),S._vy.reset(),kt(re?s:De,bn[1],Vt,!0)),kt(Ht?De:s,"scroll",Fe,ze),kt(s,"wheel",Ve,ze),kt(s,bn[0],te,ze),kt(De,bn[2],ne),kt(De,bn[3],ne),kt(s,"click",er,!0),kt(s,"click",Nn),kt(De,"gesturestart",Ut),kt(De,"gestureend",Ye),kt(s,ar+"enter",xn),kt(s,ar+"leave",me),kt(s,ar+"move",Tt),S.isEnabled=S.isPressed=S.isDragging=!1,tt&&tt(S))},S.kill=S.revert=function(){S.disable();var ee=Pr.indexOf(S);ee>=0&&Pr.splice(ee,1),In===S&&(In=0)},Pr.push(S),re&&si(s)&&(In=S),S.enable(p)},Pu(o,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),o})();et.version="3.15.0";et.create=function(o){return new et(o)};et.register=wl;et.getAll=function(){return Pr.slice()};et.getById=function(o){return Pr.filter(function(e){return e.vars.id===o})[0]};vl()&&mt.registerPlugin(et);var H,Er,le,ke,Kt,ye,_o,oa,Ti,li,Qr,Ii,bt,fa,Va,Rt,Qo,Jo,Cr,Tl,ya,kl,Ct,Ua,Sl,El,jn,Xa,yo,Nr,wo,ci,$a,wa,Oi=1,vt=Date.now,Ta=vt(),gn=0,Jr=0,es=function(e,t,n){var r=$t(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},ts=function(e,t){return t&&(!$t(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Ou=function o(){return Jr&&requestAnimationFrame(o)},ns=function(){return fa=1},rs=function(){return fa=0},yn=function(e){return e},ei=function(e){return Math.round(e*1e5)/1e5||0},Cl=function(){return typeof window<"u"},Rl=function(){return H||Cl()&&(H=window.gsap)&&H.registerPlugin&&H},xr=function(e){return!!~_o.indexOf(e)},Ml=function(e){return(e==="Height"?wo:le["inner"+e])||Kt["client"+e]||ye["client"+e]},Pl=function(e){return Xn(e,"getBoundingClientRect")||(xr(e)?function(){return Ki.width=le.innerWidth,Ki.height=wo,Ki}:function(){return An(e)})},Du=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=Xn(e,"getBoundingClientRect"))?function(){return a()[r]}:function(){return(t?Ml(i):e["client"+i])||0}},zu=function(e,t){return!t||~En.indexOf(e)?Pl(e):function(){return Ki}},Sn=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n="scroll"+r)&&(a=Xn(e,n))?a()-Pl(e)()[i]:xr(e)?(Kt[n]||ye[n])-Ml(r):e[n]-e["offset"+r])},Di=function(e,t){for(var n=0;n<Cr.length;n+=3)(!t||~t.indexOf(Cr[n+1]))&&e(Cr[n],Cr[n+1],Cr[n+2])},$t=function(e){return typeof e=="string"},yt=function(e){return typeof e=="function"},ti=function(e){return typeof e=="number"},or=function(e){return typeof e=="object"},Xr=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},wr=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},Tr=Math.abs,Al="left",Il="top",To="right",ko="bottom",hr="width",mr="height",ui="Right",di="Left",fi="Top",pi="Bottom",it="padding",fn="margin",Hr="Width",So="Height",st="px",pn=function(e){return le.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Nu=function(e){var t=pn(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},is=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},An=function(e,t){var n=t&&pn(e)[Va]!=="matrix(1, 0, 0, 1, 0, 0)"&&H.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},sa=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Ol=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},Lu=function(e){return function(t){return H.utils.snap(Ol(e),t)}},Eo=function(e){var t=H.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,i){return r-i});return n?function(r,i,a){a===void 0&&(a=.001);var s;if(!i)return t(r);if(i>0){for(r-=a,s=0;s<n.length;s++)if(n[s]>=r)return n[s];return n[s-1]}else for(s=n.length,r+=a;s--;)if(n[s]<=r)return n[s];return n[0]}:function(r,i,a){a===void 0&&(a=.001);var s=t(r);return!i||Math.abs(s-r)<a||s-r<0==i<0?s:t(i<0?r-e:r+e)}},Fu=function(e){return function(t,n){return Eo(Ol(e))(t,n.direction)}},zi=function(e,t,n,r){return n.split(",").forEach(function(i){return e(t,i,r)})},pt=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},ft=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Ni=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},as={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Li={toggleActions:"play",anticipatePin:0},la={top:0,left:0,center:.5,bottom:1,right:1},Ui=function(e,t){if($t(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in la?la[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Fi=function(e,t,n,r,i,a,s,l){var c=i.startColor,u=i.endColor,h=i.fontSize,m=i.indent,d=i.fontWeight,g=ke.createElement("div"),p=xr(n)||Xn(n,"pinType")==="fixed",x=e.indexOf("scroller")!==-1,E=p?ye:n.tagName==="IFRAME"?n.contentDocument.body:n,T=e.indexOf("start")!==-1,b=T?c:u,w="border-color:"+b+";font-size:"+h+";color:"+b+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return w+="position:"+((x||l)&&p?"fixed;":"absolute;"),(x||l||!p)&&(w+=(r===lt?To:ko)+":"+(a+parseFloat(m))+"px;"),s&&(w+="box-sizing:border-box;text-align:left;width:"+s.offsetWidth+"px;"),g._isStart=T,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=w,g.innerText=t||t===0?e+"-"+t:e,E.children[0]?E.insertBefore(g,E.children[0]):E.appendChild(g),g._offset=g["offset"+r.op.d2],Xi(g,0,r,T),g},Xi=function(e,t,n,r){var i={display:"block"},a=n[r?"os2":"p2"],s=n[r?"p2":"os2"];e._isFlipped=r,i[n.a+"Percent"]=r?-100:0,i[n.a]=r?"1px":0,i["border"+a+Hr]=1,i["border"+s+Hr]=0,i[n.p]=t+"px",H.set(e,i)},oe=[],Za={},ki,os=function(){return vt()-gn>34&&(ki||(ki=requestAnimationFrame(On)))},kr=function(){(!Ct||!Ct.isPressed||Ct.startX>ye.clientWidth)&&(ce.cache++,Ct?ki||(ki=requestAnimationFrame(On)):On(),gn||vr("scrollStart"),gn=vt())},ka=function(){El=le.innerWidth,Sl=le.innerHeight},ni=function(e){ce.cache++,(e===!0||!bt&&!kl&&!ke.fullscreenElement&&!ke.webkitFullscreenElement&&(!Ua||El!==le.innerWidth||Math.abs(le.innerHeight-Sl)>le.innerHeight*.25))&&oa.restart(!0)},br={},ju=[],Dl=function o(){return ft(ae,"scrollEnd",o)||lr(!0)},vr=function(e){return br[e]&&br[e].map(function(t){return t()})||ju},Xt=[],zl=function(e){for(var t=0;t<Xt.length;t+=5)(!e||Xt[t+4]&&Xt[t+4].query===e)&&(Xt[t].style.cssText=Xt[t+1],Xt[t].getBBox&&Xt[t].setAttribute("transform",Xt[t+2]||""),Xt[t+3].uncache=1)},Nl=function(){return ce.forEach(function(e){return yt(e)&&++e.cacheID&&(e.rec=e())})},Co=function(e,t){var n;for(Rt=0;Rt<oe.length;Rt++)n=oe[Rt],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));ci=!0,t&&zl(t),t||vr("revert")},Ll=function(e,t){ce.cache++,(t||!Mt)&&ce.forEach(function(n){return yt(n)&&n.cacheID++&&(n.rec=0)}),$t(e)&&(le.history.scrollRestoration=yo=e)},Mt,gr=0,ss,Bu=function(){if(ss!==gr){var e=ss=gr;requestAnimationFrame(function(){return e===gr&&lr(!0)})}},Fl=function(){ye.appendChild(Nr),wo=!Ct&&Nr.offsetHeight||le.innerHeight,ye.removeChild(Nr)},ls=function(e){return Ti(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},lr=function(e,t){if(Kt=ke.documentElement,ye=ke.body,_o=[le,ke,Kt,ye],gn&&!e&&!ci){pt(ae,"scrollEnd",Dl);return}Fl(),Mt=ae.isRefreshing=!0,ci||Nl();var n=vr("refreshInit");Tl&&ae.sort(),t||Co(),ce.forEach(function(r){yt(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),oe.slice(0).forEach(function(r){return r.refresh()}),ci=!1,oe.forEach(function(r){if(r._subPinOffset&&r.pin){var i=r.vars.horizontal?"offsetWidth":"offsetHeight",a=r.pin[i];r.revert(!0,1),r.adjustPinSpacing(r.pin[i]-a),r.refresh()}}),$a=1,ls(!0),oe.forEach(function(r){var i=Sn(r.scroller,r._dir),a=r.vars.end==="max"||r._endClamp&&r.end>i,s=r._startClamp&&r.start>=i;(a||s)&&r.setPositions(s?i-1:r.start,a?Math.max(s?i:r.start+1,i):r.end,!0)}),ls(!1),$a=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),ce.forEach(function(r){yt(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),Ll(yo,1),oa.pause(),gr++,Mt=2,On(2),oe.forEach(function(r){return yt(r.vars.onRefresh)&&r.vars.onRefresh(r)}),Mt=ae.isRefreshing=!1,vr("refresh")},Ka=0,$i=1,hi,On=function(e){if(e===2||!Mt&&!ci){ae.isUpdating=!0,hi&&hi.update(0);var t=oe.length,n=vt(),r=n-Ta>=50,i=t&&oe[0].scroll();if($i=Ka>i?-1:1,Mt||(Ka=i),r&&(gn&&!fa&&n-gn>200&&(gn=0,vr("scrollEnd")),Qr=Ta,Ta=n),$i<0){for(Rt=t;Rt-- >0;)oe[Rt]&&oe[Rt].update(0,r);$i=1}else for(Rt=0;Rt<t;Rt++)oe[Rt]&&oe[Rt].update(0,r);ae.isUpdating=!1}ki=0},Qa=[Al,Il,ko,To,fn+pi,fn+ui,fn+fi,fn+di,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Zi=Qa.concat([hr,mr,"boxSizing","max"+Hr,"max"+So,"position",fn,it,it+fi,it+ui,it+pi,it+di]),Wu=function(e,t,n){Lr(n);var r=e._gsap;if(r.spacerIsNative)Lr(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},Sa=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=Qa.length,a=t.style,s=e.style,l;i--;)l=Qa[i],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),s[ko]=s[To]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[hr]=sa(e,Pt)+st,a[mr]=sa(e,lt)+st,a[it]=s[fn]=s[Il]=s[Al]="0",Lr(r),s[hr]=s["max"+Hr]=n[hr],s[mr]=s["max"+So]=n[mr],s[it]=n[it],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},qu=/([A-Z])/g,Lr=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||H.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(qu,"-$1").toLowerCase())}},ji=function(e){for(var t=Zi.length,n=e.style,r=[],i=0;i<t;i++)r.push(Zi[i],n[Zi[i]]);return r.t=e,r},Hu=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,s;a<i;a+=2)s=e[a],r.push(s,s in t?t[s]:e[a+1]);return r.t=e.t,r},Ki={left:0,top:0},cs=function(e,t,n,r,i,a,s,l,c,u,h,m,d,g){yt(e)&&(e=e(l)),$t(e)&&e.substr(0,3)==="max"&&(e=m+(e.charAt(4)==="="?Ui("0"+e.substr(3),n):0));var p=d?d.time():0,x,E,T;if(d&&d.seek(0),isNaN(e)||(e=+e),ti(e))d&&(e=H.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,m,e)),s&&Xi(s,n,r,!0);else{yt(t)&&(t=t(l));var b=(e||"0").split(" "),w,R,O,C;T=zt(t,l)||ye,w=An(T)||{},(!w||!w.left&&!w.top)&&pn(T).display==="none"&&(C=T.style.display,T.style.display="block",w=An(T),C?T.style.display=C:T.style.removeProperty("display")),R=Ui(b[0],w[r.d]),O=Ui(b[1]||"0",n),e=w[r.p]-c[r.p]-u+R+i-O,s&&Xi(s,O,r,n-O<20||s._isStart&&O>20),n-=n-O}if(g&&(l[g]=e||-.001,e<0&&(e=0)),a){var A=e+n,M=a._isStart;x="scroll"+r.d2,Xi(a,A,r,M&&A>20||!M&&(h?Math.max(ye[x],Kt[x]):a.parentNode[x])<=A+1),h&&(c=An(s),h&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+st))}return d&&T&&(x=An(T),d.seek(m),E=An(T),d._caScrollDist=x[r.p]-E[r.p],e=e/d._caScrollDist*m),d&&d.seek(p),d?e:Math.round(e)},Gu=/(webkit|moz|length|cssText|inset)/i,us=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,s;if(t===ye){e._stOrig=i.cssText,s=pn(e);for(a in s)!+a&&!Gu.test(a)&&s[a]&&typeof i[a]=="string"&&a!=="0"&&(i[a]=s[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;H.core.getCache(e).uncache=1,t.appendChild(e)}},jl=function(e,t,n){var r=t,i=r;return function(a){var s=Math.round(e());return s!==r&&s!==i&&Math.abs(s-r)>3&&Math.abs(s-i)>3&&(a=s,n&&n()),i=r,r=Math.round(a),r}},Bi=function(e,t,n){var r={};r[t.p]="+="+n,H.set(e,r)},ds=function(e,t){var n=Qn(e,t),r="_scroll"+t.p2,i=function a(s,l,c,u,h){var m=a.tween,d=l.onComplete,g={};c=c||n();var p=jl(n,c,function(){m.kill(),a.tween=0});return h=u&&h||0,u=u||s-c,m&&m.kill(),l[r]=s,l.inherit=!1,l.modifiers=g,g[r]=function(){return p(c+u*m.ratio+h*m.ratio*m.ratio)},l.onUpdate=function(){ce.cache++,a.tween&&On()},l.onComplete=function(){a.tween=0,d&&d.call(m)},m=a.tween=H.to(e,l),m};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},pt(e,"wheel",n.wheelHandler),ae.isTouch&&pt(e,"touchmove",n.wheelHandler),i},ae=(function(){function o(t,n){Er||o.register(H)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Xa(this),this.init(t,n)}var e=o.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Jr){this.update=this.refresh=this.kill=yn;return}n=is($t(n)||ti(n)||n.nodeType?{trigger:n}:n,Li);var i=n,a=i.onUpdate,s=i.toggleClass,l=i.id,c=i.onToggle,u=i.onRefresh,h=i.scrub,m=i.trigger,d=i.pin,g=i.pinSpacing,p=i.invalidateOnRefresh,x=i.anticipatePin,E=i.onScrubComplete,T=i.onSnapComplete,b=i.once,w=i.snap,R=i.pinReparent,O=i.pinSpacer,C=i.containerAnimation,A=i.fastScrollEnd,M=i.preventOverlaps,k=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Pt:lt,j=!h&&h!==0,D=zt(n.scroller||le),$=H.core.getCache(D),G=xr(D),J=("pinType"in n?n.pinType:Xn(D,"pinType")||G&&"fixed")==="fixed",q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],Y=j&&n.toggleActions.split(" "),re="markers"in n?n.markers:Li.markers,fe=G?0:parseFloat(pn(D)["border"+k.p2+Hr])||0,_=this,xe=n.onRefreshInit&&function(){return n.onRefreshInit(_)},ue=Du(D,G,k),tt=zu(D,G),Se=0,Le=0,ze=0,Oe=Qn(D,k),$e,v,P,y,z,B,N,W,Q,S,Ee,xt,U,he,we,ct,qt,He,Ht,De,Gt,Ot,Yt,er,Ge,ie,L,Ce,ut,Vt,te,ne,Ut,Ye,Fe,Ve,Tt,xn,me;if(_._startClamp=_._endClamp=!1,_._dir=k,x*=45,_.scroller=D,_.scroll=C?C.time.bind(C):Oe,y=Oe(),_.vars=n,r=r||n.animation,"refreshPriority"in n&&(Tl=1,n.refreshPriority===-9999&&(hi=_)),$.tweenScroll=$.tweenScroll||{top:ds(D,lt),left:ds(D,Pt)},_.tweenTo=$e=$.tweenScroll[k.p],_.scrubDuration=function(F){Ut=ti(F)&&F,Ut?ne?ne.duration(F):ne=H.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Ut,paused:!0,onComplete:function(){return E&&E(_)}}):(ne&&ne.progress(1).kill(),ne=0)},r&&(r.vars.lazy=!1,r._initted&&!_.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),_.animation=r.pause(),r.scrollTrigger=_,_.scrubDuration(h),Vt=0,l||(l=r.vars.id)),w&&((!or(w)||w.push)&&(w={snapTo:w}),"scrollBehavior"in ye.style&&H.set(G?[ye,Kt]:D,{scrollBehavior:"auto"}),ce.forEach(function(F){return yt(F)&&F.target===(G?ke.scrollingElement||Kt:D)&&(F.smooth=!1)}),P=yt(w.snapTo)?w.snapTo:w.snapTo==="labels"?Lu(r):w.snapTo==="labelsDirectional"?Fu(r):w.directional!==!1?function(F,V){return Eo(w.snapTo)(F,vt()-Le<500?0:V.direction)}:H.utils.snap(w.snapTo),Ye=w.duration||{min:.1,max:2},Ye=or(Ye)?li(Ye.min,Ye.max):li(Ye,Ye),Fe=H.delayedCall(w.delay||Ut/2||.1,function(){var F=Oe(),V=vt()-Le<500,X=$e.tween;if((V||Math.abs(_.getVelocity())<10)&&!X&&!fa&&Se!==F){var Z=(F-B)/he,je=r&&!j?r.totalProgress():Z,se=V?0:(je-te)/(vt()-Qr)*1e3||0,Re=H.utils.clamp(-Z,1-Z,Tr(se/2)*se/.185),Ue=Z+(w.inertia===!1?0:Re),Me,be,ve=w,ot=ve.onStart,Ie=ve.onInterrupt,Ze=ve.onComplete;if(Me=P(Ue,_),ti(Me)||(Me=Ue),be=Math.max(0,Math.round(B+Me*he)),F<=N&&F>=B&&be!==F){if(X&&!X._initted&&X.data<=Tr(be-F))return;w.inertia===!1&&(Re=Me-Z),$e(be,{duration:Ye(Tr(Math.max(Tr(Ue-je),Tr(Me-je))*.185/se/.05||0)),ease:w.ease||"power3",data:Tr(be-F),onInterrupt:function(){return Fe.restart(!0)&&Ie&&wr(_,Ie)},onComplete:function(){_.update(),Se=Oe(),r&&!j&&(ne?ne.resetTo("totalProgress",Me,r._tTime/r._tDur):r.progress(Me)),Vt=te=r&&!j?r.totalProgress():_.progress,T&&T(_),Ze&&wr(_,Ze)}},F,Re*he,be-F-Re*he),ot&&wr(_,ot,$e.tween)}}else _.isActive&&Se!==F&&Fe.restart(!0)}).pause()),l&&(Za[l]=_),m=_.trigger=zt(m||d!==!0&&d),me=m&&m._gsap&&m._gsap.stRevert,me&&(me=me(_)),d=d===!0?m:zt(d),$t(s)&&(s={targets:m,className:s}),d&&(g===!1||g===fn||(g=!g&&d.parentNode&&d.parentNode.style&&pn(d.parentNode).display==="flex"?!1:it),_.pin=d,v=H.core.getCache(d),v.spacer?we=v.pinState:(O&&(O=zt(O),O&&!O.nodeType&&(O=O.current||O.nativeElement),v.spacerIsNative=!!O,O&&(v.spacerState=ji(O))),v.spacer=He=O||ke.createElement("div"),He.classList.add("pin-spacer"),l&&He.classList.add("pin-spacer-"+l),v.pinState=we=ji(d)),n.force3D!==!1&&H.set(d,{force3D:!0}),_.spacer=He=v.spacer,ut=pn(d),er=ut[g+k.os2],De=H.getProperty(d),Gt=H.quickSetter(d,k.a,st),Sa(d,He,ut),qt=ji(d)),re){xt=or(re)?is(re,as):as,S=Fi("scroller-start",l,D,k,xt,0),Ee=Fi("scroller-end",l,D,k,xt,0,S),Ht=S["offset"+k.op.d2];var Nn=zt(Xn(D,"content")||D);W=this.markerStart=Fi("start",l,Nn,k,xt,Ht,0,C),Q=this.markerEnd=Fi("end",l,Nn,k,xt,Ht,0,C),C&&(xn=H.quickSetter([W,Q],k.a,st)),!J&&!(En.length&&Xn(D,"fixedMarkers")===!0)&&(Nu(G?ye:D),H.set([S,Ee],{force3D:!0}),ie=H.quickSetter(S,k.a,st),Ce=H.quickSetter(Ee,k.a,st))}if(C){var ee=C.vars.onUpdate,K=C.vars.onUpdateParams;C.eventCallback("onUpdate",function(){_.update(0,0,1),ee&&ee.apply(C,K||[])})}if(_.previous=function(){return oe[oe.indexOf(_)-1]},_.next=function(){return oe[oe.indexOf(_)+1]},_.revert=function(F,V){if(!V)return _.kill(!0);var X=F!==!1||!_.enabled,Z=bt;X!==_.isReverted&&(X&&(Ve=Math.max(Oe(),_.scroll.rec||0),ze=_.progress,Tt=r&&r.progress()),W&&[W,Q,S,Ee].forEach(function(je){return je.style.display=X?"none":"block"}),X&&(bt=_,_.update(X)),d&&(!R||!_.isActive)&&(X?Wu(d,He,we):Sa(d,He,pn(d),Ge)),X||_.update(X),bt=Z,_.isReverted=X)},_.refresh=function(F,V,X,Z){if(!((bt||!_.enabled)&&!V)){if(d&&F&&gn){pt(o,"scrollEnd",Dl);return}!Mt&&xe&&xe(_),bt=_,$e.tween&&!X&&($e.tween.kill(),$e.tween=0),ne&&ne.pause(),p&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(vn){return vn.vars.immediateRender&&vn.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),_.isReverted||_.revert(!0,!0),_._subPinOffset=!1;var je=ue(),se=tt(),Re=C?C.duration():Sn(D,k),Ue=he<=.01||!he,Me=0,be=Z||0,ve=or(X)?X.end:n.end,ot=n.endTrigger||m,Ie=or(X)?X.start:n.start||(n.start===0||!m?0:d?"0 0":"0 100%"),Ze=_.pinnedContainer=n.pinnedContainer&&zt(n.pinnedContainer,_),_e=m&&Math.max(0,oe.indexOf(_))||0,Te=_e,ge,nt,on,Dt,dt,Ke,sn,Yr,Ci,Rn,ln,cn,Ln;for(re&&or(X)&&(cn=H.getProperty(S,k.p),Ln=H.getProperty(Ee,k.p));Te-- >0;)Ke=oe[Te],Ke.end||Ke.refresh(0,1)||(bt=_),sn=Ke.pin,sn&&(sn===m||sn===d||sn===Ze)&&!Ke.isReverted&&(Rn||(Rn=[]),Rn.unshift(Ke),Ke.revert(!0,!0)),Ke!==oe[Te]&&(_e--,Te--);for(yt(Ie)&&(Ie=Ie(_)),Ie=es(Ie,"start",_),B=cs(Ie,m,je,k,Oe(),W,S,_,se,fe,J,Re,C,_._startClamp&&"_startClamp")||(d?-.001:0),yt(ve)&&(ve=ve(_)),$t(ve)&&!ve.indexOf("+=")&&(~ve.indexOf(" ")?ve=($t(Ie)?Ie.split(" ")[0]:"")+ve:(Me=Ui(ve.substr(2),je),ve=$t(Ie)?Ie:(C?H.utils.mapRange(0,C.duration(),C.scrollTrigger.start,C.scrollTrigger.end,B):B)+Me,ot=m)),ve=es(ve,"end",_),N=Math.max(B,cs(ve||(ot?"100% 0":Re),ot,je,k,Oe()+Me,Q,Ee,_,se,fe,J,Re,C,_._endClamp&&"_endClamp"))||-.001,Me=0,Te=_e;Te--;)Ke=oe[Te]||{},sn=Ke.pin,sn&&Ke.start-Ke._pinPush<=B&&!C&&Ke.end>0&&(ge=Ke.end-(_._startClamp?Math.max(0,Ke.start):Ke.start),(sn===m&&Ke.start-Ke._pinPush<B||sn===Ze)&&isNaN(Ie)&&(Me+=ge*(1-Ke.progress)),sn===d&&(be+=ge));if(B+=Me,N+=Me,_._startClamp&&(_._startClamp+=Me),_._endClamp&&!Mt&&(_._endClamp=N||-.001,N=Math.min(N,Sn(D,k))),he=N-B||(B-=.01)&&.001,Ue&&(ze=H.utils.clamp(0,1,H.utils.normalize(B,N,Ve))),_._pinPush=be,W&&Me&&(ge={},ge[k.a]="+="+Me,Ze&&(ge[k.p]="-="+Oe()),H.set([W,Q],ge)),d&&!($a&&_.end>=Sn(D,k)))ge=pn(d),Dt=k===lt,on=Oe(),Ot=parseFloat(De(k.a))+be,!Re&&N>1&&(ln=(G?ke.scrollingElement||Kt:D).style,ln={style:ln,value:ln["overflow"+k.a.toUpperCase()]},G&&pn(ye)["overflow"+k.a.toUpperCase()]!=="scroll"&&(ln.style["overflow"+k.a.toUpperCase()]="scroll")),Sa(d,He,ge),qt=ji(d),nt=An(d,!0),Yr=J&&Qn(D,Dt?Pt:lt)(),g?(Ge=[g+k.os2,he+be+st],Ge.t=He,Te=g===it?sa(d,k)+he+be:0,Te&&(Ge.push(k.d,Te+st),He.style.flexBasis!=="auto"&&(He.style.flexBasis=Te+st)),Lr(Ge),Ze&&oe.forEach(function(vn){vn.pin===Ze&&vn.vars.pinSpacing!==!1&&(vn._subPinOffset=!0)}),J&&Oe(Ve)):(Te=sa(d,k),Te&&He.style.flexBasis!=="auto"&&(He.style.flexBasis=Te+st)),J&&(dt={top:nt.top+(Dt?on-B:Yr)+st,left:nt.left+(Dt?Yr:on-B)+st,boxSizing:"border-box",position:"fixed"},dt[hr]=dt["max"+Hr]=Math.ceil(nt.width)+st,dt[mr]=dt["max"+So]=Math.ceil(nt.height)+st,dt[fn]=dt[fn+fi]=dt[fn+ui]=dt[fn+pi]=dt[fn+di]="0",dt[it]=ge[it],dt[it+fi]=ge[it+fi],dt[it+ui]=ge[it+ui],dt[it+pi]=ge[it+pi],dt[it+di]=ge[it+di],ct=Hu(we,dt,R),Mt&&Oe(0)),r?(Ci=r._initted,ya(1),r.render(r.duration(),!0,!0),Yt=De(k.a)-Ot+he+be,L=Math.abs(he-Yt)>1,J&&L&&ct.splice(ct.length-2,2),r.render(0,!0,!0),Ci||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),ya(0)):Yt=he,ln&&(ln.value?ln.style["overflow"+k.a.toUpperCase()]=ln.value:ln.style.removeProperty("overflow-"+k.a));else if(m&&Oe()&&!C)for(nt=m.parentNode;nt&&nt!==ye;)nt._pinOffset&&(B-=nt._pinOffset,N-=nt._pinOffset),nt=nt.parentNode;Rn&&Rn.forEach(function(vn){return vn.revert(!1,!0)}),_.start=B,_.end=N,y=z=Mt?Ve:Oe(),!C&&!Mt&&(y<Ve&&Oe(Ve),_.scroll.rec=0),_.revert(!1,!0),Le=vt(),Fe&&(Se=-1,Fe.restart(!0)),bt=0,r&&j&&(r._initted||Tt)&&r.progress()!==Tt&&r.progress(Tt||0,!0).render(r.time(),!0,!0),(Ue||ze!==_.progress||C||p||r&&!r._initted)&&(r&&!j&&(r._initted||ze||r.vars.immediateRender!==!1)&&r.totalProgress(C&&B<-.001&&!ze?H.utils.normalize(B,N,0):ze,!0),_.progress=Ue||(y-B)/he===ze?0:ze),d&&g&&(He._pinOffset=Math.round(_.progress*Yt)),ne&&ne.invalidate(),isNaN(cn)||(cn-=H.getProperty(S,k.p),Ln-=H.getProperty(Ee,k.p),Bi(S,k,cn),Bi(W,k,cn-(Z||0)),Bi(Ee,k,Ln),Bi(Q,k,Ln-(Z||0))),Ue&&!Mt&&_.update(),u&&!Mt&&!U&&(U=!0,u(_),U=!1)}},_.getVelocity=function(){return(Oe()-z)/(vt()-Qr)*1e3||0},_.endAnimation=function(){Xr(_.callbackAnimation),r&&(ne?ne.progress(1):r.paused()?j||Xr(r,_.direction<0,1):Xr(r,r.reversed()))},_.labelToScroll=function(F){return r&&r.labels&&(B||_.refresh()||B)+r.labels[F]/r.duration()*he||0},_.getTrailing=function(F){var V=oe.indexOf(_),X=_.direction>0?oe.slice(0,V).reverse():oe.slice(V+1);return($t(F)?X.filter(function(Z){return Z.vars.preventOverlaps===F}):X).filter(function(Z){return _.direction>0?Z.end<=B:Z.start>=N})},_.update=function(F,V,X){if(!(C&&!X&&!F)){var Z=Mt===!0?Ve:_.scroll(),je=F?0:(Z-B)/he,se=je<0?0:je>1?1:je||0,Re=_.progress,Ue,Me,be,ve,ot,Ie,Ze,_e;if(V&&(z=y,y=C?Oe():Z,w&&(te=Vt,Vt=r&&!j?r.totalProgress():se)),x&&d&&!bt&&!Oi&&gn&&(!se&&B<Z+(Z-z)/(vt()-Qr)*x?se=1e-4:se===1&&N>Z+(Z-z)/(vt()-Qr)*x&&(se=.9999)),se!==Re&&_.enabled){if(Ue=_.isActive=!!se&&se<1,Me=!!Re&&Re<1,Ie=Ue!==Me,ot=Ie||!!se!=!!Re,_.direction=se>Re?1:-1,_.progress=se,ot&&!bt&&(be=se&&!Re?0:se===1?1:Re===1?2:3,j&&(ve=!Ie&&Y[be+1]!=="none"&&Y[be+1]||Y[be],_e=r&&(ve==="complete"||ve==="reset"||ve in r))),M&&(Ie||_e)&&(_e||h||!r)&&(yt(M)?M(_):_.getTrailing(M).forEach(function(on){return on.endAnimation()})),j||(ne&&!bt&&!Oi?(ne._dp._time-ne._start!==ne._time&&ne.render(ne._dp._time-ne._start),ne.resetTo?ne.resetTo("totalProgress",se,r._tTime/r._tDur):(ne.vars.totalProgress=se,ne.invalidate().restart())):r&&r.totalProgress(se,!!(bt&&(Le||F)))),d){if(F&&g&&(He.style[g+k.os2]=er),!J)Gt(ei(Ot+Yt*se));else if(ot){if(Ze=!F&&se>Re&&N+1>Z&&Z+1>=Sn(D,k),R)if(!F&&(Ue||Ze)){var Te=An(d,!0),ge=Z-B;us(d,ye,Te.top+(k===lt?ge:0)+st,Te.left+(k===lt?0:ge)+st)}else us(d,He);Lr(Ue||Ze?ct:qt),L&&se<1&&Ue||Gt(Ot+(se===1&&!Ze?Yt:0))}}w&&!$e.tween&&!bt&&!Oi&&Fe.restart(!0),s&&(Ie||b&&se&&(se<1||!wa))&&Ti(s.targets).forEach(function(on){return on.classList[Ue||b?"add":"remove"](s.className)}),a&&!j&&!F&&a(_),ot&&!bt?(j&&(_e&&(ve==="complete"?r.pause().totalProgress(1):ve==="reset"?r.restart(!0).pause():ve==="restart"?r.restart(!0):r[ve]()),a&&a(_)),(Ie||!wa)&&(c&&Ie&&wr(_,c),q[be]&&wr(_,q[be]),b&&(se===1?_.kill(!1,1):q[be]=0),Ie||(be=se===1?1:3,q[be]&&wr(_,q[be]))),A&&!Ue&&Math.abs(_.getVelocity())>(ti(A)?A:2500)&&(Xr(_.callbackAnimation),ne?ne.progress(1):Xr(r,ve==="reverse"?1:!se,1))):j&&a&&!bt&&a(_)}if(Ce){var nt=C?Z/C.duration()*(C._caScrollDist||0):Z;ie(nt+(S._isFlipped?1:0)),Ce(nt)}xn&&xn(-Z/C.duration()*(C._caScrollDist||0))}},_.enable=function(F,V){_.enabled||(_.enabled=!0,pt(D,"resize",ni),G||pt(D,"scroll",kr),xe&&pt(o,"refreshInit",xe),F!==!1&&(_.progress=ze=0,y=z=Se=Oe()),V!==!1&&_.refresh())},_.getTween=function(F){return F&&$e?$e.tween:ne},_.setPositions=function(F,V,X,Z){if(C){var je=C.scrollTrigger,se=C.duration(),Re=je.end-je.start;F=je.start+Re*F/se,V=je.start+Re*V/se}_.refresh(!1,!1,{start:ts(F,X&&!!_._startClamp),end:ts(V,X&&!!_._endClamp)},Z),_.update()},_.adjustPinSpacing=function(F){if(Ge&&F){var V=Ge.indexOf(k.d)+1;Ge[V]=parseFloat(Ge[V])+F+st,Ge[1]=parseFloat(Ge[1])+F+st,Lr(Ge)}},_.disable=function(F,V){if(F!==!1&&_.revert(!0,!0),_.enabled&&(_.enabled=_.isActive=!1,V||ne&&ne.pause(),Ve=0,v&&(v.uncache=1),xe&&ft(o,"refreshInit",xe),Fe&&(Fe.pause(),$e.tween&&$e.tween.kill()&&($e.tween=0)),!G)){for(var X=oe.length;X--;)if(oe[X].scroller===D&&oe[X]!==_)return;ft(D,"resize",ni),G||ft(D,"scroll",kr)}},_.kill=function(F,V){_.disable(F,V),ne&&!V&&ne.kill(),l&&delete Za[l];var X=oe.indexOf(_);X>=0&&oe.splice(X,1),X===Rt&&$i>0&&Rt--,X=0,oe.forEach(function(Z){return Z.scroller===_.scroller&&(X=1)}),X||Mt||(_.scroll.rec=0),r&&(r.scrollTrigger=null,F&&r.revert({kill:!1}),V||r.kill()),W&&[W,Q,S,Ee].forEach(function(Z){return Z.parentNode&&Z.parentNode.removeChild(Z)}),hi===_&&(hi=0),d&&(v&&(v.uncache=1),X=0,oe.forEach(function(Z){return Z.pin===d&&X++}),X||(v.spacer=0)),n.onKill&&n.onKill(_)},oe.push(_),_.enable(!1,!1),me&&me(_),r&&r.add&&!he){var pe=_.update;_.update=function(){_.update=pe,ce.cache++,B||N||_.refresh()},H.delayedCall(.01,_.update),he=.01,B=N=0}else _.refresh();d&&Bu()},o.register=function(n){return Er||(H=n||Rl(),Cl()&&window.document&&o.enable(),Er=Jr),Er},o.defaults=function(n){if(n)for(var r in n)Li[r]=n[r];return Li},o.disable=function(n,r){Jr=0,oe.forEach(function(a){return a[r?"kill":"disable"](n)}),ft(le,"wheel",kr),ft(ke,"scroll",kr),clearInterval(Ii),ft(ke,"touchcancel",yn),ft(ye,"touchstart",yn),zi(ft,ke,"pointerdown,touchstart,mousedown",ns),zi(ft,ke,"pointerup,touchend,mouseup",rs),oa.kill(),Di(ft);for(var i=0;i<ce.length;i+=3)Ni(ft,ce[i],ce[i+1]),Ni(ft,ce[i],ce[i+2])},o.enable=function(){if(le=window,ke=document,Kt=ke.documentElement,ye=ke.body,H){if(Ti=H.utils.toArray,li=H.utils.clamp,Xa=H.core.context||yn,ya=H.core.suppressOverwrites||yn,yo=le.history.scrollRestoration||"auto",Ka=le.pageYOffset||0,H.core.globals("ScrollTrigger",o),ye){Jr=1,Nr=document.createElement("div"),Nr.style.height="100vh",Nr.style.position="absolute",Fl(),Ou(),et.register(H),o.isTouch=et.isTouch,jn=et.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Ua=et.isTouch===1,pt(le,"wheel",kr),_o=[le,ke,Kt,ye],H.matchMedia?(o.matchMedia=function(u){var h=H.matchMedia(),m;for(m in u)h.add(m,u[m]);return h},H.addEventListener("matchMediaInit",function(){Nl(),Co()}),H.addEventListener("matchMediaRevert",function(){return zl()}),H.addEventListener("matchMedia",function(){lr(0,1),vr("matchMedia")}),H.matchMedia().add("(orientation: portrait)",function(){return ka(),ka})):console.warn("Requires GSAP 3.11.0 or later"),ka(),pt(ke,"scroll",kr);var n=ye.hasAttribute("style"),r=ye.style,i=r.borderTopStyle,a=H.core.Animation.prototype,s,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",s=An(ye),lt.m=Math.round(s.top+lt.sc())||0,Pt.m=Math.round(s.left+Pt.sc())||0,i?r.borderTopStyle=i:r.removeProperty("border-top-style"),n||(ye.setAttribute("style",""),ye.removeAttribute("style")),Ii=setInterval(os,250),H.delayedCall(.5,function(){return Oi=0}),pt(ke,"touchcancel",yn),pt(ye,"touchstart",yn),zi(pt,ke,"pointerdown,touchstart,mousedown",ns),zi(pt,ke,"pointerup,touchend,mouseup",rs),Va=H.utils.checkPrefix("transform"),Zi.push(Va),Er=vt(),oa=H.delayedCall(.2,lr).pause(),Cr=[ke,"visibilitychange",function(){var u=le.innerWidth,h=le.innerHeight;ke.hidden?(Qo=u,Jo=h):(Qo!==u||Jo!==h)&&ni()},ke,"DOMContentLoaded",lr,le,"load",lr,le,"resize",ni],Di(pt),oe.forEach(function(u){return u.enable(0,1)}),l=0;l<ce.length;l+=3)Ni(ft,ce[l],ce[l+1]),Ni(ft,ce[l],ce[l+2])}else if(ke){var c=function u(){o.enable(),ke.removeEventListener("DOMContentLoaded",u)};ke.addEventListener("DOMContentLoaded",c)}}},o.config=function(n){"limitCallbacks"in n&&(wa=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(Ii)||(Ii=r)&&setInterval(os,r),"ignoreMobileResize"in n&&(Ua=o.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Di(ft)||Di(pt,n.autoRefreshEvents||"none"),kl=(n.autoRefreshEvents+"").indexOf("resize")===-1)},o.scrollerProxy=function(n,r){var i=zt(n),a=ce.indexOf(i),s=xr(i);~a&&ce.splice(a,s?6:2),r&&(s?En.unshift(le,r,ye,r,Kt,r):En.unshift(i,r))},o.clearMatchMedia=function(n){oe.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},o.isInViewport=function(n,r,i){var a=($t(n)?zt(n):n).getBoundingClientRect(),s=a[i?hr:mr]*r||0;return i?a.right-s>0&&a.left+s<le.innerWidth:a.bottom-s>0&&a.top+s<le.innerHeight},o.positionInViewport=function(n,r,i){$t(n)&&(n=zt(n));var a=n.getBoundingClientRect(),s=a[i?hr:mr],l=r==null?s/2:r in la?la[r]*s:~r.indexOf("%")?parseFloat(r)*s/100:parseFloat(r)||0;return i?(a.left+l)/le.innerWidth:(a.top+l)/le.innerHeight},o.killAll=function(n){if(oe.slice(0).forEach(function(i){return i.vars.id!=="ScrollSmoother"&&i.kill()}),n!==!0){var r=br.killAll||[];br={},r.forEach(function(i){return i()})}},o})();ae.version="3.15.0";ae.saveStyles=function(o){return o?Ti(o).forEach(function(e){if(e&&e.style){var t=Xt.indexOf(e);t>=0&&Xt.splice(t,5),Xt.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),H.core.getCache(e),Xa())}}):Xt};ae.revert=function(o,e){return Co(!o,e)};ae.create=function(o,e){return new ae(o,e)};ae.refresh=function(o){return o?ni(!0):(Er||ae.register())&&lr(!0)};ae.update=function(o){return++ce.cache&&On(o===!0?2:0)};ae.clearScrollMemory=Ll;ae.maxScroll=function(o,e){return Sn(o,e?Pt:lt)};ae.getScrollFunc=function(o,e){return Qn(zt(o),e?Pt:lt)};ae.getById=function(o){return Za[o]};ae.getAll=function(){return oe.filter(function(o){return o.vars.id!=="ScrollSmoother"})};ae.isScrolling=function(){return!!gn};ae.snapDirectional=Eo;ae.addEventListener=function(o,e){var t=br[o]||(br[o]=[]);~t.indexOf(e)||t.push(e)};ae.removeEventListener=function(o,e){var t=br[o],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};ae.batch=function(o,e){var t=[],n={},r=e.interval||.016,i=e.batchMax||1e9,a=function(c,u){var h=[],m=[],d=H.delayedCall(r,function(){u(h,m),h=[],m=[]}).pause();return function(g){h.length||d.restart(!0),h.push(g.trigger),m.push(g),i<=h.length&&d.progress(1)}},s;for(s in e)n[s]=s.substr(0,2)==="on"&&yt(e[s])&&s!=="onRefreshInit"?a(s,e[s]):e[s];return yt(i)&&(i=i(),pt(ae,"refresh",function(){return i=e.batchMax()})),Ti(o).forEach(function(l){var c={};for(s in n)c[s]=n[s];c.trigger=l,t.push(ae.create(c))}),t};var fs=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Ea=function o(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(et.isTouch?" pinch-zoom":""):"none",e===Kt&&o(ye,t)},Wi={auto:1,scroll:1},Yu=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||H.core.getCache(i),s=vt(),l;if(!a._isScrollT||s-a._isScrollT>2e3){for(;i&&i!==ye&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(Wi[(l=pn(i)).overflowY]||Wi[l.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!xr(i)&&(Wi[(l=pn(i)).overflowY]||Wi[l.overflowX]),a._isScrollT=s}(a._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Bl=function(e,t,n,r){return et.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&Yu,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&pt(ke,et.eventTypes[0],hs,!1,!0)},onDisable:function(){return ft(ke,et.eventTypes[0],hs,!0)}})},Vu=/(input|label|select|textarea)/i,ps,hs=function(e){var t=Vu.test(e.target.tagName);(t||ps)&&(e._gsapAllow=!0,ps=t)},Uu=function(e){or(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,s,l,c=zt(e.target)||Kt,u=H.core.globals().ScrollSmoother,h=u&&u.get(),m=jn&&(e.content&&zt(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),d=Qn(c,lt),g=Qn(c,Pt),p=1,x=(et.isTouch&&le.visualViewport?le.visualViewport.scale*le.visualViewport.width:le.outerWidth)/le.innerWidth,E=0,T=yt(r)?function(){return r(s)}:function(){return r||2.8},b,w,R=Bl(c,e.type,!0,i),O=function(){return w=!1},C=yn,A=yn,M=function(){l=Sn(c,lt),A=li(jn?1:0,l),n&&(C=li(0,Sn(c,Pt))),b=gr},k=function(){m._gsap.y=ei(parseFloat(m._gsap.y)+d.offset)+"px",m.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(m._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},j=function(){if(w){requestAnimationFrame(O);var re=ei(s.deltaY/2),fe=A(d.v-re);if(m&&fe!==d.v+d.offset){d.offset=fe-d.v;var _=ei((parseFloat(m&&m._gsap.y)||0)-d.offset);m.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+_+", 0, 1)",m._gsap.y=_+"px",d.cacheID=ce.cache,On()}return!0}d.offset&&k(),w=!0},D,$,G,J,q=function(){M(),D.isActive()&&D.vars.scrollY>l&&(d()>l?D.progress(1)&&d(l):D.resetTo("scrollY",l))};return m&&H.set(m,{y:"+=0"}),e.ignoreCheck=function(Y){return jn&&Y.type==="touchmove"&&j()||p>1.05&&Y.type!=="touchstart"||s.isGesturing||Y.touches&&Y.touches.length>1},e.onPress=function(){w=!1;var Y=p;p=ei((le.visualViewport&&le.visualViewport.scale||1)/x),D.pause(),Y!==p&&Ea(c,p>1.01?!0:n?!1:"x"),$=g(),G=d(),M(),b=gr},e.onRelease=e.onGestureStart=function(Y,re){if(d.offset&&k(),!re)J.restart(!0);else{ce.cache++;var fe=T(),_,xe;n&&(_=g(),xe=_+fe*.05*-Y.velocityX/.227,fe*=fs(g,_,xe,Sn(c,Pt)),D.vars.scrollX=C(xe)),_=d(),xe=_+fe*.05*-Y.velocityY/.227,fe*=fs(d,_,xe,Sn(c,lt)),D.vars.scrollY=A(xe),D.invalidate().duration(fe).play(.01),(jn&&D.vars.scrollY>=l||_>=l-1)&&H.to({},{onUpdate:q,duration:fe})}a&&a(Y)},e.onWheel=function(){D._ts&&D.pause(),vt()-E>1e3&&(b=0,E=vt())},e.onChange=function(Y,re,fe,_,xe){if(gr!==b&&M(),re&&n&&g(C(_[2]===re?$+(Y.startX-Y.x):g()+re-_[1])),fe){d.offset&&k();var ue=xe[2]===fe,tt=ue?G+Y.startY-Y.y:d()+fe-xe[1],Se=A(tt);ue&&tt!==Se&&(G+=Se-tt),d(Se)}(fe||re)&&On()},e.onEnable=function(){Ea(c,n?!1:"x"),ae.addEventListener("refresh",q),pt(le,"resize",q),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=g.smooth=!1),R.enable()},e.onDisable=function(){Ea(c,!0),ft(le,"resize",q),ae.removeEventListener("refresh",q),R.kill()},e.lockAxis=e.lockAxis!==!1,s=new et(e),s.iOS=jn,jn&&!d()&&d(1),jn&&H.ticker.add(yn),J=s._dc,D=H.to(s,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:jl(d,d(),function(){return D.pause()})},onUpdate:On,onComplete:J.vars.onComplete}),s};ae.sort=function(o){if(yt(o))return oe.sort(o);var e=le.pageYOffset||0;return ae.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+le.innerHeight}),oe.sort(o||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ae.observe=function(o){return new et(o)};ae.normalizeScroll=function(o){if(typeof o>"u")return Ct;if(o===!0&&Ct)return Ct.enable();if(o===!1){Ct&&Ct.kill(),Ct=o;return}var e=o instanceof et?o:Uu(o);return Ct&&Ct.target===e.target&&Ct.kill(),xr(e.target)&&(Ct=e),e};ae.core={_getVelocityProp:Ya,_inputObserver:Bl,_scrollers:ce,_proxies:En,bridge:{ss:function(){gn||vr("scrollStart"),gn=vt()},ref:function(){return bt}}};Rl()&&H.registerPlugin(ae);function Xu(o){return It({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"},child:[]}]})(o)}function Wl(o){return It({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"},child:[]}]})(o)}function $u(o){return It({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"},child:[]}]})(o)}function Zu(o){return It({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M248 8C111.1 8 0 119.1 0 256s111.1 248 248 248 248-111.1 248-248S384.9 8 248 8zm100.7 364.9c-4.2 0-6.8-1.3-10.7-3.6-62.4-37.6-135-39.2-206.7-24.5-3.9 1-9 2.6-11.9 2.6-9.7 0-15.8-7.7-15.8-15.8 0-10.3 6.1-15.2 13.6-16.8 81.9-18.1 165.6-16.5 237 26.2 6.1 3.9 9.7 7.4 9.7 16.5s-7.1 15.4-15.2 15.4zm26.9-65.6c-5.2 0-8.7-2.3-12.3-4.2-62.5-37-155.7-51.9-238.6-29.4-4.8 1.3-7.4 2.6-11.9 2.6-10.7 0-19.4-8.7-19.4-19.4s5.2-17.8 15.5-20.7c27.8-7.8 56.2-13.6 97.8-13.6 64.9 0 127.6 16.1 177 45.5 8.1 4.8 11.3 11 11.3 19.7-.1 10.8-8.5 19.5-19.4 19.5zm31-76.2c-5.2 0-8.4-1.3-12.9-3.9-71.2-42.5-198.5-52.7-280.9-29.7-3.6 1-8.1 2.6-12.9 2.6-13.2 0-23.3-10.3-23.3-23.6 0-13.6 8.4-21.3 17.4-23.9 35.2-10.3 74.6-15.2 117.5-15.2 73 0 149.5 15.2 205.4 47.8 7.8 4.5 12.9 10.7 12.9 22.6 0 13.6-11 23.3-23.2 23.3z"},child:[]}]})(o)}function Ku(o){return It({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"},child:[]}]})(o)}function ql(o){return It({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"},child:[]}]})(o)}function Qu(o){return It({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"},child:[]}]})(o)}function Ju(o){return It({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"},child:[]}]})(o)}function ed(o){return It({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M524.531,69.836a1.5,1.5,0,0,0-.764-.7A485.065,485.065,0,0,0,404.081,32.03a1.816,1.816,0,0,0-1.923.91,337.461,337.461,0,0,0-14.9,30.6,447.848,447.848,0,0,0-134.426,0,309.541,309.541,0,0,0-15.135-30.6,1.89,1.89,0,0,0-1.924-.91A483.689,483.689,0,0,0,116.085,69.137a1.712,1.712,0,0,0-.788.676C39.068,183.651,18.186,294.69,28.43,404.354a2.016,2.016,0,0,0,.765,1.375A487.666,487.666,0,0,0,176.02,479.918a1.9,1.9,0,0,0,2.063-.676A348.2,348.2,0,0,0,208.12,430.4a1.86,1.86,0,0,0-1.019-2.588,321.173,321.173,0,0,1-45.868-21.853,1.885,1.885,0,0,1-.185-3.126c3.082-2.309,6.166-4.711,9.109-7.137a1.819,1.819,0,0,1,1.9-.256c96.229,43.917,200.41,43.917,295.5,0a1.812,1.812,0,0,1,1.924.233c2.944,2.426,6.027,4.851,9.132,7.16a1.884,1.884,0,0,1-.162,3.126,301.407,301.407,0,0,1-45.89,21.83,1.875,1.875,0,0,0-1,2.611,391.055,391.055,0,0,0,30.014,48.815,1.864,1.864,0,0,0,2.063.7A486.048,486.048,0,0,0,610.7,405.729a1.882,1.882,0,0,0,.765-1.352C623.729,277.594,590.933,167.465,524.531,69.836ZM222.491,337.58c-28.972,0-52.844-26.587-52.844-59.239S193.056,219.1,222.491,219.1c29.665,0,53.306,26.82,52.843,59.239C275.334,310.993,251.924,337.58,222.491,337.58Zm195.38,0c-28.971,0-52.843-26.587-52.843-59.239S388.437,219.1,417.871,219.1c29.667,0,53.307,26.82,52.844,59.239C470.715,310.993,447.538,337.58,417.871,337.58Z"},child:[]}]})(o)}function td(o){return It({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M32,224H64V416H32A31.96166,31.96166,0,0,1,0,384V256A31.96166,31.96166,0,0,1,32,224Zm512-48V448a64.06328,64.06328,0,0,1-64,64H160a64.06328,64.06328,0,0,1-64-64V176a79.974,79.974,0,0,1,80-80H288V32a32,32,0,0,1,64,0V96H464A79.974,79.974,0,0,1,544,176ZM264,256a40,40,0,1,0-40,40A39.997,39.997,0,0,0,264,256Zm-8,128H192v32h64Zm96,0H288v32h64ZM456,256a40,40,0,1,0-40,40A39.997,39.997,0,0,0,456,256Zm-8,128H384v32h64ZM640,256V384a31.96166,31.96166,0,0,1-32,32H576V224h32A31.96166,31.96166,0,0,1,640,256Z"},child:[]}]})(o)}function nd(o){return It({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M160 320h12v16c0 8.84 7.16 16 16 16h40c8.84 0 16-7.16 16-16v-16h12c17.67 0 32-14.33 32-32V64c0-17.67-14.33-32-32-32V16c0-8.84-7.16-16-16-16h-64c-8.84 0-16 7.16-16 16v16c-17.67 0-32 14.33-32 32v224c0 17.67 14.33 32 32 32zm304 128h-1.29C493.24 413.99 512 369.2 512 320c0-105.88-86.12-192-192-192v64c70.58 0 128 57.42 128 128s-57.42 128-128 128H48c-26.51 0-48 21.49-48 48 0 8.84 7.16 16 16 16h480c8.84 0 16-7.16 16-16 0-26.51-21.49-48-48-48zm-360-32h208c4.42 0 8-3.58 8-8v-16c0-4.42-3.58-8-8-8H104c-4.42 0-8 3.58-8 8v16c0 4.42 3.58 8 8 8z"},child:[]}]})(o)}function rd(o){return It({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"},child:[]}]})(o)}function id(o){return It({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M448 73.143v45.714C448 159.143 347.667 192 224 192S0 159.143 0 118.857V73.143C0 32.857 100.333 0 224 0s224 32.857 224 73.143zM448 176v102.857C448 319.143 347.667 352 224 352S0 319.143 0 278.857V176c48.125 33.143 136.208 48.572 224 48.572S399.874 209.143 448 176zm0 160v102.857C448 479.143 347.667 512 224 512S0 479.143 0 438.857V336c48.125 33.143 136.208 48.572 224 48.572S399.874 369.143 448 336z"},child:[]}]})(o)}function ad(o){return It({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"},child:[]}]})(o)}function od(o){return It({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M448 360V24c0-13.3-10.7-24-24-24H96C43 0 0 43 0 96v320c0 53 43 96 96 96h328c13.3 0 24-10.7 24-24v-16c0-7.5-3.5-14.3-8.9-18.7-4.2-15.4-4.2-59.3 0-74.7 5.4-4.3 8.9-11.1 8.9-18.6zM128 134c0-3.3 2.7-6 6-6h212c3.3 0 6 2.7 6 6v20c0 3.3-2.7 6-6 6H134c-3.3 0-6-2.7-6-6v-20zm0 64c0-3.3 2.7-6 6-6h212c3.3 0 6 2.7 6 6v20c0 3.3-2.7 6-6 6H134c-3.3 0-6-2.7-6-6v-20zm253.4 250H96c-17.7 0-32-14.3-32-32 0-17.6 14.4-32 32-32h285.4c-1.9 17.1-1.9 46.9 0 64z"},child:[]}]})(o)}const sd=`"use client"

/**
 * Nimbus UI · Liquid Navbar — "Waterline"
 * A pill of water. The active drop stretches toward the item you pick, splits into
 * droplets on long jumps and merges back with a ripple. The cursor lifts a meniscus,
 * every tap sends a wave along the pill, and each icon plays its own little scene.
 * Water is drawn by a tiny WebGL shader (only inside the pill, paused off-screen);
 * without WebGL it falls back to a CSS drop. No dependencies besides React.
 * by guglielmogiannattasio.it
 */

import * as React from "react"

export type NimbusFx = "plane" | "drop" | "spin" | "glow" | "wave" | "pop" | "none"

export type LiquidNavItem = {
  label: string
  href?: string
  icon?: React.ReactNode
  /** the little scene the icon plays when tapped */
  fx?: NimbusFx
}

export type LiquidNavbarProps = {
  items?: LiquidNavItem[]
  defaultActive?: number
  active?: number
  onChange?: (index: number, item: LiquidNavItem) => void
  /** "light" water for bright backgrounds, "dark" for dark ones */
  tone?: "light" | "dark"
  /** icons only */
  compact?: boolean
  /** soft synthesized "plip" on tap (no audio files) */
  sound?: boolean
  className?: string
  style?: React.CSSProperties
}

/* ---------- icons ---------- */
const I = (d: React.ReactNode) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
)
export const NimbusIcons = {
  home: I(<><path d="M3.5 11.2 12 4l8.5 7.2" /><path d="M6 9.6V20h12V9.6" /><path className="nv-door" d="M10 20v-5h4v5Z" /></>),
  globe: I(<><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17" /></>),
  plane: I(<path d="M21 12.2 3.6 5.4l2.7 6.8-2.7 6.4L21 12.2Zm-14.7 0H13" />),
  drop: I(<path d="M12 3.5s6 6.4 6 10.6a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5Z" />),
  user: I(<><circle cx="12" cy="8.5" r="3.8" /><path d="M4.8 20c1.2-3.4 4-5 7.2-5s6 1.6 7.2 5" /></>),
}

const DEFAULT_ITEMS: LiquidNavItem[] = [
  { label: "Home", icon: NimbusIcons.home, fx: "glow" },
  { label: "Explore", icon: NimbusIcons.globe, fx: "spin" },
  { label: "Flights", icon: NimbusIcons.plane, fx: "plane" },
  { label: "Weather", icon: NimbusIcons.drop, fx: "drop" },
  { label: "Profile", icon: NimbusIcons.user, fx: "wave" },
]

const PAD = 14 // canvas bleed around the pill, for shadows and ripples

/* ---------- styles ---------- */
const NIMBUS_CSS = \`
.nimbus-nav{--n-tint:rgba(255,255,255,.14);--n-fg:#0B132B;--n-fg-soft:rgba(11,19,43,.6);--n-rim:rgba(255,255,255,.7);
  position:relative;display:inline-flex;align-items:center;gap:2px;padding:6px;border-radius:999px;isolation:isolate;touch-action:none;
  font-family:ui-sans-serif,-apple-system,"SF Pro Text","Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.nimbus-nav[data-tone="dark"]{--n-tint:rgba(10,18,40,.26);--n-fg:#F1F7FF;--n-fg-soft:rgba(241,247,255,.66);--n-rim:rgba(255,255,255,.34)}
.nimbus-glass{position:absolute;inset:0;border-radius:inherit;z-index:-2;overflow:hidden;background:var(--n-tint);
  -webkit-backdrop-filter:blur(10px) saturate(1.2) brightness(1.08);backdrop-filter:blur(10px) saturate(1.2) brightness(1.08);
  box-shadow:inset 0 1px 1px var(--n-rim),inset 0 0 0 1px rgba(255,255,255,.2),0 12px 32px -14px rgba(0,40,90,.5),0 2px 6px rgba(0,40,90,.1)}
.nimbus-nav[data-refract="on"] .nimbus-glass{-webkit-backdrop-filter:var(--n-refract,blur(2px)) saturate(1.2) brightness(1.08);backdrop-filter:var(--n-refract,blur(2px)) saturate(1.2) brightness(1.08)}
.nimbus-water{position:absolute;left:\${-PAD}px;top:\${-PAD}px;z-index:-1;pointer-events:none}
.nimbus-nav[data-gl="off"] .nimbus-water{display:none}
.nimbus-drop{display:none;position:absolute;top:6px;bottom:6px;left:0;border-radius:999px;z-index:-1;pointer-events:none;will-change:transform,width;
  background:radial-gradient(120% 140% at 30% 0%,rgba(255,255,255,.75),rgba(255,255,255,0) 55%),rgba(255,255,255,.38);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.95),inset 0 -2px 6px rgba(0,162,255,.22),inset 0 0 0 1px rgba(255,255,255,.55),0 6px 16px -6px rgba(0,70,140,.45)}
.nimbus-nav[data-gl="off"] .nimbus-drop{display:block}
.nimbus-item{position:relative;z-index:1;display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 16px;border:0;border-radius:999px;background:none;color:var(--n-fg-soft);
  font-family:inherit;font-weight:500;font-size:14px;line-height:1;letter-spacing:-.01em;text-decoration:none;cursor:pointer;transition:color .25s;-webkit-user-drag:none}
.nimbus-item:hover,.nimbus-item[aria-current="page"],.nimbus-item[data-drag-active="true"]{color:var(--n-fg)}
.nimbus-item:focus-visible{outline:2px solid #00A2FF;outline-offset:2px}
.nv-ico{position:relative;display:inline-flex;flex:none}
.nv-ico svg{transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.nimbus-item[aria-current="page"] .nv-ico svg,.nimbus-item[data-drag-active="true"] .nv-ico svg{transform:translateY(-1px) scale(1.08)}
.nv-door{fill:transparent}
.nv-ico[data-fx="pop"] svg{animation:nvPop .5s cubic-bezier(.3,1.6,.5,1) both}
@keyframes nvPop{0%{transform:scale(.72)}60%{transform:scale(1.2)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="plane"] svg{animation:nvPlane 1.15s cubic-bezier(.55,0,.3,1) both}
@keyframes nvPlane{0%{transform:none}12%{transform:translate(-3px,2px) rotate(7deg)}42%{transform:translate(64px,-26px) rotate(-24deg) scale(.9);opacity:0}43%{transform:translate(-60px,16px) rotate(-12deg) scale(.9);opacity:0}58%{opacity:1}80%{transform:translate(3px,-1px) rotate(2deg)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="plane"]::after{content:"";position:absolute;left:55%;top:48%;height:2px;width:46px;border-radius:2px;transform-origin:0 50%;
  background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.95));animation:nvTrail 1.15s ease-out both;pointer-events:none}
@keyframes nvTrail{0%,8%{opacity:0;transform:rotate(-22deg) scaleX(0)}30%{opacity:.9;transform:rotate(-22deg) scaleX(1)}55%,100%{opacity:0;transform:rotate(-22deg) translateX(30px) scaleX(.2)}}
.nv-ico[data-fx="drop"] svg{animation:nvDrop .95s cubic-bezier(.4,0,.3,1) both;transform-origin:50% 100%}
@keyframes nvDrop{0%{transform:translateY(-1px)}26%{transform:translateY(-13px) scale(.88,1.12)}46%{transform:translateY(3px) scale(1.3,.68)}62%{transform:translateY(-3px) scale(.92,1.08)}80%{transform:translateY(0) scale(1.04,.97)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="drop"]::before,.nv-ico[data-fx="drop"]::after{content:"";position:absolute;bottom:0;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:currentColor;opacity:0;pointer-events:none}
.nv-ico[data-fx="drop"]::before{animation:nvSplashL .95s ease-out both}
.nv-ico[data-fx="drop"]::after{animation:nvSplashR .95s ease-out both}
@keyframes nvSplashL{0%,44%{opacity:0;transform:none}50%{opacity:.9;transform:translate(-5px,-6px)}75%,100%{opacity:0;transform:translate(-11px,1px) scale(.4)}}
@keyframes nvSplashR{0%,44%{opacity:0;transform:none}50%{opacity:.9;transform:translate(5px,-7px)}75%,100%{opacity:0;transform:translate(12px,1px) scale(.4)}}
.nv-ico[data-fx="spin"] svg{animation:nvSpin 1s cubic-bezier(.2,.75,.25,1) both}
@keyframes nvSpin{0%{transform:perspective(80px) rotateY(0)}100%{transform:perspective(80px) rotateY(360deg) translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="glow"] svg{animation:nvHop .8s cubic-bezier(.3,1.4,.5,1) both;transform-origin:50% 100%}
@keyframes nvHop{0%{transform:none}30%{transform:translateY(-5px) scale(1.04,.96)}55%{transform:translateY(0) scale(1.12,.88)}75%{transform:translateY(-2px) scale(.98,1.04)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="glow"] .nv-door{animation:nvDoor 1.3s ease both}
@keyframes nvDoor{0%{fill:transparent}30%{fill:#FFF3A8}100%{fill:rgba(126,232,255,.6)}}
.nv-ico[data-fx="wave"] svg{animation:nvWave .9s ease-in-out both;transform-origin:50% 92%}
@keyframes nvWave{0%{transform:none}20%{transform:rotate(-15deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(4deg)}100%{transform:translateY(-1px) scale(1.08)}}
.nimbus-nav[data-compact="true"] .nimbus-item{padding:0 13px}
.nimbus-nav[data-compact="true"] .nimbus-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:400px){.nimbus-nav[data-compact="true"] .nimbus-item{padding:0 11px}.nimbus-nav[data-compact="true"]{padding:5px;gap:1px}}
@media (max-width:520px){.nimbus-nav:not([data-compact="false"]) .nimbus-item{padding:0 12px}.nimbus-nav:not([data-compact="false"]) .nimbus-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}
@media (prefers-reduced-motion:reduce){.nv-ico svg,.nv-ico::before,.nv-ico::after,.nv-door{animation:none!important;transition:none}}
\`

/* ---------- the water shader ---------- */
const VERT = \`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}\`
const FRAG = \`precision highp float;
uniform vec2 uRes;uniform float uDpr;uniform float uTime;uniform vec4 uPill;
uniform vec4 uBlob[6];uniform float uSy[6];uniform vec4 uRip[6];uniform vec3 uMouse;uniform float uDark;uniform float uAmb;
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float sdCap(vec2 p,vec4 B,float sy){p-=B.xy;p.y/=sy;p.x=max(abs(p.x)-B.z,0.);return(length(p)-B.w)*min(1.,sy);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float dropD(vec2 p){float d=1e4;for(int i=0;i<6;i++){if(uBlob[i].w>.5){d=smin(d,sdCap(p,uBlob[i],uSy[i]),13.);}}return d;}
float pillD(vec2 p){vec2 h=uPill.zw*.5;return sdRB(p-uPill.xy-h,h,h.y);}
float lens(float d,float w){float t=clamp(-d/w,0.,1.);return sqrt(1.-(1.-t)*(1.-t));}
float waves(vec2 p){float w=0.;
 for(int i=0;i<6;i++){vec4 R=uRip[i];if(R.w>0.){float x=length(p-R.xy)-R.z*240.;w+=R.w*exp(-R.z*1.7)*sin(x*.3)*exp(-x*x/700.);}}
 vec2 m=p-uMouse.xy;w+=uMouse.z*3.6*exp(-dot(m,m)/1000.);
 w+=uAmb*(sin(p.x*.05+uTime*1.2)*.45+sin(p.x*.13-uTime*.85+p.y*.2)*.25);return w;}
float H(vec2 p){float dp=pillD(p);return lens(dp,uPill.w*.36)*2.4+lens(dropD(p),11.)*7.5+waves(p)*smoothstep(0.,7.,-dp);}
float caus(vec2 p,float t){vec2 q=p;float c=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.1+t),cos(q.x*1.3-t*.7))*.6;c+=1./(1.+16.*abs(sin(q.x)*sin(q.y)));}return c/3.;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr;
 float dp=pillD(p);float dd=dropD(p);
 float h0=H(p);vec3 n=normalize(vec3(h0-H(p+vec2(1.,0.)),h0-H(p+vec2(0.,1.)),1.));
 vec3 V=vec3(0.,0.,1.);
 float spec=pow(max(dot(reflect(-normalize(vec3(-.45,-.8,.85)),n),V),0.),70.);
 float spec2=pow(max(dot(reflect(-normalize(vec3(.6,.75,.7)),n),V),0.),22.)*.3;
 float fres=clamp((1.-n.z)*4.,0.,1.);
 vec3 irid=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+fres*.85+p.x*.0028+uTime*.035));
 float pm=smoothstep(1.,-1.,dp);float dm=smoothstep(1.,-1.,dd)*smoothstep(1.,-2.,dp);
 float sh=smoothstep(9.,-9.,dropD(p-vec2(0.,5.)))*(1.-dm)*pm*(.11+.07*uDark);
 vec3 c=vec3(0.,.14,.36)*sh;float a=sh;
 float pa=clamp(pm*(fres*.5+spec*.9+spec2),0.,1.);
 c=mix(vec3(1.),irid,.5*fres)*pa+c*(1.-pa);a=pa+a*(1.-pa);
 float th=lens(dd,11.);
 float cs=caus((p+n.xy*th*18.)*.085,uTime*.9);
 vec3 tint=mix(vec3(.80,.95,1.),vec3(.55,.82,1.),uDark);
 float rim=dm*(1.-smoothstep(0.,8.,-dd));
 float cres=dm*smoothstep(.12,.55,dot(n.xy,normalize(vec2(.55,.85))))*smoothstep(0.,3.,-dd);
 float body=.5+.5*clamp(-n.y*3.,-1.,1.);
 float da=dm*(.26+.14*body)*(1.-.35*uDark);vec3 dc=mix(tint,vec3(1.),body*.6);
 float la=rim*.22;vec3 lc=mix(vec3(0.,.42,.78),vec3(.1,.55,.95),uDark);dc=lc*la+dc*da*(1.-la);da=la+da*(1.-la);
 la=clamp(cres*.7+smoothstep(.6,1.,cs)*.28*th*dm,0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=clamp(dm*(spec*1.2+spec2*.5),0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=dm*smoothstep(-2.,0.,dd)*.4;dc=mix(vec3(1.),irid,.35)*la+dc*(1.-la);da=la+da*(1.-la);
 c=dc+c*(1.-da);a=da+a*(1.-da);
 gl_FragColor=vec4(c,a);
}\`

type Body = { x: number; v: number }
type Sat = { x: number; y: number; vx: number; vy: number; r: number; k: number }
type Rip = { x: number; y: number; age: number; amp: number }

type SlotMetric = { cx: number; q: number }

function makeState() {
  return {
    a: { x: 0, v: 0 } as Body,
    b: { x: 0, v: 0 } as Body,
    sy: { s: 1, v: 0 },
    lead: 0 as 0 | 1,
    lagFrom: 0,
    sats: [] as Sat[],
    rips: [] as Rip[],
    t: { x: 0, cy: 0, q: 0, r: 21 },
    q: 0,
    mouse: { x: 0, y: 0, s: 0, on: false },
    moving: false,
    dragging: false,
    down: false,
    suppressClick: false,
    pointerId: -1,
    startX: 0,
    navLeft: 0,
    hoverIdx: -1,
    slots: [] as SlotMetric[],
    split: false,
    ready: false,
    w: 0,
    h: 0,
    visible: true,
    reduce: false,
    coarse: false,
    raf: 0,
    last: 0,
    lastIdleDraw: 0,
    time: 0,
    glc: null as null | { gl: WebGLRenderingContext; u: Record<string, WebGLUniformLocation | null> },
  }
}

function initGL(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false }) as WebGLRenderingContext | null
  if (!gl) return null
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
  }
  const vs = sh(gl.VERTEX_SHADER, VERT)
  const fs = sh(gl.FRAGMENT_SHADER, FRAG)
  if (!vs || !fs) return null
  const p = gl.createProgram()!
  gl.attachShader(p, vs)
  gl.attachShader(p, fs)
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null
  gl.useProgram(p)
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(p, "a")
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  const u: Record<string, WebGLUniformLocation | null> = {}
  for (const n of ["uRes", "uDpr", "uTime", "uPill", "uBlob", "uSy", "uRip", "uMouse", "uDark", "uAmb"]) u[n] = gl.getUniformLocation(p, n)
  return { gl, u }
}

function supportsRefraction() {
  if (typeof window === "undefined" || typeof CSS === "undefined") return false
  if (window.matchMedia?.("(pointer: coarse)").matches || window.innerWidth < 960) return false
  const ua = navigator.userAgent
  return /Chrome\\/|Chromium\\/|Edg\\//.test(ua) && !/Firefox\\//.test(ua) && !!(CSS as any).supports?.("backdrop-filter", "url(#a)")
}

export function LiquidNavbar({
  items = DEFAULT_ITEMS,
  defaultActive = 0,
  active,
  onChange,
  tone = "light",
  compact,
  sound = false,
  className,
  style,
}: LiquidNavbarProps) {
  const [inner, setInner] = React.useState(defaultActive)
  const current = active ?? inner
  const refractId = "nimbus-refract-" + React.useId().replace(/:/g, "")
  const navRef = React.useRef<HTMLElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const dropRef = React.useRef<HTMLSpanElement>(null)
  const itemRefs = React.useRef<(HTMLElement | null)[]>([])
  const iconRefs = React.useRef<(HTMLSpanElement | null)[]>([])
  const audio = React.useRef<AudioContext | null>(null)
  const st = React.useRef(makeState())
  const [gl, setGl] = React.useState<"on" | "off">("on")
  const [refract, setRefract] = React.useState(false)
  const [fx, setFx] = React.useState({ i: -1, n: 0 })
  const [dragIdx, setDragIdx] = React.useState(-1)
  const dark = tone === "dark" ? 1 : 0
  const darkRef = React.useRef(dark)
  darkRef.current = dark

  /* ---- drawing ---- */
  const draw = React.useCallback(() => {
    const s = st.current
    const T = s.t
    const sep = Math.abs(s.a.x - s.b.x)
    const thin = Math.min(sep / (2 * (s.q + T.r) || 1), 1)
    const r = T.r * (1 - 0.3 * thin)
    if (s.glc) {
      const { gl: g, u } = s.glc
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      g.viewport(0, 0, g.drawingBufferWidth, g.drawingBufferHeight)
      g.uniform2f(u.uRes, s.w + PAD * 2, s.h + PAD * 2)
      g.uniform1f(u.uDpr, dpr)
      g.uniform1f(u.uTime, s.time)
      g.uniform4f(u.uPill, PAD, PAD, s.w, s.h)
      const blobs = new Float32Array(24)
      const sy = new Float32Array(6).fill(1)
      const head = s.lead === 0 ? s.a : s.b, tail = s.lead === 0 ? s.b : s.a
      blobs.set([head.x, T.cy, s.q * (1 - 0.25 * thin), T.r * (1 - 0.12 * thin), tail.x, T.cy, s.q * (1 - 0.8 * thin), T.r * (1 - 0.5 * thin)], 0)
      sy[0] = sy[1] = s.sy.s
      s.sats.slice(0, 4).forEach((d, i) => blobs.set([d.x, d.y, 0, d.r], 8 + i * 4))
      g.uniform4fv(u.uBlob, blobs)
      g.uniform1fv(u.uSy, sy)
      const rips = new Float32Array(24)
      s.rips.slice(-6).forEach((p, i) => rips.set([p.x, p.y, p.age, p.amp], i * 4))
      g.uniform4fv(u.uRip, rips)
      g.uniform3f(u.uMouse, s.mouse.x, s.mouse.y, s.mouse.s)
      g.uniform1f(u.uDark, darkRef.current)
      g.uniform1f(u.uAmb, s.reduce ? 0 : 1)
      g.clearColor(0, 0, 0, 0)
      g.clear(g.COLOR_BUFFER_BIT)
      g.drawArrays(g.TRIANGLES, 0, 3)
    } else if (dropRef.current) {
      const left = Math.min(s.a.x, s.b.x) - s.q - r - PAD
      const width = sep + 2 * (s.q + r)
      dropRef.current.style.width = \`\${width}px\`
      dropRef.current.style.transform = \`translateX(\${left}px) scaleY(\${s.sy.s})\`
    }
  }, [])

  /* ---- physics ---- */
  const step = React.useCallback((dt: number, now: number) => {
    const s = st.current
    const T = s.t
    s.time += dt
    s.q += (T.q - s.q) * Math.min(1, dt * (s.dragging ? 18 : 12))
    const bodies = [s.a, s.b]
    let still = true
    if (s.reduce) {
      s.a.x = s.b.x = T.x; s.a.v = s.b.v = 0; s.sy.s = 1; s.sats = []
    } else {
      bodies.forEach((B, i) => {
        const lead = i === s.lead
        const k = s.dragging ? (lead ? 440 : 185) : (lead ? 210 : 72)
        const c = s.dragging ? (lead ? 38 : 24) : (lead ? 25 : 13)
        const f = s.dragging || lead || now >= s.lagFrom ? 1 : 0.08
        B.v += (k * (T.x - B.x) - c * B.v) * dt * f
        B.x += B.v * dt
        const lo = PAD + 6 + s.q + T.r - 3, hi = PAD + s.w - 6 - s.q - T.r + 3
        if (B.x < lo || B.x > hi) {
          s.sy.v -= Math.min(Math.abs(B.v), 900) * 0.0016
          B.x = Math.max(lo, Math.min(hi, B.x))
          B.v *= -0.25
        }
        if (Math.abs(T.x - B.x) > 0.3 || Math.abs(B.v) > 3) still = false
      })
      const L = bodies[s.lead]
      const syT = 1 - 0.2 * Math.min(Math.abs(L.v) / 1500, 1)
      s.sy.v += (280 * (syT - s.sy.s) - 9 * s.sy.v) * dt
      s.sy.s += s.sy.v * dt
      if (Math.abs(s.sy.s - 1) > 0.002 || Math.abs(s.sy.v) > 0.02) still = false
      // break the neck: spawn droplets between head and tail
      const sep = Math.abs(s.a.x - s.b.x)
      const r = T.r * (1 - 0.3 * Math.min(sep / (2 * (s.q + T.r) || 1), 1))
      if (!s.split && s.moving && sep - 2 * T.q - 2 * r > -6) {
        s.split = true
        const lo = bodies[1 - s.lead], hi = bodies[s.lead]
        ;[0.3, 0.5, 0.72].forEach((t, j) => {
          s.sats.push({
            x: lo.x + (hi.x - lo.x) * t + (Math.random() - 0.5) * 6,
            y: T.cy + (Math.random() - 0.5) * 10,
            vx: (lo.v + hi.v) * 0.45,
            vy: (Math.random() - 0.5) * 60,
            r: 5 + Math.random() * 3 - j * 0.5,
            k: 70 + Math.random() * 90,
          })
        })
      }
      s.sats = s.sats.filter((d) => {
        d.vx += (d.k * (T.x - d.x) - 9 * d.vx) * dt
        d.vy += (90 * (T.cy - d.y) - 7 * d.vy) * dt
        d.x += d.vx * dt
        d.y += d.vy * dt
        d.x = Math.max(PAD + 8 + d.r, Math.min(PAD + s.w - 8 - d.r, d.x))
        d.y = Math.max(T.cy - T.r + d.r, Math.min(T.cy + T.r - d.r, d.y))
        if (Math.abs(T.x - d.x) < T.q + T.r * 0.5) d.r -= dt * 26
        return d.r > 0.6
      })
      if (s.sats.length) still = false
    }
    if (!s.dragging && s.moving && still) {
      s.moving = false
      if (s.split || !s.reduce) s.rips.push({ x: T.x, y: T.cy, age: 0, amp: s.split ? 1.2 : 0.7 })
    }
    s.rips.forEach((p) => (p.age += dt))
    s.rips = s.rips.filter((p) => p.age < 2.4)
    const target = s.mouse.on ? 1 : 0
    s.mouse.s += (target - s.mouse.s) * Math.min(1, dt * 7)
  }, [])

  const loop = React.useCallback(() => {
    const s = st.current
    if (s.raf) return
    s.last = performance.now()
    const tick = (now: number) => {
      const busy = Boolean(s.dragging || s.moving || s.rips.length || s.sats.length || s.mouse.s > 0.01)
      if (!busy && s.lastIdleDraw && now - s.lastIdleDraw < 42) {
        if (s.visible && !s.reduce && !s.coarse) s.raf = requestAnimationFrame(tick)
        else s.raf = 0
        return
      }
      const dt = Math.min((now - s.last) / 1000, 1 / 30)
      s.last = now
      if (!busy) s.lastIdleDraw = now
      step(dt, now)
      draw()
      const stillBusy = Boolean(s.dragging || s.moving || s.rips.length || s.sats.length || s.mouse.s > 0.01)
      // Full-rate while interacting; throttled idle shimmer on desktop; sleep when stationary on reduced/coarse devices
      if (s.visible && (stillBusy || (!s.reduce && !s.coarse))) s.raf = requestAnimationFrame(tick)
      else s.raf = 0
    }
    s.raf = requestAnimationFrame(tick)
  }, [draw, step])

  /* ---- layout ---- */
  const measure = React.useCallback(() => {
    const nav = navRef.current
    const el = itemRefs.current[current]
    if (!nav || !el) return
    const s = st.current
    if (s.dragging) return
    s.w = nav.offsetWidth
    s.h = nav.offsetHeight
    const T = s.t
    T.r = el.offsetHeight / 2
    T.q = Math.max(0, el.offsetWidth / 2 - T.r)
    T.cy = PAD + el.offsetTop + el.offsetHeight / 2
    const nx = PAD + el.offsetLeft + el.offsetWidth / 2
    if (!s.ready) {
      s.a.x = s.b.x = nx
      s.q = T.q
      s.ready = true
    } else if (Math.abs(nx - T.x) > 0.5) {
      s.lead = Math.abs(nx - s.a.x) <= Math.abs(nx - s.b.x) ? 0 : 1
      s.lagFrom = performance.now() + 70
      s.moving = true
      s.split = false
    }
    T.x = nx
    const cv = canvasRef.current
    if (cv) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const W = s.w + PAD * 2, Hh = s.h + PAD * 2
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(Hh * dpr)) {
        cv.width = Math.round(W * dpr)
        cv.height = Math.round(Hh * dpr)
        cv.style.width = \`\${W}px\`
        cv.style.height = \`\${Hh}px\`
      }
    }
    loop()
  }, [current, loop])

  React.useEffect(() => {
    setRefract(supportsRefraction())
    const s = st.current
    s.reduce = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    s.coarse = !!window.matchMedia?.("(pointer: coarse)").matches || window.innerWidth < 768
    const cv = canvasRef.current
    s.glc = cv ? initGL(cv) : null
    if (!s.glc) setGl("off")
    const lost = (e: Event) => { e.preventDefault(); s.glc = null; setGl("off") }
    cv?.addEventListener("webglcontextlost", lost)
    const io = new IntersectionObserver(([e]) => { s.visible = e.isIntersecting; if (s.visible) loop() })
    if (navRef.current) io.observe(navRef.current)
    const vis = () => { s.visible = document.visibilityState === "visible"; if (s.visible) loop() }
    document.addEventListener("visibilitychange", vis)
    return () => {
      cv?.removeEventListener("webglcontextlost", lost)
      io.disconnect()
      document.removeEventListener("visibilitychange", vis)
      cancelAnimationFrame(s.raf)
      s.raf = 0
    }
  }, [loop])

  React.useLayoutEffect(() => { st.current.ready = false; measure() }, [compact, items.length])
  React.useLayoutEffect(() => { measure() }, [measure])
  const measureRef = React.useRef(measure)
  measureRef.current = measure
  React.useEffect(() => {
    let lastW = -1
    const ro = new ResizeObserver(() => {
      const w = navRef.current?.offsetWidth ?? 0
      if (w !== lastW) { lastW = w; st.current.ready = false; measureRef.current() }
    })
    if (navRef.current) ro.observe(navRef.current)
    return () => ro.disconnect()
  }, [])
  React.useEffect(() => { loop() }, [tone, loop])

  /* ---- interaction ---- */
  const local = (clientX: number, clientY: number) => {
    const r = navRef.current!.getBoundingClientRect()
    return { x: clientX - r.left + PAD, y: clientY - r.top + PAD }
  }
  const ripple = (x: number, y: number, amp: number) => {
    const s = st.current
    if (s.reduce) return
    s.rips.push({ x, y, age: 0, amp })
    loop()
  }
  const iconCenter = (i: number) => {
    const el = iconRefs.current[i]
    if (!el) return null
    const b = el.getBoundingClientRect()
    return local(b.left + b.width / 2, b.top + b.height / 2)
  }
  const plip = () => {
    if (!sound) return
    try {
      const AC = window.AudioContext || (window as any).webkitAudioContext
      const ctx = (audio.current ||= new AC())
      const t = ctx.currentTime
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = "sine"
      o.frequency.setValueAtTime(420 + Math.random() * 80, t)
      o.frequency.exponentialRampToValueAtTime(1500, t + 0.07)
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.008)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16)
      o.connect(g).connect(ctx.destination)
      o.start(t)
      o.stop(t + 0.18)
    } catch {}
  }

  const select = (i: number) => {
    const kind = items[i]?.fx ?? (items[i]?.icon ? "pop" : "none")
    setFx((f) => ({ i, n: f.n + 1 }))
    plip()
    const c = iconCenter(i)
    if (c && kind === "drop") setTimeout(() => ripple(c.x, st.current.t.cy, 1.4), 430)
    if (c && kind === "plane") ripple(c.x, c.y, 0.6)
    if (i !== current) {
      if (active === undefined) setInner(i)
      onChange?.(i, items[i])
    }
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
    e.preventDefault()
    const n = (current + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length
    select(n)
    itemRefs.current[n]?.focus()
  }

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    const nav = navRef.current
    if (!nav) return
    const rect = nav.getBoundingClientRect()
    const s = st.current
    s.navLeft = rect.left - PAD
    s.down = true
    s.dragging = false
    s.suppressClick = false
    s.pointerId = e.pointerId
    s.startX = e.clientX
    s.hoverIdx = current
    s.slots = items.map((_, idx) => {
      const itemEl = itemRefs.current[idx]
      if (!itemEl) return { cx: s.t.x, q: s.t.q }
      const r = itemEl.offsetHeight / 2
      return {
        cx: PAD + itemEl.offsetLeft + itemEl.offsetWidth / 2,
        q: Math.max(0, itemEl.offsetWidth / 2 - r),
      }
    })
    const p = { x: e.clientX - s.navLeft, y: e.clientY - rect.top + PAD }
    ripple(p.x, p.y, 0.8)
  }

  const slotAtLocalX = (px: number, slots: SlotMetric[]) => {
    if (!slots.length) return { idx: 0, cx: px, q: 0 }
    if (px <= slots[0].cx) return { idx: 0, cx: slots[0].cx, q: slots[0].q }
    const lastIdx = slots.length - 1
    if (px >= slots[lastIdx].cx) return { idx: lastIdx, cx: slots[lastIdx].cx, q: slots[lastIdx].q }
    let bestIdx = 0
    let bestDist = Infinity
    let interpQ = slots[0].q
    for (let i = 0; i < slots.length; i++) {
      const dist = Math.abs(px - slots[i].cx)
      if (dist < bestDist) {
        bestDist = dist
        bestIdx = i
      }
      if (i < lastIdx && px >= slots[i].cx && px <= slots[i + 1].cx) {
        const span = Math.max(1, slots[i + 1].cx - slots[i].cx)
        const frac = (px - slots[i].cx) / span
        interpQ = slots[i].q + (slots[i + 1].q - slots[i].q) * frac
      }
    }
    return { idx: bestIdx, cx: px, q: interpQ }
  }

  const onMove = (e: React.PointerEvent) => {
    const s = st.current
    if (s.down && e.pointerId === s.pointerId && s.slots.length) {
      const dx = Math.abs(e.clientX - s.startX)
      if (!s.dragging && dx > 6) {
        s.dragging = true
        s.suppressClick = true
        s.split = false
        try { navRef.current?.setPointerCapture(e.pointerId) } catch {}
      }
      if (s.dragging) {
        const localX = e.clientX - s.navLeft
        const hit = slotAtLocalX(localX, s.slots)
        s.lead = Math.abs(hit.cx - s.a.x) <= Math.abs(hit.cx - s.b.x) ? 0 : 1
        s.t.x = hit.cx
        s.t.q = hit.q
        s.moving = true
        s.mouse.x = hit.cx
        s.mouse.y = s.t.cy
        s.mouse.on = true
        if (hit.idx !== s.hoverIdx) {
          s.hoverIdx = hit.idx
          setDragIdx(hit.idx)
          plip()
          ripple(hit.cx, s.t.cy, 0.42)
        }
        loop()
        return
      }
    }
    if (e.pointerType !== "mouse") return
    const p = local(e.clientX, e.clientY)
    s.mouse.x = p.x
    s.mouse.y = p.y
    s.mouse.on = true
    loop()
  }

  const finishDrag = (e: React.PointerEvent, cancelled: boolean) => {
    const s = st.current
    if (!s.down || e.pointerId !== s.pointerId) return
    if (s.dragging) {
      try { navRef.current?.releasePointerCapture(e.pointerId) } catch {}
      const localX = cancelled && s.hoverIdx >= 0 && s.slots[s.hoverIdx]
        ? s.slots[s.hoverIdx].cx
        : e.clientX - s.navLeft
      const hit = slotAtLocalX(localX, s.slots)
      const finalIdx = hit.idx
      const targetSlot = s.slots[finalIdx]
      if (targetSlot) {
        s.lead = Math.abs(targetSlot.cx - s.a.x) <= Math.abs(targetSlot.cx - s.b.x) ? 0 : 1
        s.t.x = targetSlot.cx
        s.t.q = targetSlot.q
      }
      s.dragging = false
      s.moving = true
      s.mouse.on = e.pointerType === "mouse"
      setDragIdx(-1)
      ripple(s.t.x, s.t.cy, 0.95)
      loop()
      if (!cancelled) {
        select(finalIdx)
        const targetHref = items[finalIdx]?.href
        if (targetHref?.startsWith("#")) {
          const ev = new CustomEvent("zae-navigate", { detail: { id: targetHref.slice(1) }, cancelable: true })
          if (window.dispatchEvent(ev)) window.location.assign(targetHref)
        } else if (targetHref) {
          window.location.assign(targetHref)
        }
      }
      window.setTimeout(() => { st.current.suppressClick = false }, 80)
    }
    s.down = false
    s.pointerId = -1
    s.hoverIdx = -1
  }

  return (
    <nav
      ref={navRef as any}
      className={["nimbus-nav", className].filter(Boolean).join(" ")}
      data-tone={tone}
      data-gl={gl}
      data-compact={compact === undefined ? undefined : String(compact)}
      data-refract={refract ? "on" : "off"}
      aria-label="Main"
      onKeyDown={onKeyDown}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={(e) => finishDrag(e, false)}
      onPointerCancel={(e) => finishDrag(e, true)}
      onPointerLeave={() => { if (!st.current.dragging) { st.current.mouse.on = false; loop() } }}
      style={{ ...(refract ? ({ "--n-refract": \`url(#\${refractId}) blur(2px)\` } as React.CSSProperties) : undefined), ...style }}
    >
      <style dangerouslySetInnerHTML={{ __html: NIMBUS_CSS }} />
      {refract && (
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <filter id={refractId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves="2" seed="7" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale="60" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
      <span className="nimbus-glass" aria-hidden="true" />
      <canvas className="nimbus-water" ref={canvasRef} aria-hidden="true" />
      <span className="nimbus-drop" ref={dropRef} aria-hidden="true" />
      {items.map((it, i) => {
        const kind = it.fx ?? "pop"
        const playing = fx.i === i && kind !== "none"
        const isCurrent = dragIdx >= 0 ? i === dragIdx : i === current
        const props = {
          ref: (el: HTMLElement | null) => { itemRefs.current[i] = el },
          className: "nimbus-item",
          draggable: false,
          "aria-current": i === current ? ("page" as const) : undefined,
          "data-drag-active": isCurrent ? "true" : undefined,
          onDragStart: (e: React.DragEvent) => e.preventDefault(),
          onClick: (e: React.MouseEvent) => {
            if (st.current.suppressClick) {
              e.preventDefault()
              st.current.suppressClick = false
              return
            }
            select(i)
          },
        }
        const content = (
          <>
            {it.icon && (
              <span className="nv-ico" key={playing ? fx.n : 0} data-fx={playing ? kind : undefined} ref={(el) => { iconRefs.current[i] = el }}>
                {it.icon}
              </span>
            )}
            <span className="nimbus-label">{it.label}</span>
          </>
        )
        return it.href ? (
          <a key={it.label + i} {...(props as any)} href={it.href} aria-label={it.label}>{content}</a>
        ) : (
          <button key={it.label + i} {...(props as any)} type="button" aria-label={it.label}>{content}</button>
        )
      })}
    </nav>
  )
}

/** alias for registries that import { Component } */
export { LiquidNavbar as Component }

export default LiquidNavbar
`,ld=`import { LiquidNavbar, NimbusIcons } from "@/components/ui/liquid-glass-navbar"

export default function Demo() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        padding: "0 16px",
        background: "#DCEBF5",
      }}
    >
      <LiquidNavbar
        tone="light"
        defaultActive={0}
        sound={false}
        items={[
          { label: "Home", icon: NimbusIcons.home, fx: "glow" },
          { label: "Explore", icon: NimbusIcons.globe, fx: "spin" },
          { label: "Flights", icon: NimbusIcons.plane, fx: "plane" },
          { label: "Weather", icon: NimbusIcons.drop, fx: "drop" },
          { label: "Profile", icon: NimbusIcons.user, fx: "wave" },
        ]}
      />
      <span
        style={{
          font: "500 12px/1 ui-sans-serif, -apple-system, 'Segoe UI', system-ui, sans-serif",
          color: "rgba(11,19,43,.5)",
        }}
      >
        by{" "}
        <a href="https://guglielmogiannattasio.it" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(11,19,43,.7)" }}>
          guglielmogiannattasio.it
        </a>
      </span>
    </div>
  )
}`,cd=`You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
\`\`\`tsx
liquid-glass-navbar.tsx
${sd.trim()}

demo.tsx
${ld}
\`\`\`

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them`,$r=o=>f.jsx("svg",{viewBox:"0 0 24 24",width:"18",height:"18",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:o}),Tn={home:$r(f.jsxs(f.Fragment,{children:[f.jsx("path",{d:"M3.5 11.2 12 4l8.5 7.2"}),f.jsx("path",{d:"M6 9.6V20h12V9.6"}),f.jsx("path",{className:"nv-door",d:"M10 20v-5h4v5Z"})]})),globe:$r(f.jsxs(f.Fragment,{children:[f.jsx("circle",{cx:"12",cy:"12",r:"8.5"}),f.jsx("path",{d:"M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17"})]})),plane:$r(f.jsx("path",{d:"M21 12.2 3.6 5.4l2.7 6.8-2.7 6.4L21 12.2Zm-14.7 0H13"})),drop:$r(f.jsx("path",{d:"M12 3.5s6 6.4 6 10.6a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5Z"})),user:$r(f.jsxs(f.Fragment,{children:[f.jsx("circle",{cx:"12",cy:"8.5",r:"3.8"}),f.jsx("path",{d:"M4.8 20c1.2-3.4 4-5 7.2-5s6 1.6 7.2 5"})]}))},ud=[{label:"Home",icon:Tn.home,fx:"glow"},{label:"Explore",icon:Tn.globe,fx:"spin"},{label:"Flights",icon:Tn.plane,fx:"plane"},{label:"Weather",icon:Tn.drop,fx:"drop"},{label:"Profile",icon:Tn.user,fx:"wave"}],rt=14,dd=`
.nimbus-nav{--n-tint:rgba(255,255,255,.14);--n-fg:#0B132B;--n-fg-soft:rgba(11,19,43,.6);--n-rim:rgba(255,255,255,.7);
  position:relative;display:inline-flex;align-items:center;gap:2px;padding:6px;border-radius:999px;isolation:isolate;touch-action:none;
  font-family:ui-sans-serif,-apple-system,"SF Pro Text","Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.nimbus-nav[data-tone="dark"]{--n-tint:rgba(10,18,40,.26);--n-fg:#F1F7FF;--n-fg-soft:rgba(241,247,255,.66);--n-rim:rgba(255,255,255,.34)}
.nimbus-glass{position:absolute;inset:0;border-radius:inherit;z-index:-2;overflow:hidden;background:var(--n-tint);
  -webkit-backdrop-filter:blur(10px) saturate(1.2) brightness(1.08);backdrop-filter:blur(10px) saturate(1.2) brightness(1.08);
  box-shadow:inset 0 1px 1px var(--n-rim),inset 0 0 0 1px rgba(255,255,255,.2),0 12px 32px -14px rgba(0,40,90,.5),0 2px 6px rgba(0,40,90,.1)}
.nimbus-nav[data-refract="on"] .nimbus-glass{-webkit-backdrop-filter:var(--n-refract,blur(2px)) saturate(1.2) brightness(1.08);backdrop-filter:var(--n-refract,blur(2px)) saturate(1.2) brightness(1.08)}
.nimbus-water{position:absolute;left:${-rt}px;top:${-rt}px;z-index:-1;pointer-events:none}
.nimbus-nav[data-gl="off"] .nimbus-water{display:none}
.nimbus-drop{display:none;position:absolute;top:6px;bottom:6px;left:0;border-radius:999px;z-index:-1;pointer-events:none;will-change:transform,width;
  background:radial-gradient(120% 140% at 30% 0%,rgba(255,255,255,.75),rgba(255,255,255,0) 55%),rgba(255,255,255,.38);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.95),inset 0 -2px 6px rgba(0,162,255,.22),inset 0 0 0 1px rgba(255,255,255,.55),0 6px 16px -6px rgba(0,70,140,.45)}
.nimbus-nav[data-gl="off"] .nimbus-drop{display:block}
.nimbus-item{position:relative;z-index:1;display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 16px;border:0;border-radius:999px;background:none;color:var(--n-fg-soft);
  font-family:inherit;font-weight:500;font-size:14px;line-height:1;letter-spacing:-.01em;text-decoration:none;cursor:pointer;transition:color .25s;-webkit-user-drag:none}
.nimbus-item:hover,.nimbus-item[aria-current="page"],.nimbus-item[data-drag-active="true"]{color:var(--n-fg)}
.nimbus-item:focus-visible{outline:2px solid #00A2FF;outline-offset:2px}
.nv-ico{position:relative;display:inline-flex;flex:none}
.nv-ico svg{transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.nimbus-item[aria-current="page"] .nv-ico svg,.nimbus-item[data-drag-active="true"] .nv-ico svg{transform:translateY(-1px) scale(1.08)}
.nv-door{fill:transparent}
.nv-ico[data-fx="pop"] svg{animation:nvPop .5s cubic-bezier(.3,1.6,.5,1) both}
@keyframes nvPop{0%{transform:scale(.72)}60%{transform:scale(1.2)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="plane"] svg{animation:nvPlane 1.15s cubic-bezier(.55,0,.3,1) both}
@keyframes nvPlane{0%{transform:none}12%{transform:translate(-3px,2px) rotate(7deg)}42%{transform:translate(64px,-26px) rotate(-24deg) scale(.9);opacity:0}43%{transform:translate(-60px,16px) rotate(-12deg) scale(.9);opacity:0}58%{opacity:1}80%{transform:translate(3px,-1px) rotate(2deg)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="plane"]::after{content:"";position:absolute;left:55%;top:48%;height:2px;width:46px;border-radius:2px;transform-origin:0 50%;
  background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.95));animation:nvTrail 1.15s ease-out both;pointer-events:none}
@keyframes nvTrail{0%,8%{opacity:0;transform:rotate(-22deg) scaleX(0)}30%{opacity:.9;transform:rotate(-22deg) scaleX(1)}55%,100%{opacity:0;transform:rotate(-22deg) translateX(30px) scaleX(.2)}}
.nv-ico[data-fx="drop"] svg{animation:nvDrop .95s cubic-bezier(.4,0,.3,1) both;transform-origin:50% 100%}
@keyframes nvDrop{0%{transform:translateY(-1px)}26%{transform:translateY(-13px) scale(.88,1.12)}46%{transform:translateY(3px) scale(1.3,.68)}62%{transform:translateY(-3px) scale(.92,1.08)}80%{transform:translateY(0) scale(1.04,.97)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="drop"]::before,.nv-ico[data-fx="drop"]::after{content:"";position:absolute;bottom:0;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:currentColor;opacity:0;pointer-events:none}
.nv-ico[data-fx="drop"]::before{animation:nvSplashL .95s ease-out both}
.nv-ico[data-fx="drop"]::after{animation:nvSplashR .95s ease-out both}
@keyframes nvSplashL{0%,44%{opacity:0;transform:none}50%{opacity:.9;transform:translate(-5px,-6px)}75%,100%{opacity:0;transform:translate(-11px,1px) scale(.4)}}
@keyframes nvSplashR{0%,44%{opacity:0;transform:none}50%{opacity:.9;transform:translate(5px,-7px)}75%,100%{opacity:0;transform:translate(12px,1px) scale(.4)}}
.nv-ico[data-fx="spin"] svg{animation:nvSpin 1s cubic-bezier(.2,.75,.25,1) both}
@keyframes nvSpin{0%{transform:perspective(80px) rotateY(0)}100%{transform:perspective(80px) rotateY(360deg) translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="glow"] svg{animation:nvHop .8s cubic-bezier(.3,1.4,.5,1) both;transform-origin:50% 100%}
@keyframes nvHop{0%{transform:none}30%{transform:translateY(-5px) scale(1.04,.96)}55%{transform:translateY(0) scale(1.12,.88)}75%{transform:translateY(-2px) scale(.98,1.04)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="glow"] .nv-door{animation:nvDoor 1.3s ease both}
@keyframes nvDoor{0%{fill:transparent}30%{fill:#FFF3A8}100%{fill:rgba(126,232,255,.6)}}
.nv-ico[data-fx="wave"] svg{animation:nvWave .9s ease-in-out both;transform-origin:50% 92%}
@keyframes nvWave{0%{transform:none}20%{transform:rotate(-15deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(4deg)}100%{transform:translateY(-1px) scale(1.08)}}
.nimbus-nav[data-compact="true"] .nimbus-item{padding:0 13px}
.nimbus-nav[data-compact="true"] .nimbus-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:400px){.nimbus-nav[data-compact="true"] .nimbus-item{padding:0 11px}.nimbus-nav[data-compact="true"]{padding:5px;gap:1px}}
@media (max-width:520px){.nimbus-nav:not([data-compact="false"]) .nimbus-item{padding:0 12px}.nimbus-nav:not([data-compact="false"]) .nimbus-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}
@media (prefers-reduced-motion:reduce){.nv-ico svg,.nv-ico::before,.nv-ico::after,.nv-door{animation:none!important;transition:none}}
`,fd="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",pd=`precision highp float;
uniform vec2 uRes;uniform float uDpr;uniform float uTime;uniform vec4 uPill;
uniform vec4 uBlob[6];uniform float uSy[6];uniform vec4 uRip[6];uniform vec3 uMouse;uniform float uDark;uniform float uAmb;
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float sdCap(vec2 p,vec4 B,float sy){p-=B.xy;p.y/=sy;p.x=max(abs(p.x)-B.z,0.);return(length(p)-B.w)*min(1.,sy);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float dropD(vec2 p){float d=1e4;for(int i=0;i<6;i++){if(uBlob[i].w>.5){d=smin(d,sdCap(p,uBlob[i],uSy[i]),13.);}}return d;}
float pillD(vec2 p){vec2 h=uPill.zw*.5;return sdRB(p-uPill.xy-h,h,h.y);}
float lens(float d,float w){float t=clamp(-d/w,0.,1.);return sqrt(1.-(1.-t)*(1.-t));}
float waves(vec2 p){float w=0.;
 for(int i=0;i<6;i++){vec4 R=uRip[i];if(R.w>0.){float x=length(p-R.xy)-R.z*240.;w+=R.w*exp(-R.z*1.7)*sin(x*.3)*exp(-x*x/700.);}}
 vec2 m=p-uMouse.xy;w+=uMouse.z*3.6*exp(-dot(m,m)/1000.);
 w+=uAmb*(sin(p.x*.05+uTime*1.2)*.45+sin(p.x*.13-uTime*.85+p.y*.2)*.25);return w;}
float H(vec2 p){float dp=pillD(p);return lens(dp,uPill.w*.36)*2.4+lens(dropD(p),11.)*7.5+waves(p)*smoothstep(0.,7.,-dp);}
float caus(vec2 p,float t){vec2 q=p;float c=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.1+t),cos(q.x*1.3-t*.7))*.6;c+=1./(1.+16.*abs(sin(q.x)*sin(q.y)));}return c/3.;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr;
 float dp=pillD(p);float dd=dropD(p);
 float h0=H(p);vec3 n=normalize(vec3(h0-H(p+vec2(1.,0.)),h0-H(p+vec2(0.,1.)),1.));
 vec3 V=vec3(0.,0.,1.);
 float spec=pow(max(dot(reflect(-normalize(vec3(-.45,-.8,.85)),n),V),0.),70.);
 float spec2=pow(max(dot(reflect(-normalize(vec3(.6,.75,.7)),n),V),0.),22.)*.3;
 float fres=clamp((1.-n.z)*4.,0.,1.);
 vec3 irid=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+fres*.85+p.x*.0028+uTime*.035));
 float pm=smoothstep(1.,-1.,dp);float dm=smoothstep(1.,-1.,dd)*smoothstep(1.,-2.,dp);
 float sh=smoothstep(9.,-9.,dropD(p-vec2(0.,5.)))*(1.-dm)*pm*(.11+.07*uDark);
 vec3 c=vec3(0.,.14,.36)*sh;float a=sh;
 float pa=clamp(pm*(fres*.5+spec*.9+spec2),0.,1.);
 c=mix(vec3(1.),irid,.5*fres)*pa+c*(1.-pa);a=pa+a*(1.-pa);
 float th=lens(dd,11.);
 float cs=caus((p+n.xy*th*18.)*.085,uTime*.9);
 vec3 tint=mix(vec3(.80,.95,1.),vec3(.55,.82,1.),uDark);
 float rim=dm*(1.-smoothstep(0.,8.,-dd));
 float cres=dm*smoothstep(.12,.55,dot(n.xy,normalize(vec2(.55,.85))))*smoothstep(0.,3.,-dd);
 float body=.5+.5*clamp(-n.y*3.,-1.,1.);
 float da=dm*(.26+.14*body)*(1.-.35*uDark);vec3 dc=mix(tint,vec3(1.),body*.6);
 float la=rim*.22;vec3 lc=mix(vec3(0.,.42,.78),vec3(.1,.55,.95),uDark);dc=lc*la+dc*da*(1.-la);da=la+da*(1.-la);
 la=clamp(cres*.7+smoothstep(.6,1.,cs)*.28*th*dm,0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=clamp(dm*(spec*1.2+spec2*.5),0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=dm*smoothstep(-2.,0.,dd)*.4;dc=mix(vec3(1.),irid,.35)*la+dc*(1.-la);da=la+da*(1.-la);
 c=dc+c*(1.-da);a=da+a*(1.-da);
 gl_FragColor=vec4(c,a);
}`;function hd(){return{a:{x:0,v:0},b:{x:0,v:0},sy:{s:1,v:0},lead:0,lagFrom:0,sats:[],rips:[],t:{x:0,cy:0,q:0,r:21},q:0,mouse:{x:0,y:0,s:0,on:!1},moving:!1,dragging:!1,down:!1,suppressClick:!1,pointerId:-1,startX:0,navLeft:0,hoverIdx:-1,slots:[],split:!1,ready:!1,w:0,h:0,visible:!0,reduce:!1,coarse:!1,raf:0,last:0,lastIdleDraw:0,time:0,glc:null}}function md(o){const e=o.getContext("webgl",{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!e)return null;const t=(c,u)=>{const h=e.createShader(c);return e.shaderSource(h,u),e.compileShader(h),e.getShaderParameter(h,e.COMPILE_STATUS)?h:null},n=t(e.VERTEX_SHADER,fd),r=t(e.FRAGMENT_SHADER,pd);if(!n||!r)return null;const i=e.createProgram();if(e.attachShader(i,n),e.attachShader(i,r),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return null;e.useProgram(i);const a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const s=e.getAttribLocation(i,"a");e.enableVertexAttribArray(s),e.vertexAttribPointer(s,2,e.FLOAT,!1,0,0);const l={};for(const c of["uRes","uDpr","uTime","uPill","uBlob","uSy","uRip","uMouse","uDark","uAmb"])l[c]=e.getUniformLocation(i,c);return{gl:e,u:l}}function gd(){if(typeof window>"u"||typeof CSS>"u"||window.matchMedia?.("(pointer: coarse)").matches||window.innerWidth<960)return!1;const o=navigator.userAgent;return/Chrome\/|Chromium\/|Edg\//.test(o)&&!/Firefox\//.test(o)&&!!CSS.supports?.("backdrop-filter","url(#a)")}function xd({items:o=ud,defaultActive:e=0,active:t,onChange:n,tone:r="light",compact:i,sound:a=!1,className:s,style:l}){const[c,u]=I.useState(e),h=t??c,m="nimbus-refract-"+I.useId().replace(/:/g,""),d=I.useRef(null),g=I.useRef(null),p=I.useRef(null),x=I.useRef([]),E=I.useRef([]),T=I.useRef(null),b=I.useRef(hd()),[w,R]=I.useState("on"),[O,C]=I.useState(!1),[A,M]=I.useState({i:-1,n:0}),[k,j]=I.useState(-1),D=r==="dark"?1:0,$=I.useRef(D);$.current=D;const G=I.useCallback(()=>{const v=b.current,P=v.t,y=Math.abs(v.a.x-v.b.x),z=Math.min(y/(2*(v.q+P.r)||1),1),B=P.r*(1-.3*z);if(v.glc){const{gl:N,u:W}=v.glc,Q=Math.min(window.devicePixelRatio||1,1.5);N.viewport(0,0,N.drawingBufferWidth,N.drawingBufferHeight),N.uniform2f(W.uRes,v.w+rt*2,v.h+rt*2),N.uniform1f(W.uDpr,Q),N.uniform1f(W.uTime,v.time),N.uniform4f(W.uPill,rt,rt,v.w,v.h);const S=new Float32Array(24),Ee=new Float32Array(6).fill(1),xt=v.lead===0?v.a:v.b,U=v.lead===0?v.b:v.a;S.set([xt.x,P.cy,v.q*(1-.25*z),P.r*(1-.12*z),U.x,P.cy,v.q*(1-.8*z),P.r*(1-.5*z)],0),Ee[0]=Ee[1]=v.sy.s,v.sats.slice(0,4).forEach((we,ct)=>S.set([we.x,we.y,0,we.r],8+ct*4)),N.uniform4fv(W.uBlob,S),N.uniform1fv(W.uSy,Ee);const he=new Float32Array(24);v.rips.slice(-6).forEach((we,ct)=>he.set([we.x,we.y,we.age,we.amp],ct*4)),N.uniform4fv(W.uRip,he),N.uniform3f(W.uMouse,v.mouse.x,v.mouse.y,v.mouse.s),N.uniform1f(W.uDark,$.current),N.uniform1f(W.uAmb,v.reduce?0:1),N.clearColor(0,0,0,0),N.clear(N.COLOR_BUFFER_BIT),N.drawArrays(N.TRIANGLES,0,3)}else if(p.current){const N=Math.min(v.a.x,v.b.x)-v.q-B-rt,W=y+2*(v.q+B);p.current.style.width=`${W}px`,p.current.style.transform=`translateX(${N}px) scaleY(${v.sy.s})`}},[]),J=I.useCallback((v,P)=>{const y=b.current,z=y.t;y.time+=v,y.q+=(z.q-y.q)*Math.min(1,v*(y.dragging?18:12));const B=[y.a,y.b];let N=!0;if(y.reduce)y.a.x=y.b.x=z.x,y.a.v=y.b.v=0,y.sy.s=1,y.sats=[];else{B.forEach((U,he)=>{const we=he===y.lead,ct=y.dragging?we?440:185:we?210:72,qt=y.dragging?we?38:24:we?25:13,He=y.dragging||we||P>=y.lagFrom?1:.08;U.v+=(ct*(z.x-U.x)-qt*U.v)*v*He,U.x+=U.v*v;const Ht=rt+6+y.q+z.r-3,De=rt+y.w-6-y.q-z.r+3;(U.x<Ht||U.x>De)&&(y.sy.v-=Math.min(Math.abs(U.v),900)*.0016,U.x=Math.max(Ht,Math.min(De,U.x)),U.v*=-.25),(Math.abs(z.x-U.x)>.3||Math.abs(U.v)>3)&&(N=!1)});const Q=B[y.lead],S=1-.2*Math.min(Math.abs(Q.v)/1500,1);y.sy.v+=(280*(S-y.sy.s)-9*y.sy.v)*v,y.sy.s+=y.sy.v*v,(Math.abs(y.sy.s-1)>.002||Math.abs(y.sy.v)>.02)&&(N=!1);const Ee=Math.abs(y.a.x-y.b.x),xt=z.r*(1-.3*Math.min(Ee/(2*(y.q+z.r)||1),1));if(!y.split&&y.moving&&Ee-2*z.q-2*xt>-6){y.split=!0;const U=B[1-y.lead],he=B[y.lead];[.3,.5,.72].forEach((we,ct)=>{y.sats.push({x:U.x+(he.x-U.x)*we+(Math.random()-.5)*6,y:z.cy+(Math.random()-.5)*10,vx:(U.v+he.v)*.45,vy:(Math.random()-.5)*60,r:5+Math.random()*3-ct*.5,k:70+Math.random()*90})})}y.sats=y.sats.filter(U=>(U.vx+=(U.k*(z.x-U.x)-9*U.vx)*v,U.vy+=(90*(z.cy-U.y)-7*U.vy)*v,U.x+=U.vx*v,U.y+=U.vy*v,U.x=Math.max(rt+8+U.r,Math.min(rt+y.w-8-U.r,U.x)),U.y=Math.max(z.cy-z.r+U.r,Math.min(z.cy+z.r-U.r,U.y)),Math.abs(z.x-U.x)<z.q+z.r*.5&&(U.r-=v*26),U.r>.6)),y.sats.length&&(N=!1)}!y.dragging&&y.moving&&N&&(y.moving=!1,(y.split||!y.reduce)&&y.rips.push({x:z.x,y:z.cy,age:0,amp:y.split?1.2:.7})),y.rips.forEach(Q=>Q.age+=v),y.rips=y.rips.filter(Q=>Q.age<2.4);const W=y.mouse.on?1:0;y.mouse.s+=(W-y.mouse.s)*Math.min(1,v*7)},[]),q=I.useCallback(()=>{const v=b.current;if(v.raf)return;v.last=performance.now();const P=y=>{const z=!!(v.dragging||v.moving||v.rips.length||v.sats.length||v.mouse.s>.01);if(!z&&v.lastIdleDraw&&y-v.lastIdleDraw<42){v.visible&&!v.reduce&&!v.coarse?v.raf=requestAnimationFrame(P):v.raf=0;return}const B=Math.min((y-v.last)/1e3,1/30);v.last=y,z||(v.lastIdleDraw=y),J(B,y),G();const N=!!(v.dragging||v.moving||v.rips.length||v.sats.length||v.mouse.s>.01);v.visible&&(N||!v.reduce&&!v.coarse)?v.raf=requestAnimationFrame(P):v.raf=0};v.raf=requestAnimationFrame(P)},[G,J]),Y=I.useCallback(()=>{const v=d.current,P=x.current[h];if(!v||!P)return;const y=b.current;if(y.dragging)return;y.w=v.offsetWidth,y.h=v.offsetHeight;const z=y.t;z.r=P.offsetHeight/2,z.q=Math.max(0,P.offsetWidth/2-z.r),z.cy=rt+P.offsetTop+P.offsetHeight/2;const B=rt+P.offsetLeft+P.offsetWidth/2;y.ready?Math.abs(B-z.x)>.5&&(y.lead=Math.abs(B-y.a.x)<=Math.abs(B-y.b.x)?0:1,y.lagFrom=performance.now()+70,y.moving=!0,y.split=!1):(y.a.x=y.b.x=B,y.q=z.q,y.ready=!0),z.x=B;const N=g.current;if(N){const W=Math.min(window.devicePixelRatio||1,1.5),Q=y.w+rt*2,S=y.h+rt*2;(N.width!==Math.round(Q*W)||N.height!==Math.round(S*W))&&(N.width=Math.round(Q*W),N.height=Math.round(S*W),N.style.width=`${Q}px`,N.style.height=`${S}px`)}q()},[h,q]);I.useEffect(()=>{C(gd());const v=b.current;v.reduce=!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,v.coarse=!!window.matchMedia?.("(pointer: coarse)").matches||window.innerWidth<768;const P=g.current;v.glc=P?md(P):null,v.glc||R("off");const y=N=>{N.preventDefault(),v.glc=null,R("off")};P?.addEventListener("webglcontextlost",y);const z=new IntersectionObserver(([N])=>{v.visible=N.isIntersecting,v.visible&&q()});d.current&&z.observe(d.current);const B=()=>{v.visible=document.visibilityState==="visible",v.visible&&q()};return document.addEventListener("visibilitychange",B),()=>{P?.removeEventListener("webglcontextlost",y),z.disconnect(),document.removeEventListener("visibilitychange",B),cancelAnimationFrame(v.raf),v.raf=0}},[q]),I.useLayoutEffect(()=>{b.current.ready=!1,Y()},[i,o.length]),I.useLayoutEffect(()=>{Y()},[Y]);const re=I.useRef(Y);re.current=Y,I.useEffect(()=>{let v=-1;const P=new ResizeObserver(()=>{const y=d.current?.offsetWidth??0;y!==v&&(v=y,b.current.ready=!1,re.current())});return d.current&&P.observe(d.current),()=>P.disconnect()},[]),I.useEffect(()=>{q()},[r,q]);const fe=(v,P)=>{const y=d.current.getBoundingClientRect();return{x:v-y.left+rt,y:P-y.top+rt}},_=(v,P,y)=>{const z=b.current;z.reduce||(z.rips.push({x:v,y:P,age:0,amp:y}),q())},xe=v=>{const P=E.current[v];if(!P)return null;const y=P.getBoundingClientRect();return fe(y.left+y.width/2,y.top+y.height/2)},ue=()=>{if(a)try{const v=window.AudioContext||window.webkitAudioContext,P=T.current||=new v,y=P.currentTime,z=P.createOscillator(),B=P.createGain();z.type="sine",z.frequency.setValueAtTime(420+Math.random()*80,y),z.frequency.exponentialRampToValueAtTime(1500,y+.07),B.gain.setValueAtTime(1e-4,y),B.gain.exponentialRampToValueAtTime(.16,y+.008),B.gain.exponentialRampToValueAtTime(1e-4,y+.16),z.connect(B).connect(P.destination),z.start(y),z.stop(y+.18)}catch{}},tt=v=>{const P=o[v]?.fx??(o[v]?.icon?"pop":"none");M(z=>({i:v,n:z.n+1})),ue();const y=xe(v);y&&P==="drop"&&setTimeout(()=>_(y.x,b.current.t.cy,1.4),430),y&&P==="plane"&&_(y.x,y.y,.6),v!==h&&(t===void 0&&u(v),n?.(v,o[v]))},Se=v=>{if(v.key!=="ArrowRight"&&v.key!=="ArrowLeft")return;v.preventDefault();const P=(h+(v.key==="ArrowRight"?1:-1)+o.length)%o.length;tt(P),x.current[P]?.focus()},Le=v=>{if(v.pointerType==="mouse"&&v.button!==0)return;const P=d.current;if(!P)return;const y=P.getBoundingClientRect(),z=b.current;z.navLeft=y.left-rt,z.down=!0,z.dragging=!1,z.suppressClick=!1,z.pointerId=v.pointerId,z.startX=v.clientX,z.hoverIdx=h,z.slots=o.map((N,W)=>{const Q=x.current[W];if(!Q)return{cx:z.t.x,q:z.t.q};const S=Q.offsetHeight/2;return{cx:rt+Q.offsetLeft+Q.offsetWidth/2,q:Math.max(0,Q.offsetWidth/2-S)}});const B={x:v.clientX-z.navLeft,y:v.clientY-y.top+rt};_(B.x,B.y,.8)},ze=(v,P)=>{if(!P.length)return{idx:0,cx:v,q:0};if(v<=P[0].cx)return{idx:0,cx:P[0].cx,q:P[0].q};const y=P.length-1;if(v>=P[y].cx)return{idx:y,cx:P[y].cx,q:P[y].q};let z=0,B=1/0,N=P[0].q;for(let W=0;W<P.length;W++){const Q=Math.abs(v-P[W].cx);if(Q<B&&(B=Q,z=W),W<y&&v>=P[W].cx&&v<=P[W+1].cx){const S=Math.max(1,P[W+1].cx-P[W].cx),Ee=(v-P[W].cx)/S;N=P[W].q+(P[W+1].q-P[W].q)*Ee}}return{idx:z,cx:v,q:N}},Oe=v=>{const P=b.current;if(P.down&&v.pointerId===P.pointerId&&P.slots.length){const z=Math.abs(v.clientX-P.startX);if(!P.dragging&&z>6){P.dragging=!0,P.suppressClick=!0,P.split=!1;try{d.current?.setPointerCapture(v.pointerId)}catch{}}if(P.dragging){const B=v.clientX-P.navLeft,N=ze(B,P.slots);P.lead=Math.abs(N.cx-P.a.x)<=Math.abs(N.cx-P.b.x)?0:1,P.t.x=N.cx,P.t.q=N.q,P.moving=!0,P.mouse.x=N.cx,P.mouse.y=P.t.cy,P.mouse.on=!0,N.idx!==P.hoverIdx&&(P.hoverIdx=N.idx,j(N.idx),ue(),_(N.cx,P.t.cy,.42)),q();return}}if(v.pointerType!=="mouse")return;const y=fe(v.clientX,v.clientY);P.mouse.x=y.x,P.mouse.y=y.y,P.mouse.on=!0,q()},$e=(v,P)=>{const y=b.current;if(!(!y.down||v.pointerId!==y.pointerId)){if(y.dragging){try{d.current?.releasePointerCapture(v.pointerId)}catch{}const z=P&&y.hoverIdx>=0&&y.slots[y.hoverIdx]?y.slots[y.hoverIdx].cx:v.clientX-y.navLeft,N=ze(z,y.slots).idx,W=y.slots[N];if(W&&(y.lead=Math.abs(W.cx-y.a.x)<=Math.abs(W.cx-y.b.x)?0:1,y.t.x=W.cx,y.t.q=W.q),y.dragging=!1,y.moving=!0,y.mouse.on=v.pointerType==="mouse",j(-1),_(y.t.x,y.t.cy,.95),q(),!P){tt(N);const Q=o[N]?.href;if(Q?.startsWith("#")){const S=new CustomEvent("zae-navigate",{detail:{id:Q.slice(1)},cancelable:!0});window.dispatchEvent(S)&&window.location.assign(Q)}else Q&&window.location.assign(Q)}window.setTimeout(()=>{b.current.suppressClick=!1},80)}y.down=!1,y.pointerId=-1,y.hoverIdx=-1}};return f.jsxs("nav",{ref:d,className:["nimbus-nav",s].filter(Boolean).join(" "),"data-tone":r,"data-gl":w,"data-compact":i===void 0?void 0:String(i),"data-refract":O?"on":"off","aria-label":"Main",onKeyDown:Se,onPointerDown:Le,onPointerMove:Oe,onPointerUp:v=>$e(v,!1),onPointerCancel:v=>$e(v,!0),onPointerLeave:()=>{b.current.dragging||(b.current.mouse.on=!1,q())},style:{...O?{"--n-refract":`url(#${m}) blur(2px)`}:void 0,...l},children:[f.jsx("style",{dangerouslySetInnerHTML:{__html:dd}}),O&&f.jsx("svg",{width:"0",height:"0",style:{position:"absolute"},"aria-hidden":"true",children:f.jsxs("filter",{id:m,x:"0",y:"0",width:"100%",height:"100%",colorInterpolationFilters:"sRGB",children:[f.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.006 0.02",numOctaves:"2",seed:"7",result:"noise"}),f.jsx("feGaussianBlur",{in:"noise",stdDeviation:"2",result:"soft"}),f.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"soft",scale:"60",xChannelSelector:"R",yChannelSelector:"G"})]})}),f.jsx("span",{className:"nimbus-glass","aria-hidden":"true"}),f.jsx("canvas",{className:"nimbus-water",ref:g,"aria-hidden":"true"}),f.jsx("span",{className:"nimbus-drop",ref:p,"aria-hidden":"true"}),o.map((v,P)=>{const y=v.fx??"pop",z=A.i===P&&y!=="none",B=k>=0?P===k:P===h,N={ref:Q=>{x.current[P]=Q},className:"nimbus-item",draggable:!1,"aria-current":P===h?"page":void 0,"data-drag-active":B?"true":void 0,onDragStart:Q=>Q.preventDefault(),onClick:Q=>{if(b.current.suppressClick){Q.preventDefault(),b.current.suppressClick=!1;return}tt(P)}},W=f.jsxs(f.Fragment,{children:[v.icon&&f.jsx("span",{className:"nv-ico","data-fx":z?y:void 0,ref:Q=>{E.current[P]=Q},children:v.icon},z?A.n:0),f.jsx("span",{className:"nimbus-label",children:v.label})]});return v.href?f.jsx("a",{...N,href:v.href,"aria-label":v.label,children:W},v.label+P):f.jsx("button",{...N,type:"button","aria-label":v.label,children:W},v.label+P)})]})}function bd(o){return o<0?0:o>1?1:o}function Ca(o){const e=bd(o);return e*e*(3-2*e)}function vd(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function _d(){const o=I.useRef(null),e=I.useRef(null);return I.useEffect(()=>{const t=o.current,n=e.current;if(!t||!n)return;const r=n.getContext("2d",{alpha:!0});if(!r)return;const i=typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,a=vd(20261211),s=[],l=190;for(let k=0;k<l;k++){const j=a(),D=j<.52?"190, 212, 255":j<.84?"244, 239, 230":"255, 206, 158",$=Math.pow(a(),4.2);s.push({x:a(),y:a(),r:.55+$*1.45,baseAlpha:.22+$*.72,speed:.6+a()*1.9,phase:a()*Math.PI*2,rgb:D,flare:$>.72})}let c=1,u=1,h=1,m=0,d=0,g=0,p=!1;const x=k=>{r.clearRect(0,0,c,u);for(let j=0;j<s.length;j++){const D=s[j],$=i?.85:.62+.38*Math.sin(k*D.speed+D.phase),G=D.baseAlpha*$,J=D.x*c,q=D.y*u;if(D.flare){const Y=D.r*4.2,re=r.createRadialGradient(J,q,0,J,q,Y);re.addColorStop(0,`rgba(${D.rgb}, ${Math.min(1,G*.55).toFixed(3)})`),re.addColorStop(1,`rgba(${D.rgb}, 0)`),r.fillStyle=re,r.beginPath(),r.arc(J,q,Y,0,Math.PI*2),r.fill()}r.fillStyle=`rgba(${D.rgb}, ${G.toFixed(3)})`,r.beginPath(),r.arc(J,q,D.r,0,Math.PI*2),r.fill()}},E=()=>{p&&(p=!1,cancelAnimationFrame(m),m=0)},T=()=>{if(p||document.visibilityState!=="visible")return;if(i){x(0);return}p=!0;const k=j=>{p&&(x(j*.001),m=requestAnimationFrame(k))};m=requestAnimationFrame(k)},b=()=>{c=Math.max(1,window.innerWidth),u=Math.max(1,window.innerHeight),h=Math.min(1.5,window.devicePixelRatio||1),n.width=Math.round(c*h),n.height=Math.round(u*h),n.style.width=`${c}px`,n.style.height=`${u}px`,r.setTransform(h,0,0,h,0,0),g>.015&&x(performance.now()*.001)},w=()=>{const k=window.innerHeight||800,j=document.getElementById("about")??document.getElementById("portfolio"),D=document.getElementById("certifications"),$=document.getElementById("experience");let G=1;if(j){const q=j.getBoundingClientRect();G=Ca((k*1.4-q.bottom)/Math.max(240,k*1.18))}else if($){const q=$.getBoundingClientRect();G=Ca((k*1-q.top)/Math.max(240,k*.75))}let J=1;if(D){const q=D.getBoundingClientRect();J=Ca((q.top-k*.25)/Math.max(240,k*.75))}return Math.min(G,J)},R=()=>{d=0;const k=w();g=k,t.style.opacity=k.toFixed(4),t.style.visibility=k>.005?"visible":"hidden",k>.015?T():E()},O=()=>{d||(d=requestAnimationFrame(R))},C=()=>{b(),O()},A=()=>{document.visibilityState==="visible"&&g>.015?T():E()};b(),R(),window.addEventListener("scroll",O,{passive:!0}),window.addEventListener("resize",C),window.addEventListener("zae-nav-scroll-end",O),document.addEventListener("visibilitychange",A);const M=window.setTimeout(R,280);return()=>{E(),d&&cancelAnimationFrame(d),window.clearTimeout(M),window.removeEventListener("scroll",O),window.removeEventListener("resize",C),window.removeEventListener("zae-nav-scroll-end",O),document.removeEventListener("visibilitychange",A)}},[]),f.jsxs("div",{ref:o,"aria-hidden":"true","data-slot":"galaxy-backdrop",style:{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden",opacity:0,visibility:"hidden",willChange:"opacity",background:"radial-gradient(120% 100% at 50% 50%, #050510 0%, #030309 58%, #010206 100%)"},children:[f.jsx("div",{style:{position:"absolute",inset:"-12%",background:"radial-gradient(48% 42% at 14% 26%, rgba(118, 36, 152, 0.24) 0%, rgba(72, 22, 108, 0.11) 46%, transparent 78%)"}}),f.jsx("div",{style:{position:"absolute",inset:"-10%",background:"radial-gradient(46% 38% at 18% 78%, rgba(132, 32, 48, 0.20) 0%, rgba(76, 18, 56, 0.08) 50%, transparent 80%)"}}),f.jsx("div",{style:{position:"absolute",inset:"-8%",background:"radial-gradient(42% 34% at 38% 50%, rgba(212, 104, 42, 0.17) 0%, rgba(168, 70, 26, 0.08) 44%, transparent 78%)"}}),f.jsx("div",{style:{position:"absolute",inset:"-10%",background:"radial-gradient(54% 48% at 84% 48%, rgba(28, 86, 156, 0.20) 0%, rgba(18, 48, 108, 0.09) 48%, transparent 82%)"}}),f.jsx("div",{style:{position:"absolute",inset:0,background:"radial-gradient(95% 75% at 50% 50%, transparent 45%, rgba(1, 2, 6, 0.55) 100%)"}}),f.jsx("canvas",{ref:e,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%"}})]})}const rr={background:"#03030b",blue:"#2c55ff",violet:"#8a3dff",magenta:"#ff3fc8",cyan:"#86e6ff",gold:"#ffc35c"},yd=[`Fractal noise
Optical flare`,"Polar coordinates",`Sphere warp
Mesh warp`,`Radial blur
Displacement
Wave warp`,"Final"],wd='"Space Grotesk", "Sora", "Inter", "Helvetica Neue", Arial, sans-serif',Td='"JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace',kd="M0-1C.07-.24.24-.07 1 0 .24.07.07.24 0 1-.07.24-.24.07-1 0-.24-.07-.07-.24 0-1Z",Sd=2600,Ed=3200,Cd=1700,Ja=Math.PI*2,Hl=.1,eo=.28,Rd=.38,Gl=.05,Je=o=>o<=0?0:o>=1?1:o,Et=(o,e,t)=>o+(e-o)*t,At=o=>o*o*(3-2*o),Ra=[[0,0],[.16,.22],[.27,.26],[.55,.62],[.66,.66],[.84,.9],[1,1]];function Md(o){if(o<=0)return 0;if(o>=1)return 1;for(let e=0;e<Ra.length-1;e++){const[t,n]=Ra[e],[r,i]=Ra[e+1];if(o<=r)return n+(i-n)*At((o-t)/(r-t))}return 1}function Pd(o){const e=Je(o);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function ms(o){const e=Je(o)*4,t=Math.min(3,Math.floor(e));return t+At(Je((e-t-.3)/.7))}function gs(o,e){if(e<1)return-1;const t=Math.min(4,Math.max(0,o));return Math.min(e-1,Math.round(t/4*(e-1)))}function Ro(o){const e=Math.max(1,.92/Math.max(o,.1));return{zoom:e,w:o*e,h:e}}function Mo(o){const e=Ro(o),t=-Math.min(e.w*.3,.52),n=-e.h*.2,r=Et(1.05,.5,Je((o-.5)/1)),i=Math.min((e.w/2-t)/Math.cos(r),(e.h/2-n)/Math.sin(r));return{x:t,y:n,tail:r,room:i}}function Ad(o,e){const{zoom:t,w:n,h:r}=Ro(e),i=At(Je(o)),a=At(Je(o-1)),s=At(Je(o-2)),l=At(Je(o-3));let c=Math.max(.02,i*Ja);const u=(1-i)*n/c;let h=0,m=r/2*(1-i)+u,d=-Math.PI/2,g=Et(1/r,2.6,i);d+=a*Math.PI,c=Et(c,.85,a),m=Et(m,-.3,a),g=Et(g,1.45,a);const p=Mo(e);d=Et(d,p.tail,s),c=Et(c,.55,s),h=Et(h,p.x,s),m=Et(m,p.y,s),g=Et(g,Math.max(.75,.8/(p.room*.92)),s);const x=At(Je((c/Ja-.9)/.1));return{zoom:t,ax:h,ay:m,beta:d,phi:c,rho0:u,kv:g,vf:Et(1,.32,s),narrow:Et(Et(1,.55,a),.3,s),wave:s,bulge:a*(1-s),edge:Je(i*4)*(1-x),closed:x,star:l,lines:l}}function Id(o,e){const t=Mo(e),n=Je(o),r=Pd(n),i=t.x*.15+.22,a=t.y-.1,s=1-r;return{x:s*s*t.x+2*s*r*i+r*r*0,y:s*s*t.y+2*s*r*a+r*r*Hl,r:Et(Gl,eo,At(Je((n-.08)/.8))),rot:Et(0,Rd+Ja,r),mode:At(Je((n-.3)/.55)),comet:1-At(Je((n-.05)/.5)),retract:At(Je(n/.5)),lines:1-At(Je((n-.4)/.4)),bloom:Math.exp(-Math.pow((n-.32)/.08,2))}}function xs(o){const e=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(o).trim());if(!e)return null;const t=e[1].length===3?e[1].replace(/./g,n=>n+n):e[1];return[0,2,4].map(n=>parseInt(t.slice(n,n+2),16)/255)}const Od=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,Dd=`
precision highp float;

uniform vec2 uRes;
uniform float uZoom;
uniform float uTime;

uniform vec2 uApex;
uniform float uBeta;
uniform float uPhi;
uniform float uRho0;
uniform float uKv;
uniform float uVf;
uniform float uNarrow;
uniform float uWave;
uniform float uBulge;
uniform float uEdge;
uniform float uClosed;
uniform float uComet;
uniform float uLines;
uniform float uLineDir;

uniform vec2 uStarC;
uniform float uStarR;
uniform float uStarAmt;
uniform float uStarMode;
uniform float uStarRot;
uniform float uSwirl;
uniform vec2 uTilt;
uniform float uHoleOpen;
uniform float uFlash;
uniform float uBloom;

uniform vec3 uPtr;
uniform vec3 uBg;
uniform vec3 uBlue;
uniform vec3 uViolet;
uniform vec3 uMagenta;
uniform vec3 uCyan;
uniform vec3 uGold;
uniform float uExposure;
uniform float uGrain;

#define PI 3.14159265
#define TAU 6.28318531

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Value noise that tiles every 'per' cells across x, so the sheet closes into
// a ring without a seam.
float pnoise(vec2 p, float per) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);
  float x0 = mod(i.x, per);
  float x1 = mod(i.x + 1.0, per);
  float a = hash(vec2(x0, i.y));
  float b = hash(vec2(x1, i.y));
  float c = hash(vec2(x0, i.y + 1.0));
  float d = hash(vec2(x1, i.y + 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

float fbm(vec2 p, float per) {
  float s = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    s += amp * pnoise(p, per);
    p = p * 2.0 + vec2(0.0, 17.3);
    per *= 2.0;
    amp *= 0.5;
  }
  return s / 0.9375;
}

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, s, -s, c);
}

// The one layer everything is made of: ridged fractal-noise curtains hanging
// from a flare along v = 0, in sheet space (u across 0–1, v down).
vec3 sheet(float u, float v, float t) {
  float X = u * 20.0;
  float vy = v * uVf;
  float w = fbm(vec2(X * 0.5, vy * 1.3 - t * 0.12), 10.0);
  float wave = sin(v * 9.0 - t * 2.2) * uWave * 0.9;
  float n = fbm(vec2(X + (w - 0.5) * 5.0 + wave, vy * 1.6 - t * 0.22), 20.0);
  float ridge = 1.0 - abs(n * 2.0 - 1.0);
  float ribbons = pow(ridge, mix(5.0, 2.6, uWave));
  float blob = pnoise(vec2(X * 0.25, v * 2.2 - t * 0.18), 5.0);
  float len = 0.5 + 0.42 * pnoise(vec2(X * 0.5, 3.7 + t * 0.03), 10.0);
  float body = smoothstep(len + 0.08, len - 0.42, v) * smoothstep(-0.02, 0.07, v);
  float I = ribbons * body * (0.3 + 1.25 * blob);

  float hue = pnoise(vec2(X * 0.5, v * 0.7 + t * 0.04 + 9.0), 10.0);
  vec3 c = mix(uBlue, uViolet, smoothstep(0.22, 0.58, hue));
  c = mix(c, uMagenta, smoothstep(0.6, 0.9, hue) * 0.85);
  vec3 col = c * I * 1.7;
  // chromatic fringe where a ribbon turns hot, warm on one side, cool on the other
  float fringe = smoothstep(0.42, 0.62, I) * smoothstep(1.0, 0.68, I);
  col += mix(uGold, uCyan, smoothstep(0.3, 0.7, hue)) * fringe * 0.55;
  col += vec3(1.0, 0.97, 0.93) * smoothstep(0.72, 1.25, I) * 1.4;

  // the optical flare the sheet hangs from
  float across = mix(1.0 - 0.7 * smoothstep(0.0, 0.5, abs(u - 0.5)), 1.0, uClosed);
  float flare = exp(-abs(v) * 6.5) * 0.6 + exp(-abs(v) * 30.0) * 1.3;
  col += mix(uCyan, vec3(1.0), 0.45) * flare * across;

  // sparks drifting down the curtains
  vec2 g = vec2(u * 64.0, v * 20.0 - t * 0.7);
  vec2 id = floor(g);
  id.x = mod(id.x, 64.0);
  float h = hash(id + 11.0);
  vec2 off = vec2(hash(id + 3.7), hash(id + 9.1)) - 0.5;
  float spark = step(0.93, h) * smoothstep(0.17, 0.0, length(fract(g) - 0.5 - off * 0.6));
  spark *= (0.55 + 0.45 * sin(t * 6.0 + h * 40.0)) * smoothstep(0.05, 0.2, v) * smoothstep(1.15, 0.6, v);
  col += mix(uGold, vec3(1.0), 0.35) * spark * 1.5;
  return col;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 a = p * uZoom;
  float t = uTime;

  // the pointer is a displacement pass by hand: a small eddy that drags the light
  vec2 pd = a - uPtr.xy;
  float pr = dot(pd, pd);
  vec2 aw = uPtr.xy + rot(uPtr.z * 1.5 * exp(-pr * 14.0)) * pd * (1.0 - uPtr.z * 0.22 * exp(-pr * 24.0));

  vec3 col = uBg + uBlue * 0.05 * smoothstep(1.2, 0.0, length(p));
  float alpha = 1.0;

  if (uComet > 0.001) {
    vec2 d = aw - uApex;
    float rho = length(d);
    float ang = mod(atan(d.y, d.x) - uBeta + PI, TAU) - PI;
    float v = (rho - uRho0) * uKv;
    float u = ang / uPhi * (1.0 - uBulge * 0.45 * sin(clamp(v, 0.0, 1.0) * PI)) + 0.5;
    float mask = mix(1.0, smoothstep(0.0, 0.07, u) * smoothstep(1.0, 0.93, u), uEdge);
    col += sheet(0.5 + (u - 0.5) * uNarrow, v, t) * mask * uComet;
    col += mix(uViolet, uCyan, 0.5) * exp(-pr * 70.0) * uPtr.z * 0.1;
  }

  // speed lines streaming back past the comet
  if (uLines > 0.001) {
    vec2 dir = vec2(cos(uLineDir), sin(uLineDir));
    float along = dot(a, dir);
    float across = dot(a, vec2(-dir.y, dir.x)) * 38.0;
    float h = hash(vec2(floor(across), 3.1));
    float lane = fract(across) - 0.5;
    float seg = fract(along * 0.45 - t * (0.5 + h * 1.3) + h * 9.0);
    float line = step(0.8, h) * exp(-lane * lane * 40.0) * smoothstep(0.0, 0.08, seg) * smoothstep(0.42, 0.1, seg);
    col += mix(uBlue, uViolet, hash(vec2(h, 1.0))) * line * uLines * 0.85;
  }

  if (uStarAmt > 0.001) {
    vec2 q = a - uStarC;
    float den = max(0.2, 1.0 + dot(q, uTilt));
    q /= den;
    float rr = length(q);
    float R = max(uStarR, 0.0001);
    q = rot(uStarRot + uSwirl * min(rr / R, 3.0)) * q;
    float e = mix(0.46, 0.6, uStarMode);
    vec2 qa = abs(q) / R + 0.00001;
    float ang = atan(q.y, q.x);
    float roundedSquare = pow(pow(qa.x, e) + pow(qa.y, e), 1.0 / e);
    float S = roundedSquare;

    // the sparkle riding the comet's head: a crisp white star in a magenta halo
    vec3 spark = vec3(1.0) * smoothstep(1.0, 0.5, S) * 2.4;
    spark += mix(uMagenta, uViolet, 0.35) * (0.7 / (1.0 + S * S * 0.5));
    spark += uMagenta * exp(-rr / R * 0.8) * 0.5;
    col += spark * uStarAmt * (1.0 - uStarMode);

    if (uStarMode > 0.001) {
      // the portal: a star-shaped hole in a dark membrane, white-hot inside,
      // with thin-film bands running round the rim
      float aa = 2.5 * uZoom * den / (uRes.y * R);
      float inside = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, S);
      float sf = S + 0.05 * sin(ang * 2.0 + t * 0.6) + 0.03 * sin(rr / R * 9.0 - t);
      vec3 ic = vec3(2.6, 2.55, 2.7);
      ic = mix(ic, mix(vec3(1.6), uMagenta * 1.9, 0.65), smoothstep(0.42, 0.66, sf));
      ic = mix(ic, uViolet * 1.7, smoothstep(0.66, 0.82, sf));
      ic = mix(ic, uCyan * 1.7, smoothstep(0.82, 0.94, sf));
      ic += vec3(0.9, 0.95, 1.0) * smoothstep(0.93, 1.0, S) * 1.3;

      float o = max(S - 1.0, 0.0);
      float fold = 0.5 + 0.5 * sin(ang * 2.0 + 0.7);
      vec3 mem = mix(uBg, uBlue, 0.1) * 1.3;
      mem += uBlue * (0.1 + 0.16 * fold) * exp(-o * 0.55);
      mem += uBlue * 0.45 * exp(-o * 4.5) + uCyan * 0.75 * exp(-o * 26.0);
      mem -= vec3(0.05) * exp(-o * 9.0) * (1.0 - exp(-o * 60.0));
      float rays = pow(0.5 + 0.5 * sin(ang * 6.0 + sin(ang * 3.0 + t * 0.2) * 1.6 + t * 0.05), 7.0);
      mem += mix(uCyan, vec3(1.0), 0.4) * rays * exp(-rr / R * 0.7) * 0.7;
      // light spilling past the rim
      mem += mix(uCyan, vec3(1.0), 0.6) * exp(-o * 7.0) * 0.32;

      vec3 portal = mix(max(mem, vec3(0.0)), ic, inside);
      col = mix(col, portal, uStarMode);
      float hole = inside * (1.0 - smoothstep(0.5, 0.88, S));
      alpha = 1.0 - uHoleOpen * hole * uStarMode;
    }
  }

  // the star catching: a bloom off the star, not a white frame
  float bd = length(a - uStarC);
  col += vec3(1.0, 0.95, 1.0) * uBloom * (exp(-bd * 18.0) * 3.0 + exp(-bd * 5.5) * 1.1 + 0.03);

  col = 1.0 - exp(-col * uExposure);
  col *= 1.0 - 0.5 * smoothstep(0.35, 1.25, length(p * vec2(0.9, 1.0)));
  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 311.0) - 0.5) * uGrain;
  col = mix(col, vec3(1.0), uFlash);
  alpha = mix(alpha, 1.0, uFlash);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);
}
`,zd=["uRes","uZoom","uTime","uApex","uBeta","uPhi","uRho0","uKv","uVf","uNarrow","uWave","uBulge","uEdge","uClosed","uComet","uLines","uLineDir","uStarC","uStarR","uStarAmt","uStarMode","uStarRot","uSwirl","uTilt","uHoleOpen","uFlash","uBloom","uPtr","uBg","uBlue","uViolet","uMagenta","uCyan","uGold","uExposure","uGrain"];function Nd(o,e,t){const n=o.createProgram();if(!n)return null;for(const[r,i]of[[o.VERTEX_SHADER,e],[o.FRAGMENT_SHADER,t]]){const a=o.createShader(r);if(!a)return null;if(o.shaderSource(a,i),o.compileShader(a),!o.getShaderParameter(a,o.COMPILE_STATUS))return o.deleteShader(a),null;o.attachShader(n,a),o.deleteShader(a)}return o.linkProgram(n),o.getProgramParameter(n,o.LINK_STATUS)?n:null}function Ld(){const[o,e]=I.useState(!1);return I.useEffect(()=>{if(typeof matchMedia>"u")return;const t=matchMedia("(prefers-reduced-motion: reduce)"),n=()=>e(t.matches);return n(),t.addEventListener("change",n),()=>t.removeEventListener("change",n)},[]),o}const Fd=`
.pcp-root {
  position: relative;
  width: 100%;
  overflow: hidden;
  isolation: isolate;
  -webkit-tap-highlight-color: transparent;
}
.pcp-root:not([data-phase="done"]):not([data-overlay="true"]) { background: var(--pcp-bg); }
.pcp-root[data-overlay="true"] { pointer-events: none; }
.pcp-root[data-overlay="true"] .pcp-gate { pointer-events: auto; }
.pcp-root[data-overlay="true"][data-phase="lift"] .pcp-gate { pointer-events: none; }
.pcp-root svg, .pcp-root canvas, .pcp-root img { max-width: none; }
.pcp-dest {
  position: absolute;
  inset: 0;
  overflow-y: auto;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.5s ease;
}
.pcp-root[data-phase="lift"] .pcp-dest, .pcp-dest[data-active="true"] { opacity: 1; pointer-events: auto; }
.pcp-gate {
  position: absolute;
  inset: 0;
  z-index: 10;
  background: var(--pcp-bg);
  color: #f3f1ff;
  font-family: var(--pcp-mono);
  cursor: pointer;
  outline: none;
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
}
.pcp-root[data-phase="lift"] .pcp-gate { pointer-events: none; }
.pcp-root[data-phase="lift"][data-hole="true"] .pcp-gate {
  background: transparent;
  opacity: 0;
  transition: opacity 0.4s ease var(--pcp-lift-delay, 1.25s);
}
.pcp-root[data-phase="lift"][data-hole="true"][data-gl="false"] .pcp-gate { transition-delay: 0.3s; }
.pcp-gate:focus-visible .pcp-frame { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--pcp-cyan) 45%, transparent); }
.pcp-layer, .pcp-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}

/* ---- no WebGL: the same story in CSS, smaller ---- */
.pcp-fallback {
  background:
    radial-gradient(circle at 50% 50%, var(--pcp-magenta) 0%, transparent 28%),
    radial-gradient(ellipse 60% 45% at 50% 50%, var(--pcp-violet) 0%, transparent 70%),
    radial-gradient(ellipse 90% 70% at 50% 40%, var(--pcp-blue) 0%, transparent 75%),
    var(--pcp-bg);
  opacity: calc(0.25 + var(--pcp-p) * 0.5);
  transition: opacity 1s ease;
}
.pcp-root:not([data-phase="load"]) .pcp-fallback { opacity: 0.9; }
.pcp-fbstar {
  position: absolute;
  left: 50%;
  top: 50%;
  width: calc(var(--pcp-u) * 0.6);
  height: calc(var(--pcp-u) * 0.6);
  margin: calc(var(--pcp-u) * -0.3) 0 0 calc(var(--pcp-u) * -0.3);
  fill: #fff;
  filter: drop-shadow(0 0 calc(var(--pcp-u) * 0.03) var(--pcp-magenta)) drop-shadow(0 0 calc(var(--pcp-u) * 0.08) var(--pcp-cyan));
  transform: scale(calc(0.05 + var(--pcp-p) * 0.2));
  transition: transform 1.6s cubic-bezier(0.5, 0, 0.1, 1);
}
.pcp-root:not([data-phase="load"]) .pcp-fbstar { transform: rotate(45deg) scale(1); }

/* ---- the compositing grid ---- */
.pcp-grid {
  background-image:
    linear-gradient(rgba(255, 196, 140, 0.065) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 196, 140, 0.065) 1px, transparent 1px);
  background-size: calc(var(--pcp-u) * 0.065) calc(var(--pcp-u) * 0.065);
  background-position: 50% 50%;
  mix-blend-mode: screen;
  -webkit-mask-image: radial-gradient(ellipse at 50% 50%, #000 30%, transparent 85%);
  mask-image: radial-gradient(ellipse at 50% 50%, #000 30%, transparent 85%);
  transition: opacity 1.4s ease;
}
.pcp-root:not([data-phase="load"]) .pcp-grid { opacity: 0; }

/* ---- letterbox ---- */
.pcp-bar {
  position: absolute;
  left: 0;
  right: 0;
  height: calc(var(--pcp-u) * 0.065);
  background: #000;
  pointer-events: none;
  transition: transform 1.1s cubic-bezier(0.7, 0, 0.2, 1);
}
.pcp-bar-top { top: 0; transform: translateY(-101%); }
.pcp-bar-bot { bottom: 0; transform: translateY(101%); }
.pcp-root[data-phase="ignite"] .pcp-bar, .pcp-root[data-phase="reveal"] .pcp-bar { transform: none; }

/* ---- HUD ---- */
.pcp-hud {
  position: absolute;
  inset: 0;
  pointer-events: none;
  font-size: clamp(9px, calc(var(--pcp-u) * 0.017), 13px);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transition: opacity 0.7s ease;
}
.pcp-root[data-phase="lift"] .pcp-hud { opacity: 0; }
.pcp-bl {
  position: absolute;
  left: calc(var(--pcp-u) * 0.05);
  bottom: calc(var(--pcp-u) * 0.05);
  transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.6, 0, 0.2, 1);
}
.pcp-root:not([data-phase="load"]) .pcp-bl { opacity: 0; transform: translateY(1.2em); }
.pcp-count {
  font-family: var(--pcp-display);
  font-size: clamp(30px, calc(var(--pcp-u) * 0.13), 112px);
  font-weight: 300;
  line-height: 0.9;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  margin: 0;
  text-shadow: -1px 0 color-mix(in srgb, var(--pcp-cyan) 60%, transparent), 1px 0 color-mix(in srgb, var(--pcp-magenta) 60%, transparent);
}
.pcp-count small { font-size: 0.3em; letter-spacing: 0.1em; margin-left: 0.3em; vertical-align: top; opacity: 0.6; }
.pcp-segs { display: flex; gap: 4px; margin-top: 0.9em; width: clamp(120px, calc(var(--pcp-u) * 0.36), 300px); }
.pcp-seg { position: relative; flex: 1; height: 2px; background: rgba(255, 224, 195, 0.16); overflow: hidden; }
.pcp-seg::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, var(--pcp-cyan), var(--pcp-violet), var(--pcp-magenta));
  transform-origin: 0 50%;
  transform: scaleX(clamp(0, calc(var(--pcp-p) * 4 - var(--k)), 1));
}

/* ---- the wordmark & logo under the portal ---- */
.pcp-title {
  position: absolute;
  left: 0;
  right: 0;
  padding: 0 16px;
  text-align: center;
  pointer-events: none;
  transition: opacity 0.6s ease, transform 1.7s cubic-bezier(0.6, 0, 0.3, 1), filter 1.2s ease;
}
.pcp-root[data-phase="lift"] .pcp-title { opacity: 0; transform: scale(1.35); filter: blur(10px); }
.pcp-logo {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: clamp(8px, calc(var(--pcp-u) * 0.015), 14px);
  opacity: 0;
  filter: blur(12px);
  transform: translateY(0.35em) scale(0.84);
  transition: opacity 0.9s ease 0.02s, filter 1.1s ease 0.02s, transform 1.25s cubic-bezier(0.15, 0.8, 0.15, 1) 0.02s;
}
.pcp-root[data-phase="reveal"] .pcp-logo,
.pcp-root[data-phase="lift"] .pcp-logo {
  opacity: 1;
  filter: blur(0);
  transform: none;
}
.pcp-word {
  margin: 0;
  font-family: var(--pcp-display);
  font-size: clamp(26px, calc(var(--pcp-u) * 0.085), 110px);
  font-weight: 300;
  letter-spacing: 0.34em;
  text-indent: 0.34em;
  text-transform: uppercase;
  line-height: 1;
  white-space: nowrap;
}
.pcp-root[data-has-logo="true"] .pcp-word {
  font-size: clamp(22px, calc(var(--pcp-u) * 0.064), 86px);
}
.pcp-root.zae-transition[data-phase="ignite"] .pcp-bl,
.pcp-root.zae-transition[data-phase="reveal"] .pcp-bl {
  opacity: 1;
  transform: none;
}
.pcp-letter {
  display: inline-block;
  opacity: 0;
  filter: blur(14px);
  transform: translateY(0.35em) scale(1.4);
  text-shadow:
    -0.04em 0 color-mix(in srgb, var(--pcp-cyan) 75%, transparent),
    0.04em 0 color-mix(in srgb, var(--pcp-magenta) 75%, transparent),
    0 0 0.5em color-mix(in srgb, var(--pcp-violet) 60%, transparent);
  transition: opacity 1s ease, filter 1.2s ease, transform 1.4s cubic-bezier(0.15, 0.8, 0.15, 1);
}
.pcp-root[data-phase="reveal"] .pcp-letter, .pcp-root[data-phase="lift"] .pcp-letter {
  opacity: 1;
  filter: blur(0);
  transform: none;
}
.pcp-caption, .pcp-hint {
  margin: 1.25em 0 0;
  font-size: clamp(9px, calc(var(--pcp-u) * 0.016), 13px);
  letter-spacing: 0.36em;
  text-indent: 0.36em;
  text-transform: uppercase;
  color: rgba(248, 240, 232, 0.72);
  opacity: 0;
  transition: opacity 1s ease 0.55s, letter-spacing 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) 0.45s;
}
.pcp-hint { margin-top: 0.85em; color: rgba(255, 226, 196, 0.46); transition-delay: 1.15s; }
.pcp-root[data-phase="reveal"] .pcp-caption { opacity: 1; letter-spacing: 0.46em; }
.pcp-root[data-phase="reveal"] .pcp-hint { opacity: 1; animation: pcp-breathe 2.4s ease-in-out 1.8s infinite; }

.pcp-frame { position: absolute; inset: 0; pointer-events: none; }
.pcp-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
}

@keyframes pcp-breathe { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }

@media (prefers-reduced-motion: reduce) {
  .pcp-root[data-phase="reveal"] .pcp-hint { animation: none; }
  .pcp-letter, .pcp-logo { filter: none; transform: none; transition: opacity 0.4s ease; }
  .pcp-root[data-phase="lift"] .pcp-title { transform: none; filter: none; }
  .pcp-bar, .pcp-bl, .pcp-fbstar { transition-duration: 0.01s; }
  .pcp-root[data-phase="lift"][data-hole="true"] .pcp-gate { transition-delay: 0s; }
}
`;function jd({children:o,overlay:e=!1,loop:t=!1,progress:n,durationMs:r=6500,igniteMs:i,holdMs:a,liftMs:s,logo:l,word:c="Zaelabs",caption:u="Digital Studio · AI & Web Systems",passes:h=yd,palette:m,intensity:d=1,speed:g=1,quality:p=.6,grid:x=!0,hud:E=!0,showHint:T=!0,grain:b=!0,fontFamily:w=wd,height:R="100svh",onComplete:O,className:C=""}){const[A,M]=I.useState("load"),[k,j]=I.useState(0),[D,$]=I.useState(0),[G,J]=I.useState(0),[q,Y]=I.useState(!1),[re,fe]=I.useState(0),[_,xe]=I.useState({w:1280,h:800}),ue=Ld(),tt=I.useRef(null),Se=I.useRef(null),Le=I.useRef(null),ze=I.useRef(!1),Oe=I.useRef(0),$e=I.useRef("load"),v=I.useRef(0),P=I.useRef(0),y=I.useRef(G);y.current=G;const z=I.useRef(n);z.current=n;const B=I.useRef(O);B.current=O;const N=!t&&(e||o!=null),W={...rr,...m},Q={colors:W,exposure:1.25*Math.min(2,Math.max(.4,d)),speed:Math.min(3,Math.max(0,g)),quality:Math.min(1,Math.max(.35,p)),grain:b?.035:0,hole:N,passes:h.length},S=I.useRef(Q);S.current=Q;const Ee=ue?500:i??Sd,xt=a??(ue?700:Ed),U=ue?600:s??Cd;I.useEffect(()=>{$e.current=A,v.current=performance.now(),A==="load"&&(P.current=v.current)},[A,G]),I.useEffect(()=>{const ie=tt.current;if(!ie)return;const L=()=>{const ut=ie.getBoundingClientRect();ut.width>0&&ut.height>0&&xe({w:Math.round(ut.width),h:Math.round(ut.height)})};if(L(),typeof ResizeObserver>"u")return;const Ce=new ResizeObserver(L);return Ce.observe(ie),()=>Ce.disconnect()},[]),I.useEffect(()=>{if(A!=="load")return;const ie=tt.current;let L=0,Ce=0,ut=performance.now();const Vt=ut;let te=-1;ze.current=!1;const ne=Ye=>{Oe.current=Ye,ie?.style.setProperty("--pcp-p",Ye.toFixed(4));const Fe=Math.round(Ye*100);Fe!==te&&(te=Fe,j(Fe))},Ut=Ye=>{const Fe=Math.min(64,Ye-ut);ut=Ye;const Ve=z.current;let Tt=Ve!==void 0?Je(Ve/100):Md((Ye-Vt)/Math.max(400,r));ze.current&&(Tt=1);const xn=ze.current||Ve!==void 0?.08:1;if(Ce+=(Tt-Ce)*Math.min(1,xn*(Fe/16.7)),Tt-Ce<.002&&(Ce=Tt),ne(Ce),Ce>=1){M("ignite");return}L=requestAnimationFrame(Ut)};return ne(0),L=requestAnimationFrame(Ut),()=>cancelAnimationFrame(L)},[A,G,r]),I.useEffect(()=>{const ie=Se.current;if(!ie)return;let L=null;try{L=ie.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"})}catch{L=null}if(!L){Y(!0);return}const Ce=Nd(L,Od,Dd);if(!Ce){Y(!0);return}const ut=L.createBuffer();L.bindBuffer(L.ARRAY_BUFFER,ut),L.bufferData(L.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),L.STATIC_DRAW);const Vt=L.getAttribLocation(Ce,"aPos");L.enableVertexAttribArray(Vt),L.vertexAttribPointer(Vt,2,L.FLOAT,!1,0,0),L.useProgram(Ce);const te={};for(const V of zd)te[V]=L.getUniformLocation(Ce,V);let ne=0,Ut=performance.now(),Ye=0,Fe=0,Ve=0,Tt=-1,xn=!0;const me={x:0,y:0,on:0,nx:0,ny:0},Nn=typeof IntersectionObserver<"u"?new IntersectionObserver(V=>{xn=V[V.length-1].isIntersecting}):null;Nn?.observe(ie);const ee=(V,X)=>xs(V)??xs(X)??[0,0,0],K=V=>{ne=requestAnimationFrame(K);const X=Math.min(.064,(V-Ut)/1e3);if(Ut=V,!xn||typeof document<"u"&&document.hidden||!L)return;const Z=S.current;ue||(Ye+=X*Z.speed);const je=ue?4:Ye%600,se=Math.min(2,window.devicePixelRatio||1),Re=Math.max(1,Math.round(ie.clientWidth*se*Z.quality)),Ue=Math.max(1,Math.round(ie.clientHeight*se*Z.quality));(ie.width!==Re||ie.height!==Ue)&&(ie.width=Re,ie.height=Ue);const Me=Re/Ue,be=$e.current,ve=V-v.current,ot=vn=>ue?1:1-Math.exp(-X*vn),Ie=be==="load"?ms(Oe.current):4;Fe+=(Ie-Fe)*ot(be==="load"&&Ie<Fe?30:6),be==="load"?Ve=0:be==="ignite"?Ve=Math.max(Ve,Je(ve/Ee)):Ve+=(1-Ve)*ot(5);const Ze=be==="lift"?Je(ve/U):0,_e=Ad(Fe,Me),Te=Id(Ve,Me),ge=be==="load",nt=ge?gs(Fe,Z.passes):Z.passes-1;nt!==Tt&&(Tt=nt,$(nt));const on=Le.current;me.on+=((on&&!ue?1:0)-me.on)*ot(4),on?(me.nx+=(on.x-me.nx)*ot(7),me.ny+=(on.y-me.ny)*ot(7)):(me.nx+=(0-me.nx)*ot(1.5),me.ny+=(0-me.ny)*ot(1.5)),me.x=me.nx*(Me*_e.zoom)*.5,me.y=-me.ny*_e.zoom*.5;const Dt=ge?0:Te.mode,dt=ue?0:Math.sin(je*1.3)*.025*Dt,Ke=ue?1:Math.exp(At(Ze)*5.4),sn=ge?_e.ax:Te.x+me.x*.04*Dt,Yr=ge?_e.ay:Te.y+me.y*.04*Dt,Ci=(ge?Gl:Te.r)*(1+dt)*Ke,Rn=1-Ze,ln=ge?1:Te.comet,cn=Z.colors;L.viewport(0,0,Re,Ue),L.uniform2f(te.uRes,Re,Ue),L.uniform1f(te.uZoom,_e.zoom),L.uniform1f(te.uTime,je),L.uniform2f(te.uApex,ge?_e.ax:Te.x,ge?_e.ay:Te.y),L.uniform1f(te.uBeta,_e.beta),L.uniform1f(te.uPhi,_e.phi),L.uniform1f(te.uRho0,_e.rho0),L.uniform1f(te.uKv,_e.kv*(1+(ge?0:Te.retract)*5)),L.uniform1f(te.uVf,_e.vf),L.uniform1f(te.uNarrow,_e.narrow),L.uniform1f(te.uWave,_e.wave),L.uniform1f(te.uBulge,_e.bulge),L.uniform1f(te.uEdge,_e.edge),L.uniform1f(te.uClosed,_e.closed),L.uniform1f(te.uComet,ln),L.uniform1f(te.uLines,(ge?_e.lines:Te.lines)*Rn),L.uniform1f(te.uLineDir,Mo(Me).tail),L.uniform2f(te.uStarC,sn,Yr),L.uniform1f(te.uStarR,Ci),L.uniform1f(te.uStarAmt,ge?_e.star:1),L.uniform1f(te.uStarMode,Dt),L.uniform1f(te.uStarRot,(ge?0:Te.rot)+(ue?0:Math.sin(je*.3)*.05*Dt)),L.uniform1f(te.uSwirl,Dt*(.55+(ue?0:Math.sin(je*.7)*.08))),L.uniform2f(te.uTilt,(.32-me.nx*.4*me.on)*Dt*Rn,(.22+me.ny*.34*me.on)*Dt*Rn),L.uniform1f(te.uHoleOpen,Z.hole?ue?Ze:At(Je(Ze/.4)):0),L.uniform1f(te.uBloom,ge||ue?0:Te.bloom*(1-Ze));let Ln=0;!Z.hole&&be==="lift"&&(Ln=ue?Ze:At(Je((Ze-.5)/.5))),ge&&y.current>0&&!ue&&(Ln=Math.exp(-ve/450)),L.uniform1f(te.uFlash,Ln),L.uniform3f(te.uPtr,me.x,me.y,me.on*(ge?1:1-Dt)),L.uniform3fv(te.uBg,ee(cn.background,rr.background)),L.uniform3fv(te.uBlue,ee(cn.blue,rr.blue)),L.uniform3fv(te.uViolet,ee(cn.violet,rr.violet)),L.uniform3fv(te.uMagenta,ee(cn.magenta,rr.magenta)),L.uniform3fv(te.uCyan,ee(cn.cyan,rr.cyan)),L.uniform3fv(te.uGold,ee(cn.gold,rr.gold)),L.uniform1f(te.uExposure,Z.exposure),L.uniform1f(te.uGrain,ue?0:Z.grain),L.drawArrays(L.TRIANGLES,0,3)};ne=requestAnimationFrame(K);const pe=V=>{V.preventDefault(),cancelAnimationFrame(ne),ne=0},F=()=>fe(V=>V+1);return ie.addEventListener("webglcontextlost",pe),ie.addEventListener("webglcontextrestored",F),()=>{cancelAnimationFrame(ne),Nn?.disconnect(),ie.removeEventListener("webglcontextlost",pe),ie.removeEventListener("webglcontextrestored",F),L&&!L.isContextLost()&&(L.deleteProgram(Ce),L.deleteBuffer(ut))}},[ue,re,Ee,U]),I.useEffect(()=>{if(A==="ignite"){const ie=setTimeout(()=>M("reveal"),Ee);return()=>clearTimeout(ie)}if(A==="reveal"){const ie=setTimeout(()=>M("lift"),xt);return()=>clearTimeout(ie)}if(A==="lift"){const ie=setTimeout(()=>{t?(j(0),J(L=>L+1),M("load")):(M("done"),B.current?.())},U);return()=>clearTimeout(ie)}},[A,t,Ee,xt,U]);const he=()=>{A==="load"?ze.current=!0:A==="ignite"?M("reveal"):A==="reveal"&&M("lift")},we=ie=>{const L=tt.current;if(!L)return;const Ce=L.getBoundingClientRect();Le.current={x:(ie.clientX-Ce.left)/Ce.width*2-1,y:(ie.clientY-Ce.top)/Ce.height*2-1}},ct=()=>{Le.current=null},qt=A==="load",He=Math.min(_.w,_.h),Ht=Ro(_.w/Math.max(1,_.h)).zoom,Gt=(.5+((l?eo*.8:eo*.92)-Hl+.045)/Ht)*100,Ot=Math.max(0,(U-420)/1e3).toFixed(2)+"s",Yt=q?qt?gs(ms(k/100),h.length):h.length-1:D,er=Yt>=0&&Yt<h.length?h[Yt]:"",Ge=t?"Click to replay":"Click to enter";return f.jsxs("div",{ref:tt,className:"pcp-root "+C,"data-phase":A,"data-hole":N,"data-overlay":e,"data-has-logo":!!l,"data-gl":!q,style:{height:R,"--pcp-u":He+"px","--pcp-p":0,"--pcp-bg":W.background,"--pcp-blue":W.blue,"--pcp-violet":W.violet,"--pcp-magenta":W.magenta,"--pcp-cyan":W.cyan,"--pcp-display":w,"--pcp-mono":Td,"--pcp-lift-delay":Ot},onPointerMove:we,onPointerDown:we,onPointerLeave:ct,children:[f.jsx("style",{children:Fd}),!e&&o!=null&&!t?f.jsx("div",{className:"pcp-dest","data-active":A==="done","aria-hidden":A!=="done"&&A!=="lift",children:o}):null,A!=="done"?f.jsxs("div",{className:"pcp-gate",role:"progressbar","aria-label":c?c+" is loading":"Loading screen","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":k,"aria-valuetext":qt?k+"%":"Loaded. Press Enter to continue.",tabIndex:0,onClick:he,onKeyDown:ie=>{(ie.key==="Enter"||ie.key===" ")&&(ie.preventDefault(),he())},children:[q?f.jsx("div",{className:"pcp-layer pcp-fallback","aria-hidden":"true",children:f.jsx("svg",{className:"pcp-fbstar",viewBox:"-1 -1 2 2",children:f.jsx("path",{d:kd})})}):f.jsx("canvas",{ref:Se,className:"pcp-canvas","aria-hidden":"true"},re),x?f.jsx("div",{className:"pcp-layer pcp-grid","aria-hidden":"true"}):null,f.jsxs("div",{className:"pcp-title",style:{top:Gt+"%"},"aria-hidden":"true",children:[l?f.jsx("div",{className:"pcp-logo",children:l}):null,f.jsx("p",{className:"pcp-word",children:Array.from(c).map((ie,L)=>f.jsx("span",{className:"pcp-letter",style:{transitionDelay:.05+L*.08+"s"},children:ie===" "?" ":ie},G+":"+L))}),u?f.jsx("p",{className:"pcp-caption",children:u}):null,T?f.jsx("p",{className:"pcp-hint",children:Ge}):null]}),f.jsx("div",{className:"pcp-bar pcp-bar-top"}),f.jsx("div",{className:"pcp-bar pcp-bar-bot"}),E?f.jsx("div",{className:"pcp-hud","aria-hidden":"true",children:f.jsxs("div",{className:"pcp-bl",children:[f.jsxs("p",{className:"pcp-count",children:[String(k).padStart(3,"0"),f.jsx("small",{children:"%"})]}),f.jsx("div",{className:"pcp-segs",children:[0,1,2,3].map(ie=>f.jsx("i",{className:"pcp-seg",style:{"--k":ie}},ie))})]})}):null,f.jsx("div",{className:"pcp-frame"}),f.jsx("span",{className:"pcp-sr","aria-live":"polite",children:qt?er.replace(/\n/g,", "):c||"Loading complete."})]}):null]})}typeof window<"u"&&(ml.registerPlugin(ae),ae.config({ignoreMobileResize:!0}));const Bd=I.lazy(()=>Gr(()=>import("./works-wheel-BTVNUdqB.js"),__vite__mapDeps([0,1,2])));I.lazy(()=>Gr(()=>import("./glyph-portal-CT3Tlw1k.js"),__vite__mapDeps([3,1])));const Wd=I.lazy(()=>Gr(()=>import("./timeline-BUBm0HS_.js"),__vite__mapDeps([4,1,5,6,7]))),qd=I.lazy(()=>Gr(()=>import("./glass-folder-cards-CAuKgyk2.js"),__vite__mapDeps([8,1,7]))),Hd=I.lazy(()=>Gr(()=>import("./chat-view-Cify5--_.js"),__vite__mapDeps([9,1,7,2,6]))),Gd=I.lazy(()=>Gr(()=>import("./builds-prompts-showcase-D9vdrBDC.js"),__vite__mapDeps([10,1,7,6]))),Yd="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85",Vd="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85",Ud="/Zae.jpg",Xd=`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    overflow-x: clip;
  }
  body {
    font-family: 'Inter', sans-serif;
    background: #000;
    color: #fff;
    overflow-x: clip;
    -webkit-tap-highlight-color: transparent;
    -webkit-overflow-scrolling: touch;
  }
  .font-playfair { font-family: 'Playfair Display', serif; font-style: italic; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #000; }
  ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 10px; }

  @keyframes heroReveal {
    0%  { opacity:0; transform:translateY(28px); filter:blur(12px); }
    100%{ opacity:1; transform:translateY(0); filter:blur(0); }
  }
  @keyframes heroFadeUp {
    0%  { opacity:0; transform:translateY(20px); }
    100%{ opacity:1; transform:translateY(0); }
  }
  @keyframes heroZoom {
    0%  { transform:scale(1.12); }
    100%{ transform:scale(1); }
  }
  @keyframes floatY {
    0%,100% { transform: translateY(0px); }
    50%     { transform: translateY(-14px); }
  }

  .hero-anim { opacity:0; animation-fill-mode:forwards; animation-timing-function:cubic-bezier(0.16,1,0.3,1); }
  .hero-reveal { animation-name:heroReveal; animation-duration:1.1s; }
  .hero-fade   { animation-name:heroFadeUp; animation-duration:1s; }
  .hero-zoom   { animation:heroZoom 1.8s cubic-bezier(0.16,1,0.3,1) forwards; }
  .float-anim  { animation: floatY 8s ease-in-out infinite; }

  @keyframes floatRock {
    0%, 100% { transform: translateY(0px) scale(1); }
    50%      { transform: translateY(-12px) scale(1.02); }
  }
  .hero-rock-float {
    animation: floatRock 6.5s ease-in-out infinite;
    will-change: transform;
  }

  @media (prefers-reduced-motion: reduce) {
    .hero-anim, .hero-zoom, .float-anim, .hero-rock-float { animation:none; opacity:1; }
  }

  .search-input-styled {
    width:100%; padding:14px 20px 14px 48px;
    border-radius:9999px; border:1px solid rgba(255,255,255,0.12);
    background:rgba(255,255,255,0.04); color:#fff; font-size:14px;
    outline:none; font-family:'Inter',sans-serif;
    transition: all 0.3s;
  }
  .search-input-styled::placeholder { color: rgba(255,255,255,0.30); }
  .search-input-styled:focus { border-color:rgba(232,112,42,0.5); background:rgba(255,255,255,0.06); }

  .tool-link-card { text-decoration:none; }
  .tool-link-card:hover .tool-card-inner {
    border-color: rgba(232,112,42,0.40) !important;
    background: rgba(255,255,255,0.12) !important;
    box-shadow: 0 8px 32px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.20) !important;
    transform: translateY(-4px) !important;
  }

  .glass-panel { position: relative; isolation: isolate; }
  .glass-panel::before {
    content: "";
    position: absolute; inset: 0; border-radius: inherit;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 120px 120px;
    opacity: 0.04;
    mix-blend-mode: overlay;
    pointer-events: none;
    z-index: 0;
  }
  .glass-panel::after {
    content: "";
    position: absolute; inset: 0; border-radius: inherit;
    background: linear-gradient(155deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 22%, rgba(255,255,255,0) 45%);
    pointer-events: none;
    z-index: 0;
  }
  .glass-panel > * { position: relative; z-index: 1; }

  @supports (backdrop-filter: blur(14px)) or (-webkit-backdrop-filter: blur(14px)) {
    .glass-panel {
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
    }
  }

  .zae-hero-paused .hero-rock-float {
    animation-play-state: paused !important;
  }

  /* Mobile / Low-end Phone Performance Optimizations */
  @media (max-width: 768px) {
    .glass-panel::before { display: none !important; }
    .glass-panel,
    .zae-skyline-widget,
    .zae-mobile-flat,
    .mo-surface {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
    .glass-panel {
      background: rgba(16, 16, 21, 0.90) !important;
    }
    .scroll-deco,
    .zae-ambient-noise {
      display: none !important;
    }
    .zae-ambient-orb-a,
    .zae-ambient-orb-b {
      animation: none !important;
    }
  }

  @keyframes zaeSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes zaeSpinRev { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
  @keyframes zaePulse { 0%,100% { opacity: 0.55; } 50% { opacity: 1; } }

  .zae-ai-shell { display: grid; grid-template-columns: 220px 1fr; width: 100%; }
  /* Fix: grid items default to min-width:auto, which lets long chat content
     force the track wider than its container and get clipped on mobile. */
  .zae-ai-shell > * { min-width: 0; }
  .zae-ai-avatar-panel { display: flex; flex-direction: column; min-width: 0; }
  .zae-ai-body { min-width: 0; }
  .zae-ai-scroll { min-width: 0; }
  .zae-ai-scroll::-webkit-scrollbar { width: 4px; }
  .zae-ai-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 10px; }
  .zae-ai-input-row { min-width: 0; }
  .zae-ai-msg { min-width: 0; overflow-wrap: break-word; word-break: break-word; }

  @media (max-width: 640px) {
    .zae-ai-shell { grid-template-columns: 1fr !important; width: 100% !important; max-width: 100% !important; }
    .zae-ai-avatar-panel {
      flex-direction: row !important;
      padding: 12px 14px !important;
      gap: 10px !important;
      border-right: none !important;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .zae-ai-avatar-panel .zae-ai-orb { width: 44px !important; height: 44px !important; }
    .zae-ai-scroll { padding: 12px 12px 6px !important; max-height: 260px !important; }
    .zae-ai-msg { font-size: 12.5px !important; max-width: 92% !important; }
    .zae-ai-input-row { padding: 8px 8px !important; gap: 5px !important; flex-wrap: nowrap !important; }
    .zae-ai-input-row input { font-size: 12.5px !important; padding: 8px 10px !important; }
    .zae-ai-input-row button { width: 28px !important; height: 28px !important; flex-shrink: 0 !important; }
  }

  @media (max-width: 768px) {
    .about-section-container {
      padding: 64px 20px !important;
    }
    .about-stats-grid {
      grid-template-columns: repeat(3, 1fr) !important;
      gap: 8px !important;
    }
    .about-stat-card {
      padding: 14px 10px !important;
      border-radius: 16px !important;
    }
    .about-stat-num {
      font-size: 20px !important;
    }
    .about-stat-label {
      font-size: 11px !important;
    }
  }
  @media (max-width: 480px) {
    .about-section-container {
      padding: 48px 16px !important;
    }
    .about-stats-grid {
      grid-template-columns: repeat(3, 1fr) !important;
      gap: 6px !important;
    }
    .about-stat-card {
      padding: 12px 6px !important;
      border-radius: 14px !important;
    }
    .about-stat-num {
      font-size: 17px !important;
    }
    .about-stat-label {
      font-size: 10px !important;
    }
  }

  @keyframes photoReveal {
    0% { opacity: 0; transform: scale(0.92) translateY(24px); filter: blur(10px); }
    100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
  }
  .photo-reveal { animation: photoReveal 0.9s cubic-bezier(0.16,1,0.3,1) forwards; }

  @keyframes infoCardReveal {
    0% { opacity: 0; transform: translate(24px, 20px) scale(0.92); }
    100% { opacity: 1; transform: translate(0, 0) scale(1); }
  }
  .portfolio-info-card {
    opacity: 0;
    animation: infoCardReveal 0.7s cubic-bezier(0.16,1,0.3,1) forwards;
    animation-delay: 0.55s;
  }

  @media (prefers-reduced-motion: reduce) {
    .photo-reveal, .portfolio-info-card { animation: none; opacity: 1; }
  }

  .cert-folder-grid {
    display: grid;
    grid-template-columns: repeat(3, auto);
    justify-content: center;
    align-items: end;
    gap: 56px 36px;
  }
  @media (max-width: 1120px) {
    .cert-folder-grid {
      grid-template-columns: repeat(2, auto);
      gap: 72px 32px;
    }
  }
  @media (max-width: 720px) {
    .cert-folder-grid {
      grid-template-columns: auto;
      gap: 68px;
    }
  }
  .tools-bento-layout {
    display: grid;
    grid-template-columns: minmax(300px, 370px) minmax(0, 1fr);
    gap: 28px;
    align-items: stretch;
  }
  .tools-header-block {
    text-align: left;
  }
  .tools-control-card {
    border-radius: 28px;
    border: 1px solid rgba(255,255,255,0.12);
    background: rgba(255,255,255,0.04);
    padding: clamp(24px, 3vw, 34px);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 28px;
  }
  .tools-stage-panel {
    position: relative;
    min-width: 0;
    border-radius: 28px;
    border: 1px solid rgba(255,255,255,0.10);
    background: rgba(255,255,255,0.02);
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  @media (max-width: 1024px) {
    .tools-bento-layout {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
    }
    .tools-header-block {
      text-align: center;
    }
    .tools-header-block p {
      margin-left: auto;
      margin-right: auto;
    }
  }

  .exp-dropdown-content {
    max-height: 0; overflow: hidden; opacity: 0;
    transition: max-height 0.45s ease, opacity 0.35s ease;
  }
  .exp-dropdown-content.open { max-height: 900px; opacity: 1; }

  .nav-link-item { text-decoration:none; }
  .footer-link-item { text-decoration:none; }
  a { text-decoration:none; }

  .scroll-deco { transition: opacity 0.3s ease; }
  @media (max-width: 640px) {
    .scroll-deco { transform: scale(0.5); }
  }
  @media (min-width: 641px) and (max-width: 1024px) {
    .scroll-deco { transform: scale(0.75); }
  }

  /* ─── Atmospheric Studio Backdrop & Section Framing ─── */
  body { background: #06060a; }
  @keyframes ambientDriftA {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50%      { transform: translate3d(-4%, 4%, 0) scale(1.06); }
  }
  @keyframes ambientDriftB {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50%      { transform: translate3d(5%, -4%, 0) scale(1.05); }
  }
  .zae-ambient-orb-a {
    animation: ambientDriftA 24s ease-in-out infinite;
    will-change: transform;
  }
  .zae-ambient-orb-b {
    animation: ambientDriftB 28s ease-in-out infinite;
    will-change: transform;
  }
  .zae-ambient-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.032) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.032) 1px, transparent 1px),
      radial-gradient(circle, rgba(255,255,255,0.045) 1px, transparent 1px);
    background-size: 72px 72px, 72px 72px, 24px 24px;
    -webkit-mask-image: radial-gradient(ellipse 90% 80% at 50% 45%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 70%, transparent 100%);
    mask-image: radial-gradient(ellipse 90% 80% at 50% 45%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 70%, transparent 100%);
  }
  .zae-ambient-noise {
    position: absolute;
    inset: 0;
    opacity: 0.035;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");
    background-size: 160px 160px;
  }
  .zae-section-divider::before { content: none; }
  @media (prefers-reduced-motion: reduce) {
    .zae-ambient-orb-a, .zae-ambient-orb-b { animation: none; }
  }
`;function $d(){return f.jsxs("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden",background:"linear-gradient(180deg, #06060a 0%, #0a0a11 38%, #07060b 72%, #050508 100%)"},children:[f.jsx("div",{className:"zae-ambient-grid"}),f.jsx("div",{className:"zae-ambient-orb-a",style:{position:"absolute",top:"-14%",right:"-10%",width:"min(72vw, 760px)",height:"min(72vw, 760px)",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(232,112,42,0.17) 0%, rgba(232,112,42,0.06) 48%, transparent 100%)"}}),f.jsx("div",{className:"zae-ambient-orb-b",style:{position:"absolute",top:"32%",left:"-16%",width:"min(68vw, 720px)",height:"min(68vw, 720px)",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(79,70,229,0.13) 0%, rgba(56,189,248,0.045) 52%, transparent 100%)"}}),f.jsx("div",{className:"zae-ambient-orb-a",style:{position:"absolute",bottom:"-18%",right:"8%",width:"min(64vw, 680px)",height:"min(64vw, 680px)",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(245,158,11,0.11) 0%, rgba(232,112,42,0.04) 50%, transparent 100%)",animationDelay:"-12s"}}),f.jsx("div",{className:"zae-ambient-noise"})]})}function Yl({size:o=26,fill:e="#fff",glow:t=!1}){const n="zae-prism-"+I.useId().replace(/:/g,"");return f.jsxs("svg",{width:o,height:o,viewBox:"0 0 48 48",fill:"none","aria-hidden":"true",style:t?{filter:"drop-shadow(0 0 10px rgba(255, 106, 26, 0.55))"}:void 0,children:[f.jsx("defs",{children:f.jsxs("linearGradient",{id:n,x1:"40",y1:"10",x2:"8",y2:"38",gradientUnits:"userSpaceOnUse",children:[f.jsx("stop",{offset:"0%",stopColor:"#ffb02e"}),f.jsx("stop",{offset:"52%",stopColor:"#e8702a"}),f.jsx("stop",{offset:"100%",stopColor:"#ff6a1a"})]})}),f.jsx("path",{d:"M12 10H29L23 17H8L12 10Z",fill:e,opacity:"0.96"}),f.jsx("path",{d:"M32 10H40L16 38H8L32 10Z",fill:`url(#${n})`}),f.jsx("path",{d:"M25 31H40L36 38H19L25 31Z",fill:e,opacity:"0.96"})]})}function Si({size:o=280,accent:e="#e8702a",reverse:t=!1,dim:n=1,variant:r="orbit"}){const i=t?"zaeSpinRev 40s linear infinite":"zaeSpin 40s linear infinite",a=t?"zaeSpin 24s linear infinite":"zaeSpinRev 24s linear infinite";let s;if(r==="diamond")s=f.jsxs(f.Fragment,{children:[f.jsx("div",{style:{position:"absolute",inset:0,animation:i,willChange:"transform"},children:f.jsxs("svg",{viewBox:"0 0 200 200",width:"100%",height:"100%",fill:"none",children:[f.jsx("rect",{x:"24",y:"24",width:"152",height:"152",rx:"16",transform:"rotate(45 100 100)",stroke:e,strokeOpacity:"0.55",strokeWidth:"1.6",strokeDasharray:"5 11"}),f.jsx("rect",{x:"90",y:"2",width:"20",height:"20",rx:"4",fill:e,fillOpacity:"0.85",transform:"rotate(45 100 12)"})]})}),f.jsx("div",{style:{position:"absolute",inset:"20%",animation:a,willChange:"transform"},children:f.jsx("svg",{viewBox:"0 0 200 200",width:"100%",height:"100%",fill:"none",children:f.jsx("rect",{x:"14",y:"14",width:"172",height:"172",rx:"12",transform:"rotate(45 100 100)",stroke:"#fff",strokeOpacity:"0.30",strokeWidth:"1.3"})})})]});else if(r==="triangle")s=f.jsxs(f.Fragment,{children:[f.jsx("div",{style:{position:"absolute",inset:0,animation:i,willChange:"transform"},children:f.jsxs("svg",{viewBox:"0 0 200 200",width:"100%",height:"100%",fill:"none",children:[f.jsx("polygon",{points:"100,6 189,176 11,176",stroke:e,strokeOpacity:"0.55",strokeWidth:"1.6",strokeDasharray:"4 10",strokeLinejoin:"round"}),f.jsx("circle",{cx:"100",cy:"6",r:"5",fill:e,fillOpacity:"0.85"})]})}),f.jsx("div",{style:{position:"absolute",inset:"22%",animation:a,willChange:"transform"},children:f.jsx("svg",{viewBox:"0 0 200 200",width:"100%",height:"100%",fill:"none",children:f.jsx("polygon",{points:"100,12 182,168 18,168",stroke:"#fff",strokeOpacity:"0.28",strokeWidth:"1.3",strokeLinejoin:"round"})})})]});else if(r==="arc")s=f.jsxs(f.Fragment,{children:[f.jsx("div",{style:{position:"absolute",inset:0,animation:i,willChange:"transform"},children:f.jsxs("svg",{viewBox:"0 0 200 200",width:"100%",height:"100%",fill:"none",children:[f.jsx("circle",{cx:"100",cy:"100",r:"96",stroke:e,strokeOpacity:"0.6",strokeWidth:"2.2",strokeDasharray:"66 224",strokeLinecap:"round"}),f.jsx("circle",{cx:"100",cy:"100",r:"68",stroke:"#fff",strokeOpacity:"0.22",strokeWidth:"1.4",strokeDasharray:"36 180",strokeLinecap:"round"})]})}),f.jsx("div",{style:{position:"absolute",inset:"14%",animation:a,willChange:"transform"},children:f.jsx("svg",{viewBox:"0 0 200 200",width:"100%",height:"100%",fill:"none",children:f.jsx("circle",{cx:"100",cy:"100",r:"96",stroke:e,strokeOpacity:"0.32",strokeWidth:"1.2",strokeDasharray:"16 26"})})})]});else if(r==="grid"){const l=[30,70,110,150,170],c=[];l.forEach((u,h)=>l.forEach((m,d)=>{if((h+d)%2===0){const g=`${h}-${d}`,p=(h+d)%4===0;c.push(f.jsx("circle",{cx:m,cy:u,r:p?3.6:1.9,fill:p?e:"#fff",fillOpacity:p?.85:.32},g))}})),s=f.jsx("div",{style:{position:"absolute",inset:0,animation:i,willChange:"transform"},children:f.jsx("svg",{viewBox:"0 0 200 200",width:"100%",height:"100%",fill:"none",children:c})})}else s=f.jsxs(f.Fragment,{children:[f.jsx("div",{style:{position:"absolute",inset:0,animation:i,willChange:"transform"},children:f.jsxs("svg",{viewBox:"0 0 200 200",width:"100%",height:"100%",fill:"none",children:[f.jsx("circle",{cx:"100",cy:"100",r:"97",stroke:e,strokeOpacity:"0.55",strokeWidth:"1.6",strokeDasharray:"3 11"}),f.jsx("circle",{cx:"100",cy:"3",r:"5.2",fill:e,fillOpacity:"0.9"}),f.jsx("circle",{cx:"100",cy:"197",r:"3.2",fill:"#fff",fillOpacity:"0.45"})]})}),f.jsx("div",{style:{position:"absolute",inset:"16%",animation:a,willChange:"transform"},children:f.jsxs("svg",{viewBox:"0 0 200 200",width:"100%",height:"100%",fill:"none",children:[f.jsx("circle",{cx:"100",cy:"100",r:"97",stroke:"#fff",strokeOpacity:"0.28",strokeWidth:"1.3"}),f.jsx("circle",{cx:"196",cy:"100",r:"4",fill:e,fillOpacity:"0.75"})]})}),f.jsx("div",{style:{position:"absolute",inset:"36%",borderRadius:"50%",border:`1px solid ${e}`,opacity:.32}})]});return f.jsx("div",{className:"scroll-deco",style:{position:"relative",width:o,height:o,pointerEvents:"none",opacity:n},children:s})}function Zd({image:o,revealRef:e}){return f.jsx("div",{ref:e,className:"hero-rock-float",style:{position:"absolute",inset:0,backgroundImage:`url('${o}')`,backgroundSize:"cover",backgroundPosition:"center",zIndex:30,pointerEvents:"none"}})}const qi=[{label:"Home",href:"#hero",icon:Tn.home,fx:"glow"},{label:"About",href:"#portfolio",icon:Tn.user,fx:"wave"},{label:"Experience",href:"#experience",icon:Tn.globe,fx:"spin"},{label:"Tools",href:"#tools",icon:Tn.drop,fx:"drop"},{label:"Prompts",href:"#prompts",icon:Tn.plane,fx:"plane"}];function Kd({unlocked:o}){const[e,t]=I.useState("Home"),[n,r]=I.useState(!1),[i,a]=I.useState(()=>typeof window<"u"?window.innerWidth<960:!1);I.useEffect(()=>{const l=()=>{const c=window.innerWidth<960;a(u=>u===c?u:c)};return l(),window.addEventListener("resize",l,{passive:!0}),()=>window.removeEventListener("resize",l)},[]),I.useEffect(()=>{let l=0;const c=()=>{l=0;const m=window.scrollY;if(r(x=>x===m>20?x:m>20),window.__zaeNavScrolling)return;if(m<120){t(x=>x==="Home"?x:"Home");return}const d=m+window.innerHeight*.35,g=qi.map(({label:x,href:E})=>{const T=E.slice(1),b=document.getElementById(T);if(!b)return null;const w=b.parentElement?.classList?.contains("pin-spacer")?b.parentElement:b;return{label:x,top:w.getBoundingClientRect().top+m}}).filter(Boolean).sort((x,E)=>x.top-E.top);let p="Home";for(const x of g)d>=x.top&&(p=x.label);t(x=>x===p?x:p)},u=()=>{l||(l=requestAnimationFrame(c))},h=m=>{const d=m?.detail?.id,g=qi.find(p=>p.href===`#${d}`);g&&t(g.label)};return window.addEventListener("scroll",u,{passive:!0}),window.addEventListener("zae-nav-scroll-end",c),window.addEventListener("zae-nav-active",h),()=>{window.removeEventListener("scroll",u),window.removeEventListener("zae-nav-scroll-end",c),window.removeEventListener("zae-nav-active",h),l&&cancelAnimationFrame(l)}},[]);const s=Math.max(0,qi.findIndex(l=>l.label===e));return f.jsxs(f.Fragment,{children:[f.jsxs("nav",{className:"zae-top-nav",style:{position:"fixed",top:0,left:0,right:0,zIndex:100,display:"flex",alignItems:"center",justifyContent:"space-between",padding:n?"12px 24px":"16px 24px",background:n?"linear-gradient(180deg, rgba(5,5,9,0.72) 0%, rgba(5,5,9,0.22) 70%, rgba(5,5,9,0) 100%)":"transparent",transition:"padding 0.35s cubic-bezier(0.16,1,0.3,1), background 0.35s cubic-bezier(0.16,1,0.3,1)"},children:[f.jsxs("a",{href:"#hero",style:{display:"flex",alignItems:"center",gap:10,position:"relative",zIndex:2},onClick:()=>t("Home"),children:[f.jsx(Yl,{size:24}),f.jsxs("span",{style:{color:"#fff",fontSize:19,lineHeight:1,letterSpacing:"-0.02em",display:"flex",alignItems:"baseline",gap:4},children:[f.jsx("span",{style:{fontWeight:700,fontFamily:"'Inter',sans-serif"},children:"Zae"}),f.jsx("span",{className:"font-playfair",style:{fontSize:18,opacity:.85},children:"Labs"})]})]}),f.jsx("a",{href:"https://www.instagram.com/irsyazaelani/",target:"_blank",rel:"noopener noreferrer",className:"zae-follow-btn",style:{position:"relative",zIndex:2,background:"#fff",color:"#111",fontSize:13,fontWeight:600,padding:"10px 22px",borderRadius:9999,transition:"background 0.25s ease, opacity 0.45s ease, transform 0.45s ease",opacity:o?1:0,pointerEvents:o?"auto":"none",transform:o?"translateY(0px)":"translateY(-12px)"},onMouseEnter:l=>l.currentTarget.style.background="#f0f0f0",onMouseLeave:l=>l.currentTarget.style.background="#fff",children:"Follow"})]}),f.jsx("div",{className:`zae-liquid-dock ${n?"is-scrolled":""}`,style:{position:"fixed",left:"50%",zIndex:100,opacity:o?1:0,pointerEvents:o?"auto":"none",transform:o?"translateX(-50%) translateY(0px)":i?"translateX(-50%) translateY(16px)":"translateX(-50%) translateY(-12px)",transition:"opacity 0.45s ease, transform 0.45s cubic-bezier(0.16,1,0.3,1), top 0.35s cubic-bezier(0.16,1,0.3,1)"},children:f.jsx(xd,{tone:"dark",compact:i,items:qi,active:s,onChange:(l,c)=>t(c.label)})}),f.jsx("style",{children:`
        .zae-liquid-dock {
          top: 10px;
          bottom: auto;
        }
        .zae-liquid-dock.is-scrolled {
          top: 6px;
        }
        @media(max-width:959px){
          .zae-top-nav {
            padding: 12px 18px !important;
            background: linear-gradient(180deg, rgba(5,5,9,0.78) 0%, rgba(5,5,9,0.28) 72%, rgba(5,5,9,0) 100%) !important;
          }
          .zae-follow-btn {
            padding: 8px 16px !important;
            font-size: 12px !important;
          }
          .zae-liquid-dock,
          .zae-liquid-dock.is-scrolled {
            top: auto;
            bottom: max(14px, env(safe-area-inset-bottom));
            max-width: calc(100vw - 16px);
          }
        }
      `})]})}function Qd(){const o=[{char:"Z",delay:.05},{char:"a",delay:.1},{char:"e",delay:.15},{char:" ",delay:.2},{char:"L",delay:.25},{char:"a",delay:.3},{char:"b",delay:.35},{char:"s",delay:.4},{char:".",delay:.45,isDot:!0}];return f.jsx("h1",{style:{color:"#fff",lineHeight:.95,margin:0,userSelect:"none"},children:f.jsx("span",{style:{display:"inline-flex",alignItems:"baseline",fontSize:"clamp(56px, 10vw, 128px)",fontWeight:700,letterSpacing:"-0.05em",cursor:"default",filter:"drop-shadow(0 10px 30px rgba(0,0,0,0.6))"},children:o.map(({char:e,delay:t,isDot:n},r)=>f.jsx(cr.span,{className:n?"font-playfair":"",initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{duration:.72,delay:t,ease:[.16,1,.3,1]},whileHover:{y:-14,scale:1.14,color:"#e8702a",textShadow:"0 0 40px rgba(232, 112, 42, 0.8), 0 0 80px rgba(232, 112, 42, 0.4)",transition:{duration:.2}},style:{display:"inline-block",fontWeight:n?400:700,cursor:"pointer",willChange:"transform, opacity"},children:e},r))})})}function Jd({unlocked:o,setUnlocked:e}){const t=I.useRef(null),n=I.useRef(null),r=I.useRef({x:-999,y:-999}),i=I.useRef({x:-999,y:-999}),a=I.useRef(180);return I.useEffect(()=>{let s=0,l=!1,c=null,u=0,h=0,m=!0;const d={x:-9999,y:-9999,r:-1},g=()=>{if(typeof window>"u")return;const k=window.innerWidth;a.current=k<480?105:k<768?125:180};g();const p=(k,j,D)=>{const $=n.current;if(!$||k===d.x&&j===d.y&&D===d.r)return;d.x=k,d.y=j,d.r=D;const G=`radial-gradient(circle ${D}px at ${k}px ${j}px, black 0%, black 42%, rgba(0,0,0,0.55) 72%, transparent 100%)`;$.style.maskImage=G,$.style.webkitMaskImage=G},x=k=>{r.current.x=k.clientX,r.current.y=k.clientY,l=!0,s=performance.now()},E=k=>{r.current.x=k.clientX,r.current.y=k.clientY,i.current.x=k.clientX,i.current.y=k.clientY,l=!0,s=performance.now()},T=k=>{if(k.touches&&k.touches[0]){const j=k.touches[0].clientX,D=k.touches[0].clientY;r.current.x=j,r.current.y=D,i.current.x=j,i.current.y=D,l=!0,s=performance.now()}},b=k=>{k.touches&&k.touches[0]&&(r.current.x=k.touches[0].clientX,r.current.y=k.touches[0].clientY,l=!0,s=performance.now())};window.addEventListener("pointermove",x,{passive:!0}),window.addEventListener("pointerdown",E,{passive:!0}),window.addEventListener("touchmove",b,{passive:!0}),window.addEventListener("touchstart",T,{passive:!0}),window.addEventListener("resize",g,{passive:!0});const w=typeof window<"u"?window.innerWidth*.5:500,R=typeof window<"u"?window.innerHeight*.44:350;i.current.x=w,i.current.y=R,r.current.x=w,r.current.y=R,p(Math.round(w),Math.round(R),a.current);const O=k=>{if(!m){c=null,u=0;return}const j=u?Math.min(.05,Math.max(.001,(k-u)/1e3)):1/60;u=k;const D=k-s>2200;let $=r.current.x,G=r.current.y;if(D||!l){const re=typeof window<"u"?window.innerWidth*.5:500,fe=typeof window<"u"?window.innerHeight*.44:350,_=k*.0016,xe=typeof window<"u"&&window.innerWidth<600;$=re+Math.sin(_)*(xe?40:80),G=fe+Math.cos(_*.8)*(xe?25:45)}const J=1-Math.exp(-j*10.5);i.current.x+=($-i.current.x)*J,i.current.y+=(G-i.current.y)*J;const q=D||!l,Y=typeof window<"u"&&window.innerWidth<768?64:44;(!q||k-h>=Y)&&(h=k,p(Math.round(i.current.x),Math.round(i.current.y),a.current)),c=requestAnimationFrame(O)},C=()=>{!c&&m&&document.visibilityState==="visible"&&(u=0,c=requestAnimationFrame(O))},A=()=>{document.visibilityState==="visible"?C():c&&(cancelAnimationFrame(c),c=null,u=0)};document.addEventListener("visibilitychange",A);let M=null;return t.current&&typeof IntersectionObserver<"u"&&(M=new IntersectionObserver(k=>{m=k[0]?.isIntersecting??!0,t.current?.classList.toggle("zae-hero-paused",!m),m?C():c&&(cancelAnimationFrame(c),c=null,u=0)},{threshold:.01}),M.observe(t.current)),C(),()=>{window.removeEventListener("pointermove",x),window.removeEventListener("pointerdown",E),window.removeEventListener("touchmove",b),window.removeEventListener("touchstart",T),window.removeEventListener("resize",g),document.removeEventListener("visibilitychange",A),M?.disconnect(),c&&cancelAnimationFrame(c)}},[]),f.jsxs("section",{ref:t,id:"hero",style:{position:"relative",width:"100%",overflow:"hidden",height:"100svh",minHeight:580,background:"transparent"},children:[f.jsxs("div",{style:{position:"absolute",inset:0,zIndex:10,maskImage:"linear-gradient(to bottom, black 0%, black 76%, transparent 100%)",WebkitMaskImage:"linear-gradient(to bottom, black 0%, black 76%, transparent 100%)"},children:[f.jsx("div",{className:"hero-zoom hero-rock-float",style:{position:"absolute",inset:0,backgroundImage:`url('${Yd}')`,backgroundSize:"cover",backgroundPosition:"center",zIndex:10}}),f.jsx(Zd,{image:Vd,revealRef:n})]}),f.jsxs("div",{style:{position:"absolute",top:"14%",left:0,right:0,display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",padding:"0 20px",pointerEvents:"auto",zIndex:50},children:[f.jsx(Qd,{}),f.jsx("span",{className:"hero-anim hero-fade",style:{display:"block",marginTop:20,fontSize:"clamp(16px, 2.2vw, 22px)",color:"rgba(255,255,255,0.85)",fontWeight:600,letterSpacing:"-0.01em",animationDelay:"0.42s",pointerEvents:"none"},children:"Ideas engineered into real digital products."}),f.jsx("span",{className:"hero-anim hero-fade",style:{display:"block",marginTop:10,fontSize:"clamp(13px, 1.6vw, 16px)",color:"rgba(255,255,255,0.50)",letterSpacing:"0.01em",animationDelay:"0.55s",pointerEvents:"none"},children:"Do your best today."})]}),f.jsx("div",{className:"hero-anim hero-fade hero-bl",style:{position:"absolute",bottom:56,left:56,maxWidth:260,zIndex:50,animationDelay:"0.7s"},children:f.jsx("p",{style:{fontSize:14,color:"rgba(255,255,255,0.80)",lineHeight:1.65},children:"Zae Labs builds practical AI workflows, web experiments, and prompt systems that help creators build faster with modern tools."})}),f.jsx("div",{className:"hero-anim hero-fade hero-br",style:{position:"absolute",bottom:40,right:56,maxWidth:260,display:"flex",flexDirection:"column",alignItems:"flex-start",gap:12,zIndex:50,animationDelay:"0.85s"},children:f.jsx("p",{style:{fontSize:14,color:"rgba(255,255,255,0.80)",lineHeight:1.65},children:"Every great product starts with a single decision. Explore the work, and see what's possible when ideas meet execution."})}),f.jsx("style",{children:`
        @media(max-width:600px){ .hero-bl{display:none!important;} }
        @media(max-width:767px){ .hero-br{right:20px!important;left:20px!important;max-width:100%!important;bottom:84px!important;} }
      `})]})}const Vl=[{icon:f.jsx(ql,{}),href:"https://www.instagram.com/irsyazaelani/",label:"Instagram"},{icon:f.jsx(Ku,{}),href:"https://www.linkedin.com/in/muhammad-irsya-zaelani",label:"LinkedIn"},{icon:f.jsx(Wl,{}),href:"https://x.com/TweetsOfCats/status/1578127628179210240",label:"X"},{icon:f.jsx(rd,{}),href:"https://maszae-bit.github.io/Login-Zae-Group/",label:"Newsletter"}];function ef(){return f.jsx("div",{className:"portfolio-photo-col",style:{display:"flex",justifyContent:"center",alignItems:"center"},children:f.jsxs("div",{className:"portfolio-photo-wrap photo-reveal",style:{position:"relative",maxWidth:420,width:"100%"},children:[f.jsx("img",{src:Ud,alt:"Irsya Zaelani",className:"portfolio-photo-img",loading:"lazy",decoding:"async",style:{display:"block",width:"100%",aspectRatio:"4/5",objectFit:"cover",borderRadius:24,border:"1px solid rgba(255,255,255,0.10)",boxShadow:"0 24px 60px rgba(0,0,0,0.6)"},onError:o=>{o.currentTarget.style.display="none"}}),f.jsxs("div",{className:"glass-panel portfolio-info-card",style:{position:"absolute",right:"-12%",bottom:"-8%",width:"70%",minWidth:220,borderRadius:24,border:"1px solid rgba(255,255,255,0.18)",background:"rgba(15,15,15,0.75)",backdropFilter:"blur(20px) saturate(180%)",WebkitBackdropFilter:"blur(20px) saturate(180%)",boxShadow:"0 20px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12)",padding:"22px 22px 18px"},children:[f.jsx("p",{style:{fontSize:16,fontWeight:700,color:"#fff",letterSpacing:"-0.02em"},children:"Irsya Zaelani"}),f.jsx("p",{style:{fontSize:12,color:"rgba(255,255,255,0.50)",marginTop:2},children:"Tech Enthusiast · IPB University"}),f.jsx("div",{style:{display:"flex",gap:8,marginTop:16},children:Vl.map(o=>f.jsx("a",{href:o.href,target:"_blank",rel:"noopener noreferrer","aria-label":o.label,style:{width:30,height:30,borderRadius:"50%",background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.15)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,transition:"all 0.25s"},onMouseEnter:e=>{e.currentTarget.style.background="#e8702a",e.currentTarget.style.borderColor="#e8702a"},onMouseLeave:e=>{e.currentTarget.style.background="rgba(255,255,255,0.08)",e.currentTarget.style.borderColor="rgba(255,255,255,0.15)"},children:o.icon},o.label))})]})]})})}function tf(){const[o,e]=I.useState(""),t="Hi there! I'm a tech enthusiast currently focused on learning how to turn simple ideas into code. Still a work in progress, but always excited to learn and try new things.",n=I.useRef(null),r=I.useRef(!1);return I.useEffect(()=>{const i=new IntersectionObserver(s=>{if(s[0].isIntersecting&&!r.current){r.current=!0;let l=0;n.current=setInterval(()=>{l++,e(t.slice(0,l)),l>=t.length&&clearInterval(n.current)},28)}},{threshold:.3}),a=document.getElementById("portfolio-hero-trigger");return a&&i.observe(a),()=>{i.disconnect(),n.current&&clearInterval(n.current)}},[]),f.jsxs("section",{id:"portfolio",className:"zae-section-divider",style:{position:"relative",background:"transparent",color:"#fff",padding:"120px clamp(20px, 5vw, 56px) 80px",minHeight:"100vh",display:"flex",alignItems:"center",overflow:"hidden"},children:[f.jsx("div",{className:"portfolio-deco-orbit",style:{position:"absolute",top:"10%",left:"2%",opacity:.85},children:f.jsx(Si,{size:180,reverse:!0,variant:"orbit"})}),f.jsx("div",{className:"portfolio-deco-triangle",style:{position:"absolute",bottom:"6%",right:"3%",opacity:.7},children:f.jsx(Si,{size:150,accent:"#ffffff",dim:.7,variant:"triangle"})}),f.jsxs("div",{id:"portfolio-hero-trigger",style:{maxWidth:1152,margin:"0 auto",width:"100%",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(300px,100%),1fr))",gap:64,alignItems:"center"},children:[f.jsxs("div",{className:"portfolio-text-col",children:[f.jsx("p",{style:{fontSize:11,textTransform:"uppercase",letterSpacing:"0.3em",color:"#e8702a",fontWeight:600,marginBottom:20},children:"Portfolio"}),f.jsxs("h2",{style:{fontSize:"clamp(36px,5vw,60px)",fontWeight:600,letterSpacing:"-0.05em",lineHeight:1.05,marginBottom:12},children:["Hello, I'm ",f.jsx("span",{style:{fontWeight:700},children:"Irsya Zaelani"})]}),f.jsxs("h3",{style:{fontSize:"clamp(16px,2vw,20px)",color:"rgba(255,255,255,0.55)",fontWeight:400,marginBottom:28},children:["Tech Enthusiast & Student at ",f.jsx("span",{style:{color:"#fff",fontWeight:600},children:"IPB University"})]}),f.jsxs("p",{style:{fontSize:15,color:"rgba(255,255,255,0.65)",lineHeight:1.8,maxWidth:520,marginBottom:36,display:"grid"},children:[f.jsxs("span",{"aria-hidden":"true",style:{gridArea:"1 / 1",visibility:"hidden"},children:[t,"|"]}),f.jsxs("span",{style:{gridArea:"1 / 1"},children:[o,f.jsx("span",{style:{opacity:.5},children:"|"})]})]}),f.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap"},children:[f.jsxs("a",{href:"#experience",className:"zae-mobile-flat",style:{display:"inline-flex",alignItems:"center",gap:10,padding:"13px 26px",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.20)",color:"#fff",borderRadius:9999,fontSize:14,fontWeight:500,transition:"all 0.3s",backdropFilter:"blur(20px) saturate(180%)",WebkitBackdropFilter:"blur(20px) saturate(180%)"},onMouseEnter:i=>{i.currentTarget.style.background="#fff",i.currentTarget.style.color="#000",i.currentTarget.style.borderColor="#fff"},onMouseLeave:i=>{i.currentTarget.style.background="rgba(255,255,255,0.05)",i.currentTarget.style.color="#fff",i.currentTarget.style.borderColor="rgba(255,255,255,0.20)"},children:[f.jsx(ec,{size:16})," Get to Know Me"]}),f.jsxs("a",{href:"#tools",className:"zae-mobile-flat",style:{display:"inline-flex",alignItems:"center",gap:10,padding:"13px 26px",background:"rgba(232,112,42,0.14)",border:"1px solid rgba(232,112,42,0.35)",color:"#e8702a",borderRadius:9999,fontSize:14,fontWeight:500,transition:"all 0.3s",backdropFilter:"blur(20px) saturate(180%)",WebkitBackdropFilter:"blur(20px) saturate(180%)"},onMouseEnter:i=>{i.currentTarget.style.background="#e8702a",i.currentTarget.style.color="#fff",i.currentTarget.style.borderColor="#e8702a"},onMouseLeave:i=>{i.currentTarget.style.background="rgba(232,112,42,0.10)",i.currentTarget.style.color="#e8702a",i.currentTarget.style.borderColor="rgba(232,112,42,0.35)"},children:[f.jsx(tc,{size:16})," My Tools"]})]})]}),f.jsx(ef,{})]}),f.jsx("style",{children:`
        @media (max-width: 640px) {
          .portfolio-deco-orbit, .portfolio-deco-triangle { display:none !important; }
          .portfolio-photo-wrap { max-width: 280px !important; }
          .portfolio-info-card { padding:16px 16px 14px !important; }
          .portfolio-photo-col { order:1; }
          .portfolio-text-col { order:2; }
        }
      `})]})}const nf=[{id:"2023-june",year:"2023",month:"June",content:"Robotics D'Astha (SMAN 28): Led robotics club & engineered Line Follower Robot"},{id:"2023-october",year:"2023",month:"October",content:"D'Astha Research Team (SMAN 28): Applied analytics & scientific research"},{id:"2024-august",year:"2024",month:"August",content:"IPB University: Entered Computer Science, AI Systems & Engineering"},{id:"2026-march",year:"2026",month:"March",content:"Zae Labs: Engineering practical AI workflows, prompt systems & web builds"}],rf=[{id:"2023-may",year:"2023",month:"May",content:"Student Integrity Movement: School campaigns and transparent governance"},{id:"2024-september",year:"2024",month:"September",content:"IT TODAY (IPB University): Staging and division coordination for national tech contest"},{id:"2025-november",year:"2025",month:"November",content:"LPK Tepi Sawah (IPB CS Volunteer): Teaching computing foundations to community youth"}];function af(){return f.jsx(I.Suspense,{fallback:f.jsx("div",{style:{height:"100vh",display:"grid",placeItems:"center",color:"#666"},children:"Loading Storyline…"}),children:f.jsx(Wd,{title:"Growth Storyline",periodLabel:"2023 — 2026",textColor:"#ffffff",mutedTextColor:"rgba(255,255,255,0.65)",activeColor:"#e8702a",backgroundColor:"transparent",topItems:nf,bottomItems:rf})})}const of=[{id:"google",title:"Google Certification",shortTitle:"Google",art:"aurora",seed:3,desc:"Official certifications from Google demonstrating industry-standard technical competence and expertise.",links:[{name:"AI Basics (Dicoding)",meta:"Dicoding",art:"dusk",href:"https://www.dicoding.com/certificates/53XEKKEYVXRN"},{name:"Gemini Certified Educator",meta:"Google",art:"aurora",href:"https://edu.google.accredible.com/5463895f-480a-4157-96ab-885dcaeda295"}]},{id:"ibm",title:"IBM Certification",shortTitle:"IBM SkillsBuild",art:"ember",seed:11,desc:"Official certifications from IBM SkillsBuild validating advanced technical skills and problem-solving abilities.",links:[{name:"Code Generation & Optimization",meta:"IBM",art:"dusk",href:"https://skills.yourlearning.ibm.com/certificate/share/b08c8c0376ewogICJvYmplY3RJZCIgOiAiTURMLTU2NiIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIiwKICAibGVhcm5lckNOVU0iIDogIjU4MjQ4NDdSRUciCn018aaaf58d0-10"},{name:"Software Development",meta:"IBM",art:"aurora",href:"https://skills.yourlearning.ibm.com/certificate/share/2c385c2b05ewogICJvYmplY3RJZCIgOiAiTURMLTU2NyIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIiwKICAibGVhcm5lckNOVU0iIDogIjU4MjQ4NDdSRUciCn0853fb8f20d-10"},{name:"Use Generative AI",meta:"IBM",art:"verdant",href:"https://skills.yourlearning.ibm.com/certificate/share/e07590991dewogICJvYmplY3RJZCIgOiAiTURMLTUwNCIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIiwKICAibGVhcm5lckNOVU0iIDogIjU4MjQ4NDdSRUciCn034e5a94fee-10"},{name:"IBM Granite Certified",meta:"IBM",art:"ember",href:"https://drive.google.com/file/d/1Dv_RjEFOiQA1fwK1ahvhWnMW3Z_4erMK/view"}]},{id:"ruangguru",title:"Ruang Guru Certification",shortTitle:"Ruang Guru",art:"verdant",seed:7,desc:"Official certifications validating achievements, technical skills, and dedication in the technology field.",links:[{name:"Science Competition",meta:"Ruangguru",art:"dusk",href:"https://drive.google.com/file/d/1Zpok9g5uSva0wBmO2ZazaHaxNEwQjVQV/view"},{name:"National Teacher Training",meta:"Ruangguru",art:"verdant",href:"https://drive.google.com/file/d/179zxv3gzpcUGfLKBfmZVsOaKyb_7QNOz/view"}]}];function sf(){const[o,e]=I.useState(null),[t,n]=I.useState(310);return I.useEffect(()=>{const r=()=>{const i=window.innerWidth;i<420?n(Math.max(250,i-76)):i<720?n(308):n(310)};return r(),window.addEventListener("resize",r),()=>window.removeEventListener("resize",r)},[]),f.jsxs("section",{id:"certifications",className:"zae-section-divider",style:{position:"relative",background:"transparent",color:"#fff",padding:"96px clamp(20px, 5vw, 56px)",overflow:"hidden"},children:[f.jsx("div",{style:{position:"absolute",top:"20%",right:"-6%",opacity:.8,pointerEvents:"none"},children:f.jsx(Si,{size:200,variant:"grid"})}),f.jsxs("div",{style:{maxWidth:1152,margin:"0 auto",position:"relative",zIndex:1},children:[f.jsxs("div",{style:{marginBottom:44},children:[f.jsx("p",{style:{fontSize:11,textTransform:"uppercase",letterSpacing:"0.3em",color:"#e8702a",fontWeight:600,marginBottom:16},children:"Certifications"}),f.jsxs("h2",{style:{fontSize:"clamp(32px,5vw,56px)",fontWeight:500,letterSpacing:"-0.06em",lineHeight:.95,maxWidth:560},children:["Credentials that ",f.jsx("span",{className:"font-playfair",children:"prove"})," the work."]})]}),f.jsxs("div",{style:{position:"relative",borderRadius:28,border:"1px solid rgba(255,255,255,0.11)",background:"rgba(10,10,12,0.58)",padding:"96px clamp(16px, 3vw, 36px) 52px",boxShadow:"0 24px 64px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)"},children:[f.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,borderRadius:"inherit",pointerEvents:"none",opacity:.18,backgroundImage:"radial-gradient(rgba(255,255,255,0.75) 1.05px, transparent 1.35px)",backgroundSize:"22px 22px",WebkitMaskImage:"radial-gradient(85% 80% at 50% 45%, #000 40%, transparent 100%)",maskImage:"radial-gradient(85% 80% at 50% 45%, #000 40%, transparent 100%)"}}),f.jsx(I.Suspense,{fallback:f.jsx("div",{style:{minHeight:320,display:"grid",placeItems:"center",color:"rgba(255,255,255,0.5)",fontSize:13},children:"Loading certification folders…"}),children:f.jsx("div",{className:"cert-folder-grid",style:{position:"relative",zIndex:2},children:of.map((r,i)=>f.jsx(qd,{label:r.title,meta:`${r.links.length} Certificates`,tone:"dark",art:r.art,seed:r.seed,files:r.links,action:"none",labelPlacement:"bottom-left",open:o===r.id,onOpenChange:a=>{e(s=>a?r.id:s===r.id?null:s)},width:t,appearDelay:i*140},r.id))})})]})]})]})}const bs=[{name:"Database",keyword:"vscode coding database",href:"https://maszae-bit.github.io/Login-Zae-Group/",icon:f.jsx(id,{})},{name:"Github",keyword:"github repo code",href:"https://github.com/MasZae-BIT",icon:f.jsx(Qu,{})},{name:"Knowledge Hub",keyword:"knowledge hub drive flask",href:"https://drive.google.com/drive/u/1/folders/1rC5fnbguTs4TBfGauJ9_8HD-0uiyKKWg",icon:f.jsx(nd,{})},{name:"Zae AI",keyword:"chatgpt ai bot microchip",href:"https://zae-ai.vercel.app/",icon:f.jsx(td,{})},{name:"Grammar Checker",keyword:"grammar checker english spell text",href:"https://grammar-checker-ashen.vercel.app/",icon:f.jsx(ad,{})},{name:"Spotify",keyword:"spotify music song playlist",href:"https://open.spotify.com/playlist/4T7MrNwyHzB3DwtzaIGFFn?si=ddabd6a078a64c0a",icon:f.jsx(Zu,{})},{name:"Discord",keyword:"discord social chat",href:"https://discord.gg/3JdWnYsV",icon:f.jsx(ed,{})},{name:"Instagram DL",keyword:"instagram ig reels story download zaelabs",href:"https://instagram-downloader-zaelabs.vercel.app/",icon:f.jsx(ql,{})},{name:"TikTok DL",keyword:"tiktok video tt download zaelabs",href:"https://tiktok-downloader-zaelabs.vercel.app/",icon:f.jsx($u,{})},{name:"YouTube DL",keyword:"youtube yt video audio download zaelabs",href:"https://youtube-downloader-zaelabs.vercel.app/",icon:f.jsx(Xu,{})},{name:"Facebook DL",keyword:"facebook fb video reels download zaelabs",href:"https://facebook-downloader-zaelabs.vercel.app/",icon:f.jsx(Ju,{})},{name:"Twitter DL",keyword:"twitter x tweet video download zaelabs",href:"https://twitter-downloader-zaelabs.vercel.app/",icon:f.jsx(Wl,{})},{name:"Journal Search",keyword:"database sql journal search book",href:"https://maszae-bit.github.io/Journal/",icon:f.jsx(od,{})}],Fn=["/moment1.jpg","/moment2.jpg","/moment3.jpg","/moment4.jpg","/moment5.jpg"],Sr=.22,lf=.9;function cf(){const o=I.useRef(null),[e,t]=I.useState(!1),[n,r]=I.useState(()=>({active:0,base:0,entering:[],z:Fn.map((T,b)=>b===0?1:0),topZ:1})),i=I.useRef(null),a=I.useRef(0),s=n.active;I.useEffect(()=>{const T=()=>t(window.innerWidth<=768);return T(),window.addEventListener("resize",T,{passive:!0}),Fn.forEach(b=>{const w=new Image;w.src=b,w.decode?.().catch(()=>{})}),()=>{window.removeEventListener("resize",T),i.current&&clearTimeout(i.current)}},[]);const l=T=>{i.current&&clearTimeout(i.current),r(b=>{if(b.active===T)return b;if(T===b.base)return{...b,active:T,entering:[]};const w=b.entering.indexOf(T);if(w!==-1)return{...b,active:T,entering:b.entering.slice(0,w+1)};const R=b.topZ+1,O=[...b.z];return O[T]=R,{active:T,base:b.base,entering:[...b.entering,T],z:O,topZ:R}}),i.current=setTimeout(()=>{r(b=>({active:b.active,base:b.active,entering:[],z:Fn.map((w,R)=>R===b.active?1:0),topZ:1}))},600)},{scrollYProgress:c}=Xl({target:o,offset:["start start","end end"]}),u=$l(c,{stiffness:110,damping:26,mass:.55}),h=dn(u,[0,Sr],[22,0]),m=dn(u,[0,Sr],e?[.75,.92]:[1.05,1]),d=dn(u,[0,Sr],[0,-80]);I.useEffect(()=>u.on("change",T=>{let b=0;if(T>Sr){const w=Math.min(1,Math.max(0,(T-Sr)/(lf-Sr)));b=Math.min(Fn.length-1,Math.floor(w*Fn.length))}b!==a.current&&(a.current=b,l(b))}),[u]);const g=I.useRef(0),p=I.useRef(0),x=T=>{T.touches[0]&&(g.current=T.touches[0].clientX,p.current=T.touches[0].clientY)},E=T=>{if(!T.changedTouches[0])return;const b=g.current-T.changedTouches[0].clientX,w=p.current-T.changedTouches[0].clientY;Math.abs(b)>Math.abs(w)+10&&Math.abs(b)>30&&(b>0?l(Math.min(Fn.length-1,s+1)):l(Math.max(0,s-1)))};return f.jsx("section",{id:"gallery",className:"zae-section-divider",style:{position:"relative",background:"transparent",color:"#fff"},children:f.jsx("div",{ref:o,style:{position:"relative",height:e?"260vh":"320vh"},children:f.jsx("div",{style:{position:"sticky",top:0,height:"100svh",display:"flex",alignItems:"center",justifyContent:"center",padding:e?"8px":"8px 56px",overflow:"hidden"},children:f.jsxs("div",{style:{width:"100%",maxWidth:1152,margin:"0 auto",position:"relative",perspective:"1000px"},children:[f.jsx(cr.div,{style:{translateY:d},children:f.jsxs("div",{style:{maxWidth:720,margin:"0 auto",textAlign:"center"},children:[f.jsx("p",{style:{fontSize:11,textTransform:"uppercase",letterSpacing:"0.3em",color:"#e8702a",fontWeight:600,marginBottom:16},children:"Gallery"}),f.jsxs("h2",{style:{fontSize:"clamp(30px, 4.5vw, 52px)",fontWeight:500,letterSpacing:"-0.05em",lineHeight:1.05},children:["Moments behind ",f.jsx("span",{className:"font-playfair",style:{fontWeight:400},children:"the build."})]}),f.jsx("p",{style:{color:"rgba(255,255,255,0.55)",fontSize:15,lineHeight:1.65,marginTop:16},children:"A few snapshots from the process — building, learning, and showing up."})]})}),f.jsx(cr.div,{onTouchStart:x,onTouchEnd:E,style:{rotateX:h,scale:m,boxShadow:e?"0 14px 32px rgba(0,0,0,0.55)":"0 24px 60px rgba(0,0,0,0.65)",maxWidth:960,margin:e?"-24px auto 0":"-48px auto 0",aspectRatio:"16/9",width:"100%",border:"4px solid rgba(255,255,255,0.14)",padding:e?8:20,background:"#161616",borderRadius:30,transformStyle:e?"flat":"preserve-3d",willChange:"transform"},children:f.jsxs("div",{style:{position:"relative",height:"100%",width:"100%",overflow:"hidden",borderRadius:20,background:"#0a0a0a"},children:[Fn.map((T,b)=>{const w=b===n.base,R=n.entering.includes(b),O=!w&&!R&&n.z[b]>0,C=w||R,A=R||O;return f.jsx("img",{src:T,alt:`Zae Labs moment ${b+1}`,loading:"eager",decoding:"async",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",display:"block",zIndex:n.z[b],opacity:C?1:0,transition:A?"opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1)":"none",willChange:A?"opacity":"auto"},onError:M=>{M.currentTarget.style.display="none"}},T)}),f.jsx("div",{style:{position:"absolute",bottom:e?12:20,left:0,right:0,display:"flex",justifyContent:"center",gap:8,zIndex:100},children:Fn.map((T,b)=>f.jsx("button",{type:"button",onClick:()=>l(b),"aria-label":`Photo ${b+1}`,style:{border:"none",padding:0,cursor:"pointer",width:s===b?22:6,height:6,borderRadius:9999,background:s===b?"#e8702a":"rgba(255,255,255,0.35)",boxShadow:s===b?"0 0 8px #e8702a":"none",transition:"all 0.35s cubic-bezier(0.16,1,0.3,1)"}},b))})]})})]})})})})}function uf(o){return o<640?{distanceDivisor:120,velocityDivisor:500,sensitivity:180,xMultiplier:78,yMultiplier:16,rotationMultiplier:7,scaleReduction:.08}:o<1024?{distanceDivisor:160,velocityDivisor:650,sensitivity:220,xMultiplier:120,yMultiplier:24,rotationMultiplier:9,scaleReduction:.1}:{distanceDivisor:200,velocityDivisor:800,sensitivity:250,xMultiplier:150,yMultiplier:32,rotationMultiplier:10,scaleReduction:.12}}function df({tool:o,index:e,total:t,progress:n,config:r}){const i=dn(n,x=>{if(t<=1)return 0;let E=(e-x)%t;return E>t/2&&(E-=t),E<-t/2&&(E+=t),E}),a=dn(i,x=>x*r.xMultiplier),s=dn(i,x=>x*r.rotationMultiplier),l=dn(i,x=>Math.abs(x)*r.yMultiplier),c=dn(i,x=>1-Math.abs(x)*r.scaleReduction),u=Math.max(t/2,1),h=Math.max(.01,u-.6),m=dn(i,[-u,-h,0,h,u],t<=1?[1,1,1,1,1]:[0,1,1,1,0]),d=dn(i,x=>Math.round(100-Math.abs(x)*10)),g=dn(i,[-.5,0,.5],[0,1,0]),p=dn(i,[-2,-.5,0,.5,2],[.55,.2,0,.2,.55]);return f.jsx(cr.div,{style:{x:a,rotate:s,y:l,scale:c,opacity:m,zIndex:d,position:"absolute",pointerEvents:"none",willChange:"transform, opacity",backfaceVisibility:"hidden"},className:"w-40 h-52 sm:w-52 sm:h-64 lg:w-56 lg:h-72",children:f.jsxs("div",{className:"zae-mobile-flat",style:{position:"relative",width:"100%",height:"100%",borderRadius:24,overflow:"hidden",border:"1px solid rgba(255,255,255,0.16)",background:"rgba(255,255,255,0.06)",backdropFilter:"blur(20px) saturate(180%)",WebkitBackdropFilter:"blur(20px) saturate(180%)",boxShadow:"0 12px 36px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.10)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:14,padding:16},children:[f.jsx(cr.div,{style:{position:"absolute",inset:0,background:"#000",pointerEvents:"none",opacity:p}}),f.jsx("span",{style:{fontSize:42,color:"#e8702a",filter:"drop-shadow(0 4px 12px rgba(232,112,42,0.35))"},children:o.icon}),f.jsx("span",{style:{fontSize:14,fontWeight:600,color:"rgba(255,255,255,0.90)",textAlign:"center"},children:o.name}),f.jsxs(cr.span,{style:{opacity:g,display:"inline-flex",alignItems:"center",gap:6,fontSize:11,color:"#e8702a",fontWeight:500,textTransform:"uppercase",letterSpacing:"0.12em"},children:["Open ",f.jsx(ic,{size:11})]})]})})}function ff({tools:o}){const e=Zl(0),t=I.useRef(0),n=I.useRef(0),r=I.useRef(null),i=I.useRef(0),[a,s]=I.useState(typeof window<"u"?window.innerWidth:1024),[l,c]=I.useState(0),u=o.length,h=uf(a);I.useEffect(()=>{const b=()=>s(window.innerWidth);return window.addEventListener("resize",b,{passive:!0}),()=>window.removeEventListener("resize",b)},[]),I.useEffect(()=>{r.current?.stop(),n.current=0,e.set(0),c(0)},[u,e]),I.useEffect(()=>()=>r.current?.stop(),[]),I.useEffect(()=>{if(u!==0)return e.on("change",b=>{const w=Math.round(b);c((w%u+u)%u)})},[e,u]);const m=b=>{n.current=b,r.current?.stop(),r.current=Kl(e,b,{type:"spring",stiffness:200,damping:30,mass:1})},d=b=>{m(n.current+b)},g=()=>{if(i.current>6)return;const w=(Math.round(e.get())%u+u)%u;window.open(o[w].href,"_blank","noopener,noreferrer")},p=()=>{r.current?.stop(),i.current=0},x=()=>{r.current?.stop(),t.current=e.get()},E=(b,w)=>{i.current+=Math.abs(w.delta.x);const R=-w.delta.x/h.sensitivity,O=e.get()+R;n.current=O,e.set(O)},T=(b,w)=>{const R=-w.offset.x/h.distanceDivisor,O=-w.velocity.x/h.velocityDivisor;let C=Math.round(R+O);C=Math.max(-3,Math.min(3,C));const A=Math.round(t.current)+C;m(A)};return u===0?null:f.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",width:"100%"},children:[f.jsxs("div",{style:{position:"relative",width:"100%",maxWidth:960,height:a<640?240:a<1024?300:340,display:"flex",alignItems:"center",justifyContent:"center",userSelect:"none"},children:[f.jsx(cr.div,{drag:"x",dragConstraints:{left:0,right:0},dragElastic:0,onPointerDown:p,onDragStart:x,onDrag:E,onDragEnd:T,onClick:g,style:{position:"absolute",inset:0,zIndex:50,cursor:"grab",touchAction:"pan-y"},whileTap:{cursor:"grabbing"}}),o.map((b,w)=>f.jsx(df,{tool:b,index:w,total:u,progress:e,config:h},b.name))]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:20,marginTop:28},children:[f.jsx("button",{onClick:()=>d(-1),"aria-label":"Previous tool",style:{width:38,height:38,borderRadius:9999,border:"1px solid rgba(255,255,255,0.18)",background:"rgba(255,255,255,0.06)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"all 0.25s"},children:f.jsx(Po,{size:16,style:{transform:"rotate(90deg)"}})}),f.jsxs("div",{style:{fontSize:13,color:"rgba(255,255,255,0.55)",minWidth:120,textAlign:"center"},children:[f.jsx("span",{style:{color:"#e8702a",fontWeight:600},children:o[l]?.name}),f.jsxs("span",{style:{display:"block",fontSize:11,marginTop:2},children:[l+1," / ",u]})]}),f.jsx("button",{onClick:()=>d(1),"aria-label":"Next tool",style:{width:38,height:38,borderRadius:9999,border:"1px solid rgba(255,255,255,0.18)",background:"rgba(255,255,255,0.06)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"all 0.25s"},children:f.jsx(Po,{size:16,style:{transform:"rotate(-90deg)"}})})]})]})}function pf(){const[o,e]=I.useState(""),[t,n]=I.useState("wheel"),r=o.trim()===""?bs:bs.filter(a=>a.keyword.toLowerCase().includes(o.toLowerCase())||a.name.toLowerCase().includes(o.toLowerCase())),i=r.map(a=>({title:a.name,icon:a.icon,href:a.href}));return f.jsxs("section",{id:"tools",className:"zae-section-divider",style:{position:"relative",background:"transparent",color:"#fff",padding:"clamp(64px, 8vw, 96px) clamp(16px, 5vw, 56px)",overflow:"hidden"},children:[f.jsx("div",{style:{position:"absolute",top:"4%",left:"-4%",opacity:.6,pointerEvents:"none"},children:f.jsx(Si,{size:200,accent:"#ffffff",dim:.7,reverse:!0,variant:"triangle"})}),f.jsx("div",{style:{maxWidth:1152,margin:"0 auto",position:"relative",zIndex:1},children:f.jsxs("div",{className:"tools-bento-layout",children:[f.jsxs("div",{className:"tools-control-card glass-panel",children:[f.jsxs("div",{className:"tools-header-block",children:[f.jsx("p",{style:{fontSize:11,textTransform:"uppercase",letterSpacing:"0.3em",color:"#e8702a",fontWeight:600,marginBottom:14},children:"Tools Collection"}),f.jsxs("h2",{style:{fontSize:"clamp(30px,4.2vw,48px)",fontWeight:500,letterSpacing:"-0.06em",lineHeight:.96,marginBottom:14},children:["Quick access to ",f.jsx("span",{className:"font-playfair",children:"all"})," tools."]}),f.jsx("p",{style:{color:"rgba(255,255,255,0.58)",fontSize:14.5,lineHeight:1.65,maxWidth:360},children:"Every productivity tool in one searchable place. Turn the 3D wheel or browse the arc carousel."})]}),f.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:14},children:[f.jsxs("div",{style:{position:"relative",width:"100%"},children:[f.jsx(nc,{size:16,style:{position:"absolute",left:18,top:"50%",transform:"translateY(-50%)",color:"rgba(255,255,255,0.35)",pointerEvents:"none"}}),f.jsx("input",{className:"search-input-styled",placeholder:"Search tools (Github, Zae AI, etc)...",value:o,onChange:a=>e(a.target.value)})]}),f.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,padding:4,borderRadius:9999,background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.09)"},children:[f.jsx("button",{type:"button",onClick:()=>n("wheel"),style:{padding:"9px 14px",borderRadius:9999,fontSize:12,fontWeight:600,letterSpacing:"0.02em",cursor:"pointer",transition:"all 0.25s ease",border:t==="wheel"?"1px solid #e8702a":"1px solid transparent",background:t==="wheel"?"linear-gradient(135deg, #e8702a 0%, #b44f12 100%)":"transparent",color:t==="wheel"?"#ffffff":"rgba(255,255,255,0.65)",boxShadow:t==="wheel"?"0 4px 18px rgba(232,112,42,0.35)":"none"},children:"3D Wheel Drum"}),f.jsx("button",{type:"button",onClick:()=>n("arc"),style:{padding:"9px 14px",borderRadius:9999,fontSize:12,fontWeight:600,letterSpacing:"0.02em",cursor:"pointer",transition:"all 0.25s ease",border:t==="arc"?"1px solid #e8702a":"1px solid transparent",background:t==="arc"?"linear-gradient(135deg, #e8702a 0%, #b44f12 100%)":"transparent",color:t==="arc"?"#ffffff":"rgba(255,255,255,0.65)",boxShadow:t==="arc"?"0 4px 18px rgba(232,112,42,0.35)":"none"},children:"Arc Carousel"})]}),t==="wheel"&&r.length>0&&f.jsx("div",{style:{paddingTop:10,borderTop:"1px solid rgba(255,255,255,0.08)",fontSize:11,color:"rgba(255,255,255,0.42)",letterSpacing:"0.08em",textTransform:"uppercase",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",textAlign:"center"},children:"Scroll or drag up/down to rotate • Click card to open"})]})]}),f.jsx("div",{className:"tools-stage-panel shadow-2xl backdrop-blur-md max-md:backdrop-blur-none",style:{minHeight:520},children:r.length>0?t==="wheel"?f.jsx("div",{className:"relative w-full h-[480px] sm:h-[560px]",children:f.jsx(I.Suspense,{fallback:f.jsx("div",{className:"w-full h-full flex items-center justify-center text-white/40 text-xs font-mono",children:"Loading 3D Wheel Drum..."}),children:f.jsx(Bd,{items:i,label:"Tools '26",action:"Open",className:"w-full h-full bg-transparent text-white"})})},`${o}-${r.length}`):f.jsx("div",{className:"w-full py-10 px-4",children:f.jsx(ff,{tools:r},o)}):f.jsx("div",{style:{textAlign:"center",color:"rgba(255,255,255,0.40)",fontStyle:"italic",padding:40},children:"No tools found."})})]})})]})}const hf=[{Icon:Bn,title:"Birthday Greetings Using Arduino",desc:"A creative Arduino project to display or play custom birthday greetings.",pill:"Get Code",image:"/HBD.png",code:`//code by ZaeLabs

#include <Wire.h>
#include <LiquidCrystal_I2C.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);
#define NOTE_B0  31
#define NOTE_C1  33
#define NOTE_CS1 35
#define NOTE_D1  37
#define NOTE_DS1 39
#define NOTE_E1  41
#define NOTE_F1  44
#define NOTE_FS1 46
#define NOTE_G1  49
#define NOTE_GS1 52
#define NOTE_A1  55
#define NOTE_AS1 58
#define NOTE_B1  62
#define NOTE_C2  65
#define NOTE_CS2 69
#define NOTE_D2  73
#define NOTE_DS2 78
#define NOTE_E2  82
#define NOTE_F2  87
#define NOTE_FS2 93
#define NOTE_G2  98
#define NOTE_GS2 104
#define NOTE_A2  110
#define NOTE_AS2 117
#define NOTE_B2  123
#define NOTE_C3  131
#define NOTE_CS3 139
#define NOTE_D3  147
#define NOTE_DS3 156
#define NOTE_E3  165
#define NOTE_F3  175
#define NOTE_FS3 185
#define NOTE_G3  196
#define NOTE_GS3 208
#define NOTE_A3  220
#define NOTE_AS3 233
#define NOTE_B3  247
#define NOTE_C4  262
#define NOTE_CS4 277
#define NOTE_D4  294
#define NOTE_DS4 311
#define NOTE_E4  330
#define NOTE_F4  349
#define NOTE_FS4 370
#define NOTE_G4  392
#define NOTE_GS4 415
#define NOTE_A4  440
#define NOTE_AS4 466
#define NOTE_B4  494
#define NOTE_C5  523
#define NOTE_CS5 554
#define NOTE_D5  587
#define NOTE_DS5 622
#define NOTE_E5  659
#define NOTE_F5  698
#define NOTE_FS5 740
#define NOTE_G5  784
#define NOTE_GS5 831
#define NOTE_A5  880
#define NOTE_AS5 932
#define NOTE_B5  988
#define NOTE_C6  1047
#define NOTE_CS6 1109
#define NOTE_D6  1175
#define NOTE_DS6 1245
#define NOTE_E6  1319
#define NOTE_F6  1397
#define NOTE_FS6 1480
#define NOTE_G6  1568
#define NOTE_GS6 1661
#define NOTE_A6  1760
#define NOTE_AS6 1865
#define NOTE_B6  1976
#define NOTE_C7  2093
#define NOTE_CS7 2217
#define NOTE_D7  2349
#define NOTE_DS7 2489
#define NOTE_E7  2637
#define NOTE_F7  2794
#define NOTE_FS7 2960
#define NOTE_G7  3136
#define NOTE_GS7 3322
#define NOTE_A7  3520
#define NOTE_AS7 3729
#define NOTE_B7  3951
#define NOTE_C8  4186
#define NOTE_CS8 4435
#define NOTE_D8  4699
#define NOTE_DS8 4978
#define REST      0

int ledPin = A2;

int tempo = 250;

int buzzer = A3;

int melody[] = {

  // Happy Birthday Note

  NOTE_C4, 4, NOTE_C4, 8,
  NOTE_D4, -4, NOTE_C4, -4, NOTE_F4, -4,
  NOTE_E4, -2, NOTE_C4, 4, NOTE_C4, 8,
  NOTE_D4, -4, NOTE_C4, -4, NOTE_G4, -4,
  NOTE_F4, -2, NOTE_C4, 4, NOTE_C4, 8,

  NOTE_C5, -4, NOTE_A4, -4, NOTE_F4, -4,
  NOTE_E4, -4, NOTE_D4, -4, NOTE_AS4, 4, NOTE_AS4, 8,
  NOTE_A4, -4, NOTE_F4, -4, NOTE_G4, -4,
  NOTE_F4, -2,

  NOTE_C4, 4, NOTE_C4, 8,
  NOTE_D4, -4, NOTE_C4, -4, NOTE_F4, -4,
  NOTE_E4, -2, NOTE_C4, 4, NOTE_C4, 8,
  NOTE_D4, -4, NOTE_C4, -4, NOTE_G4, -4,
  NOTE_F4, -2, NOTE_C4, 4, NOTE_C4, 8,

  NOTE_C5, -4, NOTE_A4, -4, NOTE_F4, -4,
  NOTE_E4, -4, NOTE_D4, -4, NOTE_AS4, 4, NOTE_AS4, 8,
  NOTE_A4, -4, NOTE_F4, -4, NOTE_G4, -4,
  NOTE_F4, -2,

};

int notes = sizeof(melody) / sizeof(melody[0]) / 2;

int wholenote = (60000 * 4) / tempo;

int divider = 0, noteDuration = 0;

void setup() {

  lcd.init();
  lcd.backlight();
  lcd.setCursor(0, 0);
  lcd.print("Happy Birthday !");
  lcd.setCursor(0, 1);
  lcd.print("Pricilia BB");

  for (int thisNote = 0; thisNote < notes * 2; thisNote = thisNote + 2) {

    divider = melody[thisNote + 1];
    if (divider > 0) {
      noteDuration = (wholenote) / divider;
    } else if (divider < 0) {
      noteDuration = (wholenote) / abs(divider);
      noteDuration *= 1.5;
    }

    tone(buzzer, melody[thisNote], noteDuration * 0.9);

    delay(noteDuration);

    noTone(buzzer);

    pinMode(ledPin, OUTPUT);

    digitalWrite(ledPin, HIGH); 
    delay(noteDuration);          
    digitalWrite(ledPin, LOW);   
  }
}

void loop() {

}`},{Icon:Bn,title:"Measuring Distance Using Ultrasonic Sensor",desc:"Learn how to accurately measure distance and detect objects using the HC-SR04 ultrasonic sensor with Arduino.",pill:"Get Code",image:"/Distance.png",code:`//code by ZaeLabs

#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27, 16, 2);
const int greenLed = 5;
const int yellowLed = 6;
const int redLed = 7;
const float soundSpeed = 0.0342;

long getDistance(int trigPin, int echoPin) {
  pinMode(trigPin, OUTPUT);
  digitalWrite(trigPin, LOW);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  pinMode(echoPin, INPUT);
  return pulseIn(echoPin, HIGH);
}

void turnOnGreenLed() {
  digitalWrite(greenLed, HIGH);
  digitalWrite(yellowLed, LOW);
  digitalWrite(redLed, LOW);
}

void turnOnYellowLed() {
  digitalWrite(greenLed, LOW);
  digitalWrite(yellowLed, HIGH);
  digitalWrite(redLed, LOW);
}

void turnOnRedLed() {
  digitalWrite(greenLed, LOW);
  digitalWrite(yellowLed, LOW);
  digitalWrite(redLed, HIGH);
}

void setup() {
  pinMode(greenLed, OUTPUT);
  pinMode(yellowLed, OUTPUT);
  pinMode(redLed, OUTPUT);
  lcd.init();
  lcd.begin(16, 2);
  lcd.backlight();
  Serial.begin(9600);
  Serial.println("Suprapto - TI721378");
}

void loop() {
  // Mengukur jarak menggunakan sensor ultrasonik
  int distance = round((getDistance(9, 10) * soundSpeed) / 2);

  // Menampilkan jarak di Serial Monitor
  Serial.print("Distance: ");
  Serial.print(distance);
  Serial.println(" cm");

  // Menampilkan jarak di LCD I2C
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Distance: ");
  lcd.print(distance);
  lcd.print(" cm");

  // Mengatur LED berdasarkan jarak
  if (distance > 15) {
    turnOnGreenLed();
  } else if (distance >= 5 && distance <= 15) {
    turnOnYellowLed();
  } else {
    turnOnRedLed();
  }
  delay(250);
}`},{Icon:Bn,title:"Traffic Light With Push Button",desc:"Build an interactive traffic light system with a pedestrian crosswalk button using Arduino.",pill:"Get Code",image:"/Traffict.png",code:`//code by ZaeLabs

#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);

String oled_last = ""; 

int sinal_pedestre[2] = { A1, A0 };     
int sinal_carros[3]   = { A2, A3, A4 }; 

byte botao = 7;

unsigned long t_0;
unsigned long t_1;
unsigned int safe_time;
unsigned int min_green = 4000; 
unsigned int total_green = 8000; 

int disp[10][8] = {
  { 0, 1, 1, 1, 1, 1, 1, 0 }, 
  { 0, 1, 0, 0, 1, 0, 0, 0 }, 
  { 0, 0, 1, 1, 1, 1, 0, 1 }, 
  { 0, 1, 1, 0, 1, 1, 0, 1 }, 
  { 0, 1, 0, 0, 1, 0, 1, 1 }, 
  { 0, 1, 1, 0, 0, 1, 1, 1 }, 
  { 0, 1, 1, 1, 0, 1, 1, 1 }, 
  { 0, 1, 0, 0, 1, 1, 0, 0 }, 
  { 0, 1, 1, 1, 1, 1, 1, 1 }, 
  { 0, 1, 1, 0, 1, 1, 1, 1 }  
};

void setup() {
  for (int i = 2; i < 9; i++) pinMode(i, OUTPUT);
  for (int i = A0; i <= A4; i++) pinMode(i, OUTPUT);

  pinMode(botao, INPUT_PULLUP);

  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    while (1); 
  }
  display.clearDisplay();
  display.display();

  t_0 = millis();
}

void loop() {
  number_display(5);
  oled_message("STOP");

  digitalWrite(sinal_carros[2], HIGH);
  digitalWrite(sinal_pedestre[0], HIGH);

  t_0 = millis();
  bool requested = false;

  while (true) {
    if (digitalRead(botao) == LOW) {
      delay(30); 
      if (digitalRead(botao) == LOW) requested = true;
    }

    t_1 = millis();

    if (requested && (t_1 - t_0) >= min_green) break;
  }

  safe_time = t_1 - t_0;
  if (safe_time > total_green) safe_time = total_green;

  delay(total_green - safe_time);

  digitalWrite(sinal_carros[2], LOW);
  digitalWrite(sinal_carros[1], HIGH);
  oled_message("SIAP-SIAP");
  delay(2500);

  digitalWrite(sinal_carros[1], LOW);
  digitalWrite(sinal_carros[0], HIGH);
  digitalWrite(sinal_pedestre[0], LOW);
  digitalWrite(sinal_pedestre[1], HIGH);
  oled_message("JALAN");

  unsigned long walk_start = millis();
  while (millis() - walk_start < 5000) {
    idle_display();
  }

  for (int k = 9; k > 0; k--) {
    number_display(k);
    oled_message("STOP " + String(k));
    delay(1000);
  }

  digitalWrite(sinal_carros[0], LOW);
  digitalWrite(sinal_pedestre[1], LOW);
  clear_number_display();
}

void number_display(int m) {
  for (int j = 2; j < 9; j++) {
    digitalWrite(j, disp[m][j - 1]);
  }
}

void clear_number_display() {
  for (int i = 2; i < 9; i++) {
    digitalWrite(i, 0);
  }
}

void idle_display() {
  clear_number_display();
  digitalWrite(3, 1);
  delay(150);
  digitalWrite(3, 0);
  digitalWrite(8, 1);
  delay(150);
  digitalWrite(8, 0);
  digitalWrite(6, 1);
  delay(150);
  digitalWrite(6, 0);
  delay(150);
}

void oled_message(String msg) {
  if (msg == oled_last) return;
  oled_last = msg;
  display.clearDisplay();
  display.setTextSize(2);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(10, 20);
  display.println(msg);
  display.display();
}
`},{Icon:Bn,title:"Earthquake Detection Using ESP32",desc:"Create a smart IoT earthquake detector with ESP32 that monitors seismic vibrations and sends real-time alerts.",pill:"Get Code",image:"/Earthquake.png",code:`//code by ZaeLabs

#include <Adafruit_MPU6050.h>
#include <Adafruit_Sensor.h>
#include <Wire.h>

Adafruit_MPU6050 mpu;

float Scala_richter = 0;

#define THINGER_SERIAL_DEBUG

#include <ThingerESP32.h>

#define USERNAME "ZaeLabs"
#define DEVICE_ID "Earthquake"
#define DEVICE_CREDENTIAL "xxxxxxxxxxx"

#define SSID "Wokwi-GUEST"
#define SSID_PASSWORD "xxxxxxxxxxx"

ThingerESP32 thing(USERNAME, DEVICE_ID, DEVICE_CREDENTIAL);


void setup(void) {
  Serial.begin(115200);
  pinMode(19, OUTPUT);
  pinMode(18, OUTPUT);
  pinMode(5, OUTPUT);
  while (!mpu.begin()) {
    Serial.println("MPU6050 not connected!");
    delay(1000);
  }
  Serial.println("MPU6050 ready!");
  thing.add_wifi(SSID, SSID_PASSWORD);
}

sensors_event_t event;

void loop() {
  thing["valueSR"] >> outputValue(ScalaRichter());

  beeb();
  thing.handle();
}

float ScalaRichter(){
  mpu.getAccelerometerSensor()->getEvent(&event);
  float yKuadrat = event.acceleration.y * event.acceleration.y; 
  float xKuadrat = event.acceleration.x * event.acceleration.x;
  Scala_richter = sqrt(yKuadrat + xKuadrat);

  return Scala_richter;
}

void beeb(){
  float valueSR = ScalaRichter();
  Serial.print(valueSR);
  Serial.println(" Magnitude");
  if(event.acceleration.y >= 0 && event.acceleration.x >= 0){
    if(valueSR <= 0){
      tone(26, 0);
    }else if(valueSR > 0 && valueSR <= 3){
      tone(26, 500);
      digitalWrite(19, HIGH);
      delay(1000);
      noTone(26);
      digitalWrite(19, LOW);
      delay(1000);
    }else if(valueSR > 3 && valueSR <= 4.5){
      tone(26, 500);
      digitalWrite(18, HIGH);
      delay(500);
      noTone(26);
      digitalWrite(18, LOW);
      delay(500);
    }else if(valueSR > 4.5 && valueSR <= 6){
      tone(26, 500);
      digitalWrite(18, HIGH);
      delay(250);
      noTone(26);
      digitalWrite(18, LOW);
      delay(250);
    }else if(valueSR > 6){
      tone(26, 500);
      digitalWrite(5, HIGH);
      delay(100);
      noTone(26);
      digitalWrite(5, LOW);
      delay(100);
    }
  }else{
    tone(26, 0);
  }
}`}];function mf(){return f.jsx(I.Suspense,{fallback:f.jsx("div",{style:{height:"100svh",display:"grid",placeItems:"center",color:"#666"},children:"Loading Showcase…"}),children:f.jsx(Gd,{wokwiProjects:hf,promptItems:gf})})}const gf=[{Icon:Bn,title:"Web Prompts",desc:'This prompt specifies a dark, cinematic landing page for a creative studio called "Prisma," built with React + Vite + TypeScript + Tailwind CSS. It has three sections — a full-screen video Hero with animated giant title text, an About section with scroll-linked text reveal, and a Features section with four animated cards (one video, three checklist-style) — all styled with a warm cream-on-black color palette, custom Google Fonts, noise-texture overlays, and framer-motion animations throughout.',pill:"Get Prompt",prompt:`Create a React + Vite + TypeScript + Tailwind CSS landing page for a creative studio called "Prisma". The page has 3 sections: Hero, About, and Features. Use framer-motion for animations and lucide-react for icons. The design is dark, moody, and cinematic with a warm cream color palette.

FONTS

Load two Google Fonts in index.html:

Almarai (weights: 300, 400, 700, 800) -- used as the global default font
Instrument Serif (italic only) -- used for italic accent text in the About section
In index.css, set the global font family:


* { font-family: 'Almarai', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif; }
In tailwind.config.js, extend:

colors.primary: #DEDBC8 (warm cream, used for all primary text and accents)
fontFamily.serif: ['"Instrument Serif"', 'serif']
COLOR SYSTEM

Background: black (#000000) globally, #101010 for the About card, #212121 for Features cards
Primary text color: #E1E0CC (applied via inline style, slightly different from Tailwind primary)
Tailwind primary: #DEDBC8 (used for utility classes like text-primary, text-primary/70)
Gray text: text-gray-400, text-gray-500
Navbar link color: rgba(225, 224, 204, 0.8) with hover: #E1E0CC
CUSTOM CSS UTILITIES (index.css)

Two SVG noise texture utilities:

.noise-overlay: fractal noise (baseFrequency: 0.85, numOctaves: 3) used as overlay on hero video
.bg-noise: fractal noise (baseFrequency: 0.9, numOctaves: 4) used as subtle background in Features section
Both use inline SVG data URIs with feTurbulence filter.

SECTION 1: HERO

Full viewport height (h-screen). The entire section has p-4 md:p-6 padding creating an inset effect. Inside is a container with rounded-2xl md:rounded-[2rem] and overflow-hidden.

Background video:

URL: https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4
autoPlay loop muted playsInline, object-cover, fills entire container
Noise overlay on top: .noise-overlay with opacity-[0.7] mix-blend-overlay pointer-events-none
Gradient overlay: bg-gradient-to-b from-black/30 via-transparent to-black/60
Navbar:

Absolutely positioned at top center
Black background pill that hangs from top edge: bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8
5 nav items: "Our story", "Collective", "Workshops", "Programs", "Inquiries"
Text size: text-[10px] sm:text-xs md:text-sm
Gap between items: gap-3 sm:gap-6 md:gap-12 lg:gap-14
Link color: rgba(225, 224, 204, 0.8), hover: #E1E0CC (inline styles)
Hero Content (bottom-aligned):

Absolutely positioned at bottom: absolute bottom-0 left-0 right-0
12-column grid: left 8 columns for heading, right 4 columns for text + button
Giant heading "Prisma" using WordsPullUp component:
Responsive sizes: text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw]
font-medium leading-[0.85] tracking-[-0.07em]
Color: #E1E0CC
Has a superscript asterisk (*) on the final "a" of "Prisma": positioned with absolute top-[0.65em] -right-[0.3em] text-[0.31em]
Pull-up animation: each word slides up from y:20 with staggered delay of 0.08s, triggered by useInView
Description paragraph (right column):
"Prisma is a worldwide network of visual artists, filmmakers and storytellers bound not by place, status or labels but by passion and hunger to unlock potential through our unique perspectives."
text-primary/70 text-xs sm:text-sm md:text-base, line-height: 1.2
Framer motion: fade up from y:20, delay 0.5s, custom ease [0.16, 1, 0.3, 1]
CTA Button "Join the lab":
Pill shape: bg-primary rounded-full
Black text, font-medium, text-sm sm:text-base
Right side has a black circle (bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10) containing a white/cream ArrowRight icon
Hover: gap increases (hover:gap-3), circle scales up (group-hover:scale-110)
Framer motion: fade up from y:20, delay 0.7s, same custom ease
SECTION 2: ABOUT

bg-black, padded section with centered content
Inner card: bg-[#101010], centered text, max-w-6xl
Top: small label "Visual arts" in text-primary, text-[10px] sm:text-xs
Main heading uses WordsPullUpMultiStyle component with 3 segments:
"I am Marcus Chen," -- font-normal (Almarai)
"a self-taught director." -- italic font-serif (Instrument Serif italic)
"I have skills in color grading, visual effects, and narrative design." -- font-normal
Container: text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9]
Each word animates in with pull-up effect (y:20 to y:0), staggered at 0.08s delay
Body paragraph below with scroll-linked character opacity animation:
Text: "Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals."
text-[#DEDBC8], text-xs sm:text-sm md:text-base
Each character is individually wrapped in an AnimatedLetter component
Uses useScroll with target offset ['start 0.8', 'end 0.2']
Each character's opacity transitions from 0.2 to 1 based on scroll position, creating a progressive text reveal effect
Character staggering: charProgress = index / totalChars, range [charProgress - 0.1, charProgress + 0.05]
SECTION 3: FEATURES

min-h-screen bg-black, with subtle .bg-noise overlay at opacity-[0.15]
Header text uses WordsPullUpMultiStyle:
Line 1: "Studio-grade workflows for visionary creators." in cream
Line 2: "Built for pure vision. Powered by art." in text-gray-500
Both: text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal
4-column card grid (lg:h-[480px], gap-3 sm:gap-2 md:gap-1):

Each card has staggered entrance animation: scale from 0.95 + fade in, triggered by useInView (once, margin "-100px"), staggered at 0.15s intervals with ease [0.22, 1, 0.36, 1].

Card 1 - Video card: Full video background (URL: https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4), autoPlay loop muted playsInline, object-cover. Bottom text: "Your creative canvas." in #E1E0CC.

Card 2 - "Project Storyboard." (01): bg-[#212121], small image icon at top (https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85, 10x10 sm:12x12 rounded), title with number, 4 checklist items with green Check icons, "Learn more" link with rotated arrow (-45deg).

Card 3 - "Smart Critiques." (02): Same layout as Card 2. Icon: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85. 3 checklist items about AI analysis, creative notes, tool integrations.

Card 4 - "Immersion Capsule." (03): Same layout. Icon: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85. 3 checklist items about notification silencing, ambient soundscapes, schedule syncing.

All feature card checklist items use Check icon from lucide-react in text-primary color, with text-gray-400 description text. "Learn more" buttons use ArrowRight rotated -45deg.

SHARED ANIMATION COMPONENTS

WordsPullUp: Splits text by spaces, each word is a motion.span that slides up (y:20 to 0) with staggered delay. Uses useInView (once: true). Supports showAsterisk prop that adds a superscript * after the last character "a" of the final word.

WordsPullUpMultiStyle: Takes an array of {text, className} segments, splits all into individual words preserving per-word className. Same pull-up animation. Words are wrapped in inline-flex flex-wrap justify-center.

RESPONSIVE BREAKPOINTS

The page is fully responsive across mobile, tablet, and desktop. Cards in Features switch from 1-col (mobile) to 2-col (md) to 4-col (lg). Hero text scales from 26vw down to 19vw. Navbar items compress with smaller gaps on mobile. All padding, font sizes, and spacing use Tailwind responsive prefixes (sm/md/lg/xl/2xl).

TECH STACK

Vite + React 18 + TypeScript
Tailwind CSS 3
framer-motion (for all animations: pull-up text, fade-in, scroll-linked opacity, card entrances)
lucide-react (ArrowRight, Check icons)`},{Icon:Bn,title:"Web Prompts",desc:'This is a spec for a full-screen dark hero section (deep blue-purple background) with a looping fade-in/fade-out background video controlled via requestAnimationFrame, a navbar with dropdown nav items and a "Sign Up" button, a huge "Power AI" headline (with "AI" in an indigo-purple-amber gradient), a subtitle and "Schedule a Consult" CTA, and an infinite-scrolling logo marquee at the bottom showcasing brand names with liquid-glass icon styling.',pill:"Get Prompt",prompt:`Create a full-screen dark hero section with a looping background video, navbar, headline, subtitle, CTA button, and a logo marquee at the bottom. Here are the exact specifications:

Theme & Colors (index.css CSS variables):
Background: 260 87% 3% (deep dark blue-purple)
Foreground: 40 6% 95% (off-white)
Hero sub text: 40 6% 82%
Body font: Geist Sans (via @fontsource/geist-sans)
Headline font: General Sans (loaded from Fontshare: https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap)

Background Video (Index page wrapper):
Video URL: https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_065045_c44942da-53c6-4804-b734-f9e07fc22e08.mp4
Positioned absolute inset-0 w-full h-full object-cover behind all content
Starts with opacity: 0
Custom JS-controlled fade loop: 0.5s fade-in at start, 0.5s fade-out at end, using requestAnimationFrame. On ended, opacity resets to 0, waits 100ms, then replays from 0
No gradient overlays on the video
The wrapper div has overflow-hidden, the hero content sits in a relative z-10 div above

Blurred overlay shape (centered behind content):
w-[984px] h-[527px] opacity-90 bg-gray-950 blur-[82px]
Absolutely positioned at top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
pointer-events-none
The hero section has overflow-visible so the blur is not clipped

Navbar:
Full width, py-5 px-8, flex row with justify-between
Left: logo image (src/assets/logo.png, height 32px)
Center: nav items — "Features" (with ChevronDown), "Solutions", "Plans", "Learning" (with ChevronDown). Each is a button with text-foreground/90 and hover transition
Right: "Sign Up" button using heroSecondary variant, rounded-full px-4 py-2
Below navbar: a 1px divider line with gradient from-transparent via-foreground/20 to-transparent, offset mt-[3px]

Hero content (vertically centered in remaining space via flex-1):
Headline: "Power AI" at text-[220px], font-normal, leading-[1.02], tracking-[-0.024em], font-family General Sans
"Power " is plain text-foreground
"AI" uses bg-clip-text text-transparent with backgroundImage: linear-gradient(to left, #6366f1, #a855f7, #fcd34d) (indigo → purple → amber)
Subtitle: "The most powerful AI ever deployed / in talent acquisition" — text-hero-sub, text-lg, leading-8, max-w-md, mt-[9px], opacity-80
CTA: "Schedule a Consult" button, heroSecondary variant, px-[29px] py-[24px], mt-[25px]

Logo marquee (pinned to bottom of hero, pb-10):
Container: max-w-5xl mx-auto
Left side: static text "Relied on by brands / across the globe" in text-foreground/50 text-sm
Right side: infinite scrolling marquee with logos: Vortex, Nimbus, Prysma, Cirrus, Kynder, Halcyn (duplicated for seamless loop)
Each logo: a liquid-glass 24x24 rounded-lg icon showing the first letter, plus the name in text-base font-semibold text-foreground
Marquee animation: translateX(0%) → translateX(-50%), 20s linear infinite
gap-16 between logos, gap-12 between text and marquee

Liquid glass utility class (in index.css):
.liquid-glass { background: rgba(255, 255, 255, 0.01); background-blend-mode: luminosity; backdrop-filter: blur(4px); border: none; box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1); position: relative; overflow: hidden; }
.liquid-glass::before { content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.4px; background: linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none; }

Section structure: min-h-screen flex flex-col — navbar at top, content centered via flex-1 flex items-center justify-center, marquee at bottom.`},{Icon:Bn,title:"Liquid Glass",displayTitle:"Liquid Glass UI",image:"/prompts/liquid-glass-ui.png",desc:'This is a task spec for integrating a pre-built "Liquid Glass" React component (a macOS-style frosted-glass dock/button UI with an SVG distortion filter) into an existing shadcn/Tailwind/TypeScript codebase. It includes the full component code, setup instructions to verify or install shadcn/Tailwind/TypeScript if missing, the exact file paths to copy the code into, required CSS keyframes to add, and a checklist for installing dependencies, sourcing image assets, and using lucide-react icons.',pill:"Get Prompt",prompt:`You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
\`\`\`tsx
liquid-glass.tsx
"use client";

import React from "react";

// Types
interface GlassEffectProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  href?: string;
  target?: string;
}

interface DockIcon {
  src: string;
  alt: string;
  onClick?: () => void;
}

// Glass Effect Wrapper Component
const GlassEffect: React.FC<GlassEffectProps> = ({
  children,
  className = "",
  style = {},
  href,
  target = "_blank",
}) => {
  const glassStyle = {
    boxShadow: "0 6px 6px rgba(0, 0, 0, 0.2), 0 0 20px rgba(0, 0, 0, 0.1)",
    transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
    ...style,
  };

  const content = (
    <div
      className={\`relative flex font-semibold overflow-hidden text-black cursor-pointer transition-all duration-700 \${className}\`}
      style={glassStyle}
    >
      {/* Glass Layers */}
      <div
        className="absolute inset-0 z-0 overflow-hidden rounded-inherit rounded-3xl"
        style={{
          backdropFilter: "blur(3px)",
          filter: "url(#glass-distortion)",
          isolation: "isolate",
        }}
      />
      <div
        className="absolute inset-0 z-10 rounded-inherit"
        style={{ background: "rgba(255, 255, 255, 0.25)" }}
      />
      <div
        className="absolute inset-0 z-20 rounded-inherit rounded-3xl overflow-hidden"
        style={{
          boxShadow:
            "inset 2px 2px 1px 0 rgba(255, 255, 255, 0.5), inset -1px -1px 1px 1px rgba(255, 255, 255, 0.5)",
        }}
      />

      {/* Content */}
      <div className="relative z-30">{children}</div>
    </div>
  );

  return href ? (
    <a href={href} target={target} rel="noopener noreferrer" className="block">
      {content}
    </a>
  ) : (
    content
  );
};

// Dock Component
const GlassDock: React.FC<{ icons: DockIcon[]; href?: string }> = ({
  icons,
  href,
}) => (
  <GlassEffect
    href={href}
    className="rounded-3xl p-3 hover:p-4 hover:rounded-4xl"
  >
    <div className="flex items-center justify-center gap-2 rounded-3xl p-3 py-0 px-0.5 overflow-hidden">
      {icons.map((icon, index) => (
        <img
          key={index}
          src={icon.src}
          alt={icon.alt}
          loading="lazy"
          decoding="async"
          className="w-16 h-16 transition-all duration-700 hover:scale-110 cursor-pointer"
          style={{
            transformOrigin: "center center",
            transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
          }}
          onClick={icon.onClick}
        />
      ))}
    </div>
  </GlassEffect>
);

// Button Component
const GlassButton: React.FC<{ children: React.ReactNode; href?: string }> = ({
  children,
  href,
}) => (
  <GlassEffect
    href={href}
    className="rounded-3xl px-10 py-6 hover:px-11 hover:py-7 hover:rounded-4xl overflow-hidden"
  >
    <div
      className="transition-all duration-700 hover:scale-95"
      style={{
        transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
      }}
    >
      {children}
    </div>
  </GlassEffect>
);

// SVG Filter Component
const GlassFilter: React.FC = () => (
  <svg style={{ display: "none" }}>
    <filter
      id="glass-distortion"
      x="0%"
      y="0%"
      width="100%"
      height="100%"
      filterUnits="objectBoundingBox"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.001 0.005"
        numOctaves="1"
        seed="17"
        result="turbulence"
      />
      <feComponentTransfer in="turbulence" result="mapped">
        <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
        <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
        <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
      </feComponentTransfer>
      <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
      <feSpecularLighting
        in="softMap"
        surfaceScale="5"
        specularConstant="1"
        specularExponent="100"
        lightingColor="white"
        result="specLight"
      >
        <fePointLight x="-200" y="-200" z="300" />
      </feSpecularLighting>
      <feComposite
        in="specLight"
        operator="arithmetic"
        k1="0"
        k2="1"
        k3="1"
        k4="0"
        result="litImage"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="softMap"
        scale="200"
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  </svg>
);
// Main Component
export const Component = () => {
  const dockIcons: DockIcon[] = [
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/a13d1acfd046f503f987c1c95af582c8_low_res_Claude.png",
      alt: "Claude",
    },
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/9e80c50a5802d3b0a7ec66f3fe4ce348_low_res_Finder.png",
      alt: "Finder",
    },
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/c2c4a538c2d42a8dc0927d7d6530d125_low_res_ChatGPT___Liquid_Glass__Default_.png",
      alt: "Chatgpt",
    },
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/6d26d432bd65c522b0708185c0768ec3_low_res_Maps.png",
      alt: "Maps",
    },
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/7c59c945731aecf4f91eb8c2c5f867ce_low_res_Safari.png",
      alt: "Safari",
    },
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/b7f24edc7183f63dbe34c1943bef2967_low_res_Steam___Liquid_Glass__Default_.png",
      alt: "Steam",
    },
  ];

  return (
    <div
      className="min-h-screen h-full flex items-center justify-center font-light relative overflow-hidden w-full"
      style={{
        background: \`url("https://images.unsplash.com/photo-1432251407527-504a6b4174a2?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D") center center\`,
        animation: "moveBackground 60s linear infinite",
      }}
    >
      <GlassFilter />

      <div className="flex flex-col gap-6 items-center justify-center w-full">
        <GlassDock icons={dockIcons} href="https://x.com/notsurajgaud" />

        <GlassButton href="https://x.com/notsurajgaud">
          <div className="text-xl text-white">
            <p>How can i help you today?</p>
          </div>
        </GlassButton>
      </div>     
    </div>
  );
}



demo.tsx
import { Component } from "@/components/ui/liquid-glass";

const DemoOne = () => {
  return <Component />;
};

export { DemoOne };

\`\`\`

Extend existing Tailwind 4 index.css with this code (or if project uses Tailwind 3, extend tailwind.config.js or globals.css):
\`\`\`css
@import "tailwindcss";
@import "tw-animate-css";


@keyframes moveBackground {
  from {
    background-position: 0% 0%;
  }
  to {
    background-position: 0% -1000%;
  }
}
\`\`\`

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them`},{Icon:Bn,title:"Liquid Glass Nav Bar",displayTitle:"Liquid Glass Nav Bar",image:"/prompts/liquid-glass-navbar.png",desc:'Nimbus UI "Waterline" — a reactive WebGL liquid-glass navigation bar where water droplets stretch, split, merge, and ripple across interactive icon scenes on click or cursor movement, with zero dependencies besides React.',pill:"Get Prompt",prompt:cd}],xf="/api/zae-chat";async function bf(o,e=[]){try{const t=await fetch(xf,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:o,history:e})});if(!t.ok)throw new Error(`HTTP ${t.status}`);return(await t.json()).reply||"Maaf, aku belum bisa jawab itu."}catch(t){return console.error("getZaeAIReply error:",t),"Aku lagi nggak bisa nyambung ke otak AI-ku nih, cek koneksi atau coba lagi sebentar ya."}}function vf(){return f.jsx("section",{id:"contact",className:"zae-section-divider",style:{position:"relative",background:"transparent",color:"#fff",padding:"80px clamp(16px,5vw,56px)",boxSizing:"border-box"},children:f.jsx("div",{style:{maxWidth:1152,margin:"0 auto"},children:f.jsxs("div",{className:"zae-mobile-flat",style:{position:"relative",overflow:"hidden",borderRadius:36,border:"1px solid rgba(255,255,255,0.10)",background:"rgba(255,255,255,0.04)",padding:"clamp(24px,5vw,52px) clamp(10px,3.5vw,44px)",boxSizing:"border-box",textAlign:"center",backdropFilter:"blur(12px)"},children:[f.jsx("div",{style:{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:600,height:300,background:"radial-gradient(ellipse,rgba(232,112,42,0.16) 0%,transparent 70%)",pointerEvents:"none"}}),f.jsx("div",{style:{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",opacity:.28,pointerEvents:"none"},children:f.jsx(Si,{size:320,accent:"#ffffff",dim:.5,variant:"arc"})}),f.jsxs("p",{style:{position:"relative",display:"flex",alignItems:"center",justifyContent:"center",gap:8,fontSize:11,textTransform:"uppercase",letterSpacing:"0.3em",color:"#e8702a",fontWeight:600,marginBottom:16},children:[f.jsx(rc,{size:13})," Meet Zae AI"]}),f.jsxs("h2",{style:{position:"relative",fontSize:"clamp(28px,4.4vw,48px)",fontWeight:500,letterSpacing:"-0.06em",lineHeight:.98,marginBottom:14},children:["Ngobrol, bukan sekadar ",f.jsx("span",{className:"font-playfair",children:"chat."})]}),f.jsx("p",{style:{position:"relative",color:"rgba(255,255,255,0.65)",fontSize:15.5,lineHeight:1.65,maxWidth:540,margin:"0 auto 28px"},children:"Asisten AI dari Zae Labs dalam satu ruang obrolan lengkap. Tanyakan sesuatu, tulis kode, atau visualisasikan data dengan model AI pilihanmu."}),f.jsx("div",{style:{position:"relative",marginBottom:32},children:f.jsx(I.Suspense,{fallback:f.jsx("div",{style:{height:220,display:"grid",placeItems:"center",borderRadius:24,border:"1px solid rgba(255,255,255,0.10)",background:"rgba(13,14,17,0.45)",color:"rgba(255,255,255,0.5)",fontSize:13},children:"Loading Zae AI…"}),children:f.jsx(Hd,{embedded:!0,minimal:!0,onFallbackReply:bf})})}),f.jsxs("div",{style:{position:"relative",display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"center",gap:12},children:[f.jsx("a",{href:"#prompts",style:{display:"inline-block",background:"#e8702a",color:"#fff",fontSize:14,fontWeight:500,padding:"12px 28px",borderRadius:9999,transition:"all 0.2s"},onMouseEnter:o=>{o.currentTarget.style.background="#d2611f",o.currentTarget.style.transform="scale(1.03)"},onMouseLeave:o=>{o.currentTarget.style.background="#e8702a",o.currentTarget.style.transform="scale(1)"},children:"Get Prompts"}),f.jsx("a",{href:"https://www.instagram.com/irsyazaelani/",target:"_blank",rel:"noopener noreferrer",style:{display:"inline-block",background:"#fff",color:"#111",fontSize:14,fontWeight:600,padding:"12px 28px",borderRadius:9999,transition:"all 0.2s"},onMouseEnter:o=>{o.currentTarget.style.background="#f0f0f0",o.currentTarget.style.transform="scale(1.03)"},onMouseLeave:o=>{o.currentTarget.style.background="#fff",o.currentTarget.style.transform="scale(1)"},children:"Follow @irsyazaelani"})]})]})})})}function _f(){const o=[{heading:"NAVIGATION",links:[{label:"About",href:"https://portofolio-iota-one-64.vercel.app/"},{label:"Experiments",href:"https://portofolio-iota-one-64.vercel.app/"},{label:"Sessions",href:"https://portofolio-iota-one-64.vercel.app/"},{label:"Community",href:"https://portofolio-iota-one-64.vercel.app/"}]},{heading:"OTHER PRODUCTS",links:[{label:"Zae AI",href:"https://zae-ai.vercel.app/"},{label:"Zae Cloud",href:"https://portofolio-iota-one-64.vercel.app/"},{label:"Zae Research",href:"https://portofolio-iota-one-64.vercel.app/"},{label:"Zae DeepMind",href:"https://portofolio-iota-one-64.vercel.app/"},{label:"Search Labs",href:"https://portofolio-iota-one-64.vercel.app/"}]}],e=Vl;return f.jsxs("footer",{className:"zae-footer",style:{position:"relative",background:"transparent",color:"#fff",padding:"56px clamp(20px, 5vw, 56px) 48px",borderTop:"1px solid rgba(255,255,255,0.08)"},children:[f.jsx("style",{children:"@media(max-width:959px){ .zae-footer{ padding-bottom: 108px !important; } }"}),f.jsxs("div",{style:{maxWidth:1152,margin:"0 auto"},children:[f.jsxs("div",{style:{display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:40,marginBottom:40},children:[f.jsxs("div",{style:{maxWidth:340},children:[f.jsxs("a",{href:"#hero",style:{display:"flex",alignItems:"center",gap:10,marginBottom:16},children:[f.jsx(Yl,{size:24}),f.jsxs("span",{style:{color:"#fff",fontSize:19,lineHeight:1,letterSpacing:"-0.02em",display:"flex",alignItems:"baseline",gap:4},children:[f.jsx("span",{style:{fontWeight:700,fontFamily:"'Inter',sans-serif"},children:"Zae"}),f.jsx("span",{className:"font-playfair",style:{fontSize:18,opacity:.85},children:"Labs"})]})]}),f.jsx("p",{style:{fontSize:13,color:"rgba(255,255,255,0.45)",lineHeight:1.65,marginBottom:24},children:"Stay connected for early access to our newest tools and local events. AI workflows, prompt systems, and web development experiments for modern builders."}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[e.map(({icon:t,href:n,label:r})=>f.jsx("a",{href:n,target:"_blank",rel:"noopener noreferrer",title:r,style:{width:40,height:40,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.18)",background:"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,transition:"all 0.3s"},onMouseEnter:i=>{i.currentTarget.style.background="rgba(255,255,255,0.10)",i.currentTarget.style.borderColor="rgba(255,255,255,0.50)"},onMouseLeave:i=>{i.currentTarget.style.background="transparent",i.currentTarget.style.borderColor="rgba(255,255,255,0.18)"},children:t},r)),f.jsx("a",{href:"https://maszae-bit.github.io/Login-Zae-Group/",target:"_blank",rel:"noopener noreferrer",style:{height:40,padding:"0 20px",borderRadius:9999,background:"#fff",color:"#000",fontSize:13,fontWeight:600,display:"inline-flex",alignItems:"center",transition:"background 0.3s"},onMouseEnter:t=>t.currentTarget.style.background="#e0e0e0",onMouseLeave:t=>t.currentTarget.style.background="#fff",children:"Sign up for newsletter"})]})]}),f.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:32},children:o.map(({heading:t,links:n})=>f.jsxs("div",{children:[f.jsx("h4",{style:{fontSize:10,letterSpacing:"1.5px",color:"rgba(255,255,255,0.35)",marginBottom:18,fontWeight:600,textTransform:"uppercase"},children:t}),f.jsx("ul",{style:{listStyle:"none",display:"flex",flexDirection:"column",gap:13},children:n.map(({label:r,href:i})=>f.jsx("li",{children:f.jsx("a",{href:i,target:"_blank",rel:"noopener noreferrer",style:{fontSize:13,color:"rgba(255,255,255,0.60)",transition:"color 0.3s"},onMouseEnter:a=>a.currentTarget.style.color="#fff",onMouseLeave:a=>a.currentTarget.style.color="rgba(255,255,255,0.60)",children:r})},r))})]},t))})]}),f.jsx("div",{style:{borderTop:"1px solid rgba(255,255,255,0.07)",paddingTop:24},children:f.jsx("p",{style:{fontSize:12,color:"rgba(255,255,255,0.30)"},children:"© 2026 Zae Labs · Irsya Zaelani. Built for creators, students, and builders."})})]})]})}const yf={background:"#06060a",blue:"#b3261e",violet:"#ff6a1a",magenta:"#ffb02e",cyan:"#fff1c2",gold:"#ffd36b"};function wf({onDone:o}){const e=I.useRef(o);e.current=o,I.useEffect(()=>{const n=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=n}},[]);const t=()=>{document.body.style.overflow="",e.current?.()};return f.jsx("div",{style:{position:"fixed",inset:0,zIndex:9999,pointerEvents:"none"},children:f.jsx(jd,{overlay:!0,word:"",caption:"",showHint:!1,hud:!0,grid:!1,className:"zae-transition",palette:yf,speed:1.4,durationMs:3400,igniteMs:1750,holdMs:0,liftMs:700,fontFamily:"'Inter', sans-serif",onComplete:t})})}function Tf(){const[o,e]=I.useState(!0),[t,n]=I.useState(!1),r=I.useRef(null),i=I.useRef({raf:0,timer:0,token:0,cancelListeners:null});return I.useEffect(()=>{t&&requestAnimationFrame(()=>ae.refresh())},[t]),I.useEffect(()=>{const a=()=>{const d=i.current;d.token+=1,d.raf&&(cancelAnimationFrame(d.raf),d.raf=0),d.timer&&(clearTimeout(d.timer),d.timer=0),d.cancelListeners&&(d.cancelListeners(),d.cancelListeners=null),r.current&&(r.current.style.transition="",r.current.style.opacity="1"),window.__zaeNavScrolling&&(window.__zaeNavScrolling=!1,window.dispatchEvent(new Event("zae-nav-scroll-end")))},s=d=>{if(d==="hero")return null;const g=document.getElementById(d);return g?g.parentElement?.classList?.contains("pin-spacer")?g.parentElement:g:null},l=d=>{if(d==="hero")return 0;const g=s(d);return g?Math.max(0,g.getBoundingClientRect().top+window.scrollY):null},c=(d,g)=>{const p=Math.min(d,g),x=Math.max(d,g),E=window.innerHeight||800,T=s("experience");if(T){const w=T.getBoundingClientRect().top+window.scrollY;if(p+40<w&&x>w+E*.6)return!0}const b=document.getElementById("gallery");if(b){const w=b.getBoundingClientRect().top+window.scrollY;if(p+40<w&&x>w+E*.6)return!0}return!1},u=d=>{const g=l(d);if(g===null)return;a(),window.dispatchEvent(new CustomEvent("zae-nav-active",{detail:{id:d}}));const p=i.current,x=p.token,E=window.scrollY;if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||Math.abs(g-E)<4){window.scrollTo({top:g,behavior:"instant"});return}if(window.__zaeNavScrolling=!0,c(E,g)&&r.current){const M=r.current;M.style.transition="opacity 160ms cubic-bezier(0.4, 0, 1, 1)",M.style.opacity="0",p.timer=window.setTimeout(()=>{if(p.token!==x)return;const k=l(d);k!==null&&window.scrollTo({top:k,behavior:"instant"}),ae.refresh();const j=l(d);j!==null&&window.scrollTo({top:j,behavior:"instant"}),requestAnimationFrame(()=>{p.token!==x||!r.current||(r.current.style.transition="opacity 280ms cubic-bezier(0.22, 1, 0.36, 1)",r.current.style.opacity="1",p.timer=window.setTimeout(()=>{p.token===x&&(r.current&&(r.current.style.transition=""),window.__zaeNavScrolling=!1,window.dispatchEvent(new Event("zae-nav-scroll-end")))},290))})},165);return}const b=Math.abs(g-E),w=Math.min(760,Math.max(380,320+b*.24)),R=performance.now(),O=M=>M<.5?4*M*M*M:1-Math.pow(-2*M+2,3)/2,C=()=>a();window.addEventListener("wheel",C,{passive:!0,once:!0}),window.addEventListener("touchstart",C,{passive:!0,once:!0}),p.cancelListeners=()=>{window.removeEventListener("wheel",C),window.removeEventListener("touchstart",C)};const A=M=>{if(p.token!==x)return;const k=Math.min(1,(M-R)/w),j=l(d)??g,D=E+(j-E)*O(k);window.scrollTo({top:D,behavior:"instant"}),k<1?p.raf=requestAnimationFrame(A):(p.raf=0,p.cancelListeners&&(p.cancelListeners(),p.cancelListeners=null),window.__zaeNavScrolling=!1,window.dispatchEvent(new Event("zae-nav-scroll-end")))};p.raf=requestAnimationFrame(A)},h=d=>{if(d.defaultPrevented||d.button!==0||d.metaKey||d.ctrlKey||d.shiftKey||d.altKey)return;const g=d.target instanceof Element?d.target.closest('a[href^="#"]'):null;if(!g)return;const p=g.getAttribute("href");if(!p||p==="#")return;const x=p.slice(1);x!=="hero"&&!document.getElementById(x)||(d.preventDefault(),u(x))},m=d=>{const g=d?.detail?.id;g&&(g!=="hero"&&!document.getElementById(g)||(d.preventDefault(),u(g)))};return document.addEventListener("click",h),window.addEventListener("zae-navigate",m),()=>{a(),document.removeEventListener("click",h),window.removeEventListener("zae-navigate",m)}},[]),f.jsxs(f.Fragment,{children:[f.jsx("style",{children:Xd}),!t&&f.jsx(wf,{onDone:()=>n(!0)}),f.jsx($d,{}),f.jsx(_d,{}),f.jsx(Kd,{unlocked:o}),f.jsxs("div",{ref:r,style:{position:"relative",zIndex:1,minHeight:"100vh",background:"transparent",letterSpacing:"-0.02em",fontFamily:"'Inter',sans-serif"},children:[f.jsx(Jd,{unlocked:o,setUnlocked:e}),f.jsx(tf,{}),f.jsx(af,{}),f.jsx(sf,{}),f.jsx(cf,{}),f.jsx(pf,{}),f.jsx(mf,{}),f.jsx(vf,{}),f.jsx(_f,{})]})]})}sc.createRoot(document.getElementById("root")).render(f.jsx(Ql.StrictMode,{children:f.jsx(Tf,{})}));export{xd as L,Tn as N,ae as S,ml as g};
