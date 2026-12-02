(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function vu(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const Ct={},ys=[],pi=()=>{},Ch=()=>!1,za=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),ka=n=>n.startsWith("onUpdate:"),Jt=Object.assign,xu=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},lg=Object.prototype.hasOwnProperty,xt=(n,e)=>lg.call(n,e),nt=Array.isArray,Qi=n=>xr(n)==="[object Map]",Sa=n=>xr(n)==="[object Set]",df=n=>xr(n)==="[object Date]",ct=n=>typeof n=="function",zt=n=>typeof n=="string",Gn=n=>typeof n=="symbol",Rt=n=>n!==null&&typeof n=="object",Ph=n=>(Rt(n)||ct(n))&&ct(n.then)&&ct(n.catch),Dh=Object.prototype.toString,xr=n=>Dh.call(n),cg=n=>xr(n).slice(8,-1),Lh=n=>xr(n)==="[object Object]",Ha=n=>zt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Hr=vu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),ug=1e4,Va=n=>{let e=Object.create(null),t=0;return(i=>{const s=e[i];return s!==void 0?s:(++t>ug&&(e=Object.create(null),t=1),e[i]=n(i))})},fg=/-\w/g,Qn=Va(n=>n.replace(fg,e=>e.slice(1).toUpperCase())),dg=/\B([A-Z])/g,Ns=Va(n=>n.replace(dg,"-$1").toLowerCase()),Ih=Va(n=>n.charAt(0).toUpperCase()+n.slice(1)),cl=Va(n=>n?`on${Ih(n)}`:""),fi=(n,e)=>!Object.is(n,e),oa=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Uh=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},yu=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let hf;const Ga=()=>hf||(hf=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function ws(n){if(nt(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],s=zt(i)?gg(i):ws(i);if(s)for(const r in s)e[r]=s[r]}return e}else if(zt(n)||Rt(n))return n}const hg=/;(?![^(]*\))/g,pg=/:([^]+)/,mg=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function gg(n){const e={};return n.replace(mg,t=>t.startsWith("/*")?"":t).split(hg).forEach(t=>{if(t){const i=t.split(pg);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function mi(n){let e="";if(zt(n))e=n;else if(nt(n))for(let t=0;t<n.length;t++){const i=mi(n[t]);i&&(e+=i+" ")}else if(Rt(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const _g="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",vg=vu(_g);function Oh(n){return!!n||n===""}function xg(n,e,t){if(n.length!==e.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=Wa(n[s],e[s],t);return i}function pf(n,e,t){if(n.size!==e.size)return!1;const i=Array.from(e),s=new Uint8Array(i.length);for(const r of n){let o=-1;for(let a=0;a<i.length;a++)if(!s[a]&&Wa(r,i[a],t)){o=a;break}if(o<0)return!1;s[o]=1}return!0}function yg(n,e,t){let i=Qi(n),s=Qi(e);if(i||s||(i=Sa(n),s=Sa(e),i||s))return i&&s?pf(n,e,t):!1;const r=Object.keys(n).length,o=Object.keys(e).length;if(r!==o)return!1;for(const a in n){const l=xt(n,a),c=xt(e,a);if(l&&!c||!l&&c||!Wa(n[a],e[a],t))return!1}return gf(n)===gf(e)}function mf(n,e,t,i){t||(t=[new Map,new Map]);const[s,r]=t;if(s.has(n)||r.has(e))return s.get(n)===e&&r.get(e)===n;s.set(n,e),r.set(e,n);const o=i(n,e,t);return s.delete(n),r.delete(e),o}function Wa(n,e,t){if(n===e)return!0;let i=df(n),s=df(e);return i||s?i&&s?n.getTime()===e.getTime():!1:(i=Gn(n),s=Gn(e),i||s?n===e:(i=nt(n),s=nt(e),i||s?i&&s?mf(n,e,t,xg):!1:(i=Rt(n),s=Rt(e),i||s?!i||!s?!1:mf(n,e,t,yg):String(n)===String(e))))}function gf(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?xr(n):String(n)}const Nh=n=>!!(n&&n.__v_isRef===!0),at=n=>zt(n)?n:n==null?"":nt(n)||Rt(n)&&(n.toString===Dh||!ct(n.toString))?Nh(n)?at(n.value):JSON.stringify(n,Fh,2):String(n),Fh=(n,e)=>Nh(e)?Fh(n,e.value):Qi(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,s],r)=>(t[ul(i,r)+" =>"]=s,t),{})}:Sa(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>ul(t))}:Gn(e)?ul(e):Rt(e)&&!nt(e)&&!Lh(e)?String(e):e,ul=(n,e="")=>{var t;return Gn(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let $t;class Bh{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&$t&&($t.active?(this.parent=$t,this.index=($t.scopes||($t.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){const i=this.scopes.slice();for(e=0,t=i.length;e<t;e++)i[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){const s=this.scopes.slice();for(e=0,t=s.length;e<t;e++)s[e].resume()}const i=this.effects.slice();for(e=0,t=i.length;e<t;e++)i[e].resume()}}run(e){if(this._active){const t=$t;try{return $t=this,e()}finally{$t=t}}}on(){++this._on===1&&(this.prevScope=$t,$t=this)}off(){if(this._on>0&&--this._on===0){if($t===this)$t=this.prevScope;else{let e=$t;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(t=0,i=s.length;t<i;t++)s[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function zh(n){return new Bh(n)}function kh(){return $t}function Sg(n,e=!1){$t&&($t.active?$t.cleanups.push(n):n())}let Dt;const fl=new WeakSet;class Hh{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,$t&&($t.active?$t.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,fl.has(this)&&(fl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Gh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,_f(this),Wh(this);const e=Dt,t=ei;Dt=this,ei=!0;try{return this.fn()}finally{Xh(this),Dt=e,ei=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Eu(e);this.deps=this.depsTail=void 0,_f(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?fl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){dc(this)&&this.run()}get dirty(){return dc(this)}}let Vh=0,Vr,Gr;function Gh(n,e=!1){if(n.flags|=8,e){n.next=Gr,Gr=n;return}n.next=Vr,Vr=n}function Su(){Vh++}function Mu(){if(--Vh>0)return;if(Gr){let e=Gr;for(Gr=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Vr;){let e=Vr;for(Vr=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function Wh(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Xh(n){let e,t=n.depsTail,i=t;for(;i;){const s=i.prevDep;i.version===-1?(i===t&&(t=s),Eu(i),Mg(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=e,n.depsTail=t}function dc(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(qh(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function qh(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===no)||(n.globalVersion=no,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!dc(n))))return;n.flags|=2;const e=n.dep,t=Dt,i=ei;Dt=n,ei=!0;try{Wh(n);const s=n.fn(n._value);(e.version===0||fi(s,n._value))&&(n.flags|=128,n._value=s,e.version++)}catch(s){throw e.version++,s}finally{Dt=t,ei=i,Xh(n),n.flags&=-3}}function Eu(n,e=!1){const{dep:t,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let r=t.computed.deps;r;r=r.nextDep)Eu(r,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function Mg(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let ei=!0;const $h=[];function vi(){$h.push(ei),ei=!1}function xi(){const n=$h.pop();ei=n===void 0?!0:n}function _f(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=Dt;Dt=void 0;try{e()}finally{Dt=t}}}let no=0;class Eg{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class bu{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Dt||!ei||Dt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==Dt)t=this.activeLink=new Eg(Dt,this),Dt.deps?(t.prevDep=Dt.depsTail,Dt.depsTail.nextDep=t,Dt.depsTail=t):Dt.deps=Dt.depsTail=t,jh(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=Dt.depsTail,t.nextDep=void 0,Dt.depsTail.nextDep=t,Dt.depsTail=t,Dt.deps===t&&(Dt.deps=i)}return t}trigger(e){this.version++,no++,this.notify(e)}notify(e){Su();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Mu()}}}function jh(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)jh(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const Ma=new WeakMap,Ts=Symbol(""),hc=Symbol(""),io=Symbol("");function dn(n,e,t){if(ei&&Dt){let i=Ma.get(n);i||Ma.set(n,i=new Map);let s=i.get(t);s||(i.set(t,s=new bu),s.map=i,s.key=t),s.track()}}function Ii(n,e,t,i,s,r){const o=Ma.get(n);if(!o){no++;return}const a=l=>{l&&l.trigger()};if(Su(),e==="clear")o.forEach(a);else{const l=nt(n),c=l&&Ha(t);if(l&&t==="length"){const u=Number(i);o.forEach((f,d)=>{(d==="length"||d===io||!Gn(d)&&d>=u)&&a(f)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(io)),e){case"add":l?c&&a(o.get("length")):(a(o.get(Ts)),Qi(n)&&a(o.get(hc)));break;case"delete":l||(a(o.get(Ts)),Qi(n)&&a(o.get(hc)));break;case"set":Qi(n)&&a(o.get(Ts));break}}Mu()}function bg(n,e){const t=Ma.get(n);return t&&t.get(e)}function Fs(n){const e=yt(n);return e===n||(dn(e,"iterate",io),Nn(n))?e:yi(n)?gi(n)?e.map(t=>ns(Wn(t))):e.map(ns):e.map(Wn)}function Xa(n){return dn(n=yt(n),"iterate",io),n}function ai(n,e){return yi(n)?ns(gi(n)?Wn(e):e):Wn(e)}const wg={__proto__:null,[Symbol.iterator](){return dl(this,Symbol.iterator,n=>ai(this,n))},concat(...n){return Fs(this).concat(...n.map(e=>nt(e)?Fs(e):e))},entries(){return dl(this,"entries",n=>(n[1]=ai(this,n[1]),n))},every(n,e){return Ei(this,"every",n,e,void 0,arguments)},filter(n,e){return Ei(this,"filter",n,e,t=>t.map(i=>ai(this,i)),arguments)},find(n,e){return Ei(this,"find",n,e,t=>ai(this,t),arguments)},findIndex(n,e){return Ei(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return Ei(this,"findLast",n,e,t=>ai(this,t),arguments)},findLastIndex(n,e){return Ei(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return Ei(this,"forEach",n,e,void 0,arguments)},includes(...n){return hl(this,"includes",n)},indexOf(...n){return hl(this,"indexOf",n)},join(n){return Fs(this).join(n)},lastIndexOf(...n){return hl(this,"lastIndexOf",n)},map(n,e){return Ei(this,"map",n,e,void 0,arguments)},pop(){return Tr(this,"pop")},push(...n){return Tr(this,"push",n)},reduce(n,...e){return xf(this,"reduce",n,e)},reduceRight(n,...e){return xf(this,"reduceRight",n,e)},shift(){return Tr(this,"shift")},some(n,e){return Ei(this,"some",n,e,void 0,arguments)},splice(...n){return Tr(this,"splice",n)},toReversed(){return Fs(this).toReversed()},toSorted(n){return Fs(this).toSorted(n)},toSpliced(...n){return Fs(this).toSpliced(...n)},unshift(...n){return Tr(this,"unshift",n)},values(){return dl(this,"values",n=>ai(this,n))}};function dl(n,e,t){const i=Xa(n),s=i[e],r=s.call(i);if(i!==n&&!Nn(n)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>vf(r.next(),t),s!==Yh[e]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>vf(r._next(),t)}return r}function vf(n,e){return n.done||(n.value=e(n.value)),n}const Yh=Array.prototype;function Ei(n,e,t,i,s,r){const o=Xa(n),a=o!==n&&!Nn(n),l=o[e];if(l!==Yh[e]){const f=l.apply(n,r);return a?Wn(f):f}let c=t;o!==n&&(a?c=function(f,d){return t.call(this,ai(n,f),d,n)}:t.length>2&&(c=function(f,d){return t.call(this,f,d,n)}));const u=l.call(o,c,i);return a&&s?s(u):u}function xf(n,e,t,i){const s=Xa(n),r=s!==n&&!Nn(n);let o=t,a=!1;s!==n&&(r?(a=i.length===0,o=function(c,u,f){return a&&(a=!1,c=ai(n,c)),t.call(this,c,ai(n,u),f,n)}):t.length>3&&(o=function(c,u,f){return t.call(this,c,u,f,n)}));const l=s[e](o,...i);return a?ai(n,l):l}function hl(n,e,t){const i=yt(n);dn(i,"iterate",io);const s=i[e](...t);return(s===-1||s===!1)&&$a(t[0])?(t[0]=yt(t[0]),i[e](...t)):s}function Tr(n,e,t=[]){vi(),Su();const i=yt(n)[e].apply(n,t);return Mu(),xi(),i}const Tg=vu("__proto__,__v_isRef,__isVue"),Kh=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(Gn));function Ag(n){Gn(n)||(n=String(n));const e=yt(this);return dn(e,"has",n),e.hasOwnProperty(n)}class Jh{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,r=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return r;if(t==="__v_raw")return i===(s?r?Fg:tp:r?ep:Qh).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=nt(e);if(!s){let l;if(o&&(l=wg[t]))return l;if(t==="hasOwnProperty")return Ag}const a=Reflect.get(e,t,kt(e)?e:i);if((Gn(t)?Kh.has(t):Tg(t))||(s||dn(e,"get",t),r))return a;if(kt(a)){const l=o&&Ha(t)?a:a.value;return s&&Rt(l)?mc(l):l}return Rt(a)?s?mc(a):qa(a):a}}class Zh extends Jh{constructor(e=!1){super(!1,e)}set(e,t,i,s){let r=e[t];const o=nt(e)&&Ha(t);if(!this._isShallow){const c=yi(r);if(!Nn(i)&&!yi(i)&&(r=yt(r),i=yt(i)),!o&&kt(r)&&!kt(i))return c||(r.value=i),!0}const a=o?Number(t)<e.length:xt(e,t),l=Reflect.set(e,t,i,kt(e)?e:s);return e===yt(s)&&l&&(a?fi(i,r)&&Ii(e,"set",t,i):Ii(e,"add",t,i)),l}deleteProperty(e,t){const i=xt(e,t);e[t];const s=Reflect.deleteProperty(e,t);return s&&i&&Ii(e,"delete",t,void 0),s}has(e,t){const i=Reflect.has(e,t);return(!Gn(t)||!Kh.has(t))&&dn(e,"has",t),i}ownKeys(e){return dn(e,"iterate",nt(e)?"length":Ts),Reflect.ownKeys(e)}}class Rg extends Jh{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Cg=new Zh,Pg=new Rg,Dg=new Zh(!0);const pc=n=>n,Eo=n=>Reflect.getPrototypeOf(n);function Lg(n,e,t){return function(...i){const s=this.__v_raw,r=yt(s),o=Qi(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=s[n](...i),u=t?pc:e?ns:Wn;return!e&&dn(r,"iterate",l?hc:Ts),Jt(Object.create(c),{next(){const{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}}})}}function bo(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function Ig(n,e){const t={get(s){const r=this.__v_raw,o=yt(r),a=yt(s);n||(fi(s,a)&&dn(o,"get",s),dn(o,"get",a));const{has:l}=Eo(o),c=e?pc:n?ns:Wn;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&dn(yt(s),"iterate",Ts),s.size},has(s){const r=this.__v_raw,o=yt(r),a=yt(s);return n||(fi(s,a)&&dn(o,"has",s),dn(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=yt(a),c=e?pc:n?ns:Wn;return!n&&dn(l,"iterate",Ts),a.forEach((u,f)=>s.call(r,c(u),c(f),o))}};return Jt(t,n?{add:bo("add"),set:bo("set"),delete:bo("delete"),clear:bo("clear")}:{add(s){const r=yt(this),o=Eo(r),a=yt(s),l=!e&&!Nn(s)&&!yi(s)?a:s;return o.has.call(r,l)||fi(s,l)&&o.has.call(r,s)||fi(a,l)&&o.has.call(r,a)||(r.add(l),Ii(r,"add",l,l)),this},set(s,r){!e&&!Nn(r)&&!yi(r)&&(r=yt(r));const o=yt(this),{has:a,get:l}=Eo(o);let c=a.call(o,s);c||(s=yt(s),c=a.call(o,s));const u=l.call(o,s);return o.set(s,r),c?fi(r,u)&&Ii(o,"set",s,r):Ii(o,"add",s,r),this},delete(s){const r=yt(this),{has:o,get:a}=Eo(r);let l=o.call(r,s);l||(s=yt(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&Ii(r,"delete",s,void 0),c},clear(){const s=yt(this),r=s.size!==0,o=s.clear();return r&&Ii(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=Lg(s,n,e)}),t}function wu(n,e){const t=Ig(n,e);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?e:s==="__v_raw"?i:Reflect.get(xt(t,s)&&s in i?t:i,s,r)}const Ug={get:wu(!1,!1)},Og={get:wu(!1,!0)},Ng={get:wu(!0,!1)};const Qh=new WeakMap,ep=new WeakMap,tp=new WeakMap,Fg=new WeakMap;function Bg(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function qa(n){return yi(n)?n:Tu(n,!1,Cg,Ug,Qh)}function zg(n){return Tu(n,!1,Dg,Og,ep)}function mc(n){return Tu(n,!0,Pg,Ng,tp)}function Tu(n,e,t,i,s){if(!Rt(n)||n.__v_raw&&!(e&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const r=s.get(n);if(r)return r;const o=Bg(cg(n));if(o===0)return n;const a=new Proxy(n,o===2?i:t);return s.set(n,a),a}function gi(n){return yi(n)?gi(n.__v_raw):!!(n&&n.__v_isReactive)}function yi(n){return!!(n&&n.__v_isReadonly)}function Nn(n){return!!(n&&n.__v_isShallow)}function $a(n){return n?!!n.__v_raw:!1}function yt(n){const e=n&&n.__v_raw;return e?yt(e):n}function Au(n){return!xt(n,"__v_skip")&&Object.isExtensible(n)&&Uh(n,"__v_skip",!0),n}const Wn=n=>Rt(n)?qa(n):n,ns=n=>Rt(n)?mc(n):n;function kt(n){return n?n.__v_isRef===!0:!1}function sn(n){return kg(n,!1)}function kg(n,e){return kt(n)?n:new Hg(n,e)}class Hg{constructor(e,t){this.dep=new bu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:yt(e),this._value=t?e:Wn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||Nn(e)||yi(e);e=i?e:yt(e),fi(e,t)&&(this._rawValue=e,this._value=i?e:Wn(e),this.dep.trigger())}}function Nt(n){return kt(n)?n.value:n}const Vg={get:(n,e,t)=>e==="__v_raw"?n:Nt(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const s=n[e];return kt(s)&&!kt(t)?(s.value=t,!0):Reflect.set(n,e,t,i)}};function np(n){return gi(n)?n:new Proxy(n,Vg)}function Gg(n){const e=nt(n)?new Array(n.length):{};for(const t in n)e[t]=Xg(n,t);return e}class Wg{constructor(e,t,i){this._object=e,this._defaultValue=i,this.__v_isRef=!0,this._value=void 0,this._key=Gn(t)?t:String(t),this._raw=yt(e);let s=!0,r=e;if(!nt(e)||Gn(this._key)||!Ha(this._key))do s=!$a(r)||Nn(r);while(s&&(r=r.__v_raw));this._shallow=s}get value(){let e=this._object[this._key];return this._shallow&&(e=Nt(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&kt(this._raw[this._key])){const t=this._object[this._key];if(kt(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return bg(this._raw,this._key)}}function Xg(n,e,t){return new Wg(n,e,t)}class qg{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new bu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=no-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Dt!==this)return Gh(this,!0),!0}get value(){const e=this.dep.track();return qh(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function $g(n,e,t=!1){let i,s;return ct(n)?i=n:(i=n.get,s=n.set),new qg(i,s,t)}const wo={},Ea=new WeakMap;let ms;function jg(n,e=!1,t=ms){if(t){let i=Ea.get(t);i||Ea.set(t,i=[]),i.push(n)}}function Yg(n,e,t=Ct){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=t,c=g=>s?g:Nn(g)||s===!1||s===0?Ui(g,1):Ui(g);let u,f,d,h,_=!1,y=!1;if(kt(n)?(f=()=>n.value,_=Nn(n)):gi(n)?(f=()=>c(n),_=!0):nt(n)?(y=!0,_=n.some(g=>gi(g)||Nn(g)),f=()=>n.map(g=>{if(kt(g))return g.value;if(gi(g))return c(g);if(ct(g))return l?l(g,2):g()})):ct(n)?e?f=l?()=>l(n,2):n:f=()=>{if(d){vi();try{d()}finally{xi()}}const g=ms;ms=u;try{return l?l(n,3,[h]):n(h)}finally{ms=g}}:f=pi,e&&s){const g=f,D=s===!0?1/0:s;f=()=>Ui(g(),D)}const m=kh(),p=()=>{u.stop(),m&&m.active&&xu(m.effects,u)};if(r&&e){const g=e;e=(...D)=>{try{return g(...D)}finally{p()}}}let v=y?new Array(n.length).fill(wo):wo;const x=g=>{if(!(!(u.flags&1)||!u.dirty&&!g))if(e){const D=u.run();if(g||s||_||(y?D.some((R,P)=>fi(R,v[P])):fi(D,v))){const R=ms;vi();try{d&&d(),ms=u;const P=[D,v===wo?void 0:y&&v[0]===wo?[]:v,h];v=D,l?l(e,3,P):e(...P)}finally{ms=R,xi()}}}else u.run()};return a&&a(x),u=new Hh(f),u.scheduler=o?()=>o(x,!1):x,h=g=>jg(g,!1,u),d=u.onStop=()=>{const g=Ea.get(u);if(g){if(l)l(g,4);else for(const D of g)D();Ea.delete(u)}},e?i?x(!0):v=u.run():o?o(x.bind(null,!0),!0):u.run(),p.pause=u.pause.bind(u),p.resume=u.resume.bind(u),p.stop=p,p}function Ui(n,e=1/0,t){if(e<=0||!Rt(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,kt(n))Ui(n.value,e,t);else if(nt(n))for(let i=0;i<n.length;i++)Ui(n[i],e,t);else if(Sa(n)||Qi(n))n.forEach(i=>{Ui(i,e,t)});else if(Lh(n)){for(const i in n)Ui(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&Ui(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function fo(n,e,t,i){try{return i?n(...i):n()}catch(s){ja(s,e,t)}}function ti(n,e,t,i){if(ct(n)){const s=fo(n,e,t,i);return s&&Ph(s)&&s.catch(r=>{ja(r,e,t,void 0,!0)}),s}if(nt(n)){const s=[];for(let r=0;r<n.length;r++)s.push(ti(n[r],e,t,i));return s}}function ja(n,e,t,i=!0,s=!1){const r=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||Ct;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${t}`;for(;l;){const f=l.ec;if(f&&!l.isUnmounted&&(!s||l.scope.active)){for(let d=0;d<f.length;d++)if(f[d](n,c,u)===!1)return}l=l.parent}if(o){vi(),fo(o,null,10,[n,c,u]),xi();return}}Kg(n,t,r,i,a)}function Kg(n,e,t,i=!0,s=!1){if(s)throw n;console.error(n)}const Sn=[];let Kn=-1;const li=[];let Ji=null,nr=0;const ip=Promise.resolve();let ba=null;function Wr(n){const e=ba||ip;return n?e.then(this?n.bind(this):n):e}function Jg(n){let e=Kn+1,t=Sn.length;for(;e<t;){const i=e+t>>>1,s=Sn[i],r=so(s);r<n||r===n&&s.flags&2?e=i+1:t=i}return e}function Ru(n){if(!(n.flags&1)){const e=so(n),t=Sn[Sn.length-1];!t||!(n.flags&2)&&e>=so(t)?Sn.push(n):Sn.splice(Jg(e),0,n),n.flags|=1,sp()}}function sp(){ba||(ba=ip.then(ap))}function Zg(n){if(!nt(n))Ji&&n.id===-1?Ji.splice(nr+1,0,n):n.flags&1||(li.push(n),n.flags|=1);else for(let e=0;e<n.length;e++)li.push(n[e]);sp()}function rp(n,e,t,i=Kn+1){for(;i<Sn.length;i++){const s=Sn[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||e!==void 0&&!(s.id>=e))continue;Sn.splice(i,1),i=n?i-1:Kn,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function op(n,e,t=0){if(li.length){let i=li,s=0;if(e){i=[];for(let o=0;o<li.length;o++){const a=li[o];(a.i!==void 0?!a.i||a.i.uid<t:e.has(a))?li[s++]=a:i.push(a)}}const r=[...new Set(i)].sort((o,a)=>so(o)-so(a));if(li.length=s,Ji){for(let o=0;o<r.length;o++)Ji.push(r[o]);return}for(Ji=r,nr=0;nr<Ji.length;nr++){const o=Ji[nr];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Ji=null,nr=0}}let pl=!1;function Qg(n,e){if(pl){n();return}const t=e===void 0?void 0:new Set(li);n(),pl=!0;try{rp(void 0,e),op(void 0,t,e)}finally{pl=!1}}const so=n=>n.id==null?n.flags&2?-1:1/0:n.id;function ap(n){try{for(Kn=0;Kn<Sn.length;Kn++){const e=Sn[Kn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),fo(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Kn<Sn.length;Kn++){const e=Sn[Kn];e&&(e.flags&=-2)}Kn=-1,Sn.length=0,op(),ba=null,(Sn.length||li.length)&&ap()}}let Vn=null,lp=null;function wa(n){const e=Vn;return Vn=n,lp=n&&n.type.__scopeId||null,e}function e0(n,e=Vn,t){if(!e||n._n)return n;const i=(...s)=>{i._d&&Df(-1);const r=wa(e),o=Cs.length;let a;try{a=n(...s)}finally{for(let l=Cs.length;l>o;l--)Lp();wa(r),i._d&&Df(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function yf(n,e){if(Vn===null)return n;const t=Za(Vn),i=n.dirs||(n.dirs=[]);for(let s=0;s<e.length;s++){let[r,o,a,l=Ct]=e[s];r&&(ct(r)&&(r={mounted:r,updated:r}),r.deep&&Ui(o),i.push({dir:r,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function as(n,e,t,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(s=a,a._mount=void 0)}const r=s.dirs,o=e&&e.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Jt({},l,{oldValue:void 0}));let c=l.dir[i];c&&(vi(),ti(c,t,8,[n.el,l,s,e]),xi())}}function t0(n,e){if(Mn){let t=Mn.provides;const i=Mn.parent&&Mn.parent.provides;i===t&&(t=Mn.provides=Object.create(i)),t[n]=e}}function Xr(n,e,t=!1){const i=Np();if(i||Rs){let s=Rs?Rs._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return t&&ct(e)?e.call(i&&i.proxy):e}}function n0(){return!!(Np()||Rs)}const i0=Symbol.for("v-scx"),s0=()=>Xr(i0);function As(n,e,t){return cp(n,e,t)}function cp(n,e,t=Ct){const{immediate:i,deep:s,flush:r,once:o}=t,a=Jt({},t),l=e&&i||!e&&r!=="post";let c;if(lo){if(r==="sync"){const h=s0();c=h.__watcherHandles||(h.__watcherHandles=[])}else if(!l){const h=()=>{};return h.stop=pi,h.resume=pi,h.pause=pi,h}}const u=Mn;a.call=(h,_,y)=>ti(h,u,_,y);let f=!1;r==="post"?a.scheduler=h=>{h.i=u,vn(h,u&&u.suspense)}:r!=="sync"&&(f=!0,a.scheduler=(h,_)=>{_?h():Ru(h)}),a.augmentJob=h=>{e&&(h.flags|=4),f&&(h.flags|=2,u&&(h.id=u.uid,h.i=u))};const d=Yg(n,e,a);return lo&&(c?c.push(d):l&&d()),d}function r0(n,e,t){const i=this.proxy,s=zt(n)?n.includes(".")?up(i,n):()=>i[n]:n.bind(i,i);let r;ct(e)?r=e:(r=e.handler,t=e);const o=ho(this),a=cp(s,r.bind(i),t);return o(),a}function up(n,e){const t=e.split(".");return()=>{let i=n;for(let s=0;s<t.length&&i;s++)i=i[t[s]];return i}}const o0=Symbol("_vte"),Ya=n=>n.__isTeleport,ml=Symbol("_leaveCb");function a0(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==ni){e=t;break}}return e}function fp(n){if(!Pu(n))return Ya(n.type)&&n.children?a0(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&ct(t.default))return t.default()}}function qr(n,e){if(n.shapeFlag&6&&n.component){n.transition=e;const t=n.component.subTree;qr(Ya(t.type)&&fp(t)||t,e)}else if(n.shapeFlag&128){const t=n.suspense;if(t){const i=t.isHydrating?t.pendingBranch:t.activeBranch;i&&qr(i,e.clone(i))}else n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)}else if(n.transition=e,n.type===Vt&&nt(n.children)){const t=xp(n.children,!1);t&&qr(t,e)}}function gc(n){if(n.component)return gc(n.component.subTree);if(n.type===Vt){const e=nt(n.children)&&xp(n.children,!1);return e?gc(e):void 0}if(n.type!==ni)return n}function Cu(n,e){return ct(n)?Jt({name:n.name},e,{setup:n}):n}function dp(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Sf(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const Ta=new WeakMap;function $r(n,e,t,i,s=!1){if(nt(n)){n.forEach((y,m)=>$r(y,e&&(nt(e)?e[m]:e),t,i,s));return}if(jr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&$r(n,e,t,i.component.subTree);return}const r=i.shapeFlag&4?Za(i.component):i.el,o=s?null:r,{i:a,r:l}=n,c=e&&e.r,u=a.refs===Ct?a.refs={}:a.refs,f=a.setupState,d=yt(f),h=f===Ct?Ch:y=>Sf(u,y)?!1:xt(d,y),_=(y,m)=>!(m&&Sf(u,m));if(c!=null&&c!==l){if(Mf(e),zt(c))u[c]=null,h(c)&&(f[c]=null);else if(kt(c)){const y=e;_(c,y.k)&&(c.value=null),y.k&&(u[y.k]=null)}}if(ct(l))fo(l,a,12,[o,u]);else{const y=zt(l),m=kt(l);if(y||m){const p=()=>{if(n.f){const v=y?h(l)?f[l]:u[l]:_()||!n.k?l.value:u[n.k];if(s)nt(v)&&xu(v,r);else if(nt(v))v.includes(r)||v.push(r);else if(y)u[l]=[r],h(l)&&(f[l]=u[l]);else{const x=[r];_(l,n.k)&&(l.value=x),n.k&&(u[n.k]=x)}}else y?(u[l]=o,h(l)&&(f[l]=o)):m&&(_(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const v=()=>{p(),Ta.delete(n)};v.id=-1,Ta.set(n,v),vn(v,t)}else Mf(n),p()}}}function Mf(n){const e=Ta.get(n);e&&(e.flags|=8,Ta.delete(n))}Ga().requestIdleCallback;Ga().cancelIdleCallback;const jr=n=>!!n.type.__asyncLoader,Pu=n=>n.type.__isKeepAlive;function l0(n,e){hp(n,"a",e)}function c0(n,e){hp(n,"da",e)}function hp(n,e,t=Mn){const i=n.__wdc||(n.__wdc=()=>{let s=t;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(ro(e,i,t),t){let s=t.parent;for(;s&&s.parent;)Pu(s.parent.vnode)&&u0(i,e,t,s),s=s.parent}}function u0(n,e,t,i){const s=ro(e,n,i,!0),r=ro("um",()=>xu(i[e],s),t);r.flags=16}function ro(n,e,t=Mn,i=!1){if(t){const s=t[n]||(t[n]=[]),r=e.__weh||(e.__weh=(...o)=>{vi();const a=ho(t),l=ti(e,t,n,o);return a(),xi(),l});return i?s.unshift(r):s.push(r),r}}const Vi=n=>(e,t=Mn)=>{(!lo||n==="sp")&&ro(n,(...i)=>e(...i),t)},f0=Vi("bm"),pp=Vi("m"),d0=Vi("bu"),h0=Vi("u"),Du=Vi("bum"),p0=Vi("um"),m0=Vi("sp"),g0=Vi("rtg"),_0=Vi("rtc");function v0(n,e=Mn){ro("ec",n,e)}const x0=Symbol.for("v-ndc");function To(n,e,t,i){let s;const r=t,o=nt(n);if(o||zt(n)){const a=o&&gi(n);let l=!1,c=!1;a&&(l=!Nn(n),c=yi(n),n=Xa(n)),s=new Array(n.length);for(let u=0,f=n.length;u<f;u++)s[u]=e(l?c?ns(Wn(n[u])):Wn(n[u]):n[u],u,void 0,r)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let a=0;a<n;a++)s[a]=e(a+1,a,void 0,r)}else if(Rt(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];s[l]=e(n[u],u,l,r)}}else s=[];return s}const _c=n=>n?Fp(n)?Za(n):_c(n.parent):null,Yr=Jt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>_c(n.parent),$root:n=>_c(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>gp(n),$forceUpdate:n=>n.f||(n.f=()=>{Ru(n.update)}),$nextTick:n=>n.n||(n.n=Wr.bind(n.proxy)),$watch:n=>r0.bind(n)}),gl=(n,e)=>n!==Ct&&!n.__isScriptSetup&&xt(n,e),y0={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const d=o[e];if(d!==void 0)switch(d){case 1:return i[e];case 2:return s[e];case 4:return t[e];case 3:return r[e]}else{if(gl(i,e))return o[e]=1,i[e];if(s!==Ct&&xt(s,e))return o[e]=2,s[e];if(xt(r,e))return o[e]=3,r[e];if(t!==Ct&&xt(t,e))return o[e]=4,t[e];vc&&(o[e]=0)}}const c=Yr[e];let u,f;if(c)return e==="$attrs"&&dn(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==Ct&&xt(t,e))return o[e]=4,t[e];if(f=l.config.globalProperties,xt(f,e))return f[e]},set({_:n},e,t){const{data:i,setupState:s,ctx:r}=n;return gl(s,e)?(s[e]=t,!0):i!==Ct&&xt(i,e)?(i[e]=t,!0):xt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(r[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(t[a]||n!==Ct&&a[0]!=="$"&&xt(n,a)||gl(e,a)||xt(r,a)||xt(i,a)||xt(Yr,a)||xt(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:xt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Ef(n){return nt(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let vc=!0;function S0(n){const e=gp(n),t=n.proxy,i=n.ctx;vc=!1,e.beforeCreate&&bf(e.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:d,beforeUpdate:h,updated:_,activated:y,deactivated:m,beforeDestroy:p,beforeUnmount:v,destroyed:x,unmounted:g,render:D,renderTracked:R,renderTriggered:P,errorCaptured:C,serverPrefetch:E,expose:M,inheritAttrs:L,components:X,directives:j,filters:q}=e;if(c&&M0(c,i,null),o)for(const ie in o){const $=o[ie];ct($)&&(i[ie]=$.bind(t))}if(s){const ie=s.call(t,t);Rt(ie)&&(n.data=qa(ie))}if(vc=!0,r)for(const ie in r){const $=r[ie],ce=ct($)?$.bind(t,t):ct($.get)?$.get.bind(t,t):pi,De=!ct($)&&ct($.set)?$.set.bind(t):pi,ke=Oi({get:ce,set:De});Object.defineProperty(i,ie,{enumerable:!0,configurable:!0,get:()=>ke.value,set:qe=>ke.value=qe})}if(a)for(const ie in a)mp(a[ie],i,t,ie);if(l){const ie=ct(l)?l.call(t):l;Reflect.ownKeys(ie).forEach($=>{t0($,ie[$])})}u&&bf(u,n,"c");function ee(ie,$){nt($)?$.forEach(ce=>ie(ce.bind(t))):$&&ie($.bind(t))}if(ee(f0,f),ee(pp,d),ee(d0,h),ee(h0,_),ee(l0,y),ee(c0,m),ee(v0,C),ee(_0,R),ee(g0,P),ee(Du,v),ee(p0,g),ee(m0,E),nt(M))if(M.length){const ie=n.exposed||(n.exposed={});M.forEach($=>{Object.defineProperty(ie,$,{get:()=>t[$],set:ce=>t[$]=ce,enumerable:!0})})}else n.exposed||(n.exposed={});D&&n.render===pi&&(n.render=D),L!=null&&(n.inheritAttrs=L),X&&(n.components=X),j&&(n.directives=j),E&&dp(n)}function M0(n,e,t=pi){nt(n)&&(n=xc(n));for(const i in n){const s=n[i];let r;Rt(s)?"default"in s?r=Xr(s.from||i,s.default,!0):r=Xr(s.from||i):r=Xr(s),kt(r)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[i]=r}}function bf(n,e,t){ti(nt(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function mp(n,e,t,i){let s=i.includes(".")?up(t,i):()=>t[i];if(zt(n)){const r=e[n];ct(r)&&As(s,r)}else if(ct(n))As(s,n.bind(t));else if(Rt(n))if(nt(n))n.forEach(r=>mp(r,e,t,i));else{const r=ct(n.handler)?n.handler.bind(t):e[n.handler];ct(r)&&As(s,r,n)}}function gp(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(e);let l;return a?l=a:!s.length&&!t&&!i?l=e:(l={},s.length&&s.forEach(c=>Aa(l,c,o,!0)),Aa(l,e,o)),Rt(e)&&r.set(e,l),l}function Aa(n,e,t,i=!1){const{mixins:s,extends:r}=e;r&&Aa(n,r,t,!0),s&&s.forEach(o=>Aa(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=E0[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const E0={data:wf,props:Tf,emits:Tf,methods:Br,computed:Br,beforeCreate:gn,created:gn,beforeMount:gn,mounted:gn,beforeUpdate:gn,updated:gn,beforeDestroy:gn,beforeUnmount:gn,destroyed:gn,unmounted:gn,activated:gn,deactivated:gn,errorCaptured:gn,serverPrefetch:gn,components:Br,directives:Br,watch:w0,provide:wf,inject:b0};function wf(n,e){return e?n?function(){return Jt(ct(n)?n.call(this,this):n,ct(e)?e.call(this,this):e)}:e:n}function b0(n,e){return Br(xc(n),xc(e))}function xc(n){if(nt(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function gn(n,e){return n?[...new Set([].concat(n,e))]:e}function Br(n,e){return n?Jt(Object.create(null),n,e):e}function Tf(n,e){return n?nt(n)&&nt(e)?[...new Set([...n,...e])]:Jt(Object.create(null),Ef(n),Ef(e??{})):e}function w0(n,e){if(!n)return e;if(!e)return n;const t=Jt(Object.create(null),n);for(const i in e)t[i]=gn(n[i],e[i]);return t}function _p(){return{app:null,config:{isNativeTag:Ch,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let T0=0;function A0(n,e){return function(i,s=null){ct(i)||(i=Jt({},i)),s!=null&&!Rt(s)&&(s=null);const r=_p(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:T0++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:r_,get config(){return r.config},set config(u){},use(u,...f){return o.has(u)||(u&&ct(u.install)?(o.add(u),u.install(c,...f)):ct(u)&&(o.add(u),u(c,...f))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,f){return f?(r.components[u]=f,c):r.components[u]},directive(u,f){return f?(r.directives[u]=f,c):r.directives[u]},mount(u,f,d){if(!l){const h=c._ceVNode||hn(i,s);return h.appContext=r,d===!0?d="svg":d===!1&&(d=void 0),n(h,u,d),l=!0,c._container=u,u.__vue_app__=c,Za(h.component)}},onUnmount(u){a.push(u)},unmount(){l&&(ti(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,f){return r.provides[u]=f,c},runWithContext(u){const f=Rs;Rs=c;try{return u()}finally{Rs=f}}};return c}}let Rs=null;const R0=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${Qn(e)}Modifiers`]||n[`${Ns(e)}Modifiers`];function C0(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||Ct;let s=t;const r=e.startsWith("update:"),o=r&&R0(i,e.slice(7));o&&(o.trim&&(s=t.map(u=>zt(u)?u.trim():u)),o.number&&(s=s.map(yu)));let a,l=i[a=cl(e)]||i[a=cl(Qn(e))];!l&&r&&(l=i[a=cl(Ns(e))]),l&&ti(l,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,ti(c,n,6,s)}}const P0=new WeakMap;function vp(n,e,t=!1){const i=t?P0:e.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!ct(n)){const l=c=>{const u=vp(c,e,!0);u&&(a=!0,Jt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(Rt(n)&&i.set(n,null),null):(nt(r)?r.forEach(l=>o[l]=null):Jt(o,r),Rt(n)&&i.set(n,o),o)}function Ka(n,e){return!n||!za(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),xt(n,e[0].toLowerCase()+e.slice(1))||xt(n,Ns(e))||xt(n,e))}function Af(n){const{type:e,vnode:t,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:d,setupState:h,ctx:_,inheritAttrs:y}=n,m=wa(n);let p,v;try{if(t.shapeFlag&4){const g=s||i,D=g;p=ci(c.call(D,g,u,f,h,d,_)),v=a}else{const g=e;p=ci(g.length>1?g(f,{attrs:a,slots:o,emit:l}):g(f,null)),v=e.props?a:D0(a)}}catch(g){Cs.length=0,ja(g,n,1),p=hn(ni)}let x=p;if(v&&y!==!1){const g=Object.keys(v),{shapeFlag:D}=x;g.length&&D&7&&(r&&g.some(ka)&&(v=L0(v,r)),x=fr(x,v,!1,!0))}if(t.dirs&&(x=fr(x,null,!1,!0),x.dirs=x.dirs?x.dirs.concat(t.dirs):t.dirs),t.transition){const g=Ya(x.type)&&fp(x)||x;qr(g,t.transition)}return p=x,wa(m),p}function xp(n,e=!0){let t;for(let i=0;i<n.length;i++){const s=n[i];if(Uu(s)){if(s.type!==ni||s.children==="v-if"){if(t)return;t=s}}else return}return t}const D0=n=>{let e;for(const t in n)(t==="class"||t==="style"||za(t))&&((e||(e={}))[t]=n[t]);return e},L0=(n,e)=>{const t={};for(const i in n)(!ka(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function I0(n,e,t){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Rf(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const d=u[f];if(yp(o,i,d)&&!Ka(c,d))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Rf(i,o,c):!0:!!o;return!1}function Rf(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(!xt(n,r)||yp(e,n,r)&&!Ka(t,r))return!0}return!1}function yp(n,e,t){const i=n[t],s=e[t];return t==="style"&&Rt(i)&&Rt(s)?!Wa(i,s):i!==s}function U0({vnode:n,parent:e,suspense:t},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const Sp={},Mp=()=>Object.create(Sp),Ep=n=>Object.getPrototypeOf(n)===Sp;function O0(n,e,t,i=!1){const s={},r=Mp();n.propsDefaults=Object.create(null),bp(n,e,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);t?n.props=i?s:zg(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function N0(n,e,t,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=yt(s),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(Ka(n.emitsOptions,d))continue;const h=e[d];if(l)if(xt(r,d))h!==r[d]&&(r[d]=h,c=!0);else{const _=Qn(d);s[_]=yc(l,a,_,h,n,!1)}else h!==r[d]&&(r[d]=h,c=!0)}}}else{bp(n,e,s,r)&&(c=!0);let u;for(const f in a)(!e||!xt(e,f)&&((u=Ns(f))===f||!xt(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(s[f]=yc(l,a,f,void 0,n,!0)):delete s[f]);if(r!==a)for(const f in r)(!e||!xt(e,f))&&(delete r[f],c=!0)}c&&Ii(n.attrs,"set","")}function bp(n,e,t,i){const[s,r]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(Hr(l))continue;const c=e[l];let u;s&&xt(s,u=Qn(l))?!r||!r.includes(u)?t[u]=c:(a||(a={}))[u]=c:Ka(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=yt(t),c=a||Ct;for(let u=0;u<r.length;u++){const f=r[u];t[f]=yc(s,l,f,c[f],n,!xt(c,f))}}return o}function yc(n,e,t,i,s,r){const o=n[t];if(o!=null){const a=xt(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&ct(l)){const{propsDefaults:c}=s;if(t in c)i=c[t];else{const u=ho(s);i=c[t]=l.call(null,e),u()}}else i=l;s.ce&&s.ce._setProp(t,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===Ns(t))&&(i=!0))}return i}const F0=new WeakMap;function wp(n,e,t=!1){const i=t?F0:e.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!ct(n)){const u=f=>{l=!0;const[d,h]=wp(f,e,!0);Jt(o,d),h&&a.push(...h)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!r&&!l)return Rt(n)&&i.set(n,ys),ys;if(nt(r))for(let u=0;u<r.length;u++){const f=Qn(r[u]);Cf(f)&&(o[f]=Ct)}else if(r)for(const u in r){const f=Qn(u);if(Cf(f)){const d=r[u],h=o[f]=nt(d)||ct(d)?{type:d}:Jt({},d),_=h.type;let y=!1,m=!0;if(nt(_))for(let p=0;p<_.length;++p){const v=_[p],x=ct(v)&&v.name;if(x==="Boolean"){y=!0;break}else x==="String"&&(m=!1)}else y=ct(_)&&_.name==="Boolean";h[0]=y,h[1]=m,(y||xt(h,"default"))&&a.push(f)}}const c=[o,a];return Rt(n)&&i.set(n,c),c}function Cf(n){return n[0]!=="$"&&!Hr(n)}const Lu=n=>n==="_"||n==="_ctx"||n==="$stable",Iu=n=>nt(n)?n.map(ci):[ci(n)],B0=(n,e,t)=>{if(e._n)return e;const i=e0((...s)=>Iu(e(...s)),t);return i._c=!1,i},Tp=(n,e,t)=>{const i=n._ctx;for(const s in n){if(Lu(s))continue;const r=n[s];if(ct(r))e[s]=B0(s,r,i);else if(r!=null){const o=Iu(r);e[s]=()=>o}}},Ap=(n,e)=>{const t=Iu(e);n.slots.default=()=>t},Rp=(n,e,t)=>{for(const i in e)(t||!Lu(i))&&(n[i]=e[i])},z0=(n,e,t)=>{const i=n.slots=Mp();if(n.vnode.shapeFlag&32){const s=e._;s?(Rp(i,e,t),t&&Uh(i,"_",s,!0)):Tp(e,i)}else e&&Ap(n,e)},k0=(n,e,t)=>{const{vnode:i,slots:s}=n;let r=!0,o=Ct;if(i.shapeFlag&32){const a=e._;a?t&&a===1?r=!1:Rp(s,e,t):(r=!e.$stable,Tp(e,s)),o=e}else e&&(Ap(n,e),o={default:1});if(r)for(const a in s)!Lu(a)&&o[a]==null&&delete s[a]},vn=q0;function H0(n){return V0(n)}function V0(n,e){const t=Ga();t.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:d,setScopeId:h=pi,insertStaticContent:_}=n,y=(A,I,te,T=null,fe=null,re=null,de=void 0,oe=null,he=!!I.dynamicChildren)=>{if(A===I)return;A&&!Ar(A,I)&&(T=Le(A),qe(A,fe,re,!0),A=null),I.patchFlag===-2&&(he=!1,I.dynamicChildren=null),I.dynamicChildren&&A&&A.dynamicChildren&&A.dynamicChildren.hasOnce&&(I.dynamicChildren===ys&&(I.dynamicChildren=[]),I.dynamicChildren.hasOnce=!0);const{type:J,ref:w,shapeFlag:S}=I;switch(J){case Ja:m(A,I,te,T);break;case ni:p(A,I,te,T);break;case aa:A==null&&v(I,te,T,de);break;case Vt:X(A,I,te,T,fe,re,de,oe,he);break;default:S&1?D(A,I,te,T,fe,re,de,oe,he):S&6?j(A,I,te,T,fe,re,de,oe,he):(S&64||S&128)&&J.process(A,I,te,T,fe,re,de,oe,he,Ee)}w!=null&&fe?$r(w,A&&A.ref,re,I||A,!I):w==null&&A&&A.ref!=null&&$r(A.ref,null,re,A,!0)},m=(A,I,te,T)=>{if(A==null)i(I.el=a(I.children),te,T);else{const fe=I.el=A.el;I.children!==A.children&&c(fe,I.children)}},p=(A,I,te,T)=>{A==null?i(I.el=l(I.children||""),te,T):I.el=A.el},v=(A,I,te,T)=>{[A.el,A.anchor]=_(A.children,I,te,T,A.el,A.anchor)},x=({el:A,anchor:I},te,T)=>{let fe;for(;A&&A!==I;)fe=d(A),i(A,te,T),A=fe;i(I,te,T)},g=({el:A,anchor:I})=>{let te;for(;A&&A!==I;)te=d(A),s(A),A=te;s(I)},D=(A,I,te,T,fe,re,de,oe,he)=>{if(I.type==="svg"?de="svg":I.type==="math"&&(de="mathml"),A==null)R(I,te,T,fe,re,de,oe,he);else{const J=A.el&&A.el._isVueCE?A.el:null;try{J&&J._beginPatch(),E(A,I,fe,re,de,oe,he)}finally{J&&J._endPatch()}}},R=(A,I,te,T,fe,re,de,oe)=>{let he,J;const{props:w,shapeFlag:S,transition:F,dirs:V}=A;if(he=A.el=o(A.type,re,w&&w.is,w),S&8?u(he,A.children):S&16&&C(A.children,he,null,T,fe,_l(A,re),de,oe),V&&as(A,null,T,"created"),P(he,A,A.scopeId,de,T),w){for(const Z in w)Z!=="value"&&!Hr(Z)&&r(he,Z,null,w[Z],re,T);"value"in w&&r(he,"value",null,w.value,re),(J=w.onVnodeBeforeMount)&&ri(J,T,A)}V&&as(A,null,T,"beforeMount");const ne=G0(fe,F);ne?F.beforeEnter(he):F&&!F.persisted&&(he[X0]=!0),i(he,I,te),((J=w&&w.onVnodeMounted)||ne||V)&&vn(()=>{try{J&&ri(J,T,A),ne&&F.enter(he),V&&as(A,null,T,"mounted")}finally{}},fe)},P=(A,I,te,T,fe)=>{if(te&&h(A,te),T)for(let re=0;re<T.length;re++)h(A,T[re]);if(fe){let re=fe.subTree;if(I===re||Dp(re.type)&&(re.ssContent===I||re.ssFallback===I)){const de=fe.vnode;P(A,de,de.scopeId,de.slotScopeIds,fe.parent)}}},C=(A,I,te,T,fe,re,de,oe,he=0)=>{for(let J=he;J<A.length;J++){const w=A[J]=oe?Li(A[J]):ci(A[J]);y(null,w,I,te,T,fe,re,de,oe)}},E=(A,I,te,T,fe,re,de)=>{const oe=I.el=A.el;let{patchFlag:he,dynamicChildren:J,dirs:w}=I;he|=A.patchFlag&16;const S=A.props||Ct,F=I.props||Ct;let V;if(te&&ls(te,!1),(V=F.onVnodeBeforeUpdate)&&ri(V,te,I,A),w&&as(I,A,te,"beforeUpdate"),te&&ls(te,!0),J&&(!A.dynamicChildren||A.dynamicChildren.length!==J.length)&&(he=0,de=!1,J=null),(S.innerHTML&&F.innerHTML==null||S.textContent&&F.textContent==null)&&u(oe,""),J?M(A.dynamicChildren,J,oe,te,T,_l(I,fe),re):de||$(A,I,oe,null,te,T,_l(I,fe),re,!1),he>0){if(he&16)L(oe,S,F,te,fe);else if(he&2&&S.class!==F.class&&r(oe,"class",null,F.class,fe),he&4&&r(oe,"style",S.style,F.style,fe),he&8){const ne=I.dynamicProps;for(let Z=0;Z<ne.length;Z++){const Y=ne[Z],_e=S[Y],Ae=F[Y];(Ae!==_e||Y==="value")&&r(oe,Y,_e,Ae,fe,te)}}he&1&&A.children!==I.children&&u(oe,I.children)}else!de&&J==null&&L(oe,S,F,te,fe);((V=F.onVnodeUpdated)||w)&&vn(()=>{V&&ri(V,te,I,A),w&&as(I,A,te,"updated")},T)},M=(A,I,te,T,fe,re,de)=>{for(let oe=0;oe<I.length;oe++){const he=A[oe],J=I[oe],w=he.el||Kr(he),S=w&&(he.type===Vt||!Ar(he,J)||he.shapeFlag&198)?f(w):te;y(he,J,S,null,T,fe,re,de,!0)}},L=(A,I,te,T,fe)=>{if(I!==te){if(I!==Ct)for(const re in I)!Hr(re)&&!(re in te)&&r(A,re,I[re],null,fe,T);for(const re in te){if(Hr(re))continue;const de=te[re],oe=I[re];de!==oe&&re!=="value"&&r(A,re,oe,de,fe,T)}"value"in te&&r(A,"value",I.value,te.value,fe)}},X=(A,I,te,T,fe,re,de,oe,he)=>{const J=I.el=A?A.el:a(""),w=I.anchor=A?A.anchor:a("");let{patchFlag:S,dynamicChildren:F,slotScopeIds:V}=I;V&&(oe=oe?oe.concat(V):V),A==null?(i(J,te,T),i(w,te,T),C(I.children||[],te,w,fe,re,de,oe,he)):S>0&&S&64&&F&&A.dynamicChildren&&A.dynamicChildren.length===F.length?(M(A.dynamicChildren,F,te,fe,re,de,oe),(I.key!=null||fe&&I===fe.subTree)&&Cp(A,I,!0)):$(A,I,te,w,fe,re,de,oe,he)},j=(A,I,te,T,fe,re,de,oe,he)=>{I.slotScopeIds=oe,A==null?I.shapeFlag&512?fe.ctx.activate(I,te,T,de,he):q(I,te,T,fe,re,de,he):N(A,I,he)},q=(A,I,te,T,fe,re,de)=>{const oe=A.component=Q0(A,T,fe);if(Pu(A)&&(oe.ctx.renderer=Ee),e_(oe,!1,de),oe.asyncDep){if(fe&&fe.registerDep(oe,ee,de,re),!A.el){const he=oe.subTree=hn(ni);p(null,he,I,te),A.placeholder=he.el}}else ee(oe,A,I,te,fe,re,de)},N=(A,I,te)=>{const T=I.component=A.component;if(I0(A,I,te))if(T.asyncDep&&!T.asyncResolved){I.el=A.el,I.placeholder=A.placeholder,ie(T,I,te);return}else T.next=I,T.update();else I.el=A.el,I.placeholder=A.placeholder,T.vnode=I},ee=(A,I,te,T,fe,re,de)=>{const oe=()=>{if(A.isMounted){let{next:S,bu:F,u:V,parent:ne,vnode:Z}=A;{const ye=Pp(A);if(ye){S&&(S.el=Z.el,ie(A,S,de)),ye.asyncDep.then(()=>{const Oe=()=>{A.job.flags&8||(fe&&fe.pendingBranch?vn(Oe,fe):J())};Oe.flags=48,vn(Oe,fe)});return}}let Y=S,_e;ls(A,!1),S?(S.el=Z.el,ie(A,S,de)):S=Z,F&&oa(F),(_e=S.props&&S.props.onVnodeBeforeUpdate)&&ri(_e,ne,S,Z),ls(A,!0);const Ae=Af(A),Je=A.subTree;A.subTree=Ae,y(Je,Ae,f(Je.el||Kr(Je)),Le(Je),A,fe,re),S.el=Ae.el,Y===null&&U0(A,Ae.el),V&&vn(V,fe),(_e=S.props&&S.props.onVnodeUpdated)&&vn(()=>ri(_e,ne,S,Z),fe)}else{let S;const{el:F,props:V}=I,{bm:ne,m:Z,parent:Y,root:_e,type:Ae}=A,Je=jr(I);ls(A,!1),ne&&oa(ne),!Je&&(S=V&&V.onVnodeBeforeMount)&&ri(S,Y,I),ls(A,!0);{_e.ce&&_e.ce._hasShadowRoot()&&_e.ce._injectChildStyle(Ae,A.parent?A.parent.type:void 0);const ye=A.subTree=Af(A);y(null,ye,te,T,A,fe,re),I.el=ye.el}if(Z&&vn(Z,fe),!Je&&(S=V&&V.onVnodeMounted)){const ye=I;vn(()=>ri(S,Y,ye),fe)}(I.shapeFlag&256||Y&&jr(Y.vnode)&&Y.vnode.shapeFlag&256)&&A.a&&vn(A.a,fe),A.isMounted=!0,I=te=T=null}};A.scope.on();const he=A.effect=new Hh(oe);A.scope.off();const J=A.update=he.run.bind(he),w=A.job=he.runIfDirty.bind(he);w.i=A,w.id=A.uid,he.scheduler=()=>Ru(w),ls(A,!0),J()},ie=(A,I,te)=>{I.component=A;const T=A.vnode.props;A.vnode=I,A.next=null,N0(A,I.props,T,te),k0(A,I.children,te),vi(),rp(A),xi()},$=(A,I,te,T,fe,re,de,oe,he=!1)=>{const J=A&&A.children,w=A?A.shapeFlag:0,S=I.children,{patchFlag:F,shapeFlag:V}=I;if(F>0){if(F&128){De(J,S,te,T,fe,re,de,oe,he);return}else if(F&256){ce(J,S,te,T,fe,re,de,oe,he);return}}V&8?(w&16&&Ce(J,fe,re),S!==J&&u(te,S)):w&16?V&16?De(J,S,te,T,fe,re,de,oe,he):Ce(J,fe,re,!0):(w&8&&u(te,""),V&16&&C(S,te,T,fe,re,de,oe,he))},ce=(A,I,te,T,fe,re,de,oe,he)=>{A=A||ys,I=I||ys;const J=A.length,w=I.length,S=Math.min(J,w);let F;for(F=0;F<S;F++){const V=I[F]=he?Li(I[F]):ci(I[F]);y(A[F],V,te,null,fe,re,de,oe,he)}J>w?Ce(A,fe,re,!0,!1,S):C(I,te,T,fe,re,de,oe,he,S)},De=(A,I,te,T,fe,re,de,oe,he)=>{let J=0;const w=I.length;let S=A.length-1,F=w-1;for(;J<=S&&J<=F;){const V=A[J],ne=I[J]=he?Li(I[J]):ci(I[J]);if(Ar(V,ne))y(V,ne,te,null,fe,re,de,oe,he);else break;J++}for(;J<=S&&J<=F;){const V=A[S],ne=I[F]=he?Li(I[F]):ci(I[F]);if(Ar(V,ne))y(V,ne,te,null,fe,re,de,oe,he);else break;S--,F--}if(J>S){if(J<=F){const V=F+1,ne=V<w?I[V].el:T;for(;J<=F;)y(null,I[J]=he?Li(I[J]):ci(I[J]),te,ne,fe,re,de,oe,he),J++}}else if(J>F)for(;J<=S;)qe(A[J],fe,re,!0),J++;else{const V=J,ne=J,Z=new Map;for(J=ne;J<=F;J++){const $e=I[J]=he?Li(I[J]):ci(I[J]);$e.key!=null&&Z.set($e.key,J)}let Y,_e=0;const Ae=F-ne+1;let Je=!1,ye=0;const Oe=new Array(Ae);for(J=0;J<Ae;J++)Oe[J]=0;for(J=V;J<=S;J++){const $e=A[J];if(_e>=Ae){qe($e,fe,re,!0);continue}let Ne;if($e.key!=null)Ne=Z.get($e.key);else for(Y=ne;Y<=F;Y++)if(Oe[Y-ne]===0&&Ar($e,I[Y])){Ne=Y;break}Ne===void 0?qe($e,fe,re,!0):(Oe[Ne-ne]=J+1,Ne>=ye?ye=Ne:Je=!0,y($e,I[Ne],te,null,fe,re,de,oe,he),_e++)}const Ke=Je?W0(Oe):ys;for(Y=Ke.length-1,J=Ae-1;J>=0;J--){const $e=ne+J,Ne=I[$e],dt=I[$e+1],ot=$e+1<w?dt.el||Kr(dt):T;Oe[J]===0?y(null,Ne,te,ot,fe,re,de,oe,he):Je&&(Y<0||J!==Ke[Y]?ke(Ne,te,ot,2):Y--)}}},ke=(A,I,te,T,fe=null)=>{const{el:re,type:de,transition:oe,children:he,shapeFlag:J}=A;if(J&6){ke(A.component.subTree,I,te,T);return}if(J&128){A.suspense.move(I,te,T);return}if(J&64){de.move(A,I,te,Ee);return}if(de===Vt){i(re,I,te);for(let S=0;S<he.length;S++)ke(he[S],I,te,T);i(A.anchor,I,te);return}if(de===aa){x(A,I,te);return}if(T!==2&&J&1&&oe)if(T===0)oe.persisted&&!re[ml]?i(re,I,te):(oe.beforeEnter(re),i(re,I,te),vn(()=>oe.enter(re),fe));else{const{leave:S,delayLeave:F,afterLeave:V}=oe,ne=()=>{A.ctx.isUnmounted?s(re):i(re,I,te)},Z=()=>{const Y=re._isLeaving||!!re[ml];re._isLeaving&&re[ml](!0),oe.persisted&&!Y?ne():S(re,()=>{ne(),V&&V()})};F?F(re,ne,Z):Z()}else i(re,I,te)},qe=(A,I,te,T=!1,fe=!1)=>{const{type:re,props:de,ref:oe,children:he,dynamicChildren:J,shapeFlag:w,patchFlag:S,dirs:F,cacheIndex:V,memo:ne}=A;if((S===-2||J&&J.hasOnce)&&(fe=!1),oe!=null&&(vi(),$r(oe,null,te,A,!0),xi()),V!=null&&(!A.ctx||A.ctx===I)&&(I.renderCache[V]=void 0),w&256&&I.ctx.deactivate(A))return;const Z=w&1&&F,Y=!jr(A);let _e;if(Y&&(_e=de&&de.onVnodeBeforeUnmount)&&ri(_e,I,A),w&6)be(A.component,te,T);else{if(w&128){A.suspense.unmount(te,T);return}Z&&as(A,null,I,"beforeUnmount"),w&64?A.type.remove(A,I,te,Ee,T):J&&!J.hasOnce&&(re!==Vt||S>0&&S&64)?Ce(J,I,te,!1,!0):(re===Vt&&S&384||!fe&&w&16)&&Ce(he,I,te),T&&st(A)}const Ae=ne!=null&&V==null;(Y&&(_e=de&&de.onVnodeUnmounted)||Z||Ae)&&vn(()=>{_e&&ri(_e,I,A),Z&&as(A,null,I,"unmounted"),Ae&&(A.el=null)},te)},st=A=>{const{type:I,el:te,anchor:T,transition:fe}=A,re=I===Vt;if(re&&!fe){le(te,T);return}if(I===aa){g(A),fe&&!fe.persisted&&fe.afterLeave&&fe.afterLeave();return}const de=re?gc(A):A,oe=()=>{re?f(te)&&le(te,T):s(te),fe&&!fe.persisted&&fe.afterLeave&&fe.afterLeave()};if(de&&de.shapeFlag&1&&fe&&!fe.persisted){const{leave:he,delayLeave:J}=fe,w=de.el,S=()=>he(w,oe);J?J(w,oe,S):S()}else oe()},le=(A,I)=>{let te;for(;A!==I;)te=d(A),s(A),A=te;s(I)},be=(A,I,te)=>{const{bum:T,scope:fe,job:re,subTree:de,um:oe,m:he,a:J}=A;Pf(he),Pf(J),T&&oa(T),fe.stop(),re?(re.flags|=8,qe(de,A,I,te)):de&&(de.transition=A.vnode.transition,qe(de,A,I,te)),oe&&vn(oe,I);const w=()=>{A.isUnmounted=!0};w.flags=16,vn(w,I)},Ce=(A,I,te,T=!1,fe=!1,re=0)=>{for(let de=re;de<A.length;de++)qe(A[de],I,te,T,fe)},Le=A=>{if(A.shapeFlag&6)return Le(A.component.subTree);if(A.shapeFlag&128)return A.suspense.next();const I=d(A.anchor||A.el),te=I&&I[o0];return te?d(te):I},Ye=(A,I,te)=>{const T=A&&I._vnode?void 0:A&&A.component?A.component.uid:Z0();Qg(()=>{A==null?I._vnode&&qe(I._vnode,null,null,!0):y(I._vnode||null,A,I,null,null,null,te),I._vnode=A},T)},Ee={p:y,um:qe,m:ke,r:st,mt:q,mc:C,pc:$,pbc:M,n:Le,o:n};return{render:Ye,hydrate:void 0,createApp:A0(Ye)}}function _l({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function ls({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function G0(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Cp(n,e,t=!1){const i=n.children,s=e.children;if(nt(i)&&nt(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=Li(s[r]),a.el=o.el),!t&&a.patchFlag!==-2&&Cp(o,a)),a.type===Ja&&(a.patchFlag===-1&&(a=s[r]=Li(a)),a.el=o.el),a.type===ni&&!a.el&&(a.el=o.el)}}function W0(n){const e=n.slice(),t=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=t[t.length-1],n[s]<c){e[i]=s,t.push(i);continue}for(r=0,o=t.length-1;r<o;)a=r+o>>1,n[t[a]]<c?r=a+1:o=a;c<n[t[r]]&&(r>0&&(e[i]=t[r-1]),t[r]=i)}}for(r=t.length,o=t[r-1];r-- >0;)t[r]=o,o=e[o];return t}function Pp(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Pp(e)}function Pf(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function Kr(n){if(n.placeholder)return n.placeholder;const e=n.component;if(e)return Kr(e.subTree);const t=n.suspense;return t&&t.activeBranch?Kr(t.activeBranch):null}const Dp=n=>n.__isSuspense,X0=Symbol("_deferredEnter");function q0(n,e){e&&e.pendingBranch?nt(n)?e.effects.push(...n):e.effects.push(n):Zg(n)}const Vt=Symbol.for("v-fgt"),Ja=Symbol.for("v-txt"),ni=Symbol.for("v-cmt"),aa=Symbol.for("v-stc"),Cs=[];let On=null;function Qe(n=!1){Cs.push(On=n?null:[])}function Lp(){Cs.pop(),On=Cs[Cs.length-1]||null}let oo=1;function Df(n,e=!1){oo+=n,n<0&&On&&e&&(On.hasOnce=!0)}function Ip(n){return n.dynamicChildren=oo>0?On||ys:null,Lp(),oo>0&&On&&On.push(n),n}function tt(n,e,t,i,s,r){return Ip(se(n,e,t,i,s,r,!0))}function $0(n,e,t,i,s){return Ip(hn(n,e,t,i,s,!0))}function Uu(n){return n?n.__v_isVNode===!0:!1}function Ar(n,e){return n.type===e.type&&n.key===e.key}const Up=({key:n})=>n??null,la=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?zt(n)||kt(n)||ct(n)?{i:Vn,r:n,k:e,f:!!t}:n:null);function se(n,e=null,t=null,i=0,s=null,r=n===Vt?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Up(e),ref:e&&la(e),scopeId:lp,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:Vn};return a?(Ra(l,t),r&128&&n.normalize(l)):t&&(l.shapeFlag|=zt(t)?8:16),oo>0&&!o&&On&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&On.push(l),l}const hn=j0;function j0(n,e=null,t=null,i=0,s=null,r=!1){if((!n||n===x0)&&(n=ni),Uu(n)){const a=fr(n,e,!0);return t&&Ra(a,t),oo>0&&!r&&On&&(a.shapeFlag&6?On[On.indexOf(n)]=a:On.push(a)),a.patchFlag=-2,a}if(s_(n)&&(n=n.__vccOpts),e){e=Y0(e);let{class:a,style:l}=e;a&&!zt(a)&&(e.class=mi(a)),Rt(l)&&($a(l)&&!nt(l)&&(l=Jt({},l)),e.style=ws(l))}const o=zt(n)?1:Dp(n)?128:Ya(n)?64:Rt(n)?4:ct(n)?2:0;return se(n,e,t,i,s,o,r,!0)}function Y0(n){return n?$a(n)?Jt({},n):Ep(n)?Jt({},n[zp]||n):n:null}function fr(n,e,t=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,c=e?K0(s||{},e):s,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Up(c),ref:e&&e.ref?t&&r?nt(r)?r.concat(la(e)):[r,la(e)]:la(e):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==Vt?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&fr(n.ssContent),ssFallback:n.ssFallback&&fr(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&qr(u,l.clone(u)),u}function nn(n=" ",e=0){return hn(Ja,null,n,e)}function Sc(n,e){const t=hn(aa,null,n);return t.staticCount=e,t}function fn(n="",e=!1){return e?(Qe(),$0(ni,null,n)):hn(ni,null,n)}function ci(n){return n==null||typeof n=="boolean"?hn(ni):nt(n)?hn(Vt,null,n.slice()):Uu(n)?Li(n):hn(Ja,null,String(n))}function Li(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:fr(n)}function Ra(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(nt(e))t=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),Ra(n,s()),s._c&&(s._d=!0));return}else{t=32;const s=e._;!s&&!Ep(e)?e._ctx=Vn:s===3&&Vn&&(Vn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else if(ct(e)){if(i&65){Ra(n,{default:e});return}e={default:e,_ctx:Vn},t=32}else e=String(e),i&64?(t=16,e=[nn(e)]):t=8;n.children=e,n.shapeFlag|=t}function K0(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=mi([e.class,i.class]));else if(s==="style")e.style=ws([e.style,i.style]);else if(za(s)){const r=e[s],o=i[s];o&&r!==o&&!(nt(r)&&r.includes(o))?e[s]=r?[].concat(r,o):o:o==null&&r==null&&!ka(s)&&(e[s]=o)}else s!==""&&(e[s]=i[s])}return e}function ri(n,e,t,i=null){ti(n,e,7,[t,i])}const J0=_p();let Op=0;function Z0(){return Op}function Q0(n,e,t){const i=n.type,s=(e?e.appContext:n.appContext)||J0,r={uid:Op++,vnode:n,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Bh(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:wp(i,s),emitsOptions:vp(i,s),emit:null,emitted:null,propsDefaults:Ct,inheritAttrs:i.inheritAttrs,ctx:Ct,data:Ct,props:Ct,attrs:Ct,slots:Ct,refs:Ct,setupState:Ct,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=C0.bind(null,r),n.ce&&n.ce(r),r}let Mn=null;const Np=()=>Mn||Vn;let Ca,ao;{const n=Ga(),e=(t,i)=>{let s;return(s=n[t])||(s=n[t]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};Ca=e("__VUE_INSTANCE_SETTERS__",t=>Mn=t),ao=e("__VUE_SSR_SETTERS__",t=>lo=t)}const ho=n=>{const e=Mn;return Ca(n),n.scope.on(),()=>{n.scope.off(),Ca(e)}},Lf=()=>{Mn&&Mn.scope.off(),Ca(null)};function Fp(n){return n.vnode.shapeFlag&4}let lo=!1;function e_(n,e=!1,t=!1){e&&ao(e);const{props:i,children:s}=n.vnode,r=Fp(n);O0(n,i,r,e),z0(n,s,t||e);const o=r?t_(n,e):void 0;return e&&ao(!1),o}function t_(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,y0);const{setup:i}=t;if(i){vi();const s=n.setupContext=i.length>1?i_(n):null,r=ho(n),o=fo(i,n,0,[n.props,s]),a=Ph(o);if(xi(),r(),(a||n.sp)&&!jr(n)&&dp(n),a){if(o.then(Lf,Lf),e)return o.then(l=>{ao(!0);try{If(n,l,e)}finally{ao(!1)}}).catch(l=>{ja(l,n,0,void 0,!0),n.ssrRender=(c,u)=>u("<!---->")});n.asyncDep=o}else If(n,o)}else Bp(n)}function If(n,e,t){ct(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:Rt(e)&&(n.setupState=np(e)),Bp(n)}function Bp(n,e,t){const i=n.type;n.render||(n.render=i.render||pi);{const s=ho(n);vi();try{S0(n)}finally{xi(),s()}}}const zp=Symbol(),n_={get(n,e){return dn(n,"get",""),e===zp?n:n[e]}};function i_(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,n_),slots:n.slots,emit:n.emit,expose:e}}function Za(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(np(Au(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Yr)return Yr[t](n)},has(e,t){return t in e||t in Yr}})):n.proxy}function s_(n){return ct(n)&&"__vccOpts"in n}const Oi=(n,e)=>$g(n,e,lo),r_="3.5.46";/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Mc;const Uf=typeof window<"u"&&window.trustedTypes;if(Uf)try{Mc=Uf.createPolicy("vue",{createHTML:n=>n})}catch{}const kp=Mc?n=>Mc.createHTML(n):n=>n,o_="http://www.w3.org/2000/svg",a_="http://www.w3.org/1998/Math/MathML",Di=typeof document<"u"?document:null,Of=Di&&Di.createElement("template"),l_={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const s=e==="svg"?Di.createElementNS(o_,n):e==="mathml"?Di.createElementNS(a_,n):t?Di.createElement(n,{is:t}):Di.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>Di.createTextNode(n),createComment:n=>Di.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Di.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,s,r){const o=t?t.previousSibling:e.lastChild;if(s&&(s===r||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),t),!(s===r||!(s=s.nextSibling)););else{Of.innerHTML=kp(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=Of.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},c_=Symbol("_vtc");function u_(n,e,t){const i=n[c_];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const Nf=Symbol("_vod"),f_=Symbol("_vsh"),d_=Symbol(""),h_=/(?:^|;)\s*display\s*:/;function p_(n,e,t){const i=n.style,s=zt(t);let r=!1;if(t&&!s){if(e)if(zt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&zr(i,a,"")}else for(const o in e)t[o]==null&&zr(i,o,"");for(const o in t){o==="display"&&(r=!0);const a=t[o];a!=null?g_(n,o,!zt(e)&&e?e[o]:void 0,a)||zr(i,o,a):zr(i,o,"")}}else if(s){if(e!==t){const o=i[d_];o&&(t+=";"+o),i.cssText=t,r=h_.test(t)}}else e&&n.removeAttribute("style");Nf in n&&((!s||e!==t)&&(n[Nf]=r?i.display:""),n[f_]&&(i.display="none"))}const Ao=/\s*!important$/;function zr(n,e,t){if(nt(t))t.forEach(i=>zr(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))Ao.test(t)?n.setProperty(e,t.replace(Ao,""),"important"):n.setProperty(e,t);else{const i=m_(n,e);Ao.test(t)?n.setProperty(Ns(i),t.replace(Ao,""),"important"):n[i]=t}}const Ff=["Webkit","Moz","ms"],vl={};function m_(n,e){const t=vl[e];if(t)return t;let i=Qn(e);if(i!=="filter"&&i in n)return vl[e]=i;i=Ih(i);for(let s=0;s<Ff.length;s++){const r=Ff[s]+i;if(r in n)return vl[e]=r}return e}function g_(n,e,t,i){return n.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&zt(i)&&t===i}const Bf="http://www.w3.org/1999/xlink";function zf(n,e,t,i,s,r=vg(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(Bf,e.slice(6,e.length)):n.setAttributeNS(Bf,e,t):t==null||r&&!Oh(t)?n.removeAttribute(e):n.setAttribute(e,r?"":Gn(t)?String(t):t)}function kf(n,e,t,i,s){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?kp(t):t);return}const r=n.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=Oh(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(s||e)}function ir(n,e,t,i){n.addEventListener(e,t,i)}function __(n,e,t,i){n.removeEventListener(e,t,i)}const Hf=Symbol("_vei");function v_(n,e,t,i,s=null){const r=n[Hf]||(n[Hf]={}),o=r[e];if(i&&o)o.value=i;else{const[a,l]=S_(e);if(i){const c=r[e]=b_(i,s);ir(n,a,c,l)}else o&&(__(n,a,o,l),r[e]=void 0)}}const x_=/(Once|Passive|Capture)$/,y_=/^on:?(?:Once|Passive|Capture)$/;function S_(n){let e,t;for(;(t=n.match(x_))&&!y_.test(n);)e||(e={}),n=n.slice(0,n.length-t[1].length),e[t[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Ns(n.slice(2)),e]}let xl=0;const M_=Promise.resolve(),E_=()=>xl||(M_.then(()=>xl=0),xl=Date.now());function b_(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;const s=t.value;if(nt(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const o=s.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&ti(c,e,5,a)}}else ti(s,e,5,[i])};return t.value=n,t.attached=E_(),t}const Vf=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,w_=(n,e,t,i,s,r)=>{const o=s==="svg";e==="class"?u_(n,i,o):e==="style"?p_(n,t,i):za(e)?ka(e)||v_(n,e,t,i,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):T_(n,e,i,o))?(kf(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&zf(n,e,i,o,r,e!=="value")):n._isVueCE&&(A_(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!zt(i)))?kf(n,Qn(e),i,r,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),zf(n,e,i,o))};function T_(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Vf(e)&&ct(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Vf(e)&&zt(t)?!1:e in n}function A_(n,e){const t=n._def.props;if(!t)return!1;const i=Qn(e);return Array.isArray(t)?t.some(s=>Qn(s)===i):Object.keys(t).some(s=>Qn(s)===i)}const Gf=n=>{const e=n.props["onUpdate:modelValue"]||!1;return nt(e)?t=>oa(e,t):e};function R_(n){n.target.composing=!0}function Wf(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Ro=Symbol("_assign"),Co=Symbol("_initialValue");function yl(n,e,t){return e&&(n=n.trim()),t&&(n=yu(n)),n}const Xf={created(n,{modifiers:{lazy:e,trim:t,number:i}},s){n.parentNode&&(n.type==="text"?n[Co]=n.defaultValue.replace(/[\r\n]/g,""):n.type==="textarea"&&(n[Co]=n.defaultValue.replace(/\r\n?/g,`
`))),n[Ro]=Gf(s);const r=i||s.props&&s.props.type==="number";ir(n,e?"change":"input",o=>{o.target.composing||n[Ro](yl(n.value,t,r))}),(t||r)&&ir(n,"change",()=>{n.value=yl(n.value,t,r)}),e||(ir(n,"compositionstart",R_),ir(n,"compositionend",Wf),ir(n,"change",Wf))},mounted(n,{value:e,modifiers:{trim:t,number:i}}){const s=e??"",r=n[Co];delete n[Co],r!==void 0&&(n.type==="text"||n.type==="textarea")&&n.value!==r?n[Ro](yl(n.value,t,i)):n.value=s},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:s,number:r}},o){if(n[Ro]=Gf(o),n.composing)return;const a=(r||n.type==="number")&&!/^0\d/.test(n.value)?yu(n.value):n.value,l=e??"";if(a===l)return;const c=n.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===n&&n.type!=="range"&&(i&&e===t||s&&n.value.trim()===l)||(n.value=l)}},C_=["ctrl","shift","alt","meta"],P_={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>C_.some(t=>n[`${t}Key`]&&!e.includes(t))},Jr=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=((s,...r)=>{for(let o=0;o<e.length;o++){const a=P_[e[o]];if(a&&a(s,e))return}return n(s,...r)}))},D_=Jt({patchProp:w_},l_);let qf;function L_(){return qf||(qf=H0(D_))}const I_=((...n)=>{const e=L_().createApp(...n),{mount:t}=e;return e.mount=i=>{const s=O_(i);if(!s)return;const r=e._component;!ct(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=t(s,!1,U_(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e});function U_(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function O_(n){return zt(n)?document.querySelector(n):n}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Hp;const Qa=n=>Hp=n,Vp=Symbol();function Ec(n){return n&&typeof n=="object"&&Object.prototype.toString.call(n)==="[object Object]"&&typeof n.toJSON!="function"}var Zr;(function(n){n.direct="direct",n.patchObject="patch object",n.patchFunction="patch function"})(Zr||(Zr={}));function N_(){const n=zh(!0),e=n.run(()=>sn({}));let t=[],i=[];const s=Au({install(r){Qa(s),s._a=r,r.provide(Vp,s),r.config.globalProperties.$pinia=s,i.forEach(o=>t.push(o)),i=[]},use(r){return this._a?t.push(r):i.push(r),this},_p:t,_a:null,_e:n,_s:new Map,state:e});return s}const Gp=()=>{};function $f(n,e,t,i=Gp){n.push(e);const s=()=>{const r=n.indexOf(e);r>-1&&(n.splice(r,1),i())};return!t&&kh()&&Sg(s),s}function Bs(n,...e){n.slice().forEach(t=>{t(...e)})}const F_=n=>n(),jf=Symbol(),Sl=Symbol();function bc(n,e){n instanceof Map&&e instanceof Map?e.forEach((t,i)=>n.set(i,t)):n instanceof Set&&e instanceof Set&&e.forEach(n.add,n);for(const t in e){if(!e.hasOwnProperty(t))continue;const i=e[t],s=n[t];Ec(s)&&Ec(i)&&n.hasOwnProperty(t)&&!kt(i)&&!gi(i)?n[t]=bc(s,i):n[t]=i}return n}const B_=Symbol();function z_(n){return!Ec(n)||!n.hasOwnProperty(B_)}const{assign:Yi}=Object;function k_(n){return!!(kt(n)&&n.effect)}function H_(n,e,t,i){const{state:s,actions:r,getters:o}=e,a=t.state.value[n];let l;function c(){a||(t.state.value[n]=s?s():{});const u=Gg(t.state.value[n]);return Yi(u,r,Object.keys(o||{}).reduce((f,d)=>(f[d]=Au(Oi(()=>{Qa(t);const h=t._s.get(n);return o[d].call(h,h)})),f),{}))}return l=Wp(n,c,e,t,i,!0),l}function Wp(n,e,t={},i,s,r){let o;const a=Yi({actions:{}},t),l={deep:!0};let c,u,f=[],d=[],h;const _=i.state.value[n];!r&&!_&&(i.state.value[n]={});let y;function m(C){let E;c=u=!1,typeof C=="function"?(C(i.state.value[n]),E={type:Zr.patchFunction,storeId:n,events:h}):(bc(i.state.value[n],C),E={type:Zr.patchObject,payload:C,storeId:n,events:h});const M=y=Symbol();Wr().then(()=>{y===M&&(c=!0)}),u=!0,Bs(f,E,i.state.value[n])}const p=r?function(){const{state:E}=t,M=E?E():{};this.$patch(L=>{Yi(L,M)})}:Gp;function v(){o.stop(),f=[],d=[],i._s.delete(n)}const x=(C,E="")=>{if(jf in C)return C[Sl]=E,C;const M=function(){Qa(i);const L=Array.from(arguments),X=[],j=[];function q(ie){X.push(ie)}function N(ie){j.push(ie)}Bs(d,{args:L,name:M[Sl],store:D,after:q,onError:N});let ee;try{ee=C.apply(this&&this.$id===n?this:D,L)}catch(ie){throw Bs(j,ie),ie}return ee instanceof Promise?ee.then(ie=>(Bs(X,ie),ie)).catch(ie=>(Bs(j,ie),Promise.reject(ie))):(Bs(X,ee),ee)};return M[jf]=!0,M[Sl]=E,M},g={_p:i,$id:n,$onAction:$f.bind(null,d),$patch:m,$reset:p,$subscribe(C,E={}){const M=$f(f,C,E.detached,()=>L()),L=o.run(()=>As(()=>i.state.value[n],X=>{(E.flush==="sync"?u:c)&&C({storeId:n,type:Zr.direct,events:h},X)},Yi({},l,E)));return M},$dispose:v},D=qa(g);i._s.set(n,D);const P=(i._a&&i._a.runWithContext||F_)(()=>i._e.run(()=>(o=zh()).run(()=>e({action:x}))));for(const C in P){const E=P[C];if(kt(E)&&!k_(E)||gi(E))r||(_&&z_(E)&&(kt(E)?E.value=_[C]:bc(E,_[C])),i.state.value[n][C]=E);else if(typeof E=="function"){const M=x(E,C);P[C]=M,a.actions[C]=E}}return Yi(D,P),Yi(yt(D),P),Object.defineProperty(D,"$state",{get:()=>i.state.value[n],set:C=>{m(E=>{Yi(E,C)})}}),i._p.forEach(C=>{Yi(D,o.run(()=>C({store:D,app:i._a,pinia:i,options:a})))}),_&&r&&t.hydrate&&t.hydrate(D.$state,_),c=!0,u=!0,D}/*! #__NO_SIDE_EFFECTS__ */function V_(n,e,t){let i,s;const r=typeof e=="function";i=n,s=r?t:e;function o(a,l){const c=n0();return a=a||(c?Xr(Vp,null):null),a&&Qa(a),a=Hp,a._s.has(i)||(r?Wp(i,e,s,a):H_(i,s,a)),a._s.get(i)}return o.$id=i,o}const G_={viewBox:"0 0 180 185",role:"img","aria-label":"Pip"},W_={key:0,class:"arms"},X_={key:1,class:"arms"},q_={key:2},$_={key:3},j_={key:4,class:"mouth",d:"M81 100 q9 -9 18 0",fill:"none",stroke:"#5c3d6e","stroke-width":"3.2","stroke-linecap":"round"},Y_={key:5,class:"mouth",d:"M78 91 q12 20 24 0 z",fill:"#ff6a8e",stroke:"#5c3d6e","stroke-width":"3"},K_={key:6,cx:"90",cy:"99",rx:"6",ry:"8",fill:"#5c3d6e"},J_={key:7,class:"mouth",d:"M80 93 q5 7 10 -2 q5 9 10 2",fill:"none",stroke:"#5c3d6e","stroke-width":"3.2","stroke-linecap":"round"},Z_={key:8,points:"68,36 72,12 84,26 90,6 96,26 108,12 112,36",fill:"#ffe066",stroke:"#f59e0b","stroke-width":"2.5","stroke-linejoin":"round"},Rr=Cu({__name:"Pip",props:{mood:{default:"normal"},size:{default:150},talking:{type:Boolean,default:!1}},setup(n){return(e,t)=>(Qe(),tt("div",{class:mi(["pip",[{bob:!0,talk:n.talking},`mood-${n.mood}`]]),style:ws({width:`${n.size}px`}),"aria-label":"Pip, mascote do Terminal Zero"},[(Qe(),tt("svg",G_,[t[4]||(t[4]=se("ellipse",{cx:"90",cy:"173",rx:"48",ry:"8",fill:"#5ef2ff",opacity:".25"},null,-1)),t[5]||(t[5]=se("path",{class:"tail",d:"M124 152 q32 2 30 -24 q-2 -12 -12 -8",fill:"none",stroke:"#fff5eb","stroke-width":"12","stroke-linecap":"round"},null,-1)),n.mood==="happy"||n.mood==="crown"?(Qe(),tt("g",W_,[...t[0]||(t[0]=[se("path",{d:"M58 131 C41 129 33 121 36 114 C39 108 47 111 58 122",fill:"#fff5eb",stroke:"#e2b6cf","stroke-width":"3","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),se("path",{d:"M122 131 C139 129 147 121 144 114 C141 108 133 111 122 122",fill:"#fff5eb",stroke:"#e2b6cf","stroke-width":"3","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])])):(Qe(),tt("g",X_,[...t[1]||(t[1]=[se("path",{d:"M60 127 C44 131 40 145 48 150 C54 153 60 147 62 141",fill:"#fff5eb",stroke:"#e2b6cf","stroke-width":"3","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),se("path",{d:"M120 127 C136 131 140 145 132 150 C126 153 120 147 118 141",fill:"#fff5eb",stroke:"#e2b6cf","stroke-width":"3","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])])),t[6]||(t[6]=Sc('<ellipse cx="90" cy="142" rx="36" ry="26" fill="#fff5eb" stroke="#e2b6cf" stroke-width="3"></ellipse><ellipse cx="90" cy="145" rx="22" ry="16" fill="#ffe3f1"></ellipse><g class="feet"><ellipse cx="68" cy="166" rx="12" ry="7.5" fill="#fff5eb" stroke="#e2b6cf" stroke-width="3"></ellipse><path d="M64 164 v5 M69 164 v5" stroke="#e2b6cf" stroke-width="2" stroke-linecap="round"></path><ellipse cx="112" cy="166" rx="12" ry="7.5" fill="#fff5eb" stroke="#e2b6cf" stroke-width="3"></ellipse><path d="M111 164 v5 M116 164 v5" stroke="#e2b6cf" stroke-width="2" stroke-linecap="round"></path></g><polygon points="34,62 26,16 72,38" fill="#fff5eb" stroke="#e2b6cf" stroke-width="3.5" stroke-linejoin="round"></polygon><polygon points="40,54 34,26 64,41" fill="#ff9ebb"></polygon><polygon points="146,62 154,16 108,38" fill="#fff5eb" stroke="#e2b6cf" stroke-width="3.5" stroke-linejoin="round"></polygon><polygon points="140,54 146,26 116,41" fill="#ff9ebb"></polygon><path d="M30 78 C26 46 54 32 90 32 C126 32 154 46 150 78 C158 86 154 102 142 108 C130 122 112 126 90 126 C68 126 50 122 38 108 C26 102 22 86 30 78Z" fill="#fff5eb" stroke="#e2b6cf" stroke-width="3.5"></path>',8)),n.mood!=="happy"&&n.mood!=="crown"?(Qe(),tt("g",q_,[...t[2]||(t[2]=[Sc('<g class="blink"><circle cx="64" cy="76" r="11" fill="#1e1638"></circle><circle cx="60" cy="72" r="4" fill="#fff"></circle><circle cx="116" cy="76" r="11" fill="#1e1638"></circle><circle cx="112" cy="72" r="4" fill="#fff"></circle></g>',1)])])):(Qe(),tt("g",$_,[...t[3]||(t[3]=[se("path",{d:"M52 82 q12 -17 24 0 M104 82 q12 -17 24 0",fill:"none",stroke:"#1e1638","stroke-width":"5","stroke-linecap":"round"},null,-1)])])),t[7]||(t[7]=se("ellipse",{cx:"46",cy:"88",rx:"8",ry:"5",fill:"#ff85b3",opacity:".65"},null,-1)),t[8]||(t[8]=se("ellipse",{cx:"134",cy:"88",rx:"8",ry:"5",fill:"#ff85b3",opacity:".65"},null,-1)),t[9]||(t[9]=se("polygon",{points:"85,84 95,84 90,90",fill:"#ff6ad5"},null,-1)),n.mood==="sad"?(Qe(),tt("path",j_)):n.mood==="happy"||n.mood==="crown"?(Qe(),tt("path",Y_)):n.mood==="shock"?(Qe(),tt("ellipse",K_)):(Qe(),tt("path",J_)),n.mood==="crown"?(Qe(),tt("polygon",Z_)):fn("",!0),t[10]||(t[10]=se("path",{d:"M58 121 q32 12 64 0",fill:"none",stroke:"#5ef2ff","stroke-width":"6","stroke-linecap":"round"},null,-1)),t[11]||(t[11]=se("circle",{cx:"90",cy:"131",r:"7",fill:"#ffe066",stroke:"#f59e0b","stroke-width":"2"},null,-1))]))],6))}});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ou="172",Q_=0,Yf=1,ev=2,Xp=1,qp=2,Pi=3,is=0,Cn=1,di=2,es=0,ar=1,Kf=2,Jf=3,Zf=4,tv=5,vs=100,nv=101,iv=102,sv=103,rv=104,ov=200,av=201,lv=202,cv=203,wc=204,Tc=205,uv=206,fv=207,dv=208,hv=209,pv=210,mv=211,gv=212,_v=213,vv=214,Ac=0,Rc=1,Cc=2,dr=3,Pc=4,Dc=5,Lc=6,Ic=7,$p=0,xv=1,yv=2,ts=0,Sv=1,Mv=2,Ev=3,jp=4,bv=5,wv=6,Tv=7,Yp=300,hr=301,pr=302,Uc=303,Oc=304,el=306,Ss=1e3,Ms=1001,Nc=1002,Fn=1003,Av=1004,Po=1005,hi=1006,Ml=1007,Es=1008,zi=1009,Kp=1010,Jp=1011,co=1012,Nu=1013,Ds=1014,Ni=1015,po=1016,Fu=1017,Bu=1018,mr=1020,Zp=35902,Qp=1021,em=1022,Zn=1023,tm=1024,nm=1025,lr=1026,gr=1027,im=1028,zu=1029,sm=1030,ku=1031,Hu=1033,ca=33776,ua=33777,fa=33778,da=33779,Fc=35840,Bc=35841,zc=35842,kc=35843,Hc=36196,Vc=37492,Gc=37496,Wc=37808,Xc=37809,qc=37810,$c=37811,jc=37812,Yc=37813,Kc=37814,Jc=37815,Zc=37816,Qc=37817,eu=37818,tu=37819,nu=37820,iu=37821,ha=36492,su=36494,ru=36495,rm=36283,ou=36284,au=36285,lu=36286,Rv=3200,Cv=3201,om=0,Pv=1,Zi="",Rn="srgb",_r="srgb-linear",Pa="linear",At="srgb",zs=7680,Qf=519,Dv=512,Lv=513,Iv=514,am=515,Uv=516,Ov=517,Nv=518,Fv=519,ed=35044,td="300 es",Fi=2e3,Da=2001;class yr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nd=1234567;const cr=Math.PI/180,uo=180/Math.PI;function Sr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function Vu(n,e){return(n%e+e)%e}function Bv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function zv(n,e,t){return n!==e?(t-n)/(e-n):0}function Qr(n,e,t){return(1-t)*n+t*e}function kv(n,e,t,i){return Qr(n,e,1-Math.exp(-t*i))}function Hv(n,e=1){return e-Math.abs(Vu(n,e*2)-e)}function Vv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Gv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xv(n,e){return n+Math.random()*(e-n)}function qv(n){return n*(.5-Math.random())}function $v(n){n!==void 0&&(nd=n);let e=nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jv(n){return n*cr}function Yv(n){return n*uo}function Kv(n){return(n&n-1)===0&&n!==0}function Jv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qv(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),f=r((e-i)/2),d=o((e-i)/2),h=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*_,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*_,a*c);break;case"ZYZ":n.set(l*_,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ht={DEG2RAD:cr,RAD2DEG:uo,generateUUID:Sr,clamp:pt,euclideanModulo:Vu,mapLinear:Bv,inverseLerp:zv,lerp:Qr,damp:kv,pingpong:Hv,smoothstep:Vv,smootherstep:Gv,randInt:Wv,randFloat:Xv,randFloatSpread:qv,seededRandom:$v,degToRad:jv,radToDeg:Yv,isPowerOfTwo:Kv,ceilPowerOfTwo:Jv,floorPowerOfTwo:Zv,setQuaternionFromProperEuler:Qv,normalize:_n,denormalize:sr};class We{constructor(e=0,t=0){We.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ut{constructor(e,t,i,s,r,o,a,l,c){ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],_=i[8],y=s[0],m=s[3],p=s[6],v=s[1],x=s[4],g=s[7],D=s[2],R=s[5],P=s[8];return r[0]=o*y+a*v+l*D,r[3]=o*m+a*x+l*R,r[6]=o*p+a*g+l*P,r[1]=c*y+u*v+f*D,r[4]=c*m+u*x+f*R,r[7]=c*p+u*g+f*P,r[2]=d*y+h*v+_*D,r[5]=d*m+h*x+_*R,r[8]=d*p+h*g+_*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*r,h=c*r-o*l,_=t*f+i*d+s*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=f*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=h*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(El.makeScale(e,t)),this}rotate(e){return this.premultiply(El.makeRotation(-e)),this}translate(e,t){return this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const El=new ut;function lm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function La(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ex(){const n=La("canvas");return n.style.display="block",n}const id={};function rr(n){n in id||(id[n]=!0,console.warn(n))}function tx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function nx(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ix(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const sd=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sx(){const n={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Pa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_r]:{primaries:e,whitePoint:i,transfer:Pa,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}const St=sx();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ks;class rx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ks===void 0&&(ks=La("canvas")),ks.width=e.width,ks.height=e.height;const i=ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=La("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bi(t[i]/255)*255):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ox=0;class cm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bl(s[o].image)):r.push(bl(s[o]))}else r=bl(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ax=0;class En extends yr{constructor(e=En.DEFAULT_IMAGE,t=En.DEFAULT_MAPPING,i=Ms,s=Ms,r=hi,o=Es,a=Zn,l=zi,c=En.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Sr(),this.name="",this.source=new cm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case Nc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case Nc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Yp;En.DEFAULT_ANISOTROPY=1;class Bt{constructor(e=0,t=0,i=0,s=1){Bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],_=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,g=(h+1)/2,D=(p+1)/2,R=(u+d)/4,P=(f+y)/4,C=(_+m)/4;return x>g&&x>D?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=R/i,r=P/i):g>D?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=R/s,r=C/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=P/r,s=C/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-_)*(m-_)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(f-y)/v,this.z=(d-u)/v,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lx extends yr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new En(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new cm(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ls extends lx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class um extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cx extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mo{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3];const d=r[o+0],h=r[o+1],_=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=_,e[t+3]=y;return}if(f!==y||l!==d||c!==h||u!==_){let m=1-a;const p=l*d+c*h+u*_+f*y,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const D=Math.sqrt(x),R=Math.atan2(D,p*v);m=Math.sin(m*R)/D,a=Math.sin(a*R)/D}const g=a*v;if(l=l*m+d*g,c=c*m+h*g,u=u*m+_*g,f=f*m+y*g,m===1-a){const D=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=D,c*=D,u*=D,f*=D}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],d=r[o+1],h=r[o+2],_=r[o+3];return e[t]=a*_+u*f+l*h-c*d,e[t+1]=l*_+u*d+c*f-a*h,e[t+2]=c*_+u*h+a*d-l*f,e[t+3]=u*_-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),d=l(i/2),h=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f-d*h*_;break;case"YXZ":this._x=d*u*f+c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f+d*h*_;break;case"ZXY":this._x=d*u*f-c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f-d*h*_;break;case"ZYX":this._x=d*u*f-c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f+d*h*_;break;case"YZX":this._x=d*u*f+c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f-d*h*_;break;case"XZY":this._x=d*u*f-c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f+d*h*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,i=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wl=new k,od=new mo;class go{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),Lo.subVectors(this.max,Cr),Hs.subVectors(e.a,Cr),Vs.subVectors(e.b,Cr),Gs.subVectors(e.c,Cr),Gi.subVectors(Vs,Hs),Wi.subVectors(Gs,Vs),cs.subVectors(Hs,Gs);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-cs.z,cs.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,cs.z,0,-cs.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-cs.y,cs.x,0];return!Tl(t,Hs,Vs,Gs,Lo)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,Hs,Vs,Gs,Lo))?!1:(Io.crossVectors(Gi,Wi),t=[Io.x,Io.y,Io.z],Tl(t,Hs,Vs,Gs,Lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bi=[new k,new k,new k,new k,new k,new k,new k,new k],qn=new k,Do=new go,Hs=new k,Vs=new k,Gs=new k,Gi=new k,Wi=new k,cs=new k,Cr=new k,Lo=new k,Io=new k,us=new k;function Tl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){us.fromArray(n,r);const a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),u=i.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const ux=new go,Pr=new k,Al=new k;class tl{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ux.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);const t=Pr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Al)),this.expandByPoint(Pr.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new k,Rl=new k,Uo=new k,Xi=new k,Cl=new k,Oo=new k,Pl=new k;class Gu{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Rl.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Rl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Uo),a=Xi.dot(this.direction),l=-Xi.dot(Uo),c=Xi.lengthSq(),u=Math.abs(1-o*o);let f,d,h,_;if(u>0)if(f=o*l-a,d=o*a-l,_=r*u,f>=0)if(d>=-_)if(d<=_){const y=1/u;f*=y,d*=y,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Rl).addScaledVector(Uo,d),h}intersectSphere(e,t){wi.subVectors(e.center,this.origin);const i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){Cl.subVectors(t,e),Oo.subVectors(i,e),Pl.crossVectors(Cl,Oo);let o=this.direction.dot(Pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);const l=a*this.direction.dot(Oo.crossVectors(Xi,Oo));if(l<0)return null;const c=a*this.direction.dot(Cl.cross(Xi));if(c<0||l+c>o)return null;const u=-a*Xi.dot(Pl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,i,s,r,o,a,l,c,u,f,d,h,_,y,m){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,f,d,h,_,y,m)}set(e,t,i,s,r,o,a,l,c,u,f,d,h,_,y,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=o*u,h=o*f,_=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+_*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=_+h*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,_=c*u,y=c*f;t[0]=d+y*a,t[4]=_*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-_,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,_=c*u,y=c*f;t[0]=d-y*a,t[4]=-o*f,t[8]=_+h*a,t[1]=h+_*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,h=o*f,_=a*u,y=a*f;t[0]=l*u,t[4]=_*c-h,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=h*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*c,_=a*l,y=a*c;t[0]=l*u,t[4]=y-d*f,t[8]=_*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+_,t[10]=d-y*f}else if(e.order==="XZY"){const d=o*l,h=o*c,_=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+y,t[5]=o*u,t[9]=h*f-_,t[2]=_*f-h,t[6]=a*u,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fx,e,dx)}lookAt(e,t,i){const s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),qi.crossVectors(i,Dn),qi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),qi.crossVectors(i,Dn)),qi.normalize(),No.crossVectors(Dn,qi),s[0]=qi.x,s[4]=No.x,s[8]=Dn.x,s[1]=qi.y,s[5]=No.y,s[9]=Dn.y,s[2]=qi.z,s[6]=No.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],_=i[2],y=i[6],m=i[10],p=i[14],v=i[3],x=i[7],g=i[11],D=i[15],R=s[0],P=s[4],C=s[8],E=s[12],M=s[1],L=s[5],X=s[9],j=s[13],q=s[2],N=s[6],ee=s[10],ie=s[14],$=s[3],ce=s[7],De=s[11],ke=s[15];return r[0]=o*R+a*M+l*q+c*$,r[4]=o*P+a*L+l*N+c*ce,r[8]=o*C+a*X+l*ee+c*De,r[12]=o*E+a*j+l*ie+c*ke,r[1]=u*R+f*M+d*q+h*$,r[5]=u*P+f*L+d*N+h*ce,r[9]=u*C+f*X+d*ee+h*De,r[13]=u*E+f*j+d*ie+h*ke,r[2]=_*R+y*M+m*q+p*$,r[6]=_*P+y*L+m*N+p*ce,r[10]=_*C+y*X+m*ee+p*De,r[14]=_*E+y*j+m*ie+p*ke,r[3]=v*R+x*M+g*q+D*$,r[7]=v*P+x*L+g*N+D*ce,r[11]=v*C+x*X+g*ee+D*De,r[15]=v*E+x*j+g*ie+D*ke,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],_=e[3],y=e[7],m=e[11],p=e[15];return _*(+r*l*f-s*c*f-r*a*d+i*c*d+s*a*h-i*l*h)+y*(+t*l*h-t*c*d+r*o*d-s*o*h+s*c*u-r*l*u)+m*(+t*c*f-t*a*h-r*o*f+i*o*h+r*a*u-i*c*u)+p*(-s*a*u-t*l*f+t*a*d+s*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],_=e[12],y=e[13],m=e[14],p=e[15],v=f*m*c-y*d*c+y*l*h-a*m*h-f*l*p+a*d*p,x=_*d*c-u*m*c-_*l*h+o*m*h+u*l*p-o*d*p,g=u*y*c-_*f*c+_*a*h-o*y*h-u*a*p+o*f*p,D=_*f*l-u*y*l-_*a*d+o*y*d+u*a*m-o*f*m,R=t*v+i*x+s*g+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/R;return e[0]=v*P,e[1]=(y*d*r-f*m*r-y*s*h+i*m*h+f*s*p-i*d*p)*P,e[2]=(a*m*r-y*l*r+y*s*c-i*m*c-a*s*p+i*l*p)*P,e[3]=(f*l*r-a*d*r-f*s*c+i*d*c+a*s*h-i*l*h)*P,e[4]=x*P,e[5]=(u*m*r-_*d*r+_*s*h-t*m*h-u*s*p+t*d*p)*P,e[6]=(_*l*r-o*m*r-_*s*c+t*m*c+o*s*p-t*l*p)*P,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*h+t*l*h)*P,e[8]=g*P,e[9]=(_*f*r-u*y*r-_*i*h+t*y*h+u*i*p-t*f*p)*P,e[10]=(o*y*r-_*a*r+_*i*c-t*y*c-o*i*p+t*a*p)*P,e[11]=(u*a*r-o*f*r-u*i*c+t*f*c+o*i*h-t*a*h)*P,e[12]=D*P,e[13]=(u*y*s-_*f*s+_*i*d-t*y*d-u*i*m+t*f*m)*P,e[14]=(_*a*s-o*y*s-_*i*l+t*y*l+o*i*m-t*a*m)*P,e[15]=(o*f*s-u*a*s+u*i*l-t*f*l-o*i*d+t*a*d)*P,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,d=r*c,h=r*u,_=r*f,y=o*u,m=o*f,p=a*f,v=l*c,x=l*u,g=l*f,D=i.x,R=i.y,P=i.z;return s[0]=(1-(y+p))*D,s[1]=(h+g)*D,s[2]=(_-x)*D,s[3]=0,s[4]=(h-g)*R,s[5]=(1-(d+p))*R,s[6]=(m+v)*R,s[7]=0,s[8]=(_+x)*P,s[9]=(m-v)*P,s[10]=(1-(d+y))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ws.set(s[0],s[1],s[2]).length();const o=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);const c=1/r,u=1/o,f=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Fi){const l=this.elements,c=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s);let h,_;if(a===Fi)h=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Da)h=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Fi){const l=this.elements,c=1/(t-e),u=1/(i-s),f=1/(o-r),d=(t+e)*c,h=(i+s)*u;let _,y;if(a===Fi)_=(o+r)*f,y=-2*f;else if(a===Da)_=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ws=new k,$n=new It,fx=new k(0,0,0),dx=new k(1,1,1),qi=new k,No=new k,Dn=new k,ad=new It,ld=new mo;class Si{constructor(e=0,t=0,i=0,s=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class Wu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hx=0;const cd=new k,Xs=new mo,Ti=new It,Fo=new k,Dr=new k,px=new k,mx=new mo,ud=new k(1,0,0),fd=new k(0,1,0),dd=new k(0,0,1),hd={type:"added"},gx={type:"removed"},qs={type:"childadded",child:null},Dl={type:"childremoved",child:null};class rn extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new k,t=new Si,i=new mo,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new ut}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(fd,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(fd,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fo.copy(e):Fo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Dr,Fo,this.up):Ti.lookAt(Fo,Dr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hd),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gx),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hd),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,px),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,mx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}rn.DEFAULT_UP=new k(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new k,Ai=new k,Ll=new k,Ri=new k,$s=new k,js=new k,pd=new k,Il=new k,Ul=new k,Ol=new k,Nl=new Bt,Fl=new Bt,Bl=new Bt;class Hn{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jn.subVectors(e,t),s.cross(jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){jn.subVectors(s,t),Ai.subVectors(i,t),Ll.subVectors(e,t);const o=jn.dot(jn),a=jn.dot(Ai),l=jn.dot(Ll),c=Ai.dot(Ai),u=Ai.dot(Ll),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-h-_,_,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Nl.setScalar(0),Fl.setScalar(0),Bl.setScalar(0),Nl.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,i),Bl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Fl,r.y),o.addScaledVector(Bl,r.z),o}static isFrontFacing(e,t,i,s){return jn.subVectors(i,t),Ai.subVectors(e,t),jn.cross(Ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),jn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Hn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;$s.subVectors(s,i),js.subVectors(r,i),Il.subVectors(e,i);const l=$s.dot(Il),c=js.dot(Il);if(l<=0&&c<=0)return t.copy(i);Ul.subVectors(e,s);const u=$s.dot(Ul),f=js.dot(Ul);if(u>=0&&f<=u)return t.copy(s);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector($s,o);Ol.subVectors(e,r);const h=$s.dot(Ol),_=js.dot(Ol);if(_>=0&&h<=_)return t.copy(r);const y=h*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(js,a);const m=u*_-h*f;if(m<=0&&f-u>=0&&h-_>=0)return pd.subVectors(r,s),a=(f-u)/(f-u+(h-_)),t.copy(s).addScaledVector(pd,a);const p=1/(m+y+d);return o=y*p,a=d*p,t.copy(i).addScaledVector($s,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function zl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class _t{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=St.workingColorSpace){if(e=Vu(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=zl(o,r,e+1/3),this.g=zl(o,r,e),this.b=zl(o,r,e-1/3)}return St.toWorkingColorSpace(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const i=fm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return St.fromWorkingColorSpace(un.copy(this),e),Math.round(pt(un.r*255,0,255))*65536+Math.round(pt(un.g*255,0,255))*256+Math.round(pt(un.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.fromWorkingColorSpace(un.copy(this),t);const i=un.r,s=un.g,r=un.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.fromWorkingColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Rn){St.fromWorkingColorSpace(un.copy(this),e);const t=un.r,i=un.g,s=un.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Bo);const i=Qr($i.h,Bo.h,t),s=Qr($i.s,Bo.s,t),r=Qr($i.l,Bo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new _t;_t.NAMES=fm;let _x=0;class Mr extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=ar,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Tc,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(i.blending=this.blending),this.side!==is&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Tc&&(i.blendDst=this.blendDst),this.blendEquation!==vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class In extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=$p,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xt=new k,zo=new We;class _i{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ed,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=sr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_n(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ed&&(e.usage=this.usage),e}}class dm extends _i{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class hm extends _i{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends _i{constructor(e,t,i){super(new Float32Array(e),t,i)}}let vx=0;const kn=new It,kl=new rn,Ys=new k,Ln=new go,Lr=new go,en=new k;class ln extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lm(e)?hm:dm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new go);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Ln.min,Lr.min),Ln.expandByPoint(en),en.addVectors(Ln.max,Lr.max),Ln.expandByPoint(en)):(Ln.expandByPoint(Lr.min),Ln.expandByPoint(Lr.max))}Ln.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)en.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),en.add(Ys)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _i(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new k,l[C]=new k;const c=new k,u=new k,f=new k,d=new We,h=new We,_=new We,y=new k,m=new k;function p(C,E,M){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,M),d.fromBufferAttribute(r,C),h.fromBufferAttribute(r,E),_.fromBufferAttribute(r,M),u.sub(c),f.sub(c),h.sub(d),_.sub(d);const L=1/(h.x*_.y-_.x*h.y);isFinite(L)&&(y.copy(u).multiplyScalar(_.y).addScaledVector(f,-h.y).multiplyScalar(L),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-_.x).multiplyScalar(L),a[C].add(y),a[E].add(y),a[M].add(y),l[C].add(m),l[E].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,E=v.length;C<E;++C){const M=v[C],L=M.start,X=M.count;for(let j=L,q=L+X;j<q;j+=3)p(e.getX(j+0),e.getX(j+1),e.getX(j+2))}const x=new k,g=new k,D=new k,R=new k;function P(C){D.fromBufferAttribute(s,C),R.copy(D);const E=a[C];x.copy(E),x.sub(D.multiplyScalar(D.dot(E))).normalize(),g.crossVectors(R,E);const L=g.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,E=v.length;C<E;++C){const M=v[C],L=M.start,X=M.count;for(let j=L,q=L+X;j<q;j+=3)P(e.getX(j+0)),P(e.getX(j+1)),P(e.getX(j+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _i(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,f=new k;if(e)for(let d=0,h=e.count;d<h;d+=3){const _=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,_=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?h=l[y]*a.data.stride+a.offset:h=l[y]*u;for(let p=0;p<u;p++)d[_++]=c[h++]}return new _i(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ln,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const md=new It,fs=new Gu,ko=new tl,gd=new k,Ho=new k,Vo=new k,Go=new k,Hl=new k,Wo=new k,_d=new k,Xo=new k;class et extends rn{constructor(e=new ln,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],f=r[l];u!==0&&(Hl.fromBufferAttribute(f,e),o?Wo.addScaledVector(Hl,u):Wo.addScaledVector(Hl.sub(t),u))}t.add(Wo)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(ko.containsPoint(fs.origin)===!1&&(fs.intersectSphere(ko,gd)===null||fs.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(r).invert(),fs.copy(e.ray).applyMatrix4(md),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=d.length;_<y;_++){const m=d[_],p=o[m.materialIndex],v=Math.max(m.start,h.start),x=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let g=v,D=x;g<D;g+=3){const R=a.getX(g),P=a.getX(g+1),C=a.getX(g+2);s=qo(this,p,e,i,c,u,f,R,P,C),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,h.start),y=Math.min(a.count,h.start+h.count);for(let m=_,p=y;m<p;m+=3){const v=a.getX(m),x=a.getX(m+1),g=a.getX(m+2);s=qo(this,o,e,i,c,u,f,v,x,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=d.length;_<y;_++){const m=d[_],p=o[m.materialIndex],v=Math.max(m.start,h.start),x=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let g=v,D=x;g<D;g+=3){const R=g,P=g+1,C=g+2;s=qo(this,p,e,i,c,u,f,R,P,C),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let m=_,p=y;m<p;m+=3){const v=m,x=m+1,g=m+2;s=qo(this,o,e,i,c,u,f,v,x,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function xx(n,e,t,i,s,r,o,a){let l;if(e.side===Cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===is,a),l===null)return null;Xo.copy(a),Xo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Xo);return c<t.near||c>t.far?null:{distance:c,point:Xo.clone(),object:n}}function qo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Ho),n.getVertexPosition(l,Vo),n.getVertexPosition(c,Go);const u=xx(n,e,t,i,Ho,Vo,Go,_d);if(u){const f=new k;Hn.getBarycoord(_d,Ho,Vo,Go,f),s&&(u.uv=Hn.getInterpolatedAttribute(s,a,l,c,f,new We)),r&&(u.uv1=Hn.getInterpolatedAttribute(r,a,l,c,f,new We)),o&&(u.normal=Hn.getInterpolatedAttribute(o,a,l,c,f,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new k,materialIndex:0};Hn.getNormal(Ho,Vo,Go,d.normal),u.face=d,u.barycoord=f}return u}class An extends ln{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,h=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(f,2));function _(y,m,p,v,x,g,D,R,P,C,E){const M=g/P,L=D/C,X=g/2,j=D/2,q=R/2,N=P+1,ee=C+1;let ie=0,$=0;const ce=new k;for(let De=0;De<ee;De++){const ke=De*L-j;for(let qe=0;qe<N;qe++){const st=qe*M-X;ce[y]=st*v,ce[m]=ke*x,ce[p]=q,c.push(ce.x,ce.y,ce.z),ce[y]=0,ce[m]=0,ce[p]=R>0?1:-1,u.push(ce.x,ce.y,ce.z),f.push(qe/P),f.push(1-De/C),ie+=1}}for(let De=0;De<C;De++)for(let ke=0;ke<P;ke++){const qe=d+ke+N*De,st=d+ke+N*(De+1),le=d+(ke+1)+N*(De+1),be=d+(ke+1)+N*De;l.push(qe,st,be),l.push(st,le,be),$+=6}a.addGroup(h,$,E),h+=$,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function xn(n){const e={};for(let t=0;t<n.length;t++){const i=vr(n[t]);for(const s in i)e[s]=i[s]}return e}function yx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const Sx={clone:vr,merge:xn};var Mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ss extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mx,this.fragmentShader=Ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=yx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class mm extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ji=new k,vd=new We,xd=new We;class Jn extends mm{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,vd,xd),t.subVectors(xd,vd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(cr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ks=-90,Js=1;class bx extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jn(Ks,Js,e,t);s.layers=this.layers,this.add(s);const r=new Jn(Ks,Js,e,t);r.layers=this.layers,this.add(r);const o=new Jn(Ks,Js,e,t);o.layers=this.layers,this.add(o);const a=new Jn(Ks,Js,e,t);a.layers=this.layers,this.add(a);const l=new Jn(Ks,Js,e,t);l.layers=this.layers,this.add(l);const c=new Jn(Ks,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class gm extends En{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:hr,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wx extends Ls{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new gm(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new An(5,5,5),r=new ss({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:es});r.uniforms.tEquirect.value=t;const o=new et(s,r),a=t.minFilter;return t.minFilter===Es&&(t.minFilter=hi),new bx(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class Tx extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Vl=new k,Ax=new k,Rx=new ut;class gs{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Vl.subVectors(i,t).cross(Ax.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Vl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Rx.getNormalMatrix(e),s=this.coplanarPoint(Vl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new tl,$o=new k;class Xu{constructor(e=new gs,t=new gs,i=new gs,s=new gs,r=new gs,o=new gs){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],d=s[7],h=s[8],_=s[9],y=s[10],m=s[11],p=s[12],v=s[13],x=s[14],g=s[15];if(i[0].setComponents(l-r,d-c,m-h,g-p).normalize(),i[1].setComponents(l+r,d+c,m+h,g+p).normalize(),i[2].setComponents(l+o,d+u,m+_,g+v).normalize(),i[3].setComponents(l-o,d-u,m-_,g-v).normalize(),i[4].setComponents(l-a,d-f,m-y,g-x).normalize(),t===Fi)i[5].setComponents(l+a,d+f,m+y,g+x).normalize();else if(t===Da)i[5].setComponents(a,f,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if($o.x=s.normal.x>0?e.max.x:e.min.x,$o.y=s.normal.y>0?e.max.y:e.min.y,$o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pa extends Mr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ia=new k,Ua=new k,yd=new It,Ir=new Gu,jo=new tl,Gl=new k,Sd=new k;class Cx extends rn{constructor(e=new ln,t=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ia.fromBufferAttribute(t,s-1),Ua.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ia.distanceTo(Ua);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;yd.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(yd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let y=h,m=_-1;y<m;y+=c){const p=u.getX(y),v=u.getX(y+1),x=Yo(this,e,Ir,l,p,v);x&&t.push(x)}if(this.isLineLoop){const y=u.getX(_-1),m=u.getX(h),p=Yo(this,e,Ir,l,y,m);p&&t.push(p)}}else{const h=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let y=h,m=_-1;y<m;y+=c){const p=Yo(this,e,Ir,l,y,y+1);p&&t.push(p)}if(this.isLineLoop){const y=Yo(this,e,Ir,l,_-1,h);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yo(n,e,t,i,s,r){const o=n.geometry.attributes.position;if(Ia.fromBufferAttribute(o,s),Ua.fromBufferAttribute(o,r),t.distanceSqToSegment(Ia,Ua,Gl,Sd)>i)return;Gl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Gl);if(!(l<e.near||l>e.far))return{distance:l,point:Sd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Md=new k,Ed=new k;class Yn extends Cx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Md.fromBufferAttribute(t,s),Ed.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Md.distanceTo(Ed);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bt extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Px extends En{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _m extends En{constructor(e,t,i,s,r,o,a,l,c,u=lr){if(u!==lr&&u!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===lr&&(i=Ds),i===void 0&&u===gr&&(i=mr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],d=i[s+1]-u,h=(o-u)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new We:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new k,s=[],r=[],o=[],a=new k,l=new It;for(let h=0;h<=e;h++){const _=h/e;s[h]=this.getTangentAt(_,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(pt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,_))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(pt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],h*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class qu extends Mi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new We){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Dx extends qu{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function $u(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,s(o,a,d,h)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const Ko=new k,Wl=new $u,Xl=new $u,ql=new $u;class vm extends Mi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new k){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Ko.subVectors(s[0],s[1]).add(s[0]),c=Ko);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ko),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),h),y=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),Wl.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,_,y,m),Xl.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,_,y,m),ql.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,_,y,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Xl.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),ql.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(Wl.calc(l),Xl.calc(l),ql.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bd(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Lx(n,e){const t=1-n;return t*t*e}function Ix(n,e){return 2*(1-n)*n*e}function Ux(n,e){return n*n*e}function eo(n,e,t,i){return Lx(n,e)+Ix(n,t)+Ux(n,i)}function Ox(n,e){const t=1-n;return t*t*t*e}function Nx(n,e){const t=1-n;return 3*t*t*n*e}function Fx(n,e){return 3*(1-n)*n*n*e}function Bx(n,e){return n*n*n*e}function to(n,e,t,i,s){return Ox(n,e)+Nx(n,t)+Fx(n,i)+Bx(n,s)}class xm extends Mi{constructor(e=new We,t=new We,i=new We,s=new We){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new We){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zx extends Mi{constructor(e=new k,t=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new k){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y),to(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ym extends Mi{constructor(e=new We,t=new We){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new We){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new We){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kx extends Mi{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sm extends Mi{constructor(e=new We,t=new We,i=new We){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new We){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mm extends Mi{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y),eo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Em extends Mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new We){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(bd(a,l.x,c.x,u.x,f.x),bd(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new We().fromArray(s))}return this}}var cu=Object.freeze({__proto__:null,ArcCurve:Dx,CatmullRomCurve3:vm,CubicBezierCurve:xm,CubicBezierCurve3:zx,EllipseCurve:qu,LineCurve:ym,LineCurve3:kx,QuadraticBezierCurve:Sm,QuadraticBezierCurve3:Mm,SplineCurve:Em});class Hx extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cu[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new cu[s.type]().fromJSON(s))}return this}}class Vx extends Hx{constructor(e){super(),this.type="Path",this.currentPoint=new We,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new ym(this.currentPoint.clone(),new We(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Sm(this.currentPoint.clone(),new We(e,t),new We(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new xm(this.currentPoint.clone(),new We(e,t),new We(i,s),new We(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Em(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){const c=new qu(e,t,i,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ju extends ln{constructor(e=[new We(0,-.5),new We(.5,0),new We(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,f=new k,d=new We,h=new k,_=new k,y=new k;let m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,h.x=p*1,h.y=-m,h.z=p*0,y.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,h.x=p*1,h.y=-m,h.z=p*0,_.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),l.push(h.x,h.y,h.z),y.copy(_)}for(let v=0;v<=t;v++){const x=i+v*u*s,g=Math.sin(x),D=Math.cos(x);for(let R=0;R<=e.length-1;R++){f.x=e[R].x*g,f.y=e[R].y,f.z=e[R].x*D,o.push(f.x,f.y,f.z),d.x=v/t,d.y=R/(e.length-1),a.push(d.x,d.y);const P=l[3*R+0]*g,C=l[3*R+1],E=l[3*R+0]*D;c.push(P,C,E)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){const g=x+v*e.length,D=g,R=g+e.length,P=g+e.length+1,C=g+1;r.push(D,R,C),r.push(P,C,R)}this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("uv",new vt(a,2)),this.setAttribute("normal",new vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ju(e.points,e.segments,e.phiStart,e.phiLength)}}class Yu extends ju{constructor(e=1,t=1,i=4,s=8){const r=new Vx;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new Yu(e.radius,e.length,e.capSegments,e.radialSegments)}}class Ku extends ln{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new k,u=new We;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const h=i+f/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ku(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class nl extends ln{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],d=[],h=[];let _=0;const y=[],m=i/2;let p=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(h,2));function v(){const g=new k,D=new k;let R=0;const P=(t-e)/i;for(let C=0;C<=r;C++){const E=[],M=C/r,L=M*(t-e)+e;for(let X=0;X<=s;X++){const j=X/s,q=j*l+a,N=Math.sin(q),ee=Math.cos(q);D.x=L*N,D.y=-M*i+m,D.z=L*ee,f.push(D.x,D.y,D.z),g.set(N,P,ee).normalize(),d.push(g.x,g.y,g.z),h.push(j,1-M),E.push(_++)}y.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){const M=y[E][C],L=y[E+1][C],X=y[E+1][C+1],j=y[E][C+1];(e>0||E!==0)&&(u.push(M,L,j),R+=3),(t>0||E!==r-1)&&(u.push(L,X,j),R+=3)}c.addGroup(p,R,0),p+=R}function x(g){const D=_,R=new We,P=new k;let C=0;const E=g===!0?e:t,M=g===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,m*M,0),d.push(0,M,0),h.push(.5,.5),_++;const L=_;for(let X=0;X<=s;X++){const q=X/s*l+a,N=Math.cos(q),ee=Math.sin(q);P.x=E*ee,P.y=m*M,P.z=E*N,f.push(P.x,P.y,P.z),d.push(0,M,0),R.x=N*.5+.5,R.y=ee*.5*M+.5,h.push(R.x,R.y),_++}for(let X=0;X<s;X++){const j=D+X,q=L+X;g===!0?u.push(q,q+1,j):u.push(q+1,q,j),C+=3}c.addGroup(p,C,g===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Oa extends nl{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Oa(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ju extends ln{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new k,g=new k,D=new k;for(let R=0;R<t.length;R+=3)h(t[R+0],x),h(t[R+1],g),h(t[R+2],D),l(x,g,D,v)}function l(v,x,g,D){const R=D+1,P=[];for(let C=0;C<=R;C++){P[C]=[];const E=v.clone().lerp(g,C/R),M=x.clone().lerp(g,C/R),L=R-C;for(let X=0;X<=L;X++)X===0&&C===R?P[C][X]=E:P[C][X]=E.clone().lerp(M,X/L)}for(let C=0;C<R;C++)for(let E=0;E<2*(R-C)-1;E++){const M=Math.floor(E/2);E%2===0?(d(P[C][M+1]),d(P[C+1][M]),d(P[C][M])):(d(P[C][M+1]),d(P[C+1][M+1]),d(P[C+1][M]))}}function c(v){const x=new k;for(let g=0;g<r.length;g+=3)x.x=r[g+0],x.y=r[g+1],x.z=r[g+2],x.normalize().multiplyScalar(v),r[g+0]=x.x,r[g+1]=x.y,r[g+2]=x.z}function u(){const v=new k;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const g=m(v)/2/Math.PI+.5,D=p(v)/Math.PI+.5;o.push(g,1-D)}_(),f()}function f(){for(let v=0;v<o.length;v+=6){const x=o[v+0],g=o[v+2],D=o[v+4],R=Math.max(x,g,D),P=Math.min(x,g,D);R>.9&&P<.1&&(x<.2&&(o[v+0]+=1),g<.2&&(o[v+2]+=1),D<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function h(v,x){const g=v*3;x.x=e[g+0],x.y=e[g+1],x.z=e[g+2]}function _(){const v=new k,x=new k,g=new k,D=new k,R=new We,P=new We,C=new We;for(let E=0,M=0;E<r.length;E+=9,M+=6){v.set(r[E+0],r[E+1],r[E+2]),x.set(r[E+3],r[E+4],r[E+5]),g.set(r[E+6],r[E+7],r[E+8]),R.set(o[M+0],o[M+1]),P.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),D.copy(v).add(x).add(g).divideScalar(3);const L=m(D);y(R,M+0,v,L),y(P,M+2,x,L),y(C,M+4,g,L)}}function y(v,x,g,D){D<0&&v.x===1&&(o[x]=v.x-1),g.x===0&&g.z===0&&(o[x]=D/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ju(e.vertices,e.indices,e.radius,e.details)}}const Jo=new k,Zo=new k,$l=new k,Qo=new Hn;class oi extends ln{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(cr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),d={},h=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:y,b:m,c:p}=Qo;if(y.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Qo.getNormal($l),f[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){const x=(v+1)%3,g=f[v],D=f[x],R=Qo[u[v]],P=Qo[u[x]],C=`${g}_${D}`,E=`${D}_${g}`;E in d&&d[E]?($l.dot(d[E].normal)<=r&&(h.push(R.x,R.y,R.z),h.push(P.x,P.y,P.z)),d[E]=null):C in d||(d[C]={index0:c[v],index1:c[x],normal:$l.clone()})}}for(const _ in d)if(d[_]){const{index0:y,index1:m}=d[_];Jo.fromBufferAttribute(a,y),Zo.fromBufferAttribute(a,m),h.push(Jo.x,Jo.y,Jo.z),h.push(Zo.x,Zo.y,Zo.z)}this.setAttribute("position",new vt(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Zu extends Ju{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zu(e.radius,e.detail)}}class Un extends ln{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=e/a,d=t/l,h=[],_=[],y=[],m=[];for(let p=0;p<u;p++){const v=p*d-o;for(let x=0;x<c;x++){const g=x*f-r;_.push(g,-v,0),y.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){const x=v+c*p,g=v+c*(p+1),D=v+1+c*(p+1),R=v+1+c*p;h.push(x,g,R),h.push(g,D,R)}this.setIndex(h),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qu extends ln{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let f=e;const d=(t-e)/s,h=new k,_=new We;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){const p=r+m/i*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),_.x=(h.x/t+1)/2,_.y=(h.y/t+1)/2,u.push(_.x,_.y)}f+=d}for(let y=0;y<s;y++){const m=y*(i+1);for(let p=0;p<i;p++){const v=p+m,x=v,g=v+i+1,D=v+i+2,R=v+1;a.push(x,g,R),a.push(g,D,R)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class yn extends ln{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new k,d=new k,h=[],_=[],y=[],m=[];for(let p=0;p<=i;p++){const v=[],x=p/i;let g=0;p===0&&o===0?g=.5/t:p===i&&l===Math.PI&&(g=-.5/t);for(let D=0;D<=t;D++){const R=D/t;f.x=-e*Math.cos(s+R*r)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(s+R*r)*Math.sin(o+x*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(R+g,1-x),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const x=u[p][v+1],g=u[p][v],D=u[p+1][v],R=u[p+1][v+1];(p!==0||o>0)&&h.push(x,g,R),(p!==i-1||l<Math.PI)&&h.push(g,D,R)}this.setIndex(h),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Na extends ln{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new k,f=new k,d=new k;for(let h=0;h<=i;h++)for(let _=0;_<=s;_++){const y=_/s*r,m=h/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(h/i)}for(let h=1;h<=i;h++)for(let _=1;_<=s;_++){const y=(s+1)*h+_-1,m=(s+1)*(h-1)+_-1,p=(s+1)*(h-1)+_,v=(s+1)*h+_;o.push(y,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ef extends ln{constructor(e=new Mm(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new k,l=new k,c=new We;let u=new k;const f=[],d=[],h=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(h,2));function y(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),v(),p()}function m(x){u=e.getPointAt(x/t,u);const g=o.normals[x],D=o.binormals[x];for(let R=0;R<=s;R++){const P=R/s*Math.PI*2,C=Math.sin(P),E=-Math.cos(P);l.x=E*g.x+C*D.x,l.y=E*g.y+C*D.y,l.z=E*g.z+C*D.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let g=1;g<=s;g++){const D=(s+1)*(x-1)+(g-1),R=(s+1)*x+(g-1),P=(s+1)*x+g,C=(s+1)*(x-1)+g;_.push(D,R,C),_.push(R,P,C)}}function v(){for(let x=0;x<=t;x++)for(let g=0;g<=s;g++)c.x=x/t,c.y=g/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ef(new cu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ci extends Mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=om,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gx extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wx extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class bm extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Xx extends bm{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const jl=new It,wd=new k,Td=new k;class qx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xu,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(wd),Td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Td),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class tf extends mm{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $x extends qx{constructor(){super(new tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ad extends bm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new $x}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class jx extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Yx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Rd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Rd(){return performance.now()}const Cd=new It;class Kx{constructor(e,t,i=0,s=1/0){this.ray=new Gu(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Wu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cd),this}intersectObject(e,t=!0,i=[]){return uu(e,this,i,t),i.sort(Pd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)uu(e[s],this,i,t);return i.sort(Pd),i}}function Pd(n,e){return n.distance-e.distance}function uu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)uu(r[o],e,t,!0)}}function Dd(n,e,t,i){const s=Jx(i);switch(t){case Qp:return n*e;case tm:return n*e;case nm:return n*e*2;case im:return n*e/s.components*s.byteLength;case zu:return n*e/s.components*s.byteLength;case sm:return n*e*2/s.components*s.byteLength;case ku:return n*e*2/s.components*s.byteLength;case em:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case Hu:return n*e*4/s.components*s.byteLength;case ca:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fa:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bc:case kc:return Math.max(n,16)*Math.max(e,8)/4;case Fc:case zc:return Math.max(n,8)*Math.max(e,8)/2;case Hc:case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case eu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ha:case su:case ru:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rm:case ou:return Math.ceil(n/4)*Math.ceil(e/4)*8;case au:case lu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(n){switch(n){case zi:case Kp:return{byteLength:1,components:1};case co:case Jp:case po:return{byteLength:2,components:1};case Fu:case Bu:return{byteLength:2,components:4};case Ds:case Nu:case Ni:return{byteLength:4,components:1};case Zp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ou}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ou);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zx(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((h,_)=>h.start-_.start);let d=0;for(let h=1;h<f.length;h++){const _=f[d],y=f[h];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++d,f[d]=y)}f.length=d+1;for(let h=0,_=f.length;h<_;h++){const y=f[h];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ey=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ty=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ny=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ry=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,oy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ay=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ly=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,My=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ey=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,by=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ay=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ry=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Py=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Iy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Oy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,By=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ky=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Xy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$y=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ky=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,eS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_S=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,SS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,MS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ES=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,RS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,US=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,OS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,NS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,FS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,BS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,kS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,VS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,GS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$S=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,YS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,JS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ZS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,oM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,aM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_M=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,EM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,AM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,PM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,DM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:Qx,alphahash_pars_fragment:ey,alphamap_fragment:ty,alphamap_pars_fragment:ny,alphatest_fragment:iy,alphatest_pars_fragment:sy,aomap_fragment:ry,aomap_pars_fragment:oy,batching_pars_vertex:ay,batching_vertex:ly,begin_vertex:cy,beginnormal_vertex:uy,bsdfs:fy,iridescence_fragment:dy,bumpmap_pars_fragment:hy,clipping_planes_fragment:py,clipping_planes_pars_fragment:my,clipping_planes_pars_vertex:gy,clipping_planes_vertex:_y,color_fragment:vy,color_pars_fragment:xy,color_pars_vertex:yy,color_vertex:Sy,common:My,cube_uv_reflection_fragment:Ey,defaultnormal_vertex:by,displacementmap_pars_vertex:wy,displacementmap_vertex:Ty,emissivemap_fragment:Ay,emissivemap_pars_fragment:Ry,colorspace_fragment:Cy,colorspace_pars_fragment:Py,envmap_fragment:Dy,envmap_common_pars_fragment:Ly,envmap_pars_fragment:Iy,envmap_pars_vertex:Uy,envmap_physical_pars_fragment:Xy,envmap_vertex:Oy,fog_vertex:Ny,fog_pars_vertex:Fy,fog_fragment:By,fog_pars_fragment:zy,gradientmap_pars_fragment:ky,lightmap_pars_fragment:Hy,lights_lambert_fragment:Vy,lights_lambert_pars_fragment:Gy,lights_pars_begin:Wy,lights_toon_fragment:qy,lights_toon_pars_fragment:$y,lights_phong_fragment:jy,lights_phong_pars_fragment:Yy,lights_physical_fragment:Ky,lights_physical_pars_fragment:Jy,lights_fragment_begin:Zy,lights_fragment_maps:Qy,lights_fragment_end:eS,logdepthbuf_fragment:tS,logdepthbuf_pars_fragment:nS,logdepthbuf_pars_vertex:iS,logdepthbuf_vertex:sS,map_fragment:rS,map_pars_fragment:oS,map_particle_fragment:aS,map_particle_pars_fragment:lS,metalnessmap_fragment:cS,metalnessmap_pars_fragment:uS,morphinstance_vertex:fS,morphcolor_vertex:dS,morphnormal_vertex:hS,morphtarget_pars_vertex:pS,morphtarget_vertex:mS,normal_fragment_begin:gS,normal_fragment_maps:_S,normal_pars_fragment:vS,normal_pars_vertex:xS,normal_vertex:yS,normalmap_pars_fragment:SS,clearcoat_normal_fragment_begin:MS,clearcoat_normal_fragment_maps:ES,clearcoat_pars_fragment:bS,iridescence_pars_fragment:wS,opaque_fragment:TS,packing:AS,premultiplied_alpha_fragment:RS,project_vertex:CS,dithering_fragment:PS,dithering_pars_fragment:DS,roughnessmap_fragment:LS,roughnessmap_pars_fragment:IS,shadowmap_pars_fragment:US,shadowmap_pars_vertex:OS,shadowmap_vertex:NS,shadowmask_pars_fragment:FS,skinbase_vertex:BS,skinning_pars_vertex:zS,skinning_vertex:kS,skinnormal_vertex:HS,specularmap_fragment:VS,specularmap_pars_fragment:GS,tonemapping_fragment:WS,tonemapping_pars_fragment:XS,transmission_fragment:qS,transmission_pars_fragment:$S,uv_pars_fragment:jS,uv_pars_vertex:YS,uv_vertex:KS,worldpos_vertex:JS,background_vert:ZS,background_frag:QS,backgroundCube_vert:eM,backgroundCube_frag:tM,cube_vert:nM,cube_frag:iM,depth_vert:sM,depth_frag:rM,distanceRGBA_vert:oM,distanceRGBA_frag:aM,equirect_vert:lM,equirect_frag:cM,linedashed_vert:uM,linedashed_frag:fM,meshbasic_vert:dM,meshbasic_frag:hM,meshlambert_vert:pM,meshlambert_frag:mM,meshmatcap_vert:gM,meshmatcap_frag:_M,meshnormal_vert:vM,meshnormal_frag:xM,meshphong_vert:yM,meshphong_frag:SM,meshphysical_vert:MM,meshphysical_frag:EM,meshtoon_vert:bM,meshtoon_frag:wM,points_vert:TM,points_frag:AM,shadow_vert:RM,shadow_frag:CM,sprite_vert:PM,sprite_frag:DM},Fe={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ui={basic:{uniforms:xn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:xn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new _t(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:xn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:xn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:xn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new _t(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:xn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:xn([Fe.points,Fe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:xn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:xn([Fe.common,Fe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:xn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:xn([Fe.sprite,Fe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:xn([Fe.common,Fe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:xn([Fe.lights,Fe.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ui.physical={uniforms:xn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const ea={r:0,b:0,g:0},hs=new Si,LM=new It;function IM(n,e,t,i,s,r,o){const a=new _t(0);let l=r===!0?0:1,c,u,f=null,d=0,h=null;function _(x){let g=x.isScene===!0?x.background:null;return g&&g.isTexture&&(g=(x.backgroundBlurriness>0?t:e).get(g)),g}function y(x){let g=!1;const D=_(x);D===null?p(a,l):D&&D.isColor&&(p(D,1),g=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,g){const D=_(g);D&&(D.isCubeTexture||D.mapping===el)?(u===void 0&&(u=new et(new An(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:vr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),hs.copy(g.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(LM.makeRotationFromEuler(hs)),u.material.toneMapped=St.getTransfer(D.colorSpace)!==At,(f!==D||d!==D.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=D,d=D.version,h=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new et(new Un(2,2),new ss({name:"BackgroundMaterial",uniforms:vr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=St.getTransfer(D.colorSpace)!==At,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||d!==D.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=D,d=D.version,h=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,g){x.getRGB(ea,pm(n)),i.buffers.color.setClear(ea.r,ea.g,ea.b,g,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,g=1){a.set(x),l=g,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:y,addToRenderList:m,dispose:v}}function UM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(M,L,X,j,q){let N=!1;const ee=f(j,X,L);r!==ee&&(r=ee,c(r.object)),N=h(M,j,X,q),N&&_(M,j,X,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,g(M,L,X,j),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,L,X){const j=X.wireframe===!0;let q=i[M.id];q===void 0&&(q={},i[M.id]=q);let N=q[L.id];N===void 0&&(N={},q[L.id]=N);let ee=N[j];return ee===void 0&&(ee=d(l()),N[j]=ee),ee}function d(M){const L=[],X=[],j=[];for(let q=0;q<t;q++)L[q]=0,X[q]=0,j[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:X,attributeDivisors:j,object:M,attributes:{},index:null}}function h(M,L,X,j){const q=r.attributes,N=L.attributes;let ee=0;const ie=X.getAttributes();for(const $ in ie)if(ie[$].location>=0){const De=q[$];let ke=N[$];if(ke===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ke=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ke=M.instanceColor)),De===void 0||De.attribute!==ke||ke&&De.data!==ke.data)return!0;ee++}return r.attributesNum!==ee||r.index!==j}function _(M,L,X,j){const q={},N=L.attributes;let ee=0;const ie=X.getAttributes();for(const $ in ie)if(ie[$].location>=0){let De=N[$];De===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(De=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(De=M.instanceColor));const ke={};ke.attribute=De,De&&De.data&&(ke.data=De.data),q[$]=ke,ee++}r.attributes=q,r.attributesNum=ee,r.index=j}function y(){const M=r.newAttributes;for(let L=0,X=M.length;L<X;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const X=r.newAttributes,j=r.enabledAttributes,q=r.attributeDivisors;X[M]=1,j[M]===0&&(n.enableVertexAttribArray(M),j[M]=1),q[M]!==L&&(n.vertexAttribDivisor(M,L),q[M]=L)}function v(){const M=r.newAttributes,L=r.enabledAttributes;for(let X=0,j=L.length;X<j;X++)L[X]!==M[X]&&(n.disableVertexAttribArray(X),L[X]=0)}function x(M,L,X,j,q,N,ee){ee===!0?n.vertexAttribIPointer(M,L,X,q,N):n.vertexAttribPointer(M,L,X,j,q,N)}function g(M,L,X,j){y();const q=j.attributes,N=X.getAttributes(),ee=L.defaultAttributeValues;for(const ie in N){const $=N[ie];if($.location>=0){let ce=q[ie];if(ce===void 0&&(ie==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),ie==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ce!==void 0){const De=ce.normalized,ke=ce.itemSize,qe=e.get(ce);if(qe===void 0)continue;const st=qe.buffer,le=qe.type,be=qe.bytesPerElement,Ce=le===n.INT||le===n.UNSIGNED_INT||ce.gpuType===Nu;if(ce.isInterleavedBufferAttribute){const Le=ce.data,Ye=Le.stride,Ee=ce.offset;if(Le.isInstancedInterleavedBuffer){for(let Ie=0;Ie<$.locationSize;Ie++)p($.location+Ie,Le.meshPerAttribute);M.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let Ie=0;Ie<$.locationSize;Ie++)m($.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Ie=0;Ie<$.locationSize;Ie++)x($.location+Ie,ke/$.locationSize,le,De,Ye*be,(Ee+ke/$.locationSize*Ie)*be,Ce)}else{if(ce.isInstancedBufferAttribute){for(let Le=0;Le<$.locationSize;Le++)p($.location+Le,ce.meshPerAttribute);M.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Le=0;Le<$.locationSize;Le++)m($.location+Le);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Le=0;Le<$.locationSize;Le++)x($.location+Le,ke/$.locationSize,le,De,ke*be,ke/$.locationSize*Le*be,Ce)}}else if(ee!==void 0){const De=ee[ie];if(De!==void 0)switch(De.length){case 2:n.vertexAttrib2fv($.location,De);break;case 3:n.vertexAttrib3fv($.location,De);break;case 4:n.vertexAttrib4fv($.location,De);break;default:n.vertexAttrib1fv($.location,De)}}}}v()}function D(){C();for(const M in i){const L=i[M];for(const X in L){const j=L[X];for(const q in j)u(j[q].object),delete j[q];delete L[X]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;const L=i[M.id];for(const X in L){const j=L[X];for(const q in j)u(j[q].object),delete j[q];delete L[X]}delete i[M.id]}function P(M){for(const L in i){const X=i[L];if(X[M.id]===void 0)continue;const j=X[M.id];for(const q in j)u(j[q].object),delete j[q];delete X[M.id]}}function C(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function OM(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let _=0;_<f;_++)h+=u[_];t.update(h,i,1)}function l(c,u,f,d){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let _=0;for(let y=0;y<f;y++)_+=u[y]*d[y];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function NM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Zn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const C=P===po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==zi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ni&&!C)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=_>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:D,maxSamples:R}}function FM(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new gs,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const _=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{const v=r?0:i,x=v*4;let g=p.clippingState||null;l.value=g,g=u(_,d,x,h);for(let D=0;D!==x;++D)g[D]=t[D];p.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,_){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=l.value,_!==!0||m===null){const p=h+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,g=h;x!==y;++x,g+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(m,g),m[g+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function BM(n){let e=new WeakMap;function t(o,a){return a===Uc?o.mapping=hr:a===Oc&&(o.mapping=pr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Uc||a===Oc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new wx(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const or=4,Ld=[.125,.215,.35,.446,.526,.582],xs=20,Yl=new tf,Id=new _t;let Kl=null,Jl=0,Zl=0,Ql=!1;const _s=(1+Math.sqrt(5))/2,Zs=1/_s,Ud=[new k(-_s,Zs,0),new k(_s,Zs,0),new k(-Zs,0,_s),new k(Zs,0,_s),new k(0,_s,-Zs),new k(0,_s,Zs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Od{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Kl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kl,Jl,Zl),this._renderer.xr.enabled=Ql,e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:po,format:Zn,colorSpace:_r,depthBuffer:!1},s=Nd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nd(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zM(r)),this._blurMaterial=kM(r,e,t)}return s}_compileMaterial(e){const t=new et(this._lodPlanes[0],e);this._renderer.compile(t,Yl)}_sceneToCubeUV(e,t,i,s){const a=new Jn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Id),u.toneMapping=ts,u.autoClear=!1;const h=new In({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),_=new et(new An,h);let y=!1;const m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,y=!0):(h.color.copy(Id),y=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;ta(s,v*x,p>2?x:0,x,x),u.setRenderTarget(s),y&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===hr||e.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ta(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Yl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ud[(s-r-1)%Ud.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new et(this._lodPlanes[s],c),d=c.uniforms,h=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*xs-1),y=r/_,m=isFinite(r)?1+Math.floor(u*y):xs;m>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);const p=[];let v=0;for(let P=0;P<xs;++P){const C=P/y,E=Math.exp(-C*C/2);p.push(E),P===0?v+=E:P<m&&(v+=2*E)}for(let P=0;P<p.length;P++)p[P]=p[P]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-i;const g=this._sizeLods[s],D=3*g*(s>x-or?s-x+or:0),R=4*(this._cubeSize-g);ta(t,D,R,3*g,2*g),l.setRenderTarget(t),l.render(f,Yl)}}function zM(n){const e=[],t=[],i=[];let s=n;const r=n-or+1+Ld.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-or?l=Ld[o-n+or-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,_=6,y=3,m=2,p=1,v=new Float32Array(y*_*h),x=new Float32Array(m*_*h),g=new Float32Array(p*_*h);for(let R=0;R<h;R++){const P=R%3*2/3-1,C=R>2?0:-1,E=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];v.set(E,y*_*R),x.set(d,m*_*R);const M=[R,R,R,R,R,R];g.set(M,p*_*R)}const D=new ln;D.setAttribute("position",new _i(v,y)),D.setAttribute("uv",new _i(x,m)),D.setAttribute("faceIndex",new _i(g,p)),e.push(D),s>or&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Nd(n,e,t){const i=new Ls(n,e,t);return i.texture.mapping=el,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ta(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function kM(n,e,t){const i=new Float32Array(xs),s=new k(0,1,0);return new ss({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Fd(){return new ss({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Bd(){return new ss({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function nf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function HM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Uc||l===Oc,u=l===hr||l===pr;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Od(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&s(h)?(t===null&&(t=new Od(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function VM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function GM(n,e,t,i){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];const h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const h in d)e.update(d[h],n.ARRAY_BUFFER)}function c(f){const d=[],h=f.index,_=f.attributes.position;let y=0;if(h!==null){const v=h.array;y=h.version;for(let x=0,g=v.length;x<g;x+=3){const D=v[x+0],R=v[x+1],P=v[x+2];d.push(D,R,R,P,P,D)}}else if(_!==void 0){const v=_.array;y=_.version;for(let x=0,g=v.length/3-1;x<g;x+=3){const D=x+0,R=x+1,P=x+2;d.push(D,R,R,P,P,D)}}else return;const m=new(lm(d)?hm:dm)(d,1);m.version=y;const p=r.get(f);p&&e.remove(p),r.set(f,m)}function u(f){const d=r.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function WM(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*o),t.update(h,i,1)}function c(d,h,_){_!==0&&(n.drawElementsInstanced(i,h,r,d*o,_),t.update(h,i,_))}function u(d,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,_);let m=0;for(let p=0;p<_;p++)m+=h[p];t.update(m,i,1)}function f(d,h,_,y){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,h[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,d,0,y,0,_);let p=0;for(let v=0;v<_;v++)p+=h[v]*y[v];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function XM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qM(n,e,t){const i=new WeakMap,s=new Bt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let M=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var h=M;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let g=0;_===!0&&(g=1),y===!0&&(g=2),m===!0&&(g=3);let D=a.attributes.position.count*g,R=1;D>e.maxTextureSize&&(R=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const P=new Float32Array(D*R*4*f),C=new um(P,D,R,f);C.type=Ni,C.needsUpdate=!0;const E=g*4;for(let L=0;L<f;L++){const X=p[L],j=v[L],q=x[L],N=D*R*4*L;for(let ee=0;ee<X.count;ee++){const ie=ee*E;_===!0&&(s.fromBufferAttribute(X,ee),P[N+ie+0]=s.x,P[N+ie+1]=s.y,P[N+ie+2]=s.z,P[N+ie+3]=0),y===!0&&(s.fromBufferAttribute(j,ee),P[N+ie+4]=s.x,P[N+ie+5]=s.y,P[N+ie+6]=s.z,P[N+ie+7]=0),m===!0&&(s.fromBufferAttribute(q,ee),P[N+ie+8]=s.x,P[N+ie+9]=s.y,P[N+ie+10]=s.z,P[N+ie+11]=q.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new We(D,R)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const y=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function $M(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Tm=new En,zd=new _m(1,1),Am=new um,Rm=new cx,Cm=new gm,kd=[],Hd=[],Vd=new Float32Array(16),Gd=new Float32Array(9),Wd=new Float32Array(4);function Er(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function il(n,e){let t=Hd[e];t===void 0&&(t=new Int32Array(e),Hd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function YM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function KM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function JM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function ZM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,i))return;Wd.set(i),n.uniformMatrix2fv(this.addr,!1,Wd),Qt(t,i)}}function QM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,i))return;Gd.set(i),n.uniformMatrix3fv(this.addr,!1,Gd),Qt(t,i)}}function eE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,i))return;Vd.set(i),n.uniformMatrix4fv(this.addr,!1,Vd),Qt(t,i)}}function tE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function iE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function sE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function rE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function oE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function aE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function lE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function cE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(zd.compareFunction=am,r=zd):r=Tm,t.setTexture2D(e||r,s)}function uE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rm,s)}function fE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Cm,s)}function dE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Am,s)}function hE(n){switch(n){case 5126:return jM;case 35664:return YM;case 35665:return KM;case 35666:return JM;case 35674:return ZM;case 35675:return QM;case 35676:return eE;case 5124:case 35670:return tE;case 35667:case 35671:return nE;case 35668:case 35672:return iE;case 35669:case 35673:return sE;case 5125:return rE;case 36294:return oE;case 36295:return aE;case 36296:return lE;case 35678:case 36198:case 36298:case 36306:case 35682:return cE;case 35679:case 36299:case 36307:return uE;case 35680:case 36300:case 36308:case 36293:return fE;case 36289:case 36303:case 36311:case 36292:return dE}}function pE(n,e){n.uniform1fv(this.addr,e)}function mE(n,e){const t=Er(e,this.size,2);n.uniform2fv(this.addr,t)}function gE(n,e){const t=Er(e,this.size,3);n.uniform3fv(this.addr,t)}function _E(n,e){const t=Er(e,this.size,4);n.uniform4fv(this.addr,t)}function vE(n,e){const t=Er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xE(n,e){const t=Er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function yE(n,e){const t=Er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function SE(n,e){n.uniform1iv(this.addr,e)}function ME(n,e){n.uniform2iv(this.addr,e)}function EE(n,e){n.uniform3iv(this.addr,e)}function bE(n,e){n.uniform4iv(this.addr,e)}function wE(n,e){n.uniform1uiv(this.addr,e)}function TE(n,e){n.uniform2uiv(this.addr,e)}function AE(n,e){n.uniform3uiv(this.addr,e)}function RE(n,e){n.uniform4uiv(this.addr,e)}function CE(n,e,t){const i=this.cache,s=e.length,r=il(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tm,r[o])}function PE(n,e,t){const i=this.cache,s=e.length,r=il(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rm,r[o])}function DE(n,e,t){const i=this.cache,s=e.length,r=il(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cm,r[o])}function LE(n,e,t){const i=this.cache,s=e.length,r=il(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Am,r[o])}function IE(n){switch(n){case 5126:return pE;case 35664:return mE;case 35665:return gE;case 35666:return _E;case 35674:return vE;case 35675:return xE;case 35676:return yE;case 5124:case 35670:return SE;case 35667:case 35671:return ME;case 35668:case 35672:return EE;case 35669:case 35673:return bE;case 5125:return wE;case 36294:return TE;case 36295:return AE;case 36296:return RE;case 35678:case 36198:case 36298:case 36306:case 35682:return CE;case 35679:case 36299:case 36307:return PE;case 35680:case 36300:case 36308:case 36293:return DE;case 36289:case 36303:case 36311:case 36292:return LE}}class UE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hE(t.type)}}class OE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=IE(t.type)}}class NE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const ec=/(\w+)(\])?(\[|\.)?/g;function Xd(n,e){n.seq.push(e),n.map[e.id]=e}function FE(n,e,t){const i=n.name,s=i.length;for(ec.lastIndex=0;;){const r=ec.exec(i),o=ec.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xd(t,c===void 0?new UE(a,n,e):new OE(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new NE(a),Xd(t,f)),t=f}}}class ma{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);FE(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function qd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const BE=37297;let zE=0;function kE(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const $d=new ut;function HE(n){St._getMatrix($d,St.workingColorSpace,n);const e=`mat3( ${$d.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case Pa:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+kE(n.getShaderSource(e),o)}else return s}function VE(n,e){const t=HE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function GE(n,e){let t;switch(e){case Sv:t="Linear";break;case Mv:t="Reinhard";break;case Ev:t="Cineon";break;case jp:t="ACESFilmic";break;case wv:t="AgX";break;case Tv:t="Neutral";break;case bv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const na=new k;function WE(){St.getLuminanceCoefficients(na);const n=na.x.toFixed(4),e=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function qE(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $E(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function kr(n){return n!==""}function Yd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jE=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(n){return n.replace(jE,KE)}const YE=new Map;function KE(n,e){let t=ft[e];if(t===void 0){const i=YE.get(e);if(i!==void 0)t=ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fu(t)}const JE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(n){return n.replace(JE,ZE)}function ZE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function QE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===qp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function eb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case hr:case pr:e="ENVMAP_TYPE_CUBE";break;case el:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case pr:e="ENVMAP_MODE_REFRACTION";break}return e}function nb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $p:e="ENVMAP_BLENDING_MULTIPLY";break;case xv:e="ENVMAP_BLENDING_MIX";break;case yv:e="ENVMAP_BLENDING_ADD";break}return e}function ib(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function sb(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=QE(t),c=eb(t),u=tb(t),f=nb(t),d=ib(t),h=XE(t),_=qE(r),y=s.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(kr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(m=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?ft.tonemapping_pars_fragment:"",t.toneMapping!==ts?GE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,VE("linearToOutputTexel",t.outputColorSpace),WE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),o=fu(o),o=Yd(o,t),o=Kd(o,t),a=fu(a),a=Yd(a,t),a=Kd(a,t),o=Jd(o),a=Jd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=v+m+o,g=v+p+a,D=qd(s,s.VERTEX_SHADER,x),R=qd(s,s.FRAGMENT_SHADER,g);s.attachShader(y,D),s.attachShader(y,R),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(L){if(n.debug.checkShaderErrors){const X=s.getProgramInfoLog(y).trim(),j=s.getShaderInfoLog(D).trim(),q=s.getShaderInfoLog(R).trim();let N=!0,ee=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,D,R);else{const ie=jd(s,D,"vertex"),$=jd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+ie+`
`+$)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(j===""||q==="")&&(ee=!1);ee&&(L.diagnostics={runnable:N,programLog:X,vertexShader:{log:j,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(D),s.deleteShader(R),C=new ma(s,y),E=$E(s,y)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,BE)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zE++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=D,this.fragmentShader=R,this}let rb=0;class ob{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ab(e),t.set(e,i)),i}}class ab{constructor(e){this.id=rb++,this.code=e,this.usedTimes=0}}function lb(n,e,t,i,s,r,o){const a=new Wu,l=new ob,c=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let h=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,M,L,X,j){const q=X.fog,N=j.geometry,ee=E.isMeshStandardMaterial?X.environment:null,ie=(E.isMeshStandardMaterial?t:e).get(E.envMap||ee),$=ie&&ie.mapping===el?ie.image.height:null,ce=_[E.type];E.precision!==null&&(h=s.getMaxPrecision(E.precision),h!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",h,"instead."));const De=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ke=De!==void 0?De.length:0;let qe=0;N.morphAttributes.position!==void 0&&(qe=1),N.morphAttributes.normal!==void 0&&(qe=2),N.morphAttributes.color!==void 0&&(qe=3);let st,le,be,Ce;if(ce){const Mt=ui[ce];st=Mt.vertexShader,le=Mt.fragmentShader}else st=E.vertexShader,le=E.fragmentShader,l.update(E),be=l.getVertexShaderID(E),Ce=l.getFragmentShaderID(E);const Le=n.getRenderTarget(),Ye=n.state.buffers.depth.getReversed(),Ee=j.isInstancedMesh===!0,Ie=j.isBatchedMesh===!0,A=!!E.map,I=!!E.matcap,te=!!ie,T=!!E.aoMap,fe=!!E.lightMap,re=!!E.bumpMap,de=!!E.normalMap,oe=!!E.displacementMap,he=!!E.emissiveMap,J=!!E.metalnessMap,w=!!E.roughnessMap,S=E.anisotropy>0,F=E.clearcoat>0,V=E.dispersion>0,ne=E.iridescence>0,Z=E.sheen>0,Y=E.transmission>0,_e=S&&!!E.anisotropyMap,Ae=F&&!!E.clearcoatMap,Je=F&&!!E.clearcoatNormalMap,ye=F&&!!E.clearcoatRoughnessMap,Oe=ne&&!!E.iridescenceMap,Ke=ne&&!!E.iridescenceThicknessMap,$e=Z&&!!E.sheenColorMap,Ne=Z&&!!E.sheenRoughnessMap,dt=!!E.specularMap,ot=!!E.specularColorMap,wt=!!E.specularIntensityMap,W=Y&&!!E.transmissionMap,Be=Y&&!!E.thicknessMap,ue=!!E.gradientMap,ge=!!E.alphaMap,Ve=E.alphaTest>0,He=!!E.alphaHash,lt=!!E.extensions;let Ut=ts;E.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(Ut=n.toneMapping);const Yt={shaderID:ce,shaderType:E.type,shaderName:E.name,vertexShader:st,fragmentShader:le,defines:E.defines,customVertexShaderID:be,customFragmentShaderID:Ce,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:h,batching:Ie,batchingColor:Ie&&j._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&j.instanceColor!==null,instancingMorph:Ee&&j.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:_r,alphaToCoverage:!!E.alphaToCoverage,map:A,matcap:I,envMap:te,envMapMode:te&&ie.mapping,envMapCubeUVHeight:$,aoMap:T,lightMap:fe,bumpMap:re,normalMap:de,displacementMap:d&&oe,emissiveMap:he,normalMapObjectSpace:de&&E.normalMapType===Pv,normalMapTangentSpace:de&&E.normalMapType===om,metalnessMap:J,roughnessMap:w,anisotropy:S,anisotropyMap:_e,clearcoat:F,clearcoatMap:Ae,clearcoatNormalMap:Je,clearcoatRoughnessMap:ye,dispersion:V,iridescence:ne,iridescenceMap:Oe,iridescenceThicknessMap:Ke,sheen:Z,sheenColorMap:$e,sheenRoughnessMap:Ne,specularMap:dt,specularColorMap:ot,specularIntensityMap:wt,transmission:Y,transmissionMap:W,thicknessMap:Be,gradientMap:ue,opaque:E.transparent===!1&&E.blending===ar&&E.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ve,alphaHash:He,combine:E.combine,mapUv:A&&y(E.map.channel),aoMapUv:T&&y(E.aoMap.channel),lightMapUv:fe&&y(E.lightMap.channel),bumpMapUv:re&&y(E.bumpMap.channel),normalMapUv:de&&y(E.normalMap.channel),displacementMapUv:oe&&y(E.displacementMap.channel),emissiveMapUv:he&&y(E.emissiveMap.channel),metalnessMapUv:J&&y(E.metalnessMap.channel),roughnessMapUv:w&&y(E.roughnessMap.channel),anisotropyMapUv:_e&&y(E.anisotropyMap.channel),clearcoatMapUv:Ae&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Je&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&y(E.sheenRoughnessMap.channel),specularMapUv:dt&&y(E.specularMap.channel),specularColorMapUv:ot&&y(E.specularColorMap.channel),specularIntensityMapUv:wt&&y(E.specularIntensityMap.channel),transmissionMapUv:W&&y(E.transmissionMap.channel),thicknessMapUv:Be&&y(E.thicknessMap.channel),alphaMapUv:ge&&y(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(de||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!N.attributes.uv&&(A||ge),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ye,skinning:j.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:qe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ut,decodeVideoTexture:A&&E.map.isVideoTexture===!0&&St.getTransfer(E.map.colorSpace)===At,decodeVideoTextureEmissive:he&&E.emissiveMap.isVideoTexture===!0&&St.getTransfer(E.emissiveMap.colorSpace)===At,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===di,flipSided:E.side===Cn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:lt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&E.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function p(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)M.push(L),M.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(v(M,E),x(M,E),M.push(n.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function v(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function x(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function g(E){const M=_[E.type];let L;if(M){const X=ui[M];L=Sx.clone(X.uniforms)}else L=E.uniforms;return L}function D(E,M){let L;for(let X=0,j=u.length;X<j;X++){const q=u[X];if(q.cacheKey===M){L=q,++L.usedTimes;break}}return L===void 0&&(L=new sb(n,M,E,r),u.push(L)),L}function R(E){if(--E.usedTimes===0){const M=u.indexOf(E);u[M]=u[u.length-1],u.pop(),E.destroy()}}function P(E){l.remove(E)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:g,acquireProgram:D,releaseProgram:R,releaseShaderCache:P,programs:u,dispose:C}}function cb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ub(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function eh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,d,h,_,y,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:_,renderOrder:f.renderOrder,z:y,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=y,p.group=m),e++,p}function a(f,d,h,_,y,m){const p=o(f,d,h,_,y,m);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):t.push(p)}function l(f,d,h,_,y,m){const p=o(f,d,h,_,y,m);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||ub),i.length>1&&i.sort(d||Qd),s.length>1&&s.sort(d||Qd)}function u(){for(let f=e,d=n.length;f<d;f++){const h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function fb(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new eh,n.set(i,[o])):s>=r.length?(o=new eh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function db(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new _t};break;case"SpotLight":t={position:new k,direction:new k,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function hb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let pb=0;function mb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gb(n){const e=new db,t=hb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);const s=new k,r=new It,o=new It;function a(c){let u=0,f=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let h=0,_=0,y=0,m=0,p=0,v=0,x=0,g=0,D=0,R=0,P=0;c.sort(mb);for(let E=0,M=c.length;E<M;E++){const L=c[E],X=L.color,j=L.intensity,q=L.distance,N=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=X.r*j,f+=X.g*j,d+=X.b*j;else if(L.isLightProbe){for(let ee=0;ee<9;ee++)i.probe[ee].addScaledVector(L.sh.coefficients[ee],j);P++}else if(L.isDirectionalLight){const ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ie=L.shadow,$=t.get(L);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,i.directionalShadow[h]=$,i.directionalShadowMap[h]=N,i.directionalShadowMatrix[h]=L.shadow.matrix,v++}i.directional[h]=ee,h++}else if(L.isSpotLight){const ee=e.get(L);ee.position.setFromMatrixPosition(L.matrixWorld),ee.color.copy(X).multiplyScalar(j),ee.distance=q,ee.coneCos=Math.cos(L.angle),ee.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ee.decay=L.decay,i.spot[y]=ee;const ie=L.shadow;if(L.map&&(i.spotLightMap[D]=L.map,D++,ie.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[y]=ie.matrix,L.castShadow){const $=t.get(L);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=N,g++}y++}else if(L.isRectAreaLight){const ee=e.get(L);ee.color.copy(X).multiplyScalar(j),ee.halfWidth.set(L.width*.5,0,0),ee.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=ee,m++}else if(L.isPointLight){const ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),ee.distance=L.distance,ee.decay=L.decay,L.castShadow){const ie=L.shadow,$=t.get(L);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,$.shadowCameraNear=ie.camera.near,$.shadowCameraFar=ie.camera.far,i.pointShadow[_]=$,i.pointShadowMap[_]=N,i.pointShadowMatrix[_]=L.shadow.matrix,x++}i.point[_]=ee,_++}else if(L.isHemisphereLight){const ee=e.get(L);ee.skyColor.copy(L.color).multiplyScalar(j),ee.groundColor.copy(L.groundColor).multiplyScalar(j),i.hemi[p]=ee,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==h||C.pointLength!==_||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==x||C.numSpotShadows!==g||C.numSpotMaps!==D||C.numLightProbes!==P)&&(i.directional.length=h,i.spot.length=y,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=g+D-R,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,C.directionalLength=h,C.pointLength=_,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=x,C.numSpotShadows=g,C.numSpotMaps=D,C.numLightProbes=P,i.version=pb++)}function l(c,u){let f=0,d=0,h=0,_=0,y=0;const m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const x=c[p];if(x.isDirectionalLight){const g=i.directional[f];g.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),f++}else if(x.isSpotLight){const g=i.spot[h];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),h++}else if(x.isRectAreaLight){const g=i.rectArea[_];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),g.halfWidth.set(x.width*.5,0,0),g.halfHeight.set(0,x.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const g=i.point[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const g=i.hemi[y];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function th(n){const e=new gb(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _b(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new th(n),e.set(s,[a])):r>=o.length?(a=new th(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function yb(n,e,t){let i=new Xu;const s=new We,r=new We,o=new Bt,a=new Gx({depthPacking:Cv}),l=new Wx,c={},u=t.maxTextureSize,f={[is]:Cn,[Cn]:is,[di]:di},d=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:vb,fragmentShader:xb}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const _=new ln;_.setAttribute("position",new _i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new et(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xp;let p=this.type;this.render=function(R,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const E=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),X=n.state;X.setBlending(es),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const j=p!==Pi&&this.type===Pi,q=p===Pi&&this.type!==Pi;for(let N=0,ee=R.length;N<ee;N++){const ie=R[N],$=ie.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const ce=$.getFrameExtents();if(s.multiply(ce),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,$.mapSize.y=r.y)),$.map===null||j===!0||q===!0){const ke=this.type!==Pi?{minFilter:Fn,magFilter:Fn}:{};$.map!==null&&$.map.dispose(),$.map=new Ls(s.x,s.y,ke),$.map.texture.name=ie.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const De=$.getViewportCount();for(let ke=0;ke<De;ke++){const qe=$.getViewport(ke);o.set(r.x*qe.x,r.y*qe.y,r.x*qe.z,r.y*qe.w),X.viewport(o),$.updateMatrices(ie,ke),i=$.getFrustum(),g(P,C,$.camera,ie,this.type)}$.isPointLightShadow!==!0&&this.type===Pi&&v($,C),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,M,L)};function v(R,P){const C=e.update(y);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ls(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(P,null,C,d,y,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(P,null,C,h,y,null)}function x(R,P,C,E){let M=null;const L=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)M=L;else if(M=C.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const X=M.uuid,j=P.uuid;let q=c[X];q===void 0&&(q={},c[X]=q);let N=q[j];N===void 0&&(N=M.clone(),q[j]=N,P.addEventListener("dispose",D)),M=N}if(M.visible=P.visible,M.wireframe=P.wireframe,E===Pi?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:f[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const X=n.properties.get(M);X.light=C}return M}function g(R,P,C,E,M){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Pi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);const j=e.update(R),q=R.material;if(Array.isArray(q)){const N=j.groups;for(let ee=0,ie=N.length;ee<ie;ee++){const $=N[ee],ce=q[$.materialIndex];if(ce&&ce.visible){const De=x(R,ce,E,M);R.onBeforeShadow(n,R,P,C,j,De,$),n.renderBufferDirect(C,null,j,De,R,$),R.onAfterShadow(n,R,P,C,j,De,$)}}}else if(q.visible){const N=x(R,q,E,M);R.onBeforeShadow(n,R,P,C,j,N,null),n.renderBufferDirect(C,null,j,N,R,null),R.onAfterShadow(n,R,P,C,j,N,null)}}const X=R.children;for(let j=0,q=X.length;j<q;j++)g(X[j],P,C,E,M)}function D(R){R.target.removeEventListener("dispose",D);for(const C in c){const E=c[C],M=R.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const Sb={[Ac]:Rc,[Cc]:Lc,[Pc]:Ic,[dr]:Dc,[Rc]:Ac,[Lc]:Cc,[Ic]:Pc,[Dc]:dr};function Mb(n,e){function t(){let W=!1;const Be=new Bt;let ue=null;const ge=new Bt(0,0,0,0);return{setMask:function(Ve){ue!==Ve&&!W&&(n.colorMask(Ve,Ve,Ve,Ve),ue=Ve)},setLocked:function(Ve){W=Ve},setClear:function(Ve,He,lt,Ut,Yt){Yt===!0&&(Ve*=Ut,He*=Ut,lt*=Ut),Be.set(Ve,He,lt,Ut),ge.equals(Be)===!1&&(n.clearColor(Ve,He,lt,Ut),ge.copy(Be))},reset:function(){W=!1,ue=null,ge.set(-1,0,0,0)}}}function i(){let W=!1,Be=!1,ue=null,ge=null,Ve=null;return{setReversed:function(He){if(Be!==He){const lt=e.get("EXT_clip_control");Be?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT);const Ut=Ve;Ve=null,this.setClear(Ut)}Be=He},getReversed:function(){return Be},setTest:function(He){He?Le(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(He){ue!==He&&!W&&(n.depthMask(He),ue=He)},setFunc:function(He){if(Be&&(He=Sb[He]),ge!==He){switch(He){case Ac:n.depthFunc(n.NEVER);break;case Rc:n.depthFunc(n.ALWAYS);break;case Cc:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case Dc:n.depthFunc(n.GEQUAL);break;case Lc:n.depthFunc(n.GREATER);break;case Ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=He}},setLocked:function(He){W=He},setClear:function(He){Ve!==He&&(Be&&(He=1-He),n.clearDepth(He),Ve=He)},reset:function(){W=!1,ue=null,ge=null,Ve=null,Be=!1}}}function s(){let W=!1,Be=null,ue=null,ge=null,Ve=null,He=null,lt=null,Ut=null,Yt=null;return{setTest:function(Mt){W||(Mt?Le(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(Mt){Be!==Mt&&!W&&(n.stencilMask(Mt),Be=Mt)},setFunc:function(Mt,bn,Bn){(ue!==Mt||ge!==bn||Ve!==Bn)&&(n.stencilFunc(Mt,bn,Bn),ue=Mt,ge=bn,Ve=Bn)},setOp:function(Mt,bn,Bn){(He!==Mt||lt!==bn||Ut!==Bn)&&(n.stencilOp(Mt,bn,Bn),He=Mt,lt=bn,Ut=Bn)},setLocked:function(Mt){W=Mt},setClear:function(Mt){Yt!==Mt&&(n.clearStencil(Mt),Yt=Mt)},reset:function(){W=!1,Be=null,ue=null,ge=null,Ve=null,He=null,lt=null,Ut=null,Yt=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,h=[],_=null,y=!1,m=null,p=null,v=null,x=null,g=null,D=null,R=null,P=new _t(0,0,0),C=0,E=!1,M=null,L=null,X=null,j=null,q=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ee=!1,ie=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec($)[1]),ee=ie>=1):$.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),ee=ie>=2);let ce=null,De={};const ke=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),st=new Bt().fromArray(ke),le=new Bt().fromArray(qe);function be(W,Be,ue,ge){const Ve=new Uint8Array(4),He=n.createTexture();n.bindTexture(W,He),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<ue;lt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Be,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Ve):n.texImage2D(Be+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ve);return He}const Ce={};Ce[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Le(n.DEPTH_TEST),o.setFunc(dr),re(!1),de(Yf),Le(n.CULL_FACE),T(es);function Le(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function Ye(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function Ee(W,Be){return f[W]!==Be?(n.bindFramebuffer(W,Be),f[W]=Be,W===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Be),W===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Be),!0):!1}function Ie(W,Be){let ue=h,ge=!1;if(W){ue=d.get(Be),ue===void 0&&(ue=[],d.set(Be,ue));const Ve=W.textures;if(ue.length!==Ve.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let He=0,lt=Ve.length;He<lt;He++)ue[He]=n.COLOR_ATTACHMENT0+He;ue.length=Ve.length,ge=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,ge=!0);ge&&n.drawBuffers(ue)}function A(W){return _!==W?(n.useProgram(W),_=W,!0):!1}const I={[vs]:n.FUNC_ADD,[nv]:n.FUNC_SUBTRACT,[iv]:n.FUNC_REVERSE_SUBTRACT};I[sv]=n.MIN,I[rv]=n.MAX;const te={[ov]:n.ZERO,[av]:n.ONE,[lv]:n.SRC_COLOR,[wc]:n.SRC_ALPHA,[pv]:n.SRC_ALPHA_SATURATE,[dv]:n.DST_COLOR,[uv]:n.DST_ALPHA,[cv]:n.ONE_MINUS_SRC_COLOR,[Tc]:n.ONE_MINUS_SRC_ALPHA,[hv]:n.ONE_MINUS_DST_COLOR,[fv]:n.ONE_MINUS_DST_ALPHA,[mv]:n.CONSTANT_COLOR,[gv]:n.ONE_MINUS_CONSTANT_COLOR,[_v]:n.CONSTANT_ALPHA,[vv]:n.ONE_MINUS_CONSTANT_ALPHA};function T(W,Be,ue,ge,Ve,He,lt,Ut,Yt,Mt){if(W===es){y===!0&&(Ye(n.BLEND),y=!1);return}if(y===!1&&(Le(n.BLEND),y=!0),W!==tv){if(W!==m||Mt!==E){if((p!==vs||g!==vs)&&(n.blendEquation(n.FUNC_ADD),p=vs,g=vs),Mt)switch(W){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kf:n.blendFunc(n.ONE,n.ONE);break;case Jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kf:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}v=null,x=null,D=null,R=null,P.set(0,0,0),C=0,m=W,E=Mt}return}Ve=Ve||Be,He=He||ue,lt=lt||ge,(Be!==p||Ve!==g)&&(n.blendEquationSeparate(I[Be],I[Ve]),p=Be,g=Ve),(ue!==v||ge!==x||He!==D||lt!==R)&&(n.blendFuncSeparate(te[ue],te[ge],te[He],te[lt]),v=ue,x=ge,D=He,R=lt),(Ut.equals(P)===!1||Yt!==C)&&(n.blendColor(Ut.r,Ut.g,Ut.b,Yt),P.copy(Ut),C=Yt),m=W,E=!1}function fe(W,Be){W.side===di?Ye(n.CULL_FACE):Le(n.CULL_FACE);let ue=W.side===Cn;Be&&(ue=!ue),re(ue),W.blending===ar&&W.transparent===!1?T(es):T(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const ge=W.stencilWrite;a.setTest(ge),ge&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),he(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Le(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(W){M!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),M=W)}function de(W){W!==Q_?(Le(n.CULL_FACE),W!==L&&(W===Yf?n.cullFace(n.BACK):W===ev?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),L=W}function oe(W){W!==X&&(ee&&n.lineWidth(W),X=W)}function he(W,Be,ue){W?(Le(n.POLYGON_OFFSET_FILL),(j!==Be||q!==ue)&&(n.polygonOffset(Be,ue),j=Be,q=ue)):Ye(n.POLYGON_OFFSET_FILL)}function J(W){W?Le(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function w(W){W===void 0&&(W=n.TEXTURE0+N-1),ce!==W&&(n.activeTexture(W),ce=W)}function S(W,Be,ue){ue===void 0&&(ce===null?ue=n.TEXTURE0+N-1:ue=ce);let ge=De[ue];ge===void 0&&(ge={type:void 0,texture:void 0},De[ue]=ge),(ge.type!==W||ge.texture!==Be)&&(ce!==ue&&(n.activeTexture(ue),ce=ue),n.bindTexture(W,Be||Ce[W]),ge.type=W,ge.texture=Be)}function F(){const W=De[ce];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function V(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ne(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Y(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Je(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Oe(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ke(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $e(W){st.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),st.copy(W))}function Ne(W){le.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),le.copy(W))}function dt(W,Be){let ue=c.get(Be);ue===void 0&&(ue=new WeakMap,c.set(Be,ue));let ge=ue.get(W);ge===void 0&&(ge=n.getUniformBlockIndex(Be,W.name),ue.set(W,ge))}function ot(W,Be){const ge=c.get(Be).get(W);l.get(Be)!==ge&&(n.uniformBlockBinding(Be,ge,W.__bindingPointIndex),l.set(Be,ge))}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ce=null,De={},f={},d=new WeakMap,h=[],_=null,y=!1,m=null,p=null,v=null,x=null,g=null,D=null,R=null,P=new _t(0,0,0),C=0,E=!1,M=null,L=null,X=null,j=null,q=null,st.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Le,disable:Ye,bindFramebuffer:Ee,drawBuffers:Ie,useProgram:A,setBlending:T,setMaterial:fe,setFlipSided:re,setCullFace:de,setLineWidth:oe,setPolygonOffset:he,setScissorTest:J,activeTexture:w,bindTexture:S,unbindTexture:F,compressedTexImage2D:V,compressedTexImage3D:ne,texImage2D:Oe,texImage3D:Ke,updateUBOMapping:dt,uniformBlockBinding:ot,texStorage2D:Je,texStorage3D:ye,texSubImage2D:Z,texSubImage3D:Y,compressedTexSubImage2D:_e,compressedTexSubImage3D:Ae,scissor:$e,viewport:Ne,reset:wt}}function Eb(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,S){return h?new OffscreenCanvas(w,S):La("canvas")}function y(w,S,F){let V=1;const ne=J(w);if((ne.width>F||ne.height>F)&&(V=F/Math.max(ne.width,ne.height)),V<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Z=Math.floor(V*ne.width),Y=Math.floor(V*ne.height);f===void 0&&(f=_(Z,Y));const _e=S?_(Z,Y):f;return _e.width=Z,_e.height=Y,_e.getContext("2d").drawImage(w,0,0,Z,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Z+"x"+Y+")."),_e}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(w,S,F,V,ne=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=S;if(S===n.RED&&(F===n.FLOAT&&(Z=n.R32F),F===n.HALF_FLOAT&&(Z=n.R16F),F===n.UNSIGNED_BYTE&&(Z=n.R8)),S===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.R8UI),F===n.UNSIGNED_SHORT&&(Z=n.R16UI),F===n.UNSIGNED_INT&&(Z=n.R32UI),F===n.BYTE&&(Z=n.R8I),F===n.SHORT&&(Z=n.R16I),F===n.INT&&(Z=n.R32I)),S===n.RG&&(F===n.FLOAT&&(Z=n.RG32F),F===n.HALF_FLOAT&&(Z=n.RG16F),F===n.UNSIGNED_BYTE&&(Z=n.RG8)),S===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.RG8UI),F===n.UNSIGNED_SHORT&&(Z=n.RG16UI),F===n.UNSIGNED_INT&&(Z=n.RG32UI),F===n.BYTE&&(Z=n.RG8I),F===n.SHORT&&(Z=n.RG16I),F===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),F===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),F===n.UNSIGNED_INT&&(Z=n.RGB32UI),F===n.BYTE&&(Z=n.RGB8I),F===n.SHORT&&(Z=n.RGB16I),F===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),F===n.UNSIGNED_INT&&(Z=n.RGBA32UI),F===n.BYTE&&(Z=n.RGBA8I),F===n.SHORT&&(Z=n.RGBA16I),F===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),S===n.RGBA){const Y=ne?Pa:St.getTransfer(V);F===n.FLOAT&&(Z=n.RGBA32F),F===n.HALF_FLOAT&&(Z=n.RGBA16F),F===n.UNSIGNED_BYTE&&(Z=Y===At?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function g(w,S){let F;return w?S===null||S===Ds||S===mr?F=n.DEPTH24_STENCIL8:S===Ni?F=n.DEPTH32F_STENCIL8:S===co&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ds||S===mr?F=n.DEPTH_COMPONENT24:S===Ni?F=n.DEPTH_COMPONENT32F:S===co&&(F=n.DEPTH_COMPONENT16),F}function D(w,S){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Fn&&w.minFilter!==hi?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function R(w){const S=w.target;S.removeEventListener("dispose",R),C(S),S.isVideoTexture&&u.delete(S)}function P(w){const S=w.target;S.removeEventListener("dispose",P),M(S)}function C(w){const S=i.get(w);if(S.__webglInit===void 0)return;const F=w.source,V=d.get(F);if(V){const ne=V[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&E(w),Object.keys(V).length===0&&d.delete(F)}i.remove(w)}function E(w){const S=i.get(w);n.deleteTexture(S.__webglTexture);const F=w.source,V=d.get(F);delete V[S.__cacheKey],o.memory.textures--}function M(w){const S=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(S.__webglFramebuffer[V]))for(let ne=0;ne<S.__webglFramebuffer[V].length;ne++)n.deleteFramebuffer(S.__webglFramebuffer[V][ne]);else n.deleteFramebuffer(S.__webglFramebuffer[V]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[V])}else{if(Array.isArray(S.__webglFramebuffer))for(let V=0;V<S.__webglFramebuffer.length;V++)n.deleteFramebuffer(S.__webglFramebuffer[V]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let V=0;V<S.__webglColorRenderbuffer.length;V++)S.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[V]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const F=w.textures;for(let V=0,ne=F.length;V<ne;V++){const Z=i.get(F[V]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(F[V])}i.remove(w)}let L=0;function X(){L=0}function j(){const w=L;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),L+=1,w}function q(w){const S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function N(w,S){const F=i.get(w);if(w.isVideoTexture&&oe(w),w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){const V=w.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(F,w,S);return}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+S)}function ee(w,S){const F=i.get(w);if(w.version>0&&F.__version!==w.version){le(F,w,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+S)}function ie(w,S){const F=i.get(w);if(w.version>0&&F.__version!==w.version){le(F,w,S);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+S)}function $(w,S){const F=i.get(w);if(w.version>0&&F.__version!==w.version){be(F,w,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+S)}const ce={[Ss]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[Nc]:n.MIRRORED_REPEAT},De={[Fn]:n.NEAREST,[Av]:n.NEAREST_MIPMAP_NEAREST,[Po]:n.NEAREST_MIPMAP_LINEAR,[hi]:n.LINEAR,[Ml]:n.LINEAR_MIPMAP_NEAREST,[Es]:n.LINEAR_MIPMAP_LINEAR},ke={[Dv]:n.NEVER,[Fv]:n.ALWAYS,[Lv]:n.LESS,[am]:n.LEQUAL,[Iv]:n.EQUAL,[Nv]:n.GEQUAL,[Uv]:n.GREATER,[Ov]:n.NOTEQUAL};function qe(w,S){if(S.type===Ni&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===hi||S.magFilter===Ml||S.magFilter===Po||S.magFilter===Es||S.minFilter===hi||S.minFilter===Ml||S.minFilter===Po||S.minFilter===Es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ce[S.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ce[S.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ce[S.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,De[S.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,De[S.minFilter]),S.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ke[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Fn||S.minFilter!==Po&&S.minFilter!==Es||S.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function st(w,S){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",R));const V=S.source;let ne=d.get(V);ne===void 0&&(ne={},d.set(V,ne));const Z=q(S);if(Z!==w.__cacheKey){ne[Z]===void 0&&(ne[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ne[Z].usedTimes++;const Y=ne[w.__cacheKey];Y!==void 0&&(ne[w.__cacheKey].usedTimes--,Y.usedTimes===0&&E(S)),w.__cacheKey=Z,w.__webglTexture=ne[Z].texture}return F}function le(w,S,F){let V=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(V=n.TEXTURE_3D);const ne=st(w,S),Z=S.source;t.bindTexture(V,w.__webglTexture,n.TEXTURE0+F);const Y=i.get(Z);if(Z.version!==Y.__version||ne===!0){t.activeTexture(n.TEXTURE0+F);const _e=St.getPrimaries(St.workingColorSpace),Ae=S.colorSpace===Zi?null:St.getPrimaries(S.colorSpace),Je=S.colorSpace===Zi||_e===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let ye=y(S.image,!1,s.maxTextureSize);ye=he(S,ye);const Oe=r.convert(S.format,S.colorSpace),Ke=r.convert(S.type);let $e=x(S.internalFormat,Oe,Ke,S.colorSpace,S.isVideoTexture);qe(V,S);let Ne;const dt=S.mipmaps,ot=S.isVideoTexture!==!0,wt=Y.__version===void 0||ne===!0,W=Z.dataReady,Be=D(S,ye);if(S.isDepthTexture)$e=g(S.format===gr,S.type),wt&&(ot?t.texStorage2D(n.TEXTURE_2D,1,$e,ye.width,ye.height):t.texImage2D(n.TEXTURE_2D,0,$e,ye.width,ye.height,0,Oe,Ke,null));else if(S.isDataTexture)if(dt.length>0){ot&&wt&&t.texStorage2D(n.TEXTURE_2D,Be,$e,dt[0].width,dt[0].height);for(let ue=0,ge=dt.length;ue<ge;ue++)Ne=dt[ue],ot?W&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Ne.width,Ne.height,Oe,Ke,Ne.data):t.texImage2D(n.TEXTURE_2D,ue,$e,Ne.width,Ne.height,0,Oe,Ke,Ne.data);S.generateMipmaps=!1}else ot?(wt&&t.texStorage2D(n.TEXTURE_2D,Be,$e,ye.width,ye.height),W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye.width,ye.height,Oe,Ke,ye.data)):t.texImage2D(n.TEXTURE_2D,0,$e,ye.width,ye.height,0,Oe,Ke,ye.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ot&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,$e,dt[0].width,dt[0].height,ye.depth);for(let ue=0,ge=dt.length;ue<ge;ue++)if(Ne=dt[ue],S.format!==Zn)if(Oe!==null)if(ot){if(W)if(S.layerUpdates.size>0){const Ve=Dd(Ne.width,Ne.height,S.format,S.type);for(const He of S.layerUpdates){const lt=Ne.data.subarray(He*Ve/Ne.data.BYTES_PER_ELEMENT,(He+1)*Ve/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,He,Ne.width,Ne.height,1,Oe,lt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Ne.width,Ne.height,ye.depth,Oe,Ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,$e,Ne.width,Ne.height,ye.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Ne.width,Ne.height,ye.depth,Oe,Ke,Ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,$e,Ne.width,Ne.height,ye.depth,0,Oe,Ke,Ne.data)}else{ot&&wt&&t.texStorage2D(n.TEXTURE_2D,Be,$e,dt[0].width,dt[0].height);for(let ue=0,ge=dt.length;ue<ge;ue++)Ne=dt[ue],S.format!==Zn?Oe!==null?ot?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Ne.width,Ne.height,Oe,Ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,$e,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?W&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Ne.width,Ne.height,Oe,Ke,Ne.data):t.texImage2D(n.TEXTURE_2D,ue,$e,Ne.width,Ne.height,0,Oe,Ke,Ne.data)}else if(S.isDataArrayTexture)if(ot){if(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,$e,ye.width,ye.height,ye.depth),W)if(S.layerUpdates.size>0){const ue=Dd(ye.width,ye.height,S.format,S.type);for(const ge of S.layerUpdates){const Ve=ye.data.subarray(ge*ue/ye.data.BYTES_PER_ELEMENT,(ge+1)*ue/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,ye.width,ye.height,1,Oe,Ke,Ve)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Oe,Ke,ye.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$e,ye.width,ye.height,ye.depth,0,Oe,Ke,ye.data);else if(S.isData3DTexture)ot?(wt&&t.texStorage3D(n.TEXTURE_3D,Be,$e,ye.width,ye.height,ye.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Oe,Ke,ye.data)):t.texImage3D(n.TEXTURE_3D,0,$e,ye.width,ye.height,ye.depth,0,Oe,Ke,ye.data);else if(S.isFramebufferTexture){if(wt)if(ot)t.texStorage2D(n.TEXTURE_2D,Be,$e,ye.width,ye.height);else{let ue=ye.width,ge=ye.height;for(let Ve=0;Ve<Be;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,$e,ue,ge,0,Oe,Ke,null),ue>>=1,ge>>=1}}else if(dt.length>0){if(ot&&wt){const ue=J(dt[0]);t.texStorage2D(n.TEXTURE_2D,Be,$e,ue.width,ue.height)}for(let ue=0,ge=dt.length;ue<ge;ue++)Ne=dt[ue],ot?W&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Oe,Ke,Ne):t.texImage2D(n.TEXTURE_2D,ue,$e,Oe,Ke,Ne);S.generateMipmaps=!1}else if(ot){if(wt){const ue=J(ye);t.texStorage2D(n.TEXTURE_2D,Be,$e,ue.width,ue.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Oe,Ke,ye)}else t.texImage2D(n.TEXTURE_2D,0,$e,Oe,Ke,ye);m(S)&&p(V),Y.__version=Z.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function be(w,S,F){if(S.image.length!==6)return;const V=st(w,S),ne=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+F);const Z=i.get(ne);if(ne.version!==Z.__version||V===!0){t.activeTexture(n.TEXTURE0+F);const Y=St.getPrimaries(St.workingColorSpace),_e=S.colorSpace===Zi?null:St.getPrimaries(S.colorSpace),Ae=S.colorSpace===Zi||Y===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Je=S.isCompressedTexture||S.image[0].isCompressedTexture,ye=S.image[0]&&S.image[0].isDataTexture,Oe=[];for(let ge=0;ge<6;ge++)!Je&&!ye?Oe[ge]=y(S.image[ge],!0,s.maxCubemapSize):Oe[ge]=ye?S.image[ge].image:S.image[ge],Oe[ge]=he(S,Oe[ge]);const Ke=Oe[0],$e=r.convert(S.format,S.colorSpace),Ne=r.convert(S.type),dt=x(S.internalFormat,$e,Ne,S.colorSpace),ot=S.isVideoTexture!==!0,wt=Z.__version===void 0||V===!0,W=ne.dataReady;let Be=D(S,Ke);qe(n.TEXTURE_CUBE_MAP,S);let ue;if(Je){ot&&wt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,dt,Ke.width,Ke.height);for(let ge=0;ge<6;ge++){ue=Oe[ge].mipmaps;for(let Ve=0;Ve<ue.length;Ve++){const He=ue[Ve];S.format!==Zn?$e!==null?ot?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve,0,0,He.width,He.height,$e,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve,dt,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve,0,0,He.width,He.height,$e,Ne,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve,dt,He.width,He.height,0,$e,Ne,He.data)}}}else{if(ue=S.mipmaps,ot&&wt){ue.length>0&&Be++;const ge=J(Oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,dt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ye){ot?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Oe[ge].width,Oe[ge].height,$e,Ne,Oe[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,dt,Oe[ge].width,Oe[ge].height,0,$e,Ne,Oe[ge].data);for(let Ve=0;Ve<ue.length;Ve++){const lt=ue[Ve].image[ge].image;ot?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve+1,0,0,lt.width,lt.height,$e,Ne,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve+1,dt,lt.width,lt.height,0,$e,Ne,lt.data)}}else{ot?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,$e,Ne,Oe[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,dt,$e,Ne,Oe[ge]);for(let Ve=0;Ve<ue.length;Ve++){const He=ue[Ve];ot?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve+1,0,0,$e,Ne,He.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve+1,dt,$e,Ne,He.image[ge])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),Z.__version=ne.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Ce(w,S,F,V,ne,Z){const Y=r.convert(F.format,F.colorSpace),_e=r.convert(F.type),Ae=x(F.internalFormat,Y,_e,F.colorSpace),Je=i.get(S),ye=i.get(F);if(ye.__renderTarget=S,!Je.__hasExternalTextures){const Oe=Math.max(1,S.width>>Z),Ke=Math.max(1,S.height>>Z);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,Z,Ae,Oe,Ke,S.depth,0,Y,_e,null):t.texImage2D(ne,Z,Ae,Oe,Ke,0,Y,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),de(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,ne,ye.__webglTexture,0,re(S)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,ne,ye.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(w,S,F){if(n.bindRenderbuffer(n.RENDERBUFFER,w),S.depthBuffer){const V=S.depthTexture,ne=V&&V.isDepthTexture?V.type:null,Z=g(S.stencilBuffer,ne),Y=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=re(S);de(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,Z,S.width,S.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,w)}else{const V=S.textures;for(let ne=0;ne<V.length;ne++){const Z=V[ne],Y=r.convert(Z.format,Z.colorSpace),_e=r.convert(Z.type),Ae=x(Z.internalFormat,Y,_e,Z.colorSpace),Je=re(S);F&&de(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,Ae,S.width,S.height):de(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je,Ae,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ye(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=i.get(S.depthTexture);V.__renderTarget=S,(!V.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);const ne=V.__webglTexture,Z=re(S);if(S.depthTexture.format===lr)de(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(S.depthTexture.format===gr)de(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ee(w){const S=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){const V=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),V){const ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,V.removeEventListener("dispose",ne)};V.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=V}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ye(S.__webglFramebuffer,w)}else if(F){S.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[V]),S.__webglDepthbuffer[V]===void 0)S.__webglDepthbuffer[V]=n.createRenderbuffer(),Le(S.__webglDepthbuffer[V],w,!1);else{const ne=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Le(S.__webglDepthbuffer,w,!1);else{const V=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(w,S,F){const V=i.get(w);S!==void 0&&Ce(V.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Ee(w)}function A(w){const S=w.texture,F=i.get(w),V=i.get(S);w.addEventListener("dispose",P);const ne=w.textures,Z=w.isWebGLCubeRenderTarget===!0,Y=ne.length>1;if(Y||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=S.version,o.memory.textures++),Z){F.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[_e]=[];for(let Ae=0;Ae<S.mipmaps.length;Ae++)F.__webglFramebuffer[_e][Ae]=n.createFramebuffer()}else F.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let _e=0;_e<S.mipmaps.length;_e++)F.__webglFramebuffer[_e]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(Y)for(let _e=0,Ae=ne.length;_e<Ae;_e++){const Je=i.get(ne[_e]);Je.__webglTexture===void 0&&(Je.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&de(w)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let _e=0;_e<ne.length;_e++){const Ae=ne[_e];F.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[_e]);const Je=r.convert(Ae.format,Ae.colorSpace),ye=r.convert(Ae.type),Oe=x(Ae.internalFormat,Je,ye,Ae.colorSpace,w.isXRRenderTarget===!0),Ke=re(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,Oe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,F.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),qe(n.TEXTURE_CUBE_MAP,S);for(let _e=0;_e<6;_e++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)Ce(F.__webglFramebuffer[_e][Ae],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ae);else Ce(F.__webglFramebuffer[_e],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){for(let _e=0,Ae=ne.length;_e<Ae;_e++){const Je=ne[_e],ye=i.get(Je);t.bindTexture(n.TEXTURE_2D,ye.__webglTexture),qe(n.TEXTURE_2D,Je),Ce(F.__webglFramebuffer,w,Je,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,0),m(Je)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(_e=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,V.__webglTexture),qe(_e,S),S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)Ce(F.__webglFramebuffer[Ae],w,S,n.COLOR_ATTACHMENT0,_e,Ae);else Ce(F.__webglFramebuffer,w,S,n.COLOR_ATTACHMENT0,_e,0);m(S)&&p(_e),t.unbindTexture()}w.depthBuffer&&Ee(w)}function I(w){const S=w.textures;for(let F=0,V=S.length;F<V;F++){const ne=S[F];if(m(ne)){const Z=v(w),Y=i.get(ne).__webglTexture;t.bindTexture(Z,Y),p(Z),t.unbindTexture()}}}const te=[],T=[];function fe(w){if(w.samples>0){if(de(w)===!1){const S=w.textures,F=w.width,V=w.height;let ne=n.COLOR_BUFFER_BIT;const Z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=i.get(w),_e=S.length>1;if(_e)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Ae]);const Je=i.get(S[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Je,0)}n.blitFramebuffer(0,0,F,V,0,0,F,V,ne,n.NEAREST),l===!0&&(te.length=0,T.length=0,te.push(n.COLOR_ATTACHMENT0+Ae),w.depthBuffer&&w.resolveDepthBuffer===!1&&(te.push(Z),T.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,T)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Ae]);const Je=i.get(S[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const S=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function re(w){return Math.min(s.maxSamples,w.samples)}function de(w){const S=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function oe(w){const S=o.render.frame;u.get(w)!==S&&(u.set(w,S),w.update())}function he(w,S){const F=w.colorSpace,V=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==_r&&F!==Zi&&(St.getTransfer(F)===At?(V!==Zn||ne!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function J(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=X,this.setTexture2D=N,this.setTexture2DArray=ee,this.setTexture3D=ie,this.setTextureCube=$,this.rebindTextures=Ie,this.setupRenderTarget=A,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=de}function bb(n,e){function t(i,s=Zi){let r;const o=St.getTransfer(s);if(i===zi)return n.UNSIGNED_BYTE;if(i===Fu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kp)return n.BYTE;if(i===Jp)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===Nu)return n.INT;if(i===Ds)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===po)return n.HALF_FLOAT;if(i===Qp)return n.ALPHA;if(i===em)return n.RGB;if(i===Zn)return n.RGBA;if(i===tm)return n.LUMINANCE;if(i===nm)return n.LUMINANCE_ALPHA;if(i===lr)return n.DEPTH_COMPONENT;if(i===gr)return n.DEPTH_STENCIL;if(i===im)return n.RED;if(i===zu)return n.RED_INTEGER;if(i===sm)return n.RG;if(i===ku)return n.RG_INTEGER;if(i===Hu)return n.RGBA_INTEGER;if(i===ca||i===ua||i===fa||i===da)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fc||i===Bc||i===zc||i===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hc||i===Vc||i===Gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hc||i===Vc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wc||i===Xc||i===qc||i===$c||i===jc||i===Yc||i===Kc||i===Jc||i===Zc||i===Qc||i===eu||i===tu||i===nu||i===iu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$c)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===iu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ha||i===su||i===ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ha)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rm||i===ou||i===au||i===lu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===au)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const wb={type:"move"};class tc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,_=.005;c.inputState.pinching&&d>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ab=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Rb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new En,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ss({vertexShader:Tb,fragmentShader:Ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cb extends yr{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,_=null;const y=new Rb,m=t.getContextAttributes();let p=null,v=null;const x=[],g=[],D=new We;let R=null;const P=new Jn;P.viewport=new Bt;const C=new Jn;C.viewport=new Bt;const E=[P,C],M=new jx;let L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let be=x[le];return be===void 0&&(be=new tc,x[le]=be),be.getTargetRaySpace()},this.getControllerGrip=function(le){let be=x[le];return be===void 0&&(be=new tc,x[le]=be),be.getGripSpace()},this.getHand=function(le){let be=x[le];return be===void 0&&(be=new tc,x[le]=be),be.getHandSpace()};function j(le){const be=g.indexOf(le.inputSource);if(be===-1)return;const Ce=x[be];Ce!==void 0&&(Ce.update(le.inputSource,le.frame,c||o),Ce.dispatchEvent({type:le.type,data:le.inputSource}))}function q(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",N);for(let le=0;le<x.length;le++){const be=g[le];be!==null&&(g[le]=null,x[le].disconnect(be))}L=null,X=null,y.reset(),e.setRenderTarget(p),h=null,d=null,f=null,s=null,v=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",q),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(D),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let Ce=null,Le=null,Ye=null;m.depth&&(Ye=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=m.stencil?gr:lr,Le=m.stencil?mr:Ds);const Ee={colorFormat:t.RGBA8,depthFormat:Ye,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(Ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ls(d.textureWidth,d.textureHeight,{format:Zn,type:zi,depthTexture:new _m(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Ls(h.framebufferWidth,h.framebufferHeight,{format:Zn,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function N(le){for(let be=0;be<le.removed.length;be++){const Ce=le.removed[be],Le=g.indexOf(Ce);Le>=0&&(g[Le]=null,x[Le].disconnect(Ce))}for(let be=0;be<le.added.length;be++){const Ce=le.added[be];let Le=g.indexOf(Ce);if(Le===-1){for(let Ee=0;Ee<x.length;Ee++)if(Ee>=g.length){g.push(Ce),Le=Ee;break}else if(g[Ee]===null){g[Ee]=Ce,Le=Ee;break}if(Le===-1)break}const Ye=x[Le];Ye&&Ye.connect(Ce)}}const ee=new k,ie=new k;function $(le,be,Ce){ee.setFromMatrixPosition(be.matrixWorld),ie.setFromMatrixPosition(Ce.matrixWorld);const Le=ee.distanceTo(ie),Ye=be.projectionMatrix.elements,Ee=Ce.projectionMatrix.elements,Ie=Ye[14]/(Ye[10]-1),A=Ye[14]/(Ye[10]+1),I=(Ye[9]+1)/Ye[5],te=(Ye[9]-1)/Ye[5],T=(Ye[8]-1)/Ye[0],fe=(Ee[8]+1)/Ee[0],re=Ie*T,de=Ie*fe,oe=Le/(-T+fe),he=oe*-T;if(be.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(he),le.translateZ(oe),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),Ye[10]===-1)le.projectionMatrix.copy(be.projectionMatrix),le.projectionMatrixInverse.copy(be.projectionMatrixInverse);else{const J=Ie+oe,w=A+oe,S=re-he,F=de+(Le-he),V=I*A/w*J,ne=te*A/w*J;le.projectionMatrix.makePerspective(S,F,V,ne,J,w),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function ce(le,be){be===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(be.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let be=le.near,Ce=le.far;y.texture!==null&&(y.depthNear>0&&(be=y.depthNear),y.depthFar>0&&(Ce=y.depthFar)),M.near=C.near=P.near=be,M.far=C.far=P.far=Ce,(L!==M.near||X!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,X=M.far),P.layers.mask=le.layers.mask|2,C.layers.mask=le.layers.mask|4,M.layers.mask=P.layers.mask|C.layers.mask;const Le=le.parent,Ye=M.cameras;ce(M,Le);for(let Ee=0;Ee<Ye.length;Ee++)ce(Ye[Ee],Le);Ye.length===2?$(M,P,C):M.projectionMatrix.copy(P.projectionMatrix),De(le,M,Le)};function De(le,be,Ce){Ce===null?le.matrix.copy(be.matrixWorld):(le.matrix.copy(Ce.matrixWorld),le.matrix.invert(),le.matrix.multiply(be.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(be.projectionMatrix),le.projectionMatrixInverse.copy(be.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=uo*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(le){l=le,d!==null&&(d.fixedFoveation=le),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=le)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let ke=null;function qe(le,be){if(u=be.getViewerPose(c||o),_=be,u!==null){const Ce=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Le=!1;Ce.length!==M.cameras.length&&(M.cameras.length=0,Le=!0);for(let Ee=0;Ee<Ce.length;Ee++){const Ie=Ce[Ee];let A=null;if(h!==null)A=h.getViewport(Ie);else{const te=f.getViewSubImage(d,Ie);A=te.viewport,Ee===0&&(e.setRenderTargetTextures(v,te.colorTexture,d.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(v))}let I=E[Ee];I===void 0&&(I=new Jn,I.layers.enable(Ee),I.viewport=new Bt,E[Ee]=I),I.matrix.fromArray(Ie.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(Ie.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(A.x,A.y,A.width,A.height),Ee===0&&(M.matrix.copy(I.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Le===!0&&M.cameras.push(I)}const Ye=s.enabledFeatures;if(Ye&&Ye.includes("depth-sensing")){const Ee=f.getDepthInformation(Ce[0]);Ee&&Ee.isValid&&Ee.texture&&y.init(e,Ee,s.renderState)}}for(let Ce=0;Ce<x.length;Ce++){const Le=g[Ce],Ye=x[Ce];Le!==null&&Ye!==void 0&&Ye.update(Le,be,c||o)}ke&&ke(le,be),be.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:be}),_=null}const st=new wm;st.setAnimationLoop(qe),this.setAnimationLoop=function(le){ke=le},this.dispose=function(){}}}const ps=new Si,Pb=new It;function Db(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,pm(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),x=v.envMap,g=v.envMapRotation;x&&(m.envMap.value=x,ps.copy(g),ps.x*=-1,ps.y*=-1,ps.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(ps)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Lb(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const g=x.program;i.uniformBlockBinding(v,g)}function c(v,x){let g=s[v.id];g===void 0&&(_(v),g=u(v),s[v.id]=g,v.addEventListener("dispose",m));const D=x.program;i.updateUBOMapping(v,D);const R=e.render.frame;r[v.id]!==R&&(d(v),r[v.id]=R)}function u(v){const x=f();v.__bindingPointIndex=x;const g=n.createBuffer(),D=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,D,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,g),g}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const x=s[v.id],g=v.uniforms,D=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let R=0,P=g.length;R<P;R++){const C=Array.isArray(g[R])?g[R]:[g[R]];for(let E=0,M=C.length;E<M;E++){const L=C[E];if(h(L,R,E,D)===!0){const X=L.__offset,j=Array.isArray(L.value)?L.value:[L.value];let q=0;for(let N=0;N<j.length;N++){const ee=j[N],ie=y(ee);typeof ee=="number"||typeof ee=="boolean"?(L.__data[0]=ee,n.bufferSubData(n.UNIFORM_BUFFER,X+q,L.__data)):ee.isMatrix3?(L.__data[0]=ee.elements[0],L.__data[1]=ee.elements[1],L.__data[2]=ee.elements[2],L.__data[3]=0,L.__data[4]=ee.elements[3],L.__data[5]=ee.elements[4],L.__data[6]=ee.elements[5],L.__data[7]=0,L.__data[8]=ee.elements[6],L.__data[9]=ee.elements[7],L.__data[10]=ee.elements[8],L.__data[11]=0):(ee.toArray(L.__data,q),q+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,x,g,D){const R=v.value,P=x+"_"+g;if(D[P]===void 0)return typeof R=="number"||typeof R=="boolean"?D[P]=R:D[P]=R.clone(),!0;{const C=D[P];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return D[P]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function _(v){const x=v.uniforms;let g=0;const D=16;for(let P=0,C=x.length;P<C;P++){const E=Array.isArray(x[P])?x[P]:[x[P]];for(let M=0,L=E.length;M<L;M++){const X=E[M],j=Array.isArray(X.value)?X.value:[X.value];for(let q=0,N=j.length;q<N;q++){const ee=j[q],ie=y(ee),$=g%D,ce=$%ie.boundary,De=$+ce;g+=ce,De!==0&&D-De<ie.storage&&(g+=D-De),X.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=g,g+=ie.storage}}}const R=g%D;return R>0&&(g+=D-R),v.__size=g,v.__cache={},this}function y(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const g=o.indexOf(x.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Ib{constructor(e={}){const{canvas:t=ex(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const _=new Uint32Array(4),y=new Int32Array(4);let m=null,p=null;const v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=ts,this.toneMappingExposure=1;const g=this;let D=!1,R=0,P=0,C=null,E=-1,M=null;const L=new Bt,X=new Bt;let j=null;const q=new _t(0);let N=0,ee=t.width,ie=t.height,$=1,ce=null,De=null;const ke=new Bt(0,0,ee,ie),qe=new Bt(0,0,ee,ie);let st=!1;const le=new Xu;let be=!1,Ce=!1;this.transmissionResolutionScale=1;const Le=new It,Ye=new It,Ee=new k,Ie=new Bt,A={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let I=!1;function te(){return C===null?$:1}let T=i;function fe(b,B){return t.getContext(b,B)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ou}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",He,!1),T===null){const B="webgl2";if(T=fe(B,b),T===null)throw fe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let re,de,oe,he,J,w,S,F,V,ne,Z,Y,_e,Ae,Je,ye,Oe,Ke,$e,Ne,dt,ot,wt,W;function Be(){re=new VM(T),re.init(),ot=new bb(T,re),de=new NM(T,re,e,ot),oe=new Mb(T,re),de.reverseDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),he=new XM(T),J=new cb,w=new Eb(T,re,oe,J,de,ot,he),S=new BM(g),F=new HM(g),V=new Zx(T),wt=new UM(T,V),ne=new GM(T,V,he,wt),Z=new $M(T,ne,V,he),$e=new qM(T,de,w),ye=new FM(J),Y=new lb(g,S,F,re,de,wt,ye),_e=new Db(g,J),Ae=new fb,Je=new _b(re),Ke=new IM(g,S,F,oe,Z,h,l),Oe=new yb(g,Z,de),W=new Lb(T,he,de,oe),Ne=new OM(T,re,he),dt=new WM(T,re,he),he.programs=Y.programs,g.capabilities=de,g.extensions=re,g.properties=J,g.renderLists=Ae,g.shadowMap=Oe,g.state=oe,g.info=he}Be();const ue=new Cb(g,T);this.xr=ue,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const b=re.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=re.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(b){b!==void 0&&($=b,this.setSize(ee,ie,!1))},this.getSize=function(b){return b.set(ee,ie)},this.setSize=function(b,B,K=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=b,ie=B,t.width=Math.floor(b*$),t.height=Math.floor(B*$),K===!0&&(t.style.width=b+"px",t.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(ee*$,ie*$).floor()},this.setDrawingBufferSize=function(b,B,K){ee=b,ie=B,$=K,t.width=Math.floor(b*K),t.height=Math.floor(B*K),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(ke)},this.setViewport=function(b,B,K,Q){b.isVector4?ke.set(b.x,b.y,b.z,b.w):ke.set(b,B,K,Q),oe.viewport(L.copy(ke).multiplyScalar($).round())},this.getScissor=function(b){return b.copy(qe)},this.setScissor=function(b,B,K,Q){b.isVector4?qe.set(b.x,b.y,b.z,b.w):qe.set(b,B,K,Q),oe.scissor(X.copy(qe).multiplyScalar($).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(b){oe.setScissorTest(st=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){De=b},this.getClearColor=function(b){return b.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(b=!0,B=!0,K=!0){let Q=0;if(b){let H=!1;if(C!==null){const me=C.texture.format;H=me===Hu||me===ku||me===zu}if(H){const me=C.texture.type,Pe=me===zi||me===Ds||me===co||me===mr||me===Fu||me===Bu,Te=Ke.getClearColor(),we=Ke.getClearAlpha(),Se=Te.r,Ue=Te.g,ze=Te.b;Pe?(_[0]=Se,_[1]=Ue,_[2]=ze,_[3]=we,T.clearBufferuiv(T.COLOR,0,_)):(y[0]=Se,y[1]=Ue,y[2]=ze,y[3]=we,T.clearBufferiv(T.COLOR,0,y))}else Q|=T.COLOR_BUFFER_BIT}B&&(Q|=T.DEPTH_BUFFER_BIT),K&&(Q|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",He,!1),Ke.dispose(),Ae.dispose(),Je.dispose(),J.dispose(),S.dispose(),F.dispose(),Z.dispose(),wt.dispose(),W.dispose(),Y.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",So),ue.removeEventListener("sessionend",Mo),G.stop()};function ge(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const b=he.autoReset,B=Oe.enabled,K=Oe.autoUpdate,Q=Oe.needsUpdate,H=Oe.type;Be(),he.autoReset=b,Oe.enabled=B,Oe.autoUpdate=K,Oe.needsUpdate=Q,Oe.type=H}function He(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function lt(b){const B=b.target;B.removeEventListener("dispose",lt),Ut(B)}function Ut(b){Yt(b),J.remove(b)}function Yt(b){const B=J.get(b).programs;B!==void 0&&(B.forEach(function(K){Y.releaseProgram(K)}),b.isShaderMaterial&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,K,Q,H,me){B===null&&(B=A);const Pe=H.isMesh&&H.matrixWorld.determinant()<0,Te=it(b,B,K,Q,H);oe.setMaterial(Q,Pe);let we=K.index,Se=1;if(Q.wireframe===!0){if(we=ne.getWireframeAttribute(K),we===void 0)return;Se=2}const Ue=K.drawRange,ze=K.attributes.position;let rt=Ue.start*Se,ht=(Ue.start+Ue.count)*Se;me!==null&&(rt=Math.max(rt,me.start*Se),ht=Math.min(ht,(me.start+me.count)*Se)),we!==null?(rt=Math.max(rt,0),ht=Math.min(ht,we.count)):ze!=null&&(rt=Math.max(rt,0),ht=Math.min(ht,ze.count));const gt=ht-rt;if(gt<0||gt===1/0)return;wt.setup(H,Q,Te,K,we);let je,Ze=Ne;if(we!==null&&(je=V.get(we),Ze=dt,Ze.setIndex(je)),H.isMesh)Q.wireframe===!0?(oe.setLineWidth(Q.wireframeLinewidth*te()),Ze.setMode(T.LINES)):Ze.setMode(T.TRIANGLES);else if(H.isLine){let Ge=Q.linewidth;Ge===void 0&&(Ge=1),oe.setLineWidth(Ge*te()),H.isLineSegments?Ze.setMode(T.LINES):H.isLineLoop?Ze.setMode(T.LINE_LOOP):Ze.setMode(T.LINE_STRIP)}else H.isPoints?Ze.setMode(T.POINTS):H.isSprite&&Ze.setMode(T.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ze.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Ze.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ge=H._multiDrawStarts,Et=H._multiDrawCounts,mt=H._multiDrawCount,on=we?V.get(we).bytesPerElement:1,ii=J.get(Q).currentProgram.getUniforms();for(let an=0;an<mt;an++)ii.setValue(T,"_gl_DrawID",an),Ze.render(Ge[an]/on,Et[an])}else if(H.isInstancedMesh)Ze.renderInstances(rt,gt,H.count);else if(K.isInstancedBufferGeometry){const Ge=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Et=Math.min(K.instanceCount,Ge);Ze.renderInstances(rt,gt,Et)}else Ze.render(rt,gt)};function Mt(b,B,K){b.transparent===!0&&b.side===di&&b.forceSinglePass===!1?(b.side=Cn,b.needsUpdate=!0,xe(b,B,K),b.side=is,b.needsUpdate=!0,xe(b,B,K),b.side=di):xe(b,B,K)}this.compile=function(b,B,K=null){K===null&&(K=b),p=Je.get(K),p.init(B),x.push(p),K.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),b!==K&&b.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Q=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const me=H.material;if(me)if(Array.isArray(me))for(let Pe=0;Pe<me.length;Pe++){const Te=me[Pe];Mt(Te,K,H),Q.add(Te)}else Mt(me,K,H),Q.add(me)}),x.pop(),p=null,Q},this.compileAsync=function(b,B,K=null){const Q=this.compile(b,B,K);return new Promise(H=>{function me(){if(Q.forEach(function(Pe){J.get(Pe).currentProgram.isReady()&&Q.delete(Pe)}),Q.size===0){H(b);return}setTimeout(me,10)}re.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let bn=null;function Bn(b){bn&&bn(b)}function So(){G.stop()}function Mo(){G.start()}const G=new wm;G.setAnimationLoop(Bn),typeof self<"u"&&G.setContext(self),this.setAnimationLoop=function(b){bn=b,ue.setAnimationLoop(b),b===null?G.stop():G.start()},ue.addEventListener("sessionstart",So),ue.addEventListener("sessionend",Mo),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(B),B=ue.getCamera()),b.isScene===!0&&b.onBeforeRender(g,b,B,C),p=Je.get(b,x.length),p.init(B),x.push(p),Ye.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),le.setFromProjectionMatrix(Ye),Ce=this.localClippingEnabled,be=ye.init(this.clippingPlanes,Ce),m=Ae.get(b,v.length),m.init(),v.push(m),ue.enabled===!0&&ue.isPresenting===!0){const me=g.xr.getDepthSensingMesh();me!==null&&O(me,B,-1/0,g.sortObjects)}O(b,B,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(ce,De),I=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,I&&Ke.addToRenderList(m,b),this.info.render.frame++,be===!0&&ye.beginShadows();const K=p.state.shadowsArray;Oe.render(K,b,B),be===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,H=m.transmissive;if(p.setupLights(),B.isArrayCamera){const me=B.cameras;if(H.length>0)for(let Pe=0,Te=me.length;Pe<Te;Pe++){const we=me[Pe];pe(Q,H,b,we)}I&&Ke.render(b);for(let Pe=0,Te=me.length;Pe<Te;Pe++){const we=me[Pe];z(m,b,we,we.viewport)}}else H.length>0&&pe(Q,H,b,B),I&&Ke.render(b),z(m,b,B);C!==null&&P===0&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(g,b,B),wt.resetDefaultState(),E=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],be===!0&&ye.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function O(b,B,K,Q){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||le.intersectsSprite(b)){Q&&Ie.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ye);const Pe=Z.update(b),Te=b.material;Te.visible&&m.push(b,Pe,Te,K,Ie.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||le.intersectsObject(b))){const Pe=Z.update(b),Te=b.material;if(Q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ie.copy(b.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ie.copy(Pe.boundingSphere.center)),Ie.applyMatrix4(b.matrixWorld).applyMatrix4(Ye)),Array.isArray(Te)){const we=Pe.groups;for(let Se=0,Ue=we.length;Se<Ue;Se++){const ze=we[Se],rt=Te[ze.materialIndex];rt&&rt.visible&&m.push(b,Pe,rt,K,Ie.z,ze)}}else Te.visible&&m.push(b,Pe,Te,K,Ie.z,null)}}const me=b.children;for(let Pe=0,Te=me.length;Pe<Te;Pe++)O(me[Pe],B,K,Q)}function z(b,B,K,Q){const H=b.opaque,me=b.transmissive,Pe=b.transparent;p.setupLightsView(K),be===!0&&ye.setGlobalState(g.clippingPlanes,K),Q&&oe.viewport(L.copy(Q)),H.length>0&&ae(H,B,K),me.length>0&&ae(me,B,K),Pe.length>0&&ae(Pe,B,K),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function pe(b,B,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Ls(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?po:zi,minFilter:Es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));const me=p.state.transmissionRenderTarget[Q.id],Pe=Q.viewport||L;me.setSize(Pe.z*g.transmissionResolutionScale,Pe.w*g.transmissionResolutionScale);const Te=g.getRenderTarget();g.setRenderTarget(me),g.getClearColor(q),N=g.getClearAlpha(),N<1&&g.setClearColor(16777215,.5),g.clear(),I&&Ke.render(K);const we=g.toneMapping;g.toneMapping=ts;const Se=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),be===!0&&ye.setGlobalState(g.clippingPlanes,Q),ae(b,K,Q),w.updateMultisampleRenderTarget(me),w.updateRenderTargetMipmap(me),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ze=0,rt=B.length;ze<rt;ze++){const ht=B[ze],gt=ht.object,je=ht.geometry,Ze=ht.material,Ge=ht.group;if(Ze.side===di&&gt.layers.test(Q.layers)){const Et=Ze.side;Ze.side=Cn,Ze.needsUpdate=!0,ve(gt,K,Q,je,Ze,Ge),Ze.side=Et,Ze.needsUpdate=!0,Ue=!0}}Ue===!0&&(w.updateMultisampleRenderTarget(me),w.updateRenderTargetMipmap(me))}g.setRenderTarget(Te),g.setClearColor(q,N),Se!==void 0&&(Q.viewport=Se),g.toneMapping=we}function ae(b,B,K){const Q=B.isScene===!0?B.overrideMaterial:null;for(let H=0,me=b.length;H<me;H++){const Pe=b[H],Te=Pe.object,we=Pe.geometry,Se=Q===null?Pe.material:Q,Ue=Pe.group;Te.layers.test(K.layers)&&ve(Te,B,K,we,Se,Ue)}}function ve(b,B,K,Q,H,me){b.onBeforeRender(g,B,K,Q,H,me),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(g,B,K,Q,b,me),H.transparent===!0&&H.side===di&&H.forceSinglePass===!1?(H.side=Cn,H.needsUpdate=!0,g.renderBufferDirect(K,B,Q,H,b,me),H.side=is,H.needsUpdate=!0,g.renderBufferDirect(K,B,Q,H,b,me),H.side=di):g.renderBufferDirect(K,B,Q,H,b,me),b.onAfterRender(g,B,K,Q,H,me)}function xe(b,B,K){B.isScene!==!0&&(B=A);const Q=J.get(b),H=p.state.lights,me=p.state.shadowsArray,Pe=H.state.version,Te=Y.getParameters(b,H.state,me,B,K),we=Y.getProgramCacheKey(Te);let Se=Q.programs;Q.environment=b.isMeshStandardMaterial?B.environment:null,Q.fog=B.fog,Q.envMap=(b.isMeshStandardMaterial?F:S).get(b.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Se===void 0&&(b.addEventListener("dispose",lt),Se=new Map,Q.programs=Se);let Ue=Se.get(we);if(Ue!==void 0){if(Q.currentProgram===Ue&&Q.lightsStateVersion===Pe)return Xe(b,Te),Ue}else Te.uniforms=Y.getUniforms(b),b.onBeforeCompile(Te,g),Ue=Y.acquireProgram(Te,we),Se.set(we,Ue),Q.uniforms=Te.uniforms;const ze=Q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ze.clippingPlanes=ye.uniform),Xe(b,Te),Q.needsLights=Ft(b),Q.lightsStateVersion=Pe,Q.needsLights&&(ze.ambientLightColor.value=H.state.ambient,ze.lightProbe.value=H.state.probe,ze.directionalLights.value=H.state.directional,ze.directionalLightShadows.value=H.state.directionalShadow,ze.spotLights.value=H.state.spot,ze.spotLightShadows.value=H.state.spotShadow,ze.rectAreaLights.value=H.state.rectArea,ze.ltc_1.value=H.state.rectAreaLTC1,ze.ltc_2.value=H.state.rectAreaLTC2,ze.pointLights.value=H.state.point,ze.pointLightShadows.value=H.state.pointShadow,ze.hemisphereLights.value=H.state.hemi,ze.directionalShadowMap.value=H.state.directionalShadowMap,ze.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ze.spotShadowMap.value=H.state.spotShadowMap,ze.spotLightMatrix.value=H.state.spotLightMatrix,ze.spotLightMap.value=H.state.spotLightMap,ze.pointShadowMap.value=H.state.pointShadowMap,ze.pointShadowMatrix.value=H.state.pointShadowMatrix),Q.currentProgram=Ue,Q.uniformsList=null,Ue}function Me(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=ma.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Xe(b,B){const K=J.get(b);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function it(b,B,K,Q,H){B.isScene!==!0&&(B=A),w.resetTextureUnits();const me=B.fog,Pe=Q.isMeshStandardMaterial?B.environment:null,Te=C===null?g.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:_r,we=(Q.isMeshStandardMaterial?F:S).get(Q.envMap||Pe),Se=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ue=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ze=!!K.morphAttributes.position,rt=!!K.morphAttributes.normal,ht=!!K.morphAttributes.color;let gt=ts;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(gt=g.toneMapping);const je=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ze=je!==void 0?je.length:0,Ge=J.get(Q),Et=p.state.lights;if(be===!0&&(Ce===!0||b!==M)){const mn=b===M&&Q.id===E;ye.setState(Q,b,mn)}let mt=!1;Q.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Et.state.version||Ge.outputColorSpace!==Te||H.isBatchedMesh&&Ge.batching===!1||!H.isBatchedMesh&&Ge.batching===!0||H.isBatchedMesh&&Ge.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ge.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ge.instancing===!1||!H.isInstancedMesh&&Ge.instancing===!0||H.isSkinnedMesh&&Ge.skinning===!1||!H.isSkinnedMesh&&Ge.skinning===!0||H.isInstancedMesh&&Ge.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ge.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ge.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ge.instancingMorph===!1&&H.morphTexture!==null||Ge.envMap!==we||Q.fog===!0&&Ge.fog!==me||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ye.numPlanes||Ge.numIntersection!==ye.numIntersection)||Ge.vertexAlphas!==Se||Ge.vertexTangents!==Ue||Ge.morphTargets!==ze||Ge.morphNormals!==rt||Ge.morphColors!==ht||Ge.toneMapping!==gt||Ge.morphTargetsCount!==Ze)&&(mt=!0):(mt=!0,Ge.__version=Q.version);let on=Ge.currentProgram;mt===!0&&(on=xe(Q,B,H));let ii=!1,an=!1,si=!1;const Pt=on.getUniforms(),wn=Ge.uniforms;if(oe.useProgram(on.program)&&(ii=!0,an=!0,si=!0),Q.id!==E&&(E=Q.id,an=!0),ii||M!==b){oe.buffers.depth.getReversed()?(Le.copy(b.projectionMatrix),nx(Le),ix(Le),Pt.setValue(T,"projectionMatrix",Le)):Pt.setValue(T,"projectionMatrix",b.projectionMatrix),Pt.setValue(T,"viewMatrix",b.matrixWorldInverse);const Tn=Pt.map.cameraPosition;Tn!==void 0&&Tn.setValue(T,Ee.setFromMatrixPosition(b.matrixWorld)),de.logarithmicDepthBuffer&&Pt.setValue(T,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Pt.setValue(T,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,an=!0,si=!0)}if(H.isSkinnedMesh){Pt.setOptional(T,H,"bindMatrix"),Pt.setOptional(T,H,"bindMatrixInverse");const mn=H.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Pt.setValue(T,"boneTexture",mn.boneTexture,w))}H.isBatchedMesh&&(Pt.setOptional(T,H,"batchingTexture"),Pt.setValue(T,"batchingTexture",H._matricesTexture,w),Pt.setOptional(T,H,"batchingIdTexture"),Pt.setValue(T,"batchingIdTexture",H._indirectTexture,w),Pt.setOptional(T,H,"batchingColorTexture"),H._colorsTexture!==null&&Pt.setValue(T,"batchingColorTexture",H._colorsTexture,w));const zn=K.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&$e.update(H,K,on),(an||Ge.receiveShadow!==H.receiveShadow)&&(Ge.receiveShadow=H.receiveShadow,Pt.setValue(T,"receiveShadow",H.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(wn.envMap.value=we,wn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&B.environment!==null&&(wn.envMapIntensity.value=B.environmentIntensity),an&&(Pt.setValue(T,"toneMappingExposure",g.toneMappingExposure),Ge.needsLights&&Tt(wn,si),me&&Q.fog===!0&&_e.refreshFogUniforms(wn,me),_e.refreshMaterialUniforms(wn,Q,$,ie,p.state.transmissionRenderTarget[b.id]),ma.upload(T,Me(Ge),wn,w)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ma.upload(T,Me(Ge),wn,w),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Pt.setValue(T,"center",H.center),Pt.setValue(T,"modelViewMatrix",H.modelViewMatrix),Pt.setValue(T,"normalMatrix",H.normalMatrix),Pt.setValue(T,"modelMatrix",H.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const mn=Q.uniformsGroups;for(let Tn=0,ll=mn.length;Tn<ll;Tn++){const os=mn[Tn];W.update(os,on),W.bind(os,on)}}return on}function Tt(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function Ft(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,B,K){J.get(b.texture).__webglTexture=B,J.get(b.depthTexture).__webglTexture=K;const Q=J.get(b);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=K===void 0,Q.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,B){const K=J.get(b);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0};const pn=T.createFramebuffer();this.setRenderTarget=function(b,B=0,K=0){C=b,R=B,P=K;let Q=!0,H=null,me=!1,Pe=!1;if(b){const we=J.get(b);if(we.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(T.FRAMEBUFFER,null),Q=!1;else if(we.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(we.__hasExternalTextures)w.rebindTextures(b,J.get(b.texture).__webglTexture,J.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ze=b.depthTexture;if(we.__boundDepthTexture!==ze){if(ze!==null&&J.has(ze)&&(b.width!==ze.image.width||b.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const Se=b.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(Pe=!0);const Ue=J.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ue[B])?H=Ue[B][K]:H=Ue[B],me=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?H=J.get(b).__webglMultisampledFramebuffer:Array.isArray(Ue)?H=Ue[K]:H=Ue,L.copy(b.viewport),X.copy(b.scissor),j=b.scissorTest}else L.copy(ke).multiplyScalar($).floor(),X.copy(qe).multiplyScalar($).floor(),j=st;if(K!==0&&(H=pn),oe.bindFramebuffer(T.FRAMEBUFFER,H)&&Q&&oe.drawBuffers(b,H),oe.viewport(L),oe.scissor(X),oe.setScissorTest(j),me){const we=J.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+B,we.__webglTexture,K)}else if(Pe){const we=J.get(b.texture),Se=B;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,we.__webglTexture,K,Se)}else if(b!==null&&K!==0){const we=J.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,we.__webglTexture,K)}E=-1},this.readRenderTargetPixels=function(b,B,K,Q,H,me,Pe){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=J.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe]),Te){oe.bindFramebuffer(T.FRAMEBUFFER,Te);try{const we=b.texture,Se=we.format,Ue=we.type;if(!de.textureFormatReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-Q&&K>=0&&K<=b.height-H&&T.readPixels(B,K,Q,H,ot.convert(Se),ot.convert(Ue),me)}finally{const we=C!==null?J.get(C).__webglFramebuffer:null;oe.bindFramebuffer(T.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(b,B,K,Q,H,me,Pe){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=J.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe]),Te){const we=b.texture,Se=we.format,Ue=we.type;if(!de.textureFormatReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=b.width-Q&&K>=0&&K<=b.height-H){oe.bindFramebuffer(T.FRAMEBUFFER,Te);const ze=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,ze),T.bufferData(T.PIXEL_PACK_BUFFER,me.byteLength,T.STREAM_READ),T.readPixels(B,K,Q,H,ot.convert(Se),ot.convert(Ue),0);const rt=C!==null?J.get(C).__webglFramebuffer:null;oe.bindFramebuffer(T.FRAMEBUFFER,rt);const ht=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await tx(T,ht,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,ze),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,me),T.deleteBuffer(ze),T.deleteSync(ht),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,B=null,K=0){b.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1]);const Q=Math.pow(2,-K),H=Math.floor(b.image.width*Q),me=Math.floor(b.image.height*Q),Pe=B!==null?B.x:0,Te=B!==null?B.y:0;w.setTexture2D(b,0),T.copyTexSubImage2D(T.TEXTURE_2D,K,0,0,Pe,Te,H,me),oe.unbindTexture()};const Wt=T.createFramebuffer(),Ot=T.createFramebuffer();this.copyTextureToTexture=function(b,B,K=null,Q=null,H=0,me=null){b.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,b=arguments[1],B=arguments[2],me=arguments[3]||0,K=null),me===null&&(H!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=H,H=0):me=0);let Pe,Te,we,Se,Ue,ze,rt,ht,gt;const je=b.isCompressedTexture?b.mipmaps[me]:b.image;if(K!==null)Pe=K.max.x-K.min.x,Te=K.max.y-K.min.y,we=K.isBox3?K.max.z-K.min.z:1,Se=K.min.x,Ue=K.min.y,ze=K.isBox3?K.min.z:0;else{const zn=Math.pow(2,-H);Pe=Math.floor(je.width*zn),Te=Math.floor(je.height*zn),b.isDataArrayTexture?we=je.depth:b.isData3DTexture?we=Math.floor(je.depth*zn):we=1,Se=0,Ue=0,ze=0}Q!==null?(rt=Q.x,ht=Q.y,gt=Q.z):(rt=0,ht=0,gt=0);const Ze=ot.convert(B.format),Ge=ot.convert(B.type);let Et;B.isData3DTexture?(w.setTexture3D(B,0),Et=T.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(w.setTexture2DArray(B,0),Et=T.TEXTURE_2D_ARRAY):(w.setTexture2D(B,0),Et=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,B.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,B.unpackAlignment);const mt=T.getParameter(T.UNPACK_ROW_LENGTH),on=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ii=T.getParameter(T.UNPACK_SKIP_PIXELS),an=T.getParameter(T.UNPACK_SKIP_ROWS),si=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,je.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,je.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Se),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ue),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ze);const Pt=b.isDataArrayTexture||b.isData3DTexture,wn=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){const zn=J.get(b),mn=J.get(B),Tn=J.get(zn.__renderTarget),ll=J.get(mn.__renderTarget);oe.bindFramebuffer(T.READ_FRAMEBUFFER,Tn.__webglFramebuffer),oe.bindFramebuffer(T.DRAW_FRAMEBUFFER,ll.__webglFramebuffer);for(let os=0;os<we;os++)Pt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,J.get(b).__webglTexture,H,ze+os),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,J.get(B).__webglTexture,me,gt+os)),T.blitFramebuffer(Se,Ue,Pe,Te,rt,ht,Pe,Te,T.DEPTH_BUFFER_BIT,T.NEAREST);oe.bindFramebuffer(T.READ_FRAMEBUFFER,null),oe.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||J.has(b)){const zn=J.get(b),mn=J.get(B);oe.bindFramebuffer(T.READ_FRAMEBUFFER,Wt),oe.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ot);for(let Tn=0;Tn<we;Tn++)Pt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,zn.__webglTexture,H,ze+Tn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,zn.__webglTexture,H),wn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,mn.__webglTexture,me,gt+Tn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,mn.__webglTexture,me),H!==0?T.blitFramebuffer(Se,Ue,Pe,Te,rt,ht,Pe,Te,T.COLOR_BUFFER_BIT,T.NEAREST):wn?T.copyTexSubImage3D(Et,me,rt,ht,gt+Tn,Se,Ue,Pe,Te):T.copyTexSubImage2D(Et,me,rt,ht,Se,Ue,Pe,Te);oe.bindFramebuffer(T.READ_FRAMEBUFFER,null),oe.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else wn?b.isDataTexture||b.isData3DTexture?T.texSubImage3D(Et,me,rt,ht,gt,Pe,Te,we,Ze,Ge,je.data):B.isCompressedArrayTexture?T.compressedTexSubImage3D(Et,me,rt,ht,gt,Pe,Te,we,Ze,je.data):T.texSubImage3D(Et,me,rt,ht,gt,Pe,Te,we,Ze,Ge,je):b.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,me,rt,ht,Pe,Te,Ze,Ge,je.data):b.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,me,rt,ht,je.width,je.height,Ze,je.data):T.texSubImage2D(T.TEXTURE_2D,me,rt,ht,Pe,Te,Ze,Ge,je);T.pixelStorei(T.UNPACK_ROW_LENGTH,mt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,on),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ii),T.pixelStorei(T.UNPACK_SKIP_ROWS,an),T.pixelStorei(T.UNPACK_SKIP_IMAGES,si),me===0&&B.generateMipmaps&&T.generateMipmap(Et),oe.unbindTexture()},this.copyTextureToTexture3D=function(b,B,K=null,Q=null,H=0){return b.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Q=arguments[1]||null,b=arguments[2],B=arguments[3],H=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,B,K,Q,H)},this.initRenderTarget=function(b){J.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),oe.unbindTexture()},this.resetState=function(){R=0,P=0,C=null,oe.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}const Ub={class:"habbo-room-badge"},Ob={class:"badge-text"},Nb={key:0,class:"badge-count"},Fb={key:0,class:"habbo-chat-bubble","aria-live":"polite"},Bb={class:"chat-msg"},zb={key:1,class:"habbo-tooltip"},qt=10,ia=3.55,Qs=.42,er=.52,kb=Cu({__name:"ControlRoom3D",props:{variant:{default:"control"},stations:{default:()=>[]},activeStationId:{default:""},nextStationId:{default:""}},emits:["select-station"],setup(n,{emit:e}){const t=n,i=e;function s(G,O){return[G-(qt-1)/2,O-(qt-1)/2]}function r(G,O){const z=Math.round(G+(qt-1)/2),pe=Math.round(O+(qt-1)/2);return[Ht.clamp(z,0,qt-1),Ht.clamp(pe,0,qt-1)]}function o(G,O){return`${G},${O}`}const a=sn(null),l=sn(!1),c=sn(null),u=sn(null),f=sn(1),d=sn("");let h;function _(G,O=4200){d.value=G,h&&clearTimeout(h),h=setTimeout(()=>{d.value=""},O)}const y=Oi(()=>{var G;return((G=t.stations)==null?void 0:G.filter(O=>O.completed).length)??0}),m=Oi(()=>{var G;return((G=t.stations)==null?void 0:G.length)||5});let p,v,x,g,D,R=0,P,C,E,M,L,X,j,q,N,ee=99;const ie=new Kx,$=new We(-99,-99),ce=[],De=new Set,ke=[],qe=[],st=[],le=[];let be=[];const Ce={w:!1,a:!1,s:!1,d:!1},[Le,Ye]=s(4,4),Ee={x:Le,z:Ye,targetRotation:Math.PI*.25,walkCycle:0};let Ie=[],A=null;function I(G){var z;return((z=t.stations)==null?void 0:z.find(pe=>pe.id===G.stationId))??G.fallbackStation}function te(G){var z;const O=(z=t.stations)==null?void 0:z.find(pe=>pe.id===G);return O!=null&&O.completed||!t.nextStationId?!0:G===t.nextStationId}function T(G,O){return G<0||G>=qt||O<0||O>=qt?!1:!De.has(o(G,O))}function fe(G,O){if(G[0]===O[0]&&G[1]===O[1])return[];if(!T(O[0],O[1]))return[];const z=[G],pe=new Map;pe.set(o(G[0],G[1]),null);const ae=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];for(;z.length>0;){const ve=z.shift();if(ve[0]===O[0]&&ve[1]===O[1]){const xe=[];let Me=ve;for(;Me&&!(Me[0]===G[0]&&Me[1]===G[1]);)xe.unshift(Me),Me=pe.get(o(Me[0],Me[1]))??null;return xe}for(const[xe,Me]of ae){const Xe=ve[0]+xe,it=ve[1]+Me;if(!T(Xe,it)||xe!==0&&Me!==0&&(!T(ve[0]+xe,ve[1])||!T(ve[0],ve[1]+Me)))continue;const Tt=o(Xe,it);pe.has(Tt)||(pe.set(Tt,ve),z.push([Xe,it]))}}return[]}function re(G){G.forEach(([O,z])=>De.add(o(O,z)))}function de(G,O=1,z=1){const pe=new Px(G);return pe.colorSpace=Rn,pe.magFilter=Fn,pe.minFilter=Fn,pe.generateMipmaps=!1,(O!==1||z!==1)&&(pe.wrapS=Ss,pe.wrapT=Ss,pe.repeat.set(O,z)),le.push(pe),pe}function oe(){const G=document.createElement("canvas");G.width=64,G.height=64;const O=G.getContext("2d"),z=(pe,ae,ve,xe,Me)=>{O.fillStyle=ve,O.fillRect(pe,ae,32,32),O.fillStyle=xe,O.fillRect(pe,ae,32,2),O.fillRect(pe,ae,2,32),O.fillStyle=Me,O.fillRect(pe,ae+30,32,2),O.fillRect(pe+30,ae,2,32),O.fillStyle=Me,O.fillRect(pe+4,ae+4,2,2),O.fillRect(pe+26,ae+26,2,2)};return z(0,0,"#ded4ee","#f3edfc","#b7a8d3"),z(32,0,"#cfc3e4","#e6ddf5","#a594c5"),z(0,32,"#cfc3e4","#e6ddf5","#a594c5"),z(32,32,"#ded4ee","#f3edfc","#b7a8d3"),de(G,qt/2,qt/2)}function he(){const G=document.createElement("canvas");G.width=160,G.height=80;const O=G.getContext("2d");O.fillStyle="#e7def5",O.fillRect(0,0,160,48);for(let z=0;z<160;z+=32)O.fillStyle="#d7cbe9",O.fillRect(z,0,2,48),O.fillStyle="#f4effc",O.fillRect(z+2,0,1,48);O.fillStyle="#4e3c7a",O.fillRect(0,46,160,4),O.fillStyle="#6feef8",O.fillRect(0,48,160,2),O.fillStyle="#a997cc",O.fillRect(0,50,160,22);for(let z=0;z<160;z+=16)O.fillStyle="#9784bc",O.fillRect(z,52,2,18);return O.fillStyle="#4c3c73",O.fillRect(0,72,160,8),O.fillStyle="#6b5896",O.fillRect(0,72,160,2),de(G,2,1)}function J(){const G=document.createElement("canvas");G.width=96,G.height=96;const O=G.getContext("2d");O.fillStyle="#2d2054",O.fillRect(0,0,96,96),O.fillStyle="#5ef2ff",O.fillRect(3,3,90,90),O.fillStyle="#3b2b6e",O.fillRect(6,6,84,84),O.fillStyle="#ff9ebb";for(let z=10;z<86;z+=6)O.fillRect(z,9,3,2),O.fillRect(z,85,3,2),O.fillRect(9,z,2,3),O.fillRect(85,z,2,3);O.fillStyle="#483582",O.fillRect(14,14,68,68);for(let z=14;z<82;z+=4)for(let pe=14;pe<82;pe+=4)(pe+z)%8===0&&(O.fillStyle="#533e91",O.fillRect(pe,z,2,2));return O.fillStyle="#ffe066",O.fillRect(38,38,20,20),O.fillStyle="#2d2054",O.fillRect(41,41,14,14),O.fillStyle="#7fddb9",O.fillRect(44,44,8,8),de(G)}function w(){const G=document.createElement("canvas");G.width=96,G.height=56;const O=G.getContext("2d");["#1c1440","#2b1c5a","#452675","#6b358a","#9c4c8f","#d97a96","#f2b28c"].forEach((ve,xe)=>{O.fillStyle=ve,O.fillRect(0,xe*6,96,7)});const pe=[[10,6],[24,11],[38,5],[55,9],[72,6],[86,12],[18,18],[64,15]];return O.fillStyle="#fff5d6",pe.forEach(([ve,xe])=>O.fillRect(ve,xe,2,2)),O.fillStyle="#ffe066",O.fillRect(76,8,7,7),O.fillStyle="#2b1c5a",O.fillRect(79,8,5,5),[{x:2,w:14,h:22,c:"#231747"},{x:15,w:16,h:30,c:"#1a1138"},{x:30,w:12,h:20,c:"#291c52"},{x:41,w:18,h:33,c:"#180f33"},{x:58,w:14,h:24,c:"#24184a"},{x:71,w:22,h:28,c:"#1b123b"}].forEach(ve=>{const xe=56-ve.h;O.fillStyle=ve.c,O.fillRect(ve.x,xe,ve.w,ve.h);for(let Me=xe+3;Me<53;Me+=5)for(let Xe=ve.x+2;Xe<ve.x+ve.w-3;Xe+=4)(Xe*7+Me*13)%3!==0&&(O.fillStyle=(Xe+Me)%5===0?"#5ef2ff":"#ffe066",O.fillRect(Xe,Me,2,2))}),de(G)}function S(){const G=document.createElement("canvas");G.width=32,G.height=32;const O=G.getContext("2d");O.fillStyle="#2a2050",O.fillRect(0,0,32,32),O.fillStyle="#534387",O.fillRect(0,0,32,4),O.fillRect(0,28,32,4),O.fillStyle="#3d2f6e",O.fillRect(0,5,32,22),O.fillStyle="#5ef2ff";for(const pe of[4,18])O.fillRect(pe,14,6,4),O.fillRect(pe+4,11,3,10),O.fillRect(pe+6,13,2,6),O.fillRect(pe+8,15,2,2);const z=de(G,1,1);return z.wrapS=Ss,z.wrapT=Ss,st.push(z),z}function F(G){const O=document.createElement("canvas");O.width=96,O.height=54;const z=O.getContext("2d");if(z.fillStyle="#140e29",z.fillRect(0,0,96,54),z.fillStyle="#2f2359",z.fillRect(0,0,96,8),z.fillStyle="#ff6a8e",z.fillRect(3,2,3,3),z.fillStyle="#ffe066",z.fillRect(8,2,3,3),z.fillStyle="#7fddb9",z.fillRect(13,2,3,3),G==="noc"){const pe=["#7fddb9","#5ef2ff","#ffe066","#ff9ebb"];for(let ve=0;ve<4;ve++)z.fillStyle="#251c47",z.fillRect(4+ve*22,12,19,14),z.fillStyle=pe[ve],z.fillRect(6+ve*22,14,10,3),z.fillStyle="#e5dced",z.fillRect(6+ve*22,19,14,4);z.fillStyle="#5ef2ff",[40,40,38,34,43,31,40,40,37,35,42,33,39,40,38,35,41,39].forEach((ve,xe)=>{z.fillRect(4+xe*5,ve,4,2)}),z.fillStyle="#ff9ebb",z.fillRect(4,47,88,2)}else if(G==="git")z.fillStyle="#7fddb9",z.fillRect(8,18,80,3),z.fillStyle="#ff9ebb",z.fillRect(28,18,3,18),z.fillRect(28,34,40,3),z.fillRect(68,18,3,19),[{x:10,y:16,c:"#7fddb9"},{x:26,y:16,c:"#5ef2ff"},{x:42,y:32,c:"#ff9ebb"},{x:56,y:32,c:"#ffe066"},{x:66,y:16,c:"#7fddb9"},{x:82,y:16,c:"#5ef2ff"}].forEach(ae=>{z.fillStyle="#140e29",z.fillRect(ae.x-1,ae.y-1,9,9),z.fillStyle=ae.c,z.fillRect(ae.x,ae.y,7,7)});else if(G==="terminal"){const pe=["#7fddb9","#5ef2ff","#ff9ebb","#ffe066","#e5dced"];for(let ae=0;ae<6;ae++)z.fillStyle="#7fddb9",z.fillRect(4,12+ae*6,4,3),z.fillStyle=pe[ae%pe.length],z.fillRect(11,12+ae*6,22+ae*19%45,3);z.fillStyle="#ffffff",z.fillRect(11,46,5,3)}else if(G==="docker"){const pe=["#5ef2ff","#7fddb9","#c39bff"];for(let ae=0;ae<2;ae++)for(let ve=0;ve<3;ve++)z.fillStyle=pe[(ae+ve)%3],z.fillRect(10+ve*26,14+ae*17,20,12),z.fillStyle="#140e29",z.fillRect(13+ve*26,17+ae*17,4,6),z.fillRect(20+ve*26,17+ae*17,4,6)}else[.78,.45,.9,.62,.52,.85].forEach((ae,ve)=>{const xe=8+ve*14,Me=Math.round(ae*32);z.fillStyle="#251c47",z.fillRect(xe,14,9,34),z.fillStyle=ae>.82?"#ff9ebb":"#7fddb9",z.fillRect(xe,48-Me,9,Me)});return de(O)}let V;function ne(){return V||(V=new pa({color:"#21153b",transparent:!0,opacity:.52})),V}function Z(G,O=.84,z=.02){return new Ci({color:G,roughness:O,metalness:z})}function Y(G,O,z,pe,ae){const ve=new An(...O),xe=new Ci({color:ae!=null&&ae.map?"#ffffff":pe,map:ae==null?void 0:ae.map,roughness:(ae==null?void 0:ae.roughness)??.82,metalness:(ae==null?void 0:ae.metalness)??.02,emissive:ae!=null&&ae.emissive?new _t(ae.emissive):new _t("#000000"),emissiveIntensity:(ae==null?void 0:ae.emissiveIntensity)??0}),Me=new et(ve,xe);if(Me.position.set(...z),Me.castShadow=(ae==null?void 0:ae.castShadow)??!0,Me.receiveShadow=(ae==null?void 0:ae.receiveShadow)??!0,(ae==null?void 0:ae.outline)!==!1){const Xe=new oi(ve),it=new Yn(Xe,ne());Me.add(it)}return G.add(Me),Me}function _e(G,O,z,pe=.055,ae=2.5,ve=0,xe){const Me=new Ci({color:z,emissive:z,emissiveIntensity:.9,roughness:.25}),Xe=new et(new An(pe,pe,pe),Me);return Xe.position.set(...O),G.add(Xe),ke.push({mesh:Xe,speed:ae,offset:ve,stationId:xe}),Xe}function Ae(G,O,z,pe,ae,ve){z.traverse(H=>{H.userData.stationId=G});const[xe,Me]=s(pe[0],pe[1]),Xe=new Un(.88,.88),it=new In({color:"#5ef2ff",transparent:!0,opacity:.24,depthWrite:!1}),Tt=new et(Xe,it);Tt.rotation.x=-Math.PI/2,Tt.position.set(xe,.018,Me),Tt.userData.stationId=G,v==null||v.add(Tt);const Ft=new oi(new An(.9,.02,.9)),pn=new pa({color:"#5ef2ff",transparent:!0,opacity:.9}),Wt=new Yn(Ft,pn);Wt.position.set(xe,.02,Me),v==null||v.add(Wt);const Ot=new bt,b=new Zu(.22,0),B=new Ci({color:"#ffe066",emissive:"#ffe066",emissiveIntensity:.55,roughness:.25}),K=new et(b,B);K.scale.set(.85,1.2,.85);const Q=new oi(b);K.add(new Yn(Q,ne())),Ot.add(K),Ot.position.set(ve[0],ve[1],ve[2]),Ot.userData.baseY=ve[1],Ot.traverse(H=>{H.userData.stationId=G}),v==null||v.add(Ot),ce.push({stationId:G,fallbackStation:O,meshGroup:z,interactTile:pe,lookAtTile:ae,tileHighlight:Tt,tileBorder:Wt,beacon:K,marker:Ot})}function Je(){if(!v)return;const G=new bt,O=oe(),z=new Ci({map:O,roughness:.88,metalness:.02}),pe=new et(new Un(qt,qt),z);pe.rotation.x=-Math.PI/2,pe.position.y=0,pe.receiveShadow=!0,G.add(pe),j=new et(new Un(qt,qt),new In({visible:!1})),j.rotation.x=-Math.PI/2,j.position.y=.005,G.add(j),Y(G,[qt+.02,.12,qt+.02],[0,-.065,0],"#6c5a99",{castShadow:!1}),Y(G,[qt+.02,er-.12,qt+.02],[0,-.12-(er-.12)/2,0],"#37295c",{castShadow:!1});const ae=he(),ve=new Ci({map:ae,roughness:.86}),xe=Z("#8d7bb8",.78),Me=Z("#44336e",.85),Xe=qt+Qs,it=new An(Qs,ia+er,Xe),Tt=[ve,Me,xe,Me,Me,Me],Ft=new et(it,Tt);Ft.position.set(-5-Qs/2,(ia-er)/2,-Qs/2),Ft.receiveShadow=!0,Ft.castShadow=!0,Ft.add(new Yn(new oi(it),ne())),G.add(Ft);const pn=new An(qt,ia+er,Qs),Wt=[Me,Me,xe,Me,ve,Me],Ot=new et(pn,Wt);Ot.position.set(0,(ia-er)/2,-5-Qs/2),Ot.receiveShadow=!0,Ot.castShadow=!0,Ot.add(new Yn(new oi(pn),ne())),G.add(Ot);const[,b]=s(0,8),B=new bt;Y(B,[.12,2.25,1.12],[.02,1.12,0],"#5a478a"),Y(B,[.1,2.04,.86],[.05,1.02,0],"#160f2b",{outline:!1}),Y(B,[.14,.04,.86],[.06,.03,0],"#5ef2ff",{emissive:"#5ef2ff",emissiveIntensity:.7,outline:!1}),Y(B,[.1,.24,.74],[.06,2.48,0],"#2c1f52"),Y(B,[.04,.12,.56],[.11,2.48,0],"#7fddb9",{emissive:"#7fddb9",emissiveIntensity:.75,outline:!1}),B.position.set(-5,0,b),G.add(B);const[K,Q]=s(0,8);Y(G,[.84,.025,.9],[K,.012,Q],"#ff9ebb",{castShadow:!1}),Y(G,[.64,.03,.7],[K,.015,Q],"#4c3880",{castShadow:!1,outline:!1});const[H]=s(7,0),me=new bt;Y(me,[2.7,1.65,.14],[0,0,0],"#f0e6fa"),Y(me,[2.84,.12,.24],[0,-.85,.05],"#fff5ed");const Pe=w(),Te=new In({map:Pe}),we=new et(new Un(2.44,1.38),Te);we.position.set(0,0,.08),me.add(we),Y(me,[.08,1.44,.06],[-.82,0,.09],"#f0e6fa",{outline:!1}),Y(me,[.08,1.44,.06],[.82,0,.09],"#f0e6fa",{outline:!1}),Y(me,[2.46,.07,.06],[0,.2,.09],"#f0e6fa",{outline:!1}),me.position.set(H,2.15,-5+.06),G.add(me);const[Se,Ue]=s(4,4),ze=J(),rt=new An(3.04,.03,3.04),ht=[Z("#2d2054"),Z("#2d2054"),new Ci({map:ze,roughness:.92}),Z("#2d2054"),Z("#2d2054"),Z("#2d2054")],gt=new et(rt,ht);gt.position.set(Se,.015,Ue),gt.receiveShadow=!0,gt.add(new Yn(new oi(rt),ne())),G.add(gt);const[,je]=s(0,7);Y(G,[.08,.72,.62],[-5+.05,2.25,je],"#ffe066"),Y(G,[.04,.56,.48],[-5+.09,2.25,je],"#2a2050",{outline:!1}),Y(G,[.03,.16,.3],[-5+.11,2.34,je],"#ff9ebb",{outline:!1}),Y(G,[.03,.14,.24],[-5+.11,2.12,je],"#5ef2ff",{outline:!1}),v.add(G)}function ye(G,O,z=0,pe){const[ae,ve]=s(G,O),xe=new bt;Y(xe,[.84,2.15,.78],[0,1.075,0],"#8678ad"),Y(xe,[.88,.12,.82],[0,2.18,0],"#b5a7d9"),Y(xe,[.7,1.86,.08],[0,1.08,.39],"#251c42");for(let Me=0;Me<5;Me++){const Xe=.34+Me*.36;Y(xe,[.62,.26,.06],[0,Xe,.43],Me%2?"#4d3f75":"#3d3063"),Y(xe,[.22,.12,.03],[.14,Xe,.47],"#1c1433",{outline:!1});for(let it=0;it<3;it++){const Tt=["#7fddb9","#ffe066","#5ef2ff"][it];_e(xe,[-.22+it*.09,Xe,.48],Tt,.048,2.2+(Me+it)%3*1.4,Me*1.1+it*.6,pe)}}return xe.position.set(ae,0,ve),xe.rotation.y=z,v==null||v.add(xe),xe}function Oe(G,O,z=!1){const[pe,ae]=s(G,O),ve=new bt;return Y(ve,[.56,.46,.56],[0,.23,0],"#d99873"),Y(ve,[.64,.12,.64],[0,.48,0],"#e8b08e"),Y(ve,[.48,.06,.48],[0,.53,0],"#5e4434",{outline:!1}),z?(Y(ve,[.16,.85,.16],[0,.94,0],"#7a593f"),[{y:1.38,s:.72,c:"#5aa878"},{y:1.62,s:.58,c:"#74c48f"},{y:1.84,s:.38,c:"#92dba9"}].forEach((Me,Xe)=>{const it=Y(ve,[Me.s,.22,Me.s],[0,Me.y,0],Me.c);it.rotation.y=Xe*.55})):[{pos:[0,.82,0],size:[.58,.44,.58],c:"#5ea87c"},{pos:[-.14,1.06,.1],size:[.36,.3,.36],c:"#7fddb9"},{pos:[.15,.98,-.1],size:[.34,.28,.34],c:"#74c48f"}].forEach(Me=>Y(ve,Me.size,Me.pos,Me.c)),ve.position.set(pe,0,ae),v==null||v.add(ve),ve}function Ke(G,O){const[z,pe]=s(G,O),ae=new bt;Y(ae,[.84,.78,.76],[0,.39,0],"#f3e9f7"),Y(ae,[.88,.08,.8],[0,.81,0],"#ff9ebb"),Y(ae,[.68,.52,.05],[0,.38,.39],"#c5b4e3"),Y(ae,[.46,.56,.4],[-.1,1.13,-.05],"#5ef2ff"),Y(ae,[.32,.26,.24],[-.1,1.04,.1],"#251c42"),Y(ae,[.16,.16,.16],[.24,.93,.16],"#ffe066"),_e(ae,[.05,1.32,.17],"#7fddb9",.05,1.8,.4);for(let ve=0;ve<3;ve++){const xe=new et(new An(.07,.07,.07),new In({color:"#ffffff",transparent:!0,opacity:.6}));xe.position.set(.24,1.1+ve*.14,.16),ae.add(xe),be.push({mesh:xe,offset:ve*2.1})}return ae.position.set(z,0,pe),v==null||v.add(ae),ae}function $e(){const[G,O]=s(6,2),[z]=s(7,2),pe=(G+z)/2,ae=new bt;Y(ae,[1.9,.12,.88],[0,.78,0],"#f6eef9"),Y(ae,[1.86,.05,.06],[0,.72,.44],"#5ef2ff",{emissive:"#5ef2ff",emissiveIntensity:.55,outline:!1}),Y(ae,[.22,.74,.74],[-.78,.37,0],"#6c5a99"),Y(ae,[.22,.74,.74],[.78,.37,0],"#6c5a99"),Y(ae,[.34,.52,.5],[.46,.26,0],"#37295c"),_e(ae,[.46,.42,.27],"#5ef2ff",.05,3,0,"linux"),Y(ae,[.58,.04,.2],[-.15,.86,.2],"#37295c"),Y(ae,[.12,.04,.16],[.28,.86,.22],"#5ef2ff"),Y(ae,[.13,.14,.13],[-.72,.91,.22],"#ff9ebb"),[{pos:[0,1.24,-.14],rotY:0,type:"terminal"},{pos:[-.62,1.22,-.06],rotY:.28,type:"noc"},{pos:[.62,1.22,-.06],rotY:-.28,type:"metrics"}].forEach(Me=>{const Xe=new bt;Y(Xe,[.1,.26,.1],[0,-.26,-.05],"#584880"),Y(Xe,[.26,.05,.2],[0,-.38,0],"#584880"),Y(Xe,[.58,.42,.14],[0,0,0],"#37295c");const it=F(Me.type),Tt=new et(new Un(.5,.34),new In({map:it}));Tt.position.set(0,0,.075),Xe.add(Tt),Xe.position.set(...Me.pos),Xe.rotation.y=Me.rotY,ae.add(Xe)});const xe=new bt;return Y(xe,[.56,.1,.56],[0,.46,0],"#5ef2ff"),Y(xe,[.56,.54,.12],[0,.74,.24],"#5ef2ff"),Y(xe,[.1,.24,.5],[-.28,.62,0],"#45c8d9"),Y(xe,[.1,.24,.5],[.28,.62,0],"#45c8d9"),Y(xe,[.12,.38,.12],[0,.22,0],"#37295c"),Y(xe,[.46,.07,.46],[0,.04,0],"#37295c"),xe.position.set(.5,0,.92),xe.rotation.y=-.35,ae.add(xe),ae.position.set(pe,0,O),v==null||v.add(ae),ae}function Ne(){const[G,O]=s(0,2),[,z]=s(0,3),pe=(O+z)/2,ae=new bt;Y(ae,[.76,.88,1.82],[-.08,.44,0],"#5b4b85"),Y(ae,[.82,.08,1.88],[-.08,.91,0],"#ede4f7"),Y(ae,[.28,.06,.68],[.06,.98,.22],"#291f47"),Y(ae,[.36,.24,.48],[-.06,1.07,-.52],"#7fddb9"),_e(ae,[.14,1.08,-.52],"#7fddb9",.055,2.8,.2,"git"),_e(ae,[.14,1.08,-.38],"#ffe066",.055,3.6,1.1,"git");const ve=new bt;Y(ve,[.14,1.32,1.94],[0,0,0],"#2c2052");const xe=F("git"),Me=new et(new Un(1.74,1.12),new In({map:xe}));return Me.rotation.y=Math.PI/2,Me.position.set(.08,0,0),ve.add(Me),ve.position.set(-.42,2.1,0),ae.add(ve),ae.position.set(G,0,pe),v==null||v.add(ae),ae}function dt(){const[G,O]=s(0,5),z=new bt;Y(z,[.94,.14,1.92],[0,.07,.5],"#43346b"),Y(z,[.94,.14,.94],[1,.07,0],"#43346b");const pe=(it,Tt,Ft,pn)=>{const Wt=new bt;Y(Wt,[.84,.68,.86],[0,0,0],pn,{roughness:.6});for(let Ot=-.26;Ot<=.26;Ot+=.26)Y(Wt,[.87,.52,.06],[0,0,Ot],"#ffffff",{outline:!1,roughness:.4});Y(Wt,[.04,.18,.34],[.43,.14,-.14],"#1d1438",{outline:!1}),_e(Wt,[.44,.16,.24],"#7fddb9",.06,2.4,it+Tt+Ft,"docker"),Wt.position.set(it,Tt,Ft),z.add(Wt)};pe(0,.48,0,"#5ef2ff"),pe(0,.48,.98,"#c39bff"),pe(0,1.18,.46,"#7fddb9");const ae=new bt;Y(ae,[.76,.16,.76],[0,.22,0],"#35275c");const ve=new nl(.3,.3,.78,8),xe=new et(ve,new Ci({color:"#5ef2ff",emissive:"#5ef2ff",emissiveIntensity:.35,roughness:.3}));xe.position.y=.68,xe.castShadow=!0,xe.add(new Yn(new oi(ve),ne())),ae.add(xe);for(const it of[.48,.7,.92])Y(ae,[.68,.07,.68],[0,it,0],"#2c2052");Y(ae,[.76,.14,.76],[0,1.14,0],"#e7def5");const Me=F("docker"),Xe=new et(new Un(.46,.26),new In({map:Me}));return Xe.position.set(0,1.38,.12),Y(ae,[.54,.34,.1],[0,1.38,.06],"#2c2052"),ae.add(Xe),ae.position.set(1,0,0),z.add(ae),z.position.set(G,0,O),v==null||v.add(z),z}function ot(){const[G,O]=s(5,6),z=new bt,pe=["#7fddb9","#ffe066","#5ef2ff"],ae=S();for(let Me=0;Me<3;Me++){const Xe=new bt;Y(Xe,[.92,.26,.88],[0,.13,0],"#3b2c68"),Y(Xe,[.76,.08,.91],[0,.14,0],pe[Me],{emissive:pe[Me],emissiveIntensity:.45,outline:!1});const it=new An(.9,.08,.82),Tt=[Z("#2a2050"),Z("#2a2050"),new Ci({map:ae,roughness:.5}),Z("#2a2050"),Z("#2a2050"),Z("#2a2050")],Ft=new et(it,Tt);Ft.position.set(0,.3,0),Ft.receiveShadow=!0,Ft.add(new Yn(new oi(it),ne())),Xe.add(Ft),Xe.position.set(Me,0,0),z.add(Xe)}["#ff9ebb","#ffe066"].forEach((Me,Xe)=>{const it=new bt;Y(it,[.34,.34,.34],[0,.52,0],Me),Y(it,[.36,.06,.08],[0,.52,0],"#ffffff",{outline:!1}),z.add(it),qe.push({mesh:it,phase:Xe*.5})});const xe=new bt;return Y(xe,[.84,.92,.88],[0,.46,0],"#6c5a99"),Y(xe,[.88,.12,.92],[0,.96,0],"#ede4f7"),Y(xe,[.14,.52,.14],[-.34,1.24,-.32],"#37295c"),Y(xe,[.14,.52,.14],[-.34,1.24,.32],"#37295c"),Y(xe,[.16,.12,.82],[-.34,1.5,0],"#ffe066",{emissive:"#ffe066",emissiveIntensity:.6}),_e(xe,[.43,.65,.18],"#7fddb9",.065,3.2,.3,"cicd"),_e(xe,[.43,.65,0],"#ffe066",.065,2.4,1.1,"cicd"),_e(xe,[.43,.65,-.18],"#5ef2ff",.065,4,2,"cicd"),xe.position.set(3,0,0),z.add(xe),z.position.set(G,0,O),v==null||v.add(z),z}function wt(){const[G,O]=s(3,0),z=new bt;Y(z,[2.78,.82,.78],[0,.41,-.04],"#5b4b85"),Y(z,[2.86,.09,.84],[0,.86,-.04],"#f4ecfa");const pe=["#7fddb9","#5ef2ff","#ffe066","#ff9ebb"];for(let Me=0;Me<4;Me++)Y(z,[.22,.07,.2],[-.85+Me*.3,.94,.14],pe[Me],{emissive:pe[Me],emissiveIntensity:.35});Y(z,[.42,.28,.22],[.85,1.04,.04],"#2c2052"),_e(z,[.85,1.24,.04],"#ff9ebb",.08,3.8,0,"saude");const ae=new bt;Y(ae,[2.74,1.56,.16],[0,0,0],"#2c2052");const ve=F("noc"),xe=new et(new Un(2.52,1.34),new In({map:ve}));return xe.position.set(0,0,.09),ae.add(xe),ae.position.set(0,2.2,-.42),z.add(ae),z.position.set(G,0,O),v==null||v.add(z),z}function W(){const G=new bt,O=Z("#fff6ef",.72),z=Z("#ff9ebb",.75),pe=Z("#1d1436",.35),ae=Z("#5ef2ff",.4),ve=Z("#ffe066",.35),xe=new et(new Ku(.36,20),new In({color:"#1b1236",transparent:!0,opacity:.34,depthWrite:!1}));xe.rotation.x=-Math.PI/2,xe.position.y=.03,G.add(xe);for(const B of[-1,1]){const K=new bt;K.position.set(B*.15,.08,.05);const Q=new et(new yn(.105,16,12),O);Q.scale.set(.95,.62,1.22),Q.castShadow=!0,K.add(Q);for(const me of[-1,0,1]){const Pe=new et(new yn(.036,10,8),O);Pe.scale.set(.9,.78,1.05),Pe.position.set(me*.044,-.012,.105+(me===0?.015:0)),Pe.castShadow=!0,K.add(Pe)}const H=new et(new yn(.048,10,8),z);H.scale.set(1,.45,.9),H.position.set(0,-.042,.065),K.add(H),G.add(K),B===-1?L=K:X=K}const Me=new yn(.34,18,14),Xe=new et(Me,O);Xe.scale.set(.9,1,.82),Xe.position.set(0,.44,0),Xe.castShadow=!0,G.add(Xe);const it=new et(new yn(.22,14,12),Z("#ffe3f1",.8));it.scale.set(.85,.85,.45),it.position.set(0,.42,.22),G.add(it);for(const B of[-1,1]){const K=new bt;K.position.set(B*.3,.57,.05);const Q=new et(new Yu(.085,.16,10,14),O);Q.position.set(B*.05,-.1,.03),Q.rotation.z=B*-.32,Q.rotation.x=-.18,Q.castShadow=!0,K.add(Q);const H=new et(new yn(.072,12,10),O);H.scale.set(.95,.85,1.05),H.position.set(B*.085,-.2,.07),H.castShadow=!0,K.add(H);const me=new et(new yn(.048,10,8),z);me.scale.set(.9,.72,.55),me.position.set(B*.09,-.205,.12),K.add(me),G.add(K),B===-1?E=K:M=K}const Tt=new et(new Na(.25,.045,8,24),ae);Tt.position.set(0,.72,.01),Tt.rotation.x=Math.PI/2.1,G.add(Tt);const Ft=new et(new yn(.075,12,10),ve);Ft.position.set(0,.66,.26),G.add(Ft);const pn=new et(new yn(.49,24,18),O);pn.scale.set(1.06,.9,.84),pn.position.set(0,1.14,.02),pn.castShadow=!0,G.add(pn);for(const B of[-1,1]){const K=new Oa(.21,.46,4),Q=new et(K,O);Q.position.set(B*.33,1.56,0),Q.rotation.z=B===-1?.24:-.24,Q.rotation.y=Math.PI/4,Q.castShadow=!0,Q.add(new Yn(new oi(K),ne())),G.add(Q);const H=new et(new Oa(.11,.28,4),z);H.position.set(B*.33,1.56,.1),H.rotation.z=B===-1?.24:-.24,H.rotation.y=Math.PI/4,G.add(H);const me=new et(new yn(.08,14,12),pe);me.scale.set(.85,1.12,.5),me.position.set(B*.19,1.18,.39),G.add(me);const Pe=new et(new yn(.028,10,8),Z("#ffffff",.2));Pe.position.set(B*.19-.02,1.22,.43),G.add(Pe);const Te=new et(new yn(.085,12,10),z);Te.scale.set(1.2,.6,.3),Te.position.set(B*.34,1.05,.36),G.add(Te)}const Wt=new et(new yn(.055,10,8),Z("#e06c9f"));Wt.scale.set(1.2,.8,.6),Wt.position.set(0,1.08,.42),G.add(Wt);const Ot=new et(new Na(.065,.015,6,16,Math.PI),Z("#5c3d6e"));Ot.position.set(0,1,.42),Ot.rotation.z=Math.PI,G.add(Ot);const b=new vm([new k(0,.26,-.22),new k(.14,.24,-.48),new k(.18,.46,-.58),new k(.08,.64,-.5)]);C=new et(new ef(b,18,.065,8,!1),O),C.castShadow=!0,G.add(C),G.position.set(Ee.x,0,Ee.z),P=G,v==null||v.add(G)}function Be(){if(!v)return;q=new bt;const G=new et(new Un(.92,.92),new In({color:"#ffffff",transparent:!0,opacity:.26,depthWrite:!1}));G.rotation.x=-Math.PI/2,q.add(G);const O=new Yn(new oi(new An(.94,.025,.94)),new pa({color:"#ffffff",transparent:!0,opacity:.95}));q.add(O),q.position.set(0,.026,0),q.visible=!1,v.add(q),N=new et(new Qu(.22,.36,4),new In({color:"#5ef2ff",transparent:!0,opacity:.9,side:di,depthWrite:!1})),N.rotation.x=-Math.PI/2,N.rotation.z=Math.PI/4,N.position.set(0,.03,0),N.visible=!1,v.add(N)}function ue(){if(!a.value||!x)return;const G=a.value.clientWidth||860,O=a.value.clientHeight||460,z=G/O,ve=Math.max(12.2,16.4/z)/f.value,xe=ve*z;x.left=-xe/2,x.right=xe/2,x.top=ve/2,x.bottom=-ve/2,x.updateProjectionMatrix()}function ge(G){f.value=Number(Ht.clamp(f.value+G,.85,1.55).toFixed(2)),ue()}function Ve(){f.value=1,ue()}function He(){const G=ce.flatMap(z=>[z.meshGroup,z.tileHighlight,z.marker]),O=ie.intersectObjects(G,!0);if(O.length>0){const z=O[0].object.userData.stationId;return ce.find(pe=>pe.stationId===z)??null}return null}function lt(G){if(!a.value||!x||!v||t.variant==="station")return;const O=a.value.getBoundingClientRect();$.x=(G.clientX-O.left)/O.width*2-1,$.y=-((G.clientY-O.top)/O.height)*2+1,ie.setFromCamera($,x);const z=He();if(z){if(c.value=I(z),a.value.style.cursor="pointer",q){const[pe,ae]=s(z.interactTile[0],z.interactTile[1]);q.position.set(pe,.026,ae),q.visible=!0}return}if(c.value=null,j&&q){const pe=ie.intersectObject(j);if(pe.length>0){const ae=pe[0].point,[ve,xe]=r(ae.x,ae.z);if(T(ve,xe)){const[Me,Xe]=s(ve,xe);q.position.set(Me,.026,Xe),q.visible=!0,a.value.style.cursor="pointer";return}}q.visible=!1}a.value.style.cursor="default"}function Ut(){c.value=null,q&&(q.visible=!1)}function Yt(G,O){if(!N)return;const[z,pe]=s(G,O);N.position.set(z,.032,pe),N.visible=!0,ee=0}function Mt(G){var pe;if(!a.value||!x||!v||t.variant==="station")return;const O=a.value.getBoundingClientRect();$.x=(G.clientX-O.left)/O.width*2-1,$.y=-((G.clientY-O.top)/O.height)*2+1,ie.setFromCamera($,x);const z=He();if(z){const ae=I(z);if(!te(z.stationId)){const Xe=(pe=t.stations)==null?void 0:pe.find(it=>it.id===t.nextStationId);_(Xe?`Opa! Primeiro precisamos concluir a ${Xe.station} (${Xe.title})!`:"Essa estação ainda está bloqueada.");return}const[ve,xe]=s(z.interactTile[0],z.interactTile[1]),Me=Math.hypot(Ee.x-ve,Ee.z-xe);if(Yt(z.interactTile[0],z.interactTile[1]),Me<.6)i("select-station",z.stationId);else{const Xe=r(Ee.x,Ee.z),it=fe(Xe,z.interactTile);Ie=it.length>0?it:[z.interactTile],A=z,_(`Indo até a ${ae.station} · ${ae.title}!`,2600)}return}if(j){const ae=ie.intersectObject(j);if(ae.length>0){const ve=ae[0].point,xe=r(ve.x,ve.z);if(T(xe[0],xe[1])){const Me=r(Ee.x,Ee.z);Ie=fe(Me,xe),A=null,Yt(xe[0],xe[1])}}}}function bn(G){var pe;const O=(pe=G.target)==null?void 0:pe.tagName;if(O==="INPUT"||O==="TEXTAREA")return;const z=G.key.toLowerCase();(z==="w"||G.key==="ArrowUp")&&(Ce.w=!0,Ie=[],A=null),(z==="s"||G.key==="ArrowDown")&&(Ce.s=!0,Ie=[],A=null),(z==="a"||G.key==="ArrowLeft")&&(Ce.a=!0,Ie=[],A=null),(z==="d"||G.key==="ArrowRight")&&(Ce.d=!0,Ie=[],A=null),(z==="e"||G.key==="Enter")&&u.value&&t.variant==="control"&&te(u.value.id)&&i("select-station",u.value.id)}function Bn(G){const O=G.key.toLowerCase();(O==="w"||G.key==="ArrowUp")&&(Ce.w=!1),(O==="s"||G.key==="ArrowDown")&&(Ce.s=!1),(O==="a"||G.key==="ArrowLeft")&&(Ce.a=!1),(O==="d"||G.key==="ArrowRight")&&(Ce.d=!1)}function So(G,O,z){const pe=(O-G+Math.PI)%(Math.PI*2)-Math.PI;return G+(pe<-Math.PI?pe+Math.PI*2:pe)*z}function Mo(){var Pe;if(!a.value)return;ce.length=0,ke.length=0,qe.length=0,st.length=0,be=[],De.clear();const G=a.value.clientWidth||860,O=a.value.clientHeight||460;v=new Tx,v.background=null,x=new tf(-10,10,6,-6,.1,100),x.position.set(18,15.2,18),x.lookAt(0,1.18,0),ue(),p=new Ib({antialias:!0,alpha:!0}),p.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),p.setSize(G,O),p.shadowMap.enabled=!0,p.shadowMap.type=qp,p.outputColorSpace=Rn,p.toneMapping=jp,p.toneMappingExposure=1.08,a.value.appendChild(p.domElement),v.add(new Xx("#fff8ff","#6d5c94",1.65));const z=new Ad("#fff2e0",1.85);z.position.set(9,18,12),z.castShadow=!0,z.shadow.mapSize.set(1024,1024),z.shadow.camera.left=-9,z.shadow.camera.right=9,z.shadow.camera.top=9,z.shadow.camera.bottom=-9,z.shadow.bias=-8e-4,v.add(z);const pe=new Ad("#b4b8ff",.85);pe.position.set(-10,8,-8),v.add(pe),Je(),Be(),ye(0,0,0),ye(1,0,0),ye(5,0,0),Ke(8,0),Oe(9,0,!0),Oe(0,9,!1),re([[0,0],[1,0],[5,0],[8,0],[9,0],[0,9]]);const ae=$e();re([[6,2],[7,2],[7,3]]);const[ve,xe]=s(6.5,2);Ae("linux",{id:"linux",station:"Estação 01",title:"Permissões no Servidor"},ae,[6,3],[6,2],[ve,2.25,xe+.3]);const Me=Ne();re([[0,2],[0,3]]);const[Xe,it]=s(0,2.5);Ae("git",{id:"git",station:"Estação 02",title:"Controle de Versão"},Me,[1,3],[0,3],[Xe+.25,3.45,it]);const Tt=dt();re([[0,5],[0,6],[1,5]]);const[Ft,pn]=s(.4,5.4);Ae("docker",{id:"docker",station:"Estação 03",title:"Containers e Prontidão do Banco"},Tt,[1,6],[0,6],[Ft,2.25,pn]);const Wt=ot();re([[5,6],[6,6],[7,6],[8,6]]);const[Ot,b]=s(6.5,6);Ae("cicd",{id:"cicd",station:"Estação 04",title:"Pipeline de Automação (CI/CD)"},Wt,[6,7],[6,6],[Ot,1.95,b]);const B=wt();re([[2,0],[3,0],[4,0]]);const[K,Q]=s(3,0);if(Ae("saude",{id:"saude",station:"Estação 05",title:"Observabilidade e Causa Raiz"},B,[3,1],[3,0],[K,3.3,Q]),t.variant==="station"&&t.activeStationId){const Te=ce.find(we=>we.stationId===t.activeStationId);if(Te){const[we,Se]=s(Te.interactTile[0],Te.interactTile[1]),[Ue,ze]=s(Te.lookAtTile[0],Te.lookAtTile[1]);Ee.x=we,Ee.z=Se,Ee.targetRotation=Math.atan2(Ue-we,ze-Se)}}else{const[Te,we]=s(4,4);Ee.x=Te,Ee.z=we,Ee.targetRotation=Math.PI*.25}if(W(),t.variant==="control"){const Te=(Pe=t.stations)==null?void 0:Pe.find(we=>we.id===t.nextStationId);Te&&_(`Clique no piso para andar ou na ${Te.station} (${Te.title})!`,5200)}D=new Yx;const H=window.matchMedia("(prefers-reduced-motion: reduce)").matches,me=()=>{R=window.requestAnimationFrame(me);const Te=Math.min((D==null?void 0:D.getDelta())??.016,.05),we=(D==null?void 0:D.getElapsedTime())??0;if(ke.forEach(Se=>{var rt;const Ue=Se.mesh.material,ze=Se.stationId?(rt=t.stations)==null?void 0:rt.find(ht=>ht.id===Se.stationId):void 0;ze!=null&&ze.completed?(Ue.color.set("#7fddb9"),Ue.emissive.set("#7fddb9"),Ue.emissiveIntensity=.85):Ue.emissiveIntensity=.45+Math.sin(we*Se.speed+Se.offset)*.45}),H||(st.forEach(Se=>{Se.offset.x=-(we*.65)%1}),qe.forEach(Se=>{const Ue=(we*.36+Se.phase)%1;Se.mesh.position.x=-.3+Ue*2.9,Se.mesh.position.y=Math.sin(Ue*Math.PI*6)*.018;const ze=Math.min(Ue*8,(1-Ue)*8,1);Se.mesh.scale.setScalar(Math.max(.01,ze))}),be.forEach(Se=>{const Ue=(we*.55+Se.offset)%1;Se.mesh.position.y=1.06+Ue*.48,Se.mesh.material.opacity=(1-Ue)*.55})),N&&ee<.65){ee+=Te;const Se=Math.min(ee/.65,1);N.scale.setScalar(.6+Se*.9),N.material.opacity=(1-Se)*.9,Se>=1&&(N.visible=!1)}if(ce.forEach(Se=>{var Et;const Ue=I(Se),ze=((Et=c.value)==null?void 0:Et.id)===Ue.id,rt=t.nextStationId===Ue.id,ht=te(Ue.id),gt=Se.tileHighlight.material,je=Se.tileBorder.material,Ze=Se.beacon.material;ze&&ht?(gt.color.set("#ff9ebb"),gt.opacity=.42,je.color.set("#ff9ebb"),je.opacity=1):rt?(gt.color.set("#ffe066"),gt.opacity=.28+Math.sin(we*4.5)*.12,je.color.set("#ffe066"),je.opacity=.95):Ue.completed?(gt.color.set("#7fddb9"),gt.opacity=.24,je.color.set("#7fddb9"),je.opacity=.82):(gt.color.set("#a89bbf"),gt.opacity=.12,je.color.set("#8c7db0"),je.opacity=.38);const Ge=Se.marker.userData.baseY??2.2;rt?(Se.marker.visible=!0,Ze.color.set("#ffe066"),Ze.emissive.set("#ffe066"),Se.marker.position.y=Ge+(H?0:Math.sin(we*4.2)*.14),Se.marker.rotation.y=H?0:we*2,Se.marker.scale.setScalar(1.08)):Ue.completed?(Se.marker.visible=!0,Ze.color.set("#7fddb9"),Ze.emissive.set("#7fddb9"),Se.marker.position.y=Ge+(H?0:Math.sin(we*2.2)*.06),Se.marker.rotation.y=H?0:we*.9,Se.marker.scale.setScalar(.72)):ze?(Se.marker.visible=!0,Ze.color.set("#c39bff"),Ze.emissive.set("#c39bff"),Se.marker.position.y=Ge,Se.marker.scale.setScalar(.75)):Se.marker.visible=!1}),P){let Se=0,Ue=0;Ce.w&&(Se-=1,Ue-=1),Ce.s&&(Se+=1,Ue+=1),Ce.a&&(Se-=1,Ue+=1),Ce.d&&(Se+=1,Ue-=1);let ze=!1;if(Se!==0||Ue!==0){const je=Math.hypot(Se,Ue);Se/=je,Ue/=je;const Ze=3.5,Ge=Ht.clamp(Ee.x+Se*Ze*Te,-4.55,4.55),Et=Ht.clamp(Ee.z+Ue*Ze*Te,-4.55,4.55),[mt,on]=r(Ge,Et);T(mt,on)&&(Ee.x=Ge,Ee.z=Et),Ee.targetRotation=Math.atan2(Se,Ue),ze=!0}else if(Ie.length>0){const[je,Ze]=Ie[0],[Ge,Et]=s(je,Ze),mt=Ge-Ee.x,on=Et-Ee.z,ii=Math.hypot(mt,on),an=3.8*Te;if(ii<=an){if(Ee.x=Ge,Ee.z=Et,Ie.shift(),Ie.length===0&&A){const si=A;A=null;const[Pt,wn]=s(si.lookAtTile[0],si.lookAtTile[1]);Ee.targetRotation=Math.atan2(Pt-Ee.x,wn-Ee.z),te(si.stationId)&&i("select-station",si.stationId)}}else Ee.x+=mt/ii*an,Ee.z+=on/ii*an,Ee.targetRotation=Math.atan2(mt,on);ze=!0}ze?Ee.walkCycle+=Te*15:Ee.walkCycle=0;let rt=null,ht=1.2;for(const je of ce){const[Ze,Ge]=s(je.interactTile[0],je.interactTile[1]),Et=Math.hypot(Ee.x-Ze,Ee.z-Ge);Et<ht&&(ht=Et,rt=je)}u.value=rt?I(rt):null;const gt=ze?Math.abs(Math.sin(Ee.walkCycle))*.1:H?0:Math.sin(we*2)*.025;if(P.position.set(Ee.x,.02+gt,Ee.z),P.rotation.y=So(P.rotation.y,Ee.targetRotation,.22),P.rotation.z=ze?Math.sin(Ee.walkCycle)*.06:0,E&&M){if(ze){const je=Math.sin(Ee.walkCycle)*.7,Ze=Math.abs(Math.sin(Ee.walkCycle))*.24;E.rotation.x=Ht.lerp(E.rotation.x,je,.35),M.rotation.x=Ht.lerp(M.rotation.x,-je,.35),E.rotation.z=Ht.lerp(E.rotation.z,-(.14+Ze),.3),M.rotation.z=Ht.lerp(M.rotation.z,.14+Ze,.3)}else if(!H){const je=Math.sin(we*2.8)*.2,Ze=(Math.sin(we*2.4)*.5+.5)*.22,Ge=we%4.4,Et=Ge>2.8;if(E.rotation.x=Ht.lerp(E.rotation.x,je,.16),E.rotation.z=Ht.lerp(E.rotation.z,-.12-Ze,.16),Et){const mt=Math.sin((Ge-2.8)*14)*.32;M.rotation.x=Ht.lerp(M.rotation.x,-.55,.2),M.rotation.z=Ht.lerp(M.rotation.z,1.35+mt,.22)}else M.rotation.x=Ht.lerp(M.rotation.x,-je,.16),M.rotation.z=Ht.lerp(M.rotation.z,.12+Ze,.16)}}if(L&&X)if(ze){const je=Math.sin(Ee.walkCycle);L.position.z=.05+je*.11,X.position.z=.05-je*.11,L.position.y=.08+Math.max(0,je)*.075,X.position.y=.08+Math.max(0,-je)*.075,L.rotation.x=-Math.max(0,je)*.28,X.rotation.x=-Math.max(0,-je)*.28}else L.position.z=Ht.lerp(L.position.z,.05,.25),X.position.z=Ht.lerp(X.position.z,.05,.25),L.position.y=Ht.lerp(L.position.y,.08,.25),X.position.y=Ht.lerp(X.position.y,.08,.25),L.rotation.x=Ht.lerp(L.rotation.x,0,.25),X.rotation.x=Ht.lerp(X.rotation.x,0,.25);C&&!H&&(C.rotation.y=Math.sin(we*(ze?9:2.6))*.24)}p&&v&&x&&p.render(v,x)};me(),window.addEventListener("keydown",bn),window.addEventListener("keyup",Bn),g=new ResizeObserver(()=>{if(!a.value||!p||!x)return;const Te=a.value.clientWidth,we=a.value.clientHeight;!Te||!we||(p.setSize(Te,we),ue())}),g.observe(a.value)}return As(()=>t.nextStationId,G=>{var z;if(t.variant!=="control"||!G)return;const O=(z=t.stations)==null?void 0:z.find(pe=>pe.id===G);O&&_(`Próximo destino: ${O.station} · ${O.title}!`,4e3)}),pp(()=>{try{Mo()}catch(G){console.error("Não foi possível iniciar a cena 3D:",G)}}),Du(()=>{h&&clearTimeout(h),cancelAnimationFrame(R),window.removeEventListener("keydown",bn),window.removeEventListener("keyup",Bn),g==null||g.disconnect(),p==null||p.dispose(),le.forEach(G=>G.dispose()),le.length=0,p!=null&&p.domElement.parentElement&&p.domElement.parentElement.removeChild(p.domElement),v==null||v.traverse(G=>{(G instanceof et||G instanceof Yn)&&(G.geometry.dispose(),(Array.isArray(G.material)?G.material:[G.material]).forEach(z=>z.dispose()))}),V=void 0}),(G,O)=>(Qe(),tt("div",{ref_key:"host",ref:a,tabindex:"0",class:mi(["control-room-3d habbo-room",`scene-${n.variant}`]),role:"application","aria-label":"Sala de controle isométrica estilo Habbo do Terminal Zero. Clique no piso para andar, use WASD ou clique em um equipamento para entrar na estação.",onFocus:O[4]||(O[4]=z=>l.value=!0),onBlur:O[5]||(O[5]=z=>l.value=!1),onMousemove:lt,onMouseleave:Ut,onClick:Mt},[O[19]||(O[19]=se("div",{class:"habbo-stars","aria-hidden":"true"},null,-1)),se("div",Ub,[O[7]||(O[7]=se("div",{class:"badge-dot"},null,-1)),se("div",Ob,[O[6]||(O[6]=se("span",null,"QUARTO · TERMINAL ZERO",-1)),se("strong",null,at(n.variant==="station"?"Estação de Diagnóstico":"Sala de Controle 3D"),1)]),n.variant==="control"?(Qe(),tt("div",Nb,at(y.value)+"/"+at(m.value)+" OK ",1)):fn("",!0)]),se("div",{class:"habbo-zoom",onClick:O[2]||(O[2]=Jr(()=>{},["stop"]))},[se("button",{type:"button",title:"Aproximar zoom","aria-label":"Aproximar zoom",onClick:O[0]||(O[0]=z=>ge(.18))},"+"),se("button",{type:"button",title:"Afastar zoom","aria-label":"Afastar zoom",onClick:O[1]||(O[1]=z=>ge(-.18))},"−"),se("button",{type:"button",title:"Resetar visão","aria-label":"Resetar visão",onClick:Ve},"1:1")]),n.variant==="control"&&d.value?(Qe(),tt("div",Fb,[O[8]||(O[8]=se("span",{class:"chat-avatar"},"🐱",-1)),O[9]||(O[9]=se("span",{class:"chat-name"},"Pip:",-1)),se("span",Bb,at(d.value),1)])):fn("",!0),n.variant==="control"&&c.value?(Qe(),tt("div",zb,[se("span",{class:mi(["dot",{done:c.value.completed,next:n.nextStationId===c.value.id}])},null,2),se("span",null,[nn(at(c.value.station)+" · ",1),se("strong",null,at(c.value.title),1),nn(" — "+at(c.value.completed?"Operando · Clique para rever":n.nextStationId===c.value.id?"Próxima missão · Clique para ir":"Bloqueada · Conclua a anterior primeiro"),1)])])):n.variant==="control"&&u.value&&te(u.value.id)?(Qe(),tt("div",{key:2,class:"habbo-prompt",onClick:O[3]||(O[3]=Jr(z=>i("select-station",u.value.id),["stop"]))},[O[11]||(O[11]=se("kbd",null,"E",-1)),se("span",null,[O[10]||(O[10]=nn("Usar ",-1)),se("strong",null,at(u.value.station)+" · "+at(u.value.title),1)])])):fn("",!0),se("div",{class:mi(["habbo-controls-hint",{active:l.value}])},[O[14]||(O[14]=se("span",null,"Clique no piso ou",-1)),O[15]||(O[15]=se("kbd",null,"W",-1)),O[16]||(O[16]=se("kbd",null,"A",-1)),O[17]||(O[17]=se("kbd",null,"S",-1)),O[18]||(O[18]=se("kbd",null,"D",-1)),n.variant==="control"?(Qe(),tt(Vt,{key:0},[O[12]||(O[12]=se("span",{class:"sep"},"·",-1)),O[13]||(O[13]=se("span",null,"Clique nos mobis",-1))],64)):fn("",!0)],2)],34))}}),Hb=(n,e)=>{const t=n.__vccOpts||n;for(const[i,s]of e)t[i]=s;return t},Vb=Hb(kb,[["__scopeId","data-v-d0ab24d8"]]);function Pm(n,e){return function(){return n.apply(e,arguments)}}const{toString:Gb}=Object.prototype,{getPrototypeOf:ki}=Object,{iterator:_o,toStringTag:Dm}=Symbol,Hi=(({hasOwnProperty:n})=>(e,t)=>n.call(e,t))(Object.prototype),Lm=n=>typeof n=="string"&&(n==="__proto__"||n==="constructor"||n==="prototype"),sl=(n,e,t)=>n===Object.prototype||!t&&e===null,Wb=n=>{if(!Object.isExtensible(n))return!1;const e=Object.getOwnPropertyNames(n);return Object.getOwnPropertySymbols&&e.push(...Object.getOwnPropertySymbols(n)),e.every(t=>{if(Lm(t))return!1;const i=Object.getOwnPropertyDescriptor(n,t);return!!i&&i.configurable&&i.writable===!0})},sf=(n,e)=>{let t=n;const i=[];for(;t!=null;){if(i.indexOf(t)!==-1)return!1;i.push(t);const s=ki(t);if(sl(t,s,t===n))return!1;if(Hi(t,e))return!0;t=s}return!1},Xb=(n,e)=>n!=null&&sf(n,e)?n[e]:void 0,qb=n=>{if(n==null||typeof n!="object"&&typeof n!="function")return n;const e=ki(n);if(e===null&&Wb(n))return n;const t=Object.create(null),i=Object.create(null),s=[];let r=n;for(;r!=null&&s.indexOf(r)===-1;){s.push(r);const o=r===n?e:ki(r);if(sl(r,o,r===n))break;const a=Object.getOwnPropertyNames(r);Object.getOwnPropertySymbols&&a.push(...Object.getOwnPropertySymbols(r));for(const l of a)Lm(l)||Hi(i,l)||(t[l]=n[l],i[l]=!0);r=o}return t},rf=(n=>e=>{const t=Gb.call(e);return n[t]||(n[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),Xn=n=>(n=n.toLowerCase(),e=>rf(e)===n),rl=n=>e=>typeof e===n,{isArray:Is}=Array,Us=rl("undefined");function br(n){return n!==null&&!Us(n)&&n.constructor!==null&&!Us(n.constructor)&&Pn(n.constructor.isBuffer)&&n.constructor.isBuffer(n)}const Im=Xn("ArrayBuffer");function $b(n){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(n):e=n&&n.buffer&&Im(n.buffer),e}const jb=rl("string"),Pn=rl("function"),Yb=rl("number"),wr=n=>n!==null&&typeof n=="object",Kb=n=>n===!0||n===!1,ga=n=>{if(!wr(n))return!1;const e=ki(n);return(e===null||e===Object.prototype||ki(e)===null)&&(sl(n,e,!0)||!Hi(n,Dm)&&!Hi(n,_o))},Jb=n=>{if(!wr(n)||br(n))return!1;try{return Object.keys(n).length===0&&Object.getPrototypeOf(n)===Object.prototype}catch{return!1}},Zb=Xn("Date"),Qb=Xn("File"),e1=n=>!!(n&&typeof n.uri<"u"),t1=n=>n&&typeof n.getParts<"u",n1=Xn("Blob"),i1=Xn("FileList"),s1=Xn("Set"),r1=n=>wr(n)&&Pn(n.pipe);function o1(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const nh=o1(),ih=typeof nh.FormData<"u"?nh.FormData:void 0,a1=n=>{if(!n)return!1;if(ih&&n instanceof ih)return!0;const e=ki(n);if(!e||e===Object.prototype||!Pn(n.append))return!1;const t=rf(n);return t==="formdata"||t==="object"&&Pn(n.toString)&&n.toString()==="[object FormData]"},l1=Xn("URLSearchParams"),[c1,u1,f1,d1]=["ReadableStream","Request","Response","Headers"].map(Xn),h1=n=>n.trim?n.trim():n.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function vo(n,e,{allOwnKeys:t=!1}={}){if(n===null||typeof n>"u")return;let i,s;if(typeof n!="object"&&(n=[n]),Is(n))for(i=0,s=n.length;i<s;i++)e.call(null,n[i],i,n);else{if(br(n))return;const r=t?Object.getOwnPropertyNames(n):Object.keys(n),o=r.length;let a;for(i=0;i<o;i++)a=r[i],e.call(null,n[a],a,n)}}function p1(n,e){if(br(n))return null;e=e.toLowerCase();const t=Object.keys(n);let i=t.length,s;for(;i-- >0;)if(s=t[i],e===s.toLowerCase())return s;return null}const bs=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Um=n=>!Us(n)&&n!==bs;function du(...n){const{caseless:e,skipUndefined:t}=Um(this)&&this||{},i={},s=e?Object.create(null):null,r=(o,a)=>{if(a==="__proto__"||a==="constructor"||a==="prototype")return;let l=a;if(s&&typeof a=="string"){const u=a.toLowerCase(),f=s[u];f!==void 0&&Hi(i,f)?l=f:s[u]=a}const c=Hi(i,l)?i[l]:void 0;ga(c)&&ga(o)?i[l]=du(c,o):ga(o)?i[l]=du({},o):Is(o)?i[l]=o.slice():(!t||!Us(o))&&(i[l]=o)};for(let o=0,a=n.length;o<a;o++){const l=n[o];if(!l||br(l)||(vo(l,r),typeof l!="object"||Is(l)||!Object.getOwnPropertySymbols))continue;const c=Object.getOwnPropertySymbols(l);for(let u=0;u<c.length;u++){const f=c[u];T1.call(l,f)&&r(l[f],f)}}return i}const m1=(n,e,t,{allOwnKeys:i}={})=>(vo(e,(s,r)=>{t&&Pn(s)?Object.defineProperty(n,r,{__proto__:null,value:Pm(s,t),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(n,r,{__proto__:null,value:s,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:i}),n),g1=n=>(n.charCodeAt(0)===65279&&(n=n.slice(1)),n),_1=(n,e,t,i)=>{n.prototype=Object.create(e.prototype,i),Object.defineProperty(n.prototype,"constructor",{__proto__:null,value:n,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(n,"super",{__proto__:null,value:e.prototype}),t&&Object.assign(n.prototype,t)},v1=(n,e,t,i)=>{let s,r,o;const a={};if(e=e||{},n==null)return e;do{for(s=Object.getOwnPropertyNames(n),r=s.length;r-- >0;)o=s[r],(!i||i(o,n,e))&&!a[o]&&(e[o]=n[o],a[o]=!0);n=t!==!1&&ki(n)}while(n&&(!t||t(n,e))&&n!==Object.prototype);return e},x1=(n,e,t)=>{n=String(n),(t===void 0||t>n.length)&&(t=n.length),t-=e.length;const i=n.indexOf(e,t);return i!==-1&&i===t},y1=n=>{if(!n)return null;if(Is(n))return n;let e=n.length;if(!Number.isSafeInteger(e)||e<0||e>4294967295)return null;const t=new Set,i=new Set;let s=n;for(;s!=null&&t.size<e;){if(i.has(s))return null;i.add(s);const o=ki(s);if(sl(s,o,s===n))break;Object.getOwnPropertyNames(s).forEach(a=>{const l=+a;Number.isInteger(l)&&l>=0&&l<e&&String(l)===a&&Hi(s,a)&&t.add(l)}),s=o}if(t.size!==e)return null;const r=new Array(e);for(;e-- >0;)r[e]=n[e];return r},S1=(n=>e=>n&&e instanceof n)(typeof Uint8Array<"u"&&ki(Uint8Array)),M1=(n,e)=>{const i=(n&&n[_o]).call(n);let s;for(;(s=i.next())&&!s.done;){const r=s.value;e.call(n,r[0],r[1])}},E1=(n,e)=>{let t;const i=[];for(;(t=n.exec(e))!==null;)i.push(t);return i},b1=Xn("HTMLFormElement"),w1=n=>n.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,i,s){return i.toUpperCase()+s}),{propertyIsEnumerable:T1}=Object.prototype,A1=Xn("RegExp"),Om=(n,e)=>{const t=Object.getOwnPropertyDescriptors(n),i={};vo(t,(s,r)=>{let o;(o=e(s,r,n))!==!1&&(i[r]=o||s)}),Object.defineProperties(n,i)},R1=n=>{Om(n,(e,t)=>{if(Pn(n)&&["arguments","caller","callee"].includes(t))return!1;const i=n[t];if(Pn(i)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},C1=(n,e)=>{const t={},i=s=>{s.forEach(r=>{t[r]=!0})};return Is(n)?i(n):i(String(n).split(e)),t},P1=()=>{},D1=(n,e)=>n!=null&&Number.isFinite(n=+n)?n:e;function L1(n){return!!(n&&Pn(n.append)&&n[Dm]==="FormData"&&n[_o])}const I1=n=>{const e=new WeakSet,t=i=>{if(wr(i)){if(e.has(i))return;if(br(i))return i;if(!("toJSON"in i)){e.add(i);let s;if(s1(i)){s=[];for(const r of i){const o=t(r);!Us(o)&&s.push(o)}}else s=Is(i)?[]:{},vo(i,(r,o)=>{const a=t(r);!Us(a)&&(s[o]=a)});return e.delete(i),s}}return i};return t(n)},U1=Xn("AsyncFunction"),O1=n=>n&&(wr(n)||Pn(n))&&Pn(n.then)&&Pn(n.catch),Nm=((n,e)=>n?setImmediate:e?((t,i)=>(bs.addEventListener("message",({source:s,data:r})=>{s===bs&&r===t&&i.length&&i.shift()()},!1),s=>{i.push(s),bs.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",Pn(bs.postMessage)),N1=typeof queueMicrotask<"u"?queueMicrotask.bind(bs):typeof process<"u"&&process.nextTick||Nm,Fm=n=>n!=null&&Pn(n[_o]),F1=n=>n!=null&&sf(n,_o)&&Fm(n),U={isArray:Is,isArrayBuffer:Im,isBuffer:br,isFormData:a1,isArrayBufferView:$b,isString:jb,isNumber:Yb,isBoolean:Kb,isObject:wr,isPlainObject:ga,isEmptyObject:Jb,isReadableStream:c1,isRequest:u1,isResponse:f1,isHeaders:d1,isUndefined:Us,isDate:Zb,isFile:Qb,isReactNativeBlob:e1,isReactNative:t1,isBlob:n1,isRegExp:A1,isFunction:Pn,isStream:r1,isURLSearchParams:l1,isTypedArray:S1,isFileList:i1,forEach:vo,merge:du,extend:m1,trim:h1,stripBOM:g1,inherits:_1,toFlatObject:v1,kindOf:rf,kindOfTest:Xn,endsWith:x1,toArray:y1,forEachEntry:M1,matchAll:E1,isHTMLForm:b1,hasOwnProperty:Hi,hasOwnProp:Hi,hasOwnInPrototypeChain:sf,getSafeProp:Xb,toSafeFlatObject:qb,reduceDescriptors:Om,freezeMethods:R1,toObjectSet:C1,toCamelCase:w1,noop:P1,toFiniteNumber:D1,findKey:p1,global:bs,isContextDefined:Um,isSpecCompliantForm:L1,toJSONObject:I1,isAsyncFn:U1,isThenable:O1,setImmediate:Nm,asap:N1,isIterable:Fm,isSafeIterable:F1},B1=U.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),z1=n=>{const e=Object.create(null);let t,i,s;return n&&n.split(`
`).forEach(function(o){s=o.indexOf(":"),t=o.substring(0,s).trim().toLowerCase(),i=o.substring(s+1).trim();const a=U.hasOwnProp(e,t);!t||a&&U.hasOwnProp(B1,t)||(t==="set-cookie"?a?e[t].push(i):e[t]=[i]:e[t]=a?e[t]+", "+i:i)}),e};function k1(n){let e=0,t=n.length;for(;e<t;){const i=n.charCodeAt(e);if(i!==9&&i!==32)break;e+=1}for(;t>e;){const i=n.charCodeAt(t-1);if(i!==9&&i!==32)break;t-=1}return e===0&&t===n.length?n:n.slice(e,t)}const H1=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),V1=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function of(n,e){return U.isArray(n)?n.map(t=>of(t,e)):k1(String(n).replace(e,""))}const G1=n=>of(n,H1),W1=n=>of(n,V1);function Bm(n){const e=Object.create(null);return U.forEach(n.toJSON(),(t,i)=>{e[i]=W1(t)}),e}const sh=Symbol("internals");function Ur(n){return n&&String(n).trim().toLowerCase()}function _a(n){return n===!1||n==null?n:U.isArray(n)?n.map(_a):G1(String(n))}function X1(n){const e=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let i;for(;i=t.exec(n);)e[i[1]]=i[2];return e}const q1=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function nc(n){let e=0,t=n.length;for(;e<t;){const i=n.charCodeAt(e);if(i!==9&&i!==32)break;e+=1}for(;t>e;){const i=n.charCodeAt(t-1);if(i!==9&&i!==32)break;t-=1}return e===0&&t===n.length?n:n.slice(e,t)}function $1(n){const e=n.length-1;if(e<1||n.charCodeAt(0)!==34||n.charCodeAt(e)!==34)return n;let t="";for(let i=1;i<e;i++){const s=n.charCodeAt(i);if(s===34||s===92&&(i+=1,i>=e))return n;t+=n[i]}return t}function j1(n){const e=Object.create(null),t=String(n);let i=0,s=!1,r=!1;function o(a){const l=nc(t.slice(i,a)),c=l.indexOf("=");if(c<1)return;const u=nc(l.slice(0,c));if(!q1.test(u))return;const f=u.toLowerCase();if(f==="__proto__"||f==="constructor"||f==="prototype")return;const d=nc(l.slice(c+1));e[f]=$1(d)}for(let a=0;a<t.length;a++){const l=t.charCodeAt(a);s?r?r=!1:l===92?r=!0:l===34&&(s=!1):l===34?s=!0:(l===44||l===59)&&(o(a),i=a+1)}return o(t.length),e}const Y1=n=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(n.trim()),K1="__Proto__",rh=n=>n==="__proto__"?K1:n;function ic(n,e,t,i,s){if(U.isFunction(i))return i.call(n,e,t);if(s&&(e=t),!!U.isString(e)){if(U.isString(i))return e.indexOf(i)!==-1;if(U.isRegExp(i))return i.test(e)}}function J1(n){return n.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,i)=>t.toUpperCase()+i)}function Z1(n,e){const t=U.toCamelCase(" "+e);["get","set","has"].forEach(i=>{Object.defineProperty(n,i+t,{__proto__:null,value:function(s,r,o){return this[i].call(this,e,s,r,o)},configurable:!0})})}let Kt=class{constructor(e){e&&this.set(e)}set(e,t,i){const s=this;function r(a,l,c){const u=Ur(l);if(!u)return;const f=U.findKey(s,u);(!f||s[f]===void 0||c===!0||c===void 0&&s[f]!==!1)&&(s[rh(f||l)]=_a(a))}const o=(a,l)=>U.forEach(a,(c,u)=>r(c,u,l));if(U.isPlainObject(e)||e instanceof this.constructor)o(e,t);else if(U.isString(e)&&(e=e.trim())&&!Y1(e))o(z1(e),t);else if(U.isObject(e)&&U.isSafeIterable(e)){let a=Object.create(null),l,c;for(const u of e){if(!U.isArray(u))throw new TypeError("Object iterator must return a key-value pair");c=u[0],U.hasOwnProp(a,c)?(l=a[c],a[c]=U.isArray(l)?[...l,u[1]]:[l,u[1]]):a[c]=u[1]}o(a,t)}else e!=null&&r(t,e,i);return this}get(e,t){if(e=Ur(e),e){const i=U.findKey(this,e);if(i){const s=this[i];if(!t)return s;if(t===!0)return X1(s);if(U.isFunction(t))return t.call(this,s,i);if(U.isRegExp(t))return t.exec(s);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=Ur(e),e){const i=U.findKey(this,e);return!!(i&&this[i]!==void 0&&(!t||ic(this,this[i],i,t)))}return!1}delete(e,t){const i=this;let s=!1;function r(o){if(o=Ur(o),o){const a=U.findKey(i,o);a&&(!t||ic(i,i[a],a,t))&&(delete i[a],s=!0)}}return U.isArray(e)?e.forEach(r):r(e),s}clear(e){const t=Object.keys(this);let i=t.length,s=!1;for(;i--;){const r=t[i];(!e||ic(this,this[r],r,e,!0))&&(delete this[r],s=!0)}return s}normalize(e){const t=this,i=Object.create(null);return U.forEach(this,(s,r)=>{const o=U.findKey(i,r);if(o){t[o]=_a(s),delete t[r];return}const a=rh(e?J1(r):String(r).trim());a!==r&&delete t[r],t[a]=_a(s),i[a]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return U.forEach(this,(i,s)=>{i!=null&&i!==!1&&(t[s]=e&&U.isArray(i)?i.join(", "):i)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join(`
`)}getSetCookie(){const e=this.get("set-cookie");return U.isArray(e)?e:e==null||e===!1?[]:[e]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static parseParameters(e){return j1(e)}static concat(e,...t){const i=new this(e);return t.forEach(s=>i.set(s)),i}static accessor(e){const i=(this[sh]=this[sh]={accessors:{}}).accessors,s=this.prototype;function r(o){const a=Ur(o);i[a]||(Z1(s,o),i[a]=!0)}return U.isArray(e)?e.forEach(r):r(e),this}};Kt.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);U.reduceDescriptors(Kt.prototype,({value:n},e)=>{let t=e[0].toUpperCase()+e.slice(1);return{get:()=>n,set(i){this[t]=i}}});U.freezeMethods(Kt);const Fa="[REDACTED ****]";function Q1(n){if(U.hasOwnProp(n,"toJSON"))return!0;let e=Object.getPrototypeOf(n);for(;e&&e!==Object.prototype;){if(U.hasOwnProp(e,"toJSON"))return!0;e=Object.getPrototypeOf(e)}return!1}function ew(n,e){const t=new Set(e.map(r=>String(r).toLowerCase())),i=[],s=r=>{if(r===null||typeof r!="object"||U.isBuffer(r))return r;if(i.indexOf(r)!==-1)return;r instanceof Kt&&(r=r.toJSON()),i.push(r);let o;if(U.isArray(r))o=[],r.forEach((a,l)=>{const c=s(a);U.isUndefined(c)||(o[l]=c)});else{if(!U.isPlainObject(r)&&Q1(r))return i.pop(),r;o=Object.create(null);for(const[a,l]of Object.entries(r)){const c=t.has(a.toLowerCase())?Fa:s(l);U.isUndefined(c)||(o[a]=c)}}return i.pop(),o};return s(n)}function oh(n){try{return String(n)}catch{return""}}function tw(n){return n.errors.map(t=>{try{return t&&t.message?oh(t.message):oh(t)}catch{return""}}).filter(Boolean).join("; ")||n.name||"AggregateError"}const nw=`
Caused by: `,hu=Symbol("causeStack");function iw(n,e){const t=U.hasOwnProp(n,hu)&&n[hu];return t&&e.endsWith(t)?e.length-t.length:-1}function sw(n,e){try{const t=e&&e.stack;if(typeof t!="string"||!t)return;const i=n.stack;if(typeof i!="string"||!i)return;const s=nw+t;n.stack=i+s,Object.defineProperty(n,hu,{__proto__:null,value:s})}catch{}}let Re=class zm extends Error{static from(e,t,i,s,r,o){let a=e.message;!a&&U.isArray(e.errors)&&e.errors.length&&(a=tw(e));const l=new zm(a,t||e.code,i,s,r);return Object.defineProperty(l,"cause",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),l.name=e.name,sw(l,e),e.status!=null&&l.status==null&&(l.status=e.status),o&&Object.assign(l,o),l}constructor(e,t,i,s,r){super(e),Object.defineProperty(this,"message",{__proto__:null,value:e,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,t&&(this.code=t),i&&(this.config=i),s&&(this.request=s),r&&(this.response=r,this.status=r.status)}toJSON(){const e=this.config,t=e&&U.hasOwnProp(e,"redact")?e.redact:void 0,i=U.isArray(t)&&t.length>0?ew(e,t):U.toJSONObject(e);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:i,code:this.code,status:this.status}}};Re.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";Re.ERR_BAD_OPTION="ERR_BAD_OPTION";Re.ECONNABORTED="ECONNABORTED";Re.ETIMEDOUT="ETIMEDOUT";Re.ECONNREFUSED="ECONNREFUSED";Re.ERR_NETWORK="ERR_NETWORK";Re.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";Re.ERR_DEPRECATED="ERR_DEPRECATED";Re.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";Re.ERR_BAD_REQUEST="ERR_BAD_REQUEST";Re.ERR_CANCELED="ERR_CANCELED";Re.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";Re.ERR_INVALID_URL="ERR_INVALID_URL";Re.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const rw=null,km=100;function pu(n){return U.isPlainObject(n)||U.isArray(n)}function Hm(n){return U.endsWith(n,"[]")?n.slice(0,-2):n}function sc(n,e,t){return n?n.concat(e).map(function(s,r){return s=Hm(s),!t&&r?"["+s+"]":s}).join(t?".":""):e}function ow(n){return U.isArray(n)&&!n.some(pu)}const aw=U.toFlatObject(U,{},null,function(e){return/^is[A-Z]/.test(e)});function ol(n,e,t){if(!U.isObject(n))throw new TypeError("target must be an object");e=e||new FormData;const i=(v,x)=>{const g=U.getSafeProp(t,v);return U.isUndefined(g)?x:g},s=i("metaTokens",!0),r=i("visitor")||y,o=i("dots",!1),a=i("indexes",!1),l=i("Blob")||typeof Blob<"u"&&Blob,c=i("maxDepth",km),u=l&&U.isSpecCompliantForm(e),f=[];if(!U.isFunction(r))throw new TypeError("visitor must be a function");function d(v){if(v===null)return"";if(U.isDate(v))return v.toISOString();if(U.isBoolean(v))return v.toString();if(!u&&U.isBlob(v))throw new Re("Blob is not supported. Use a Buffer instead.");if(U.isArrayBuffer(v)||U.isTypedArray(v)){if(u&&typeof l=="function")return new l([v]);throw new Re("Blob is not supported. Use a Buffer instead.",Re.ERR_NOT_SUPPORT)}return v}function h(v){if(v>c)throw new Re("Object is too deeply nested ("+v+" levels). Max depth: "+c,Re.ERR_FORM_DATA_DEPTH_EXCEEDED)}function _(v,x){if(c===1/0)return JSON.stringify(v);const g=[];return JSON.stringify(v,function(R,P){if(!U.isObject(P))return P;for(;g.length&&g[g.length-1]!==this;)g.pop();return g.push(P),h(x+g.length-1),P})}function y(v,x,g){let D=v;if(U.isReactNative(e)&&U.isReactNativeBlob(v))return e.append(sc(g,x,o),d(v)),!1;if(v&&!g&&typeof v=="object"){if(U.endsWith(x,"{}"))x=s?x:x.slice(0,-2),v=_(v,1);else if(U.isArray(v)&&ow(v)||(U.isFileList(v)||U.endsWith(x,"[]"))&&(D=U.toArray(v)))return x=Hm(x),D.forEach(function(P,C){!(U.isUndefined(P)||P===null)&&e.append(a===!0?sc([x],C,o):a===null?x:x+"[]",d(P))}),!1}return pu(v)?!0:(e.append(sc(g,x,o),d(v)),!1)}const m=Object.assign(aw,{defaultVisitor:y,convertValue:d,isVisitable:pu});function p(v,x,g=0){if(!U.isUndefined(v)){if(h(g),f.indexOf(v)!==-1)throw new Error("Circular reference detected in "+x.join("."));f.push(v),U.forEach(v,function(R,P){(!(U.isUndefined(R)||R===null)&&r.call(e,R,U.isString(P)?P.trim():P,x,m))===!0&&p(R,x?x.concat(P):[P],g+1)}),f.pop()}}if(!U.isObject(n))throw new TypeError("data must be an object");return p(n),e}function ah(n){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(n).replace(/[!'()~]|%20/g,function(i){return e[i]})}function af(n,e){this._pairs=[],n&&ol(n,this,e)}const Vm=af.prototype;Vm.append=function(e,t){this._pairs.push([e,t])};Vm.toString=function(e){const t=e?i=>e.call(this,i,ah):ah;return this._pairs.map(function(s){return t(s[0])+"="+t(s[1])},"").join("&")};function lw(n){return encodeURIComponent(n).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function Gm(n,e,t){if(!e)return n;n=n||"";const i=U.isFunction(t)?{serialize:t}:t,s=U.getSafeProp(i,"encode")||lw,r=U.getSafeProp(i,"serialize");let o;if(r?o=r(e,i):o=U.isURLSearchParams(e)?e.toString():new af(e,i).toString(s),o){const a=n.indexOf("#");a!==-1&&(n=n.slice(0,a)),n+=(n.indexOf("?")===-1?"?":"&")+o}return n}const Or=Symbol("internals");function Wm(n){return n?n.length:0}function lh(n){if(n)for(;n.length&&n[n.length-1]===null;)n.pop()}function cw(n){return typeof n=="string"&&n!==""&&String(Number(n))===n?Number(n):n}function Nr(n,e){const t=n.handlers,i=Wm(t);t!==e.handlersRef?(e.handlersRef=t,e.handlerEntries.clear()):i!==e.handlersLength&&(i?e.handlerEntries.forEach(function(r,o){t[r.index]!==r.handler&&e.handlerEntries.delete(o)}):e.handlerEntries.clear()),e.handlersLength=i}class ch{constructor(){this.handlers=[],this[Or]={handlersRef:this.handlers,handlersLength:this.handlers.length,handlerEntries:new Map,iterationDepth:0,nextId:0}}use(e,t,i){const s={fulfilled:e,rejected:t,synchronous:i?i.synchronous:!1,runWhen:i?i.runWhen:null},r=this[Or];this.handlers==null&&(this.handlers=[]),Nr(this,r);const o=r.nextId++;return this.handlers.push(s),r.handlerEntries.set(o,{handler:s,index:this.handlers.length-1}),r.handlersLength=this.handlers.length,o}eject(e){const t=this[Or];Nr(this,t);const i=cw(e),s=t.handlerEntries.get(i);if(s){if(t.handlerEntries.delete(i),this.handlers[s.index]!==s.handler)return;this.handlers[s.index]=null,t.iterationDepth||(lh(this.handlers),t.handlersLength=this.handlers.length)}}clear(){this.handlers&&(this.handlers=[],Nr(this,this[Or]))}forEach(e){const t=this[Or];Nr(this,t),t.iterationDepth++;try{U.forEach(this.handlers,function(s){s!==null&&e(s)})}finally{--t.iterationDepth||(Nr(this,t),lh(this.handlers),t.handlersLength=Wm(this.handlers))}}}const lf={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0,encodeBasicAuthUsername:!1},uw=typeof URLSearchParams<"u"?URLSearchParams:af,fw=typeof FormData<"u"?FormData:null,dw=typeof Blob<"u"?Blob:null,hw={isBrowser:!0,classes:{URLSearchParams:uw,FormData:fw,Blob:dw},protocols:["http","https","file","blob","url","data"]},cf=typeof window<"u"&&typeof document<"u",mu=typeof navigator=="object"&&navigator||void 0,pw=cf&&(!mu||["ReactNative","NativeScript","NS"].indexOf(mu.product)<0),mw=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",gw=cf&&window.location.href||"http://localhost",_w=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:cf,hasStandardBrowserEnv:pw,hasStandardBrowserWebWorkerEnv:mw,navigator:mu,origin:gw},Symbol.toStringTag,{value:"Module"})),jt={..._w,...hw};function vw(n,e){return ol(n,new jt.classes.URLSearchParams,{visitor:function(t,i,s,r){return jt.isNode&&U.isBuffer(t)?(this.append(i,t.toString("base64")),!1):r.defaultVisitor.apply(this,arguments)},...e})}const uh=km;function Xm(n){if(n>uh)throw new Re("FormData field is too deeply nested ("+n+" levels). Max depth: "+uh,Re.ERR_FORM_DATA_DEPTH_EXCEEDED)}function xw(n){const e=[],t=/[^.[\]]+|\[([^.[\]]*)]/g;let i;for(;(i=t.exec(n))!==null;)Xm(e.length),e.push(i[0]==="[]"?"":i[1]||i[0]);return e}function qm(n){const e={},t=Object.keys(n);let i;const s=t.length;let r;for(i=0;i<s;i++)r=t[i],e[r]=n[r];return e}function $m(n){if(!U.isArray(n))return n;const e=Object.keys(n);return e.length!==n.length||e.some((t,i)=>t!==String(i))?qm(n):n}function yw(n){const e=[n];for(;e.length;){const t=e.pop();Object.keys(t).forEach(i=>{const s=t[i]=$m(t[i]);(U.isArray(s)||U.isPlainObject(s))&&e.push(s)})}return n}function jm(n){function e(t,i,s,r){Xm(r);let o=t[r++];if(o==="__proto__")return!0;const a=Number.isFinite(+o),l=r>=t.length;return o=!o&&U.isArray(s)?s.length:o,l?(U.hasOwnProp(s,o)?(s[o]=$m(s[o]),s[o]=U.isArray(s[o])?s[o].concat(i):[s[o],i]):s[o]=i,!a):((!U.hasOwnProp(s,o)||!U.isObject(s[o]))&&(s[o]=[]),e(t,i,s[o],r)&&U.isArray(s[o])&&(s[o]=qm(s[o])),!a)}if(U.isFormData(n)&&U.isFunction(n.entries)){const t={};return U.forEachEntry(n,(i,s)=>{e(xw(i),s,t,0)}),yw(t)}return null}const Ym=Object.freeze(["get","delete","head","options","post","put","patch","purge","link","unlink","query"]),tr=(n,e)=>n!=null&&U.hasOwnProp(n,e)?n[e]:void 0;function Sw(n,e,t){if(U.isString(n))try{return(e||JSON.parse)(n),U.trim(n)}catch(i){if(i.name!=="SyntaxError")throw i}return(t||JSON.stringify)(n)}const xo={transitional:lf,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const i=t.getContentType()||"",s=i.indexOf("application/json")>-1,r=U.isObject(e);if(r&&U.isHTMLForm(e)&&(e=new FormData(e)),U.isFormData(e))return s?JSON.stringify(jm(e)):e;if(U.isArrayBuffer(e)||U.isBuffer(e)||U.isStream(e)||U.isFile(e)||U.isBlob(e)||U.isReadableStream(e))return e;if(U.isArrayBufferView(e))return e.buffer;if(U.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let a;if(r){const l=tr(this,"formSerializer");if(i.indexOf("application/x-www-form-urlencoded")>-1)return vw(e,l).toString();if((a=U.isFileList(e))||i.indexOf("multipart/form-data")>-1){const c=tr(this,"env"),u=c&&c.FormData;return ol(a?{"files[]":e}:e,u&&new u,l)}}return r||s?(t.setContentType("application/json",!1),Sw(e)):e}],transformResponse:[function(e){const t=tr(this,"transitional")||xo.transitional,i=t&&t.forcedJSONParsing,s=tr(this,"responseType"),r=s==="json";if(U.isResponse(e)||U.isReadableStream(e))return e;if(e&&U.isString(e)&&(i&&!s||r)){const a=!(t&&t.silentJSONParsing)&&r;try{return JSON.parse(e,tr(this,"parseReviver"))}catch(l){if(a)throw l.name==="SyntaxError"?Re.from(l,Re.ERR_BAD_RESPONSE,this,null,tr(this,"response")):l}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:jt.classes.FormData,Blob:jt.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};U.forEach(Ym,n=>{xo.headers[n]={}});function rc(n,e){const t=this||xo,i=e||t,s=Kt.from(i.headers);let r=i.data;return U.forEach(n,function(a){r=a.call(t,r,s.normalize(),e?e.status:void 0)}),s.normalize(),r}function Km(n){return!!(n&&n.__CANCEL__)}let yo=class extends Re{constructor(e,t,i){super(e??"canceled",Re.ERR_CANCELED,t,i),this.name="CanceledError",this.__CANCEL__=!0}};function Jm(n,e,t){const i=t.config.validateStatus;!t.status||!i||i(t.status)?n(t):e(new Re("Request failed with status code "+t.status,t.status>=400&&t.status<500?Re.ERR_BAD_REQUEST:Re.ERR_BAD_RESPONSE,t.config,t.request,t))}const Mw=/[\t\n\r]/g;function Zm(n){if(typeof n!="string")return n;let e=0;for(;e<n.length&&n.charCodeAt(e)<=32;)e++;return n.slice(e).replace(Mw,"")}function oc(n){const e=/^([-+\w]{1,25}):(?:\/\/)?/.exec(n);return e&&e[1].toLowerCase()||""}const fh=n=>{try{return decodeURIComponent(n)}catch{return n}},Qm=jt.hasStandardBrowserEnv?{write(n,e,t,i,s,r,o){if(typeof document>"u")return;const a=[`${n}=${encodeURIComponent(e)}`];U.isNumber(t)&&a.push(`expires=${new Date(t).toUTCString()}`),U.isString(i)&&a.push(`path=${i}`),U.isString(s)&&a.push(`domain=${s}`),r===!0&&a.push("secure"),U.isString(o)&&a.push(`SameSite=${o}`),document.cookie=a.join("; ")},read(n){if(typeof document>"u")return null;const e=document.cookie;if(!e)return null;const t=e.split(";");for(let i=0;i<t.length;i++){const s=t[i].replace(/^\s+/,""),r=s.indexOf("=");if(r!==-1&&s.slice(0,r)===n)return fh(s.slice(r+1))}return null},async readAsync(n){try{const e=typeof window<"u"&&window.cookieStore;if(e&&U.isFunction(e.get)){const t=await e.get(n);return t?fh(t.value):null}}catch{}return this.read(n)},remove(n){this.write(n,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},async readAsync(){return null},remove(){}};function Ew(n,e){n=n||10;const t=new Array(n),i=new Array(n);let s=0,r=0,o;return e=e!==void 0?e:1e3,function(l){const c=Date.now(),u=i[r];o||(o=c),t[s]=l,i[s]=c;let f=r,d=0;for(;f!==s;)d+=t[f++],f=f%n;if(s=(s+1)%n,s===r&&(r=(r+1)%n),c-o<e)return;const h=u&&c-u;return h?Math.round(d*1e3/h):void 0}}function bw(n,e){let t=0,i=1e3/e,s,r;const o=(u,f=Date.now())=>{t=f,s=null,r&&(clearTimeout(r),r=null),n(...u)};return[(...u)=>{const f=Date.now(),d=f-t;d>=i?o(u,f):(s=u,r||(r=setTimeout(()=>{r=null,o(s)},i-d)))},()=>s&&o(s),(...u)=>o(u)]}const Ba=(n,e,t=3)=>{let i=0;const s=Ew(50,250);return bw(r=>{if(!r||!U.isNumber(r.loaded))return;const o=r.loaded,a=r.lengthComputable?r.total:void 0,l=Math.max(0,a!=null?Math.min(o,a):o),c=Math.max(0,l-i),u=s(c);i=Math.max(i,l);const f={loaded:l,total:a,progress:a?l/a:void 0,bytes:c,rate:u||void 0,estimated:u&&a?(a-l)/u:void 0,event:r,lengthComputable:a!=null,[e?"download":"upload"]:!0};n(f)},t)},dh=(n,e)=>{const t=n!=null;return[i=>e[0]({lengthComputable:t,total:n,loaded:i}),e[1]]},hh=(n,e=U.asap)=>(...t)=>e(()=>n(...t)),ww=jt.hasStandardBrowserEnv?(n=>e=>(e=new URL(e,document.baseURI||jt.origin),n.protocol===e.protocol&&n.host===e.host&&n.port===e.port))(new URL(jt.origin)):()=>!0;function Tw(n){return typeof n!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(n)}function Aw(n,e){if(!e)return n;let t=n.length;for(;t>0&&n.charCodeAt(t-1)===47;)t--;return n.slice(0,t)+"/"+e.replace(/^\/+/,"")}const Rw=/^https?:(?!\/\/)/i;function Cw(n){return n&&n.replace(/(^|&)([^=&]*=)?[^&]+/g,(e,t,i="")=>`${t}${i}${Fa}`)}function Pw(n){const e=n.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${Fa}@`),t=e.indexOf("#"),s=(t===-1?e:e.slice(0,t)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${Fa}`);return t===-1?s:`${s}#${Cw(e.slice(t+1))}`}function ph(n,e){if(typeof n=="string"){const t=Zm(n);if(Rw.test(t))throw new Re(`Invalid URL ${JSON.stringify(Pw(t))}: missing "//" after protocol`,Re.ERR_INVALID_URL,e)}}function eg(n,e,t,i){ph(e,i);let s=!Tw(e);return n&&(s||t===!1)?(ph(n,i),Aw(n,e)):e}function Dw(n){const e=[{value:n}],t=new WeakSet,i=new WeakSet;for(;e.length;){const{value:s,done:r}=e.pop();if(!U.isPlainObject(s)&&!U.isArray(s))continue;if(r){t.delete(s);continue}if(t.has(s))throw new Re("Circular reference detected in params",Re.ERR_BAD_OPTION_VALUE);if(i.has(s))continue;i.add(s),t.add(s),e.push({value:s,done:!0});const o=Object.keys(s);Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor&&Object.getOwnPropertySymbols(s).forEach(a=>{const l=Object.getOwnPropertyDescriptor(s,a);l&&l.enumerable&&o.push(a)}),o.forEach(a=>{if(a==="__proto__"||a==="constructor"||a==="prototype"){const l=Object.getOwnPropertyDescriptor(s,a);l&&U.hasOwnProp(l,"value")&&e.push({value:l.value})}else e.push({value:s[a]})})}}const mh=n=>n instanceof Kt?{...n}:n,gu=n=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(n).concat(Object.getOwnPropertySymbols(n).filter(e=>{const t=Object.getOwnPropertyDescriptor(n,e);return t&&t.enumerable})):Object.keys(n);function Lw(n,e){const t=[],i=new WeakMap,s={};function r(a,l){if(!U.isPlainObject(l))return U.isArray(l)?l.slice():l;const c=U.isPlainObject(a)?a:s;let u=i.get(l);if(u||(u=new WeakMap,i.set(l,u)),u.has(c))return u.get(c);const f={};return u.set(c,f),t.push({base:c,source:l,result:f}),f}const o=U.isUndefined(e)?r(void 0,n):r(n,e);for(;t.length;){const{base:a,source:l,result:c}=t.pop(),u=new Set(gu(a)),f=new Set(gu(l));new Set([...u,...f]).forEach(h=>{if(h==="__proto__"||h==="constructor"||h==="prototype")return;const _=f.has(h),y=_?l[h]:void 0,m=(!_||U.isPlainObject(y))&&u.has(h)?a[h]:void 0;c[h]=_?r(m,y):r(void 0,m)})}return Dw(o),o}function rs(n,e,t,i){return U.isPlainObject(n)&&U.isPlainObject(e)?U.merge.call({caseless:i},n,e):U.isPlainObject(e)?U.merge({},e):U.isArray(e)?e.slice():e}function tg(n,e,t,i){if(U.isUndefined(e)){if(!U.isUndefined(n))return rs(void 0,n,t,i)}else return rs(n,e,t,i)}function ac(n,e){if(!U.isUndefined(e))return rs(void 0,e)}function Lt(n,e){if(U.isUndefined(e)){if(!U.isUndefined(n))return rs(void 0,n)}else return rs(void 0,e)}function Iw(n,e,t){const i=U.hasOwnProp(e,"transitional")?e.transitional:void 0;if(!U.isUndefined(i))if(U.isPlainObject(i)){if(U.hasOwnProp(i,t))return i[t]}else return;const s=U.hasOwnProp(n,"transitional")?n.transitional:void 0;if(U.isPlainObject(s)&&U.hasOwnProp(s,t))return s[t]}function _u(n,e,t,i,s){if(U.hasOwnProp(s,t))return rs(n,e);if(U.hasOwnProp(i,t))return rs(void 0,n)}function Uw(n,e,t){return tg(mh(n),mh(e),t,!0)}const Ow=Object.freeze({__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0}),gh={url:ac,method:ac,data:ac,baseURL:Lt,transformRequest:Lt,transformResponse:Lt,params:Lw,paramsSerializer:Lt,timeout:Lt,timeoutErrorMessage:Lt,withCredentials:Lt,withXSRFToken:Lt,adapter:Lt,responseType:Lt,xsrfCookieName:Lt,xsrfHeaderName:Lt,onUploadProgress:Lt,onDownloadProgress:Lt,decompress:Lt,maxContentLength:Lt,maxBodyLength:Lt,beforeRedirect:Lt,transport:Lt,httpAgent:Lt,httpsAgent:Lt,cancelToken:Lt,socketPath:Lt,allowedSocketPaths:Lt,responseEncoding:Lt,validateStatus:_u,headers:Uw};function Os(n,e){n=n||{},e=e||{};const t=Object.create(null);Object.defineProperty(t,"hasOwnProperty",Ow);const i=gu({...n,...e});for(let s=0,r=i.length;s<r;s++){const o=i[s];if(o==="__proto__"||o==="constructor"||o==="prototype")continue;const a=U.hasOwnProp(gh,o)?gh[o]:tg,l=U.hasOwnProp(n,o)?n[o]:void 0,c=U.hasOwnProp(e,o)?e[o]:void 0,u=a===_u?a(l,c,o,n,e):a(l,c,o);U.isUndefined(u)&&a!==_u||(t[o]=u)}return U.hasOwnProp(e,"validateStatus")&&U.isUndefined(e.validateStatus)&&Iw(n,e,"validateStatusUndefinedResolves")===!1&&(U.hasOwnProp(n,"validateStatus")?t.validateStatus=rs(void 0,n.validateStatus):delete t.validateStatus),t}const Nw=["content-type","content-length"];function Fw(n,e,t){if(t!=="content-only"){n.set(e);return}Object.entries(e||{}).forEach(([i,s])=>{Nw.includes(i.toLowerCase())&&n.set(i,s)})}const _h=n=>encodeURIComponent(n).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16))),Bw=n=>Qm.read(n);function ng(n,e=Bw){const t=Os({},n),i=h=>U.hasOwnProp(t,h)?t[h]:void 0,s=i("data");let r=i("withXSRFToken");const o=i("xsrfHeaderName"),a=i("xsrfCookieName");let l=i("headers");const c=i("auth"),u=i("baseURL"),f=i("allowAbsoluteUrls"),d=i("url");if(t.headers=l=Kt.from(l),t.url=Gm(eg(u,d,f,t),i("params"),i("paramsSerializer")),c){const h=U.getSafeProp(c,"username")||"",_=U.getSafeProp(c,"password")||"",y=i("transitional"),m=y&&U.hasOwnProp(y,"encodeBasicAuthUsername")&&y.encodeBasicAuthUsername===!0;try{l.set("Authorization","Basic "+btoa((m?_h(h):h)+":"+(_?_h(_):"")))}catch(p){throw Re.from(p,Re.ERR_BAD_OPTION_VALUE,n)}}if(U.isFormData(s)){const h=U.getSafeProp(s,"getHeaders");jt.hasStandardBrowserEnv||jt.hasStandardBrowserWebWorkerEnv||U.isReactNative(s)?l.setContentType(void 0):U.isFunction(h)&&Fw(l,h.call(s),i("formDataHeaderPolicy"))}if(jt.hasStandardBrowserEnv&&(U.isFunction(r)&&(r=r(t)),r===!0||r==null&&ww(t.url))){const _=o&&a&&e(a);_&&l.set(o,_)}return t}const zw=typeof XMLHttpRequest<"u",kw=zw&&function(n){return new Promise(function(t,i){let s;try{const C=jt.hasStandardBrowserEnv&&typeof window<"u"&&window.cookieStore;s=C&&U.isFunction(C.get)}catch{}let r;const o=ng(n,s?C=>(r=C,null):void 0);let a=o.data;const l=Kt.from(o.headers).normalize();let{responseType:c,onUploadProgress:u,onDownloadProgress:f}=o,d,h,_,y,m,p,v;function x(){clearTimeout(h);try{m&&m()}catch(C){setTimeout(()=>{throw C})}try{p&&p()}catch(C){setTimeout(()=>{throw C})}g&&(y&&g.removeEventListener("progress",y),g.upload&&(_&&g.upload.removeEventListener("progress",_),m&&g.upload.removeEventListener("loadend",m))),o.cancelToken&&o.cancelToken.unsubscribe(d),o.signal&&o.signal.removeEventListener("abort",d)}let g=new XMLHttpRequest;g.open(o.method.toUpperCase(),o.url,!0),g.timeout=o.timeout;function D(C){if(!g)return;if(g.status===0&&(oc(Zm(o.url))||oc(jt.origin))!=="file"&&!(g.responseURL&&g.responseURL.startsWith("file:"))){i(new Re("Request aborted",Re.ECONNABORTED,n,g)),x(),g=null;return}try{C?v&&v(C):p&&p()}catch(X){setTimeout(()=>{throw X})}if(!g)return;const E=Kt.from("getAllResponseHeaders"in g&&g.getAllResponseHeaders()),L={data:!c||c==="text"||c==="json"?g.responseText:g.response,status:g.status,statusText:g.statusText,headers:E,config:n,request:g};Jm(function(j){t(j),x()},function(j){i(j),x()},L),g=null}if("onloadend"in g?g.onloadend=D:g.onreadystatechange=function(){!g||g.readyState!==4||g.status===0&&!(g.responseURL&&g.responseURL.startsWith("file:"))||setTimeout(D)},g.onabort=function(){g&&(i(new Re("Request aborted",Re.ECONNABORTED,n,g)),x(),g=null)},g.onerror=function(E){const M=E&&E.message?E.message:"Network Error",L=new Re(M,Re.ERR_NETWORK,n,g);L.event=E||null,i(L),x(),g=null},g.ontimeout=function(){if(!g)return;let E=o.timeout?"timeout of "+o.timeout+"ms exceeded":"timeout exceeded";const M=o.transitional||lf;o.timeoutErrorMessage&&(E=o.timeoutErrorMessage),i(new Re(E,M.clarifyTimeoutError?Re.ETIMEDOUT:Re.ECONNABORTED,n,g)),x(),g=null},a===void 0&&l.setContentType(null),U.isUndefined(o.withCredentials)||(g.withCredentials=!!o.withCredentials),c&&c!=="json"&&(g.responseType=o.responseType),f&&([y,p,v]=Ba(f,!0),g.addEventListener("progress",y)),u&&g.upload&&([_,m]=Ba(u),g.upload.addEventListener("progress",_),g.upload.addEventListener("loadend",m)),o.cancelToken||o.signal){if(d=C=>{if(!g)return;i(!C||C.type?new yo(null,n,g):C);const E=g;x(),g=null,E.abort()},o.cancelToken&&o.cancelToken.subscribe(d),!g)return;o.signal&&(o.signal.aborted?d():o.signal.addEventListener("abort",d))}if(!g)return;const R=oc(o.url);if(R&&!jt.protocols.includes(R)){i(new Re("Unsupported protocol "+R+":",Re.ERR_BAD_REQUEST,n)),x();return}const P=()=>{g&&("setRequestHeader"in g&&U.forEach(Bm(l),function(E,M){g.setRequestHeader(M,E)}),g.send(a||null))};if(r){const C=typeof performance<"u"&&U.isFunction(performance.now)?()=>performance.now():Date.now,E=g.timeout>0?C()+Number(g.timeout):void 0,M=()=>{if(!g)return;const L=g;L.ontimeout(),L.abort()};if(E!==void 0){const L=()=>{const X=E-C();X>0?h=setTimeout(L,Math.min(X,2147483647)):M()};L()}Qm.readAsync(r).then(L=>{if(g){if(E!==void 0&&C()>=E){M();return}if(L){const X=U.hasOwnProp(o,"xsrfHeaderName")&&o.xsrfHeaderName;l.set(X,L)}P()}}).catch(L=>{g&&(i(Re.from(L,null,n,g)),x(),g=null)})}else P()})},Hw=(n,e)=>{if(n=n?n.filter(Boolean):[],!e&&!n.length)return;const t=new AbortController;let i=!1;const s=function(l){if(!i){i=!0,o();const c=l instanceof Error?l:this.reason;t.abort(c instanceof Re?c:new yo(c instanceof Error?c.message:c))}};let r=e&&setTimeout(()=>{r=null,s(new Re(`timeout of ${e}ms exceeded`,Re.ETIMEDOUT))},e);const o=()=>{n&&(r&&clearTimeout(r),r=null,n.forEach(l=>{const c=U.getSafeProp(l,"unsubscribe");U.isFunction(c)?c.call(l,s):l.removeEventListener("abort",s)}),n=null)};n.forEach(l=>{if(!i){if(l.aborted){s.call(l);return}l.addEventListener("abort",s,{once:!0})}});const{signal:a}=t;return a.unsubscribe=()=>U.asap(o),a},Vw=function*(n,e){let t=n.byteLength;if(t<e){yield n;return}let i=0,s;for(;i<t;)s=i+e,yield n.slice(i,s),i=s},Gw=async function*(n,e){for await(const t of Ww(n))yield*Vw(t,e)},Ww=async function*(n){if(n[Symbol.asyncIterator]){yield*n;return}const e=n.getReader();try{for(;;){const{done:t,value:i}=await e.read();if(t)break;yield i}}finally{await e.cancel()}},vh=(n,e,t,i)=>{const s=Gw(n,e);let r=0,o,a=l=>{o||(o=!0,i&&i(l))};return new ReadableStream({async pull(l){try{const{done:c,value:u}=await s.next();if(c){a(),l.close();return}let f=u.byteLength;if(t){let d=r+=f;t(d)}l.enqueue(new Uint8Array(u))}catch(c){throw a(c),c}},cancel(l){return a(l),s.return()}},{highWaterMark:2})},Ki=`\r
`,xh=n=>String(n).replace(/\r\n|\r|\n/g,Ki),yh=n=>String(n).replace(/[\r\n"]/g,e=>e==="\r"?"%0D":e===`
`?"%0A":"%22"),Fr=(n,e)=>{let t=0;for(let i=0;i<n.length;i++){const s=n.charCodeAt(i);e&&(s===13||s===10)?(s===13&&n.charCodeAt(i+1)===10&&i++,t+=2):s<128?t++:s<2048?t+=2:s>=55296&&s<=56319&&n.charCodeAt(i+1)>=56320&&n.charCodeAt(i+1)<=57343?(t+=4,i++):t+=3}return t};class va extends TypeError{constructor(e,t){super(e),this.name="FormDataError",this.reason=t}}function Xw(n,e,t,i,s){if(!U.isFunction(e))throw new va("Blob is not supported","blob");if(!U.isString(s)||!/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(s)||/ $/.test(s))throw new va("Invalid multipart boundary","boundary");const r="--"+s+"--"+Ki;let o=r.length;const a=[],l=u=>{if(o+u>t)throw i()};l(0);for(const[u,f]of n){const d=U.isString(f),h=d?Fr(f,!0):f.size;if(!Number.isFinite(h)||h<0)throw new va("Unsupported FormData part size","part");l(h+Fr(u,!0)+(!d&&f.name?Fr(f.name,!1):0)+(!d&&f.type?Fr(f.type,!1):0));let _="--"+s+Ki+'Content-Disposition: form-data; name="'+yh(xh(u))+'"';d||(_+='; filename="'+yh(U.isString(f.name)?f.name:"blob")+'"'+Ki+"Content-Type: "+String(f.type||"application/octet-stream").replace(/[\r\n]/g,"")),_+=Ki+Ki;const y=Fr(_,!1)+h+Ki.length;l(y),o+=y,a.push({header:_,value:f,isString:d})}const c=[];for(const u of a)c.push(u.header,u.isString?xh(u.value):u.value,Ki);return c.push(r),new e(c,{type:"multipart/form-data; boundary="+s})}function qw(n,e,t,i,s){if(!U.isFunction(e))throw new Re("Blob is not supported",Re.ERR_NOT_SUPPORT);if(s===void 0)if(U.isFunction(jt.generateString))s="axios-"+jt.generateString(36,"0123456789abcdef");else{const r=U.global.crypto;if(!r||!U.isFunction(r.getRandomValues))throw new Re("Random byte generation is not supported",Re.ERR_NOT_SUPPORT);const o=new Uint8Array(18);r.getRandomValues(o),s="axios-"+Array.from(o,a=>("0"+a.toString(16)).slice(-2)).join("")}try{return Xw(n,e,t,i,s)}catch(r){if(r instanceof va){const o=r.reason==="boundary"?Re.ERR_BAD_OPTION_VALUE:Re.ERR_BAD_REQUEST;throw new Re(r.message,o)}throw r}}const Sh=n=>n>=48&&n<=57||n>=65&&n<=70||n>=97&&n<=102,ig=(n,e,t)=>e+2<t&&Sh(n.charCodeAt(e+1))&&Sh(n.charCodeAt(e+2)),Mh=n=>n<=57?n-48:(n&223)-55,$w=n=>n>=65&&n<=90||n>=97&&n<=122||n>=48&&n<=57||n===43||n===47||n===45||n===95,jw=n=>n===9||n===10||n===12||n===13||n===32,Yw=n=>{const e=Math.floor(n/4),t=n%4;return e*3+(t===2?1:t===3?2:0)},Kw=n=>{const e=n.length;let t=0;return e>0&&n.charCodeAt(e-1)===61&&(t++,e>1&&n.charCodeAt(e-2)===61&&t++),Math.floor((e-t)*3/4)},Jw=n=>{const e=n.length;let t=0,i=0,s=!1;for(let r=0;r<e;r++){let o=n.charCodeAt(r);if(o===37&&ig(n,r,e)&&(o=Mh(n.charCodeAt(r+1))*16+Mh(n.charCodeAt(r+2)),r+=2),!jw(o)){if(o===61){i++;continue}if(!$w(o)||i>0){s=!0;continue}t++}}return s||i>2||i>0&&(t+i)%4!==0||t%4===1?Kw(n):Yw(t)},Zw=(n,e,t)=>{if(!n||typeof n!="string"||!/^data:/i.test(n))return 0;const i=n.indexOf(",");if(i<0)return 0;const s=n.slice(5,i),r=n.slice(i+1);if(t.test(s))return e(r);let a=0;for(let l=0,c=r.length;l<c;l++){const u=r.charCodeAt(l);if(u===37&&ig(r,l,c))a+=1,l+=2;else if(u<128)a+=1;else if(u<2048)a+=2;else if(u>=55296&&u<=56319&&l+1<c){const f=r.charCodeAt(l+1);f>=56320&&f<=57343?(a+=4,l++):a+=3}else a+=3}return a};function Qw(n){const e=typeof n=="string"?n.indexOf("#"):-1;return Zw(e===-1?n:n.slice(0,e),Jw,/; *base64[\t\n\f\r ]*$/i)}const uf="1.21.1",Eh=64*1024,bh={cache:"default",redirect:"follow",referrer:"about:client",referrerPolicy:"",mode:"cors",integrity:"",keepalive:!1,priority:"auto",window:null},{isFunction:sa}=U,eT=n=>encodeURIComponent(n).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16))),wh=n=>{if(!U.isString(n))return n;try{return decodeURIComponent(n)}catch{return n}},ra=(n,...e)=>{try{return!!n(...e)}catch{return!1}},tT=n=>{const e=n.indexOf("://");let t=n;return e!==-1&&(t=t.slice(e+3)),t.includes("@")||t.includes(":")},nT=n=>{const e=U.global!==void 0&&U.global!==null?U.global:globalThis,{ReadableStream:t,TextEncoder:i}=e;n=U.merge.call({skipUndefined:!0},{Request:e.Request,Response:e.Response,Blob:e.Blob},n);const s=U.hasOwnProp(n,"fetch")?n.fetch:void 0,{Request:r,Response:o,Blob:a}=n,l=s?sa(s):typeof fetch=="function",c=sa(r),u=sa(o);if(!l)return!1;const f=l&&sa(t),d=l&&(typeof i=="function"?(x=>g=>x.encode(g))(new i):async x=>new Uint8Array(await new r(x).arrayBuffer())),h=c&&f&&ra(()=>{let x=!1;const g=new r(jt.origin,{body:new t,method:"POST",get duplex(){return x=!0,"half"}}),D=g.headers.has("Content-Type");return g.body!=null&&g.body.cancel(),x&&!D}),_=u&&f&&ra(()=>U.isReadableStream(new o("").body)),y=Object.assign(Object.create(null),bh);c&&!ra(()=>new r(jt.origin,y))&&(delete y.cache,ra(()=>new r(jt.origin,y))||(y.cache=bh.cache));const m={stream:_&&(x=>x.body)};l&&["text","arrayBuffer","blob","formData","stream"].forEach(x=>{!m[x]&&(m[x]=(g,D)=>{let R=g&&g[x];if(R)return R.call(g);throw new Re(`Response type '${x}' is not supported`,Re.ERR_NOT_SUPPORT,D)})});const p=async x=>{if(x==null)return 0;if(U.isBlob(x))return x.size;if(U.isArrayBufferView(x)||U.isArrayBuffer(x))return x.byteLength;if(U.isURLSearchParams(x)&&(x=x+""),U.isString(x))return(await d(x)).byteLength},v=async(x,g)=>{const D=U.toFiniteNumber(x.getContentLength());return D??p(g)};return async x=>{let{url:g,method:D,data:R,signal:P,cancelToken:C,timeout:E,onDownloadProgress:M,onUploadProgress:L,responseType:X,headers:j,withCredentials:q="same-origin",fetchOptions:N,maxContentLength:ee,maxBodyLength:ie,maxRedirects:$}=ng(x);const ce=U.isNumber(ee)&&ee>-1,De=U.isNumber(ie)&&ie>-1,ke=Ie=>U.hasOwnProp(x,Ie)?x[Ie]:void 0;let qe=s||fetch;X=X?(X+"").toLowerCase():"text";let st=Hw([P,C&&C.toAbortSignal()],E),le=null;const be=st&&st.unsubscribe&&(()=>{st.unsubscribe()});let Ce,Le=null,Ye=null;const Ee=()=>new Re("Request body larger than maxBodyLength limit",Re.ERR_BAD_REQUEST,x,le);try{let Ie;const A=ke("auth");if(A){const V=U.getSafeProp(A,"username")||"",ne=U.getSafeProp(A,"password")||"";Ie={username:V,password:ne}}let I;if(tT(g)){if(I=new URL(g,jt.origin),!Ie&&(I.username||I.password)){const V=wh(I.username),ne=wh(I.password);Ie={username:V,password:ne}}(I.username||I.password)&&(I.username="",I.password="",g=I.href)}if(Ie&&(j.delete("authorization"),j.set("Authorization","Basic "+btoa(eT((Ie.username||"")+":"+(Ie.password||""))))),ce&&I&&I.protocol==="data:"&&Qw(I.href)>ee)throw new Re("maxContentLength size of "+ee+" exceeded",Re.ERR_BAD_RESPONSE,x,le);const te=U.isSpecCompliantForm(R)&&Kt.from(ke("headers")).getContentType();let T;if(U.isString(te)&&/^multipart\/form-data(?:\s*;|$)/i.test(te.trim())){const V=Kt.parseParameters(te);U.hasOwnProp(V,"boundary")&&(T=V.boundary)}if(U.isSpecCompliantForm(R)&&D!=="get"&&D!=="head"&&(De||L&&h||T!==void 0)&&(R=qw(R,a,De?ie:1/0,Ee,T),j.setContentType(T===void 0?R.type:te),Ce=R.size),De&&D!=="get"&&D!=="head"){const V=await p(R);if(typeof V=="number"&&isFinite(V)&&(Ce=V,V>ie))throw Ee()}const fe=De&&(U.isReadableStream(R)||U.isStream(R)),re=(V,ne,Z)=>vh(V,Eh,Y=>{if(De&&Y>ie)throw Le=Ee();ne&&ne(Y)},Z);if(h&&D!=="get"&&D!=="head"&&(L||fe)){if(Ce=Ce??await v(j,R),Ce!==0||fe){let V=new r(g,{method:"POST",body:R,duplex:"half"}),ne;if(U.isFormData(R)&&(ne=V.headers.get("content-type"))&&j.setContentType(ne),V.body){const[Z,Y]=L&&dh(Ce,Ba(hh(L)))||[];R=re(V.body,Z,Y)}}}else if(fe&&!c&&f&&D!=="get"&&D!=="head")R=re(R);else if(fe&&c&&!h&&D!=="get"&&D!=="head")throw new Re("Stream request bodies are not supported by the current fetch implementation",Re.ERR_NOT_SUPPORT,x,le);U.isString(q)||(q=q?"include":"omit");const de=c&&"credentials"in r.prototype;if(U.isFormData(R)){const V=j.getContentType();V&&/^multipart\/form-data/i.test(V)&&!/boundary=/i.test(V)&&j.delete("content-type")}j.set("User-Agent","axios/"+uf,!1);const oe=N==null?N:Object.assign(Object.create(null),N);oe&&(delete oe.body,delete oe.headers,delete oe.method,delete oe.signal,delete oe.duplex,delete oe.credentials);const he=Object.assign(Object.create(null),oe,{signal:st,method:D.toUpperCase(),headers:Bm(j.normalize()),body:R,duplex:"half",credentials:de?q:void 0});c&&(U.forEach(y,(V,ne)=>{he[ne]===void 0&&(he[ne]=V)}),he.signal===void 0&&(he.signal=null),he.body===void 0&&(he.body=null)),$===0&&(he.redirect="manual",oe&&(oe.redirect="manual")),le=c&&new r(g,he);let J=await(c?qe(le,oe):qe(g,he));const w=Kt.from(J.headers);if(ce){const V=U.toFiniteNumber(w.getContentLength());if(V!=null&&V>ee)throw new Re("maxContentLength size of "+ee+" exceeded",Re.ERR_BAD_RESPONSE,x,le)}const S=_&&(X==="stream"||X==="response");if(_&&J.body&&(M||ce||S&&be)){const V={};["status","statusText","headers"].forEach(Je=>{V[Je]=J[Je]});const ne=U.toFiniteNumber(w.getContentLength()),[Z,Y]=M&&dh(ne,Ba(hh(M),!0))||[];let _e=0;const Ae=Je=>{if(ce&&(_e=Je,_e>ee))throw Ye=new Re("maxContentLength size of "+ee+" exceeded",Re.ERR_BAD_RESPONSE,x,le);Z&&Z(Je)};J=new o(vh(J.body,Eh,Ae,()=>{Y&&Y(),be&&be()}),V)}X=X||"text";let F=await m[U.findKey(m,X)||"text"](J,x);if(ce&&!_&&!S){let V;if(F!=null&&(typeof F.byteLength=="number"?V=F.byteLength:typeof F.size=="number"?V=F.size:typeof F=="string"&&(V=typeof i=="function"?new i().encode(F).byteLength:F.length)),typeof V=="number"&&V>ee)throw new Re("maxContentLength size of "+ee+" exceeded",Re.ERR_BAD_RESPONSE,x,le)}return!S&&be&&be(),await new Promise((V,ne)=>{Jm(V,ne,{data:F,headers:Kt.from(J.headers),status:J.status,statusText:J.statusText,config:x,request:le})})}catch(Ie){if(be&&be(),st&&st.aborted&&st.reason instanceof Re){const A=st.reason;throw A.config=x,le&&(A.request=le),Ie!==A&&Object.defineProperty(A,"cause",{__proto__:null,value:Ie,writable:!0,enumerable:!1,configurable:!0}),A}if(Le)throw le&&!Le.request&&(Le.request=le),Le;if(Ye)throw Ye;if(Ie instanceof Re)throw le&&!Ie.request&&(Ie.request=le),Ie;if(Ie&&Ie.name==="TypeError"&&/Load failed|fetch/i.test(Ie.message)){const A=new Re("Network Error",Re.ERR_NETWORK,x,le,Ie&&Ie.response);throw Object.defineProperty(A,"cause",{__proto__:null,value:Ie.cause||Ie,writable:!0,enumerable:!1,configurable:!0}),A}throw Re.from(Ie,Ie&&Ie.code,x,le,Ie&&Ie.response)}}},iT=new Map,sg=n=>{const e=Object.create(null),t=n&&U.hasOwnProp(n,"env")&&n.env;["fetch","Request","Response","Blob"].forEach(h=>{t&&U.hasOwnProp(t,h)&&(e[h]=t[h])});const{fetch:i,Request:s,Response:r,Blob:o}=e,a=[s,r,i,o];let l=a.length,c=l,u,f,d=iT;for(;c--;)u=a[c],f=d.get(u),f===void 0&&d.set(u,f=c?new Map:nT(e)),d=f;return f};sg();const ff={http:rw,xhr:kw,fetch:{get:sg}};U.forEach(ff,(n,e)=>{if(n){try{Object.defineProperty(n,"name",{__proto__:null,value:e})}catch{}Object.defineProperty(n,"adapterName",{__proto__:null,value:e})}});const Th=n=>`- ${n}`,sT=n=>U.isFunction(n)||n===null||n===!1;function rT(n,e){n=U.isArray(n)?n:[n];const{length:t}=n;let i,s;const r={};for(let o=0;o<t;o++){i=n[o];let a;if(s=i,!sT(i)&&(s=ff[(a=String(i)).toLowerCase()],s===void 0))throw new Re(`Unknown adapter '${a}'`);if(s&&(U.isFunction(s)||(s=s.get(e))))break;r[a||"#"+o]=s}if(!s){const o=Object.entries(r).map(([l,c])=>`adapter ${l} `+(c===!1?"is not supported by the environment":"is not available in the build"));let a=t?o.length>1?`since :
`+o.map(Th).join(`
`):" "+Th(o[0]):"as no adapter specified";throw new Re("There is no suitable adapter to dispatch the request "+a,Re.ERR_NOT_SUPPORT)}return s}const rg={getAdapter:rT,adapters:ff};function lc(n){if(n.cancelToken&&n.cancelToken.throwIfRequested(),n.signal&&n.signal.aborted)throw new yo(null,n)}function oT(){return typeof performance<"u"&&U.isFunction(performance.now)?()=>performance.now():Date.now}function Ah(n,e){return Math.max(0,Math.round(n()-e))}function cc(n){const e=U.toSafeFlatObject(n);lc(e),e.headers=Kt.from(U.getSafeProp(e,"headers")),e.data=rc.call(e,e.transformRequest),["post","put","patch"].indexOf(e.method)!==-1&&e.headers.setContentType("application/x-www-form-urlencoded",!1);const t=rg.getAdapter(e.adapter||xo.adapter,e),i=oT(),s=i();return t(e).then(function(o){lc(e),o.duration=Ah(i,s),e.response=o;try{o.data=rc.call(e,e.transformResponse,o)}finally{delete e.response}return o.headers=Kt.from(o.headers),o},function(o){if(!Km(o)&&(lc(e),o&&o.response)){o.response.duration=Ah(i,s),e.response=o.response;try{o.response.data=rc.call(e,e.transformResponse,o.response)}finally{delete e.response}o.response.headers=Kt.from(o.response.headers)}return Promise.reject(o)})}const al={};["object","boolean","number","function","string","symbol"].forEach((n,e)=>{al[n]=function(i){return typeof i===n||"a"+(e<1?"n ":" ")+n}});const Rh={};al.transitional=function(e,t,i){function s(r,o){return"[Axios v"+uf+"] Transitional option '"+r+"'"+o+(i?". "+i:"")}return(r,o,a)=>{if(e===!1)throw new Re(s(o," has been removed"+(t?" in "+t:"")),Re.ERR_DEPRECATED);return t&&!Rh[o]&&(Rh[o]=!0,console.warn(s(o," has been deprecated since v"+t+" and will be removed in the near future"))),e?e(r,o,a):!0}};al.spelling=function(e){return(t,i)=>(console.warn(`${i} is likely a misspelling of ${e}`),!0)};function aT(n,e,t){if(typeof n!="object"||n===null)throw new Re("options must be an object",Re.ERR_BAD_OPTION_VALUE);const i=Object.keys(n);let s=i.length;for(;s-- >0;){const r=i[s],o=Object.prototype.hasOwnProperty.call(e,r)?e[r]:void 0;if(o){const a=n[r],l=a===void 0||o(a,r,n);if(l!==!0)throw new Re("option "+r+" must be "+l,Re.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new Re("Unknown option "+r,Re.ERR_BAD_OPTION)}}const xa={assertOptions:aT,validators:al},tn=xa.validators,uc=n=>{if(n==null||U.isPlainObject(n)||n instanceof Kt)return!0;try{return U.isObject(n)&&U.getSafeProp(n,Symbol.toStringTag)==="AxiosHeaders"&&["toJSON","set","get","has","delete","clear","normalize","concat","toString",Symbol.iterator].every(e=>U.isFunction(U.getSafeProp(n,e)))}catch{return!1}};let Ps=class{constructor(e){this.defaults=e||{},this.interceptors={request:new ch,response:new ch}}async request(e,t){try{return await this._request(e,t)}catch(i){if(i instanceof Error)try{let s={};Error.captureStackTrace?Error.captureStackTrace(s):s=new Error;const r=s.stack;let o="";if(typeof r=="string"){const a=r.indexOf(`
`);o=a===-1?"":r.slice(a+1)}if(!i.stack)i.stack=o;else if(o){const a=o.indexOf(`
`),l=a===-1?-1:o.indexOf(`
`,a+1),c=l===-1?o:o.slice(l+1),u=String(i.stack),f=iw(i,u),d=f===-1?u:u.slice(0,f),h=f===-1?"":u.slice(f);d.endsWith(c)||(i.stack=d+`
`+o+h)}}catch{}throw i}}_request(e,t){typeof e=="string"?(t=t||{},t.url=e):t=e||{},t=Os(this.defaults,t);const{transitional:i,paramsSerializer:s,headers:r}=t;i!==void 0&&xa.assertOptions(i,{silentJSONParsing:tn.transitional(tn.boolean),forcedJSONParsing:tn.transitional(tn.boolean),clarifyTimeoutError:tn.transitional(tn.boolean),legacyInterceptorReqResOrdering:tn.transitional(tn.boolean),advertiseZstdAcceptEncoding:tn.transitional(tn.boolean),validateStatusUndefinedResolves:tn.transitional(tn.boolean),encodeBasicAuthUsername:tn.transitional(tn.boolean)},!1),s!=null&&(U.isFunction(s)?t.paramsSerializer={serialize:s}:xa.assertOptions(s,{encode:tn.function,serialize:tn.function},!0)),t.allowAbsoluteUrls!==void 0||(U.hasOwnProp(this.defaults,"allowAbsoluteUrls")&&this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),xa.assertOptions(t,{baseUrl:tn.spelling("baseURL"),withXsrfToken:tn.spelling("withXSRFToken")},!0),t.method=(U.getSafeProp(t,"method")||U.getSafeProp(this.defaults,"method")||"get").toLowerCase();const o=U.getSafeProp(r,"common"),a=U.getSafeProp(r,t.method),l=r&&U.merge(uc(o)?o:void 0,uc(a)?a:void 0);r&&U.forEach(Ym.concat("common"),m=>{uc(U.getSafeProp(r,m))&&delete r[m]}),t.headers=Kt.concat(l,r);const c=[];let u=!0;this.interceptors.request.forEach(function(p){if(typeof p.runWhen=="function"&&p.runWhen(t)===!1)return;u=u&&p.synchronous;const v=t.transitional||lf;v&&v.legacyInterceptorReqResOrdering?c.unshift(p.fulfilled,p.rejected):c.push(p.fulfilled,p.rejected)});const f=[];this.interceptors.response.forEach(function(p){f.push(p.fulfilled,p.rejected)});let d,h=0,_;if(!u){const m=[cc.bind(this),void 0];for(m.unshift(...c),m.push(...f),_=m.length,d=Promise.resolve(t);h<_;)d=d.then(m[h++],m[h++]);return d}_=c.length;let y=t;for(;h<_;){const m=c[h++],p=c[h++];try{y=m?m(y):y}catch(v){if(!p){d=Promise.reject(v);break}try{const x=p.call(this,v);U.isThenable(x)&&(d=Promise.resolve(x).then(()=>cc.call(this,y)))}catch(x){d=Promise.reject(x)}break}}if(!d)try{d=cc.call(this,y)}catch(m){d=Promise.reject(m)}for(h=0,_=f.length;h<_;)d=d.then(f[h++],f[h++]);return d}getUri(e){e=Os(this.defaults,e);const t=eg(e.baseURL,e.url,e.allowAbsoluteUrls,e);return Gm(t,e.params,e.paramsSerializer)}};U.forEach(["delete","get","head","options"],function(e){Ps.prototype[e]=async function(t,i){return this.request(Os(i||{},{method:e,url:t,data:i&&U.hasOwnProp(i,"data")?i.data:void 0}))}});U.forEach(["post","put","patch","query"],function(e){function t(i){return async function(r,o,a){return this.request(Os(a||{},{method:e,headers:i?{"Content-Type":"multipart/form-data"}:{},url:r,data:o}))}}Ps.prototype[e]=t(),e!=="query"&&(Ps.prototype[e+"Form"]=t(!0))});let lT=class og{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(r){t=r});const i=this;this.promise.then(s=>{if(!i._listeners)return;let r=i._listeners.length;for(;r-- >0;)i._listeners[r](s);i._listeners=null}),this.promise.then=s=>{let r;const o=new Promise(a=>{i.subscribe(a),r=a}).then(s);return o.cancel=function(){i.unsubscribe(r)},o},e(function(r,o,a){i.reason||(i.reason=new yo(r,o,a),t(i.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=i=>{e.abort(i)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;return{token:new og(function(s){e=s}),cancel:e}}};function cT(n){return function(t){return n.apply(null,t)}}function uT(n){return U.isObject(n)&&n.isAxiosError===!0}const ya={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,ContentTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,UnprocessableContent:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(ya).forEach(([n,e])=>{ya[e]===void 0&&(ya[e]=n)});function ag(n){const e=new Ps(n),t=Pm(Ps.prototype.request,e);return U.extend(t,Ps.prototype,e,{allOwnKeys:!0}),U.extend(t,e,null,{allOwnKeys:!0}),t.create=function(s){return ag(Os(n,s))},t}const Gt=ag(xo);Gt.Axios=Ps;Gt.CanceledError=yo;Gt.CancelToken=lT;Gt.isCancel=Km;Gt.VERSION=uf;Gt.toFormData=ol;Gt.AxiosError=Re;Gt.Cancel=Gt.CanceledError;Gt.all=function(e){return Promise.all(e)};Gt.spread=cT;Gt.isAxiosError=uT;Gt.mergeConfig=Os;Gt.AxiosHeaders=Kt;Gt.formToJSON=n=>jm(U.isHTMLForm(n)?new FormData(n):n);Gt.getAdapter=rg.getAdapter;Gt.HttpStatusCode=ya;Gt.default=Gt;const{Axios:mA,AxiosError:gA,CanceledError:_A,isCancel:vA,CancelToken:xA,VERSION:yA,all:SA,Cancel:MA,isAxiosError:EA,spread:bA,toFormData:wA,AxiosHeaders:TA,HttpStatusCode:AA,formToJSON:RA,getAdapter:CA,mergeConfig:PA,create:DA}=Gt,fc=Gt.create({baseURL:"http://localhost:8080/api"}),fT=V_("game",{state:()=>({player:null,progress:null,busy:!1,error:"",currentStationId:"",terminalLog:[]}),getters:{stations:n=>{var e;return((e=n.progress)==null?void 0:e.stations)??[]},operationsUnlocked:n=>{var e;return!!((e=n.progress)!=null&&e.operationsUnlocked)},completedCount:n=>{var e;return((e=n.progress)==null?void 0:e.completedStations)??0}},actions:{async enter(n){var e,t,i,s;this.busy=!0,this.error="";try{const{data:r}=await fc.post("/players",{name:n});this.player=r,await this.loadProgress()}catch(r){this.error=((t=(e=r.response)==null?void 0:e.data)==null?void 0:t.message)||"Não foi possível iniciar. Tente novamente.";const o=(s=(i=r.response)==null?void 0:i.data)==null?void 0:s.details;throw o!=null&&o.length&&(this.error=o.join(" ")),r}finally{this.busy=!1}},async loadProgress(){if(!this.player)return;const{data:n}=await fc.get(`/players/${this.player.id}/progress`);this.progress=n},async runCommand(n,e){if(!this.player)return;const{data:t}=await fc.post(`/players/${this.player.id}/stations/${n}/commands`,{command:e});return this.terminalLog.push({command:e,output:t.output??[],accepted:t.accepted}),await this.loadProgress(),t},resetTerminal(){this.terminalLog=[]}}}),dT={class:"brand"},hT={key:1,id:"cnt"},pT={key:0,class:"hero"},mT={class:"said home-said"},gT={class:"bubble"},_T=["disabled"],vT={key:1,class:"error"},xT={key:1,class:"intro-wrap"},yT={class:"intro-topbar"},ST={class:"slide-card"},MT={class:"slide-title"},ET={class:"slide-grid"},bT={class:"slide-pip-box"},wT={class:"slide-art-box"},TT={key:0,class:"art-step"},AT={key:1,class:"art-grid"},RT={key:2,class:"art-flow"},CT={class:"intro-dlg-text"},PT={class:"intro-dlg-foot"},DT={class:"intro-counter"},LT={key:2},IT={class:"said"},UT={class:"bubble"},OT={class:"map-actions"},NT={class:"grid"},FT=["disabled","onClick"],BT={class:"ic"},zT={class:"shelf"},kT={key:0,class:"lock"},HT={key:1,class:"concept"},VT={key:3,class:"st"},GT={class:"st-top"},WT={class:"st-title"},XT={class:"st-stage"},qT={class:"st-ghost","aria-hidden":"true"},$T={class:"st-typed","aria-hidden":"true"},jT={key:0,class:"st-caret"},YT={class:"sr-only","aria-live":"polite"},KT={class:"st-goal"},JT={class:"st-goal-body"},ZT={class:"st-goal-text"},QT={class:"st-progress"},eA={class:"st-bar-track"},tA={class:"st-win"},nA={class:"st-tb"},iA={key:0,class:"st-comment"},sA={key:1,class:"st-comment"},rA={class:"st-line"},oA=["disabled"],aA={key:0,class:"st-actions"},lA={class:"st-hint"},cA=["disabled"],uA={key:1,class:"st-done"},fA=Cu({__name:"App",setup(n){const e=fT(),t=sn(""),i=sn("home"),s=sn(0),r=[{title:"Um oi do Pip!",text:`Olá, ${t.value||"pessoa"}! Boas-vindas ao Data Center Terminal Zero. Eu sou o Pip e vou acompanhar você nesta investigação!`,mood:"normal"},{title:"O que aconteceu às 17h59?",text:"Na sexta-feira, às 17h59, uma atualização misteriosa derrubou 5 estações da nossa Sala de Controle. Os sistemas estão interligados e precisam de reparo.",mood:"sad"},{title:"Como você vai aprender a resolver",text:"Tudo bem se Linux, Git, Docker ou CI/CD ainda forem novidade. Antes de cada estação, eu explico o problema e mostro como cada comando funciona!",mood:"normal"},{title:"Sem decorar comandos no escuro",text:"Em cada etapa, você verá o objetivo, a explicação da função do comando e o estado da estação mudando conforme os serviços voltam a operar.",mood:"happy"},{title:"Sua jornada começa na Estação 01",text:"Depois de restaurar as 5 estações comigo, você destrava o Plantão de Operações para investigar chamados livremente. Vamos entrar na Sala de Controle!",mood:"crown"}],o=Oi(()=>e.stations.find(q=>q.id===e.currentStationId)),a=Oi(()=>e.stations.find(q=>!q.completed)||null),l=Oi(()=>{var ee;const q=((ee=e.player)==null?void 0:ee.name)||"operadora";return a.value?{linux:`Olá, ${q}! Estamos na Sala de Controle. Para começar nossa investigação do incidente das 17h59, vá até a Estação 01 · Permissões no Servidor para verificar os arquivos e rodar o script de diagnóstico.`,git:`Ótimo trabalho na Estação 01, ${q}! O diagnóstico revelou que o deploy das 17h59 alterou o código no repositório. Agora vá para a Estação 02 · Controle de Versão para auditar e reverter o commit suspeito.`,docker:`Mandou bem no Git, ${q}! Com o código revertido, precisamos checar a infraestrutura. Siga agora para a Estação 03 · Containers e Prontidão do Banco para verificar se o PostgreSQL voltou a responder.`,cicd:`Banco de dados estabilizado, ${q}! Agora precisamos validar a entrega automatizada. Vá até a Estação 04 · Pipeline de Automação para rodar os testes, empacotar e publicar a correção.`,saude:`Quase lá, ${q}! Só falta confirmar a saúde geral do sistema. Siga para a Estação 05 · Observabilidade e Causa Raiz para checar os logs, validar o health check e concluir a operação!`}[a.value.id]||`Olá, ${q}! Siga para a ${a.value.station} · ${a.value.title} para continuar a restauração.`:`Parabéns, ${q}! Todas as 5 estações foram restauradas e o Data Center está 100% operando. O Plantão de Operações está liberado, ou você pode entrar em qualquer estação para revisar os comandos!`}),c=Oi(()=>{var q,N;return(N=(q=o.value)==null?void 0:q.steps)==null?void 0:N[o.value.currentStep]}),u=sn(""),f=sn(""),d=sn([]),h=sn(null),_=sn(null);function y(){var q;(q=h.value)==null||q.focus()}function m(){var q;u.value=((q=c.value)==null?void 0:q.command)||"",y()}const p=Oi(()=>{const q=o.value;return q?q.completed?q.totalSteps:Math.min(q.currentStep+1,q.totalSteps):0}),v=sn(""),x=sn(!1);let g;function D(){g&&(clearInterval(g),g=void 0),x.value=!1}function R(){D(),v.value=f.value}As(f,q=>{if(D(),v.value="",!q)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){v.value=q;return}let N=0;x.value=!0,g=setInterval(()=>{N=Math.min(N+2,q.length),v.value=q.slice(0,N),N>=q.length&&D()},28)},{immediate:!0}),Du(D),As(()=>e.terminalLog.length,async()=>{await Wr(),_.value&&(_.value.scrollTop=_.value.scrollHeight)});const P=sn("normal"),C={linux:"#5ef2ff",git:"#7fddb9",docker:"#5ef2ff",cicd:"#ffe066",saude:"#ff9ebb"};async function E(){try{await e.enter(t.value),s.value=0,i.value="intro"}catch{}}function M(){s.value<r.length-1?s.value++:i.value="map"}async function L(q){var ee,ie;e.currentStationId=q,e.resetTerminal(),d.value=[];const N=e.stations.find($=>$.id===q);P.value="normal",f.value=N?`${N.intro}

${((ie=(ee=N.steps)==null?void 0:ee[N.currentStep])==null?void 0:ie.explanation)||""}`:"",i.value="story",await Wr(),y()}async function X(){var q,N,ee,ie;if(u.value.trim())try{const $=await e.runCommand(e.currentStationId,u.value);if(await Wr(),y(),d.value=$.output||[],P.value=$.accepted?$.completed?"crown":"happy":"sad",$.accepted){const ce=(q=c.value)==null?void 0:q.explanation;f.value=$.completed?`${$.message}

Estação restaurada! Você pode voltar à Sala de Controle.`:`${$.message}

${ce||""}`}else f.value=`${$.message}

${((N=c.value)==null?void 0:N.explanation)||""}`;u.value=""}catch($){f.value=((ie=(ee=$.response)==null?void 0:ee.data)==null?void 0:ie.message)||"Falha ao conversar com o servidor.",P.value="sad"}}function j(){s.value=0,i.value="intro"}return(q,N)=>{var ee,ie,$;return Qe(),tt(Vt,null,[se("header",null,[se("div",dT,[hn(Rr,{size:38,mood:P.value},null,8,["mood"]),N[9]||(N[9]=se("span",null,"Terminal Zero",-1))]),se("nav",null,[se("button",{onClick:N[0]||(N[0]=ce=>i.value="home")}," Início "),Nt(e).player?(Qe(),tt("button",{key:0,onClick:N[1]||(N[1]=ce=>i.value="map")}," Sala de Controle ")):fn("",!0),Nt(e).player?(Qe(),tt("span",hT," Estações: "+at(Nt(e).completedCount)+"/5 ",1)):fn("",!0)])]),se("main",null,[i.value==="home"?(Qe(),tt("section",pT,[N[15]||(N[15]=se("h1",null,"Terminal Zero",-1)),N[16]||(N[16]=se("p",{class:"sub"}," O Mistério do Deploy das 17h59 · Aprenda DevOps passo a passo ",-1)),se("div",mT,[hn(Rr,{size:185,mood:P.value},null,8,["mood"]),se("div",gT,[Nt(e).player?(Qe(),tt(Vt,{key:0},[N[10]||(N[10]=nn(" Que bom que você voltou, ",-1)),se("b",null,at(Nt(e).player.name),1),N[11]||(N[11]=nn(". Vamos continuar restaurando a Sala de Controle? ",-1))],64)):(Qe(),tt(Vt,{key:1},[N[12]||(N[12]=nn(" Olá! Eu sou o ",-1)),N[13]||(N[13]=se("b",null,"Pip",-1)),N[14]||(N[14]=nn(", guia do Data Center. Vou mostrar passo a passo como funcionam os processos e comandos de DevOps para resolvermos um incidente. Como posso chamar você? ",-1))],64))])]),N[17]||(N[17]=se("div",{class:"tags"},[se("span",null,"Linux"),se("span",null,"Git"),se("span",null,"Docker"),se("span",null,"CI/CD"),se("span",null,"Observabilidade")],-1)),Nt(e).player?fn("",!0):(Qe(),tt("form",{key:0,onSubmit:Jr(E,["prevent"])},[yf(se("input",{"onUpdate:modelValue":N[2]||(N[2]=ce=>t.value=ce),placeholder:"Digite seu nome",autocomplete:"name"},null,512),[[Xf,t.value]]),se("button",{class:"btn",disabled:Nt(e).busy},at(Nt(e).busy?"Entrando...":"Começar a jogar ▶"),9,_T)],32)),Nt(e).error?(Qe(),tt("p",vT,at(Nt(e).error),1)):fn("",!0),Nt(e).player?(Qe(),tt(Vt,{key:2},[se("button",{class:"btn",onClick:N[3]||(N[3]=ce=>i.value="map")}," Entrar na Sala de Controle ▶ "),se("button",{class:"ghost",onClick:j}," Rever introdução da história ")],64)):fn("",!0)])):i.value==="intro"?(Qe(),tt("section",xT,[se("div",yT,[N[18]||(N[18]=se("span",{class:"intro-pill"}," PRIMEIRO DIA NO TERMINAL ZERO ",-1)),se("button",{class:"intro-skip",onClick:N[4]||(N[4]=ce=>i.value="map")}," Pular introdução [Esc] ")]),se("div",ST,[se("h3",MT,at(r[s.value].title),1),se("div",ET,[se("div",bT,[hn(Rr,{size:155,mood:r[s.value].mood},null,8,["mood"])]),se("div",wT,[s.value===0?(Qe(),tt("div",TT,[...N[19]||(N[19]=[se("small",null,"DEPARTAMENTO DE OPERAÇÕES",-1),se("strong",null,"TERMINAL ZERO",-1),se("small",null,"Sala de Controle & Infraestrutura",-1)])])):s.value===1?(Qe(),tt("div",AT,[...N[20]||(N[20]=[se("div",{class:"art-item"},[se("b",null,"1. Servidor Linux"),nn(" Script de diagnóstico travado sem permissão ")],-1),se("div",{class:"art-item"},[se("b",null,"2. Código no Git"),nn(" Deploy alterou a rota de pagamento ")],-1),se("div",{class:"art-item"},[se("b",null,"3. Banco Docker"),nn(" PostgreSQL parou de responder ")],-1),se("div",{class:"art-item"},[se("b",null,"4. Esteira e Logs"),nn(" Testes falhando e serviço em loop ")],-1)])])):(Qe(),tt("div",RT,[...N[21]||(N[21]=[se("div",{class:"art-step"}," Entender o problema ",-1),se("span",null,"→",-1),se("div",{class:"art-step"}," Ver como funciona ",-1),se("span",null,"→",-1),se("div",{class:"art-step"}," Praticar no terminal ",-1)])]))])])]),se("div",{class:"intro-dlg",onClick:M},[N[22]||(N[22]=se("div",{class:"intro-dlg-name"}," Pip ",-1)),se("div",CT,at(r[s.value].text),1),se("div",PT,[se("span",DT,at(String(s.value+1).padStart(2,"0"))+" / 05 ",1),se("button",{class:"intro-btn",onClick:Jr(M,["stop"])},at(s.value===4?"Começar [E]":"Continuar [E]"),1)])])])):i.value==="map"?(Qe(),tt("section",LT,[hn(Vb,{variant:"control",stations:Nt(e).stations,"next-station-id":((ee=a.value)==null?void 0:ee.id)||"",onSelectStation:L},null,8,["stations","next-station-id"]),se("div",IT,[hn(Rr,{size:120,mood:Nt(e).completedCount===5?"crown":"normal"},null,8,["mood"]),se("div",UT,at(l.value),1)]),se("div",OT,[a.value?(Qe(),tt("button",{key:0,class:"btn",onClick:N[5]||(N[5]=ce=>L(a.value.id))}," Ir para "+at(a.value.station)+" · "+at(a.value.title)+" ▶ ",1)):fn("",!0),se("button",{class:"ghost",onClick:j}," Rever introdução do incidente das 17h59 ")]),N[23]||(N[23]=se("h2",null,"Sala de Controle · Estações (Passo a Passo)",-1)),se("div",NT,[(Qe(!0),tt(Vt,null,To(Nt(e).stations,ce=>{var De,ke,qe,st;return Qe(),tt("button",{key:ce.id,class:mi(["card",{done:ce.completed,next:((De=a.value)==null?void 0:De.id)===ce.id,locked:!ce.completed&&a.value&&a.value.id!==ce.id}]),style:ws({"--c":C[ce.id]}),disabled:!ce.completed&&!!a.value&&a.value.id!==ce.id,onClick:le=>L(ce.id)},[se("span",BT,at(ce.completed?"Operando · "+ce.station:((ke=a.value)==null?void 0:ke.id)===ce.id?"Próxima · "+ce.station:"Aguardando · "+ce.station),1),se("b",null,at(ce.title),1),se("small",null,at(ce.subtitle),1),se("em",null,at(ce.completed?"Concluída (Rever)":((qe=a.value)==null?void 0:qe.id)===ce.id?"Acessar agora ▶":"Conclua a "+((st=a.value)==null?void 0:st.station)+" antes"),1)],14,FT)}),128))]),N[24]||(N[24]=se("h2",null,"Sistemas do Data Center",-1)),se("div",zT,[(Qe(!0),tt(Vt,null,To(Nt(e).stations,ce=>(Qe(),tt("div",{key:ce.id,class:mi(["shelf-item",{got:ce.completed}])},[se("span",null,at(ce.station)+" · "+at(ce.sticker),1),se("small",null," Status: "+at(ce.completed?"Operando":"Em incidente"),1)],2))),128))]),N[25]||(N[25]=se("h2",null,"Plantão de Operações",-1)),Nt(e).operationsUnlocked?(Qe(),tt("div",HT," Plantão liberado! Próxima evolução: chamados com diagnóstico livre e múltiplos caminhos de investigação. ")):(Qe(),tt("p",kT," Destrava quando você restaurar as 5 estações da Sala de Controle. "))])):i.value==="story"&&o.value?(Qe(),tt("section",VT,[se("div",GT,[se("button",{class:"st-back",onClick:N[6]||(N[6]=ce=>i.value="map")},[...N[26]||(N[26]=[se("span",{"aria-hidden":"true"},"←",-1),nn(" Sala de Controle ",-1)])]),se("h2",WT,[se("span",{style:ws({color:C[o.value.id]})},at(o.value.station),5),nn(" · "+at(o.value.title),1)])]),se("div",XT,[se("div",{class:"st-bubble",title:"Clique para mostrar o texto todo",onClick:R},[se("span",qT,at(f.value),1),se("span",$T,[nn(at(v.value),1),x.value?(Qe(),tt("i",jT)):fn("",!0)]),se("span",YT,at(f.value),1)]),se("div",{class:mi(["st-pip",{talk:x.value}])},[hn(Rr,{size:190,mood:P.value},null,8,["mood"])],2),se("aside",KT,[N[28]||(N[28]=Sc('<div class="st-goal-tab"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.5" fill="currentColor"></circle></svg> Objetivo </div>',1)),se("div",JT,[se("p",ZT,at(o.value.completed?"Estação restaurada!":((ie=c.value)==null?void 0:ie.goal)||""),1),se("div",QT,[N[27]||(N[27]=se("span",null,"Progresso",-1)),se("div",eA,[se("i",{style:ws({width:p.value/o.value.totalSteps*100+"%"})},null,4)]),se("b",null,at(p.value)+" / "+at(o.value.totalSteps),1)])])]),se("div",{class:"st-terminal",onClick:y},[se("div",tA,[se("div",nA,[N[29]||(N[29]=se("i",null,null,-1)),N[30]||(N[30]=se("i",null,null,-1)),N[31]||(N[31]=se("i",null,null,-1)),se("span",null,"terminal-zero@"+at(o.value.id)+": ~",1)]),se("div",{ref_key:"termEl",ref:_,class:"st-term"},[Nt(e).terminalLog.length?fn("",!0):(Qe(),tt("p",iA," // "+at(o.value.station)+" · "+at(o.value.title),1)),Nt(e).terminalLog.length?fn("",!0):(Qe(),tt("p",sA," // Digite os comandos aqui no terminal e aperte Enter. ")),(Qe(!0),tt(Vt,null,To(Nt(e).terminalLog,(ce,De)=>(Qe(),tt(Vt,{key:De},[se("div",rA,[N[32]||(N[32]=se("span",{class:"pr"},"operadora@terminal-zero",-1)),N[33]||(N[33]=se("span",{class:"pt"},":~$",-1)),nn(" "+at(ce.command),1)]),(Qe(!0),tt(Vt,null,To(ce.output,(ke,qe)=>(Qe(),tt("div",{key:qe,class:"st-out"},at(ke),1))),128))],64))),128))],512),o.value.completed?fn("",!0):(Qe(),tt("form",{key:0,id:"st-form",class:"st-prompt",onSubmit:Jr(X,["prevent"])},[N[34]||(N[34]=se("label",{for:"st-input",class:"st-ps1"},"operadora@terminal-zero:~$",-1)),yf(se("input",{id:"st-input",ref_key:"inputEl",ref:h,"onUpdate:modelValue":N[7]||(N[7]=ce=>u.value=ce),class:"st-input",type:"text",autocomplete:"off",autocapitalize:"off",spellcheck:"false",disabled:Nt(e).busy,"aria-label":"Digite o comando"},null,8,oA),[[Xf,u.value]])],32))])]),o.value.completed?(Qe(),tt("div",uA,[se("b",null,"Resumo DevOps ("+at(o.value.sticker)+"):",1),se("p",null,at(o.value.concept),1),se("button",{class:"st-run",onClick:N[8]||(N[8]=ce=>i.value="map")},[...N[38]||(N[38]=[nn(" Voltar à Sala de Controle ",-1),se("span",{"aria-hidden":"true"},"▶",-1)])])])):(Qe(),tt("div",aA,[se("div",lA,[N[35]||(N[35]=se("span",{class:"st-hint-ic","aria-hidden":"true"},"💡",-1)),N[36]||(N[36]=se("span",null,"Clique para preencher:",-1)),se("button",{type:"button",class:"st-chip",onClick:m},at(($=c.value)==null?void 0:$.command),1)]),se("button",{class:"st-run",type:"submit",form:"st-form",disabled:Nt(e).busy||!u.value.trim()},[...N[37]||(N[37]=[nn(" Executar ",-1),se("span",{"aria-hidden":"true"},"▶",-1)])],8,cA)]))])])):fn("",!0)])],64)}}});I_(fA).use(N_()).mount("#app");
