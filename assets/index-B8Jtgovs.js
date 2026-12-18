(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(n){if(n.ep)return;n.ep=!0;const r=a(n);fetch(n.href,r)}})();const ke="modulepreload",Ae=function(e,t){return new URL(e,t).href},re={},qe=function(t,a,o){let n=Promise.resolve();if(a&&a.length>0){let i=function(p){return Promise.all(p.map(y=>Promise.resolve(y).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const d=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),v=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));n=i(a.map(p=>{if(p=Ae(p,o),p in re)return;re[p]=!0;const y=p.endsWith(".css"),u=y?'[rel="stylesheet"]':"";if(!!o)for(let m=d.length-1;m>=0;m--){const b=d[m];if(b.href===p&&(!y||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${u}`))return;const h=document.createElement("link");if(h.rel=y?"stylesheet":ke,y||(h.as="script"),h.crossOrigin="",h.href=p,v&&h.setAttribute("nonce",v),document.head.appendChild(h),y)return new Promise((m,b)=>{h.addEventListener("load",m),h.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${p}`)))})}))}function r(i){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=i,window.dispatchEvent(d),!d.defaultPrevented)throw i}return n.then(i=>{for(const d of i||[])d.status==="rejected"&&r(d.reason);return t().catch(r)})};/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ce={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=([e,t,a])=>{const o=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(n=>{o.setAttribute(n,String(t[n]))}),a!=null&&a.length&&a.forEach(n=>{const r=pe(n);o.appendChild(r)}),o},Le=(e,t={})=>{const o={...Ce,...t};return pe(["svg",o,e])};/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pe=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Te=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ve=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ne=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Re=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oe=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const De=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ze=[["line",{x1:"2",x2:"22",y1:"2",y2:"22"}],["path",{d:"M10.41 10.41a2 2 0 1 1-2.83-2.83"}],["line",{x1:"13.5",x2:"6",y1:"13.5",y2:"21"}],["line",{x1:"18",x2:"21",y1:"12",y2:"15"}],["path",{d:"M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"}],["path",{d:"M21 15V5a2 2 0 0 0-2-2H9"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe=[["path",{d:"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"}],["path",{d:"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"}],["circle",{cx:"13",cy:"7",r:"1",fill:"currentColor"}],["rect",{x:"8",y:"2",width:"14",height:"14",rx:"2"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _e=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ue=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $e=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ge=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qe=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xe=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ze=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const et=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt=[["path",{d:"m2 9 3-3 3 3"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6"}],["path",{d:"m22 15-3 3-3-3"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ot=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt=[["path",{d:"M12 2v2"}],["path",{d:"M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"}],["path",{d:"M16 12a4 4 0 0 0-4-4"}],["path",{d:"m19 5-1.256 1.256"}],["path",{d:"M20 12h2"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.94.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],it={left:Pe,right:Te,arrow:Ie,box:He,help:Oe,expand:Qe,reduce:Xe,grid:Ue,list:$e,home:We,floors:_e,bed:Ve,gallery:Fe,pause:Je,mode:tt,prev:Re,next:Be,map:Ge,close:ct,day:at,evening:rt,night:Ze,light:nt,walk:je,quick:ot,missing:ze,error:st,success:Ne,loading:Ke,retry:et,exit:De,play:Ye};function w(e){return Le(it[e],{"aria-hidden":"true",focusable:"false","stroke-width":1.8})}function f(e,t,a){const o=document.createElement("button");return o.type="button",a&&o.append(w(a)),o.append(e),o.onclick=t,o}let se=0;function Z(e,t="success"){const a=document.getElementById("notice");clearTimeout(se),a.replaceChildren(w(t),e),se=window.setTimeout(()=>a.replaceChildren(),2600)}function lt(){document.querySelectorAll("[data-icon]").forEach(t=>t.replaceWith(w(t.dataset.icon)));const e=document.getElementById("expandPage");if(document.fullscreenEnabled){const t=()=>{const a=!!document.fullscreenElement;e.replaceChildren(w(a?"reduce":"expand")),e.title=a?"ออกจากเต็มหน้าจอ":"เต็มหน้าจอ",e.setAttribute("aria-label",e.title)};e.hidden=!1,t(),document.addEventListener("fullscreenchange",t),e.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Z("เปิดเต็มหน้าจอไม่ได้ในเบราว์เซอร์นี้","error")}}}document.addEventListener("error",t=>{const a=t.target;if(!(a instanceof HTMLImageElement)||a.id==="plan"||a.closest(".pinPlan"))return;if(a.classList.contains("cover")){a.hidden=!0,Z("ไม่สามารถโหลดภาพปกได้","error");return}const o=document.createElement("span");o.className="missingImage",o.append(w("missing"),"ไม่สามารถโหลดภาพได้"),a.replaceWith(o)},!0)}function dt(e){const t=Array.from(e.querySelectorAll(".roomPin"),o=>({el:o,u:parseFloat(o.style.left)/100,v:parseFloat(o.style.top)/100})),a=new ResizeObserver(()=>{const o=e.clientWidth,n=e.clientHeight;if(!o||!n||!t.length)return;const r=t[0].el.offsetWidth+4,i=t.map(({u:d,v:l})=>({x:d*o,y:l*n}));for(let d=0;d<16;d++){for(const[l,v]of i.entries())for(let p=0;p<l;p++){const y=i[p],u=v.x-y.x,M=v.y-y.y,h=Math.hypot(u,M);if(h>=r)continue;const m=(r-h)/2,b=h?u/h*m:m,R=h?M/h*m:0;v.x+=b,v.y+=R,y.x-=b,y.y-=R}for(const l of i)l.x=Math.max(r/2,Math.min(o-r/2,l.x)),l.y=Math.max(r/2,Math.min(n-r/2,l.y))}t.forEach(({el:d},l)=>{d.style.left=i[l].x+"px",d.style.top=i[l].y+"px"})});return a.observe(e),()=>a.disconnect()}const ht=[{id:"1",folder:"model",views:"views",townhouse:!1,title:"Modern",summary:"บ้านเดี่ยว · 2 ชั้น · 3 ห้องนอน",spec:"บ้านสองชั้นสไตล์ Warm Modern · 3 ห้องนอน",alt:"บ้านเดี่ยวพร้อมสระน้ำและระเบียงไม้"},{id:"2",folder:"modern2",views:"modern2",townhouse:!0,title:"Modern",summary:"ทาวน์เฮาส์ · 2 ชั้น · 3 ห้องนอน",spec:"ทาวน์เฮาส์ 2 ชั้น · 3 ห้องนอน · 2 ห้องน้ำ · 1 ที่จอดรถ",alt:"ห้องนั่งเล่นโทนครีมและไม้ในทาวน์เฮาส์"}],T=ht,ue=typeof location>"u"?"1":new URLSearchParams(location.search).get("home"),me=T.findIndex(e=>e.id===ue),E=T[me]??T[0],H=(E==null?void 0:E.townhouse)??!1,ft=E?"./"+E.folder:"",K=E?"./"+E.views:"",N=H?[{name:"โรงจอดรถ",floor:1,eye:[-2.33,1.69,4.76],target:[.11,1.55,.72]},{name:"เฉลียงหน้าบ้าน",floor:1,eye:[.26,1.91,2.05],target:[2.04,1.28,3.04]},{name:"ห้องนั่งเล่น",floor:1,eye:[2.29,2.02,1.22],target:[.85,1.48,-2.74]},{name:"มุมนั่งเล่น",floor:1,eye:[1.24,1.93,-2.68],target:[1.48,1.32,-.31]},{name:"ห้องอาหาร",floor:1,eye:[.14,1.96,-3.22],target:[1.42,1.58,-5.26]},{name:"ห้องครัว",floor:1,eye:[-2.55,1.89,-7.65],target:[2.44,1.63,-7.64]},{name:"ห้องน้ำชั้นล่าง",floor:1,eye:[-1.68,1.9,-5.36],target:[-2.11,1.39,-6.29]},{name:"โถงบันได",floor:1,eye:[2.23,1.94,-3.08],target:[-1.45,1.79,-3.28]},{name:"โถงชั้นบน",floor:2,eye:[-2.59,5.19,-4.33],target:[.53,5.21,-4.35]},{name:"ห้องนอนหน้า ซ้าย",floor:2,eye:[-.46,5.32,-1.55],target:[-2.17,4.98,1.59]},{name:"ห้องนอนหน้า ขวา",floor:2,eye:[.36,5.32,-3.71],target:[3.18,4.72,1.66]},{name:"ห้องนอนด้านหลัง",floor:2,eye:[.37,5.31,-4.78],target:[2.47,5.04,-7.37]},{name:"มองกลับจากหน้าต่าง",floor:2,eye:[2.96,5.34,-7.12],target:[.18,5.08,-5.39]},{name:"ห้องน้ำชั้นบน",floor:2,eye:[-.78,5.35,-6.12],target:[-2.39,4.98,-6.86]}]:[{name:"เฉลียงหน้าบ้าน",floor:1,eye:[-.7,1.96,2.15],target:[-6.5,1.3,1.8]},{name:"โถงทางเข้า",floor:1,eye:[1.45,1.96,-1.4],target:[1.25,1.9,-5.1]},{name:"ห้องนั่งเล่น",floor:1,eye:[-5.72,1.96,-3.42],target:[-7.1,1.25,-.85]},{name:"ห้องอาหาร",floor:1,eye:[-2,1.96,-3.55],target:[-3.25,1.3,-1.69]},{name:"ห้องครัว",floor:1,eye:[-3.6,1.96,-4.65],target:[-7.2,1.46,-6.1]},{name:"ห้องทำงาน",floor:1,eye:[5.1,1.96,-4.65],target:[6.37,1.26,-7.37]},{name:"ห้องซักล้าง",floor:1,eye:[3.77,1.94,-5.7],target:[3.76,1.37,-7.61]},{name:"ห้องน้ำแขก",floor:1,eye:[-1.45,1.96,-6.29],target:[-.48,1.4,-7.69]},{name:"โรงจอดรถ",floor:1,eye:[6.35,1.73,3.62],target:[5.25,1.05,-1.5]},{name:"สวนหลังบ้าน",floor:1,eye:[-9.8,1.73,-12.7],target:[-1.1,3,-7.1]},{name:"โถงชั้นบน",floor:2,eye:[-.18,5.39,-5.44],target:[1.54,4.88,-4.65]},{name:"ห้องนอนหลัก",floor:2,eye:[1.7,5.39,-2.26],target:[5.95,4.76,-1.95]},{name:"ห้องแต่งตัว",floor:2,eye:[4.1,5.39,-4.15],target:[3.72,5.17,-7.35]},{name:"ห้องน้ำในตัว",floor:2,eye:[5.78,5.39,-4.89],target:[7.53,4.97,-4.75]},{name:"ห้องนอนฝั่งตะวันตก",floor:2,eye:[-6.175,5.39,-2.05],target:[-8.23,4.71,-3.54]},{name:"ห้องนอนฝั่งระเบียง",floor:2,eye:[-1.65,5.39,-1.55],target:[-3.51,4.7,-3.54]},{name:"มองกลับจากหน้าต่าง",floor:2,eye:[-4.45,5.34,-1.16],target:[-1.68,4.84,-3.68]},{name:"ห้องน้ำชั้นบน",floor:2,eye:[-6.85,5.39,-6.55],target:[-6.19,4.98,-7.59]},{name:"ระเบียง",floor:2,eye:[-4.95,5.31,1.75],target:[-7.6,4.88,2.55]}],c=e=>document.getElementById(e),x=c("modal"),g=c("content"),O=c("welcome"),W=c("hud"),fe=c("start"),B=c("stage"),P=H?["ภายในบ้าน","ห้องนั่งเล่น","ห้องอาหาร","ห้องครัว"]:["หน้าบ้าน","ห้องนั่งเล่น","ห้องครัว","ห้องนอนหลัก"];lt();const Y=c("mast"),z=me<0,_=z?"F DEV":E.title+" "+ue;c("homes").hidden=!z;O.hidden=z;if(z){let e=function(o){t.dataset.layout=o,a.forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.layout===o)))};const t=document.querySelector(".houses");c("empty").hidden=T.length>0,document.querySelector(".viewSwitch").hidden=!T.length;for(const o of T){const n=document.createElement("a");n.href="?home="+encodeURIComponent(o.id),n.className="houseCard",n.innerHTML='<div class="visual"><img alt=""><span class="badge">360°</span></div><div class="houseText"><h2></h2><div class="features"></div></div><span class="openHouse"></span>';const r=n.querySelector("img");r.loading=t.childElementCount<2?"eager":"lazy",r.src="./"+o.views+"/0.jpg",r.alt=o.alt,n.querySelector(".badge").prepend(w("box")),n.querySelector(".openHouse").append(w("arrow")),n.querySelector("h2").textContent=o.title+" "+o.id;const i=["home","floors","bed"];o.summary.split(" · ").forEach((d,l)=>{const v=document.createElement("span");v.append(w(i[l]??"box"),d),n.querySelector(".features").append(v)}),t.append(n)}const a=document.querySelectorAll(".viewSwitch button");a.forEach(o=>o.onclick=()=>{e(o.dataset.layout);try{localStorage.setItem("fdev.layout",t.dataset.layout)}catch{}});try{localStorage.getItem("fdev.layout")==="list"&&e("list")}catch{}}else{document.title=_+" | F DEV";const e=O.querySelector("img");e.alt=E.alt,e.src=K+"/0.jpg",Y.classList.add("overPhoto"),document.querySelector(".homeLink").hidden=!1,document.body.classList.toggle("townhouse",H),c("title").textContent=_;const t=O.querySelector(".spec");E.spec.split(" · ").forEach((a,o)=>{const n=document.createElement("span");n.textContent=a,o&&t.append(" · "),t.append(n)}),document.querySelector(".modalhead .brand").textContent="F DEV  /  "+_}const J=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;J&&document.body.classList.add("touch");let I=!1,D=!1,A=0,S=-1,U=0,C="quick",Q,ce=0,s;const $=[["day","กลางวัน"],["evening","เย็น"],["night","กลางคืน"]];let G=H?"day":"evening";function ge(e){G=e,s==null||s.setTime(e),document.querySelectorAll("[data-period]").forEach(t=>{t.setAttribute("aria-pressed",String(t.dataset.period===e))})}function ye(){const e=document.createElement("div");e.className="times",e.setAttribute("role","group"),e.setAttribute("aria-label","ช่วงเวลาในการชมบ้าน");for(const[t,a]of $){const o=f(a,()=>ge(t),t);o.dataset.period=t,o.setAttribute("aria-pressed",String(G===t)),e.append(o)}return e}let q=!0;const ve="home.lighting";try{q=localStorage.getItem(ve)!=="off"}catch{}function ee(){document.querySelectorAll("[data-lighting]").forEach(e=>{e.setAttribute("aria-pressed",String(q)),e.replaceChildren(w("light"),"แสงเงา",q?" เปิด":" ปิด")})}function Me(){const e=f("",()=>{q=!q;try{localStorage.setItem(ve,q?"on":"off")}catch{}s==null||s.setEffects(q),ee()});return e.dataset.lighting="",e.title="เปิดหรือปิดแสงเงาเพิ่มเติม (L)",e}W.append(ye(),Me());ee();addEventListener("keydown",e=>{I&&e.code==="KeyL"&&!e.repeat&&W.querySelector("[data-lighting]").click(),I&&e.code==="KeyT"&&!e.repeat&&ge($[($.findIndex(t=>t[0]===G)+1)%$.length][0])});let k;function L(e){k==null||k(),k=void 0,g.innerHTML=e;const t=g.querySelector("h2");t.id="dialogTitle",t.tabIndex=-1,x.open||x.showModal(),x.scrollTop=0,t.focus({preventScroll:!0})}function j(e){A=(e+P.length)%P.length,L('<h2></h2><div class="photo"></div><div class="photoNav"></div>'),c("dialogTitle").textContent=P[A];const t=new Image;t.alt=P[A],t.src=K+"/"+A+".jpg",g.querySelector(".photo").append(t),g.querySelector(".photoNav").append(f("ก่อนหน้า",()=>j(A-1),"prev"),A+1+" / "+P.length,f("ถัดไป",()=>j(A+1),"next"))}x.addEventListener("keydown",e=>{g.querySelector(".photo")&&(e.key==="ArrowRight"||e.key==="ArrowLeft")&&(e.preventDefault(),j(A+(e.key==="ArrowRight"?1:-1)))});z||P.slice(1).forEach((e,t)=>{const a=f("",()=>j(t+1));a.className="tile";const o=new Image;o.alt="",o.src=K+"/"+(t+1)+".jpg";const n=document.createElement("span");n.textContent=e,a.append(o,n),c("tiles").append(a)});document.querySelector(".help").onclick=()=>{L('<h2>วิธีชมบ้าน</h2><div class="guide"></div>');const e=[["quick","ชมเร็ว 360°","ลากหรือปัดเพื่อหมุนบ้าน เลื่อนล้อเมาส์หรือจีบสองนิ้วเพื่อซูม ใช้ปุ่มเลือกห้องเพื่อไปยังจุดที่สนใจ"],["walk","เดินชมอิสระ","ใช้ WASD หรือลูกศรเพื่อเดิน คลิกภาพแล้วขยับเมาส์เพื่อมองรอบตัว บนมือถือใช้จอยซ้ายเพื่อเดินและปัดภาพเพื่อหันมอง"],["light","ปรับแสงและแผนที่","กด T เพื่อเปลี่ยนเวลา L เพื่อเปิดหรือปิดแสงเงา M เพื่อเปิดแปลน และ Esc เพื่อพักการชม"]];for(const[t,a,o]of e){const n=document.createElement("div"),r=document.createElement("p"),i=document.createElement("strong");i.textContent=a,r.append(i,o),n.append(w(t),r),g.querySelector(".guide").append(n)}};c("close").onclick=()=>x.close();const V=c("mapBtn"),te=V.parentElement,ie=c("plan"),X=c("marker");let le=NaN,de=NaN,he=NaN;function pt(e,t,a,o,n,r){H&&(o=Math.min(.94,Math.max(.06,o)),n=Math.min(.94,Math.max(.06,n))),ie.getAttribute("src")!==a&&(ie.src=a,c("level").textContent="แปลนบ้าน · ชั้น "+e),c("room").textContent!==t&&(c("room").textContent=t),o!==le&&(X.style.left=o*100+"%",le=o),n!==de&&(X.style.top=n*100+"%",de=n),r!==he&&(X.style.transform="translate(-50%, -50%) rotate("+r+"rad)",he=r)}function we(){const e=C==="quick",t=N[S];W.dataset.mode=C,c("quickBar").hidden=!e,te.hidden=e&&!t,c("outside").hidden=!t,c("viewName").textContent=(t==null?void 0:t.name)??"ภายนอกบ้าน",e&&V.removeAttribute("aria-expanded"),V.setAttribute("aria-label",e?"เลือกห้องจากแปลน":"ขยายหรือย่อแปลนบ้าน")}function xe(){clearTimeout(ce),c("hint").textContent=C==="walk"?J?"จอยซ้ายเพื่อเดิน · ปัดบนภาพเพื่อมอง":"WASD เดิน · คลิกภาพเพื่อมองรอบตัว · Esc พัก":S<0?J?"ปัดเพื่อหมุน · จีบสองนิ้วเพื่อซูม":"ลากเพื่อหมุน · เลื่อนล้อเมาส์เพื่อซูม":"ลากหรือปัดเพื่อมองรอบตัว",ce=window.setTimeout(()=>{c("hint").textContent=""},3800)}function F(e){S=e,s==null||s.selectView(e),we(),xe()}function ut(){s&&(I=!0,B.hidden=!1,Y.hidden=!0,O.hidden=!0,W.hidden=!1,we(),B.tabIndex=-1,B.focus({preventScroll:!0}),s.start(C),xe())}function oe(){I&&(I=!1,s==null||s.stop(),D=!0)}x.onclose=()=>{k==null||k(),k=void 0,U++,D&&(D=!1,ut())};function mt(){D=!1,S=-1,s==null||s.resetWalk(),s==null||s.resetQuick(),B.hidden=!0,Y.hidden=!1,W.hidden=!0,O.hidden=!1,x.close(),fe.focus()}function be(){I&&(oe(),L('<h2>พักการชมบ้าน</h2><div class="actions"></div>'),g.querySelector(".actions").append(f("ชมต่อ",()=>x.close(),"play"),f("เปลี่ยนโหมด",ne,"mode"),f("กลับหน้าบ้าน",()=>{C==="walk"?s==null||s.resetWalk():F(-1),x.close()},"home"),f("ออกจากทัวร์",mt,"exit"),f("เลือกบ้านหลังอื่น",()=>location.assign("./"),"grid")),g.append(ye(),Me()),ee())}c("pause").onclick=be;async function Se(e){const t=++U,a=!s;if(!s){L('<h2>กำลังเปิดบ้าน</h2><p data-progress role="status">กำลังเตรียมโมเดล 3D…</p>'),g.querySelector("[data-progress]").prepend(w("loading"));try{Q??(Q=qe(async()=>{const{createTour:o}=await import("./tour-B9mgAPUf.js");return{createTour:o}},[],import.meta.url).then(({createTour:o})=>o(B,n=>{const r=g.querySelector("[data-progress]");r&&r.replaceChildren(w("loading"),n)},pt,be))),s=await Q}catch(o){if(Q=void 0,t!==U||!x.open)return;console.error(o),L('<h2>ยังเปิดโมเดล 3D ไม่สำเร็จ</h2><div class="actions"></div>'),g.querySelector(".actions").append(f("ลองอีกครั้ง",()=>Se(e),"retry"),f("ดูภาพบ้าน",()=>j(0),"gallery"));return}}t!==U||!x.open||(a&&Z(_+" พร้อมเข้าชมแล้ว"),C=e,te.classList.remove("large"),V.setAttribute("aria-expanded","false"),s.setEffects(q),s.setTime(G),D=!0,x.close())}function ne(){oe(),L('<h2>เลือกวิธีชมบ้าน</h2><div class="modeChoices"></div>');for(const[e,t,a,o]of[["quick","ชมเร็ว 360°","หมุนดูรอบบ้าน หรือเลือกห้องที่อยากชม","0"],["walk","เดินชมอิสระ","เดินสำรวจภายในและรอบบ้านด้วยตัวเอง","1"]]){const n=f(t,()=>Se(e));n.className="modeChoice",n.innerHTML='<img alt="" src="'+K+"/"+o+'.jpg"><span><strong>'+t+"</strong><small>"+a+"</small></span>",n.append(w("right")),g.querySelector(".modeChoices").append(n)}}fe.onclick=ne;c("changeMode").onclick=ne;c("previous").onclick=()=>F(S<0?N.length-1:S-1);c("next").onclick=()=>F(S===N.length-1?-1:S+1);c("outside").onclick=()=>F(-1);c("chooseRoom").onclick=()=>{var e;return ae(((e=N[S])==null?void 0:e.floor)??1)};V.onclick=()=>{var e;if(C==="quick"){ae(((e=N[S])==null?void 0:e.floor)??1);return}V.setAttribute("aria-expanded",String(te.classList.toggle("large")))};function ae(e){if(!s)return;oe(),L('<h2>เลือกห้อง</h2><div class="floorTabs" role="group" aria-label="เลือกชั้น"></div><div class="roomPicker"><div class="pinPlan"><img alt="แปลนบ้าน"></div><div class="roomList"></div></div>');for(const u of[1,2]){const M=f("ชั้น "+u,()=>{var h;ae(u),(h=g.querySelector(".floorTabs [aria-pressed=true]"))==null||h.focus()});M.setAttribute("aria-pressed",String(e===u)),g.querySelector(".floorTabs").append(M)}const t=s.maps[e-1],a=g.querySelector(".pinPlan"),o=a.querySelector("img"),[n,r,i,d]=H?e===1?[-t.width/2,t.width/2,-9.3,4.4]:[-t.width/2,t.width/2,-8.4,2.8]:e===1?[-11.9,11.7,-14.3,5.7]:[-11.2,9.4,-8.9,3.6],l=r-n,v=d-i;a.style.aspectRatio=l+"/"+v,o.src=t.image,o.style.width=100*t.width/l+"%",o.style.left=100*(t.centerX-t.width/2-n)/l+"%",o.style.top=100*(t.centerZ-t.height/2-i)/v+"%";const p=g.querySelector(".roomList"),y=u=>{F(u),x.close()};for(const[u,M]of N.entries()){if(M.floor!==e)continue;const h=String(p.childElementCount+1),m=f(h,()=>y(u));m.className="roomPin",m.title=M.name,m.setAttribute("aria-label","ไปที่"+M.name),m.style.left=100*(M.eye[0]-n)/l+"%",m.style.top=Math.min(93,100*(M.eye[2]-i)/v)+"%";const b=f(M.name,()=>y(u)),R=document.createElement("small");R.textContent=h,b.replaceChildren(R,M.name);for(const Ee of[m,b])u===S&&Ee.setAttribute("aria-current","location");a.append(m),p.append(b)}k=dt(a)}export{T as h,w as i,me as l,ft as m,H as t,N as v};
