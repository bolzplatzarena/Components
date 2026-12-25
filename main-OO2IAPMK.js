var Vm=Object.defineProperty;var j_=Object.defineProperties;var B_=Object.getOwnPropertyDescriptors;var Ki=Object.getOwnPropertySymbols;var Hm=Object.prototype.hasOwnProperty;var $m=Object.prototype.propertyIsEnumerable;var Bm=(e,t,n)=>t in e?Vm(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var R$1=(e,t)=>{for(var n in t||={})Hm.call(t,n)&&Bm(e,n,t[n]);if(Ki)for(var n of Ki(t))$m.call(t,n)&&Bm(e,n,t[n]);return e};var se$3=(e,t)=>j_(e,B_(t));var ZO=e=>typeof e==`symbol`?e:e+``;var V_=(e,t)=>{var n={};for(var r in e)Hm.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&Ki)for(var r of Ki(e))t.indexOf(r)<0&&$m.call(e,r)&&(n[r]=e[r]);return n};var KO=(e,t)=>{for(var n in t)Vm(e,n,{get:t[n],enumerable:!0})};var _r=(e,t,n)=>new Promise((r,o)=>{var i=c=>{try{s(n.next(c))}catch(l){o(l)}},a=c=>{try{s(n.throw(c))}catch(l){o(l)}},s=c=>c.done?r(c.value):Promise.resolve(c.value).then(i,a);s((n=n.apply(e,t)).next())});function A$2(e){return typeof e==`function`}function Qi(e){return e&&A$2(e.schedule)}function Yc(e){return e[e.length-1]}function Xi(e){return A$2(Yc(e))?e.pop():void 0}function gt$3(e){return Qi(Yc(e))?e.pop():void 0}function Um(e,t){return typeof Yc(e)==`number`?e.pop():t}function Wm(e,t,n,r){function o(i){return i instanceof n?i:new n(function(a){a(i)})}return new(n||(n=Promise))(function(i,a){function s(u){try{l(r.next(u))}catch(d){a(d)}}function c(u){try{l(r.throw(u))}catch(d){a(d)}}function l(u){u.done?i(u.value):o(u.value).then(s,c)}l((r=r.apply(e,t||[])).next())})}function zm(e){var t=typeof Symbol==`function`&&Symbol.iterator,n=t&&e[t],r=0;if(n)return n.call(e);if(e&&typeof e.length==`number`)return{next:function(){return e&&r>=e.length&&(e=void 0),{value:e&&e[r++],done:!e}}};throw new TypeError(t?`Object is not iterable.`:`Symbol.iterator is not defined.`)}function Mn$1(e){return this instanceof Mn$1?(this.v=e,this):new Mn$1(e)}function Gm(e,t,n){if(!Symbol.asyncIterator)throw new TypeError(`Symbol.asyncIterator is not defined.`);var r=n.apply(e,t||[]),o,i=[];return o=Object.create((typeof AsyncIterator==`function`?AsyncIterator:Object).prototype),s(`next`),s(`throw`),s(`return`,a),o[Symbol.asyncIterator]=function(){return this},o;function a(f){return function(h){return Promise.resolve(h).then(f,d)}}function s(f,h){r[f]&&(o[f]=function(g){return new Promise(function(v,y){i.push([f,g,v,y])>1||c(f,g)})},h&&(o[f]=h(o[f])))}function c(f,h){try{l(r[f](h))}catch(g){m(i[0][3],g)}}function l(f){f.value instanceof Mn$1?Promise.resolve(f.value.v).then(u,d):m(i[0][2],f)}function u(f){c(`next`,f)}function d(f){c(`throw`,f)}function m(f,h){f(h),i.shift(),i.length&&c(i[0][0],i[0][1])}}function qm(e){if(!Symbol.asyncIterator)throw new TypeError(`Symbol.asyncIterator is not defined.`);var t=e[Symbol.asyncIterator],n;return t?t.call(e):(e=typeof zm==`function`?zm(e):e[Symbol.iterator](),n={},r(`next`),r(`throw`),r(`return`),n[Symbol.asyncIterator]=function(){return this},n);function r(i){n[i]=e[i]&&function(a){return new Promise(function(s,c){a=e[i](a),o(s,c,a.done,a.value)})}}function o(i,a,s,c){Promise.resolve(c).then(function(l){i({value:l,done:s})},a)}}var Ji=(e=>e&&typeof e.length==`number`&&typeof e!=`function`);function ea$1(e){return A$2(e?.then)}function Ir(e){let n=e(r=>{Error.call(r),r.stack=(/* @__PURE__ */ new Error()).stack});return n.prototype=Object.create(Error.prototype),n.prototype.constructor=n,n}var ta$1=Ir(e=>function(n){e(this),this.message=n?`${n.length} errors occurred during unsubscription:
${n.map((r,o)=>`${o+1}) ${r.toString()}`).join(`
  `)}`:``,this.name=`UnsubscriptionError`,this.errors=n});function An$1(e,t){if(e){let n=e.indexOf(t);0<=n&&e.splice(n,1)}}var te=class e{constructor(t){this.initialTeardown=t,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let t;if(!this.closed){this.closed=!0;let{_parentage:n}=this;if(n)if(this._parentage=null,Array.isArray(n))for(let i of n)i.remove(this);else n.remove(this);let{initialTeardown:r}=this;if(A$2(r))try{r()}catch(i){t=i instanceof ta$1?i.errors:[i]}let{_finalizers:o}=this;if(o){this._finalizers=null;for(let i of o)try{Ym(i)}catch(a){t=t??[],a instanceof ta$1?t=[...t,...a.errors]:t.push(a)}}if(t)throw new ta$1(t)}}add(t){var n;if(t&&t!==this)if(this.closed)Ym(t);else{if(t instanceof e){if(t.closed||t._hasParent(this))return;t._addParent(this)}(this._finalizers=(n=this._finalizers)!==null&&n!==void 0?n:[]).push(t)}}_hasParent(t){let{_parentage:n}=this;return n===t||Array.isArray(n)&&n.includes(t)}_addParent(t){let{_parentage:n}=this;this._parentage=Array.isArray(n)?(n.push(t),n):n?[n,t]:t}_removeParent(t){let{_parentage:n}=this;n===t?this._parentage=null:Array.isArray(n)&&An$1(n,t)}remove(t){let{_finalizers:n}=this;n&&An$1(n,t),t instanceof e&&t._removeParent(this)}};te.EMPTY=(()=>{let e=new te;return e.closed=!0,e})();var Zc=te.EMPTY;function na(e){return e instanceof te||e&&`closed`in e&&A$2(e.remove)&&A$2(e.add)&&A$2(e.unsubscribe)}function Ym(e){A$2(e)?e():e.unsubscribe()}var et$1={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var wr={setTimeout(e,t,...n){let{delegate:r}=wr;return r?.setTimeout?r.setTimeout(e,t,...n):setTimeout(e,t,...n)},clearTimeout(e){let{delegate:t}=wr;return(t?.clearTimeout||clearTimeout)(e)},delegate:void 0};function ra$1(e){wr.setTimeout(()=>{let{onUnhandledError:t}=et$1;if(t)t(e);else throw e})}function kn$1(){}var Zm=Kc(`C`,void 0,void 0);function Km(e){return Kc(`E`,void 0,e)}function Qm(e){return Kc(`N`,e,void 0)}function Kc(e,t,n){return{kind:e,value:t,error:n}}var On=null;function Sr(e){if(et$1.useDeprecatedSynchronousErrorHandling){let t=!On;if(t&&(On={errorThrown:!1,error:null}),e(),t){let{errorThrown:n,error:r}=On;if(On=null,n)throw r}}else e()}function Xm(e){et$1.useDeprecatedSynchronousErrorHandling&&On&&(On.errorThrown=!0,On.error=e)}var Rn$1=class extends te{constructor(t){super(),this.isStopped=!1,t?(this.destination=t,na(t)&&t.add(this)):this.destination=U_}static create(t,n,r){return new tt$1(t,n,r)}next(t){this.isStopped?Xc(Qm(t),this):this._next(t)}error(t){this.isStopped?Xc(Km(t),this):(this.isStopped=!0,this._error(t))}complete(){this.isStopped?Xc(Zm,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(t){this.destination.next(t)}_error(t){try{this.destination.error(t)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}};var H_=Function.prototype.bind;function Qc(e,t){return H_.call(e,t)}var Jc=class{constructor(t){this.partialObserver=t}next(t){let{partialObserver:n}=this;if(n.next)try{n.next(t)}catch(r){oa$1(r)}}error(t){let{partialObserver:n}=this;if(n.error)try{n.error(t)}catch(r){oa$1(r)}else oa$1(t)}complete(){let{partialObserver:t}=this;if(t.complete)try{t.complete()}catch(n){oa$1(n)}}};var tt$1=class extends Rn$1{constructor(t,n,r){super();let o;if(A$2(t)||!t)o={next:t??void 0,error:n??void 0,complete:r??void 0};else{let i;this&&et$1.useDeprecatedNextContext?(i=Object.create(t),i.unsubscribe=()=>this.unsubscribe(),o={next:t.next&&Qc(t.next,i),error:t.error&&Qc(t.error,i),complete:t.complete&&Qc(t.complete,i)}):o=t}this.destination=new Jc(o)}};function oa$1(e){et$1.useDeprecatedSynchronousErrorHandling?Xm(e):ra$1(e)}function $_(e){throw e}function Xc(e,t){let{onStoppedNotification:n}=et$1;n&&wr.setTimeout(()=>n(e,t))}var U_={closed:!0,next:kn$1,error:$_,complete:kn$1};var Cr=typeof Symbol==`function`&&Symbol.observable||`@@observable`;function Be$1(e){return e}function Jm(e){return e.length===0?Be$1:e.length===1?e[0]:function(n){return e.reduce((r,o)=>o(r),n)}}var k$2=class e{constructor(t){t&&(this._subscribe=t)}lift(t){let n=new e;return n.source=this,n.operator=t,n}subscribe(t,n,r){let o=W_(t)?t:new tt$1(t,n,r);return Sr(()=>{let{operator:i,source:a}=this;o.add(i?i.call(o,a):a?this._subscribe(o):this._trySubscribe(o))}),o}_trySubscribe(t){try{return this._subscribe(t)}catch(n){t.error(n)}}forEach(t,n){return n=ep(n),new n((r,o)=>{let i=new tt$1({next:a=>{try{t(a)}catch(s){o(s),i.unsubscribe()}},error:o,complete:r});this.subscribe(i)})}_subscribe(t){var n;return(n=this.source)===null||n===void 0?void 0:n.subscribe(t)}[Cr](){return this}pipe(...t){return Jm(t)(this)}toPromise(t){return t=ep(t),new t((n,r)=>{let o;this.subscribe(i=>o=i,i=>r(i),()=>n(o))})}};k$2.create=e=>new k$2(e);function ep(e){var t;return(t=e??et$1.Promise)!==null&&t!==void 0?t:Promise}function z_(e){return e&&A$2(e.next)&&A$2(e.error)&&A$2(e.complete)}function W_(e){return e&&e instanceof Rn$1||z_(e)&&na(e)}function ia$1(e){return A$2(e[Cr])}function aa$1(e){return Symbol.asyncIterator&&A$2(e?.[Symbol.asyncIterator])}function sa$1(e){return/* @__PURE__ */ new TypeError(`You provided ${e!==null&&typeof e==`object`?`an invalid object`:`'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function G_(){return typeof Symbol!=`function`||!Symbol.iterator?`@@iterator`:Symbol.iterator}var ca$1=G_();function la$1(e){return A$2(e?.[ca$1])}function ua$1(e){return Gm(this,arguments,function*(){let n=e.getReader();try{for(;;){let{value:r,done:o}=yield Mn$1(n.read());if(o)return yield Mn$1(void 0);yield yield Mn$1(r)}}finally{n.releaseLock()}})}function da$1(e){return A$2(e?.getReader)}function $$2(e){if(e instanceof k$2)return e;if(e!=null){if(ia$1(e))return q_(e);if(Ji(e))return Y_(e);if(ea$1(e))return Z_(e);if(aa$1(e))return tp(e);if(la$1(e))return K_(e);if(da$1(e))return Q_(e)}throw sa$1(e)}function q_(e){return new k$2(t=>{let n=e[Cr]();if(A$2(n.subscribe))return n.subscribe(t);throw new TypeError(`Provided object does not correctly implement Symbol.observable`)})}function Y_(e){return new k$2(t=>{for(let n=0;n<e.length&&!t.closed;n++)t.next(e[n]);t.complete()})}function Z_(e){return new k$2(t=>{e.then(n=>{t.closed||(t.next(n),t.complete())},n=>t.error(n)).then(null,ra$1)})}function K_(e){return new k$2(t=>{for(let n of e)if(t.next(n),t.closed)return;t.complete()})}function tp(e){return new k$2(t=>{X_(e,t).catch(n=>t.error(n))})}function Q_(e){return tp(ua$1(e))}function X_(e,t){var n,r,o,i;return Wm(this,void 0,void 0,function*(){try{for(n=qm(e);r=yield n.next(),!r.done;){let a=r.value;if(t.next(a),t.closed)return}}catch(a){o={error:a}}finally{try{r&&!r.done&&(i=n.return)&&(yield i.call(n))}finally{if(o)throw o.error}}t.complete()})}function ke$1(e,t,n,r=0,o=!1){let i=t.schedule(function(){n(),o?e.add(this.schedule(null,r)):this.unsubscribe()},r);if(e.add(i),!o)return i}function el(e){return A$2(e?.lift)}function M$1(e){return t=>{if(el(t))return t.lift(function(n){try{return e(n,this)}catch(r){this.error(r)}});throw new TypeError(`Unable to lift unknown Observable type`)}}function T(e,t,n,r,o){return new tl(e,t,n,r,o)}var tl=class extends Rn$1{constructor(t,n,r,o,i,a){super(t),this.onFinalize=i,this.shouldUnsubscribe=a,this._next=n?function(s){try{n(s)}catch(c){t.error(c)}}:super._next,this._error=o?function(s){try{o(s)}catch(c){t.error(c)}finally{this.unsubscribe()}}:super._error,this._complete=r?function(){try{r()}catch(s){t.error(s)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var t;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:n}=this;super.unsubscribe(),!n&&((t=this.onFinalize)===null||t===void 0||t.call(this))}}};function fa$1(e,t=0){return M$1((n,r)=>{n.subscribe(T(r,o=>ke$1(r,e,()=>r.next(o),t),()=>ke$1(r,e,()=>r.complete(),t),o=>ke$1(r,e,()=>r.error(o),t)))})}function ma$1(e,t=0){return M$1((n,r)=>{r.add(e.schedule(()=>n.subscribe(r),t))})}function np(e,t){return $$2(e).pipe(ma$1(t),fa$1(t))}function rp(e,t){return $$2(e).pipe(ma$1(t),fa$1(t))}function op(e,t){return new k$2(n=>{let r=0;return t.schedule(function(){r===e.length?n.complete():(n.next(e[r++]),n.closed||this.schedule())})})}function ip(e,t){return new k$2(n=>{let r;return ke$1(n,t,()=>{r=e[ca$1](),ke$1(n,t,()=>{let o,i;try{({value:o,done:i}=r.next())}catch(a){n.error(a);return}i?n.complete():n.next(o)},0,!0)}),()=>A$2(r?.return)&&r.return()})}function pa$1(e,t){if(!e)throw new Error(`Iterable cannot be null`);return new k$2(n=>{ke$1(n,t,()=>{let r=e[Symbol.asyncIterator]();ke$1(n,t,()=>{r.next().then(o=>{o.done?n.complete():n.next(o.value)})},0,!0)})})}function ap(e,t){return pa$1(ua$1(e),t)}function sp(e,t){if(e!=null){if(ia$1(e))return np(e,t);if(Ji(e))return op(e,t);if(ea$1(e))return rp(e,t);if(aa$1(e))return pa$1(e,t);if(la$1(e))return ip(e,t);if(da$1(e))return ap(e,t)}throw sa$1(e)}function bt$4(e,t){return t?sp(e,t):$$2(e)}function nl(...e){return bt$4(e,gt$3(e))}function ge$2(e,t){return M$1((n,r)=>{let o=0;n.subscribe(T(r,i=>{r.next(e.call(t,i,o++))}))})}function cp(e,t,n,r,o,i,a,s){let c=[],l=0,u=0,d=!1,m=()=>{d&&!c.length&&!l&&t.complete()},f=g=>l<r?h(g):c.push(g),h=g=>{i&&t.next(g),l++;let v=!1;$$2(n(g,u++)).subscribe(T(t,y=>{o?.(y),i?f(y):t.next(y)},()=>{v=!0},void 0,()=>{if(v)try{for(l--;c.length&&l<r;){let y=c.shift();a?ke$1(t,a,()=>h(y)):h(y)}m()}catch(y){t.error(y)}}))};return e.subscribe(T(t,f,()=>{d=!0,m()})),()=>{s?.()}}function Tt$1(e,t,n=1/0){return A$2(t)?Tt$1((r,o)=>ge$2((i,a)=>t(r,i,o,a))($$2(e(r,o))),n):(typeof t==`number`&&(n=t),M$1((r,o)=>cp(r,o,e,n)))}var ha$1=class extends te{constructor(t,n){super()}schedule(t,n=0){return this}};var So={setInterval(e,t,...n){let{delegate:r}=So;return r?.setInterval?r.setInterval(e,t,...n):setInterval(e,t,...n)},clearInterval(e){let{delegate:t}=So;return(t?.clearInterval||clearInterval)(e)},delegate:void 0};var Xt$1=class extends ha$1{constructor(t,n){super(t,n),this.scheduler=t,this.work=n,this.pending=!1}schedule(t,n=0){var r;if(this.closed)return this;this.state=t;let o=this.id,i=this.scheduler;return o!=null&&(this.id=this.recycleAsyncId(i,o,n)),this.pending=!0,this.delay=n,this.id=(r=this.id)!==null&&r!==void 0?r:this.requestAsyncId(i,this.id,n),this}requestAsyncId(t,n,r=0){return So.setInterval(t.flush.bind(t,this),r)}recycleAsyncId(t,n,r=0){if(r!=null&&this.delay===r&&this.pending===!1)return n;n!=null&&So.clearInterval(n)}execute(t,n){if(this.closed)return/* @__PURE__ */ new Error(`executing a cancelled action`);this.pending=!1;let r=this._execute(t,n);if(r)return r;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(t,n){let r=!1,o;try{this.work(t)}catch(i){r=!0,o=i||/* @__PURE__ */ new Error(`Scheduled action threw falsy error`)}if(r)return this.unsubscribe(),o}unsubscribe(){if(!this.closed){let{id:t,scheduler:n}=this,{actions:r}=n;this.work=this.state=this.scheduler=null,this.pending=!1,An$1(r,this),t!=null&&(this.id=this.recycleAsyncId(n,t,null)),this.delay=null,super.unsubscribe()}}};var Co={now(){return(Co.delegate||Date).now()},delegate:void 0};var xr=class e{constructor(t,n=e.now){this.schedulerActionCtor=t,this.now=n}schedule(t,n=0,r){return new this.schedulerActionCtor(this,t).schedule(r,n)}};xr.now=Co.now;var Jt=class extends xr{constructor(t,n=xr.now){super(t,n),this.actions=[],this._active=!1}flush(t){let{actions:n}=this;if(this._active){n.push(t);return}let r;this._active=!0;do if(r=t.execute(t.state,t.delay))break;while(t=n.shift());if(this._active=!1,r){for(;t=n.shift();)t.unsubscribe();throw r}}};var Mt$1=new Jt(Xt$1);var lp=Mt$1;function up(e){return e instanceof Date&&!isNaN(e)}function At$2(e=0,t,n=lp){let r=-1;return t!=null&&(Qi(t)?n=t:r=t),new k$2(o=>{let i=up(e)?+e-n.now():e;i<0&&(i=0);let a=0;return n.schedule(function(){o.closed||(o.next(a++),0<=r?this.schedule(void 0,r):o.complete())},i)})}function J_(e=0,t=Mt$1){return e<0&&(e=0),At$2(e,e,t)}function ga$1(e=1/0){return Tt$1(Be$1,e)}function dp(){return ga$1(1)}function en(...e){return dp()(bt$4(e,gt$3(e)))}var xo=new k$2(e=>e.complete());function Nr(e){return e<=0?()=>xo:M$1((t,n)=>{let r=0;t.subscribe(T(n,o=>{++r<=e&&(n.next(o),e<=r&&n.complete())}))})}function fp(){return M$1((e,t)=>{e.subscribe(T(t,kn$1))})}function mp(e){return ge$2(()=>e)}function rl(e,t){return t?n=>en(t.pipe(Nr(1),fp()),n.pipe(rl(e))):Tt$1((n,r)=>$$2(e(n,r)).pipe(Nr(1),mp(n)))}function eI(e,t=Mt$1){let n=At$2(e,t);return rl(()=>n)}function ba$2(...e){let t=gt$3(e);return M$1((n,r)=>{(t?en(e,n,t):en(e,n)).subscribe(r)})}function pp(){return M$1((e,t)=>{let n=null;e._refCount++;let r=T(t,void 0,void 0,void 0,()=>{if(!e||e._refCount<=0||0<--e._refCount){n=null;return}let o=e._connection,i=n;n=null,o&&(!i||o===i)&&o.unsubscribe(),t.unsubscribe()});e.subscribe(r),r.closed||(n=e.connect())})}var No=class extends k$2{constructor(t,n){super(),this.source=t,this.subjectFactory=n,this._subject=null,this._refCount=0,this._connection=null,el(t)&&(this.lift=t.lift)}_subscribe(t){return this.getSubject().subscribe(t)}getSubject(){let t=this._subject;return(!t||t.isStopped)&&(this._subject=this.subjectFactory()),this._subject}_teardown(){this._refCount=0;let{_connection:t}=this;this._subject=this._connection=null,t?.unsubscribe()}connect(){let t=this._connection;if(!t){t=this._connection=new te;let n=this.getSubject();t.add(this.source.subscribe(T(n,void 0,()=>{this._teardown(),n.complete()},r=>{this._teardown(),n.error(r)},()=>this._teardown()))),t.closed&&(this._connection=null,t=te.EMPTY)}return t}refCount(){return pp()(this)}};var Tr={schedule(e){let t=requestAnimationFrame,n=cancelAnimationFrame,{delegate:r}=Tr;r&&(t=r.requestAnimationFrame,n=r.cancelAnimationFrame);let o=t(i=>{n=void 0,e(i)});return new te(()=>n?.(o))},requestAnimationFrame(...e){let{delegate:t}=Tr;return(t?.requestAnimationFrame||requestAnimationFrame)(...e)},cancelAnimationFrame(...e){let{delegate:t}=Tr;return(t?.cancelAnimationFrame||cancelAnimationFrame)(...e)},delegate:void 0};var hp=Ir(e=>function(){e(this),this.name=`ObjectUnsubscribedError`,this.message=`object unsubscribed`});var U$1=class extends k$2{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let n=new va$2(this,this);return n.operator=t,n}_throwIfClosed(){if(this.closed)throw new hp}next(t){Sr(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let n of this.currentObservers)n.next(t)}})}error(t){Sr(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:n}=this;for(;n.length;)n.shift().error(t)}})}complete(){Sr(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:n,isStopped:r,observers:o}=this;return n||r?Zc:(this.currentObservers=null,o.push(t),new te(()=>{this.currentObservers=null,An$1(o,t)}))}_checkFinalizedStatuses(t){let{hasError:n,thrownError:r,isStopped:o}=this;n?t.error(r):o&&t.complete()}asObservable(){let t=new k$2;return t.source=this,t}};U$1.create=(e,t)=>new va$2(e,t);var va$2=class extends U$1{constructor(t,n){super(),this.destination=t,this.source=n}next(t){var n,r;(r=(n=this.destination)===null||n===void 0?void 0:n.next)===null||r===void 0||r.call(n,t)}error(t){var n,r;(r=(n=this.destination)===null||n===void 0?void 0:n.error)===null||r===void 0||r.call(n,t)}complete(){var t,n;(n=(t=this.destination)===null||t===void 0?void 0:t.complete)===null||n===void 0||n.call(t)}_subscribe(t){var n,r;return(r=(n=this.source)===null||n===void 0?void 0:n.subscribe(t))!==null&&r!==void 0?r:Zc}};var Fn=class extends U$1{constructor(t){super(),this._value=t}get value(){return this.getValue()}_subscribe(t){let n=super._subscribe(t);return!n.closed&&t.next(this._value),n}getValue(){let{hasError:t,thrownError:n,_value:r}=this;if(t)throw n;return this._throwIfClosed(),r}next(t){super.next(this._value=t)}};var To=class extends U$1{constructor(t=1/0,n=1/0,r=Co){super(),this._bufferSize=t,this._windowTime=n,this._timestampProvider=r,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=n===1/0,this._bufferSize=Math.max(1,t),this._windowTime=Math.max(1,n)}next(t){let{isStopped:n,_buffer:r,_infiniteTimeWindow:o,_timestampProvider:i,_windowTime:a}=this;n||(r.push(t),!o&&r.push(i.now()+a)),this._trimBuffer(),super.next(t)}_subscribe(t){this._throwIfClosed(),this._trimBuffer();let n=this._innerSubscribe(t),{_infiniteTimeWindow:r,_buffer:o}=this,i=o.slice();for(let a=0;a<i.length&&!t.closed;a+=r?1:2)t.next(i[a]);return this._checkFinalizedStatuses(t),n}_trimBuffer(){let{_bufferSize:t,_timestampProvider:n,_buffer:r,_infiniteTimeWindow:o}=this,i=(o?1:2)*t;if(t<1/0&&i<r.length&&r.splice(0,r.length-i),!o){let a=n.now(),s=0;for(let c=1;c<r.length&&r[c]<=a;c+=2)s=c;s&&r.splice(0,s+1)}}};var tI=1;var ol;var il={};function gp(e){return e in il?(delete il[e],!0):!1}var{setImmediate:nI,clearImmediate:rI}={setImmediate(e){let t=tI++;return il[t]=!0,ol||(ol=Promise.resolve()),ol.then(()=>gp(t)&&e()),t},clearImmediate(e){gp(e)}},Mo={setImmediate(...e){let{delegate:t}=Mo;return(t?.setImmediate||nI)(...e)},clearImmediate(e){let{delegate:t}=Mo;return(t?.clearImmediate||rI)(e)},delegate:void 0};var ya$2=class extends Xt$1{constructor(t,n){super(t,n),this.scheduler=t,this.work=n}requestAsyncId(t,n,r=0){return r!==null&&r>0?super.requestAsyncId(t,n,r):(t.actions.push(this),t._scheduled||(t._scheduled=Mo.setImmediate(t.flush.bind(t,void 0))))}recycleAsyncId(t,n,r=0){var o;if(r!=null?r>0:this.delay>0)return super.recycleAsyncId(t,n,r);let{actions:i}=t;n!=null&&((o=i[i.length-1])===null||o===void 0?void 0:o.id)!==n&&(Mo.clearImmediate(n),t._scheduled===n&&(t._scheduled=void 0))}};var Da$2=class extends Jt{flush(t){this._active=!0;let n=this._scheduled;this._scheduled=void 0;let{actions:r}=this,o;t=t||r.shift();do if(o=t.execute(t.state,t.delay))break;while((t=r[0])&&t.id===n&&r.shift());if(this._active=!1,o){for(;(t=r[0])&&t.id===n&&r.shift();)t.unsubscribe();throw o}}};var oI=new Da$2(ya$2);var Ea$2=class extends Xt$1{constructor(t,n){super(t,n),this.scheduler=t,this.work=n}requestAsyncId(t,n,r=0){return r!==null&&r>0?super.requestAsyncId(t,n,r):(t.actions.push(this),t._scheduled||(t._scheduled=Tr.requestAnimationFrame(()=>t.flush(void 0))))}recycleAsyncId(t,n,r=0){var o;if(r!=null?r>0:this.delay>0)return super.recycleAsyncId(t,n,r);let{actions:i}=t;n!=null&&n===t._scheduled&&((o=i[i.length-1])===null||o===void 0?void 0:o.id)!==n&&(Tr.cancelAnimationFrame(n),t._scheduled=void 0)}};var _a$2=class extends Jt{flush(t){this._active=!0;let n;t?n=t.id:(n=this._scheduled,this._scheduled=void 0);let{actions:r}=this,o;t=t||r.shift();do if(o=t.execute(t.state,t.delay))break;while((t=r[0])&&t.id===n&&r.shift());if(this._active=!1,o){for(;(t=r[0])&&t.id===n&&r.shift();)t.unsubscribe();throw o}}};var iI=new _a$2(Ea$2);function aI(e,t){let n=A$2(e)?e:()=>e,r=o=>o.error(n());return new k$2(t?o=>t.schedule(r,0,o):r)}function sI(e){return!!e&&(e instanceof k$2||A$2(e.lift)&&A$2(e.subscribe))}var vp=Ir(e=>function(){e(this),this.name=`EmptyError`,this.message=`no elements in sequence`});function cI(e,t){let n=typeof t==`object`;return new Promise((r,o)=>{let i=new tt$1({next:a=>{r(a),i.unsubscribe()},error:o,complete:()=>{n?r(t.defaultValue):o(new vp)}});e.subscribe(i)})}var{isArray:lI}=Array;function uI(e,t){return lI(t)?e(...t):e(t)}function Ia$2(e){return ge$2(t=>uI(e,t))}var{isArray:dI}=Array,{getPrototypeOf:fI,prototype:mI,keys:pI}=Object;function wa$2(e){if(e.length===1){let t=e[0];if(dI(t))return{args:t,keys:null};if(hI(t)){let n=pI(t);return{args:n.map(r=>t[r]),keys:n}}}return{args:e,keys:null}}function hI(e){return e&&typeof e==`object`&&fI(e)===mI}function Sa$2(e,t){return e.reduce((n,r,o)=>(n[r]=t[o],n),{})}function al(...e){let t=gt$3(e),n=Xi(e),{args:r,keys:o}=wa$2(e);if(r.length===0)return bt$4([],t);let i=new k$2(gI(r,t,o?a=>Sa$2(o,a):Be$1));return n?i.pipe(Ia$2(n)):i}function gI(e,t,n=Be$1){return r=>{yp(t,()=>{let{length:o}=e,i=new Array(o),a=o,s=o;for(let c=0;c<o;c++)yp(t,()=>{let l=bt$4(e[c],t),u=!1;l.subscribe(T(r,d=>{i[c]=d,u||(u=!0,s--),s||r.next(n(i.slice()))},()=>{--a||r.complete()}))},r)},r)}}function yp(e,t,n){e?ke$1(n,e,t):t()}function bI(e){return new k$2(t=>{$$2(e()).subscribe(t)})}function vI(...e){let t=Xi(e),{args:n,keys:r}=wa$2(e),o=new k$2(i=>{let{length:a}=n;if(!a){i.complete();return}let s=new Array(a),c=a,l=a;for(let u=0;u<a;u++){let d=!1;$$2(n[u]).subscribe(T(i,m=>{d||(d=!0,l--),s[u]=m},()=>c--,void 0,()=>{(!c||!d)&&(l||i.next(r?Sa$2(r,s):s),i.complete())}))}});return t?o.pipe(Ia$2(t)):o}function yI(...e){let t=gt$3(e),n=Um(e,1/0),r=e;return r.length?r.length===1?$$2(r[0]):ga$1(n)(bt$4(r,t)):xo}function Ln$1(e,t){return M$1((n,r)=>{let o=0;n.subscribe(T(r,i=>e.call(t,i,o++)&&r.next(i)))})}function Dp(e){return M$1((t,n)=>{let r=!1,o=null,i=null,a=!1,s=()=>{if(i?.unsubscribe(),i=null,r){r=!1;let l=o;o=null,n.next(l)}a&&n.complete()},c=()=>{i=null,a&&n.complete()};t.subscribe(T(n,l=>{r=!0,o=l,i||$$2(e(l)).subscribe(i=T(n,s,c))},()=>{a=!0,(!r||!i||i.closed)&&n.complete()}))})}function DI(e,t=Mt$1){return Dp(()=>At$2(e,t))}function Ep(e){return M$1((t,n)=>{let r=null,o=!1,i;r=t.subscribe(T(n,void 0,void 0,a=>{i=$$2(e(a,Ep(e)(t))),r?(r.unsubscribe(),r=null,i.subscribe(n)):o=!0})),o&&(r.unsubscribe(),r=null,i.subscribe(n))})}function EI(e,t){return A$2(t)?Tt$1(e,t,1):Tt$1(e,1)}function Pn$1(e,t=Mt$1){return M$1((n,r)=>{let o=null,i=null,a=null,s=()=>{if(o){o.unsubscribe(),o=null;let l=i;i=null,r.next(l)}};function c(){let l=a+e,u=t.now();if(u<l){o=this.schedule(void 0,l-u),r.add(o);return}s()}n.subscribe(T(r,l=>{i=l,a=t.now(),o||(o=t.schedule(c,e),r.add(o))},()=>{s(),r.complete()},void 0,()=>{i=o=null}))})}function _I(e){return M$1((t,n)=>{let r=!1;t.subscribe(T(n,o=>{r=!0,n.next(o)},()=>{r||n.next(e),n.complete()}))})}function sl(e,t=Be$1){return e=e??II,M$1((n,r)=>{let o,i=!0;n.subscribe(T(r,a=>{let s=t(a);(i||!e(o,s))&&(i=!1,o=s,r.next(a))}))})}function II(e,t){return e===t}function wI(e){return M$1((t,n)=>{try{t.subscribe(n)}finally{n.add(e)}})}function SI(){return M$1((e,t)=>{let n,r=!1;e.subscribe(T(t,o=>{let i=n;n=o,r&&t.next([i,o]),r=!0}))})}function CI(e=1/0){let t;e&&typeof e==`object`?t=e:t={count:e};let{count:n=1/0,delay:r,resetOnSuccess:o=!1}=t;return n<=0?Be$1:M$1((i,a)=>{let s=0,c,l=()=>{let u=!1;c=i.subscribe(T(a,d=>{o&&(s=0),a.next(d)},void 0,d=>{if(s++<n){let m=()=>{c?(c.unsubscribe(),c=null,l()):u=!0};if(r!=null){let f=typeof r==`number`?At$2(r):$$2(r(d,s)),h=T(a,()=>{h.unsubscribe(),m()},()=>{a.complete()});f.subscribe(h)}else m()}else a.error(d)})),u&&(c.unsubscribe(),c=null,l())};l()})}function ll(e={}){let{connector:t=()=>new U$1,resetOnError:n=!0,resetOnComplete:r=!0,resetOnRefCountZero:o=!0}=e;return i=>{let a,s,c,l=0,u=!1,d=!1,m=()=>{s?.unsubscribe(),s=void 0},f=()=>{m(),a=c=void 0,u=d=!1},h=()=>{let g=a;f(),g?.unsubscribe()};return M$1((g,v)=>{l++,!d&&!u&&m();let y=c=c??t();v.add(()=>{l--,l===0&&!d&&!u&&(s=cl(h,o))}),y.subscribe(v),!a&&l>0&&(a=new tt$1({next:S=>y.next(S),error:S=>{d=!0,m(),s=cl(f,n,S),y.error(S)},complete:()=>{u=!0,m(),s=cl(f,r),y.complete()}}),$$2(g).subscribe(a))})(i)}}function cl(e,t,...n){if(t===!0){e();return}if(t===!1)return;let r=new tt$1({next:()=>{r.unsubscribe(),e()}});return $$2(t(...n)).subscribe(r)}function xI(e,t,n){let r,o=!1;return e&&typeof e==`object`?{bufferSize:r=1/0,windowTime:t=1/0,refCount:o=!1,scheduler:n}=e:r=e??1/0,ll({connector:()=>new To(r,t,n),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:o})}function Ao(e){return Ln$1((t,n)=>e<=n)}function _p(e,t){return M$1((n,r)=>{let o=null,i=0,a=!1,s=()=>a&&!o&&r.complete();n.subscribe(T(r,c=>{o?.unsubscribe();let l=0,u=i++;$$2(e(c,u)).subscribe(o=T(r,d=>r.next(t?t(c,d,u,l++):d),()=>{o=null,s()}))},()=>{a=!0,s()}))})}function ko(e){return M$1((t,n)=>{$$2(e).subscribe(T(n,()=>n.complete(),kn$1)),!n.closed&&t.subscribe(n)})}function NI(e,t=!1){return M$1((n,r)=>{let o=0;n.subscribe(T(r,i=>{let a=e(i,o++);(a||t)&&r.next(i),!a&&r.complete()}))})}function Ca$2(e,t,n){let r=A$2(e)||t||n?{next:e,error:t,complete:n}:e;return r?M$1((o,i)=>{var a;(a=r.subscribe)===null||a===void 0||a.call(r);let s=!0;o.subscribe(T(i,c=>{var l;(l=r.next)===null||l===void 0||l.call(r,c),i.next(c)},()=>{var c;s=!1,(c=r.complete)===null||c===void 0||c.call(r),i.complete()},c=>{var l;s=!1,(l=r.error)===null||l===void 0||l.call(r,c),i.error(c)},()=>{var c,l;s&&((c=r.unsubscribe)===null||c===void 0||c.call(r)),(l=r.finalize)===null||l===void 0||l.call(r)}))}):Be$1}var Oo=[null];var xa$2=[!1];var jn=1;var TI=null;var le$2=Symbol(`SIGNAL`);function I$3(e){let t=Oo[0];return Oo[0]=e,t}function Aa$2(){return Oo[0]}var Vn$1={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:`unknown`,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function kt$1(e){if(xa$2[0])throw new Error(``);let t=Oo[0];if(t===null)return;t.consumerOnSignalRead(e);let n=t.producersTail;if(n!==void 0&&n.producer===e)return;let r,o=t.recomputing;if(o&&(r=n!==void 0?n.nextProducer:t.producers,r!==void 0&&r.producer===e)){t.producersTail=r,r.lastReadVersion=e.version,r.knownValidAtEpoch=jn;return}let i=e.consumersTail;if(i!==void 0&&i.consumer===t&&(!o||i.knownValidAtEpoch===jn))return;let a=Ar(t),s={producer:e,consumer:t,nextProducer:r,prevConsumer:void 0,knownValidAtEpoch:jn,lastReadVersion:e.version,nextConsumer:void 0};t.producersTail=s,n!==void 0?n.nextProducer=s:t.producers=s,a&&Cp(e,s)}function Ip(){jn++}function Ro(e){if(!(Ar(e)&&!e.dirty)&&!(!e.dirty&&e.lastCleanEpoch===jn)){if(!e.producerMustRecompute(e)&&!Mr(e)){Ma$2(e);return}e.producerRecomputeValue(e),Ma$2(e)}}function ul(e){if(e.consumers===void 0)return;let t=xa$2[0];xa$2[0]=!0;try{for(let n=e.consumers;n!==void 0;n=n.nextConsumer){let r=n.consumer;r.dirty||MI(r)}}finally{xa$2[0]=t}}function dl(){return Oo[0]?.consumerAllowSignalWrites!==!1}function MI(e){e.dirty=!0,ul(e),e.consumerMarkedDirty?.(e)}function Ma$2(e){e.dirty=!1,e.lastCleanEpoch=jn}function tn(e){return e&&wp(e),I$3(e)}function wp(e){if(e.producersTail?.knownValidAtEpoch===jn){let t=e.producers;for(;t!==void 0;)t.knownValidAtEpoch=null,t=t.nextProducer}e.producersTail=void 0,e.recomputing=!0}function Hn$1(e,t){I$3(t),e&&Sp(e)}function Sp(e){e.recomputing=!1;let t=e.producersTail,n=t!==void 0?t.nextProducer:e.producers;if(n!==void 0){if(Ar(e))do n=fl(n);while(n!==void 0);t!==void 0?t.nextProducer=void 0:e.producers=void 0}}function Mr(e){for(let t=e.producers;t!==void 0;t=t.nextProducer){let n=t.producer,r=t.lastReadVersion;if(r!==n.version||(Ro(n),r!==n.version))return!0}return!1}function nn(e){if(Ar(e)){let t=e.producers;for(;t!==void 0;)t=fl(t)}e.producers=void 0,e.producersTail=void 0,e.consumers=void 0,e.consumersTail=void 0}function Cp(e,t){let n=e.consumersTail,r=Ar(e);if(n!==void 0?(t.nextConsumer=n.nextConsumer,n.nextConsumer=t):(t.nextConsumer=void 0,e.consumers=t),t.prevConsumer=n,e.consumersTail=t,!r)for(let o=e.producers;o!==void 0;o=o.nextProducer)Cp(o.producer,o)}function fl(e){let t=e.producer,n=e.nextProducer,r=e.nextConsumer,o=e.prevConsumer;if(e.nextConsumer=void 0,e.prevConsumer=void 0,r!==void 0?r.prevConsumer=o:t.consumersTail=o,o!==void 0)o.nextConsumer=r;else if(t.consumers=r,!Ar(t)){let i=t.producers;for(;i!==void 0;)i=fl(i)}return n}function Ar(e){return e.consumerIsAlwaysLive||e.consumers!==void 0}function ka$2(e){TI?.(e)}function Oa$2(e,t){return Object.is(e,t)}function Fo(e,t){let n=Object.create(AI);n.computation=e,t!==void 0&&(n.equal=t);let r=()=>{if(Ro(n),kt$1(n),n.value===Bn$1)throw n.error;return n.value};return r[le$2]=n,ka$2(n),r}var Na$2=Symbol(`UNSET`);var Ta$2=Symbol(`COMPUTING`);var Bn$1=Symbol(`ERRORED`);var AI=se$3(R$1({},Vn$1),{value:Na$2,dirty:!0,error:null,equal:Oa$2,kind:`computed`,producerMustRecompute(e){return e.value===Na$2||e.value===Ta$2},producerRecomputeValue(e){if(e.value===Ta$2)throw new Error(``);let t=e.value;e.value=Ta$2;let n=tn(e),r,o=!1;try{r=e.computation(),I$3(null),o=t!==Na$2&&t!==Bn$1&&r!==Bn$1&&e.equal(t,r),e.error=null}catch(i){r=Bn$1,e.error=i}finally{Hn$1(e,n)}if(o){e.value=t;return}e.value=r,e.version++}});function kI(){throw new Error}var xp=kI;function Np(e){xp(e)}function ml(e){xp=e}var OI=null;function pl(e,t){let n=Object.create(kr);n.value=e,t!==void 0&&(n.equal=t);let r=()=>Tp(n);return r[le$2]=n,ka$2(n),[r,a=>rn(n,a),a=>hl(n,a)]}function Tp(e){return kt$1(e),e.value}function rn(e,t){dl()||Np(e),e.equal(e.value,t)||(e.value=t,RI(e))}function hl(e,t){dl()||Np(e),rn(e,t(e.value))}var kr=se$3(R$1({},Vn$1),{equal:Oa$2,value:void 0,kind:`signal`});function RI(e){e.version++,Ip(),ul(e),OI?.(e)}var gl=se$3(R$1({},Vn$1),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:`effect`});function bl(e){if(e.dirty=!1,e.version>0&&!Mr(e))return;e.version++;let t=tn(e);try{e.cleanup(),e.fn()}finally{Hn$1(e,t)}}var vl=[void 0];function Ra$2(){return vl[0]}function vt$3(e){let t=vl[0];return vl[0]=e,t}var Mp=Symbol(`NotFound`);function Or(e){return e===Mp||e?.name===`ɵNotFound`}function Ap(e){let t=I$3(null);try{return e()}finally{I$3(t)}}var Rl=`https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss`;var _=class extends Error{code;constructor(t,n){super(sn(t,n)),this.code=t}};function FI(e){return`NG0${Math.abs(e)}`}function sn(e,t){return`${FI(e)}${t?`: `+t:``}`}function z$1(e){for(let t in e)if(e[t]===z$1)return t;throw Error(``)}function Pp(e,t){for(let n in t)Object.hasOwn(t,n)&&!Object.hasOwn(e,n)&&(e[n]=t[n])}function Ha$2(e){if(typeof e==`string`)return e;if(Array.isArray(e))return`[${e.map(Ha$2).join(`, `)}]`;if(e==null)return``+e;let t=e.overriddenName||e.name;if(t)return`${t}`;let n=e.toString();if(n==null)return``+n;let r=n.indexOf(`
`);return r>=0?n.slice(0,r):n}function $a$1(e,t){return e?t?`${e} ${t}`:e:t||``}var LI=z$1({__forward_ref__:z$1});function Ua$1(e){return e.__forward_ref__=Ua$1,e}function fe$2(e){return Fl(e)?e():e}function Fl(e){return typeof e==`function`&&Object.hasOwn(e,LI)&&e.__forward_ref__===Ua$1}function L$1(e){return{token:e.token,providedIn:e.providedIn||null,factory:e.factory,value:void 0}}function _e$1(e){return{providers:e.providers||[],imports:e.imports||[]}}function za$2(e){return PI(e,Wa$1)}function PI(e,t){return Object.hasOwn(e,t)&&e[t]||null}function jI(e){return(e?.[Wa$1]??null)||null}function Dl(e){return e&&Object.hasOwn(e,La$2)?e[La$2]:null}var Wa$1=z$1({ɵprov:z$1});var La$2=z$1({ɵinj:z$1});var D=class{_desc;ngMetadataName=`InjectionToken`;ɵprov;constructor(t,n){this._desc=t,this.ɵprov=void 0,typeof n==`number`?this.__NG_ELEMENT_ID__=n:n!==void 0&&(this.ɵprov=L$1({token:this,providedIn:n.providedIn||`root`,factory:n.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function Ll(e){return e&&!!e.ɵproviders}var Ho=z$1({ɵcmp:z$1});var $o=z$1({ɵdir:z$1});var Pl=z$1({ɵpipe:z$1});var jo=z$1({ɵfac:z$1});var qn$1=z$1({__NG_ELEMENT_ID__:z$1});var kp=z$1({__NG_ENV_ID__:z$1});function Lt$2(e){return Bl(e,`@Component`),e[Ho]||null}function Lr(e){return Bl(e,`@Directive`),e[$o]||null}function jl(e){return Bl(e,`@Pipe`),e[Pl]||null}function Bl(e,t){if(e==null)throw new _(-919,!1)}function Yn$2(e){return typeof e==`string`?e:e==null?``:String(e)}var jp=z$1({ngErrorCode:z$1});var BI=z$1({ngErrorMessage:z$1});var VI=z$1({ngTokenPath:z$1});function Vl(e,t){return Bp(``,-200,t)}function Ga$1(e,t){throw new _(-201,!1)}function Bp(e,t,n){let r=new _(t,e);return r[jp]=t,r[BI]=e,n&&(r[VI]=n),r}function HI(e){return e[jp]}var El;function Vp(){return El}function Se(e){let t=El;return El=e,t}function Hl(e,t,n){let r=za$2(e);if(r&&r.providedIn==`root`)return r.value===void 0?r.value=r.factory():r.value;if(n&8)return null;if(t!==void 0)return t;Ga$1(e,``)}var qe$2=globalThis;var $n={};var UI=`__NG_DI_FLAG__`;var _l=class{injector;constructor(t){this.injector=t}retrieve(t,n){let r=Un$1(n)||0;try{return this.injector.get(t,r&8?null:$n,r)}catch(o){if(Or(o))return o;throw o}}};function zI(e,t=0){let n=Ra$2();if(n===void 0)throw new _(-203,!1);if(n===null)return Hl(e,void 0,t);{let r=WI(t),o=n.retrieve(e,r);if(Or(o)){if(r.optional)return null;throw o}return o}}function F$1(e,t=0){return(Vp()||zI)(fe$2(e),t)}function p$1(e,t){return F$1(e,Un$1(t))}function Un$1(e){return typeof e>`u`||typeof e==`number`?e:0|(e.optional&&8)|(e.host&&1)|(e.self&&2)|(e.skipSelf&&4)}function WI(e){return{optional:!!(e&8),host:!!(e&1),self:!!(e&2),skipSelf:!!(e&4)}}function Il(e){let t=[];for(let n=0;n<e.length;n++){let r=fe$2(e[n]);if(Array.isArray(r)){if(r.length===0)throw new _(900,!1);let o,i=0;for(let a=0;a<r.length;a++){let s=r[a],c=GI(s);typeof c==`number`?c===-1?o=s.token:i|=c:o=s}t.push(F$1(o,i))}else t.push(F$1(r))}return t}function GI(e){return e[UI]}function an(e,t){return Object.hasOwn(e,jo)?e[jo]:null}function Hp(e,t,n){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r++){let o=e[r],i=t[r];if(n&&(o=n(o),i=n(i)),i!==o)return!1}return!0}function $p(e){return e.flat(Number.POSITIVE_INFINITY)}function qa$1(e,t){e.forEach(n=>Array.isArray(n)?qa$1(n,t):t(n))}function $l(e,t,n){t>=e.length?e.push(n):e.splice(t,0,n)}function Uo(e,t){return t>=e.length-1?e.pop():e.splice(t,1)[0]}function Up(e,t){let n=[];for(let r=0;r<e;r++)n.push(t);return n}function zp(e,t,n,r){let o=e.length;if(o==t)e.push(n,r);else if(o===1)e.push(r,e[0]),e[0]=n;else{for(o--,e.push(e[o-1],e[o]);o>t;){let i=o-2;e[o]=e[i],o--}e[t]=n,e[t+1]=r}}function zo(e,t,n){let r=Pr(e,t);return r>=0?e[r|1]=n:(r=~r,zp(e,r,t,n)),r}function Ya(e,t){let n=Pr(e,t);if(n>=0)return e[n|1]}function Pr(e,t){return qI(e,t,1)}function qI(e,t,n){let r=0,o=e.length>>n;for(;o!==r;){let i=r+(o-r>>1),a=e[i<<n];if(t===a)return i<<n;a>t?o=i:r=i+1}return~(o<<n)}var cn={};var Ee$1=[];var jr=new D(``);var Ul=new D(``,-1);var zl=new D(``);var Fr=class{get(t,n=$n){if(n===$n){let o=Bp(``,-201);throw o.name=`ɵNotFound`,o}return n}};function Za(e){return{ɵproviders:e}}function Wp(...e){return{ɵproviders:Ka$1(!0,e),ɵfromNgModule:!0}}function Ka$1(e,...t){let n=[],r=/* @__PURE__ */ new Set,o,i=a=>{n.push(a)};return qa$1(t,a=>{let s=a;Pa$2(s,i,[],r)&&(o||=[],o.push(s))}),o!==void 0&&Gp(o,i),n}function Gp(e,t){for(let n=0;n<e.length;n++){let{ngModule:r,providers:o}=e[n];Wl(o,i=>{t(i,r)})}}function Pa$2(e,t,n,r){if(e=fe$2(e),!e)return!1;let o=null,i=Dl(e),a=!i&&Lt$2(e);if(!i&&!a){let c=e.ngModule;if(i=Dl(c),i)o=c;else return!1}else{if(a&&!a.standalone)return!1;o=e}let s=r.has(o);if(a){if(s)return!1;if(r.add(o),a.dependencies){let c=typeof a.dependencies==`function`?a.dependencies():a.dependencies;for(let l of c)Pa$2(l,t,n,r)}}else if(i){if(i.imports!=null&&!s){r.add(o);let l;qa$1(i.imports,u=>{Pa$2(u,t,n,r)&&(l||=[],l.push(u))}),l!==void 0&&Gp(l,t)}if(!s){let l=an(o)||(()=>new o);t({provide:o,useFactory:l,deps:Ee$1},o),t({provide:zl,useValue:o,multi:!0},o),t({provide:jr,useValue:()=>F$1(o),multi:!0},o)}let c=i.providers;if(c!=null&&!s){let l=e;Wl(c,u=>{t(u,l)})}}else return!1;return o!==e&&e.providers!==void 0}function Wl(e,t){for(let n of e)Ll(n)&&(n=n.ɵproviders),Array.isArray(n)?Wl(n,t):t(n)}var YI=z$1({provide:String,useValue:z$1});function qp(e){return e!==null&&typeof e==`object`&&YI in e}function ZI(e){return!!(e&&e.useExisting)}function KI(e){return!!(e&&e.useFactory)}function zn$1(e){return typeof e==`function`}function Yp(e){return!!e.useClass}var Wo=new D(``);var Fa$2={};var Op={};var yl;function Br(){return yl===void 0&&(yl=new Fr),yl}var Oe$1=class{};var Wn=class extends Oe$1{parent;source;scopes;records=/* @__PURE__ */ new Map;_ngOnDestroyHooks=/* @__PURE__ */ new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(t,n,r,o){super(),this.parent=n,this.source=r,this.scopes=o,Sl(t,a=>this.processProvider(a)),this.records.set(Ul,Rr(void 0,this)),o.has(`environment`)&&this.records.set(Oe$1,Rr(void 0,this));let i=this.records.get(Wo);i!=null&&typeof i.value==`string`&&this.scopes.add(i.value),this.injectorDefTypes=new Set(this.get(zl,Ee$1,{self:!0}))}retrieve(t,n){let r=Un$1(n)||0;try{return this.get(t,$n,r)}catch(o){if(Or(o))return o;throw o}}destroy(){Lo(this),this._destroyed=!0;let t=I$3(null);try{for(let r of this._ngOnDestroyHooks)r.ngOnDestroy();let n=this._onDestroyHooks;this._onDestroyHooks=[];for(let r of n)r()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),I$3(t)}}onDestroy(t){return Lo(this),this._onDestroyHooks.push(t),()=>this.removeOnDestroy(t)}runInContext(t){Lo(this);let n=vt$3(this),r=Se(void 0);try{return t()}finally{vt$3(n),Se(r)}}get(t,n=$n,r){if(Lo(this),Object.hasOwn(t,kp))return t[kp](this);let o=Un$1(r),a=vt$3(this),s=Se(void 0);try{if(!(o&4)){let l=this.records.get(t);if(l===void 0){let u=tw(t)&&za$2(t);u&&this.injectableDefInScope(u)?l=Rr(wl(t),Fa$2):l=null,this.records.set(t,l)}if(l!=null)return this.hydrate(t,l,o)}let c=o&2?Br():this.parent;return n=o&8&&n===$n?null:n,c.get(t,n)}catch(c){let l=HI(c);throw l===-200||l===-201?new _(l,null):c}finally{Se(s),vt$3(a)}}resolveInjectorInitializers(){let t=I$3(null),n=vt$3(this),r=Se(void 0);try{let i=this.get(jr,Ee$1,{self:!0});for(let a of i)a()}finally{vt$3(n),Se(r),I$3(t)}}toString(){return`R3Injector[...]`}processProvider(t){t=fe$2(t);let n=zn$1(t)?t:fe$2(t&&t.provide),r=XI(t);if(!zn$1(t)&&t.multi===!0){let o=this.records.get(n);o||(o=Rr(void 0,Fa$2,!0),o.factory=()=>Il(o.multi),this.records.set(n,o)),n=t,o.multi.push(t)}this.records.set(n,r)}hydrate(t,n,r){let o=I$3(null);try{if(n.value===Op)throw Vl(``);return n.value===Fa$2&&(n.value=Op,n.value=n.factory(void 0,r)),typeof n.value==`object`&&n.value&&ew(n.value)&&this._ngOnDestroyHooks.add(n.value),n.value}finally{I$3(o)}}injectableDefInScope(t){if(!t.providedIn)return!1;let n=fe$2(t.providedIn);return typeof n==`string`?n===`any`||this.scopes.has(n):this.injectorDefTypes.has(n)}removeOnDestroy(t){let n=this._onDestroyHooks.indexOf(t);n!==-1&&this._onDestroyHooks.splice(n,1)}};function wl(e){let t=za$2(e),n=t!==null?t.factory:an(e);if(n!==null)return n;if(e instanceof D)throw new _(-204,!1);if(e instanceof Function)return QI(e);throw new _(-204,!1)}function QI(e){if(e.length>0)throw new _(-204,!1);let n=jI(e);return n!==null?()=>n.factory(e):()=>new e}function XI(e){if(qp(e))return Rr(void 0,e.useValue);return Rr(Gl(e),Fa$2)}function Gl(e,t,n){let r;if(zn$1(e)){let o=fe$2(e);return an(o)||wl(o)}else if(qp(e))r=()=>fe$2(e.useValue);else if(KI(e))r=()=>e.useFactory(...Il(e.deps||[]));else if(ZI(e))r=(o,i)=>F$1(fe$2(e.useExisting),i!==void 0&&i&8?8:void 0);else{let o=fe$2(e&&(e.useClass||e.provide));if(JI(e))r=()=>new o(...Il(e.deps));else return an(o)||wl(o)}return r}function Lo(e){if(e.destroyed)throw new _(-205,!1)}function Rr(e,t,n=!1){return{factory:e,value:t,multi:n?[]:void 0}}function JI(e){return!!e.deps}function ew(e){return e!==null&&typeof e==`object`&&typeof e.ngOnDestroy==`function`}function tw(e){return typeof e==`function`||typeof e==`object`&&e.ngMetadataName===`InjectionToken`}function Sl(e,t){for(let n of e)Array.isArray(n)?Sl(n,t):n&&Ll(n)?Sl(n.ɵproviders,t):t(n)}function Qa(e,t){let n;e instanceof Wn?(Lo(e),n=e):n=new _l(e);let o=vt$3(n),i=Se(void 0);try{return t()}finally{vt$3(o),Se(i)}}function Zp(){return Vp()!==void 0||Ra$2()!=null}var nt$1=0;var E$1=1;var N$1=2;var re=3;var Ye$2=4;var he$2=5;var Zn$1=6;var Vr=7;var oe$2=8;var xe$1=9;var rt$2=10;var Y$1=11;var Hr=12;var ql=13;var ln=14;var be$1=15;var un=16;var Kn$1=17;var Dt$1=18;var Go=19;var Yl=20;var Ot$1=21;var Xa$1=22;var Rt$1=23;var He$2=24;var Qn$1=25;var Kp=26;var $r=27;var W$1=28;var Qp=1;var dn=6;var Xn$2=7;var qo$1=8;var Jn$1=9;var ie$1=10;function Pt$1(e){return Array.isArray(e)&&typeof e[Qp]==`object`}function Ze$2(e){return Array.isArray(e)&&e[Qp]===!0}function Zl(e){return(e.flags&4)!==0}function Et$1(e){return e.componentOffset>-1}function Ur(e){return(e.flags&1)===1}function _t$4(e){return!!e.template}function zr(e){return(e[N$1]&512)!==0}function fn(e){return(e[N$1]&256)===256}var Q$1=(function(e){return e[e.NONE=0]=`NONE`,e[e.HTML=1]=`HTML`,e[e.STYLE=2]=`STYLE`,e[e.SCRIPT=3]=`SCRIPT`,e[e.URL=4]=`URL`,e[e.RESOURCE_URL=5]=`RESOURCE_URL`,e[e.ATTRIBUTE_NO_BINDING=6]=`ATTRIBUTE_NO_BINDING`,e})(Q$1||{});var Po;var Gn=`svg`;var Ja=`math`;var Cl=``;var Rp=`*`;var xl=()=>Object.create(null);function nw(){return Po||(Po=xl(),on(Q$1.HTML,void 0,[[`iframe`,[`srcdoc`]],[`*`,[`innerHTML`,`outerHTML`]]]),on(Q$1.STYLE,void 0,[[`*`,[`style`]]]),on(Q$1.URL,void 0,[[`*`,[`formAction`]],[`area`,[`href`]],[`a`,[`href`,`xlink:href`]],[`form`,[`action`]]]),on(Q$1.URL,Ja,[[`*`,[`href`,`xlink:href`]]]),on(Q$1.RESOURCE_URL,void 0,[[`base`,[`href`]],[`embed`,[`src`]],[`frame`,[`src`]],[`iframe`,[`src`]],[`link`,[`href`]],[`object`,[`codebase`,`data`]]]),on(Q$1.URL,Gn,[[`a`,[`href`,`xlink:href`]]]),on(Q$1.ATTRIBUTE_NO_BINDING,Gn,[[`animate`,[`attributeName`,`values`,`to`,`from`]],[`set`,[`to`,`attributeName`]],[`animateMotion`,[`attributeName`]],[`animateTransform`,[`attributeName`]]]),on(Q$1.ATTRIBUTE_NO_BINDING,void 0,[[`unknown`,[`attributeName`,`values`,`to`,`from`,`sandbox`,`allow`,`allowFullscreen`,`referrerPolicy`,`csp`,`fetchPriority`,`credentialless`]],[`iframe`,[`sandbox`,`allow`,`allowFullscreen`,`referrerPolicy`,`csp`,`fetchPriority`,`credentialless`]]]),Po)}function on(e,t,n){let r=t??Cl;for(let[o,i]of n){let a=o.toLowerCase();for(let s of i){let c=s.toLowerCase(),l=Po[c]??=xl(),u=l[r]??=xl();u[a]=e}}}function Xp(e,t,n){let i=nw()[t.replace(/^:+/,``).toLowerCase()];if(!i)return Q$1.NONE;let a=e.toLowerCase(),s;if(n){let c=i[n];c&&(s=c[a]??c[Rp])}if(s===void 0){let c=i[Cl];c&&(s=c[a]??c[Rp])}if(s===void 0&&(!n||n===Cl)){let c=i[Gn];c&&(s=c[a])}return s??Q$1.NONE}function ve$2(e){for(;Array.isArray(e);)e=e[nt$1];return e}function Kl(e,t){return ve$2(t[e])}function Re$1(e,t){return ve$2(t[e.index])}function Wr(e,t){return e.data[t]}function es(e,t){return e[t]}function Ql(e,t,n,r){n>=e.data.length&&(e.data[n]=null,e.blueprint[n]=null),t[n]=r}function Ke$2(e,t){let n=t[e];return Pt$1(n)?n:n[nt$1]}function Jp(e){return(e[N$1]&4)===4}function ts(e){return(e[N$1]&128)===128}function eh(e){return Ze$2(e[re])}function $e$3(e,t){return t==null?null:e[t]}function Xl(e){e[Kn$1]=0}function ns(e){e[N$1]&1024||(e[N$1]|=1024,ts(e)&&er(e))}function th(e,t){for(;e>0;)t=t[ln],e--;return t}function Yo(e){return!!(e[N$1]&5120||e[He$2]?.dirty)}function rs(e){e[rt$2].changeDetectionScheduler?.notify(8),e[N$1]&64&&(e[N$1]|=1024),Yo(e)&&er(e)}function er(e){e[rt$2].changeDetectionScheduler?.notify(0);let t=Ft$1(e);for(;t!==null&&!(t[N$1]&4096||(t[N$1]|=4096,!ts(t)));)t=Ft$1(t)}function Zo(e,t){if(fn(e))throw new _(911,!1);e[Ot$1]===null&&(e[Ot$1]=[]),e[Ot$1].push(t)}function Jl(e,t){if(e[Ot$1]===null)return;let n=e[Ot$1].indexOf(t);n!==-1&&e[Ot$1].splice(n,1)}function Ft$1(e){let t=e[re];return Ze$2(t)?t[re]:t}function eu(e){return e[Vr]??=[]}function tu(e){return e.cleanup??=[]}function nh(e,t,n,r){let o=eu(t);o.push(n),e.firstCreatePass&&tu(e).push(r,o.length-1)}var O$1={lFrame:gh(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Nl=!1;function rh(){return O$1.lFrame.elementDepthCount}function oh(){O$1.lFrame.elementDepthCount++}function nu(){O$1.lFrame.elementDepthCount--}function os(){return O$1.bindingsEnabled}function ru(){return O$1.skipHydrationRootTNode!==null}function ou(e){return O$1.skipHydrationRootTNode===e}function iu(){O$1.skipHydrationRootTNode=null}function w$1(){return O$1.lFrame.lView}function G$1(){return O$1.lFrame.tView}function ih(e){return O$1.lFrame.contextLView=e,e[oe$2]}function ah(e){return O$1.lFrame.contextLView=null,e}function ce$4(){let e=au();for(;e!==null&&e.type===64;)e=e.parent;return e}function au(){return O$1.lFrame.currentTNode}function sh(){let e=O$1.lFrame,t=e.currentTNode;return e.isParent?t:t.parent}function Gr(e,t){let n=O$1.lFrame;n.currentTNode=e,n.isParent=t}function su(){return O$1.lFrame.isParent}function cu(){O$1.lFrame.isParent=!1}function ch(){return O$1.lFrame.contextLView}function lu(){return Nl}function Bo(e){let t=Nl;return Nl=e,t}function Ko(){let e=O$1.lFrame,t=e.bindingRootIndex;return t===-1&&(t=e.bindingRootIndex=e.tView.bindingStartIndex),t}function lh(){return O$1.lFrame.bindingIndex}function uh(e){return O$1.lFrame.bindingIndex=e}function mn$2(){return O$1.lFrame.bindingIndex++}function is(e){let t=O$1.lFrame,n=t.bindingIndex;return t.bindingIndex=t.bindingIndex+e,n}function dh(){return O$1.lFrame.inI18n}function fh(e,t){let n=O$1.lFrame;n.bindingIndex=n.bindingRootIndex=e,as(t)}function mh(){return O$1.lFrame.currentDirectiveIndex}function as(e){O$1.lFrame.currentDirectiveIndex=e}function ph(e){let t=O$1.lFrame.currentDirectiveIndex;return t===-1?null:e[t]}function ss(){return O$1.lFrame.currentQueryIndex}function Qo(e){O$1.lFrame.currentQueryIndex=e}function rw(e){let t=e[E$1];return t.type===2?t.declTNode:t.type===1?e[he$2]:null}function uu(e,t,n){if(n&4){let o=t,i=e;for(;o=o.parent,o===null&&!(n&1);)if(o=rw(i),o===null||(i=i[ln],o.type&10))break;if(o===null)return!1;t=o,e=i}let r=O$1.lFrame=hh();return r.currentTNode=t,r.lView=e,!0}function cs(e){let t=hh(),n=e[E$1];O$1.lFrame=t,t.currentTNode=n.firstChild,t.lView=e,t.tView=n,t.contextLView=e,t.bindingIndex=n.bindingStartIndex,t.inI18n=!1}function hh(){let e=O$1.lFrame,t=e===null?null:e.child;return t===null?gh(e):t}function gh(e){let t={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:e,child:null,inI18n:!1};return e!==null&&(e.child=t),t}function bh(){let e=O$1.lFrame;return O$1.lFrame=e.parent,e.currentTNode=null,e.lView=null,e}var du=bh;function ls(){let e=bh();e.isParent=!0,e.tView=null,e.selectedIndex=-1,e.contextLView=null,e.elementDepthCount=0,e.currentDirectiveIndex=-1,e.currentNamespace=null,e.bindingRootIndex=-1,e.bindingIndex=-1,e.currentQueryIndex=0}function vh(e){return(O$1.lFrame.contextLView=th(e,O$1.lFrame.contextLView))[oe$2]}function ot$2(){return O$1.lFrame.selectedIndex}function pn(e){O$1.lFrame.selectedIndex=e}function tr(){let e=O$1.lFrame;return Wr(e.tView,e.selectedIndex)}function yh(){O$1.lFrame.currentNamespace=Gn}function Dh(){ow()}function ow(){O$1.lFrame.currentNamespace=null}function fu(){return O$1.lFrame.currentNamespace}var Eh=!0;function us(){return Eh}function Xo$1(e){Eh=e}function Tl(e,t=null,n=null,r){let o=_h(e,t,n,r);return o.resolveInjectorInitializers(),o}function _h(e,t=null,n=null,r,o=/* @__PURE__ */ new Set){return new Wn([n||Ee$1,Wp(e)],t||Br(),null,o)}var Z$2=class e{static THROW_IF_NOT_FOUND=$n;static NULL=new Fr;static create(t,n){if(Array.isArray(t))return Tl({name:``},n,t,``);{let r=t.name??``;return Tl({name:r},t.parent,t.providers,r)}}static ɵprov=L$1({token:e,providedIn:`any`,factory:()=>F$1(Ul)});static __NG_ELEMENT_ID__=-1};var j$1=new D(``);var Ve=class{static __NG_ELEMENT_ID__=iw;static __NG_ENV_ID__=t=>t};var ja$2=class extends Ve{_lView;constructor(t){super(),this._lView=t}get destroyed(){return fn(this._lView)}onDestroy(t){let n=this._lView;return Zo(n,t),()=>Jl(n,t)}};function iw(){return new ja$2(w$1())}var Ih=!1;var wh=new D(``);var nr=(()=>{class e{taskId=0;pendingTasks=/* @__PURE__ */ new Set;destroyed=!1;pendingTask=new Fn(!1);debugTaskTracker=p$1(wh,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new k$2(n=>{n.next(!1),n.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let n=this.taskId++;return this.pendingTasks.add(n),this.debugTaskTracker?.add(n),n}has(n){return this.pendingTasks.has(n)}remove(n){this.pendingTasks.delete(n),this.debugTaskTracker?.remove(n),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static ɵprov=L$1({token:e,providedIn:`root`,factory:()=>new e})}return e})();var Ml=class extends U$1{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(t=!1){super(),this.__isAsync=t,Zp()&&(this.destroyRef=p$1(Ve,{optional:!0})??void 0,this.pendingTasks=p$1(nr,{optional:!0})??void 0)}emit(t){let n=I$3(null);try{super.next(t)}finally{I$3(n)}}subscribe(t,n,r){let o=t,i=n||(()=>null),a=r;if(t&&typeof t==`object`){let c=t;o=c.next?.bind(c),i=c.error?.bind(c),a=c.complete?.bind(c)}this.__isAsync&&(i=this.wrapInTimeout(i),o&&(o=this.wrapInTimeout(o)),a&&(a=this.wrapInTimeout(a)));let s=super.subscribe({next:o,error:i,complete:a});return t instanceof te&&t.add(s),s}wrapInTimeout(t){return n=>{let r=this.pendingTasks?.add();setTimeout(()=>{try{t(n)}finally{r!==void 0&&this.pendingTasks?.remove(r)}})}}};var Ce=Ml;function Ba$2(...e){}function mu(e){let t,n;function r(){e=Ba$2;try{n!==void 0&&typeof cancelAnimationFrame==`function`&&cancelAnimationFrame(n),t!==void 0&&clearTimeout(t)}catch(o){}}return t=setTimeout(()=>{e(),r()}),typeof requestAnimationFrame==`function`&&(n=requestAnimationFrame(()=>{e(),r()})),()=>r()}function Sh(e){return queueMicrotask(()=>e()),()=>{e=Ba$2}}var Ch=`isAngularZone`;var V=class e{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new Ce(!1);onMicrotaskEmpty=new Ce(!1);onStable=new Ce(!1);onError=new Ce(!1);constructor(t){let{enableLongStackTrace:n=!1,shouldCoalesceEventChangeDetection:r=!1,shouldCoalesceRunChangeDetection:o=!1,scheduleInRootZone:i=Ih}=t;if(typeof Zone>`u`)throw new _(908,!1);Zone.assertZonePatched();let a=this;a._nesting=0,a._outer=a._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(a._inner=a._inner.fork(new Zone.TaskTrackingZoneSpec)),n&&Zone.longStackTraceZoneSpec&&(a._inner=a._inner.fork(Zone.longStackTraceZoneSpec)),a.shouldCoalesceEventChangeDetection=!o&&r,a.shouldCoalesceRunChangeDetection=o,a.callbackScheduled=!1,a.scheduleInRootZone=i,cw(a)}static isInAngularZone(){return typeof Zone<`u`&&Zone.current.get(Ch)===!0}static assertInAngularZone(){if(!e.isInAngularZone())throw new _(909,!1)}static assertNotInAngularZone(){if(e.isInAngularZone())throw new _(909,!1)}run(t,n,r){return this._inner.run(t,n,r)}runTask(t,n,r,o){let i=this._inner,a=i.scheduleEventTask(`NgZoneEvent: `+o,t,aw,Ba$2,Ba$2);try{return i.runTask(a,n,r)}finally{i.cancelTask(a)}}runGuarded(t,n,r){return this._inner.runGuarded(t,n,r)}runOutsideAngular(t){return this._outer.run(t)}};var aw={};function pu(e){if(e._nesting==0&&!e.hasPendingMicrotasks&&!e.isStable)try{e._nesting++,e.onMicrotaskEmpty.emit(null)}finally{if(e._nesting--,!e.hasPendingMicrotasks)try{e.runOutsideAngular(()=>e.onStable.emit(null))}finally{e.isStable=!0}}}function sw(e){if(e.isCheckStableRunning||e.callbackScheduled)return;e.callbackScheduled=!0;function t(){mu(()=>{e.callbackScheduled=!1,Al(e),e.isCheckStableRunning=!0,pu(e),e.isCheckStableRunning=!1})}e.scheduleInRootZone?Zone.root.run(()=>{t()}):e._outer.run(()=>{t()}),Al(e)}function cw(e){let t=()=>{sw(e)};e._inner=e._inner.fork({name:`angular`,properties:{[Ch]:!0},onInvokeTask:(n,r,o,i,a,s)=>{if(lw(s))return n.invokeTask(o,i,a,s);try{return Fp(e),n.invokeTask(o,i,a,s)}finally{(e.shouldCoalesceEventChangeDetection&&i.type===`eventTask`||e.shouldCoalesceRunChangeDetection)&&t(),Lp(e)}},onInvoke:(n,r,o,i,a,s,c)=>{try{return Fp(e),n.invoke(o,i,a,s,c)}finally{e.shouldCoalesceRunChangeDetection&&!e.callbackScheduled&&!uw(s)&&t(),Lp(e)}},onHasTask:(n,r,o,i)=>{n.hasTask(o,i),r===o&&(i.change==`microTask`?(e._hasPendingMicrotasks=i.microTask,Al(e),pu(e)):i.change==`macroTask`&&(e.hasPendingMacrotasks=i.macroTask))},onHandleError:(n,r,o,i)=>(n.handleError(o,i),e.runOutsideAngular(()=>e.onError.emit(i)),!1)})}function Al(e){e._hasPendingMicrotasks||(e.shouldCoalesceEventChangeDetection||e.shouldCoalesceRunChangeDetection)&&e.callbackScheduled===!0?e.hasPendingMicrotasks=!0:e.hasPendingMicrotasks=!1}function Fp(e){e._nesting++,e.isStable&&(e.isStable=!1,e.onUnstable.emit(null))}function Lp(e){e._nesting--,pu(e)}var Vo=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new Ce;onMicrotaskEmpty=new Ce;onStable=new Ce;onError=new Ce;run(t,n,r){return t.apply(n,r)}runGuarded(t,n,r){return t.apply(n,r)}runOutsideAngular(t){return t()}runTask(t,n,r,o){return t.apply(n,r)}};function lw(e){return xh(e,`__ignore_ng_zone__`)}function uw(e){return xh(e,`__scheduler_tick__`)}function xh(e,t){return!Array.isArray(e)||e.length!==1?!1:e[0]?.data?.[t]===!0}var Ge$2=class{_console=console;handleError(t){this._console.error(`ERROR`,t)}};function Nh(e){return Th(e)?e:new kl(e)}function Th(e){return e instanceof Error||typeof e==`object`&&e!==null&&typeof e.name==`string`&&typeof e.message==`string`}var kl=class extends Error{constructor(t){super(String(t),{cause:t}),this.name=`ErrorBoundaryWrappedError`}};var jt$2=new D(``,{factory:()=>{let e=p$1(V),t=p$1(Oe$1),n;return r=>{e.runOutsideAngular(()=>{t.destroyed&&!n?setTimeout(()=>{throw r}):(n??=t.get(Ge$2),n.handleError(r))})}}});var Mh={provide:jr,useValue:()=>{p$1(Ge$2,{optional:!0})},multi:!0};function Bt$2(e,t){let[n,r,o]=pl(e,t?.equal),i=n;i[le$2];return i.set=r,i.update=o,i.asReadonly=ds.bind(i),i}function ds(){let e=this[le$2];if(e.readonlyFn===void 0){let t=()=>this();t[le$2]=e,e.readonlyFn=t}return e.readonlyFn}var Vt$3=new D(``,{factory:()=>dw});var dw=`ng`;var fs=new D(``);var rr=new D(``,{providedIn:`platform`,factory:()=>`unknown`});var hu=new D(``);var hn=new D(``,{factory:()=>p$1(j$1).body?.querySelector(`[ngCspNonce]`)?.getAttribute(`ngCspNonce`)||null});var ms={breakpoints:[16,32,48,64,96,128,256,384,640,750,828,1080,1200,1920,2048,3840],placeholderResolution:30,disableImageSizeWarning:!1,disableImageLazyLoadWarning:!1};var ps=new D(``,{factory:()=>ms});var qr=(()=>{class e{view;node;constructor(n,r){this.view=n,this.node=r}static __NG_ELEMENT_ID__=fw}return e})();function fw(){return new qr(w$1(),ce$4())}var yt$4=class{};var Jo=new D(``,{factory:()=>!0});var gu=new D(``);var hs=(()=>{class e{static ɵprov=L$1({token:e,providedIn:`root`,factory:()=>new Ol})}return e})();var Ol=class{dirtyEffectCount=0;queues=/* @__PURE__ */ new Map;add(t){this.enqueue(t),this.schedule(t)}schedule(t){t.dirty&&this.dirtyEffectCount++}remove(t){let n=t.zone,r=this.queues.get(n);r.has(t)&&(r.delete(t),t.dirty&&this.dirtyEffectCount--)}enqueue(t){let n=t.zone;this.queues.has(n)||this.queues.set(n,/* @__PURE__ */ new Set);let r=this.queues.get(n);r.has(t)||r.add(t)}flush(){for(;this.dirtyEffectCount>0;){let t=!1;for(let[n,r]of this.queues)n===null?t||=this.flushQueue(r):t||=n.run(()=>this.flushQueue(r));t||(this.dirtyEffectCount=0)}}flushQueue(t){let n=!1;for(let r of t)r.dirty&&(this.dirtyEffectCount--,n=!0,r.run());return n}};var Va$2=class{constructor(t){this[le$2]=t}destroy(){this[le$2].destroy()}};function Yr(e,t){let n=t?.injector??p$1(Z$2),r=t?.manualCleanup!==!0?n.get(Ve):null,o,i=n.get(qr,null,{optional:!0}),a=n.get(yt$4);return i!==null?(o=kh(i.view,a,e),r instanceof ja$2&&r._lView===i.view&&(r=null)):o=hw(e,n.get(hs),a),o.injector=n,r!==null&&(o.onDestroyFns=[r.onDestroy(()=>o.destroy())]),new Va$2(o)}var Ah=se$3(R$1({},gl),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let e=Bo(!1);try{bl(this)}finally{Bo(e)}},cleanup(){if(!this.cleanupFns?.length)return;let e=I$3(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],I$3(e)}}});var mw=se$3(R$1({},Ah),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(nn(this),this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();this.cleanup(),this.scheduler.remove(this)}});var pw=se$3(R$1({},Ah),{consumerMarkedDirty(){this.view[N$1]|=4096,er(this.view),this.notifier.notify(13)},destroy(){if(nn(this),this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();this.cleanup(),this.view[Rt$1]?.delete(this)}});function kh(e,t,n){let r=Object.create(pw);return r.view=e,r.zone=typeof Zone<`u`?Zone.current:null,r.notifier=t,r.userFn=n,r.fn=Oh(r,n),e[Rt$1]??=/* @__PURE__ */ new Set,e[Rt$1].add(r),r.consumerMarkedDirty(r),r}function hw(e,t,n){let r=Object.create(mw);return r.userFn=e,r.fn=Oh(r,e),r.scheduler=t,r.notifier=n,r.zone=typeof Zone<`u`?Zone.current:null,r.scheduler.add(r),r.notifier.notify(12),r}function Oh(e,t){return()=>{t(n=>(e.cleanupFns??=[]).push(n))}}function or(e){return typeof e==`function`&&e[le$2]!==void 0}var gs=(()=>{class e{internalPendingTasks=p$1(nr);scheduler=p$1(yt$4);errorHandler=p$1(jt$2);add(){let n=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(n)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(n))}}run(n){let r=this.add();try{n().catch(this.errorHandler).finally(r)}catch(o){this.errorHandler(o),r()}}static ɵprov=L$1({token:e,providedIn:`root`,factory:()=>new e})}return e})();var io=Symbol(`InputSignalNode#UNSET`);var md=se$3(R$1({},kr),{transformFn:void 0,applyValueToInputSignal(e,t){rn(e,t)}});function di$1(e){return{toString:e}.toString()}var P=(function(e){return e[e.TemplateCreateStart=0]=`TemplateCreateStart`,e[e.TemplateCreateEnd=1]=`TemplateCreateEnd`,e[e.TemplateUpdateStart=2]=`TemplateUpdateStart`,e[e.TemplateUpdateEnd=3]=`TemplateUpdateEnd`,e[e.LifecycleHookStart=4]=`LifecycleHookStart`,e[e.LifecycleHookEnd=5]=`LifecycleHookEnd`,e[e.OutputStart=6]=`OutputStart`,e[e.OutputEnd=7]=`OutputEnd`,e[e.BootstrapApplicationStart=8]=`BootstrapApplicationStart`,e[e.BootstrapApplicationEnd=9]=`BootstrapApplicationEnd`,e[e.BootstrapComponentStart=10]=`BootstrapComponentStart`,e[e.BootstrapComponentEnd=11]=`BootstrapComponentEnd`,e[e.ChangeDetectionStart=12]=`ChangeDetectionStart`,e[e.ChangeDetectionEnd=13]=`ChangeDetectionEnd`,e[e.ChangeDetectionSyncStart=14]=`ChangeDetectionSyncStart`,e[e.ChangeDetectionSyncEnd=15]=`ChangeDetectionSyncEnd`,e[e.AfterRenderHooksStart=16]=`AfterRenderHooksStart`,e[e.AfterRenderHooksEnd=17]=`AfterRenderHooksEnd`,e[e.ComponentStart=18]=`ComponentStart`,e[e.ComponentEnd=19]=`ComponentEnd`,e[e.DeferBlockStateStart=20]=`DeferBlockStateStart`,e[e.DeferBlockStateEnd=21]=`DeferBlockStateEnd`,e[e.DynamicComponentStart=22]=`DynamicComponentStart`,e[e.DynamicComponentEnd=23]=`DynamicComponentEnd`,e[e.HostBindingsUpdateStart=24]=`HostBindingsUpdateStart`,e[e.HostBindingsUpdateEnd=25]=`HostBindingsUpdateEnd`,e})(P||{});var Cs=class{previousValue;currentValue;firstChange;constructor(t,n,r){this.previousValue=t,this.currentValue=n,this.firstChange=r}isFirstChange(){return this.firstChange}};function Mg(e,t,n,r){t!==null?t.applyValueToInputSignal(t,r):e[n]=r}var Ag=null;var ao=(()=>{Ag=Rh;let e=()=>Rh;return e.ngInherit=!0,e})();function Nw(){return Ag}function Rh(e){return e.type.prototype.ngOnChanges&&(e.setInput=Mw),Tw}function Tw(){let e=kg(this),t=e?.current;if(t){let n=e.previous;if(n===cn)e.previous=t;else for(let r in t)n[r]=t[r];e.current=null,this.ngOnChanges(t)}}function Mw(e,t,n,r,o){let i=this.declaredInputs[r],a=kg(e)||Aw(e,{previous:cn,current:null}),s=a.current||(a.current={}),c=a.previous,l=c[i];s[i]=new Cs(l&&l.currentValue,n,c===cn),Mg(e,t,o,n)}var Tu=`__ngSimpleChanges__`;function kg(e){return Object.hasOwn(e,Tu)&&e[Tu]||null}function Aw(e,t){return e[Tu]=t}var Fh=[];var H$2=function(e,t=null,n){for(let r=0;r<Fh.length;r++){let o=Fh[r];o(e,t,n)}};function kw(e,t,n){let{ngOnChanges:r,ngOnInit:o,ngDoCheck:i}=t.type.prototype;if(r){let a=Nw()(t);(n.preOrderHooks??=[]).push(e,a),(n.preOrderCheckHooks??=[]).push(e,a)}o&&(n.preOrderHooks??=[]).push(0-e,o),i&&((n.preOrderHooks??=[]).push(e,i),(n.preOrderCheckHooks??=[]).push(e,i))}function Og(e,t){for(let n=t.directiveStart,r=t.directiveEnd;n<r;n++){let{ngAfterContentInit:a,ngAfterContentChecked:s,ngAfterViewInit:c,ngAfterViewChecked:l,ngOnDestroy:u}=e.data[n].type.prototype;a&&(e.contentHooks??=[]).push(-n,a),s&&((e.contentHooks??=[]).push(n,s),(e.contentCheckHooks??=[]).push(n,s)),c&&(e.viewHooks??=[]).push(-n,c),l&&((e.viewHooks??=[]).push(n,l),(e.viewCheckHooks??=[]).push(n,l)),u!=null&&(e.destroyHooks??=[]).push(n,u)}}function Es(e,t,n){Rg(e,t,3,n)}function _s(e,t,n,r){(e[N$1]&3)===n&&Rg(e,t,n,r)}function bu(e,t){let n=e[N$1];(n&3)===t&&(n&=8191,n+=1,e[N$1]=n)}function Rg(e,t,n,r){let o=r!==void 0?e[Kn$1]&65535:0,i=r??-1,a=t.length-1,s=0;for(let c=o;c<a;c++)if(typeof t[c+1]==`number`){if(s=t[c],r!=null&&s>=r)break}else t[c]<0&&(e[Kn$1]+=65536),(s<i||i==-1)&&(Ow(e,n,t,c),e[Kn$1]=(e[Kn$1]&4294901760)+c+2),c++}function Lh(e,t){H$2(P.LifecycleHookStart,e,t);let n=I$3(null);try{t.call(e)}finally{I$3(n),H$2(P.LifecycleHookEnd,e,t)}}function Ow(e,t,n,r){let o=n[r]<0,i=n[r+1],s=e[o?-n[r]:n[r]];o?e[N$1]>>13<e[Kn$1]>>16&&(e[N$1]&3)===t&&(e[N$1]+=8192,Lh(s,i)):Lh(s,i)}var Qr=-1;var sr=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(t,n,r,o){this.factory=t,this.name=o,this.canSeeViewProviders=n,this.injectImpl=r}};function Rw(e){return(e.flags&8)!==0}function Fw(e){return(e.flags&16)!==0}function Lw(e,t,n){let r=0;for(;r<n.length;){let o=n[r];if(typeof o==`number`){if(o!==0)break;r++;let i=n[r++],a=n[r++],s=n[r++];e.setAttribute(t,a,s,i)}else{let i=o,a=n[++r];Pw(i)?e.setProperty(t,i,a):e.setAttribute(t,i,a),r++}}return r}function Fg(e){return e===3||e===4||e===6}function Pw(e){return e.charCodeAt(0)===64}function Jr(e,t){if(!(t===null||t.length===0))if(e===null||e.length===0)e=t.slice();else{let n=-1;for(let r=0;r<t.length;r++){let o=t[r];typeof o==`number`?n=o:n===0||(n===-1||n===2?Ph(e,n,o,null,t[++r]):Ph(e,n,o,null,null))}}return e}function Ph(e,t,n,r,o){let i=0,a=e.length;if(t===-1)a=-1;else for(;i<e.length;){let s=e[i++];if(typeof s==`number`){if(s===t){a=-1;break}else if(s>t){a=i-1;break}}}for(;i<e.length;){let s=e[i];if(typeof s==`number`)break;if(s===n){o!==null&&(e[i+1]=o);return}i++,o!==null&&i++}a!==-1&&(e.splice(a,0,t),i=a+1),e.splice(i++,0,n),o!==null&&e.splice(i++,0,o)}function Lg(e){return e!==Qr}function xs(e){return e&32767}function jw(e){return e>>16}function Ns(e,t){let n=jw(e),r=t;for(;n>0;)r=r[ln],n--;return r}var Mu=!0;function Ts(e){let t=Mu;return Mu=e,t}var Pg=255;var jg=5;var Vw=0;var It$1={};function Hw(e,t,n){let r;typeof n==`string`?r=n.charCodeAt(0)||0:Object.hasOwn(n,qn$1)&&(r=n[qn$1]),r??=n[qn$1]=Vw++;let o=r&Pg,i=1<<o;t.data[e+(o>>jg)]|=i}function Ms(e,t){let n=Bg(e,t);if(n!==-1)return n;let r=t[E$1];r.firstCreatePass&&(e.injectorIndex=t.length,vu(r.data,e),vu(t,null),vu(r.blueprint,null));let o=pd(e,t),i=e.injectorIndex;if(Lg(o)){let a=xs(o),s=Ns(o,t),c=s[E$1].data;for(let l=0;l<8;l++)t[i+l]=s[a+l]|c[a+l]}return t[i+8]=o,i}function vu(e,t){e.push(0,0,0,0,0,0,0,0,t)}function Bg(e,t){return e.injectorIndex===-1||e.parent&&e.parent.injectorIndex===e.injectorIndex||t[e.injectorIndex+8]===null?-1:e.injectorIndex}function pd(e,t){if(e.parent&&e.parent.injectorIndex!==-1)return e.parent.injectorIndex;let n=0,r=null,o=t;for(;o!==null;){if(r=zg(o),r===null)return Qr;if(n++,o=o[ln],r.injectorIndex!==-1)return r.injectorIndex|n<<16}return Qr}function Au(e,t,n){Hw(e,t,n)}function $w(e,t){if(t===`class`)return e.classes;if(t===`style`)return e.styles;let n=e.attrs;if(n){let r=n.length,o=0;for(;o<r;){let i=n[o];if(Fg(i))break;if(i===0)o=o+2;else if(typeof i==`number`)for(o++;o<r&&typeof n[o]==`string`;)o++;else{if(i===t)return n[o+1];o=o+2}}}return null}function Vg(e,t,n){if(n&8||e!==void 0)return e;Ga$1(t,`NodeInjector`)}function Hg(e,t,n,r){if(n&8&&r===void 0&&(r=null),(n&3)===0){let o=e[xe$1],i=Se(void 0);try{return o?o.get(t,r,n&8):Hl(t,r,n&8)}finally{Se(i)}}return Vg(r,t,n)}function $g(e,t,n,r=0,o){if(e!==null){if(t[N$1]&2048&&!(r&2)){let a=Gw(e,t,n,r,It$1);if(a!==It$1)return a}let i=Ug(e,t,n,r,It$1);if(i!==It$1)return i}return Hg(t,n,r,o)}function Ug(e,t,n,r,o){let i=zw(n);if(typeof i==`function`){if(!uu(t,e,r))return r&1?Vg(o,n,r):Hg(t,n,r,o);try{let a;if(a=i(r),a==null&&!(r&8))Ga$1(n);else return a}finally{du()}}else if(typeof i==`number`){let a=null,s=Bg(e,t),c=Qr,l=r&1?t[be$1][he$2]:null;for((s===-1||r&4)&&(c=s===-1?pd(e,t):t[s+8],c===Qr||!Bh(r,!1)?s=-1:(a=t[E$1],s=xs(c),t=Ns(c,t)));s!==-1;){let u=t[E$1];if(jh(i,s,u.data)){let d=Uw(s,t,n,a,r,l);if(d!==It$1)return d}c=t[s+8],c!==Qr&&Bh(r,t[E$1].data[s+8]===l)&&jh(i,s,t)?(a=u,s=xs(c),t=Ns(c,t)):s=-1}}return o}function Uw(e,t,n,r,o,i){let a=t[E$1],s=a.data[e+8],u=Is(s,a,n,r==null?Et$1(s)&&Mu:r!=a&&(s.type&3)!==0,o&1&&i===s);return u!==null?oi$1(t,a,u,s,o):It$1}function Is(e,t,n,r,o){let i=e.providerIndexes,a=t.data,s=i&1048575,c=e.directiveStart,l=e.directiveEnd,u=i>>20,d=r?s:s+u,m=o?s+u:l;for(let f=d;f<m;f++){let h=a[f];if(f<c&&n===h||f>=c&&h.type===n)return f}if(o){let f=a[c];if(f&&_t$4(f)&&f.type===n)return c}return null}function oi$1(e,t,n,r,o){let i=e[n],a=t.data;if(i instanceof sr){let s=i;if(s.resolving)throw Vl(``);let c=Ts(s.canSeeViewProviders);s.resolving=!0;a[n].type||a[n];let d=s.injectImpl?Se(s.injectImpl):null;uu(e,r,0);try{i=e[n]=s.factory(void 0,o,a,e,r),t.firstCreatePass&&n>=r.directiveStart&&kw(n,a[n],t)}finally{d!==null&&Se(d),Ts(c),s.resolving=!1,du()}}return i}function zw(e){if(typeof e==`string`)return e.charCodeAt(0)||0;let t=Object.hasOwn(e,qn$1)?e[qn$1]:void 0;return typeof t==`number`?t>=0?t&Pg:Ww:t}function jh(e,t,n){let r=1<<e;return!!(n[t+(e>>jg)]&r)}function Bh(e,t){return!(e&2)&&!(e&1&&t)}var Ht$2=class{_tNode;_lView;constructor(t,n){this._tNode=t,this._lView=n}get(t,n,r){return $g(this._tNode,this._lView,t,Un$1(r),n)}};function Ww(){return new Ht$2(ce$4(),w$1())}function hd(e){return di$1(()=>{let t=e.prototype.constructor,n=t[jo]||ku(t),r=Object.prototype,o=Object.getPrototypeOf(e.prototype).constructor;for(;o&&o!==r;){let i=o[jo]||ku(o);if(i&&i!==n)return i;o=Object.getPrototypeOf(o)}return i=>new i})}function ku(e){return Fl(e)?()=>{let t=ku(fe$2(e));return t&&t()}:an(e)}function Gw(e,t,n,r,o){let i=e,a=t,s=r&1?t[be$1][he$2]:null;for(;i!==null&&a!==null&&a[N$1]&2048&&!zr(a);){let c=Ug(i,a,n,r|2,It$1);if(c!==It$1)return c;if(r&=-5,r&1&&i===s)return o;let l=i.parent;if(!l){let u=a[Yl];if(u){let d=u.get(n,It$1,r);if(d!==It$1)return d}l=zg(a),a=a[ln]}i=l}return o}function zg(e){let t=e[E$1],n=t.type;return n===2?t.declTNode:n===1?e[he$2]:null}function gd(e){return $w(ce$4(),e)}var qw=()=>(typeof requestIdleCallback<`u`?requestIdleCallback:e=>setTimeout(e)).bind(globalThis);var Yw=()=>(typeof requestIdleCallback<`u`?cancelIdleCallback:clearTimeout).bind(globalThis);var Wg=new D(``,{factory:()=>new Ou});var Ou=class{requestIdleCallback=qw();cancelIdleCallback=Yw();requestOnIdle(t,n){return this.requestIdleCallback(t,n)}cancelOnIdle(t){return this.cancelIdleCallback(t)}};function B$2(e){return{token:e.token,providedIn:e.autoProvided===!1?null:`root`,factory:e.factory,value:void 0}}function Zw(){return so(ce$4(),w$1())}function so(e,t){return new pe$2(Re$1(e,t))}var pe$2=(()=>{class e{nativeElement;constructor(n){this.nativeElement=n}static __NG_ELEMENT_ID__=Zw}return e})();function Gg(e){return e instanceof pe$2?e.nativeElement:e}function Kw(){return this._results[Symbol.iterator]()}var cr=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new U$1}constructor(t=!1){this._emitDistinctChangesOnly=t}get(t){return this._results[t]}map(t){return this._results.map(t)}filter(t){return this._results.filter(t)}find(t){return this._results.find(t)}reduce(t,n){return this._results.reduce(t,n)}forEach(t){this._results.forEach(t)}some(t){return this._results.some(t)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(t,n){this.dirty=!1;let r=$p(t);(this._changesDetected=!Hp(this._results,r,n))&&(this._results=r,this.length=r.length,this.last=r[this.length-1],this.first=r[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(t){this._onDirty=t}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=Kw};var Qw=/(^-?|--!?)>|<(?=!--|!-$)/g;var Xw=/(<|>)/g;var Jw=`​$1​`;function e0(e){return e.replace(Qw,t=>t.replace(Xw,Jw))}function qg(e){let t=e.nextSibling;if(t&&e!==t.previousSibling)throw Yg(t);return t}function t0(e){let t=e.firstChild;if(t&&(t.parentNode!==e||t.previousSibling!==null))throw Yg(t);return t}function Vh(e){let t=e.nodeName;return typeof t==`string`?t:`FORM`}function Yg(e){return/* @__PURE__ */ new Error(`Action failed because the element is clobbered: ${e.outerHTML}`)}function Zg(e){return(e.flags&128)===128}var bd=(function(e){return e[e.OnPush=0]=`OnPush`,e[e.Eager=1]=`Eager`,e[e.Default=1]=`Default`,e})(bd||{});var Kg=/* @__PURE__ */ new Map;var n0=0;function r0(){return n0++}function o0(e){Kg.set(e[Go],e)}function Ru(e){Kg.delete(e[Go])}var Hh=`__ngContext__`;function eo(e,t){Pt$1(t)?(e[Hh]=t[Go],o0(t)):e[Hh]=t}function Qg(e){return Jg(e[Hr])}function Xg(e){return Jg(e[Ye$2])}function Jg(e){for(;e!==null&&!Ze$2(e);)e=e[Ye$2];return e}var Fu;function vd(e){Fu=e}function yd(){if(Fu!==void 0)return Fu;if(typeof document<`u`)return document;throw new _(210,!1)}var eb=`r`;var Dd=`di`;var Ed=`s`;var tb=!1;var nb=new D(``,{factory:()=>tb});var rb=new D(``);var $h=/* @__PURE__ */ new WeakMap;function i0(e,t){if(e==null||typeof e!=`object`)return;let n=$h.get(e);n||(n=/* @__PURE__ */ new WeakSet,$h.set(e,n)),n.add(t)}var ob=new D(``);function Hs(e){return(e.flags&32)===32}var c0=()=>null;function ib(e,t,n=!1){return c0(e,t,n)}function _d(e){return e.get(rb,!1,{optional:!0})}function ab(e,t){let n=e.contentQueries;if(n!==null){let r=I$3(null);try{for(let o=0;o<n.length;o+=2){let i=n[o],a=n[o+1];if(a!==-1){let s=e.data[a];Qo(i),s.contentQueries(2,t[a],a)}}}finally{I$3(r)}}}function Lu(e,t,n){Qo(0);let r=I$3(null);try{t(e,n)}finally{I$3(r)}}function Id(e,t,n){if(Zl(t)){let r=I$3(null);try{let o=t.directiveStart,i=t.directiveEnd;for(let a=o;a<i;a++){let s=e.data[a];if(s.contentQueries){let c=n[a];s.contentQueries(1,c,a)}}}finally{I$3(r)}}}var at$1=(function(e){return e[e.Emulated=0]=`Emulated`,e[e.None=2]=`None`,e[e.ShadowDom=3]=`ShadowDom`,e[e.ExperimentalIsolatedShadowDom=4]=`ExperimentalIsolatedShadowDom`,e})(at$1||{});var $t$2=class{changingThisBreaksApplicationSecurity;constructor(t){this.changingThisBreaksApplicationSecurity=t}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}};var Pu=class extends $t$2{getTypeName(){return`HTML`}};var ju=class extends $t$2{getTypeName(){return`Style`}};var Bu=class extends $t$2{getTypeName(){return`Script`}};var Vu=class extends $t$2{getTypeName(){return`URL`}};var Hu=class extends $t$2{getTypeName(){return`ResourceURL`}};function Ie$1(e){return e instanceof $t$2?e.changingThisBreaksApplicationSecurity:e}function Ut$2(e,t){let n=sb(e);if(n!=null&&n!==t){if(n===`ResourceURL`&&t===`URL`)return!0;throw new Error(`Required a safe ${t}, got a ${n} (see ${Rl})`)}return n===t}function sb(e){return e instanceof $t$2&&e.getTypeName()||null}function wd(e){return new Pu(e)}function Sd(e){return new ju(e)}function Cd(e){return new Bu(e)}function xd(e){return new Vu(e)}function Nd(e){return new Hu(e)}var l0={"http://www.w3.org/2000/svg":Gn,"http://www.w3.org/1998/Math/MathML":Ja};var bs;function u0(){if(bs===void 0&&(bs=null,qe$2.trustedTypes))try{bs=qe$2.trustedTypes.createPolicy(`angular`,{createHTML:e=>e,createScript:e=>e,createScriptURL:e=>e})}catch(e){}return bs}function $s(e){return u0()?.createHTML(e)||e}var vs;function d0(){if(vs===void 0&&(vs=null,qe$2.trustedTypes))try{vs=qe$2.trustedTypes.createPolicy(`angular#unsafe-bypass`,{createHTML:e=>e,createScript:e=>e,createScriptURL:e=>e})}catch(e){}return vs}function Uh(e){return d0()?.createHTML(e)||e}function f0(e){let t=new Uu(e);return m0()?new $u(t):t}var $u=class{inertDocumentHelper;constructor(t){this.inertDocumentHelper=t}getInertBodyElement(t){t=`<body><remove></remove>`+t;try{let n=new window.DOMParser().parseFromString($s(t),`text/html`).body;return n===null?this.inertDocumentHelper.getInertBodyElement(t):(n.firstChild?.remove(),n)}catch(n){return null}}};var Uu=class{inertDocument;constructor(t){this.inertDocument=t.implementation.createHTMLDocument(`sanitization-inert`)}getInertBodyElement(t){let n=this.inertDocument.createElement(`template`);return n.innerHTML=$s(t),n}};function m0(){try{return!!new window.DOMParser().parseFromString($s(``),`text/html`)}catch(e){return!1}}var p0=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function fi$1(e){return e=String(e),e.match(p0)?e:`unsafe:`+e}function zt$2(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=!0;return t}function mi(...e){let t=Object.create(null);for(let n of e)for(let r in n)Object.hasOwn(n,r)&&(t[r]=!0);return t}var cb=zt$2(`area,br,col,hr,img,wbr`);var lb=zt$2(`colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr`);var ub=zt$2(`rp,rt`);var h0=mi(ub,lb);var zh=mi(cb,mi(lb,zt$2(`address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul`)),mi(ub,zt$2(`a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video`)),h0);var db=zt$2(`background,cite,href,itemtype,longdesc,poster,src,xlink:href`);var D0=mi(db,zt$2(`abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width`),zt$2(`aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext`));var E0=zt$2(`script,style,template`);var zu=class{sanitizedSomething=!1;buf=[];sanitizeChildren(t){let n=t.firstChild,r=!0,o=[];for(;n;){if(n.nodeType===Node.ELEMENT_NODE?r=this.startElement(n):n.nodeType===Node.TEXT_NODE?this.chars(n.nodeValue):this.sanitizedSomething=!0,r&&n.firstChild){o.push(n),n=t0(n);continue}for(;n;){n.nodeType===Node.ELEMENT_NODE&&this.endElement(n);let i=qg(n);if(i){n=i;break}n=o.pop()}}return this.buf.join(``)}startElement(t){let n=Vh(t).toLowerCase();if(!Object.hasOwn(zh,n))return this.sanitizedSomething=!0,!Object.hasOwn(E0,n);this.buf.push(`<`),this.buf.push(n);let r=t.attributes;for(let o=0;o<r.length;o++){let i=r.item(o),a=i.name,s=a.toLowerCase();if(!Object.hasOwn(D0,s)){this.sanitizedSomething=!0;continue}let c=i.value;db[s]&&(c=fi$1(c)),this.buf.push(` `,a,`="`,Wh(c),`"`)}return this.buf.push(`>`),!0}endElement(t){let n=Vh(t).toLowerCase();Object.hasOwn(zh,n)&&!Object.hasOwn(cb,n)&&(this.buf.push(`</`),this.buf.push(n),this.buf.push(`>`))}chars(t){this.buf.push(Wh(t))}};var _0=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g;var I0$1=/([^\#-~ |!])/g;function Wh(e){return e.replace(/&/g,`&amp;`).replace(_0,function(t){let n=t.charCodeAt(0),r=t.charCodeAt(1);return`&#`+((n-55296)*1024+(r-56320)+65536)+`;`}).replace(I0$1,function(t){return`&#`+t.charCodeAt(0)+`;`}).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}var ys;function Us(e,t){let n=null;try{ys=ys||f0(e);let r=t?String(t):``;n=ys.getInertBodyElement(r);let o=5,i=r;do{if(o===0)throw new Error(`Failed to sanitize html because the input is unstable`);o--,r=i,i=n.innerHTML,Gh(n),n=null,n=ys.getInertBodyElement(r)}while(r!==i);return $s(new zu().sanitizeChildren(fb(n)||n))}finally{n&&Gh(n)}}function Gh(e){let t=fb(e)||e;for(;t.firstChild;)t.firstChild.remove()}function fb(e){return`content`in e&&w0(e)?e.content:null}function w0(e){return e.nodeType===Node.ELEMENT_NODE&&e.nodeName===`TEMPLATE`}function S0(e,t){return e.createText(t)}function C0(e,t,n){e.setValue(t,n)}function x0(e,t){return e.createComment(e0(t))}function mb(e,t,n){return e.createElement(t,n)}function ir(e,t,n,r,o){e.insertBefore(t,n,r,o)}function pb(e,t,n){e.appendChild(t,n)}function qh(e,t,n,r,o){r!==null?ir(e,t,n,r,o):pb(e,t,n)}function hb(e,t,n,r){e.removeChild(null,t,n,r)}function gb(e,t,n,r,o,i,a){if(i==null)a?.(i,r||``,o),e.removeAttribute(t,o,n);else{let s=a==null?Yn$2(i):a(i,r||``,o);e.setAttribute(t,o,s,n)}}function N0(e,t,n){e.setAttribute(t,`style`,n)}function T0(e,t,n){n===``?e.removeAttribute(t,`class`):e.setAttribute(t,`class`,n)}function bb(e,t,n){let{mergedAttrs:r,classes:o,styles:i}=n;r!==null&&Lw(e,t,r),o!==null&&T0(e,t,o),i!==null&&N0(e,t,i)}function M0(e,t=!0){if(e[0]!=`:`)return[null,e];let n=e.indexOf(`:`,1);if(n===-1||n===1){if(t)throw new Error(`Unsupported format "${e}" expecting ":namespace:name"`);return[null,e]}return[e.slice(1,n),e.slice(n+1)]}function Td(e,t,n){if(t!==void 0&&n!==void 0&&k0(t,n)!==Q$1.HTML)return e;let r=vb();return r?Uh(r.sanitize(Q$1.HTML,e)||``):Ut$2(e,`HTML`)?Uh(Ie$1(e)):Us(yd(),Yn$2(e))}function A0(e){let t=vb();return t?t.sanitize(Q$1.URL,e)||``:Ut$2(e,`URL`)?Ie$1(e):fi$1(Yn$2(e))}function vb(){let e=w$1();return e&&e[rt$2].sanitizer}function k0(e,t){let[n,r]=O0(e);return Xp(r,t,n)}function O0(e){e=e.toLowerCase();let t=M0(e,!1);if(t[0])return t;let r=ot$2()===-1?null:tr(),o=r?.namespace;if(e===`#host`&&r?.type===2){let i=Re$1(r,w$1());if(i.tagName&&(e=i.tagName.toLowerCase()),o==null){let a=i.namespaceURI;o=a&&l0[a]}}return[o,e]}function R0$1(e,t,n){let r=e.length;for(;;){let o=e.indexOf(t,n);if(o===-1)return o;if(o===0||e.charCodeAt(o-1)<=32){let i=t.length;if(o+i===r||e.charCodeAt(o+i)<=32)return o}n=o+1}}var yb=`ng-template`;function F0(e,t,n,r){let o=0;if(r){for(;o<t.length&&typeof t[o]==`string`;o+=2)if(t[o]===`class`&&R0$1(t[o+1].toLowerCase(),n,0)!==-1)return!0}else if(Md(e))return!1;if(o=t.indexOf(1,o),o>-1){let i;for(;++o<t.length&&typeof(i=t[o])==`string`;)if(i.toLowerCase()===n)return!0}return!1}function Md(e){return e.type===4&&e.value!==yb}function L0(e,t,n){return t===(e.type===4&&!n?yb:e.value)}function P0(e,t,n){let r=4,o=e.attrs,i=o!==null?V0$1(o):0,a=!1;for(let s=0;s<t.length;s++){let c=t[s];if(typeof c==`number`){if(!a&&!it$1(r)&&!it$1(c))return!1;if(a&&it$1(c))continue;a=!1,r=c|r&1;continue}if(!a)if(r&4){if(r=2|r&1,c!==``&&!L0(e,c,n)||c===``&&t.length===1){if(it$1(r))return!1;a=!0}}else if(r&8){if(o===null||!F0(e,o,c,n)){if(it$1(r))return!1;a=!0}}else{let l=t[++s],u=j0(c,o,Md(e),n);if(u===-1){if(it$1(r))return!1;a=!0;continue}if(l!==``){let d;if(u>i?d=``:d=o[u+1].toLowerCase(),r&2&&l!==d){if(it$1(r))return!1;a=!0}}}}return it$1(r)||a}function it$1(e){return(e&1)===0}function j0(e,t,n,r){if(t===null)return-1;let o=0;if(r||!n){let i=!1;for(;o<t.length;){let a=t[o];if(a===e)return o;if(a===3||a===6)i=!0;else if(a===1||a===2){let s=t[++o];for(;typeof s==`string`;)s=t[++o];continue}else{if(a===4)break;if(a===0){o+=4;continue}}o+=i?1:2}return-1}else return H0(t,e)}function Db(e,t,n=!1){for(let r=0;r<t.length;r++)if(P0(e,t[r],n))return!0;return!1}function B0(e){let t=e.attrs;if(t!=null){let n=t.indexOf(5);if((n&1)===0)return t[n+1]}return null}function V0$1(e){for(let t=0;t<e.length;t++){let n=e[t];if(Fg(n))return t}return e.length}function H0(e,t){let n=e.indexOf(4);if(n>-1)for(n++;n<e.length;){let r=e[n];if(typeof r==`number`)return-1;if(r===t)return n;n++}return-1}function $0(e,t){e:for(let n=0;n<t.length;n++){let r=t[n];if(e.length===r.length){for(let o=0;o<e.length;o++)if(e[o]!==r[o])continue e;return!0}}return!1}function Yh(e,t){return e?`:not(`+t.trim()+`)`:t}function U0(e){let t=e[0],n=1,r=2,o=``,i=!1;for(;n<e.length;){let a=e[n];if(typeof a==`string`)if(r&2){let s=e[++n];o+=`[`+a+(s.length>0?`="`+s+`"`:``)+`]`}else r&8?o+=`.`+a:r&4&&(o+=` `+a);else o!==``&&!it$1(a)&&(t+=Yh(i,o),o=``),r=a,i=i||!it$1(r);n++}return o!==``&&(t+=Yh(i,o)),t}function z0(e){return e.map(U0).join(`,`)}function W0(e){let t=[],n=[],r=1,o=2;for(;r<e.length;){let i=e[r];if(typeof i==`string`)o===2?i!==``&&t.push(i,e[++r]):o===8&&n.push(i);else{if(!it$1(o))break;o=i}r++}return n.length&&t.push(1,...n),t}var Ne={};var wt$2=(function(e){return e[e.Important=1]=`Important`,e[e.DashCase=2]=`DashCase`,e})(wt$2||{});var G0;function Ad(e,t){return G0(e,t)}var kd=/* @__PURE__ */ new Set;typeof document<`u`&&document?.documentElement?.getAnimations;var Wu=/* @__PURE__ */ new WeakMap;function Eb(e){return e?e[ln]??e:null}var Zr=/* @__PURE__ */ new WeakSet;function q0(e,t,n){let r=Wu.get(e);if(!r||r.length===0)return;let o=t.parentNode,i=t.previousSibling,a=Eb(n);for(let s=r.length-1;s>=0;s--){let{el:c,declarationView:l}=r[s],u=c.parentNode;c===t?(r.splice(s,1),Zr.add(c),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}}))):i&&c===i?(r.splice(s,1),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}})),c.parentNode?.removeChild(c)):u&&o&&u!==o&&(a===null||l===null||a===l)&&(r.splice(s,1),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}})),c.parentNode?.removeChild(c))}}function Y0(e,t,n){let r=Eb(n),o=Wu.get(e);o?o.some(i=>i.el===t)||o.push({el:t,declarationView:r}):Wu.set(e,[{el:t,declarationView:r}])}var zs=(function(e){return e[e.CHANGE_DETECTION=0]=`CHANGE_DETECTION`,e[e.AFTER_NEXT_RENDER=1]=`AFTER_NEXT_RENDER`,e})(zs||{});var St$1=new D(``);var Zh=/* @__PURE__ */ new Set;function ct$1(e){Zh.has(e)||(Zh.add(e),performance?.mark?.(`mark_feature_usage`,{detail:{feature:e}}))}var Ws=(()=>{class e{impl=null;execute(){this.impl?.execute()}static ɵprov=L$1({token:e,providedIn:`root`,factory:()=>new e})}return e})();var Od=[0,1,2,3];var Rd=(()=>{class e{ngZone=p$1(V);scheduler=p$1(yt$4);errorHandler=p$1(Ge$2,{optional:!0});sequences=/* @__PURE__ */ new Set;deferredRegistrations=/* @__PURE__ */ new Set;executing=!1;constructor(){p$1(St$1,{optional:!0})}execute(){let n=this.sequences.size>0;n&&H$2(P.AfterRenderHooksStart),this.executing=!0;for(let r of Od)for(let o of this.sequences)if(!(o.erroredOrDestroyed||!o.hooks[r]))try{o.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let i=o.hooks[r];return i(o.pipelinedValue)},o.snapshot))}catch(i){o.erroredOrDestroyed=!0,this.errorHandler?.handleError(i)}this.executing=!1;for(let r of this.sequences)r.afterRun(),r.once&&(this.sequences.delete(r),r.destroy());for(let r of this.deferredRegistrations)this.sequences.add(r);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),n&&H$2(P.AfterRenderHooksEnd)}register(n){let{view:r}=n;r!==void 0?((r[Qn$1]??=[]).push(n),er(r),r[N$1]|=4096):this.addSequence(n)}addSequence(n){this.executing?this.deferredRegistrations.add(n):this.sequences.add(n),this.scheduler.notify(7)}unregister(n){this.executing&&this.sequences.has(n)?(n.erroredOrDestroyed=!0,n.pipelinedValue=void 0,n.once=!0):(this.sequences.delete(n),this.deferredRegistrations.delete(n))}maybeTrace(n,r){return r?r.run(zs.AFTER_NEXT_RENDER,n):n()}static ɵprov=L$1({token:e,providedIn:`root`,factory:()=>new e})}return e})();var ii=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(t,n,r,o,i,a=null){this.impl=t,this.hooks=n,this.view=r,this.once=o,this.snapshot=a,this.unregisterOnDestroy=i?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let t=this.view?.[Qn$1];t&&(this.view[Qn$1]=t.filter(n=>n!==this))}};function Fd(e,t){let n=t?.injector??p$1(Z$2);return ct$1(`NgAfterNextRender`),K0(e,n,t,!0)}function Z0(e){return e instanceof Function?[void 0,void 0,e,void 0]:[e.earlyRead,e.write,e.mixedReadWrite,e.read]}function K0(e,t,n,r){let o=t.get(Ws);o.impl??=t.get(Rd);let i=t.get(St$1,null,{optional:!0}),a=n?.manualCleanup!==!0?t.get(Ve):null,s=t.get(qr,null,{optional:!0}),c=new ii(o.impl,Z0(e),s?.view,r,a,i?.snapshot(null));return o.impl.register(c),c}var Gu=null;var _b=null;function Kh(e,t,n,r){Gu?.maybeQueueEnterAnimation(e,t,n,r)}function Qh(e,t,n,r){Gu===null?r(!1):Gu.runLeaveAnimationsWithCallback(e,t,n,r)}function Q0(e){_b?.initViewDetachAnimations(e)}function X0(e){_b?.clearViewDetachAnimations(e)}function Kr(e,t,n,r,o,i,a,s){if(o!=null){let c,l=!1;Ze$2(o)?c=o:Pt$1(o)&&(l=!0,o=o[nt$1]);let u=ve$2(o);e===0&&r!==null?(Kh(s,r,i,n),a==null?pb(t,r,u):ir(t,r,u,a||null,!0)):e===1&&r!==null?(ir(t,r,u,a||null,!0),q0(i,u,s),Zr.has(u)||Kh(s,r,i,n)):e===2?(s?.[Kp]?.leave?.has(i.index)&&Y0(i,u,s),Zr.delete(u),Qh(s,i,n,d=>{if(Zr.has(u)){Zr.delete(u);return}hb(t,u,l,d)})):e===3&&(Zr.delete(u),Qh(s,i,n,()=>{t.destroyNode(u)})),c!=null&&lS(t,e,n,c,i,r,a)}}function J0(e,t){Ib(e,t),t[nt$1]=null,t[he$2]=null}function eS(e,t,n,r,o,i){r[nt$1]=o,r[he$2]=t,qs(e,r,n,1,o,i)}function Ib(e,t){t[rt$2].changeDetectionScheduler?.notify(9),qs(e,t,t[Y$1],2,null,null)}function tS(e){let t=e[Hr];if(!t)return yu(e[E$1],e);for(;t;){let n=null;if(Pt$1(t))n=t[Hr];else{let r=t[ie$1];r&&(n=r)}if(!n){for(;t&&!t[Ye$2]&&t!==e;)Pt$1(t)&&yu(t[E$1],t),t=t[re];t===null&&(t=e),Pt$1(t)&&yu(t[E$1],t),n=t&&t[Ye$2]}t=n}}function Ld(e,t){let n=e[Jn$1],r=n.indexOf(t);n.splice(r,1)}function Gs(e,t){if(fn(t))return;let n=t[Y$1];n.destroyNode&&qs(e,t,n,3,null,null),tS(t)}function yu(e,t){if(fn(t))return;let n=I$3(null);try{t[N$1]&=-129,t[N$1]|=256,t[He$2]&&nn(t[He$2]),rS(e,t),nS(e,t),t[E$1].type===1&&t[Y$1].destroy();let r=t[un];if(r!==null&&Ze$2(t[re])){r!==t[re]&&Ld(r,t);let o=t[Dt$1];o!==null&&o.detachView(e)}Ru(t)}finally{I$3(n)}}function nS(e,t){let n=e.cleanup,r=t[Vr];if(n!==null)for(let a=0;a<n.length-1;a+=2)if(typeof n[a]==`string`){let s=n[a+3];s>=0?r[s]():r[-s].unsubscribe(),a+=2}else{let s=r[n[a+1]];n[a].call(s)}r!==null&&(t[Vr]=null);let o=t[Ot$1];if(o!==null){t[Ot$1]=null;for(let a=0;a<o.length;a++){let s=o[a];s()}}let i=t[Rt$1];if(i!==null){t[Rt$1]=null;for(let a of i)a.destroy()}}function rS(e,t){let n;if(e!=null&&(n=e.destroyHooks)!=null)for(let r=0;r<n.length;r+=2){let o=t[n[r]];if(!(o instanceof sr)){let i=n[r+1];if(Array.isArray(i))for(let a=0;a<i.length;a+=2){let s=o[i[a]],c=i[a+1];H$2(P.LifecycleHookStart,s,c);try{c.call(s)}finally{H$2(P.LifecycleHookEnd,s,c)}}else{H$2(P.LifecycleHookStart,o,i);try{i.call(o)}finally{H$2(P.LifecycleHookEnd,o,i)}}}}}function wb(e,t,n){if(t===null)throw new _(510,!1);return oS(e,t.parent,n)}function oS(e,t,n){let r=t;for(;r!==null&&r.type&168;)t=r,r=t.parent;if(r===null)return n[nt$1];if(Et$1(r)){let{encapsulation:o}=e.data[r.directiveStart+r.componentOffset];if(o===at$1.None||o===at$1.Emulated)return null}return Re$1(r,n)}function Sb(e,t,n){return aS(e,t,n)}function iS(e,t,n){return e.type&40?Re$1(e,n):null}var aS=iS;function Pd(e,t,n,r){let o=wb(e,r,t),i=t[Y$1],s=Sb(r.parent||t[he$2],r,t);if(o!=null)if(Array.isArray(n))for(let c=0;c<n.length;c++)qh(i,o,n[c],s,!1);else qh(i,o,n,s,!1)}function ti(e,t){if(t!==null){let n=t.type;if(n&3)return Re$1(t,e);if(n&4)return qu(-1,e[t.index]);if(n&8){let r=t.child;if(r!==null)return ti(e,r);{let o=e[t.index];return Ze$2(o)?qu(-1,o):ve$2(o)}}else{if(n&128)return ti(e,t.next);if(n&32)return Ad(t,e)()||ve$2(e[t.index]);{let r=Cb(e,t);if(r!==null){if(Array.isArray(r))return r[0];return ti(Ft$1(e[be$1]),r)}else return ti(e,t.next)}}}return null}function Cb(e,t){if(t!==null){let r=e[be$1][he$2],o=t.projection;return r.projection[o]}return null}function qu(e,t){let n=ie$1+e+1;if(n<t.length){let r=t[n],o=r[E$1].firstChild;if(o!==null)return ti(r,o)}return t[Xn$2]}function jd(e,t,n,r,o,i,a){for(;n!=null;){let s=r[xe$1];if(n.type===128){n=n.next;continue}let c=r[n.index],l=n.type;if(a&&t===0&&(c&&eo(ve$2(c),r),n.flags|=2),!Hs(n))if(l&8)jd(e,t,n.child,r,o,i,!1),Kr(t,e,s,o,c,n,i,r);else if(l&32){let u=Ad(n,r),d;for(;d=u();)Kr(t,e,s,o,d,n,i,r);Kr(t,e,s,o,c,n,i,r)}else l&16?xb(e,t,r,n,o,i):Kr(t,e,s,o,c,n,i,r);n=a?n.projectionNext:n.next}}function qs(e,t,n,r,o,i){e.type===3?sS(n,r,t,o,i):jd(n,r,e.firstChild,t,o,i,!1)}function sS(e,t,n,r,o){let a=n[E$1].firstChild,s=a.next,c=ve$2(n[a.index]),l=ve$2(n[s.index]),u=s.index+1,d=n[u];if(t===1||t===0)r!==null&&(d&&d.hasChildNodes()?ir(e,r,d,o,!0):(ir(e,r,c,o,!0),ir(e,r,l,o,!0)));else if(t===2){if(d||(d=document.createDocumentFragment(),n[u]=d),c&&c.parentNode===d)return;let m=c;for(;m!==null;){let f=m.nextSibling;if(d.appendChild(m),m===l)break;m=f}}}function cS(e,t,n){let r=t[Y$1];xb(r,0,t,n,wb(e,n,t),Sb(n.parent||t[he$2],n,t))}function xb(e,t,n,r,o,i){let a=n[be$1],c=a[he$2].projection[r.projection];if(Array.isArray(c))for(let l=0;l<c.length;l++){let u=c[l];Kr(t,e,n[xe$1],o,u,r,i,n)}else{let l=c,u=a[re];Zg(r)&&(l.flags|=128),jd(e,t,l,u,o,i,!0)}}function lS(e,t,n,r,o,i,a){let s=r[Xn$2];if(s!==ve$2(r)&&Kr(t,e,n,i,s,o,a),(r[N$1]&4)===0)for(let l=ie$1;l<r.length;l++){let u=r[l];qs(u[E$1],u,e,t,i,s)}}function uS(e,t,n,r,o){if(t)o?e.addClass(n,r):e.removeClass(n,r);else{let i=r.indexOf(`-`)===-1?void 0:wt$2.DashCase;o==null?e.removeStyle(n,r,i):(typeof o==`string`&&o.endsWith(`!important`)&&(o=o.slice(0,-10),i|=wt$2.Important),e.setStyle(n,r,o,i))}}function Bd(e,t,n,r,o,i,a,s,c,l,u){let d=W$1+r,m=d+o,f=dS(d,m),h=typeof l==`function`?l():l;return f[E$1]={type:e,blueprint:f,template:n,queries:null,viewQuery:s,declTNode:t,data:f.slice().fill(null,d),bindingStartIndex:d,expandoStartIndex:m,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof i==`function`?i():i,pipeRegistry:typeof a==`function`?a():a,firstChild:null,schemas:c,consts:h,incompleteFirstPass:!1,ssrId:u}}function dS(e,t){let n=[];for(let r=0;r<t;r++)n.push(r<e?null:Ne);return n}function fS(e){let t=e.tView;return t===null||t.incompleteFirstPass?e.tView=Bd(1,null,e.template,e.decls,e.vars,e.directiveDefs,e.pipeDefs,e.viewQuery,e.schemas,e.consts,e.id):t}function Vd(e,t,n,r,o,i,a,s,c,l,u){let d=t.blueprint.slice();return d[nt$1]=o,d[N$1]=r|1228,(l!==null||e&&e[N$1]&2048)&&(d[N$1]|=2048),Xl(d),d[re]=d[ln]=e,d[oe$2]=n,d[rt$2]=a||e&&e[rt$2],d[Y$1]=s||e&&e[Y$1],d[xe$1]=c||e&&e[xe$1]||null,d[he$2]=i,d[Go]=r0(),d[Zn$1]=u,d[Yl]=l,d[be$1]=t.type==2?e[be$1]:d,d}function mS(e,t,n){let r=Re$1(t,e),o=fS(n),i=e[rt$2].rendererFactory,a=Hd(e,Vd(e,o,null,Nb(n),r,t,null,i.createRenderer(r,n),null,null,null));return e[t.index]=a}function Nb(e){let t=16;return e.onPush&&(t=64),t}function Tb(e,t,n,r){if(n===0)return-1;let o=t.length;for(let i=0;i<n;i++)t.push(r),e.blueprint.push(r),e.data.push(null);return o}function Hd(e,t){return e[Hr]?e[ql][Ye$2]=t:e[Hr]=t,e[ql]=t,t}function pi(e=1){Mb(G$1(),w$1(),ot$2()+e,!1)}function Mb(e,t,n,r){if(!r)if((t[N$1]&3)===3){let i=e.preOrderCheckHooks;i!==null&&Es(t,i,n)}else{let i=e.preOrderHooks;i!==null&&_s(t,i,0,n)}pn(n)}var hi=(function(e){return e[e.None=0]=`None`,e[e.SignalBased=1]=`SignalBased`,e[e.HasDecoratorInputTransform=2]=`HasDecoratorInputTransform`,e})(hi||{});function lr(e,t,n,r){let o=I$3(null);try{let[i,a,s]=e.inputs[n],c=null;(a&hi.SignalBased)!==0&&(c=t[i][le$2]),c!==null&&c.transformFn!==void 0?r=c.transformFn(r):s!==null&&(r=s.call(t,r)),e.setInput!==null?e.setInput(t,c,r,n,i):Mg(t,c,i,r)}finally{I$3(o)}}function Ab(e,t,n,r,o){let i=ot$2(),a=r&2;try{pn(-1),a&&t.length>W$1&&Mb(e,t,W$1,!1);H$2(a?P.TemplateUpdateStart:P.TemplateCreateStart,o,n),n(r,o)}finally{pn(i);H$2(a?P.TemplateUpdateEnd:P.TemplateCreateEnd,o,n)}}function Ys(e,t,n){yS(e,t,n),(n.flags&64)===64&&DS(e,t,n)}function gi$1(e,t,n=Re$1){let r=t.localNames;if(r!==null){let o=t.index+1;for(let i=0;i<r.length;i+=2){let a=r[i+1],s=a===-1?n(t,e):e[a];e[o++]=s}}}function pS(e,t,n,r){let i=r.get(nb,tb)||n===at$1.ShadowDom||n===at$1.ExperimentalIsolatedShadowDom;return e.selectRootElement(t,i)}function bS(e){return e===`class`?`className`:e===`for`?`htmlFor`:e===`formaction`?`formAction`:e===`innerHtml`?`innerHTML`:e===`readonly`?`readOnly`:e===`tabindex`?`tabIndex`:e}function vS(e,t,n,r,o,i){let a=t[E$1];if(Zs(e,a,t,n,r)){Et$1(e)&&Rb(t,e.index);return}e.type&3&&(n=bS(n)),kb(e,t,n,r,o,i)}function kb(e,t,n,r,o,i){if(e.type&3){let a=Re$1(e,t);r=i!=null?i(r,e.value||``,n):r,r=Ob(n,a,r),o.setProperty(a,n,r)}else e.type&12}function Ob(e,t,n,r=!1){return e===`src`&&(t.tagName===`IMG`||t.tagName===`VIDEO`)?n==null?r?n:``:Ie$1(n):n}function Rb(e,t){let n=Ke$2(t,e);n[N$1]&16||(n[N$1]|=64)}function yS(e,t,n){let r=n.directiveStart,o=n.directiveEnd;Et$1(n)&&mS(t,n,e.data[r+n.componentOffset]),e.firstCreatePass||Ms(n,t);let i=n.initialInputs;for(let a=r;a<o;a++){let s=e.data[a],c=oi$1(t,e,a,n);if(eo(c,t),i!==null&&IS(t,a-r,c,s,n,i),_t$4(s)){let l=Ke$2(n.index,t);l[oe$2]=oi$1(t,e,a,n)}}}function DS(e,t,n){let r=n.directiveStart,o=n.directiveEnd,i=n.index,a=mh();try{pn(i);for(let s=r;s<o;s++){let c=e.data[s],l=t[s];as(s),(c.hostBindings!==null||c.hostVars!==0||c.hostAttrs!==null)&&ES(c,l)}}finally{pn(-1),as(a)}}function ES(e,t){e.hostBindings!==null&&e.hostBindings(1,t)}function $d(e,t){let n=e.directiveRegistry,r=null;if(n)for(let o=0;o<n.length;o++){let i=n[o];Db(t,i.selectors,!1)&&(r??=[],_t$4(i)?r.unshift(i):r.push(i))}return r}function _S(e,t,n,r,o,i){let a=Re$1(e,t);r=Ob(n,a,r,!0),gb(t[Y$1],a,i,e.value,n,r,o)}function IS(e,t,n,r,o,i){let a=i[t];if(a!==null)for(let s=0;s<a.length;s+=2){let c=a[s],l=a[s+1];lr(r,n,c,l)}}function Ud(e,t,n,r,o){let i=W$1+n,a=t[E$1],s=o(a,t,e,r,n);t[i]=s,Gr(e,!0);let c=e.type===2;return c?(bb(t[Y$1],s,e),(rh()===0||Ur(e))&&eo(s,t),oh()):eo(s,t),us()&&(!c||!Hs(e))&&Pd(a,t,s,e),e}function zd(e){let t=e;return su()?cu():(t=t.parent,Gr(t,!1)),t}function Wd(e,t){let n=e[xe$1];if(!n)return;let r;try{r=n.get(jt$2,null)}catch(o){r=null}r?.(t)}function Zs(e,t,n,r,o){let i=e.inputs?.[r],a=e.hostDirectiveInputs?.[r],s=!1;if(a)for(let c=0;c<a.length;c+=2){let l=a[c],u=a[c+1],d=t.data[l];lr(d,n[l],u,o),s=!0}if(i)for(let c of i){let l=n[c],u=t.data[c];lr(u,l,r,o),s=!0}return s}function wS(e,t,n,r,o,i){let a=null,s=null,c=null,l=!1,u=e.directiveToIndex.get(r.type);if(typeof u==`number`?a=u:[a,s,c]=u,s!==null&&c!==null&&e.hostDirectiveInputs&&Object.hasOwn(e.hostDirectiveInputs,o)){let d=e.hostDirectiveInputs[o];for(let m=0;m<d.length;m+=2){let f=d[m];if(f>=s&&f<=c){let h=t.data[f],g=d[m+1];lr(h,n[f],g,i),l=!0}else if(f>c)break}}return a!==null&&Object.hasOwn(r.inputs,o)&&(lr(r,n[a],o,i),l=!0),l}function SS(e,t){let n=Ke$2(t,e),r=n[E$1];CS(r,n);let o=n[nt$1];o!==null&&n[Zn$1]===null&&(n[Zn$1]=ib(o,n[xe$1])),H$2(P.ComponentStart);try{Gd(r,n,n[oe$2])}finally{H$2(P.ComponentEnd,n[oe$2])}}function CS(e,t){for(let n=t.length;n<e.blueprint.length;n++)t.push(e.blueprint[n])}function Gd(e,t,n){cs(t);try{let r=e.viewQuery;r!==null&&Lu(1,r,n);let o=e.template;o!==null&&Ab(e,t,o,1,n),e.firstCreatePass&&(e.firstCreatePass=!1),t[Dt$1]?.finishViewCreation(e),e.staticContentQueries&&ab(e,t),e.staticViewQueries&&Lu(2,e.viewQuery,n);let i=e.components;i!==null&&xS(t,i)}catch(r){throw e.firstCreatePass&&(e.incompleteFirstPass=!0,e.firstCreatePass=!1),r}finally{t[N$1]&=-5,ls()}}function xS(e,t){for(let n=0;n<t.length;n++)SS(e,t[n])}function co(e,t,n,r){let o=I$3(null);try{let i=t.tView,a=Vd(e,i,n,16,null,t,null,null,r?.injector??null,r?.embeddedViewInjector??null,r?.dehydratedView??null);a[un]=e[t.index];let c=e[Dt$1];return c!==null&&(a[Dt$1]=c.createEmbeddedView(i)),Gd(i,a,n),a}finally{I$3(o)}}function ur(e,t){return!t||t.firstChild===null||Zg(e)}function ai(e,t,n,r,o=!1){if(e.type===3){let i=e.firstChild,a=i.next,s=ve$2(t[i.index]),c=ve$2(t[a.index]),l=s;for(;l!==null&&(r.push(l),l!==c);)l=l.nextSibling;return r}for(;n!==null;){if(n.type===128){n=o?n.projectionNext:n.next;continue}let i=t[n.index];if(i!==null)if(Ze$2(i)){let s=i[Xn$2];s!==i[nt$1]&&r.push(ve$2(i)),i[N$1]&4||Fb(i,r),r.push(s)}else r.push(ve$2(i));let a=n.type;if(a&8)ai(e,t,n.child,r);else if(a&32){let s=Ad(n,t),c;for(;c=s();)r.push(c)}else if(a&16){let s=Cb(t,n);if(Array.isArray(s))r.push(...s);else{let c=Ft$1(t[be$1]);ai(c[E$1],c,s,r,!0)}}n=o?n.projectionNext:n.next}return r}function Fb(e,t){for(let n=ie$1;n<e.length;n++){let r=e[n],o=r[E$1].firstChild;o!==null&&ai(r[E$1],r,o,t)}}function Lb(e){if(e[Qn$1]!==null){for(let t of e[Qn$1])t.impl.addSequence(t);e[Qn$1].length=0}}var Pb=[];function NS(e){return e[He$2]??TS(e)}function TS(e){let t=Pb.pop()??Object.create(AS);return t.lView=e,t}function MS(e){e.lView[He$2]!==e&&(e.lView=null,Pb.push(e))}var AS=se$3(R$1({},Vn$1),{consumerIsAlwaysLive:!0,kind:`template`,consumerMarkedDirty:e=>{er(e.lView)},consumerOnSignalRead(){this.lView[He$2]=this}});function kS(e){let t=e[He$2]??Object.create(OS);return t.lView=e,t}var OS=se$3(R$1({},Vn$1),{consumerIsAlwaysLive:!0,kind:`template`,consumerMarkedDirty:e=>{let t=Ft$1(e.lView);for(;t&&!jb(t[E$1]);)t=Ft$1(t);t&&ns(t)},consumerOnSignalRead(){this.lView[He$2]=this}});function jb(e){return e.type!==2}function Bb(e){if(e[Rt$1]===null)return;let t=!0;for(;t;){let n=!1;for(let r of e[Rt$1])if(r.dirty&&(n=!0,r.zone===null||Zone.current===r.zone?r.run():r.zone.run(()=>r.run()),e[Rt$1]===null))return;t=n&&!!(e[N$1]&4096)}}var RS=100;function Vb(e,t=0){let r=e[rt$2].rendererFactory;r.begin?.();try{FS(e,t)}finally{r.end?.()}}function FS(e,t){let n=lu();try{Bo(!0),Yu(e,t);let r=0;for(;Yo(e);){if(r===RS)throw new _(103,!1);r++,Yu(e,1)}}finally{Bo(n)}}function LS(e,t,n,r){if(fn(t))return;let o=t[N$1],i=!1;cs(t);let s=!0,c=null,l=null;jb(e)?(l=NS(t),c=tn(l)):Aa$2()===null?(s=!1,l=kS(t),c=tn(l)):t[He$2]&&(nn(t[He$2]),t[He$2]=null);try{Xl(t),uh(e.bindingStartIndex),n!==null&&Ab(e,t,n,2,r);let u=(o&3)===3;if(u){let f=e.preOrderCheckHooks;f!==null&&Es(t,f,null)}else{let f=e.preOrderHooks;f!==null&&_s(t,f,0,null),bu(t,0)}if(PS(t),Bb(t),$b(t,0),e.contentQueries!==null&&ab(e,t),true)if(u){let f=e.contentCheckHooks;f!==null&&Es(t,f)}else{let f=e.contentHooks;f!==null&&_s(t,f,1),bu(t,1)}BS(e,t);let d=e.components;d!==null&&zb(t,d,0);let m=e.viewQuery;if(m!==null&&Lu(2,m,r),true)if(u){let f=e.viewCheckHooks;f!==null&&Es(t,f)}else{let f=e.viewHooks;f!==null&&_s(t,f,2),bu(t,2)}if(e.firstUpdatePass===!0&&(e.firstUpdatePass=!1),t[Xa$1]){for(let f of t[Xa$1])f();t[Xa$1]=null}Lb(t),t[N$1]&=-73}catch(u){Hb(t,u,i)}finally{l!==null&&(Hn$1(l,c),s&&MS(l)),ls()}}function Hb(e,t,n){let r=!1,o=t,i=e,a=I$3(null);try{for(;i!==null;){if(Ze$2(i)){i=i[re];continue}let s=i[$r];if(s)try{let c=e[be$1][oe$2],u={declarationInstance:c,declarationType:c?.constructor,caughtBy:s},d=I$3(null);try{s(Nh(o),u)}finally{I$3(d)}r=!0;break}catch(c){o=c}i=i[re]}}finally{I$3(a)}if(!r)throw n||er(e),o}function $b(e,t){for(let n=Qg(e);n!==null;n=Xg(n))for(let r=ie$1;r<n.length;r++){let o=n[r];Ub(o,t)}}function PS(e){for(let t=Qg(e);t!==null;t=Xg(t)){if(!(t[N$1]&2))continue;let n=t[Jn$1];for(let r=0;r<n.length;r++){let o=n[r];ns(o)}}}function jS(e,t,n){H$2(P.ComponentStart);let r=Ke$2(t,e);try{Ub(r,n)}finally{H$2(P.ComponentEnd,r[oe$2])}}function Ub(e,t){ts(e)&&Yu(e,t)}function Yu(e,t){let r=e[E$1],o=e[N$1],i=e[He$2],a=!!(t===0&&o&16);if(a||=!!(o&64&&t===0),a||=!!(o&1024),a||=!!(i?.dirty&&Mr(i)),a||=!1,i&&(i.dirty=!1),e[N$1]&=-5121,a)LS(r,e,r.template,e[oe$2]);else if(o&4096){let s=I$3(null);try{try{Bb(e)}catch(l){Hb(e,l,!1)}$b(e,1);let c=r.components;c!==null&&zb(e,c,1),Lb(e)}finally{I$3(s)}}}function zb(e,t,n){for(let r=0;r<t.length;r++)jS(e,t[r],n)}function BS(e,t){let n=e.hostBindingOpCodes;if(n!==null)try{for(let r=0;r<n.length;r++){let o=n[r];if(o<0)pn(~o);else{let i=o,a=n[++r],s=n[++r];fh(a,i);let c=t[i];H$2(P.HostBindingsUpdateStart,c);try{s(2,c)}finally{H$2(P.HostBindingsUpdateEnd,c)}}}}finally{pn(-1)}}function qd(e,t){let n=lu()?64:1088;for(e[rt$2].changeDetectionScheduler?.notify(t);e;){e[N$1]|=n;let r=Ft$1(e);if(zr(e)&&!r)return e;e=r}return null}function Wb(e,t,n,r){return[e,!0,0,t,null,r,null,n,null,null]}function Gb(e,t){let n=ie$1+t;if(n<e.length)return e[n]}function lo(e,t,n,r=!0){let o=t[E$1];if(VS(o,t,e,n),r){let a=qu(n,e),s=t[Y$1],c=s.parentNode(e[Xn$2]);c!==null&&eS(o,e[he$2],s,t,c,a)}let i=t[Zn$1];i!==null&&i.firstChild!==null&&(i.firstChild=null)}function Yd(e,t){let n=si$1(e,t);return n!==void 0&&Gs(n[E$1],n),n}function si$1(e,t){if(e.length<=ie$1)return;let n=ie$1+t,r=e[n];if(r){let o=r[un];o!==null&&o!==e&&Ld(o,r),t>0&&(e[n-1][Ye$2]=r[Ye$2]);let i=Uo(e,ie$1+t);J0(r[E$1],r);let a=i[Dt$1];a!==null&&a.detachView(i[E$1]),r[re]=null,r[Ye$2]=null,r[N$1]&=-129}return r}function VS(e,t,n,r){let o=ie$1+r,i=n.length;r>0&&(n[o-1][Ye$2]=t),r<i-ie$1?(t[Ye$2]=n[o],$l(n,ie$1+r,t)):(n.push(t),t[Ye$2]=null),t[re]=n;let a=t[un];a!==null&&n!==a&&qb(a,t);let s=t[Dt$1];s!==null&&s.insertView(e),rs(t),t[N$1]|=128}function qb(e,t){let n=e[Jn$1],r=t[re];if(Pt$1(r))e[N$1]|=2;else{let o=r[re][be$1];t[be$1]!==o&&(e[N$1]|=2)}n===null?e[Jn$1]=[t]:n.push(t)}var bn=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let t=this._lView,n=t[E$1];return ai(n,t,n.firstChild,[])}constructor(t,n){this._lView=t,this._cdRefInjectingView=n}get context(){return this._lView[oe$2]}set context(t){this._lView[oe$2]=t}get destroyed(){return fn(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let t=this._lView[re];if(Ze$2(t)){let n=t[qo$1],r=n?n.indexOf(this):-1;r>-1&&(si$1(t,r),Uo(n,r))}this._attachedToViewContainer=!1}Gs(this._lView[E$1],this._lView)}onDestroy(t){Zo(this._lView,t)}markForCheck(){qd(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[N$1]&=-129}reattach(){rs(this._lView),this._lView[N$1]|=128}detectChanges(){this._lView[N$1]|=1024,Vb(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new _(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let t=zr(this._lView),n=this._lView[un];n!==null&&!t&&Ld(n,this._lView),Ib(this._lView[E$1],this._lView)}attachToAppRef(t){if(this._attachedToViewContainer)throw new _(902,!1);this._appRef=t;let n=zr(this._lView),r=this._lView[un];r!==null&&!n&&qb(r,this._lView),rs(this._lView)}};var to=(()=>{class e{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=HS;constructor(n,r,o){this._declarationLView=n,this._declarationTContainer=r,this.elementRef=o}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(n,r){return this.createEmbeddedViewImpl(n,r)}createEmbeddedViewImpl(n,r,o){return new bn(co(this._declarationLView,this._declarationTContainer,n,{embeddedViewInjector:r,dehydratedView:o}))}}return e})();function HS(){return Ks(ce$4(),w$1())}function Ks(e,t){return e.type&4?new to(t,e,so(e,t)):null}function uo(e,t,n,r,o){let i=e.data[t];if(i===null)i=$S(e,t,n,r,o),dh()&&(i.flags|=32);else if(i.type&64){i.type=n,i.value=r,i.attrs=o;let a=sh();i.injectorIndex=a===null?-1:a.injectorIndex}return Gr(i,!0),i}function $S(e,t,n,r,o){let i=au(),a=su(),s=a?i:i&&i.parent,c=e.data[t]=zS(e,s,n,t,r,o);return US(e,c,i,a),c}function US(e,t,n,r){e.firstChild===null&&(e.firstChild=t),n!==null&&(r?n.child==null&&t.parent!==null&&(n.child=t):n.next===null&&(n.next=t,t.prev=n))}function zS(e,t,n,r,o,i){let a=t?t.injectorIndex:-1,s=0;return ru()&&(s|=128),{type:n,index:r,insertBeforeIndex:null,injectorIndex:a,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:s,providerIndexes:0,value:o,namespace:fu(),attrs:i,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:t,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function WS(e){let t=e[dn]??[],r=e[re][Y$1],o=[];for(let i of t)i.data[Dd]!==void 0?o.push(i):GS(i,r);e[dn]=o}function GS(e,t){let n=0,r=e.firstChild;if(r){let o=e.data[eb];for(;n<o;){let i=qg(r);hb(t,r,!1),r=i,n++}}}var qS=()=>null;var YS=()=>null;function As(e,t){return qS(e,t)}function Yb(e,t,n){return YS(e,t,n)}var Zb=class{};var st$1=class{};var vn$1=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>ZS()};function ZS(){let e=w$1(),n=Ke$2(ce$4().index,e);return(Pt$1(n)?n:e)[Y$1]}var Kb=(()=>{class e{static ɵprov=L$1({token:e,providedIn:`root`,factory:()=>null})}return e})();function Qb(e){return e.debugInfo?.className||e.type.name||null}var ws={};var ar=class{injector;parentInjector;constructor(t,n){this.injector=t,this.parentInjector=n}get(t,n,r){let o=this.injector.get(t,ws,r);return o!==ws||n===ws?o:this.parentInjector.get(t,n,r)}};function Zd(e){return Jb(e)?Array.isArray(e)||!(e instanceof Map)&&Symbol.iterator in e:!1}function Xb(e,t){if(Array.isArray(e))for(let n=0;n<e.length;n++)t(e[n]);else{let n=e[Symbol.iterator](),r;for(;!(r=n.next()).done;)t(r.value)}}function Jb(e){return e!==null&&(typeof e==`function`||typeof e==`object`)}function Kd(e,t,n){return e[t]=n}function KS(e,t){return e[t]}function Qe$2(e,t,n){if(n===Ne)return!1;let r=e[t];return Object.is(r,n)?!1:(e[t]=n,!0)}function ev(e,t,n,r){let o=Qe$2(e,t,n);return Qe$2(e,t+1,r)||o}function Xr(e,t,n){return function r(o){let i=r.__ngNativeEl__;i!==void 0&&i0(o,i);qd(Et$1(e)?Ke$2(e.index,t):t,5);let s=t[oe$2],c=Jh(t,s,n,o),l=r.__ngNextListenerFn__;for(;l;)c=Jh(t,s,l,o)&&c,l=l.__ngNextListenerFn__;return c}}function Jh(e,t,n,r){let o=I$3(null);try{return H$2(P.OutputStart,t,n),n(r)!==!1}catch(i){return Wd(e,i),!1}finally{H$2(P.OutputEnd,t,n),I$3(o)}}function tv(e,t,n,r,o,i,a,s){let c=Ur(e),l=!1,u=null;if(!r&&c&&(u=XS(t,n,i,e.index)),u!==null){let d=u.__ngLastListenerFn__||u;d.__ngNextListenerFn__=a,u.__ngLastListenerFn__=a,l=!0}else{let d=Re$1(e,n),m=r?r(d):d;r||(s.__ngNativeEl__=d);let f=o.listen(m,i,s);if(!QS(i))nv(r?g=>r(ve$2(g[e.index])):e.index,t,n,i,s,f,!1)}return l}function QS(e){return e.startsWith(`animation`)||e.startsWith(`transition`)}function XS(e,t,n,r){let o=e.cleanup;if(o!=null)for(let i=0;i<o.length-1;i+=2){let a=o[i];if(a===n&&o[i+1]===r){let s=t[Vr],c=o[i+2];return s&&s.length>c?s[c]:null}typeof a==`string`&&(i+=2)}return null}function nv(e,t,n,r,o,i,a){let s=t.firstCreatePass?tu(t):null,c=eu(n),l=c.length;c.push(o,i),s&&s.push(r,e,l,(l+1)*(a?-1:1))}function eg(e,t,n,r,o){let i=null,a=null,s=null,c=!1,l=e.directiveToIndex.get(n.type);if(typeof l==`number`?i=l:[i,a,s]=l,a!==null&&s!==null&&e.hostDirectiveOutputs&&Object.hasOwn(e.hostDirectiveOutputs,r)){let u=e.hostDirectiveOutputs[r];for(let d=0;d<u.length;d+=2){let m=u[d];if(m>=a&&m<=s)c=!0,ks(e,t,m,u[d+1],r,o);else if(m>s)break}}return Object.hasOwn(n.outputs,r)&&(c=!0,ks(e,t,i,r,r,o)),c}function ks(e,t,n,r,o,i){let a=t[n],s=t[E$1],d=a[s.data[n].outputs[r]].subscribe(i);nv(e.index,s,t,o,i,d,!0)}function JS(){eC()}function eC(){let e=w$1(),t=G$1(),n=ce$4();if(t.firstCreatePass&&rC(t,n),n.controlDirectiveIndex===-1)return;ct$1(`NgSignalForms`);let r=e[n.controlDirectiveIndex];t.data[n.controlDirectiveIndex].controlDef.create(r,new Os(e,t,n))}function tC(){nC()}function nC(){let e=w$1(),t=G$1(),n=tr();if(n.controlDirectiveIndex===-1)return;let r=t.data[n.controlDirectiveIndex].controlDef,o=e[n.controlDirectiveIndex];r.update(o,new Os(e,t,n))}var Os=class{lView;tView;tNode;hasPassThrough;constructor(t,n,r){this.lView=t,this.tView=n,this.tNode=r,this.hasPassThrough=!!(r.flags&4096)}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return Re$1(this.tNode,this.lView)}get descriptor(){return`<${this.tNode.value}>`}listenToCustomControlOutput(t,n){let r=this.tView.data[this.tNode.customControlIndex];eg(this.tNode,this.lView,r,t,Xr(this.tNode,this.lView,n))}listenToCustomControlModel(t){let n=this.tNode.flags&1024?`valueChange`:`checkedChange`,r=this.tView.data[this.tNode.customControlIndex];eg(this.tNode,this.lView,r,n,Xr(this.tNode,this.lView,t))}setInputOnDirectives(t,n,r){let o=this.tNode.inputs?.[t],i=this.tNode.hostDirectiveInputs?.[t];if(!o&&!i)return!1;let a=!1;if(o)for(let s of o){if(s===this.tNode.controlDirectiveIndex)continue;let c=this.lView[s],l=this.tView.data[s];(!r||r(ng(c,l,t),c))&&(lr(l,c,t,n),a=!0)}if(i)for(let s=0;s<i.length;s+=2){let c=i[s];if(c===this.tNode.controlDirectiveIndex)continue;let l=this.lView[c],u=i[s+1],d=this.tView.data[c];(!r||r(ng(l,d,t),l))&&(lr(d,l,u,n),a=!0)}return a}setCustomControlModelInput(t){let n=this.tView.data[this.tNode.customControlIndex],r=this.tNode.flags&1024?`value`:`checked`;wS(this.tNode,this.tView,this.lView,n,r,t)}customControlHasInput(t){if(this.tNode.customControlIndex===-1)return!1;let n=this.tView.data[this.tNode.customControlIndex];return(n.signalFormsInputPresence??=this._buildCustomControlInputCache(n))[t]===!0}_buildCustomControlInputCache(t){let n={};for(let r in t.inputs)n[r]=!0;if(t.hostDirectives!==null){let r=[...t.hostDirectives];for(;r.length>0;){let o=r.shift();if(typeof o!=`function`){for(let a in o.inputs)n[o.inputs[a]]=!0;let i=tg(o.directive);i!==null&&r.push(...i);continue}for(let i of o()){if(typeof i==`function`)continue;if(i.inputs)for(let s=0;s<i.inputs.length;s+=2){let c=i.inputs[s+1]||i.inputs[s];n[c]=!0}let a=tg(i.directive);a!==null&&r.push(...a)}}}return n}};function tg(e){return typeof e==`function`&&`ɵdir`in e?e.ɵdir.hostDirectives??null:null}function ng(e,t,n){if(!t.inputs||!Object.hasOwn(t.inputs,n))return;let[r,o]=t.inputs[n];if((o&hi.SignalBased)!==0){let a=e[r][le$2];return a.value===io?void 0:a.value}return e[r]}function rC(e,t,n){for(let o=t.directiveStart;o<t.directiveEnd;o++)if(e.data[o].controlDef){t.controlDirectiveIndex=o;break}if(t.controlDirectiveIndex===-1)return;let r=e.data[t.controlDirectiveIndex].controlDef;if(r.passThroughInput&&(t.inputs?.[r.passThroughInput]?.length??0)>1){t.flags|=4096;return}oC(e,t)}function oC(e,t){for(let n=t.directiveStart;n<t.directiveEnd;n++){let r=e.data[n];if(!(t.directiveToIndex&&!t.directiveToIndex.has(r.type))){if(rg(r,`value`)){t.flags|=1024,t.customControlIndex=n;return}if(rg(r,`checked`)){t.flags|=2048,t.customControlIndex=n;return}}}if(t.hostDirectiveInputs!==null&&t.hostDirectiveOutputs!==null&&t.directiveToIndex!==null){let n=(r,o)=>{let i=t.hostDirectiveInputs[r],a=t.hostDirectiveOutputs[r+`Change`];if(!i||!a)return!1;for(let s=0;s<i.length;s+=2){let c=i[s];for(let l=0;l<a.length;l+=2)if(c===a[l])for(let d of t.directiveToIndex.values()){if(!Array.isArray(d))continue;let[m,f,h]=d;if(c>=f&&c<=h)return t.flags|=o,t.customControlIndex=m,!0}}return!1};if(n(`value`,1024)||n(`checked`,2048))return}}function rg(e,t){return iC(e,t)&&aC(e,t+`Change`)}function iC(e,t){return t in e.inputs}function aC(e,t){return t in e.outputs}var Zu=Symbol(`BINDING`);var mr=new D(``);function Rs(e,t,n){let r=n?e.styles:null,o=n?e.classes:null,i=0;if(t!==null)for(let a=0;a<t.length;a++){let s=t[a];if(typeof s==`number`)i=s;else if(i==1)o=$a$1(o,s);else if(i==2){let c=s,l=t[++a];r=$a$1(r,c+`: `+l+`;`)}}n?e.styles=r:e.stylesWithoutHost=r,n?e.classes=o:e.classesWithoutHost=o}function lt$1(e,t=0){let n=w$1();if(n===null)return F$1(e,t);return $g(ce$4(),n,fe$2(e),t)}function sC(){throw new Error(`invalid`)}function rv(e,t,n,r,o){let i=r===null?null:{"":-1},a=o(e,n);if(a!==null){let s=a,c=null,l=null;for(let u of a)if(u.resolveHostDirectives!==null){[s,c,l]=u.resolveHostDirectives(a);break}uC(e,t,n,s,i,c,l)}i!==null&&r!==null&&cC(n,r,i)}function cC(e,t,n){let r=e.localNames=[];for(let o=0;o<t.length;o+=2){let i=n[t[o+1]];if(i==null)throw new _(-301,!1);r.push(t[o],i)}}function lC(e,t,n){t.componentOffset=n,(e.components??=[]).push(t.index)}function uC(e,t,n,r,o,i,a){let s=r.length,c=null;for(let m=0;m<s;m++){let f=r[m];c===null&&_t$4(f)&&(c=f,lC(e,n,m)),Au(Ms(n,t),e,f.type)}gC(n,e.data.length,s),c?.viewProvidersResolver&&c.viewProvidersResolver(c);for(let m=0;m<s;m++){let f=r[m];f.providersResolver&&f.providersResolver(f)}let l=!1,u=!1,d=Tb(e,t,s,null);s>0&&(n.directiveToIndex=/* @__PURE__ */ new Map);for(let m=0;m<s;m++){let f=r[m];if(n.mergedAttrs=Jr(n.mergedAttrs,f.hostAttrs),fC(e,n,t,d,f),hC(d,f,o),a!==null&&a.has(f)){let[g,v]=a.get(f);n.directiveToIndex.set(f.type,[d,g+n.directiveStart,v+n.directiveStart])}else(i===null||!i.has(f))&&n.directiveToIndex.set(f.type,d);f.contentQueries!==null&&(n.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(n.flags|=64);let h=f.type.prototype;!l&&(h.ngOnChanges||h.ngOnInit||h.ngDoCheck)&&((e.preOrderHooks??=[]).push(n.index),l=!0),!u&&(h.ngOnChanges||h.ngDoCheck)&&((e.preOrderCheckHooks??=[]).push(n.index),u=!0),d++}dC(e,n,i)}function dC(e,t,n){for(let r=t.directiveStart;r<t.directiveEnd;r++){let o=e.data[r];if(n===null||!n.has(o))og(0,t,o,r),og(1,t,o,r),ag(t,r,!1);else{let i=n.get(o);ig(0,t,i,r),ig(1,t,i,r),ag(t,r,!0)}}}function og(e,t,n,r){let o=e===0?n.inputs:n.outputs;for(let i in o)if(Object.hasOwn(o,i)){let a;e===0?(a=t.inputs??={},ov(t,i)):a=t.outputs??={},a[i]??=[],a[i].push(r)}}function ig(e,t,n,r){let o=e===0?n.inputs:n.outputs;for(let i in o)if(Object.hasOwn(o,i)){let a=o[i],s;e===0?(s=t.hostDirectiveInputs??={},ov(t,a)):s=t.hostDirectiveOutputs??={},s[a]??=[],s[a].push(r,i)}}function ov(e,t){t===`class`?e.flags|=8:t===`style`&&(e.flags|=16)}function ag(e,t,n){let{attrs:r,inputs:o,hostDirectiveInputs:i}=e;if(r===null||!n&&o===null||n&&i===null||Md(e)){e.initialInputs??=[],e.initialInputs.push(null);return}let a=null,s=0;for(;s<r.length;){let c=r[s];if(c===0){s+=4;continue}else if(c===5){s+=2;continue}else if(typeof c==`number`)break;if(!n&&Object.hasOwn(o,c)){let l=o[c];for(let u of l)if(u===t){a??=[],a.push(c,r[s+1]);break}}else if(n&&Object.hasOwn(i,c)){let l=i[c];for(let u=0;u<l.length;u+=2)if(l[u]===t){a??=[],a.push(l[u+1],r[s+1]);break}}s+=2}e.initialInputs??=[],e.initialInputs.push(a)}function fC(e,t,n,r,o){e.data[r]=o;let a=new sr(o.factory||(o.factory=an(o.type,!0)),_t$4(o),lt$1,null);e.blueprint[r]=a,n[r]=a,mC(e,t,r,Tb(e,n,o.hostVars,Ne),o)}function mC(e,t,n,r,o){let i=o.hostBindings;if(i){let a=e.hostBindingOpCodes;a===null&&(a=e.hostBindingOpCodes=[]);let s=~t.index;pC(a)!=s&&a.push(s),a.push(n,r,i)}}function pC(e){let t=e.length;for(;t>0;){let n=e[--t];if(typeof n==`number`&&n<0)return n}return 0}function hC(e,t,n){if(n){if(t.exportAs)for(let r=0;r<t.exportAs.length;r++)n[t.exportAs[r]]=e;_t$4(t)&&(n[``]=e)}}function gC(e,t,n){e.flags|=1,e.directiveStart=t,e.directiveEnd=t+n,e.providerIndexes=t}function Qd(e,t,n,r,o,i,a,s){let c=t[E$1],l=c.consts,d=uo(c,e,n,r,$e$3(l,a));return i&&rv(c,t,d,$e$3(l,s),o),d.mergedAttrs=Jr(d.mergedAttrs,d.attrs),d.attrs!==null&&Rs(d,d.attrs,!1),d.mergedAttrs!==null&&Rs(d,d.mergedAttrs,!0),c.queries!==null&&c.queries.elementStart(c,d),d}function Xd(e,t){Og(e,t),Zl(t)&&e.queries.elementEnd(t)}function bC(e,t,n,r,o,i){let a=t.consts,c=uo(t,e,n,r,$e$3(a,o));if(c.mergedAttrs=Jr(c.mergedAttrs,c.attrs),i!=null){let l=$e$3(a,i);c.localNames=[];for(let u=0;u<l.length;u+=2)c.localNames.push(l[u],-1)}return c.attrs!==null&&Rs(c,c.attrs,!1),c.mergedAttrs!==null&&Rs(c,c.mergedAttrs,!0),t.queries!==null&&t.queries.elementStart(t,c),c}var ei=void 0;function vC(e){let t=Math.floor(Math.abs(e)),n=e.toString().replace(/^[^.]*\.?/,``).length;return t===1&&n===0?1:5}var yC=[`en`,[[`a`,`p`],[`AM`,`PM`]],[[`AM`,`PM`]],[[`S`,`M`,`T`,`W`,`T`,`F`,`S`],[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`],[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`]],ei,[[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]],ei,[[`B`,`A`],[`BC`,`AD`],[`Before Christ`,`Anno Domini`]],0,[6,0],[`M/d/yy`,`MMM d, y`,`MMMM d, y`,`EEEE, MMMM d, y`],[`h:mm a`,`h:mm:ss a`,`h:mm:ss a z`,`h:mm:ss a zzzz`],[`{1}, {0}`,ei,ei,ei],[`.`,`,`,`;`,`%`,`+`,`-`,`E`,`×`,`‰`,`∞`,`NaN`,`:`],[`#,##0.###`,`#,##0%`,`¤#,##0.00`,`#E0`],`USD`,`$`,`US Dollar`,{},`ltr`,vC];var ni=Object.create(null);function Jd(e,t,n){typeof t!=`string`&&(n=t,t=e[ae$2.LocaleId]),t=t.toLowerCase().replace(/_/g,`-`),ni[t]=e,n&&(ni[t][ae$2.ExtraData]=n)}function Ue$3(e){let t=DC(e),n=sg(t);if(n)return n;let r=t.split(`-`)[0];if(n=sg(r),n)return n;if(r===`en`)return yC;throw new _(701,!1)}function sg(e){if(!(e in ni)){let t=qe$2.ng&&qe$2.ng.common&&qe$2.ng.common.locales&&qe$2.ng.common.locales[e];return t!==void 0&&(ni[e]=t),t}return ni[e]}var ae$2={LocaleId:0,DayPeriodsFormat:1,DayPeriodsStandalone:2,DaysFormat:3,DaysStandalone:4,MonthsFormat:5,MonthsStandalone:6,Eras:7,FirstDayOfWeek:8,WeekendRange:9,DateFormat:10,TimeFormat:11,DateTimeFormat:12,NumberSymbols:13,NumberFormats:14,CurrencyCode:15,CurrencySymbol:16,CurrencyName:17,Currencies:18,Directionality:19,PluralCase:20,ExtraData:21};function DC(e){return e.toLowerCase().replace(/_/g,`-`)}var ef=`en-US`;function EC(){return typeof $localize<`u`&&$localize.locale||ef}var bi=new D(``,{factory:()=>p$1(bi,{optional:!0,skipSelf:!0})||EC()});var iv=typeof ShadowRoot<`u`;var _C=typeof Document<`u`;function IC(e){return Object.keys(e).map(t=>{let[n,r,o]=e[t],i={propName:n,templateName:t,isSignal:(r&hi.SignalBased)!==0};return o&&(i.transform=o),i})}function wC(e){return Object.keys(e).map(t=>({propName:e[t],templateName:t}))}function SC(e,t,n){let r=t instanceof Oe$1?t:t?.injector;return r&&e.getStandaloneInjector!==null&&(r=e.getStandaloneInjector(r)||r),r?new ar(n,r):n}function CC(e){let t=e.get(st$1,null);if(t===null)throw new _(407,!1);return{rendererFactory:t,sanitizer:e.get(Kb,null),changeDetectionScheduler:e.get(yt$4,null),ngReflect:!1,tracingService:e.get(St$1,null,{optional:!0}),locale:e.get(bi,ef)}}function xC(e,t,n){let r=av(e);return mb(t,r,r===`svg`?Gn:r===`math`?Ja:n)}function NC(e){if((e&&`localName`in e&&typeof e.localName==`string`?e.localName:e?.tagName)?.toLowerCase()===`script`)throw new _(905,!1)}function av(e){return(e.selectors[0][0]||`div`).toLowerCase()}var no=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=IC(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=wC(this.componentDef.outputs),this.cachedOutputs}constructor(t,n){this.componentDef=t,this.ngModule=n,this.componentType=t.type,this.selector=z0(t.selectors),this.ngContentSelectors=t.ngContentSelectors??[],this.isBoundToModule=!!n}create(t,n,r,o,i,a,s,c){H$2(P.DynamicComponentStart);let l=I$3(null);try{let u=this.componentDef,d=SC(u,o||this.ngModule,t),m=CC(d),f=m.tracingService;return f&&f.componentCreate?f.componentCreate(Qb(u),()=>this.createComponentRef(m,d,n,r,i,a,s,c)):this.createComponentRef(m,d,n,r,i,a,s,c)}finally{I$3(l)}}createComponentRef(t,n,r,o,i,a,s,c){let l=this.componentDef,u=TC(o,l,a,i,c),d=t.rendererFactory.createRenderer(null,l),m=o?pS(d,o,l.encapsulation,n):xC(l,d,s??null);NC(m);let f=n.get(mr,null),h=MC(m,()=>n.get(j$1,null)??yd());f&&f.addHost(h);let g=a?.some(cg)||i?.some(S=>typeof S!=`function`&&S.bindings.some(cg)),v=Vd(null,u,null,512|Nb(l),null,null,t,d,n,null,ib(m,n,!0));f&&iv&&h instanceof ShadowRoot&&Zo(v,()=>{f.removeHost(h)}),v[W$1]=m,cs(v);let y=null;try{let S=Qd(W$1,v,2,`#host`,()=>u.directiveRegistry,!0,0);bb(d,m,S),eo(m,v),Ys(u,v,S),Id(u,S,v),Xd(u,S),r!==void 0&&kC(S,this.ngContentSelectors,r),y=Ke$2(S.index,v),v[oe$2]=y[oe$2],Gd(u,v,null)}catch(S){throw y!==null&&Ru(y),Ru(v),S}finally{H$2(P.DynamicComponentEnd),ls()}return new Fs(this.componentType,v,!!g)}};function TC(e,t,n,r,o){let i=e?[`ng-version`,`22.3.0`]:W0(t.selectors[0]),a=null,s=null,c=0;if(n)for(let d of n)c+=d[Zu].requiredVars,d.create&&(d.targetIdx=0,(a??=[]).push(d)),d.update&&(d.targetIdx=0,(s??=[]).push(d));if(r)for(let d=0;d<r.length;d++){let m=r[d];if(typeof m!=`function`)for(let f of m.bindings){c+=f[Zu].requiredVars;let h=d+1;f.create&&(f.targetIdx=h,(a??=[]).push(f)),f.update&&(f.targetIdx=h,(s??=[]).push(f))}}let l=[t];if(r)for(let d of r){let f=Lr(typeof d==`function`?d:d.type);l.push(f)}return Bd(0,null,AC(a,s),1,c,l,null,null,null,[i],null)}function MC(e,t){let n=e.getRootNode?.();return _C&&n instanceof Document?n.head:n&&iv&&n instanceof ShadowRoot?n:t().head}function AC(e,t){return!e&&!t?null:n=>{if(n&1&&e)for(let r of e)r.create();if(n&2&&t)for(let r of t)r.update()}}function cg(e){let t=e[Zu].kind;return t===`input`||t===`twoWay`}var Fs=class extends Zb{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(t,n,r){super(),this._rootLView=n,this._hasInputBindings=r,this._tNode=Wr(n[E$1],W$1),this.location=so(this._tNode,n),this.instance=Ke$2(this._tNode.index,n)[oe$2],this.hostView=this.changeDetectorRef=new bn(n,void 0),this.componentType=t}setInput(t,n){this._hasInputBindings;let r=this._tNode;if(this.previousInputValues??=/* @__PURE__ */ new Map,this.previousInputValues.has(t)&&Object.is(this.previousInputValues.get(t),n))return;let o=this._rootLView;Zs(r,o[E$1],o,t,n);this.previousInputValues.set(t,n);qd(Ke$2(r.index,o),1)}get injector(){return new Ht$2(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(t){this.hostView.onDestroy(t)}};function kC(e,t,n){let r=e.projection=[];for(let o=0;o<t.length;o++){let i=n[o];r.push(i!=null&&i.length?Array.from(i):null)}}var fo=(()=>{class e{static __NG_ELEMENT_ID__=OC}return e})();function OC(){return sv(ce$4(),w$1())}var Ku=class e extends fo{_lContainer;_hostTNode;_hostLView;constructor(t,n,r){super(),this._lContainer=t,this._hostTNode=n,this._hostLView=r}get element(){return so(this._hostTNode,this._hostLView)}get injector(){return new Ht$2(this._hostTNode,this._hostLView)}get parentInjector(){let t=pd(this._hostTNode,this._hostLView);if(Lg(t)){let n=Ns(t,this._hostLView),r=xs(t),o=n[E$1].data[r+8];return new Ht$2(o,n)}else return new Ht$2(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(t){let n=lg(this._lContainer);return n!==null&&n[t]||null}get length(){return this._lContainer.length-ie$1}createEmbeddedView(t,n,r){let o,i,a;typeof r==`number`?o=r:r!=null&&(o=r.index,i=r.injector,a=r.onError);let s=As(this._lContainer,t.ssrId),c=t.createEmbeddedViewImpl(n||{},i,s);return a&&(c._lView[$r]=a),this.insertImpl(c,o,ur(this._hostTNode,s)),c}createComponent(t,n,r,o,i,a,s){let c,l,u=n||{};c=u.index,r=u.injector,o=u.projectableNodes,i=u.environmentInjector||u.ngModuleRef,a=u.directives,s=u.bindings,l=u.onError;let d=new no(Lt$2(t)),m=r||this.parentInjector;if(!i&&d.ngModule==null){let S=this.parentInjector.get(Oe$1,null);S&&(i=S)}let f=Lt$2(d.componentType??{}),h=As(this._lContainer,f?.id??null),g=h?.firstChild??null,v=d.create(m,o,g,i,a,s,this._getHostElementNamespace());return l&&(v.hostView._lView[$r]=l),this.insertImpl(v.hostView,c,ur(this._hostTNode,h)),v}_getHostElementNamespace(){if(this._hostTNode.type&2){let t=this._hostTNode.parent??this._hostLView[he$2];return t!==null&&t.type&2&&typeof t.value==`string`&&t.value.toLowerCase()===`foreignobject`?null:t?.namespace??null}return this._hostTNode.namespace}insert(t,n){return this.insertImpl(t,n,!0)}insertImpl(t,n,r){let o=t._lView;if(eh(o)){let s=this.indexOf(t);if(s!==-1)this.detach(s);else{let c=o[re],l=new e(c,c[he$2],c[re]);l.detach(l.indexOf(t))}}let i=this._adjustIndex(n),a=this._lContainer;return lo(a,o,i,r),t.attachToViewContainerRef(),$l(Du(a),i,t),t}move(t,n){return this.insert(t,n)}indexOf(t){let n=lg(this._lContainer);return n!==null?n.indexOf(t):-1}remove(t){let n=this._adjustIndex(t,-1),r=si$1(this._lContainer,n);r&&(Uo(Du(this._lContainer),n),Gs(r[E$1],r))}detach(t){let n=this._adjustIndex(t,-1),r=si$1(this._lContainer,n);return r&&Uo(Du(this._lContainer),n)!=null?new bn(r):null}_adjustIndex(t,n=0){return t??this.length+n}};function lg(e){return e[qo$1]}function Du(e){return e[qo$1]||(e[qo$1]=[])}function sv(e,t){let n,r=t[e.index];return Ze$2(r)?n=r:(n=Wb(r,t,null,e),t[e.index]=n,Hd(t,n)),FC(n,t,e,r),new Ku(n,e,t)}function RC(e,t){let n=e[Y$1],r=n.createComment(``),o=Re$1(t,e);return ir(n,n.parentNode(o),r,n.nextSibling(o),!1),r}var FC=PC;var LC=()=>!1;function cv(e,t,n){return LC(e,t,n)}function PC(e,t,n,r){if(e[Xn$2])return;let o;n.type&8?o=ve$2(r):o=RC(t,n),e[Xn$2]=o}var Qu=class e{queryList;matches=null;constructor(t){this.queryList=t}clone(){return new e(this.queryList)}setDirty(){this.queryList.setDirty()}};var Xu=class e{queries;constructor(t=[]){this.queries=t}createEmbeddedView(t){let n=t.queries;if(n!==null){let r=t.contentQueries!==null?t.contentQueries[0]:n.length,o=[];for(let i=0;i<r;i++){let a=n.getByIndex(i),s=this.queries[a.indexInDeclarationView];o.push(s.clone())}return new e(o)}return null}insertView(t){this.dirtyQueriesWithMatches(t)}detachView(t){this.dirtyQueriesWithMatches(t)}finishViewCreation(t){this.dirtyQueriesWithMatches(t)}dirtyQueriesWithMatches(t){for(let n=0;n<this.queries.length;n++)nf(t,n).matches!==null&&this.queries[n].setDirty()}};var Ls=class{flags;read;predicate;constructor(t,n,r=null){this.flags=n,this.read=r,typeof t==`string`?this.predicate=$C(t):this.predicate=t}};var Ju=class e{queries;constructor(t=[]){this.queries=t}elementStart(t,n){for(let r=0;r<this.queries.length;r++)this.queries[r].elementStart(t,n)}elementEnd(t){for(let n=0;n<this.queries.length;n++)this.queries[n].elementEnd(t)}embeddedTView(t){let n=null;for(let r=0;r<this.length;r++){let o=n!==null?n.length:0,i=this.getByIndex(r).embeddedTView(t,o);i&&(i.indexInDeclarationView=r,n!==null?n.push(i):n=[i])}return n!==null?new e(n):null}template(t,n){for(let r=0;r<this.queries.length;r++)this.queries[r].template(t,n)}getByIndex(t){return this.queries[t]}get length(){return this.queries.length}track(t){this.queries.push(t)}};var ed=class e{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(t,n=-1){this.metadata=t,this._declarationNodeIndex=n}elementStart(t,n){this.isApplyingToNode(n)&&this.matchTNode(t,n)}elementEnd(t){this._declarationNodeIndex===t.index&&(this._appliesToNextNode=!1)}template(t,n){this.elementStart(t,n)}embeddedTView(t,n){return this.isApplyingToNode(t)?(this.crossesNgTemplate=!0,this.addMatch(-t.index,n),new e(this.metadata)):null}isApplyingToNode(t){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let n=this._declarationNodeIndex,r=t.parent;for(;r!==null&&r.type&8&&r.index!==n;)r=r.parent;return n===(r!==null?r.index:-1)}return this._appliesToNextNode}matchTNode(t,n){let r=this.metadata.predicate;if(Array.isArray(r))for(let o=0;o<r.length;o++){let i=r[o];this.matchTNodeWithReadOption(t,n,jC(n,i)),this.matchTNodeWithReadOption(t,n,Is(n,t,i,!1,!1))}else r===to?n.type&4&&this.matchTNodeWithReadOption(t,n,-1):this.matchTNodeWithReadOption(t,n,Is(n,t,r,!1,!1))}matchTNodeWithReadOption(t,n,r){if(r!==null){let o=this.metadata.read;if(o!==null)if(o===pe$2||o===fo||o===Z$2||o===to&&n.type&4)this.addMatch(n.index,-2);else{let i=Is(n,t,o,!1,!1);i!==null&&this.addMatch(n.index,i)}else this.addMatch(n.index,r)}}addMatch(t,n){this.matches===null?this.matches=[t,n]:this.matches.push(t,n)}};function jC(e,t){let n=e.localNames;if(n!==null){for(let r=0;r<n.length;r+=2)if(n[r]===t)return n[r+1]}return null}function BC(e,t){return e.type&11?so(e,t):e.type&4?Ks(e,t):null}function VC(e,t,n,r){return n===-1?BC(t,e):n===-2?HC(e,t,r):oi$1(e,e[E$1],n,t)}function HC(e,t,n){if(n===pe$2)return so(t,e);if(n===to)return Ks(t,e);if(n===fo)return sv(t,e);if(n===Z$2)return new Ht$2(t,e)}function lv(e,t,n,r){let o=t[Dt$1].queries[r];if(o.matches===null){let i=e.data,a=n.matches,s=[];for(let c=0;a!==null&&c<a.length;c+=2){let l=a[c];if(l<0)s.push(null);else{let u=i[l];s.push(VC(t,u,a[c+1],n.metadata.read))}}o.matches=s}return o.matches}function td(e,t,n,r){let o=e.queries.getByIndex(n),i=o.matches;if(i!==null){let a=lv(e,t,o,n);for(let s=0;s<i.length;s+=2){let c=i[s];if(c>0)r.push(a[s/2]);else{let l=i[s+1],u=t[-c];for(let d=ie$1;d<u.length;d++){let m=u[d];m[un]===m[re]&&td(m[E$1],m,l,r)}if(u[Jn$1]!==null){let d=u[Jn$1];for(let m=0;m<d.length;m++){let f=d[m];td(f[E$1],f,l,r)}}}}}return r}function tf(e,t){return e[Dt$1].queries[t].queryList}function uv(e,t,n){let r=new cr((n&4)===4);return nh(e,t,r,r.destroy),(t[Dt$1]??=new Xu).queries.push(new Qu(r))-1}function dv(e,t,n){let r=G$1();return r.firstCreatePass&&(mv(r,new Ls(e,t,n),-1),(t&2)===2&&(r.staticViewQueries=!0)),uv(r,w$1(),t)}function fv(e,t,n,r){let o=G$1();if(o.firstCreatePass){let i=ce$4();mv(o,new Ls(t,n,r),i.index),UC(o,e),(n&2)===2&&(o.staticContentQueries=!0)}return uv(o,w$1(),n)}function $C(e){return e.split(`,`).map(t=>t.trim())}function mv(e,t,n){e.queries===null&&(e.queries=new Ju),e.queries.track(new ed(t,n))}function UC(e,t){let n=e.contentQueries||(e.contentQueries=[]);t!==(n.length?n[n.length-1]:-1)&&n.push(e.queries.length-1,t)}function nf(e,t){return e.queries.getByIndex(t)}function pv(e,t){let n=e[E$1],r=nf(n,t);return r.crossesNgTemplate?td(n,e,t,[]):lv(n,e,r,t)}function rf(e,t,n){let r,o=Fo(()=>{r._dirtyCounter();let i=zC(r,e);if(t&&i===void 0)throw new _(-951,!1);return i});return r=o[le$2],r._dirtyCounter=Bt$2(0),r._flatValue=void 0,o}function of(e){return rf(!0,!1,e)}function af(e){return rf(!0,!0,e)}function hv(e){return rf(!1,!1,e)}function gv(e,t){let n=e[le$2];n._lView=w$1(),n._queryIndex=t,n._queryList=tf(n._lView,t),n._queryList.onDirty(()=>n._dirtyCounter.update(r=>r+1))}function zC(e,t){let n=e._lView,r=e._queryIndex;if(n===void 0||r===void 0||n[N$1]&4)return t?void 0:Ee$1;let o=tf(n,r),i=pv(n,r);return o.reset(i,Gg),t?o.first:o._changesDetected||e._flatValue===void 0?e._flatValue=o.toArray():e._flatValue}function vi$1(e){return!!e&&typeof e.then==`function`}function Qs(e){return!!e&&typeof e.subscribe==`function`}var ci$1=class{};var li=class extends ci$1{injector;instance=null;constructor(t){super();let n=new Wn([...t.providers,{provide:ci$1,useValue:this}],t.parent||Br(),t.debugName,/* @__PURE__ */ new Set([`environment`]));this.injector=n,t.runEnvironmentInitializers&&n.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(t){this.injector.onDestroy(t)}};function sf(e,t,n=null){return new li({providers:e,parent:t,debugName:n,runEnvironmentInitializers:!0}).injector}var WC=(()=>{class e{_injector;cachedInjectors=/* @__PURE__ */ new Map;constructor(n){this._injector=n}getOrCreateStandaloneInjector(n){if(!n.standalone)return null;if(!this.cachedInjectors.has(n)){let r=Ka$1(!1,n.type),o=r.length>0?sf([r],this._injector,``):null;this.cachedInjectors.set(n,o)}return this.cachedInjectors.get(n)}ngOnDestroy(){try{for(let n of this.cachedInjectors.values())n!==null&&n.destroy()}finally{this.cachedInjectors.clear()}}static ɵprov=L$1({token:e,providedIn:`environment`,factory:()=>new e(F$1(Oe$1))})}return e})();function Le$1(e){return di$1(()=>{let t=bv(e),n=se$3(R$1({},t),{decls:e.decls,vars:e.vars,template:e.template,consts:e.consts||null,ngContentSelectors:e.ngContentSelectors,onPush:e.changeDetection!==bd.Eager,directiveDefs:null,pipeDefs:null,dependencies:t.standalone&&e.dependencies||null,getStandaloneInjector:t.standalone?o=>o.get(WC).getOrCreateStandaloneInjector(n):null,getExternalStyles:null,data:e.data||{},encapsulation:e.encapsulation||at$1.Emulated,styles:e.styles||Ee$1,_:null,schemas:e.schemas||null,tView:null,id:``});t.standalone&&ct$1(`NgStandalone`),vv(n);let r=e.dependencies;return n.directiveDefs=ug(r,GC),n.pipeDefs=ug(r,jl),n.id=ZC(n),n})}function GC(e){return Lt$2(e)||Lr(e)}function Te$1(e){return di$1(()=>({type:e.type,bootstrap:e.bootstrap||Ee$1,declarations:e.declarations||Ee$1,imports:e.imports||Ee$1,exports:e.exports||Ee$1,transitiveCompileScopes:null,schemas:e.schemas||null,id:e.id||null}))}function qC(e,t){if(e==null)return cn;let n={};for(let r in e)if(Object.hasOwn(e,r)){let o=e[r],i,a,s,c;Array.isArray(o)?(s=o[0],i=o[1],a=o[2]??i,c=o[3]||null):(i=o,a=o,s=hi.None,c=null),n[i]=[r,s,c],t[i]=a}return n}function YC(e){if(e==null)return cn;let t={};for(let n in e)Object.hasOwn(e,n)&&(t[e[n]]=n);return t}function ye$1(e){return di$1(()=>{let t=bv(e);return vv(t),t})}function mo(e){return{type:e.type,name:e.name,factory:null,pure:e.pure!==!1,standalone:e.standalone??!0,onDestroy:e.type.prototype.ngOnDestroy||null}}function bv(e){let t={};return{type:e.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:e.hostBindings||null,hostVars:e.hostVars||0,hostAttrs:e.hostAttrs||null,contentQueries:e.contentQueries||null,declaredInputs:t,inputConfig:e.inputs||cn,exportAs:e.exportAs||null,standalone:e.standalone??!0,selectors:e.selectors||Ee$1,viewQuery:e.viewQuery||null,features:e.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:qC(e.inputs,t),outputs:YC(e.outputs),debugInfo:null}}function vv(e){e.features?.forEach(t=>t(e))}function ug(e,t){return e?()=>{let n=typeof e==`function`?e():e,r=[];for(let o of n){let i=t(o);i!==null&&r.push(i)}return r}:null}function ZC(e){let t=0,n=typeof e.consts==`function`?``:e.consts,r=[e.selectors,e.ngContentSelectors,e.hostVars,e.hostAttrs,n,e.vars,e.decls,e.encapsulation,e.standalone,e.exportAs,JSON.stringify(e.inputs),JSON.stringify(e.outputs),Object.getOwnPropertyNames(e.type.prototype),!!e.contentQueries,!!e.viewQuery];for(let i of r.join(`|`))t=Math.imul(31,t)+i.charCodeAt(0)<<0;return t+=2147483648,`c`+t}var yv=new D(``);var cf=(()=>{class e{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((n,r)=>{this.resolve=n,this.reject=r});appInits=p$1(yv,{optional:!0})??[];injector=p$1(Z$2);constructor(){}runInitializers(){if(this.initialized)return;let n=[];for(let o of this.appInits){let i=Qa(this.injector,o);if(vi$1(i))n.push(i);else if(Qs(i)){let a=new Promise((s,c)=>{i.subscribe({complete:s,error:c})});n.push(a)}}let r=()=>{this.done=!0,this.resolve()};Promise.all(n).then(()=>{r()}).catch(o=>{this.reject(o)}),n.length===0&&r(),this.initialized=!0}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();function KC(e){return t=>{t.controlDef={create:(n,r)=>{n?.ɵngControlCreate(r)},update:(n,r)=>{n?.ɵngControlUpdate?.(r)},passThroughInput:e}}}function QC(e){let t=n=>{let r=Array.isArray(e);n.hostDirectives===null?(n.resolveHostDirectives=XC,n.hostDirectives=r?e.map(nd):[e]):r?n.hostDirectives.unshift(...e.map(nd)):n.hostDirectives.unshift(e)};return t.ngInherit=!0,t}function XC(e){let t=[],n=!1,r=null,o=null;for(let i=0;i<e.length;i++){let a=e[i];if(a.hostDirectives!==null){let s=t.length;r??=/* @__PURE__ */ new Map,o??=/* @__PURE__ */ new Map,Dv(a,t,r,e),o.set(a,[s,t.length-1])}i===0&&_t$4(a)&&(n=!0,t.push(a))}for(let i=n?1:0;i<e.length;i++)t.push(e[i]);return r!==null&&r.forEach((i,a)=>{JC(a.declaredInputs,i.inputs)}),[t,r,o]}function Dv(e,t,n,r){if(e.hostDirectives!==null)for(let o of e.hostDirectives)if(typeof o==`function`){let i=o();for(let a of i)dg(nd(a),t,n,r)}else dg(o,t,n,r)}function dg(e,t,n,r){let o=Lr(e.directive);if(Dv(o,t,n,r),n.has(o)){let i=n.get(o);fg(i,e.inputs,`input`),fg(i,e.outputs,`output`)}else r.includes(o)||(n.set(o,e),t.push(o))}function fg(e,t,n){let r=n===`input`?e.inputs:e.outputs;Object.keys(t).forEach(o=>{let i=t[o];(!Object.hasOwn(r,o)||r[o]===i)&&(r[o]=i)})}function nd(e){return typeof e==`function`?{directive:fe$2(e),inputs:{},outputs:{}}:{directive:fe$2(e.directive),inputs:mg(e.inputs),outputs:mg(e.outputs)}}function mg(e){let t={};if(e!==void 0&&e.length>0)for(let n=0;n<e.length;n+=2)t[e[n]]=e[n+1];return t}function JC(e,t){for(let n in t)if(Object.hasOwn(t,n)){let r=t[n];e[r]=e[n]}}function ex(e){return Object.getPrototypeOf(e.prototype).constructor}function pr(e){let t=ex(e.type),n=!0,r=[e];for(;t&&t!==Function.prototype&&t!==Object.prototype;){let o,i=Object.hasOwn(t,Ho)?t[Ho]:void 0,a=Object.hasOwn(t,$o)?t[$o]:void 0;if(_t$4(e))o=i??a;else{if(i&&e.selectors&&e.selectors.length>0)throw new _(903,!1);o=i??a}if(o){if(n){r.push(o);let c=e;c.inputs=Eu(e.inputs),c.declaredInputs=Eu(e.declaredInputs),c.outputs=Eu(e.outputs);let l=o.hostBindings;l&&ix(e,l);let u=o.viewQuery,d=o.contentQueries;u&&rx(e,u),d&&ox(e,d),tx(e,o),Pp(e.outputs,o.outputs);let m=o.data?.animation;if(m){let f=e.data??={};f.animation=(f.animation||[]).concat(m)}}let s=o.features;if(s)for(let c=0;c<s.length;c++){let l=s[c];l&&l.ngInherit&&l(e),l===pr&&(n=!1)}}t=Object.getPrototypeOf(t)}nx(r)}function tx(e,t){for(let n in t.inputs){if(!Object.hasOwn(t.inputs,n)||Object.hasOwn(e.inputs,n))continue;let r=t.inputs[n];r!==void 0&&(e.inputs[n]=r,e.declaredInputs[n]=t.declaredInputs[n])}}function nx(e){let t=0,n=null;for(let r=e.length-1;r>=0;r--){let o=e[r];o.hostVars=t+=o.hostVars,o.hostAttrs=Jr(o.hostAttrs,n=Jr(n,o.hostAttrs))}}function Eu(e){return e===cn?{}:e===Ee$1?[]:e}function rx(e,t){let n=e.viewQuery;n?e.viewQuery=(r,o)=>{t(r,o),n(r,o)}:e.viewQuery=t}function ox(e,t){let n=e.contentQueries;n?e.contentQueries=(r,o,i)=>{t(r,o,i),n(r,o,i)}:e.contentQueries=t}function ix(e,t){let n=e.hostBindings;n?e.hostBindings=(r,o)=>{t(r,o),n(r,o)}:e.hostBindings=t}function Ev(e,t,n,r,o,i,a,s){if(n.firstCreatePass){e.mergedAttrs=Jr(e.mergedAttrs,e.attrs);let u=e.tView=Bd(2,e,o,i,a,n.directiveRegistry,n.pipeRegistry,null,n.schemas,n.consts,null);n.queries!==null&&(n.queries.template(n,e),u.queries=n.queries.embeddedTView(e))}s&&(e.flags|=s),Gr(e,!1);let c=sx(n,t,e,r);us()&&Pd(n,t,c,e),eo(c,t);let l=Wb(c,t,c,e);t[r+W$1]=l,Hd(t,l),cv(l,e,t)}function ax(e,t,n,r,o,i,a,s,c,l,u){let d=n+W$1,m;return t.firstCreatePass?(m=uo(t,d,4,a||null,s||null),os()&&rv(t,e,m,$e$3(t.consts,l),$d),Og(t,m)):m=t.data[d],Ev(m,e,t,n,r,o,i,c),Ur(m)&&Ys(t,e,m),l!=null&&gi$1(e,m,u),m}function dr(e,t,n,r,o,i,a,s,c,l,u){let d=n+W$1,m;if(t.firstCreatePass){if(m=uo(t,d,4,a||null,s||null),l!=null){let f=$e$3(t.consts,l);m.localNames=[];for(let h=0;h<f.length;h+=2)m.localNames.push(f[h],-1)}}else m=t.data[d];return Ev(m,e,t,n,r,o,i,c),l!=null&&gi$1(e,m,u),m}function _v(e,t,n,r,o,i,a,s){let c=w$1(),l=G$1();return ax(c,l,e,t,n,r,o,$e$3(l.consts,i),void 0,a,s),_v}function Iv(e,t,n,r,o,i,a,s){let c=w$1(),l=G$1();return dr(c,l,e,t,n,r,o,$e$3(l.consts,i),void 0,a,s),Iv}var sx=cx;function cx(e,t,n,r){return Xo$1(!0),t[Y$1].createComment(``)}var Fe$1=(function(e){return e[e.NOT_STARTED=0]=`NOT_STARTED`,e[e.IN_PROGRESS=1]=`IN_PROGRESS`,e[e.COMPLETE=2]=`COMPLETE`,e[e.FAILED=3]=`FAILED`,e})(Fe$1||{});var pg=0;var lx=1;var ue$2=(function(e){return e[e.Placeholder=0]=`Placeholder`,e[e.Loading=1]=`Loading`,e[e.Complete=2]=`Complete`,e[e.Error=3]=`Error`,e})(ue$2||{});var wv=(function(e){return e[e.Initial=-1]=`Initial`,e})(wv||{});var ux=0;var Xs=1;var dx=4;var fx=5;var mx=6;var px=7;var _u=8;var hx=9;var lf=(function(e){return e[e.Manual=0]=`Manual`,e[e.Playthrough=1]=`Playthrough`,e})(lf||{});function Sv(e,t,n){let r=xv(e);t[r]===null&&(t[r]=[]),t[r].push(n)}function Ss(e,t){let n=xv(e),r=t[n];if(r!==null){for(let o of r)o();t[n]=null}}function Cv(e){Ss(1,e),Ss(0,e),Ss(2,e)}function xv(e){let t=dx;return e===1?t=fx:e===2&&(t=hx),t}function Js(e){return e+1}function po(e,t){e[E$1];return e[Js(t.index)]}function gx(e,t,n){e[E$1];let o=Js(t);e[o]=n}function ho(e,t){let n=Js(t.index);return e.data[n]}function bx(e,t,n){let r=Js(t);e.data[r]=n}function vx(e,t,n){let r=t[E$1],o=ho(r,n);switch(e){case ue$2.Complete:return o.primaryTmplIndex;case ue$2.Loading:return o.loadingTmplIndex;case ue$2.Error:return o.errorTmplIndex;case ue$2.Placeholder:return o.placeholderTmplIndex;default:return null}}function hg(e,t){return t===ue$2.Placeholder?e.placeholderBlockConfig?.[pg]??null:t===ue$2.Loading?e.loadingBlockConfig?.[pg]??null:null}function yx(e){return e.loadingBlockConfig?.[lx]??null}function gg(e,t){if(!e||e.length===0)return t;let n=new Set(e);for(let r of t)n.add(r);return e.length===n.size?e:Array.from(n)}function Dx(e,t){return Wr(e,t.primaryTmplIndex+W$1)}var Ex=(()=>{class e{cachedInjectors=/* @__PURE__ */ new Map;getOrCreateInjector(n,r,o,i){if(!this.cachedInjectors.has(n)){let a=o.length>0?sf(o,r,i):null;this.cachedInjectors.set(n,a)}return this.cachedInjectors.get(n)}ngOnDestroy(){try{for(let n of this.cachedInjectors.values())n!==null&&n.destroy()}finally{this.cachedInjectors.clear()}}static ɵprov=L$1({token:e,providedIn:`environment`,factory:()=>new e})}return e})();var Nv=new D(``);function Iu(e,t,n){return e.get(Ex).getOrCreateInjector(t,e,n,``)}function _x(e,t,n){if(e instanceof ar){let o=e.injector,i=e.parentInjector;return new ar(o,Iu(i,t,n))}let r=e.get(Oe$1);if(r!==e)return new ar(e,Iu(r,t,n));return Iu(e,t,n)}function gn(e,t,n,r=!1){let o=n[re],i=o[E$1];if(fn(o))return;let a=po(o,t),s=a[Xs],c=a[px];if(!(c!==null&&e<c)&&bg(s,e)&&bg(a[ux]??-1,e)){let l=ho(i,t),d=!r&&(yx(l)!==null||hg(l,ue$2.Loading)!==null||hg(l,ue$2.Placeholder))?Cx:wx;try{d(e,a,n,t,o)}catch(m){Wd(o,m)}}}function Ix(e,t){let n=e[dn]?.findIndex(o=>o.data[Ed]===t[Xs])??-1;return{dehydratedView:n>-1?e[dn][n]:null,dehydratedViewIx:n}}function wx(e,t,n,r,o){H$2(P.DeferBlockStateStart);let i=vx(e,o,r);if(i!==null){t[Xs]=e;let a=o[E$1],c=Wr(a,i+W$1),l=0;Yd(n,l);let u;if(e===ue$2.Complete){let h=ho(a,r),g=h.providers;g&&g.length>0&&(u=_x(o[xe$1],h,g))}let{dehydratedView:d,dehydratedViewIx:m}=Ix(n,t),f=co(o,c,null,{injector:u,dehydratedView:d});if(lo(n,f,l,ur(c,d)),ns(f),m>-1&&n[dn]?.splice(m,1),(e===ue$2.Complete||e===ue$2.Error)&&Array.isArray(t[_u])){for(let h of t[_u])h();t[_u]=null}}H$2(P.DeferBlockStateEnd)}function bg(e,t){return e<t}function Sx(e,t){let n=e[t.index];gn(ue$2.Placeholder,t,n)}function vg(e,t,n){e.loadingPromise.then(()=>{e.loadingState===Fe$1.COMPLETE?gn(ue$2.Complete,t,n):e.loadingState===Fe$1.FAILED&&gn(ue$2.Error,t,n)})}var Cx=null;function Tv(e,t){return t[xe$1].get(Nv,null,{optional:!0})?.behavior!==lf.Manual}var uf=new D(``);var df=new D(``);function Mv(){ml(e=>{throw new _(-600,``)})}var xx=10;var yn$1=(()=>{class e{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=p$1(jt$2);afterRenderManager=p$1(Ws);zonelessEnabled=p$1(Jo);rootEffectScheduler=p$1(hs);dirtyFlags=0;tracingSnapshot=null;allTestViews=/* @__PURE__ */ new Set;autoDetectTestViews=/* @__PURE__ */ new Set;includeAllTestViews=!1;afterTick=new U$1;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=p$1(nr);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(ge$2(n=>!n))}constructor(){p$1(St$1,{optional:!0})}whenStable(){let n;return new Promise(r=>{n=this.isStable.subscribe({next:o=>{o&&r()}})}).finally(()=>{n.unsubscribe()})}_injector=p$1(Oe$1);_rendererFactory=null;get injector(){return this._injector}bootstrap(n,r){return this.bootstrapImpl(n,r)}bootstrapImpl(n,r,o=Z$2.NULL){return this._injector.get(V).run(()=>{if(H$2(P.BootstrapComponentStart),!this._injector.get(cf).done)throw new _(405,``);let s=Lt$2(n),c=this._injector.get(ci$1),l=new no(s,c);this.componentTypes.push(n);let{hostElement:u,directives:d,bindings:m}=Nx(r),f=u||l.selector,h=l.create(o,[],f,c.injector,d,m),g=h.location.nativeElement,v=h.injector.get(uf,null);return v?.registerApplication(g),h.onDestroy(()=>{this.detachView(h.hostView),ri$1(this.components,h),v?.unregisterApplication(g)}),this._loadComponent(h),H$2(P.BootstrapComponentEnd,h),h})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){H$2(P.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(zs.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw H$2(P.ChangeDetectionEnd),new _(101,!1);let n=I$3(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,I$3(n),this.afterTick.next(),H$2(P.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(st$1,null,{optional:!0}));let n=0;for(;this.dirtyFlags!==0&&n++<xx;){H$2(P.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{H$2(P.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let n=!1;if(this.dirtyFlags&7){let r=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:o}of this.allViews){if(!r&&!Yo(o))continue;Vb(o,r&&!this.zonelessEnabled?0:1),n=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}n||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:n})=>Yo(n))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(n){let r=n;this._views.push(r),r.attachToAppRef(this)}detachView(n){let r=n;ri$1(this._views,r),r.detachFromAppRef()}_loadComponent(n){this.attachView(n.hostView);try{this.tick()}catch(o){this.internalErrorHandler(o)}this.components.push(n),this._injector.get(df,[]).forEach(o=>o(n))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(n=>n()),this._views.slice().forEach(n=>n.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(n){return this._destroyListeners.push(n),()=>ri$1(this._destroyListeners,n)}destroy(){if(this._destroyed)throw new _(406,!1);let n=this._injector;n.destroy&&!n.destroyed&&n.destroy()}get viewCount(){return this._views.length}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();function Nx(e){return e===void 0||typeof e==`string`||e instanceof Element?{hostElement:e}:e}function ri$1(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}function Tx(e,t,n){let r=t.get(Ax),o=()=>r.remove(e);return r.add(e,n),o}function Mx(e){return(t,n)=>Tx(t,n,e)}var Ax=(()=>{class e{buckets=/* @__PURE__ */ new Map;callbackBucket=/* @__PURE__ */ new Map;applicationRef=p$1(yn$1);ngZone=p$1(V);idleService=p$1(Wg);add(n,r){let o=yg(r);this.callbackBucket.set(n,o);let i=this.buckets.get(o);i??(i={idleId:null,queue:/* @__PURE__ */ new Set},this.buckets.set(o,i)),i.queue.add(n),this.scheduleBucket(i,r)}remove(n){let r=this.callbackBucket.get(n);if(r===void 0)return;this.callbackBucket.delete(n);let o=this.buckets.get(r);o&&(o.queue.delete(n),o.queue.size===0&&(this.cancelBucket(o),this.buckets.delete(r)))}scheduleBucket(n,r){if(n.idleId!==null)return;let o=yg(r),i=a=>{for(let s of n.queue)try{s(),this.applicationRef._tick()}finally{if(n.queue.delete(s),this.callbackBucket.delete(s),a&&a.timeRemaining()===0&&!a.didTimeout)break}n.idleId=null,n.queue.size>0?this.scheduleBucket(n,r):this.buckets.get(o)===n&&this.buckets.delete(o)};n.idleId=this.idleService.requestOnIdle(a=>this.ngZone.run(()=>i(a)),r)}cancelBucket(n){n.idleId!==null&&(this.idleService.cancelOnIdle(n.idleId),n.idleId=null)}ngOnDestroy(){for(let n of this.buckets.values())this.cancelBucket(n);this.buckets.clear(),this.callbackBucket.clear()}static ɵprov=L$1({token:e,providedIn:`root`,factory:()=>new e})}return e})();function yg(e){return!e||e.timeout==null?``:`${e.timeout}`}function kx(e){let t=w$1(),n=ce$4();if(Sx(t,n),!Tv(0,t))return;let r=t[xe$1];Sv(0,po(t,n),e(()=>Ox(0,t,n),r))}function Av(e,t,n){let r=t[xe$1],o=t[E$1];if(e.loadingState!==Fe$1.NOT_STARTED)return e.loadingPromise??Promise.resolve();let i=po(t,n),a=Dx(o,e);e.loadingState=Fe$1.IN_PROGRESS,Ss(1,i);let s=e.dependencyResolverFn,c=r.get(gs).add();return s?(e.loadingPromise=Promise.allSettled(s()).then(l=>{let u=!1,m=[],f=[];for(let h=0;h<l.length;h++){let g=l[h];if(g.status===`fulfilled`){let v=g.value,y=Lt$2(v)||Lr(v);if(y)m.push(y);else{let S=jl(v);S&&f.push(S)}}else{u=!0,g.reason instanceof Error?g.reason:new Error(String(g.reason));break}}if(u){if(e.loadingState=Fe$1.FAILED,e.errorTmplIndex===null)Wd(t,new _(-750,``))}else{e.loadingState=Fe$1.COMPLETE;let h=a.tView;if(m.length>0){h.directiveRegistry=gg(h.directiveRegistry,m);e.providers=Ka$1(!1,...m.map(y=>y.type))}f.length>0&&(h.pipeRegistry=gg(h.pipeRegistry,f))}}),e.loadingPromise.finally(()=>{e.loadingPromise=null,c()})):(e.loadingPromise=Promise.resolve().then(()=>{e.loadingPromise=null,e.loadingState=Fe$1.COMPLETE,c()}),e.loadingPromise)}function Ox(e,t,n){let r=t[E$1],o=t[n.index];if(!Tv(e,t))return;let i=po(t,n),a=ho(r,n);switch(Cv(i),a.loadingState){case Fe$1.NOT_STARTED:gn(ue$2.Loading,n,o),Av(a,t,n),a.loadingState===Fe$1.IN_PROGRESS&&vg(a,n,o);break;case Fe$1.IN_PROGRESS:gn(ue$2.Loading,n,o),vg(a,n,o);break;case Fe$1.COMPLETE:gn(ue$2.Complete,n,o);break;case Fe$1.FAILED:gn(ue$2.Error,n,o)}}function Rx(e,t,n){return e===0?Dg(t,n):e===2?!Dg(t,n):!0}function Fx(e){return e!=null&&(e&1)===1}function Dg(e,t){let n=e[xe$1],r=ho(e[E$1],t),o=_d(n),i=Fx(r.flags),s=po(e,t)[mx]!==null;return!(i&&s&&o)}function Lx(e,t,n,r,o,i,a,s,c,l){let u=w$1(),d=G$1(),m=e+W$1,f=dr(u,d,e,null,0,0),h=u[xe$1],g=_d(h);if(d.firstCreatePass){ct$1(`NgDefer`);let Nt={primaryTmplIndex:t,loadingTmplIndex:r??null,placeholderTmplIndex:o??null,errorTmplIndex:i??null,placeholderBlockConfig:null,loadingBlockConfig:null,dependencyResolverFn:n??null,loadingState:Fe$1.NOT_STARTED,loadingPromise:null,providers:null,hydrateTriggers:null,debug:null,flags:l??0};c?.(d,Nt,s,a),bx(d,m,Nt)}let v=u[m];cv(v,f,u);let y=null,S=null;if(v[dn]?.length>0){let Nt=v[dn][0].data;S=Nt[Dd]??null,y=Nt[Ed]}let ne=[null,wv.Initial,null,null,null,null,S,y,null,null];gx(u,m,ne);let ht=null;S!==null&&g&&(ht=h.get(ob),ht.add(S,{lView:u,tNode:f,lContainer:v}));let We=()=>{Cv(ne),S!==null&&ht?.cleanup([S])};Sv(0,ne,()=>Jl(u,We)),Zo(u,We)}function Px(e){Rx(0,w$1(),ce$4())&&kx(Mx({timeout:e}))}function kv(e,t){let n=w$1();if(Qe$2(n,mn$2(),t)){let o=G$1(),i=tr();if(Zs(i,o,n,e,t))Et$1(i)&&Rb(n,i.index);else{let s=Re$1(i,n);gb(n[Y$1],s,null,i.value,e,t,null)}}return kv}function hr(e,t,n,r){let o=w$1();if(Qe$2(o,mn$2(),t)){G$1();_S(tr(),o,e,t,n,r)}return hr}var rd=class{destroy(t){}updateValue(t,n){}swap(t,n){let r=Math.min(t,n),o=Math.max(t,n),i=this.detach(o);if(o-r>1){let a=this.detach(r);this.attach(r,i),this.attach(o,a)}else this.attach(r,i)}move(t,n){this.attach(n,this.detach(t))}};function wu(e,t,n,r,o){return e===n&&Object.is(t,r)?1:Object.is(o(e,t),o(n,r))?-1:0}function jx(e,t,n,r){let o,i,a=0,s=e.length-1;if(Array.isArray(t)){I$3(r);let l=t.length-1;for(I$3(null);a<=s&&a<=l;){let u=e.at(a),d=t[a],m=wu(a,u,a,d,n);if(m!==0){m<0&&e.updateValue(a,d),a++;continue}let f=e.at(s),h=t[l],g=wu(s,f,l,h,n);if(g!==0){g<0&&e.updateValue(s,h),s--,l--;continue}let v=n(a,u),y=n(s,f),S=n(a,d);if(Object.is(S,y)){let ne=n(l,h);Object.is(ne,v)?(e.swap(a,s),e.updateValue(s,h),l--,s--):e.move(s,a),e.updateValue(a,d),a++;continue}if(o??=new Ps,i??=_g(e,a,s,n),od(e,o,a,S))e.updateValue(a,d),a++,s++;else if(i.has(S))o.set(v,e.detach(a)),s--;else{let ne=e.create(a,t[a]);e.attach(a,ne),a++,s++}}for(;a<=l;)Eg(e,o,n,a,t[a]),a++}else if(t!=null){I$3(r);let l=t[Symbol.iterator]();I$3(null);let u=l.next();for(;!u.done&&a<=s;){let d=e.at(a),m=u.value,f=wu(a,d,a,m,n);if(f!==0)f<0&&e.updateValue(a,m),a++,u=l.next();else{o??=new Ps,i??=_g(e,a,s,n);let h=n(a,m);if(od(e,o,a,h))e.updateValue(a,m),a++,s++,u=l.next();else if(!i.has(h))e.attach(a,e.create(a,m)),a++,s++,u=l.next();else{let g=n(a,d);o.set(g,e.detach(a)),s--}}}for(;!u.done;)Eg(e,o,n,e.length,u.value),u=l.next()}for(;a<=s;)e.destroy(e.detach(s--));o?.forEach(l=>{e.destroy(l)})}function od(e,t,n,r){return t!==void 0&&t.has(r)?(e.attach(n,t.get(r)),t.delete(r),!0):!1}function Eg(e,t,n,r,o){if(od(e,t,r,n(r,o)))e.updateValue(r,o);else{let i=e.create(r,o);e.attach(r,i)}}function _g(e,t,n,r){let o=/* @__PURE__ */ new Set;for(let i=t;i<=n;i++)o.add(r(i,e.at(i)));return o}var Ps=class{kvMap=/* @__PURE__ */ new Map;_vMap=void 0;has(t){return this.kvMap.has(t)}delete(t){if(!this.has(t))return!1;let n=this.kvMap.get(t);return this._vMap!==void 0&&this._vMap.has(n)?(this.kvMap.set(t,this._vMap.get(n)),this._vMap.delete(n)):this.kvMap.delete(t),!0}get(t){return this.kvMap.get(t)}set(t,n){if(this.kvMap.has(t)){let r=this.kvMap.get(t);this._vMap===void 0&&(this._vMap=/* @__PURE__ */ new Map);let o=this._vMap;for(;o.has(r);)r=o.get(r);o.set(r,n)}else this.kvMap.set(t,n)}forEach(t){for(let[n,r]of this.kvMap)if(t(r,n),this._vMap!==void 0){let o=this._vMap;for(;o.has(r);)r=o.get(r),t(r,n)}}};function yi$1(e,t,n,r,o,i,a,s){ct$1(`NgControlFlow`);let c=w$1(),l=G$1();return dr(c,l,e,t,n,r,o,$e$3(l.consts,i),256,a,s),ff}function ff(e,t,n,r,o,i,a,s){return ct$1(`NgControlFlow`),Bx(e,t,n,r,o,i,a,s),ff}function Bx(e,t,n,r,o,i,a,s){let c=w$1(),l=G$1();dr(c,l,e,t,n,r,o,$e$3(l.consts,i),512,a,s)}function Di(e,t){ct$1(`NgControlFlow`);let n=w$1(),r=mn$2(),o=n[r]!==Ne?n[r]:-1,i=o!==-1?js(n,W$1+o):void 0,a=0;if(Qe$2(n,r,e)){let s=I$3(null);try{if(i!==void 0&&Yd(i,a),e!==-1){let c=W$1+e,l=js(n,c),u=cd(n[E$1],c),d=Yb(l,u,n);lo(l,co(n,u,t,{dehydratedView:d}),a,ur(u,d))}}finally{I$3(s)}}else if(i!==void 0){let s=Gb(i,a);s!==void 0&&(s[oe$2]=t)}}var id=class{lContainer;$implicit;$index;constructor(t,n,r){this.lContainer=t,this.$implicit=n,this.$index=r}get $count(){return this.lContainer.length-ie$1}};function Vx(e){return e}function Hx(e,t){return t}var ad=class{hasEmptyBlock;trackByFn;liveCollection;constructor(t,n,r){this.hasEmptyBlock=t,this.trackByFn=n,this.liveCollection=r}};function $x(e,t,n,r,o,i,a,s,c,l,u,d,m){ct$1(`NgControlFlow`);let f=w$1(),h=G$1(),g=c!==void 0,v=w$1(),S=new ad(g,s?a.bind(v[be$1][oe$2]):a);v[W$1+e]=S,dr(f,h,e+1,t,n,r,o,$e$3(h.consts,i),256),g&&dr(f,h,e+2,c,l,u,d,$e$3(h.consts,m),512)}var sd=class extends rd{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(t,n,r){super(),this.lContainer=t,this.hostLView=n,this.templateTNode=r}get length(){return this.lContainer.length-ie$1}at(t){return this.getLView(t)[oe$2].$implicit}attach(t,n){let r=n[Zn$1];this.needsIndexUpdate||=t!==this.length,lo(this.lContainer,n,t,ur(this.templateTNode,r)),zx(this.lContainer,t)}detach(t){return this.needsIndexUpdate||=t!==this.length-1,Wx(this.lContainer,t),Gx(this.lContainer,t)}create(t,n){let r=As(this.lContainer,this.templateTNode.tView.ssrId);return co(this.hostLView,this.templateTNode,new id(this.lContainer,n,t),{dehydratedView:r})}destroy(t){Gs(t[E$1],t)}updateValue(t,n){this.getLView(t)[oe$2].$implicit=n}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let t=0;t<this.length;t++)this.getLView(t)[oe$2].$index=t}getLView(t){return qx(this.lContainer,t)}};function Ux(e){let t=I$3(null),n=ot$2();try{let r=w$1(),o=r[E$1],i=r[n],a=n+1,s=js(r,a);if(i.liveCollection===void 0)i.liveCollection=new sd(s,r,cd(o,a));else i.liveCollection.reset();let c=i.liveCollection;if(jx(c,e,i.trackByFn,t),c.updateIndexes(),i.hasEmptyBlock){let l=mn$2(),u=c.length===0;if(Qe$2(r,l,u)){let d=n+2,m=js(r,d);if(u){let f=cd(o,d),h=Yb(m,f,r);lo(m,co(r,f,void 0,{dehydratedView:h}),0,ur(f,h))}else o.firstUpdatePass&&WS(m),Yd(m,0)}}}finally{I$3(t)}}function js(e,t){return e[t]}function zx(e,t){if(e.length<=ie$1)return;let r=e[ie$1+t];r&&X0(r)}function Wx(e,t){if(e.length<=ie$1)return;let r=e[ie$1+t];r&&Q0(r)}function Gx(e,t){return si$1(e,t)}function qx(e,t){return Gb(e,t)}function cd(e,t){return Wr(e,t)}function Ov(e,t,n){let r=w$1();if(Qe$2(r,mn$2(),t)){G$1();vS(tr(),r,e,t,r[Y$1],n)}return Ov}function ld(e,t,n,r,o){Zs(t,e,n,o?`class`:`style`,r)}function Bs(e,t,n,r){let o=w$1(),i=o[E$1],a=e+W$1,s=i.firstCreatePass?Qd(a,o,2,t,$d,os(),n,r):i.data[a];if(Et$1(s)){let c=o[rt$2].tracingService;if(c&&c.componentCreate){let l=i.data[s.directiveStart+s.componentOffset];return c.componentCreate(Qb(l),()=>(Ig(e,t,o,s,r),Bs))}}return Ig(e,t,o,s,r),Bs}function Ig(e,t,n,r,o){if(Ud(r,n,e,t,Fv),Ur(r)){let i=n[E$1];Ys(i,n,r),Id(i,r,n)}o!=null&&gi$1(n,r)}function mf(){let e=G$1(),n=zd(ce$4());return e.firstCreatePass&&Xd(e,n),ou(n)&&iu(),nu(),n.classesWithoutHost!=null&&Rw(n)&&ld(e,n,w$1(),n.classesWithoutHost,!0),n.stylesWithoutHost!=null&&Fw(n)&&ld(e,n,w$1(),n.stylesWithoutHost,!1),mf}function Rv(e,t,n,r){return Bs(e,t,n,r),mf(),Rv}function Dn$1(e,t,n,r){let o=w$1(),i=o[E$1],a=e+W$1,s=i.firstCreatePass?bC(a,i,2,t,n,r):i.data[a];return Ud(s,o,e,t,Fv),r!=null&&gi$1(o,s),Dn$1}function En$1(){return ou(zd(ce$4()))&&iu(),nu(),En$1}function _n$2(e,t,n,r){return Dn$1(e,t,n,r),En$1(),_n$2}var Fv=(e,t,n,r,o)=>(Xo$1(!0),mb(t[Y$1],r,fu()));function pf(e,t,n){let r=w$1(),o=r[E$1],i=e+W$1,a=o.firstCreatePass?Qd(i,r,8,`ng-container`,$d,os(),t,n):o.data[i];if(Ud(a,r,e,`ng-container`,Yx),Ur(a)){let s=r[E$1];Ys(s,r,a),Id(s,a,r)}return n!=null&&gi$1(r,a),pf}function hf(){let e=G$1(),n=zd(ce$4());return e.firstCreatePass&&Xd(e,n),hf}function Lv(e,t,n){return pf(e,t,n),hf(),Lv}var Yx=(e,t,n,r,o)=>(Xo$1(!0),x0(t[Y$1],``));function Zx(){return w$1()}function ec(e,t,n){let r=w$1();if(Qe$2(r,mn$2(),t)){G$1();kb(tr(),r,e,t,r[Y$1],n)}return ec}function Pv(e,t,n){let r=w$1(),o=G$1(),i=ce$4();return Kx(o,r,r[Y$1],i,e,t,n),Pv}function jv(e,t,n){let r=w$1(),o=G$1(),i=ce$4();return(i.type&3||n)&&tv(i,o,r,n,r[Y$1],e,t,Xr(i,r,t)),jv}function Kx(e,t,n,r,o,i,a){let s=!0,c=null;if((r.type&3||a)&&(c??=Xr(r,t,i),tv(r,e,t,a,n,o,i,c)&&(s=!1)),s){let l=r.outputs?.[o],u=r.hostDirectiveOutputs?.[o];if(u&&u.length)for(let d=0;d<u.length;d+=2){let m=u[d],f=u[d+1];c??=Xr(r,t,i),ks(r,t,m,f,o,c)}if(l&&l.length)for(let d of l)c??=Xr(r,t,i),ks(r,t,d,o,o,c)}}function Qx(e=1){return vh(e)}function Xx(e,t){let n=null,r=B0(e);for(let o=0;o<t.length;o++){let i=t[o];if(i===`*`){n=o;continue}if(r===null?Db(e,i,!0):$0(r,i))return o}return n}function gr(e){let t=w$1()[be$1][he$2];if(!t.projection){let r=t.projection=Up(e?e.length:1,null),o=r.slice(),i=t.child;for(;i!==null;){if(i.type!==128){let a=e?Xx(i,e):0;a!==null&&(o[a]?o[a].projectionNext=i:r[a]=i,o[a]=i)}i=i.next}}}function ut$3(e,t=0,n,r,o,i){let a=w$1(),s=G$1(),c=r?e+1:null;c!==null&&dr(a,s,c,r,o,i,null,n);let l=uo(s,W$1+e,16,null,n||null);l.projection===null&&(l.projection=t),cu();let d=!a[Zn$1]||ru();a[be$1][he$2].projection[l.projection]===null&&c!==null?Jx(a,s,c):d&&!Hs(l)&&cS(s,a,l)}function Jx(e,t,n){let r=W$1+n,o=t.data[r],i=e[r],a=As(i,o.tView.ssrId);lo(i,co(e,o,void 0,{dehydratedView:a}),0,ur(o,a))}function Bv(e,t,n,r){return fv(e,t,n,r),Bv}function Vv(e,t,n){return dv(e,t,n),Vv}function eN(e){let t=w$1(),n=G$1(),r=ss();Qo(r+1);let o=nf(n,r);if(e.dirty&&Jp(t)===((o.metadata.flags&2)===2)){if(o.matches===null)e.reset([]);else{let i=pv(t,r);e.reset(i,Gg),e.notifyOnChanges()}return!0}return!1}function tN(){return tf(w$1(),ss())}function Hv(e,t,n,r,o){return gv(t,fv(e,n,r,o)),Hv}function $v(e,t,n,r){return gv(e,dv(t,n,r)),$v}function nN(e=1){Qo(ss()+e)}function rN(e){return es(ch(),W$1+e)}function Ds(e,t){return e<<17|t<<2}function fr(e){return e>>17&32767}function oN(e){return(e&2)==2}function iN(e,t){return e&131071|t<<17}function ud(e){return e|2}function ro(e){return(e&131068)>>2}function Su(e,t){return e&-131069|t<<2}function aN(e){return(e&1)===1}function dd(e){return e|1}function sN(e,t,n,r,o,i){let a=i?t.classBindings:t.styleBindings,s=fr(a),c=ro(a);e[r]=n;let l=!1,u;if(Array.isArray(n)){let d=n;u=d[1],(u===null||Pr(d,u)>0)&&(l=!0)}else u=n;if(o)if(c!==0){let m=fr(e[s+1]);e[r+1]=Ds(m,s),m!==0&&(e[m+1]=Su(e[m+1],r)),e[s+1]=iN(e[s+1],r)}else e[r+1]=Ds(s,0),s!==0&&(e[s+1]=Su(e[s+1],r)),s=r;else e[r+1]=Ds(c,0),s===0?s=r:e[c+1]=Su(e[c+1],r),c=r;l&&(e[r+1]=ud(e[r+1])),wg(e,u,r,!0),wg(e,u,r,!1),cN(t,u,e,r,i),a=Ds(s,c),i?t.classBindings=a:t.styleBindings=a}function cN(e,t,n,r,o){let i=o?e.residualClasses:e.residualStyles;i!=null&&typeof t==`string`&&Pr(i,t)>=0&&(n[r+1]=dd(n[r+1]))}function wg(e,t,n,r){let o=e[n+1],i=t===null,a=r?fr(o):ro(o),s=!1;for(;a!==0&&(s===!1||i);){let c=e[a],l=e[a+1];lN(c,t)&&(s=!0,e[a+1]=r?dd(l):ud(l)),a=r?fr(l):ro(l)}s&&(e[n+1]=r?ud(o):dd(o))}function lN(e,t){return e===null||t==null||(Array.isArray(e)?e[1]:e)===t?!0:Array.isArray(e)&&typeof t==`string`?Pr(e,t)>=0:!1}var me$3={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function Uv(e){return e.substring(me$3.key,me$3.keyEnd)}function uN(e){return e.substring(me$3.value,me$3.valueEnd)}function dN(e){return Gv(e),zv(e,oo(e,0,me$3.textEnd))}function zv(e,t){let n=me$3.textEnd;return n===t?-1:(t=me$3.keyEnd=mN(e,me$3.key=t,n),oo(e,t,n))}function fN(e){return Gv(e),Wv(e,oo(e,0,me$3.textEnd))}function Wv(e,t){let n=me$3.textEnd,r=me$3.key=oo(e,t,n);return n===r?-1:(r=me$3.keyEnd=pN(e,r,n),r=Sg(e,r,n,58),r=me$3.value=oo(e,r,n),r=me$3.valueEnd=hN(e,r,n),Sg(e,r,n,59))}function Gv(e){me$3.key=0,me$3.keyEnd=0,me$3.value=0,me$3.valueEnd=0,me$3.textEnd=e.length}function oo(e,t,n){for(;t<n&&e.charCodeAt(t)<=32;)t++;return t}function mN(e,t,n){for(;t<n&&e.charCodeAt(t)>32;)t++;return t}function pN(e,t,n){let r;for(;t<n&&((r=e.charCodeAt(t))===45||r===95||(r&-33)>=65&&(r&-33)<=90||r>=48&&r<=57);)t++;return t}function Sg(e,t,n,r){return t=oo(e,t,n),t<n&&t++,t}function hN(e,t,n){let r=-1,o=-1,i=-1,a=t,s=a;for(;a<n;){let c=e.charCodeAt(a++);if(c===59)return s;c===34||c===39?s=a=Cg(e,c,a,n):t===a-4&&i===85&&o===82&&r===76&&c===40?s=a=Cg(e,41,a,n):c>32&&(s=a),i=o,o=r,r=c&-33}return s}function Cg(e,t,n,r){let o=-1,i=n;for(;i<r;){let a=e.charCodeAt(i++);if(a==t&&o!==92)return i;a==92&&o===92?o=0:o=a}throw new Error}function tc(e,t,n){return qv(e,t,n,!1),tc}function In$1(e,t){return qv(e,t,null,!0),In$1}function gN(e){Yv(Qv,bN,e,!1)}function bN(e,t){for(let n=fN(t);n>=0;n=Wv(t,n))Qv(e,Uv(t),uN(t))}function Ei(e){Yv(wN,vN,e,!0)}function vN(e,t){for(let n=dN(t);n>=0;n=zv(t,n))zo(e,Uv(t),!0)}function qv(e,t,n,r){let o=w$1(),i=G$1(),a=is(2);if(i.firstUpdatePass&&Kv(i,e,a,r),t!==Ne&&Qe$2(o,a,t)){let s=i.data[ot$2()];Xv(i,s,o,o[Y$1],e,o[a+1]=CN(t,n),r,a)}}function Yv(e,t,n,r){let o=G$1(),i=is(2);o.firstUpdatePass&&Kv(o,null,i,r);let a=w$1();if(n!==Ne&&Qe$2(a,i,n)){let s=o.data[ot$2()];if(Jv(s,r)&&!Zv(o,i)){let c=r?s.classesWithoutHost:s.stylesWithoutHost;c!==null&&(n=$a$1(c,n||``)),ld(o,s,a,n,r)}else SN(o,s,a,a[Y$1],a[i+1],a[i+1]=IN(e,t,n),r,i)}}function Zv(e,t){return t>=e.expandoStartIndex}function Kv(e,t,n,r){let o=e.data;if(o[n+1]===null){let i=o[ot$2()],a=Zv(e,n);Jv(i,r)&&t===null&&!a&&(t=!1),t=yN(o,i,t,r),sN(o,i,t,n,a,r)}}function yN(e,t,n,r){let o=ph(e),i=r?t.residualClasses:t.residualStyles;if(o===null)(r?t.classBindings:t.styleBindings)===0&&(n=Cu(null,e,t,n,r),n=ui$1(n,t.attrs,r),i=null);else{let a=t.directiveStylingLast;if(a===-1||e[a]!==o)if(n=Cu(o,e,t,n,r),i===null){let c=DN(e,t,r);c!==void 0&&Array.isArray(c)&&(c=Cu(null,e,t,c[1],r),c=ui$1(c,t.attrs,r),EN(e,t,r,c))}else i=_N(e,t,r)}return i!==void 0&&(r?t.residualClasses=i:t.residualStyles=i),n}function DN(e,t,n){let r=n?t.classBindings:t.styleBindings;if(ro(r)!==0)return e[fr(r)]}function EN(e,t,n,r){let o=n?t.classBindings:t.styleBindings;e[fr(o)]=r}function _N(e,t,n){let r,o=t.directiveEnd;for(let i=1+t.directiveStylingLast;i<o;i++){let a=e[i].hostAttrs;r=ui$1(r,a,n)}return ui$1(r,t.attrs,n)}function Cu(e,t,n,r,o){let i=null,a=n.directiveEnd,s=n.directiveStylingLast;for(s===-1?s=n.directiveStart:s++;s<a&&(i=t[s],r=ui$1(r,i.hostAttrs,o),i!==e);)s++;return e!==null&&(n.directiveStylingLast=s),r}function ui$1(e,t,n){let r=n?1:2,o=-1;if(t!==null)for(let i=0;i<t.length;i++){let a=t[i];typeof a==`number`?o=a:o===r&&(Array.isArray(e)||(e=e===void 0?[]:[``,e]),zo(e,a,n?!0:t[++i]))}return e===void 0?null:e}function IN(e,t,n){if(n==null||n===``)return Ee$1;let r=[],o=Ie$1(n);if(Array.isArray(o))for(let i=0;i<o.length;i++)e(r,o[i],!0);else if(o instanceof Set)for(let i of o)e(r,i,!0);else if(typeof o==`object`)for(let i in o)Object.hasOwn(o,i)&&e(r,i,o[i]);else typeof o==`string`&&t(r,o);return r}function Qv(e,t,n){zo(e,t,Ie$1(n))}function wN(e,t,n){let r=String(t);r!==``&&!r.includes(` `)&&zo(e,r,n)}function SN(e,t,n,r,o,i,a,s){o===Ne&&(o=Ee$1);let c=0,l=0,u=0<o.length?o[0]:null,d=0<i.length?i[0]:null;for(;u!==null||d!==null;){let m=c<o.length?o[c+1]:void 0,f=l<i.length?i[l+1]:void 0,h=null,g;u===d?(c+=2,l+=2,m!==f&&(h=d,g=f)):d===null||u!==null&&u<d?(c+=2,h=u):(l+=2,h=d,g=f),h!==null&&Xv(e,t,n,r,h,g,a,s),u=c<o.length?o[c]:null,d=l<i.length?i[l]:null}}function Xv(e,t,n,r,o,i,a,s){if(!(t.type&3))return;let c=e.data,l=c[s+1];if(!Vs(aN(l)?xg(c,t,n,o,ro(l),a):void 0)){Vs(i)||oN(l)&&(i=xg(c,null,n,o,s,a));uS(r,a,Kl(ot$2(),n),o,i)}}function xg(e,t,n,r,o,i){let a=t===null,s;for(;o>0;){let c=e[o],l=Array.isArray(c),u=l?c[1]:c,d=u===null,m=n[o+1];m===Ne&&(m=d?Ee$1:void 0);let f=d?Ya(m,r):u===r?m:void 0;if(l&&!Vs(f)&&(f=Ya(c,r)),Vs(f)&&(s=f,a))return s;let h=e[o+1];o=a?fr(h):ro(h)}if(t!==null){let c=i?t.residualClasses:t.residualStyles;c!=null&&(s=Ya(c,r))}return s}function Vs(e){return e!==void 0}function CN(e,t){return e==null||e===``||(typeof t==`string`?e=Ie$1(e)+t:typeof e==`object`&&(e=Ha$2(Ie$1(e)))),e}function Jv(e,t){return(e.flags&(t?8:16))!==0}function xN(e,t=``){let n=w$1(),r=G$1(),o=e+W$1,i=r.firstCreatePass?uo(r,o,1,t,null):r.data[o],a=NN(r,n,i,t);n[o]=a,us()&&Pd(r,n,a,i),Gr(i,!1)}var NN=(e,t,n,r)=>(Xo$1(!0),S0(t[Y$1],r));function TN(e,t,n,r=``){return Qe$2(e,mn$2(),n)?t+Yn$2(n)+r:Ne}function MN(e,t,n,r,o,i=``){let s=ev(e,lh(),n,o);return is(2),s?t+Yn$2(n)+r+Yn$2(o)+i:Ne}function ey(e){return gf(``,e),ey}function gf(e,t,n){let r=w$1(),o=TN(r,e,t,n);return o!==Ne&&ny(r,ot$2(),o),gf}function ty(e,t,n,r,o){let i=w$1(),a=MN(i,e,t,n,r,o);return a!==Ne&&ny(i,ot$2(),a),ty}function ny(e,t,n){let r=Kl(t,e);C0(e[Y$1],r,n)}function Ng(e,t,n){let r=G$1();r.firstCreatePass&&ry(t,r.data,r.blueprint,_t$4(e),n)}function ry(e,t,n,r,o){if(e=fe$2(e),Array.isArray(e))for(let i=0;i<e.length;i++)ry(e[i],t,n,r,o);else{let i=G$1(),a=w$1(),s=ce$4(),c=zn$1(e)?e:fe$2(e.provide),l=Gl(e),u=s.providerIndexes&1048575,d=s.directiveStart,m=s.providerIndexes>>20;if(zn$1(e)||!e.multi){let f=new sr(l,o,lt$1,null),h=Nu(c,t,o?u:u+m,d);h===-1?(Au(Ms(s,a),i,c),xu(i,e,t.length),t.push(c),s.directiveStart++,s.directiveEnd++,o&&(s.providerIndexes+=1048576),n.push(f),a.push(f)):(n[h]=f,a[h]=f)}else{let f=Nu(c,t,u+m,d),h=Nu(c,t,u,u+m),g=f>=0&&n[f],v=h>=0&&n[h];if(o&&!v||!o&&!g){Au(Ms(s,a),i,c);let y=ON(o?kN:AN,n.length,o,r,l,e);!o&&v&&(n[h].providerFactory=y),xu(i,e,t.length,0),t.push(c),s.directiveStart++,s.directiveEnd++,o&&(s.providerIndexes+=1048576),n.push(y),a.push(y)}else{let y=oy(n[o?h:f],l,!o&&r);xu(i,e,f>-1?f:h,y)}!o&&r&&v&&n[h].componentProviders++}}}function xu(e,t,n,r){let o=zn$1(t),i=Yp(t);if(o||i){let c=(i?fe$2(t.useClass):t).prototype.ngOnDestroy;if(c){let l=e.destroyHooks||(e.destroyHooks=[]);if(!o&&t.multi){let u=l.indexOf(n);u===-1?l.push(n,[r,c]):l[u+1].push(r,c)}else l.push(n,c)}}}function oy(e,t,n){return n&&e.componentProviders++,e.multi.push(t)-1}function Nu(e,t,n,r){for(let o=n;o<r;o++)if(t[o]===e)return o;return-1}function AN(e,t,n,r,o){return fd(this.multi,[])}function kN(e,t,n,r,o){let i=this.multi,a;if(this.providerFactory){let s=this.providerFactory.componentProviders,c=oi$1(r,r[E$1],this.providerFactory.index,o);a=c.slice(0,s),fd(i,a);for(let l=s;l<c.length;l++)a.push(c[l])}else a=[],fd(i,a);return a}function fd(e,t){for(let n=0;n<e.length;n++){let r=e[n];t.push(r())}return t}function ON(e,t,n,r,o,i){let a=new sr(e,n,lt$1,null);return a.multi=[],a.index=t,a.componentProviders=0,oy(a,o,r&&!n),a}function iy(e,t){return n=>{n.providersResolver=(r,o)=>Ng(r,o?o(e):e,!1),t&&(n.viewProvidersResolver=(r,o)=>Ng(r,o?o(t):t,!0))}}function RN(e,t){let n=Ko()+e,r=w$1();return r[n]===Ne?Kd(r,n,t()):KS(r,n)}function FN(e,t,n){return sy(w$1(),Ko(),e,t,n)}function ay(e,t){let n=e[t];return n===Ne?void 0:n}function sy(e,t,n,r,o,i){let a=t+n;return Qe$2(e,a,o)?Kd(e,a+1,i?r.call(i,o):r(o)):ay(e,a+1)}function LN(e,t,n,r,o,i,a){let s=t+n;return ev(e,s,o,i)?Kd(e,s+2,a?r.call(a,o,i):r(o,i)):ay(e,s+2)}function PN(e,t){let n=G$1(),r,o=e+W$1;n.firstCreatePass?(r=jN(t,n.pipeRegistry),n.data[o]=r,r.onDestroy&&(n.destroyHooks??=[]).push(o,r.onDestroy)):r=n.data[o];let i=r.factory||(r.factory=an(r.type,!0)),s=Se(lt$1);try{let c=Ts(!1),l=i();return Ts(c),Ql(n,w$1(),o,l),l}finally{Se(s)}}function jN(e,t){if(t)for(let n=t.length-1;n>=0;n--){let r=t[n];if(e===r.name)return r}}function BN(e,t,n){let r=e+W$1,o=w$1(),i=es(o,r);return cy(o,r)?sy(o,Ko(),t,i.transform,n,i):i.transform(n)}function VN(e,t,n,r){let o=e+W$1,i=w$1(),a=es(i,o);return cy(i,o)?LN(i,Ko(),t,a.transform,n,r,a):a.transform(n,r)}function cy(e,t){return e[E$1].data[t].pure}function HN(e,t){return Ks(e,t)}var ly=(()=>{class e{applicationErrorHandler=p$1(jt$2);appRef=p$1(yn$1);taskService=p$1(nr);ngZone=p$1(V);zonelessEnabled=p$1(Jo);tracing=p$1(St$1,{optional:!0});zoneIsDefined=typeof Zone<`u`&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new te;innerNgZone=this.zoneIsDefined?this.ngZone._inner??null:null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(p$1(gu,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let n=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(n);return}this.switchToMicrotaskScheduler(),this.taskService.remove(n)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let n=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(n)})})}notify(n){if(!this.zonelessEnabled&&n===5)return;switch(n){case 0:case 2:this.appRef.dirtyFlags|=2;break;case 3:case 4:case 5:case 1:this.appRef.dirtyFlags|=4;break;case 6:this.appRef.dirtyFlags|=2;break;case 12:this.appRef.dirtyFlags|=16;break;case 13:this.appRef.dirtyFlags|=2;break;case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let r=this.useMicrotaskScheduler?Sh:mu;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.innerNgZone!==null&&this.isInNgZone())}isInNgZone(){let n=Zone.current;for(;n;){if(n===this.innerNgZone)return!0;n=n.parent}return!1}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let n=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(r){this.applicationErrorHandler(r)}finally{this.taskService.remove(n),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let n=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(n)}}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();function uy(){return[{provide:yt$4,useExisting:ly},{provide:V,useClass:Vo},{provide:Jo,useValue:!0}]}var _i$1=class{destroyed=!1;listeners=null;errorHandler=p$1(Ge$2,{optional:!0});isEmitting=!1;hasNullListeners=!1;destroyRef=p$1(Ve);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(t){if(this.destroyed)throw new _(953,!1);return(this.listeners??=[]).push(t),{unsubscribe:()=>{let n=this.listeners?this.listeners.indexOf(t):-1;n>-1&&(this.isEmitting?(this.hasNullListeners=!0,this.listeners[n]=null):this.listeners.splice(n,1))}}}emit(t){if(this.destroyed){console.warn(sn(953,!1));return}if(this.listeners===null)return;this.isEmitting=!0;let n=I$3(null);try{for(let r of this.listeners)try{r!==null&&r(t)}catch(o){this.errorHandler?.handleError(o)}}finally{this.hasNullListeners&&(this.hasNullListeners=!1,this.listeners&&$N(this.listeners)),I$3(n),this.isEmitting=!1}}};function $N(e){let t=e.length-1;for(;t>-1;)e[t]===null&&e.splice(t,1),t--}function nc(e,t){return Fo(e,t?.equal)}function rc(e){return Ap(e)}function Ey(e,t){let n=Object.create(md);n.value=e,n.transformFn=t?.transform;function r(){if(kt$1(n),n.value===io)throw new _(-950,null);return n.value}return r[le$2]=n,r}var dy=class{attributeName;constructor(t){this.attributeName=t}__NG_ELEMENT_ID__=()=>gd(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function s5(e){return new _i$1}function fy(e,t){return Ey(e,t)}function tT(e){return Ey(io,e)}var go=(fy.required=tT,fy);function _y(e,t){let n=Object.create(md),r=new _i$1;n.value=e;function o(){return kt$1(n),my(n.value),n.value}return o[le$2]=n,o.asReadonly=ds.bind(o),o.set=i=>{n.equal(n.value,i)||(rn(n,i),r.emit(i))},o.update=i=>{my(n.value),o.set(i(n.value))},o.subscribe=r.subscribe.bind(r),o.destroyRef=r.destroyRef,o}function my(e){if(e===io)throw new _(952,!1)}function py(e,t){return _y(e,t)}function nT(e){return _y(io,e)}var Me$2=(py.required=nT,py);function hy(e,t){return of(t)}function rT(e,t){return af(t)}var c5=(hy.required=rT,hy);function gy(e,t){return of(t)}function oT(e,t){return af(t)}var l5=(gy.required=oT,gy);function u5(e,t){return hv(t)}var vf=class{supports(t){return Zd(t)}create(t){return new yf(t)}};var aT=(e,t)=>t;var yf=class{length=0;collection;_linkedRecords=null;_unlinkedRecords=null;_previousItHead=null;_itHead=null;_itTail=null;_additionsHead=null;_additionsTail=null;_movesHead=null;_movesTail=null;_removalsHead=null;_removalsTail=null;_identityChangesHead=null;_identityChangesTail=null;_trackByFn;constructor(t){this._trackByFn=t||aT}forEachItem(t){let n;for(n=this._itHead;n!==null;n=n._next)t(n)}forEachOperation(t){let n=this._itHead,r=this._removalsHead,o=0,i=null;for(;n||r;){let a=!r||n&&n.currentIndex<by(r,o,i)?n:r,s=by(a,o,i),c=a.currentIndex;if(a===r)o--,r=r._nextRemoved;else if(n=n._next,a.previousIndex==null)o++;else{i||(i=[]);let l=s-o,u=c-o;if(l!=u){for(let m=0;m<l;m++){let f=m<i.length?i[m]:i[m]=0,h=f+m;u<=h&&h<l&&(i[m]=f+1)}let d=a.previousIndex;i[d]=u-l}}s!==c&&t(a,s,c)}}forEachPreviousItem(t){let n;for(n=this._previousItHead;n!==null;n=n._nextPrevious)t(n)}forEachAddedItem(t){let n;for(n=this._additionsHead;n!==null;n=n._nextAdded)t(n)}forEachMovedItem(t){let n;for(n=this._movesHead;n!==null;n=n._nextMoved)t(n)}forEachRemovedItem(t){let n;for(n=this._removalsHead;n!==null;n=n._nextRemoved)t(n)}forEachIdentityChange(t){let n;for(n=this._identityChangesHead;n!==null;n=n._nextIdentityChange)t(n)}diff(t){if(t??=[],!Zd(t))throw new _(900,!1);return this.check(t)?this:null}onDestroy(){}check(t){this._reset();let n=this._itHead,r=!1,o,i,a;if(Array.isArray(t)){this.length=t.length;for(let s=0;s<this.length;s++)i=t[s],a=this._trackByFn(s,i),n===null||!Object.is(n.trackById,a)?(n=this._mismatch(n,i,a,s),r=!0):(r&&(n=this._verifyReinsertion(n,i,a,s)),Object.is(n.item,i)||this._addIdentityChange(n,i)),n=n._next}else o=0,Xb(t,s=>{a=this._trackByFn(o,s),n===null||!Object.is(n.trackById,a)?(n=this._mismatch(n,s,a,o),r=!0):(r&&(n=this._verifyReinsertion(n,s,a,o)),Object.is(n.item,s)||this._addIdentityChange(n,s)),n=n._next,o++}),this.length=o;return this._truncate(n),this.collection=t,this.isDirty}get isDirty(){return this._additionsHead!==null||this._movesHead!==null||this._removalsHead!==null||this._identityChangesHead!==null}_reset(){if(this.isDirty){let t;for(t=this._previousItHead=this._itHead;t!==null;t=t._next)t._nextPrevious=t._next;for(t=this._additionsHead;t!==null;t=t._nextAdded)t.previousIndex=t.currentIndex;for(this._additionsHead=this._additionsTail=null,t=this._movesHead;t!==null;t=t._nextMoved)t.previousIndex=t.currentIndex;this._movesHead=this._movesTail=null,this._removalsHead=this._removalsTail=null,this._identityChangesHead=this._identityChangesTail=null}}_mismatch(t,n,r,o){let i;return t===null?i=this._itTail:(i=t._prev,this._remove(t)),t=this._unlinkedRecords===null?null:this._unlinkedRecords.get(r,null),t!==null?(Object.is(t.item,n)||this._addIdentityChange(t,n),this._reinsertAfter(t,i,o)):(t=this._linkedRecords===null?null:this._linkedRecords.get(r,o),t!==null?(Object.is(t.item,n)||this._addIdentityChange(t,n),this._moveAfter(t,i,o)):t=this._addAfter(new Df(n,r),i,o)),t}_verifyReinsertion(t,n,r,o){let i=this._unlinkedRecords===null?null:this._unlinkedRecords.get(r,null);return i!==null?t=this._reinsertAfter(i,t._prev,o):t.currentIndex!=o&&(t.currentIndex=o,this._addToMoves(t,o)),t}_truncate(t){for(;t!==null;){let n=t._next;this._addToRemovals(this._unlink(t)),t=n}this._unlinkedRecords!==null&&this._unlinkedRecords.clear(),this._additionsTail!==null&&(this._additionsTail._nextAdded=null),this._movesTail!==null&&(this._movesTail._nextMoved=null),this._itTail!==null&&(this._itTail._next=null),this._removalsTail!==null&&(this._removalsTail._nextRemoved=null),this._identityChangesTail!==null&&(this._identityChangesTail._nextIdentityChange=null)}_reinsertAfter(t,n,r){this._unlinkedRecords!==null&&this._unlinkedRecords.remove(t);let o=t._prevRemoved,i=t._nextRemoved;return o===null?this._removalsHead=i:o._nextRemoved=i,i===null?this._removalsTail=o:i._prevRemoved=o,this._insertAfter(t,n,r),this._addToMoves(t,r),t}_moveAfter(t,n,r){return this._unlink(t),this._insertAfter(t,n,r),this._addToMoves(t,r),t}_addAfter(t,n,r){return this._insertAfter(t,n,r),this._additionsTail===null?this._additionsTail=this._additionsHead=t:this._additionsTail=this._additionsTail._nextAdded=t,t}_insertAfter(t,n,r){let o=n===null?this._itHead:n._next;return t._next=o,t._prev=n,o===null?this._itTail=t:o._prev=t,n===null?this._itHead=t:n._next=t,this._linkedRecords===null&&(this._linkedRecords=new ic),this._linkedRecords.put(t),t.currentIndex=r,t}_remove(t){return this._addToRemovals(this._unlink(t))}_unlink(t){this._linkedRecords!==null&&this._linkedRecords.remove(t);let n=t._prev,r=t._next;return n===null?this._itHead=r:n._next=r,r===null?this._itTail=n:r._prev=n,t}_addToMoves(t,n){return t.previousIndex===n||(this._movesTail===null?this._movesTail=this._movesHead=t:this._movesTail=this._movesTail._nextMoved=t),t}_addToRemovals(t){return this._unlinkedRecords===null&&(this._unlinkedRecords=new ic),this._unlinkedRecords.put(t),t.currentIndex=null,t._nextRemoved=null,this._removalsTail===null?(this._removalsTail=this._removalsHead=t,t._prevRemoved=null):(t._prevRemoved=this._removalsTail,this._removalsTail=this._removalsTail._nextRemoved=t),t}_addIdentityChange(t,n){return t.item=n,this._identityChangesTail===null?this._identityChangesTail=this._identityChangesHead=t:this._identityChangesTail=this._identityChangesTail._nextIdentityChange=t,t}};var Df=class{item;trackById;currentIndex=null;previousIndex=null;_nextPrevious=null;_prev=null;_next=null;_prevDup=null;_nextDup=null;_prevRemoved=null;_nextRemoved=null;_nextAdded=null;_nextMoved=null;_nextIdentityChange=null;constructor(t,n){this.item=t,this.trackById=n}};var Ef=class{_head=null;_tail=null;add(t){this._head===null?(this._head=this._tail=t,t._nextDup=null,t._prevDup=null):(this._tail._nextDup=t,t._prevDup=this._tail,t._nextDup=null,this._tail=t)}get(t,n){let r;for(r=this._head;r!==null;r=r._nextDup)if((n===null||n<=r.currentIndex)&&Object.is(r.trackById,t))return r;return null}remove(t){let n=t._prevDup,r=t._nextDup;return n===null?this._head=r:n._nextDup=r,r===null?this._tail=n:r._prevDup=n,this._head===null}};var ic=class{map=/* @__PURE__ */ new Map;put(t){let n=t.trackById,r=this.map.get(n);r||(r=new Ef,this.map.set(n,r)),r.add(t)}get(t,n){let r=t,o=this.map.get(r);return o?o.get(t,n):null}remove(t){let n=t.trackById;return this.map.get(n).remove(t)&&this.map.delete(n),t}get isEmpty(){return this.map.size===0}clear(){this.map.clear()}};function by(e,t,n){let r=e.previousIndex;if(r===null)return r;let o=0;return n&&r<n.length&&(o=n[r]),r+t+o}function vy(){return new Iy([new vf])}var Iy=(()=>{class e{factories;static ɵprov=L$1({token:e,providedIn:`root`,factory:vy});constructor(n){this.factories=n}static create(n,r){if(r!=null){let o=r.factories.slice();n=n.concat(o)}return new e(n)}static extend(n){return{provide:e,useFactory:()=>{let r=p$1(e,{optional:!0,skipSelf:!0});return e.create(n,r||vy())}}}find(n){let r=this.factories.find(o=>o.supports(n));if(r!=null)return r;throw new _(901,!1)}}return e})();var ac=(()=>{class e{static __NG_ELEMENT_ID__=sT}return e})();function sT(e){return cT(ce$4(),w$1(),(e&16)===16)}function cT(e,t,n){if(Et$1(e)&&!n){let r=Ke$2(e.index,t);return new bn(r,r)}else if(e.type&175){let r=t[be$1];return new bn(r,t)}return null}var _f=new D(``);var lT=new D(``);function Ii(e){return!e.moduleRef}function uT(e){let t=Ii(e)?e.r3Injector:e.moduleRef.injector,n=t.get(V);return n.run(()=>{Ii(e)?e.r3Injector.resolveInjectorInitializers():e.moduleRef.resolveInjectorInitializers();let r=t.get(jt$2),o;if(n.runOutsideAngular(()=>{o=n.onError.subscribe({next:r})}),Ii(e)){let i=()=>t.destroy(),a=e.platformInjector.get(_f);a.add(i),t.onDestroy(()=>{o.unsubscribe(),a.delete(i)})}else{let i=()=>e.moduleRef.destroy(),a=e.platformInjector.get(_f);a.add(i),e.moduleRef.onDestroy(()=>{ri$1(e.allPlatformModules,e.moduleRef),o.unsubscribe(),a.delete(i)})}return fT(r,n,()=>{let i=t.get(nr),a=i.add(),s=t.get(cf);return s.runInitializers(),s.donePromise.then(()=>{if(!t.get(lT,!0))return Ii(e)?t.get(yn$1):(e.allPlatformModules.push(e.moduleRef),e.moduleRef);if(Ii(e)){let l=t.get(yn$1);return e.rootComponent!==void 0&&l.bootstrap(e.rootComponent),l}else return dT?.(e.moduleRef,e.allPlatformModules),e.moduleRef}).finally(()=>{i.remove(a)})})})}var dT;function fT(e,t,n){try{let r=n();return vi$1(r)?r.catch(o=>{throw t.runOutsideAngular(()=>e(o)),o}):r}catch(r){throw t.runOutsideAngular(()=>e(r)),r}}var oc=null;function mT(e=[],t){return Z$2.create({name:t,providers:[{provide:Wo,useValue:`platform`},{provide:_f,useValue:/* @__PURE__ */ new Set([()=>oc=null])},...e]})}function pT(e=[]){if(oc)return oc;let t=mT(e);return oc=t,Mv(),hT(t),t}function hT(e){let t=e.get(fs,null);Qa(e,()=>{t?.forEach(n=>n())})}function wy(e){let{rootComponent:t,appProviders:n,platformProviders:r,platformRef:o}=e;H$2(P.BootstrapApplicationStart);try{let i=o?.injector??pT(r);return uT({r3Injector:new li({providers:[uy(),Mh,...n||[]],parent:i,debugName:``,runEnvironmentInitializers:!1}).injector,platformInjector:i,rootComponent:t})}catch(i){return Promise.reject(i)}finally{H$2(P.BootstrapApplicationEnd)}}function Pe$1(e){return typeof e==`boolean`?e:e!=null&&e!==`false`}function wi(e,t=NaN){return!isNaN(parseFloat(e))&&!isNaN(Number(e))?Number(e):t}var bf=Symbol(`NOT_SET`);var Sy=/* @__PURE__ */ new Set;var gT=se$3(R$1({},kr),{kind:`afterRenderEffectPhase`,consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,value:bf,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=!0}this.sequence.scheduler.notify(7)},phaseFn(e){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=!1,this.value!==bf&&!Mr(this))return this.signal;try{for(let o of this.cleanup??Sy)o()}finally{this.cleanup?.clear()}let t=[];e!==void 0&&t.push(e),t.push(this.registerCleanupFn);let n=tn(this),r;try{r=this.userFn.apply(null,t)}finally{Hn$1(this,n)}return(this.value===bf||!this.equal(this.value,r))&&(this.value=r,this.version++),this.signal}});var If=class extends ii{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(t,n,r,o,i,a=null,s){super(t,[void 0,void 0,void 0,void 0],r,!1,i.get(Ve),a),this.scheduler=o;for(let c of Od){let l=n[c];if(l===void 0)continue;let u=Object.create(gT);u.sequence=this,u.phase=c,u.userFn=l,u.dirty=!0,u.signal=()=>(kt$1(u),u.value),u.signal[le$2]=u,u.registerCleanupFn=d=>(u.cleanup??=/* @__PURE__ */ new Set).add(d),this.nodes[c]=u,this.hooks[c]=d=>u.phaseFn(d)}}afterRun(){super.afterRun(),this.lastPhase=null}destroy(){if(this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();super.destroy();for(let t of this.nodes)if(t)try{for(let n of t.cleanup??Sy)n()}finally{nn(t)}}};function f5(e,t){let n=t?.injector??p$1(Z$2),r=n.get(yt$4),o=n.get(Ws),i=n.get(St$1,null,{optional:!0});o.impl??=n.get(Rd);let a=e;typeof a==`function`&&(a={mixedReadWrite:e});let s=n.get(qr,null,{optional:!0}),c=new If(o.impl,[a.earlyRead,a.write,a.mixedReadWrite,a.read],s?.view,r,n,i?.snapshot(null),void 0);return o.impl.register(c),c}function Cy(e,t){let n=Lt$2(e),r=t.elementInjector||Br(),i=new no(n).create(r,t.projectableNodes,t.hostElement,t.environmentInjector,t.directives,t.bindings);return t.onError&&(i.hostView._lView[$r]=t.onError),i}var xy=null;function Wt$3(){return xy}function wf(e){xy??=e}var Si=class{};var sc=(()=>{class e{historyGo(n){throw new Error(``)}static ɵfac=function(r){return new(r||e)};static ɵprov=L$1({token:e,factory:()=>p$1(Ny),providedIn:`platform`})}return e})();var Ny=(()=>{class e extends sc{_location;_history;_doc=p$1(j$1);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Wt$3().getBaseHref(this._doc)}onPopState(n){let r=Wt$3().getGlobalEventTarget(this._doc,`window`);return r.addEventListener(`popstate`,n,!1),()=>r.removeEventListener(`popstate`,n)}onHashChange(n){let r=Wt$3().getGlobalEventTarget(this._doc,`window`);return r.addEventListener(`hashchange`,n,!1),()=>r.removeEventListener(`hashchange`,n)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(n){this._location.pathname=n}pushState(n,r,o){this._history.pushState(n,r,o)}replaceState(n,r,o){this._history.replaceState(n,r,o)}forward(){this._history.forward()}back(){this._history.back()}historyGo(n=0){this._history.go(n)}getState(){return this._history.state}static ɵfac=function(r){return new(r||e)};static ɵprov=L$1({token:e,factory:()=>new e,providedIn:`platform`})}return e})();function Ay(e,t){return e?t?e.endsWith(`/`)?t.startsWith(`/`)?e+t.slice(1):e+t:t.startsWith(`/`)?e+t:`${e}/${t}`:e:t}function Ty(e){let t=e.search(/#|\?|$/);return e[t-1]===`/`?e.slice(0,t-1)+e.slice(t):e}function wn$1(e){return e&&e[0]!==`?`?`?${e}`:e}var cc=(()=>{class e{historyGo(n){throw new Error(``)}static ɵfac=function(r){return new(r||e)};static ɵprov=L$1({token:e,factory:()=>p$1(vT),providedIn:`root`})}return e})();var bT=new D(``);var vT=(()=>{class e extends cc{_platformLocation;_baseHref;_removeListenerFns=[];constructor(n,r){super(),this._platformLocation=n,this._baseHref=r??this._platformLocation.getBaseHrefFromDOM()??p$1(j$1).location?.origin??``}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(n){this._removeListenerFns.push(this._platformLocation.onPopState(n),this._platformLocation.onHashChange(n))}getBaseHref(){return this._baseHref}prepareExternalUrl(n){return Ay(this._baseHref,n)}path(n=!1){let r=this._platformLocation.pathname+wn$1(this._platformLocation.search),o=this._platformLocation.hash;return o&&n?`${r}${o}`:r}pushState(n,r,o,i){let a=this.prepareExternalUrl(o+wn$1(i));this._platformLocation.pushState(n,r,a)}replaceState(n,r,o,i){let a=this.prepareExternalUrl(o+wn$1(i));this._platformLocation.replaceState(n,r,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(n=0){this._platformLocation.historyGo?.(n)}static ɵfac=function(r){return new(r||e)(F$1(sc),F$1(bT,8))};static ɵprov=L$1({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var ky=(()=>{class e{_subject=new U$1;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(n){this._locationStrategy=n;let r=this._locationStrategy.getBaseHref();this._basePath=ET(Ty(My(r))),this._locationStrategy.onPopState(o=>{let i={url:this.path(!0),pop:!0,state:o.state,type:o.type};o.hasUAVisualTransition&&(i.hasUAVisualTransition=!0),this._subject.next(i)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(n=!1){return this.normalize(this._locationStrategy.path(n))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(n,r=``){return this.path()==this.normalize(n+wn$1(r))}normalize(n){return e.stripTrailingSlash(DT(this._basePath,My(n)))}prepareExternalUrl(n){return n&&n[0]!==`/`&&(n=`/`+n),this._locationStrategy.prepareExternalUrl(n)}go(n,r=``,o=null){this._locationStrategy.pushState(o,``,n,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(n+wn$1(r)),o)}replaceState(n,r=``,o=null){this._locationStrategy.replaceState(o,``,n,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(n+wn$1(r)),o)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(n=0){this._locationStrategy.historyGo?.(n)}onUrlChange(n){return this._urlChangeListeners.push(n),this._urlChangeSubscription??=this.subscribe(r=>{this._notifyUrlChangeListeners(r.url,r.state)}),()=>{let r=this._urlChangeListeners.indexOf(n);this._urlChangeListeners.splice(r,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(n=``,r){this._urlChangeListeners.forEach(o=>o(n,r))}subscribe(n,r,o){return this._subject.subscribe({next:n,error:r??void 0,complete:o??void 0})}static normalizeQueryParams=wn$1;static joinWithSlash=Ay;static stripTrailingSlash=Ty;static ɵfac=function(r){return new(r||e)(F$1(cc))};static ɵprov=L$1({token:e,factory:()=>yT(),providedIn:`root`})}return e})();function yT(){return new ky(F$1(cc))}function DT(e,t){if(!e||!t.startsWith(e))return t;let n=t.substring(e.length);return n===``||[`/`,`;`,`?`,`#`].includes(n[0])?n:t}function My(e){return e.replace(/\/index\.html$/,``)}function ET(e){if((/* @__PURE__ */ new RegExp(`^(https?:)?//`)).test(e)){let[,n]=e.split(/\/\/[^\/]+/);return n}return e}var we$1=(function(e){return e[e.Format=0]=`Format`,e[e.Standalone=1]=`Standalone`,e})(we$1||{});var q$1=(function(e){return e[e.Narrow=0]=`Narrow`,e[e.Abbreviated=1]=`Abbreviated`,e[e.Wide=2]=`Wide`,e[e.Short=3]=`Short`,e})(q$1||{});var je$2=(function(e){return e[e.Short=0]=`Short`,e[e.Medium=1]=`Medium`,e[e.Long=2]=`Long`,e[e.Full=3]=`Full`,e})(je$2||{});var qt$2={Decimal:0,Group:1,List:2,PercentSign:3,PlusSign:4,MinusSign:5,Exponential:6,SuperscriptingExponent:7,PerMille:8,Infinity:9,NaN:10,TimeSeparator:11,CurrencyDecimal:12,CurrencyGroup:13};function Ry(e){return Ue$3(e)[ae$2.LocaleId]}function Fy(e,t,n){let r=Ue$3(e);return Xe$3(Xe$3([r[ae$2.DayPeriodsFormat],r[ae$2.DayPeriodsStandalone]],t),n)}function Ly(e,t,n){let r=Ue$3(e);return Xe$3(Xe$3([r[ae$2.DaysFormat],r[ae$2.DaysStandalone]],t),n)}function Py(e,t,n){let r=Ue$3(e);return Xe$3(Xe$3([r[ae$2.MonthsFormat],r[ae$2.MonthsStandalone]],t),n)}function jy(e,t){let r=Ue$3(e)[ae$2.Eras];return Xe$3(r,t)}function Ci(e,t){return Xe$3(Ue$3(e)[ae$2.DateFormat],t)}function xi(e,t){return Xe$3(Ue$3(e)[ae$2.TimeFormat],t)}function Ni(e,t){let r=Ue$3(e)[ae$2.DateTimeFormat];return Xe$3(r,t)}function Ti(e,t){let n=Ue$3(e),r=n[ae$2.NumberSymbols][t];if(typeof r>`u`){if(t===qt$2.CurrencyDecimal)return n[ae$2.NumberSymbols][qt$2.Decimal];if(t===qt$2.CurrencyGroup)return n[ae$2.NumberSymbols][qt$2.Group]}return r}function By(e){if(!e[ae$2.ExtraData])throw new _(2303,!1)}function Vy(e){let t=Ue$3(e);return By(t),(t[ae$2.ExtraData][2]||[]).map(r=>typeof r==`string`?Sf(r):[Sf(r[0]),Sf(r[1])])}function Hy(e,t,n){let r=Ue$3(e);By(r);return Xe$3(Xe$3([r[ae$2.ExtraData][0],r[ae$2.ExtraData][1]],t)||[],n)||[]}function Xe$3(e,t){for(let n=t;n>-1;n--)if(typeof e[n]<`u`)return e[n];throw new _(2304,!1)}function Sf(e){let[t,n]=e.split(`:`);return{hours:+t,minutes:+n}}var _T=/^(\d{4,})-?(\d\d)-?(\d\d)(?:T(\d\d)(?::?(\d\d)(?::?(\d\d)(?:\.(\d+))?)?)?(Z|([+-])(\d\d):?(\d\d))?)?$/;var lc=Object.create(null);var IT=/((?:[^BEGHLMOSWYZabcdhmswyz']+)|(?:'(?:[^']|'')*')|(?:G{1,5}|y{1,4}|Y{1,4}|M{1,5}|L{1,5}|w{1,2}|W{1}|d{1,2}|E{1,6}|c{1,6}|a{1,5}|b{1,5}|B{1,5}|h{1,2}|H{1,2}|m{1,2}|s{1,2}|S{1,3}|z{1,4}|Z{1,5}|O{1,4}))([\s\S]*)/;var wT=256;function $y(e,t,n,r){let o=RT(e);ST(t),t=Gt$2(n,t)||t;let a=[],s;for(;t;)if(s=IT.exec(t),s){a=a.concat(s.slice(1));let u=a.pop();if(!u)break;t=u}else{a.push(t);break}let c=o.getTimezoneOffset();r&&(c=zy(r,c),o=OT(o,r));let l=``;return a.forEach(u=>{let d=AT(u);l+=d?d(o,n,c):u===`''`?`'`:u.replace(/(^'|'$)/g,``).replace(/''/g,`'`)}),l}function ST(e){if(e.length>wT)throw new _(2300,!1)}function pc(e,t,n){let r=/* @__PURE__ */ new Date(0);return r.setFullYear(e,t,n),r.setHours(0,0,0),r}function Gt$2(e,t){let n=Ry(e);if(lc[n]??=Object.create(null),lc[n][t])return lc[n][t];let r=``;switch(t){case`shortDate`:r=Ci(e,je$2.Short);break;case`mediumDate`:r=Ci(e,je$2.Medium);break;case`longDate`:r=Ci(e,je$2.Long);break;case`fullDate`:r=Ci(e,je$2.Full);break;case`shortTime`:r=xi(e,je$2.Short);break;case`mediumTime`:r=xi(e,je$2.Medium);break;case`longTime`:r=xi(e,je$2.Long);break;case`fullTime`:r=xi(e,je$2.Full);break;case`short`:let o=Gt$2(e,`shortTime`),i=Gt$2(e,`shortDate`);r=uc(Ni(e,je$2.Short),[o,i]);break;case`medium`:let a=Gt$2(e,`mediumTime`),s=Gt$2(e,`mediumDate`);r=uc(Ni(e,je$2.Medium),[a,s]);break;case`long`:let c=Gt$2(e,`longTime`),l=Gt$2(e,`longDate`);r=uc(Ni(e,je$2.Long),[c,l]);break;case`full`:let u=Gt$2(e,`fullTime`),d=Gt$2(e,`fullDate`);r=uc(Ni(e,je$2.Full),[u,d])}return r&&(lc[n][t]=r),r}function uc(e,t){return t&&(e=e.replace(/\{([^}]+)}/g,function(n,r){return Object.hasOwn(t,r)?t[r]:n})),e}function dt$1(e,t,n=`-`,r,o){let i=``;(e<0||o&&e<=0)&&(o?e=-e+1:(e=-e,i=n));let a=String(e);for(;a.length<t;)a=`0`+a;return r&&(a=a.slice(a.length-t)),i+a}function CT(e,t){return dt$1(e,3).substring(0,t)}function de$2(e,t,n=0,r=!1,o=!1){return function(i,a){let s=xT(e,i);if((n>0||s>-n)&&(s+=n),e===3)s===0&&n===-12&&(s=12);else if(e===6)return CT(s,t);let c=Ti(a,qt$2.MinusSign);return dt$1(s,t,c,r,o)}}function xT(e,t){switch(e){case 0:return t.getFullYear();case 1:return t.getMonth();case 2:return t.getDate();case 3:return t.getHours();case 4:return t.getMinutes();case 5:return t.getSeconds();case 6:return t.getMilliseconds();case 7:return t.getDay();default:throw new _(2301,!1)}}function K(e,t,n=we$1.Format,r=!1){return function(o,i){return NT(o,i,e,t,n,r)}}function NT(e,t,n,r,o,i){switch(n){case 2:return Py(t,o,r)[e.getMonth()];case 1:return Ly(t,o,r)[e.getDay()];case 0:let a=e.getHours(),s=e.getMinutes();if(i){let l=Vy(t),u=Hy(t,o,r),d=l.findIndex(m=>{if(Array.isArray(m)){let[f,h]=m,g=a>=f.hours&&s>=f.minutes,v=a<h.hours||a===h.hours&&s<h.minutes;if(f.hours<h.hours){if(g&&v)return!0}else if(g||v)return!0}else if(m.hours===a&&m.minutes===s)return!0;return!1});if(d!==-1)return u[d]}return Fy(t,o,r)[a<12?0:1];case 3:return jy(t,r)[e.getFullYear()<=0?0:1];default:throw new _(2302,!1)}}function dc(e){return function(t,n,r){let o=-1*r,i=Ti(n,qt$2.MinusSign),a=o>0?Math.floor(o/60):Math.ceil(o/60);switch(e){case 0:return(o>=0?`+`:``)+dt$1(a,2,i)+dt$1(Math.abs(o%60),2,i);case 1:return`GMT`+(o>=0?`+`:``)+dt$1(a,1,i);case 2:return`GMT`+(o>=0?`+`:``)+dt$1(a,2,i)+`:`+dt$1(Math.abs(o%60),2,i);case 3:return r===0?`Z`:(o>=0?`+`:``)+dt$1(a,2,i)+`:`+dt$1(Math.abs(o%60),2,i);default:throw new _(2310,!1)}}}var TT=0;var mc=4;function MT(e){let t=pc(e,TT,1).getDay();return pc(e,0,1+(t<=mc?mc:mc+7)-t)}function Uy(e){let t=e.getDay(),n=t===0?-3:mc-t;return pc(e.getFullYear(),e.getMonth(),e.getDate()+n)}function Cf(e,t=!1){return function(n,r){let o;if(t){let i=new Date(n.getFullYear(),n.getMonth(),1).getDay()-1,a=n.getDate();o=1+Math.floor((a+i)/7)}else{let i=Uy(n),a=MT(i.getFullYear()),s=i.getTime()-a.getTime();o=1+Math.round(s/6048e5)}return dt$1(o,e,Ti(r,qt$2.MinusSign))}}function fc(e,t=!1){return function(n,r){return dt$1(Uy(n).getFullYear(),e,Ti(r,qt$2.MinusSign),t)}}var xf=Object.create(null);function AT(e){if(xf[e])return xf[e];let t;switch(e){case`G`:case`GG`:case`GGG`:t=K(3,q$1.Abbreviated);break;case`GGGG`:t=K(3,q$1.Wide);break;case`GGGGG`:t=K(3,q$1.Narrow);break;case`y`:t=de$2(0,1,0,!1,!0);break;case`yy`:t=de$2(0,2,0,!0,!0);break;case`yyy`:t=de$2(0,3,0,!1,!0);break;case`yyyy`:t=de$2(0,4,0,!1,!0);break;case`Y`:t=fc(1);break;case`YY`:t=fc(2,!0);break;case`YYY`:t=fc(3);break;case`YYYY`:t=fc(4);break;case`M`:case`L`:t=de$2(1,1,1);break;case`MM`:case`LL`:t=de$2(1,2,1);break;case`MMM`:t=K(2,q$1.Abbreviated);break;case`MMMM`:t=K(2,q$1.Wide);break;case`MMMMM`:t=K(2,q$1.Narrow);break;case`LLL`:t=K(2,q$1.Abbreviated,we$1.Standalone);break;case`LLLL`:t=K(2,q$1.Wide,we$1.Standalone);break;case`LLLLL`:t=K(2,q$1.Narrow,we$1.Standalone);break;case`w`:t=Cf(1);break;case`ww`:t=Cf(2);break;case`W`:t=Cf(1,!0);break;case`d`:t=de$2(2,1);break;case`dd`:t=de$2(2,2);break;case`c`:case`cc`:t=de$2(7,1);break;case`ccc`:t=K(1,q$1.Abbreviated,we$1.Standalone);break;case`cccc`:t=K(1,q$1.Wide,we$1.Standalone);break;case`ccccc`:t=K(1,q$1.Narrow,we$1.Standalone);break;case`cccccc`:t=K(1,q$1.Short,we$1.Standalone);break;case`E`:case`EE`:case`EEE`:t=K(1,q$1.Abbreviated);break;case`EEEE`:t=K(1,q$1.Wide);break;case`EEEEE`:t=K(1,q$1.Narrow);break;case`EEEEEE`:t=K(1,q$1.Short);break;case`a`:case`aa`:case`aaa`:t=K(0,q$1.Abbreviated);break;case`aaaa`:t=K(0,q$1.Wide);break;case`aaaaa`:t=K(0,q$1.Narrow);break;case`b`:case`bb`:case`bbb`:t=K(0,q$1.Abbreviated,we$1.Standalone,!0);break;case`bbbb`:t=K(0,q$1.Wide,we$1.Standalone,!0);break;case`bbbbb`:t=K(0,q$1.Narrow,we$1.Standalone,!0);break;case`B`:case`BB`:case`BBB`:t=K(0,q$1.Abbreviated,we$1.Format,!0);break;case`BBBB`:t=K(0,q$1.Wide,we$1.Format,!0);break;case`BBBBB`:t=K(0,q$1.Narrow,we$1.Format,!0);break;case`h`:t=de$2(3,1,-12);break;case`hh`:t=de$2(3,2,-12);break;case`H`:t=de$2(3,1);break;case`HH`:t=de$2(3,2);break;case`m`:t=de$2(4,1);break;case`mm`:t=de$2(4,2);break;case`s`:t=de$2(5,1);break;case`ss`:t=de$2(5,2);break;case`S`:t=de$2(6,1);break;case`SS`:t=de$2(6,2);break;case`SSS`:t=de$2(6,3);break;case`Z`:case`ZZ`:case`ZZZ`:t=dc(0);break;case`ZZZZZ`:t=dc(3);break;case`O`:case`OO`:case`OOO`:case`z`:case`zz`:case`zzz`:t=dc(1);break;case`OOOO`:case`ZZZZ`:case`zzzz`:t=dc(2);break;default:return null}return xf[e]=t,t}function zy(e,t){e=e.replace(/:/g,``);let n=Date.parse(`Jan 01, 1970 00:00:00 `+e)/6e4;return isNaN(n)?t:n}function kT(e,t){return e=new Date(e.getTime()),e.setMinutes(e.getMinutes()+t),e}function OT(e,t,n){let o=e.getTimezoneOffset();return kT(e,-1*(zy(t,o)-o))}function RT(e){if(Oy(e))return e;if(typeof e==`number`&&!isNaN(e))return new Date(e);if(typeof e==`string`){if(e=e.trim(),/^(\d{4}(-\d{1,2}(-\d{1,2})?)?)$/.test(e)){let[o,i=1,a=1]=e.split(`-`).map(s=>+s);return pc(o,i-1,a)}let n=parseFloat(e);if(!isNaN(e-n))return new Date(n);let r;if(r=e.match(_T))return FT(r)}let t=new Date(e);if(!Oy(t))throw new _(2311,!1);return t}function FT(e){let t=/* @__PURE__ */ new Date(0),n=0,r=0,o=e[8]?t.setUTCFullYear:t.setFullYear,i=e[8]?t.setUTCHours:t.setHours;e[9]&&(n=Number(e[9]+e[10]),r=Number(e[9]+e[11])),o.call(t,Number(e[1]),Number(e[2])-1,Number(e[3]));let a=Number(e[4]||0)-n,s=Number(e[5]||0)-r,c=Number(e[6]||0),l=Math.floor(parseFloat(`0.`+(e[7]||0))*1e3);return i.call(t,a,s,c,l),t}function Oy(e){return e instanceof Date&&!isNaN(e.valueOf())}var LT=(()=>{class e{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=p$1(Z$2);constructor(n){this._viewContainerRef=n}ngOnChanges(n){if(this._shouldRecreateView(n)){let r=this._viewContainerRef;if(this._viewRef&&r.remove(r.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let o=this._createContextForwardProxy();this._viewRef=r.createEmbeddedView(this.ngTemplateOutlet,o,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector===`outlet`?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(n){return!!n.ngTemplateOutlet||!!n.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(n,r,o)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,r,o):!1,get:(n,r,o)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,r,o)}})}static ɵfac=function(r){return new(r||e)(lt$1(fo))};static ɵdir=ye$1({type:e,selectors:[[``,`ngTemplateOutlet`,``]],inputs:{ngTemplateOutletContext:`ngTemplateOutletContext`,ngTemplateOutlet:`ngTemplateOutlet`,ngTemplateOutletInjector:`ngTemplateOutletInjector`},features:[ao]})}return e})();function Mf(e,t){return new _(2100,!1)}var Nf=class{createSubscription(t,n,r){return rc(()=>t.subscribe({next:n,error:r}))}dispose(t){rc(()=>t.unsubscribe())}};var Tf=class{createSubscription(t,n,r){return t.then(o=>n?.(o),o=>r?.(o)),{unsubscribe:()=>{n=null,r=null}}}dispose(t){t.unsubscribe()}};var PT=new Tf;var jT=new Nf;var BT=(()=>{class e{_ref;_latestValue=null;markForCheckOnValueUpdate=!0;_subscription=null;_obj=null;_strategy=null;applicationErrorHandler=p$1(jt$2);constructor(n){this._ref=n}ngOnDestroy(){this._subscription&&this._dispose(),this._ref=null}transform(n){if(!this._obj){if(n)try{this.markForCheckOnValueUpdate=!1,this._subscribe(n)}finally{this.markForCheckOnValueUpdate=!0}return this._latestValue}return n!==this._obj?(this._dispose(),this.transform(n)):this._latestValue}_subscribe(n){this._obj=n,this._strategy=this._selectStrategy(n),this._subscription=this._strategy.createSubscription(n,r=>this._updateLatestValue(n,r),r=>this.applicationErrorHandler(r))}_selectStrategy(n){if(vi$1(n))return PT;if(Qs(n))return jT;throw Mf(e,n)}_dispose(){this._strategy.dispose(this._subscription),this._latestValue=null,this._subscription=null,this._obj=null}_updateLatestValue(n,r){n===this._obj&&(this._latestValue=r,this.markForCheckOnValueUpdate&&this._ref?.markForCheck())}static ɵfac=function(r){return new(r||e)(lt$1(ac,16))};static ɵpipe=mo({name:`async`,type:e,pure:!1})}return e})();var VT=(()=>{class e{transform(n){return n==null?null:(HT(e,n),n.toLowerCase())}static ɵfac=function(r){return new(r||e)};static ɵpipe=mo({name:`lowercase`,type:e,pure:!0})}return e})();function HT(e,t){if(typeof t!=`string`)throw Mf(e,t)}var $T=`mediumDate`;var Wy=new D(``);var Gy=new D(``);var UT=(()=>{class e{locale;defaultTimezone;defaultOptions;constructor(n,r,o){this.locale=n,this.defaultTimezone=r,this.defaultOptions=o}transform(n,r,o,i){if(n==null||n===``||n!==n)return null;try{let a=r??this.defaultOptions?.dateFormat??$T,s=o??this.defaultOptions?.timezone??this.defaultTimezone??void 0;return $y(n,a,i||this.locale,s)}catch(a){throw Mf(e,a.message)}}static ɵfac=function(r){return new(r||e)(lt$1(bi,16),lt$1(Wy,24),lt$1(Gy,24))};static ɵpipe=mo({name:`date`,type:e,pure:!0})}return e})();var zT=(()=>{class e{transform(n){return JSON.stringify(n,null,2)}static ɵfac=function(r){return new(r||e)};static ɵpipe=mo({name:`json`,type:e,pure:!1})}return e})();function Af(e,t){t=encodeURIComponent(t);for(let n of e.split(`;`)){let r=n.indexOf(`=`),[o,i]=r==-1?[n,``]:[n.slice(0,r),n.slice(r+1)];if(o.trim()!==t)continue;let a=i;try{a=decodeURIComponent(i)}catch(s){}return a.length>1&&a[0]===`"`&&a[a.length-1]===`"`&&(a=a.slice(1,-1)),a}return null}function LW(e,t,n){return Jd(e,t,n)}var kf=`browser`;function Zy(e){return e===kf}function qy(e){return e.replace(/\\/g,`\\\\`).replace(/[\n\r\f\0]/g,``).replace(/"/g,`\\"`)}var Ky=e=>e.src;var qT=new D(``,{factory:()=>Ky});var Yy=/^((\s*\d+w\s*(,|$)){1,})$/;var YT=[1,2];var ZT=640;var KT=1920;var QT=1080;var PW=(()=>{class e{imageLoader=p$1(qT);config=XT(p$1(ps));renderer=p$1(vn$1);imgElement=p$1(pe$2).nativeElement;injector=p$1(Z$2);destroyRef=p$1(Ve);lcpObserver;_renderedSrc=null;ngSrc;ngSrcset;sizes;width;height;decoding;loading;priority=!1;loaderParams;disableOptimizedSrcset=!1;fill=!1;placeholder;placeholderConfig;src;srcset;constructor(){this.destroyRef.onDestroy(()=>{this.renderer.removeAttribute(this.imgElement,`loading`)})}ngOnInit(){ct$1(`NgOptimizedImage`),this.placeholder&&this.removePlaceholderOnLoad(this.imgElement),this.setHostAttributes()}setHostAttributes(){this.fill?this.sizes||=`100vw`:(this.setHostAttribute(`width`,this.width.toString()),this.setHostAttribute(`height`,this.height.toString())),this.setHostAttribute(`loading`,this.getLoadingBehavior()),this.setHostAttribute(`fetchpriority`,this.getFetchPriority()),this.setHostAttribute(`decoding`,this.getDecoding()),this.setHostAttribute(`ng-img`,`true`);this.updateSrcAndSrcset();this.sizes?this.getLoadingBehavior()===`lazy`?this.setHostAttribute(`sizes`,`auto, `+this.sizes):this.setHostAttribute(`sizes`,this.sizes):this.ngSrcset&&Yy.test(this.ngSrcset)&&this.getLoadingBehavior()===`lazy`&&this.setHostAttribute(`sizes`,`auto, 100vw`)}ngOnChanges(n){if(n.ngSrc&&!n.ngSrc.isFirstChange()){this._renderedSrc;this.updateSrcAndSrcset(!0)}}getAspectRatio(){return this.width&&this.height&&this.height!==0?this.width/this.height:null}callImageLoader(n){let r=n;this.loaderParams&&(r.loaderParams=this.loaderParams);let o=this.getAspectRatio();return o!==null&&r.width&&(r.height=Math.round(r.width/o)),this.imageLoader(r)}getLoadingBehavior(){return!this.priority&&this.loading!==void 0?this.loading:this.priority?`eager`:`lazy`}getFetchPriority(){return this.priority?`high`:`auto`}getDecoding(){return this.priority?`sync`:this.decoding??`auto`}getRewrittenSrc(){if(!this._renderedSrc){let n={src:this.ngSrc};this._renderedSrc=this.callImageLoader(n)}return this._renderedSrc}getRewrittenSrcset(){let n=Yy.test(this.ngSrcset);return this.ngSrcset.split(`,`).filter(o=>o!==``).map(o=>{o=o.trim();let i=n?parseFloat(o):parseFloat(o)*this.width;return`${this.callImageLoader({src:this.ngSrc,width:i})} ${o}`}).join(`, `)}getAutomaticSrcset(){return this.sizes?this.getResponsiveSrcset():this.getFixedSrcset()}getResponsiveSrcset(){let{breakpoints:n}=this.config,r=n;return this.sizes?.trim()===`100vw`&&(r=n.filter(i=>i>=ZT)),r.map(i=>`${this.callImageLoader({src:this.ngSrc,width:i})} ${i}w`).join(`, `)}updateSrcAndSrcset(n=!1){n&&(this._renderedSrc=null);let r=this.getRewrittenSrc();this.setHostAttribute(`src`,r);let o;return this.ngSrcset?o=this.getRewrittenSrcset():this.shouldGenerateAutomaticSrcset()&&(o=this.getAutomaticSrcset()),o?this.setHostAttribute(`srcset`,o):this.disableOptimizedSrcset&&this.srcset&&this.setHostAttribute(`srcset`,this.srcset),o}getFixedSrcset(){return YT.map(r=>`${this.callImageLoader({src:this.ngSrc,width:this.width*r})} ${r}x`).join(`, `)}shouldGenerateAutomaticSrcset(){let n=!1;return this.sizes||(n=this.width>KT||this.height>QT),!this.disableOptimizedSrcset&&!this.srcset&&this.imageLoader!==Ky&&!n}generatePlaceholder(n){let{placeholderResolution:r}=this.config;return n===!0?`url("${qy(this.callImageLoader({src:this.ngSrc,width:r,isPlaceholder:!0}))}")`:typeof n==`string`?`url("${qy(n)}")`:null}shouldBlurPlaceholder(n){return!n||!Object.hasOwn(n,`blur`)?!0:!!n.blur}removePlaceholderOnLoad(n){let r=()=>{let a=this.injector.get(ac);o(),i(),this.placeholder=!1,a.markForCheck()},o=this.renderer.listen(n,`load`,r),i=this.renderer.listen(n,`error`,r);this.destroyRef.onDestroy(()=>{o(),i()}),JT(n,r)}setHostAttribute(n,r){this.renderer.setAttribute(this.imgElement,n,r)}static ɵfac=function(r){return new(r||e)};static ɵdir=ye$1({type:e,selectors:[[`img`,`ngSrc`,``]],hostVars:18,hostBindings:function(r,o){r&2&&tc(`position`,o.fill?`absolute`:null)(`width`,o.fill?`100%`:null)(`height`,o.fill?`100%`:null)(`inset`,o.fill?`0`:null)(`background-size`,o.placeholder?`cover`:null)(`background-position`,o.placeholder?`50% 50%`:null)(`background-repeat`,o.placeholder?`no-repeat`:null)(`background-image`,o.placeholder?o.generatePlaceholder(o.placeholder):null)(`filter`,o.placeholder&&o.shouldBlurPlaceholder(o.placeholderConfig)?`blur(15px)`:null)},inputs:{ngSrc:[2,`ngSrc`,`ngSrc`,eM],ngSrcset:`ngSrcset`,sizes:`sizes`,width:[2,`width`,`width`,wi],height:[2,`height`,`height`,wi],decoding:`decoding`,loading:`loading`,priority:[2,`priority`,`priority`,Pe$1],loaderParams:`loaderParams`,disableOptimizedSrcset:[2,`disableOptimizedSrcset`,`disableOptimizedSrcset`,Pe$1],fill:[2,`fill`,`fill`,Pe$1],placeholder:[2,`placeholder`,`placeholder`,tM],placeholderConfig:`placeholderConfig`,src:`src`,srcset:`srcset`},features:[ao]})}return e})();function XT(e){let t={};return e.breakpoints&&(t.breakpoints=e.breakpoints.sort((n,r)=>n-r)),Object.assign({},ms,e,t)}function JT(e,t){e.complete&&e.naturalWidth&&t()}function eM(e){return typeof e==`string`?e:Ie$1(e)}function tM(e){return typeof e==`string`&&e!==`true`&&e!==`false`&&e!==``?e:Pe$1(e)}var Mi=class{_doc;constructor(t){this._doc=t}manager};var hc=(()=>{class e extends Mi{constructor(n){super(n)}supports(n){return!0}addEventListener(n,r,o,i){return n.addEventListener(r,o,i),()=>this.removeEventListener(n,r,o,i)}removeEventListener(n,r,o,i){return n.removeEventListener(r,o,i)}static ɵfac=function(r){return new(r||e)(F$1(j$1))};static ɵprov=L$1({token:e,factory:e.ɵfac})}return e})();var vc=new D(``);var Lf=(()=>{class e{_zone;_plugins;_eventNameToPlugin=/* @__PURE__ */ new Map;constructor(n,r){this._zone=r,n.forEach(a=>{a.manager=this});let o=n.filter(a=>!(a instanceof hc));this._plugins=o.slice().reverse();let i=n.find(a=>a instanceof hc);i&&this._plugins.push(i)}addEventListener(n,r,o,i){return this._findPluginFor(r).addEventListener(n,r,o,i)}getZone(){return this._zone}_findPluginFor(n){let r=this._eventNameToPlugin.get(n);if(r)return r;if(r=this._plugins.find(i=>i.supports(n)),!r)throw new _(-5101,!1);return this._eventNameToPlugin.set(n,r),r}static ɵfac=function(r){return new(r||e)(F$1(vc),F$1(V))};static ɵprov=L$1({token:e,factory:e.ɵfac})}return e})();var Of=`ng-app-id`;function Qy(e){for(let t of e)t.remove()}function Xy(e,t){let n=t.createElement(`style`);return n.textContent=e,n}function nM(e,t,n,r){let o=e.head?.querySelectorAll(`style[${Of}="${t}"],link[${Of}="${t}"]`);if(!o||o.length===0)return!1;for(let i of o)i.removeAttribute(Of),i instanceof HTMLLinkElement?r.set(i.href.slice(i.href.lastIndexOf(`/`)+1),{usage:0,elements:[i]}):i.textContent&&n.set(i.textContent,{usage:0,elements:[i]});return!0}function Ff(e,t){let n=t.createElement(`link`);return n.setAttribute(`rel`,`stylesheet`),n.setAttribute(`href`,e),n}var Pf=(()=>{class e{doc;appId;nonce;inline=/* @__PURE__ */ new Map;external=/* @__PURE__ */ new Map;hosts=/* @__PURE__ */ new Set;constructor(n,r,o,i={}){this.doc=n,this.appId=r,this.nonce=o,nM(n,r,this.inline,this.external)&&this.hosts.add(n.head)}addStyles(n,r){for(let o of n)this.addUsage(o,this.inline,Xy);r?.forEach(o=>this.addUsage(o,this.external,Ff))}removeStyles(n,r){for(let o of n)this.removeUsage(o,this.inline);r?.forEach(o=>this.removeUsage(o,this.external))}addUsage(n,r,o){let i=r.get(n);i?i.usage++:r.set(n,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,o(n,this.doc)))})}removeUsage(n,r){let o=r.get(n);o&&(o.usage--,o.usage<=0&&(Qy(o.elements),r.delete(n)))}ngOnDestroy(){for(let[,{elements:n}]of[...this.inline,...this.external])Qy(n);this.hosts.clear()}addHost(n){if(!this.hosts.has(n)){this.hosts.add(n);for(let[r,{elements:o}]of this.inline)o.push(this.addElement(n,Xy(r,this.doc)));for(let[r,{elements:o}]of this.external)o.push(this.addElement(n,Ff(r,this.doc)))}}removeHost(n){this.hosts.delete(n);for(let r of[...this.inline.values(),...this.external.values()]){let o=[];for(let i of r.elements)i.parentNode===n?i.remove():o.push(i);r.elements=o}}addElement(n,r){return this.nonce&&r.setAttribute(`nonce`,this.nonce),n.appendChild(r)}static ɵfac=function(r){return new(r||e)(F$1(j$1),F$1(Vt$3),F$1(hn,8),F$1(rr))};static ɵprov=L$1({token:e,factory:e.ɵfac})}return e})();var Rf={svg:`http://www.w3.org/2000/svg`,xhtml:`http://www.w3.org/1999/xhtml`,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`,math:`http://www.w3.org/1998/Math/MathML`};var jf=/%COMP%/g;var eD=`%COMP%`;var rM=`_nghost-${eD}`;var oM=`_ngcontent-${eD}`;var iM=!0;var aM=new D(``,{factory:()=>iM});var sM=new D(``);function cM(e){return oM.replace(jf,e)}function lM(e){return rM.replace(jf,e)}function tD(e,t){return t.map(n=>n.replace(jf,e))}var Bf=(()=>{class e{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=/* @__PURE__ */ new Map;defaultRenderer;cssVarNamespace;constructor(n,r,o,i,a,s,c=null,l=null,u=null){this.eventManager=n,this.sharedStylesHost=r,this.appId=o,this.removeStylesOnCompDestroy=i,this.doc=a,this.ngZone=s,this.nonce=c,this.tracingService=l,this.cssVarNamespace=u??``,this.defaultRenderer=new Ai(n,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(n,r){if(!n||!r)return this.defaultRenderer;let o=this.getOrCreateRenderer(n,r);return o instanceof bc?o.applyToHost(n):o instanceof ki&&o.applyStyles(),o}getOrCreateRenderer(n,r){let o=this.rendererByCompId,i=o.get(r.id);if(!i){let a=this.doc,s=this.ngZone,c=this.eventManager,l=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,d=this.tracingService;switch(r.encapsulation){case at$1.Emulated:i=new bc(c,l,r,this.appId,u,a,s,d,this.cssVarNamespace);break;case at$1.ShadowDom:return new gc(c,n,r,a,s,this.nonce,d,this.cssVarNamespace,l);case at$1.ExperimentalIsolatedShadowDom:return new gc(c,n,r,a,s,this.nonce,d,this.cssVarNamespace);default:i=new ki(c,l,r,u,a,s,d,this.cssVarNamespace)}o.set(r.id,i)}return i}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(n){this.rendererByCompId.delete(n)}static ɵfac=function(r){return new(r||e)(F$1(Lf),F$1(mr),F$1(Vt$3),F$1(aM),F$1(j$1),F$1(V),F$1(hn),F$1(St$1,8),F$1(sM,8))};static ɵprov=L$1({token:e,factory:e.ɵfac})}return e})();var Ai=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(t,n,r,o,i=``){this.eventManager=t,this.doc=n,this.ngZone=r,this.tracingService=o,this.cssVarNamespace=i}destroy(){}destroyNode=null;createElement(t,n){return n?this.doc.createElementNS(Rf[n]||n,t):this.doc.createElement(t)}createComment(t){return this.doc.createComment(t)}createText(t){return this.doc.createTextNode(t)}appendChild(t,n){(Jy(t)?t.content:t).appendChild(n)}insertBefore(t,n,r){if(t){let o=Jy(t)?t.content:t;if(r!=null&&r.parentNode!==o)throw new _(-5106,!1);o.insertBefore(n,r)}}removeChild(t,n){n.remove()}selectRootElement(t,n){let r=typeof t==`string`?this.doc.querySelector(t):t;if(!r)throw new _(-5104,!1);return n||(r.textContent=``),r}parentNode(t){return t.parentNode}nextSibling(t){return t.nextSibling}setAttribute(t,n,r,o){if(o){n=o+`:`+n;let i=Rf[o];i?t.setAttributeNS(i,n,r):t.setAttribute(n,r)}else t.setAttribute(n,r)}removeAttribute(t,n,r){if(r){let o=Rf[r];o?t.removeAttributeNS(o,n):t.removeAttribute(`${r}:${n}`)}else t.removeAttribute(n)}addClass(t,n){t.classList.add(n)}removeClass(t,n){t.classList.remove(n)}setStyle(t,n,r,o){let i=n.startsWith(`--`);i&&(n=n.replace(`%NS%`,this.cssVarNamespace)),i||o&(wt$2.DashCase|wt$2.Important)?t.style.setProperty(n,r,o&wt$2.Important?`important`:``):t.style[n]=r}removeStyle(t,n,r){let o=n.startsWith(`--`);o&&(n=n.replace(`%NS%`,this.cssVarNamespace)),o||r&wt$2.DashCase?t.style.removeProperty(n):t.style[n]=``}setProperty(t,n,r){t!=null&&(t[n]=r)}setValue(t,n){t.nodeValue=n}listen(t,n,r,o){if(typeof t==`string`&&(t=Wt$3().getGlobalEventTarget(this.doc,t),!t))throw new _(-5102,!1);let i=this.decoratePreventDefault(r);return this.tracingService?.wrapEventListener&&(i=this.tracingService.wrapEventListener(t,n,i)),this.eventManager.addEventListener(t,n,i,o)}decoratePreventDefault(t){return n=>{if(n===`__ngUnwrap__`)return t;t(n)===!1&&n.preventDefault()}}};function Jy(e){return e.tagName===`TEMPLATE`&&e.content!==void 0}var gc=class extends Ai{hostEl;sharedStylesHost;shadowRoot;constructor(t,n,r,o,i,a,s,c,l){super(t,o,i,s,c),this.hostEl=n,this.sharedStylesHost=l,this.shadowRoot=n.attachShadow({mode:`open`}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let u=r.styles;u=tD(r.id,u).map(m=>m.replace(/%NS%/g,c));for(let m of u){let f=document.createElement(`style`);a&&f.setAttribute(`nonce`,a),f.textContent=m,this.shadowRoot.appendChild(f)}let d=r.getExternalStyles?.();if(d)for(let m of d){let f=Ff(m,o);a&&f.setAttribute(`nonce`,a),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(t){return t===this.hostEl?this.shadowRoot:t}appendChild(t,n){return super.appendChild(this.nodeOrShadowRoot(t),n)}insertBefore(t,n,r){return super.insertBefore(this.nodeOrShadowRoot(t),n,r)}removeChild(t,n){return super.removeChild(null,n)}parentNode(t){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(t)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}};var ki=class extends Ai{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(t,n,r,o,i,a,s,c,l){super(t,i,a,s,c),this.sharedStylesHost=n,this.removeStylesOnCompDestroy=o;let u=r.styles,d=l?tD(l,u):u;this.styles=d.map(m=>m.replace(/%NS%/g,c)),this.styleUrls=r.getExternalStyles?.(l)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&kd.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}};var bc=class extends ki{contentAttr;hostAttr;constructor(t,n,r,o,i,a,s,c,l){let u=o+`-`+r.id;super(t,n,r,i,a,s,c,l,u),this.contentAttr=cM(u),this.hostAttr=lM(u)}applyToHost(t){this.applyStyles(),this.setAttribute(t,this.hostAttr,``)}createElement(t,n){let r=super.createElement(t,n);return super.setAttribute(r,this.contentAttr,``),r}};var yc=class e extends Si{supportsDOMEvents=!0;static makeCurrent(){wf(new e)}onAndCancel(t,n,r,o){return t.addEventListener(n,r,o),()=>{t.removeEventListener(n,r,o)}}dispatchEvent(t,n){t.dispatchEvent(n)}remove(t){t.remove()}createElement(t,n){return n=n||this.getDefaultDocument(),n.createElement(t)}createHtmlDocument(){return document.implementation.createHTMLDocument(`fakeTitle`)}getDefaultDocument(){return document}isElementNode(t){return t.nodeType===Node.ELEMENT_NODE}isShadowRoot(t){return t instanceof DocumentFragment}getGlobalEventTarget(t,n){return n===`window`?window:n===`document`?t:n===`body`?t.body:null}getBaseHref(t){let n=uM();return n==null?null:dM(n)}resetBaseElement(){Oi=null}getUserAgent(){return window.navigator.userAgent}getCookie(t){return Af(document.cookie,t)}};var Oi=null;function uM(){return Oi=Oi||document.head.querySelector(`base`),Oi?Oi.getAttribute(`href`):null}function dM(e){return new URL(e,document.baseURI).pathname}var nD=[`alt`,`control`,`meta`,`shift`];var fM={"\b":`Backspace`,"	":`Tab`,"":`Delete`,"\x1B":`Escape`,Del:`Delete`,Esc:`Escape`,Left:`ArrowLeft`,Right:`ArrowRight`,Up:`ArrowUp`,Down:`ArrowDown`,Menu:`ContextMenu`,Scroll:`ScrollLock`,Win:`OS`};var mM={alt:e=>e.altKey,control:e=>e.ctrlKey,meta:e=>e.metaKey,shift:e=>e.shiftKey};var rD=(()=>{class e extends Mi{constructor(n){super(n)}supports(n){return e.parseEventName(n)!=null}addEventListener(n,r,o,i){let a=e.parseEventName(r),s=e.eventCallback(a.fullKey,o,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Wt$3().onAndCancel(n,a.domEventName,s,i))}static parseEventName(n){let r=n.toLowerCase().split(`.`),o=r.shift();if(r.length===0||!(o===`keydown`||o===`keyup`))return null;let i=e._normalizeKey(r.pop()),a=``,s=r.indexOf(`code`);if(s>-1&&(r.splice(s,1),a=`code.`),nD.forEach(l=>{let u=r.indexOf(l);u>-1&&(r.splice(u,1),a+=l+`.`)}),a+=i,r.length!=0||i.length===0)return null;let c={};return c.domEventName=o,c.fullKey=a,c}static matchEventFullKeyCode(n,r){let o=fM[n.key]||n.key,i=``;return r.indexOf(`code.`)>-1&&(o=n.code,i=`code.`),o==null||!o?!1:(o=o.toLowerCase(),o===` `?o=`space`:o===`.`&&(o=`dot`),nD.forEach(a=>{if(a!==o){let s=mM[a];s(n)&&(i+=a+`.`)}}),i+=o,i===r)}static eventCallback(n,r,o){return i=>{e.matchEventFullKeyCode(i,n)&&o.runGuarded(()=>r(i))}}static _normalizeKey(n){return n===`esc`?`escape`:n}static ɵfac=function(r){return new(r||e)(F$1(j$1))};static ɵprov=L$1({token:e,factory:e.ɵfac})}return e})();function pM(e,t,n){return _r(this,null,function*(){return wy(R$1({rootComponent:e},hM(t,n)))})}function hM(e,t){return{platformRef:t?.platformRef,appProviders:[...DM,...e?.providers??[]],platformProviders:yM}}function gM(){yc.makeCurrent()}function bM(){return new Ge$2}function vM(){return vd(document),document}var yM=[{provide:rr,useValue:kf},{provide:fs,useValue:gM,multi:!0},{provide:j$1,useFactory:vM}];var DM=[{provide:Wo,useValue:`root`},{provide:Ge$2,useFactory:bM},{provide:vc,useClass:hc,multi:!0},{provide:vc,useClass:rD,multi:!0},Bf,{provide:mr,useClass:Pf},{provide:Pf,useExisting:mr},Lf,{provide:st$1,useExisting:Bf},[]];var Ri=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵprov=L$1({token:e,factory:function(r){let o=null;return r?o=new(r||e):o=F$1(EM),o},providedIn:`root`})}return e})();var EM=(()=>{class e extends Ri{_doc=p$1(j$1);sanitize(n,r){if(r==null)return null;switch(n){case Q$1.NONE:return r;case Q$1.HTML:return Ut$2(r,`HTML`)?Ie$1(r):Us(this._doc,String(r)).toString();case Q$1.STYLE:return Ut$2(r,`Style`)?Ie$1(r):r;case Q$1.SCRIPT:if(Ut$2(r,`Script`))return Ie$1(r);throw new _(5200,!1);case Q$1.URL:return Ut$2(r,`URL`)?Ie$1(r):fi$1(String(r));case Q$1.RESOURCE_URL:if(Ut$2(r,`ResourceURL`))return Ie$1(r);throw new _(-5201,!1);default:throw new _(5202,!1)}}bypassSecurityTrustHtml(n){return wd(n)}bypassSecurityTrustStyle(n){return Sd(n)}bypassSecurityTrustScript(n){return Cd(n)}bypassSecurityTrustUrl(n){return xd(n)}bypassSecurityTrustResourceUrl(n){return Nd(n)}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();function Fi(e){return e.buttons===0||e.detail===0}function Li(e){let t=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0];return!!t&&t.identifier===-1&&(t.radiusX==null||t.radiusX===1)&&(t.radiusY==null||t.radiusY===1)}var Vf;function oD(){if(Vf==null){let e=typeof document<`u`?document.head:null;Vf=!!(e&&(e.createShadowRoot||e.attachShadow))}return Vf}function Hf(e){if(oD()){let t=e.getRootNode?e.getRootNode():null;if(typeof ShadowRoot<`u`&&ShadowRoot&&t instanceof ShadowRoot)return t}return null}function _M(){let e=typeof document<`u`&&document?document.activeElement:null;for(;e&&e.shadowRoot;){let t=e.shadowRoot.activeElement;if(t===e)break;e=t}return e}function ft$3(e){if(e.composedPath)try{return e.composedPath()[0]}catch(t){}return e.target}var $f;try{$f=typeof Intl<`u`&&Intl.v8BreakIterator}catch(e){$f=!1}var Ae$1=(()=>{class e{_platformId=p$1(rr);isBrowser=this._platformId?Zy(this._platformId):typeof document==`object`&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||$f)&&typeof CSS<`u`&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!(`MSStream`in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();var Pi;function iD(){if(Pi==null&&typeof window<`u`)try{window.addEventListener(`test`,null,Object.defineProperty({},"passive",{get:()=>Pi=!0}))}finally{Pi=Pi||!1}return Pi}function bo(e){return iD()?e:!!e.capture}function Uf(e,t=0){return aD(e)?Number(e):arguments.length===2?t:0}function aD(e){return!isNaN(parseFloat(e))&&!isNaN(Number(e))}function Ct$1(e){return e instanceof pe$2?e.nativeElement:e}var sD=new D(`cdk-input-modality-detector-options`);var cD={ignoreKeys:[18,17,224,91,16]};var lD=650;var zf={passive:!0,capture:!0};var uD=(()=>{class e{_platform=p$1(Ae$1);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new Fn(null);_options;_lastTouchMs=0;_onKeydown=n=>{this._options?.ignoreKeys?.some(r=>r===n.keyCode)||(this._modality.next(`keyboard`),this._mostRecentTarget=ft$3(n))};_onMousedown=n=>{Date.now()-this._lastTouchMs<lD||(this._modality.next(Fi(n)?`keyboard`:`mouse`),this._mostRecentTarget=ft$3(n))};_onTouchstart=n=>{if(Li(n)){this._modality.next(`keyboard`);return}this._lastTouchMs=Date.now(),this._modality.next(`touch`),this._mostRecentTarget=ft$3(n)};constructor(){let n=p$1(V),r=p$1(j$1),o=p$1(sD,{optional:!0});if(this._options=R$1(R$1({},cD),o),this.modalityDetected=this._modality.pipe(Ao(1)),this.modalityChanged=this.modalityDetected.pipe(sl()),this._platform.isBrowser){let i=p$1(st$1).createRenderer(null,null);this._listenerCleanups=n.runOutsideAngular(()=>[i.listen(r,`keydown`,this._onKeydown,zf),i.listen(r,`mousedown`,this._onMousedown,zf),i.listen(r,`touchstart`,this._onTouchstart,zf)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(n=>n())}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();var ji=(function(e){return e[e.IMMEDIATE=0]=`IMMEDIATE`,e[e.EVENTUAL=1]=`EVENTUAL`,e})(ji||{});var dD=new D(`cdk-focus-monitor-default-options`);var Dc=bo({passive:!0,capture:!0});var Ec=(()=>{class e{_ngZone=p$1(V);_platform=p$1(Ae$1);_inputModalityDetector=p$1(uD);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=/* @__PURE__ */ new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=/* @__PURE__ */ new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=p$1(j$1);_stopInputModalityDetector=new U$1;constructor(){let n=p$1(dD,{optional:!0});this._detectionMode=n?.detectionMode||ji.IMMEDIATE}_rootNodeFocusAndBlurListener=n=>{let r=ft$3(n);for(let o=r;o;o=o.parentElement)n.type===`focus`?this._onFocus(n,o):this._onBlur(n,o)};monitor(n,r=!1){let o=Ct$1(n);if(!this._platform.isBrowser||o.nodeType!==1)return nl();let i=Hf(o)||this._document,a=this._elementInfo.get(o);if(a)return r&&(a.checkChildren=!0),a.subject;let s={checkChildren:r,subject:new U$1,rootNode:i};return this._elementInfo.set(o,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(n){let r=Ct$1(n),o=this._elementInfo.get(r);o&&(o.subject.complete(),this._setClasses(r),this._elementInfo.delete(r),this._removeGlobalListeners(o))}focusVia(n,r,o){let i=Ct$1(n);i===this._document.activeElement?this._getClosestElementsInfo(i).forEach(([s,c])=>this._originChanged(s,r,c)):(this._setOrigin(r),typeof i.focus==`function`&&i.focus(o))}ngOnDestroy(){this._elementInfo.forEach((n,r)=>this.stopMonitoring(r))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(n){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(n)?`touch`:`program`:this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:n&&this._isLastInteractionFromInputLabel(n)?`mouse`:`program`}_shouldBeAttributedToTouch(n){return this._detectionMode===ji.EVENTUAL||!!n?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(n,r){n.classList.toggle(`cdk-focused`,!!r),n.classList.toggle(`cdk-touch-focused`,r===`touch`),n.classList.toggle(`cdk-keyboard-focused`,r===`keyboard`),n.classList.toggle(`cdk-mouse-focused`,r===`mouse`),n.classList.toggle(`cdk-program-focused`,r===`program`)}_setOrigin(n,r=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=n,this._originFromTouchInteraction=n===`touch`&&r,this._detectionMode===ji.IMMEDIATE){clearTimeout(this._originTimeoutId);let o=this._originFromTouchInteraction?lD:1;this._originTimeoutId=setTimeout(()=>this._origin=null,o)}})}_onFocus(n,r){let o=this._elementInfo.get(r),i=ft$3(n);!o||!o.checkChildren&&r!==i||this._originChanged(r,this._getFocusOrigin(i),o)}_onBlur(n,r){let o=this._elementInfo.get(r);!o||o.checkChildren&&n.relatedTarget instanceof Node&&r.contains(n.relatedTarget)||(this._setClasses(r),this._emitOrigin(o,null))}_emitOrigin(n,r){n.subject.observers.length&&this._ngZone.run(()=>n.subject.next(r))}_registerGlobalListeners(n){if(!this._platform.isBrowser)return;let r=n.rootNode,o=this._rootNodeFocusListenerCount.get(r)||0;o||this._ngZone.runOutsideAngular(()=>{r.addEventListener(`focus`,this._rootNodeFocusAndBlurListener,Dc),r.addEventListener(`blur`,this._rootNodeFocusAndBlurListener,Dc)}),this._rootNodeFocusListenerCount.set(r,o+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener(`focus`,this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(ko(this._stopInputModalityDetector)).subscribe(i=>{this._setOrigin(i,!0)}))}_removeGlobalListeners(n){let r=n.rootNode;if(this._rootNodeFocusListenerCount.has(r)){let o=this._rootNodeFocusListenerCount.get(r);o>1?this._rootNodeFocusListenerCount.set(r,o-1):(r.removeEventListener(`focus`,this._rootNodeFocusAndBlurListener,Dc),r.removeEventListener(`blur`,this._rootNodeFocusAndBlurListener,Dc),this._rootNodeFocusListenerCount.delete(r))}--this._monitoredElementCount||(this._getWindow().removeEventListener(`focus`,this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(n,r,o){this._setClasses(n,r),this._emitOrigin(o,r),this._lastFocusOrigin=r}_getClosestElementsInfo(n){let r=[];return this._elementInfo.forEach((o,i)=>{(i===n||o.checkChildren&&i.contains(n))&&r.push([i,o])}),r}_isLastInteractionFromInputLabel(n){let{_mostRecentTarget:r,mostRecentModality:o}=this._inputModalityDetector;if(o!==`mouse`||!r||r===n||n.nodeName!==`INPUT`&&n.nodeName!==`TEXTAREA`||n.disabled)return!1;let i=n.labels;if(i){for(let a=0;a<i.length;a++)if(i[a].contains(r))return!0}return!1}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();var IM=(()=>{class e{_elementRef=p$1(pe$2);_focusMonitor=p$1(Ec);_monitorSubscription;_focusOrigin=null;cdkFocusChange=new Ce;get focusOrigin(){return this._focusOrigin}ngAfterViewInit(){let n=this._elementRef.nativeElement;this._monitorSubscription=this._focusMonitor.monitor(n,n.nodeType===1&&n.hasAttribute(`cdkMonitorSubtreeFocus`)).subscribe(r=>{this._focusOrigin=r,this.cdkFocusChange.emit(r)})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._monitorSubscription?.unsubscribe()}static ɵfac=function(r){return new(r||e)};static ɵdir=ye$1({type:e,selectors:[[``,`cdkMonitorElementFocus`,``],[``,`cdkMonitorSubtreeFocus`,``]],outputs:{cdkFocusChange:`cdkFocusChange`},exportAs:[`cdkMonitorFocus`]})}return e})();var _c=/* @__PURE__ */ new WeakMap;var Yt=(()=>{class e{_appRef;_injector=p$1(Z$2);_environmentInjector=p$1(Oe$1);load(n){let r=this._appRef=this._appRef||this._injector.get(yn$1),o=_c.get(r);o||(o={loaders:/* @__PURE__ */ new Set,refs:[]},_c.set(r,o),r.onDestroy(()=>{_c.get(r)?.refs.forEach(i=>i.destroy()),_c.delete(r)})),o.loaders.has(n)||(o.loaders.add(n),o.refs.push(Cy(n,{environmentInjector:this._environmentInjector})))}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();var wc=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵcmp=Le$1({type:e,selectors:[[`ng-component`]],exportAs:[`cdkVisuallyHidden`],decls:0,vars:0,template:function(r,o){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return e})();var Ic;function wM(){if(Ic===void 0&&(Ic=null,typeof window<`u`)){let e=window;if(e.trustedTypes!==void 0)try{Ic=e.trustedTypes.createPolicy(`angular#components`,{createHTML:t=>t})}catch(t){console.error(t)}}return Ic}function SM(e){return wM()?.createHTML(e)||e}function fD(e,t,n){e.innerHTML=SM(n.sanitize(Q$1.HTML,t)||``)}function Wf(e){return Array.isArray(e)?e:[e]}var mD=/* @__PURE__ */ new Set;var br;var Sc=(()=>{class e{_platform=p$1(Ae$1);_nonce=p$1(hn,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):xM}matchMedia(n){return(this._platform.WEBKIT||this._platform.BLINK)&&CM(n,this._nonce),this._matchMedia(n)}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();function CM(e,t){if(!mD.has(e))try{br||(br=document.createElement(`style`),t&&br.setAttribute(`nonce`,t),br.setAttribute(`type`,`text/css`),document.head.appendChild(br)),br.sheet&&(br.sheet.insertRule(`@media ${e.replace(/[{}]/g,``)} {body{ }}`,0),mD.add(e))}catch(n){console.error(n)}}function xM(e){return{matches:e===`all`||e===``,media:e,addListener:()=>{},removeListener:()=>{}}}var Gf=(()=>{class e{_mediaMatcher=p$1(Sc);_zone=p$1(V);_queries=/* @__PURE__ */ new Map;_destroySubject=new U$1;ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(n){return pD(Wf(n)).some(o=>this._registerQuery(o).mql.matches)}observe(n){let i=al(pD(Wf(n)).map(a=>this._registerQuery(a).observable));return i=en(i.pipe(Nr(1)),i.pipe(Ao(1),Pn$1(0))),i.pipe(ge$2(a=>{let s={matches:!1,breakpoints:{}};return a.forEach(({matches:c,query:l})=>{s.matches=s.matches||c,s.breakpoints[l]=c}),s}))}_registerQuery(n){if(this._queries.has(n))return this._queries.get(n);let r=this._mediaMatcher.matchMedia(n),i={observable:new k$2(a=>{let s=c=>this._zone.run(()=>a.next(c));return r.addListener(s),()=>{r.removeListener(s)}}).pipe(ba$2(r),ge$2(({matches:a})=>({query:n,matches:a})),ko(this._destroySubject)),mql:r};return this._queries.set(n,i),i}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();function pD(e){return e.map(t=>t.split(`,`)).reduce((t,n)=>t.concat(n)).map(t=>t.trim())}function NM(e){if(e.type===`characterData`&&e.target instanceof Comment)return!0;if(e.type===`childList`){for(let t=0;t<e.addedNodes.length;t++)if(!(e.addedNodes[t]instanceof Comment))return!1;for(let t=0;t<e.removedNodes.length;t++)if(!(e.removedNodes[t]instanceof Comment))return!1;return!0}return!1}var hD=(()=>{class e{create(n){return typeof MutationObserver>`u`?null:new MutationObserver(n)}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();var gD=(()=>{class e{_mutationObserverFactory=p$1(hD);_observedElements=/* @__PURE__ */ new Map;_ngZone=p$1(V);ngOnDestroy(){this._observedElements.forEach((n,r)=>this._cleanupObserver(r))}observe(n){let r=Ct$1(n);return new k$2(o=>{let a=this._observeElement(r).pipe(ge$2(s=>s.filter(c=>!NM(c))),Ln$1(s=>!!s.length)).subscribe(s=>{this._ngZone.run(()=>{o.next(s)})});return()=>{a.unsubscribe(),this._unobserveElement(r)}})}_observeElement(n){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(n))this._observedElements.get(n).count++;else{let r=new U$1,o=this._mutationObserverFactory.create(i=>r.next(i));o&&o.observe(n,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(n,{observer:o,stream:r,count:1})}return this._observedElements.get(n).stream})}_unobserveElement(n){this._observedElements.has(n)&&(this._observedElements.get(n).count--,this._observedElements.get(n).count||this._cleanupObserver(n))}_cleanupObserver(n){if(this._observedElements.has(n)){let{observer:r,stream:o}=this._observedElements.get(n);r&&r.disconnect(),o.complete(),this._observedElements.delete(n)}}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();var NG=(()=>{class e{_contentObserver=p$1(gD);_elementRef=p$1(pe$2);event=new Ce;get disabled(){return this._disabled}set disabled(n){this._disabled=n,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(n){this._debounce=Uf(n),this._subscribe()}_debounce;_currentSubscription=null;ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let n=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?n.pipe(Pn$1(this.debounce)):n).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static ɵfac=function(r){return new(r||e)};static ɵdir=ye$1({type:e,selectors:[[``,`cdkObserveContent`,``]],inputs:{disabled:[2,`cdkObserveContentDisabled`,`disabled`,Pe$1],debounce:`debounce`},outputs:{event:`cdkObserveContent`},exportAs:[`cdkObserveContent`]})}return e})();var bD=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=Te$1({type:e});static ɵinj=_e$1({providers:[hD]})}return e})();var TM=(()=>{class e{_platform=p$1(Ae$1);isDisabled(n){return n.hasAttribute(`disabled`)}isVisible(n){return AM(n)&&getComputedStyle(n).visibility===`visible`}isTabbable(n){if(!this._platform.isBrowser)return!1;let r=MM(BM(n));if(r&&(vD(r)===-1||!this.isVisible(r)))return!1;let o=n.nodeName.toLowerCase(),i=vD(n);return n.hasAttribute(`contenteditable`)?i!==-1:o===`iframe`||o===`object`||this._platform.WEBKIT&&this._platform.IOS&&!PM(n)?!1:o===`audio`?n.hasAttribute(`controls`)?i!==-1:!1:o===`video`?i===-1?!1:i!==null?!0:this._platform.FIREFOX||n.hasAttribute(`controls`):n.tabIndex>=0}isFocusable(n,r){return jM(n)&&!this.isDisabled(n)&&(r?.ignoreInert||!n.closest?.(`[inert]`))&&(r?.ignoreVisibility||this.isVisible(n))}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();function MM(e){try{return e.frameElement}catch(t){return null}}function AM(e){return!!(e.offsetWidth||e.offsetHeight||typeof e.getClientRects==`function`&&e.getClientRects().length)}function kM(e){let t=e.nodeName.toLowerCase();return t===`input`||t===`select`||t===`button`||t===`textarea`}function OM(e){return FM(e)&&e.type==`hidden`}function RM(e){return LM(e)&&e.hasAttribute(`href`)}function FM(e){return e.nodeName.toLowerCase()==`input`}function LM(e){return e.nodeName.toLowerCase()==`a`}function ED(e){if(!e.hasAttribute(`tabindex`)||e.tabIndex===void 0)return!1;let t=e.getAttribute(`tabindex`);return!!(t&&!isNaN(parseInt(t,10)))}function vD(e){if(!ED(e))return null;let t=parseInt(e.getAttribute(`tabindex`)||``,10);return isNaN(t)?-1:t}function PM(e){let t=e.nodeName.toLowerCase(),n=t===`input`&&e.type;return n===`text`||n===`password`||t===`select`||t===`textarea`}function jM(e){return OM(e)?!1:kM(e)||RM(e)||e.hasAttribute(`contenteditable`)||ED(e)}function BM(e){return e.ownerDocument&&e.ownerDocument.defaultView||window}var Yf=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>{!this.focusLastTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};endAnchorListener=()=>{!this.focusFirstTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};get enabled(){return this._enabled}set enabled(t){this._enabled=t,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(t,this._startAnchor),this._toggleAnchorTabIndex(t,this._endAnchor))}_enabled=!0;constructor(t,n,r,o,i=!1,a){this._element=t,this._checker=n,this._ngZone=r,this._document=o,this._injector=a,i||this.attachAnchors()}destroy(){let t=this._startAnchor,n=this._endAnchor;t&&(t.removeEventListener(`focus`,this.startAnchorListener),t.remove()),n&&(n.removeEventListener(`focus`,this.endAnchorListener),n.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener(`focus`,this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener(`focus`,this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(t){return new Promise(n=>{this._executeOnStable(()=>n(this.focusInitialElement(t)))})}focusFirstTabbableElementWhenReady(t){return new Promise(n=>{this._executeOnStable(()=>n(this.focusFirstTabbableElement(t)))})}focusLastTabbableElementWhenReady(t){return new Promise(n=>{this._executeOnStable(()=>n(this.focusLastTabbableElement(t)))})}_getRegionBoundary(t){let n=this._element.querySelectorAll(`[cdk-focus-region-${t}], [cdkFocusRegion${t}], [cdk-focus-${t}]`);return t==`start`?n.length?n[0]:this._getFirstTabbableElement(this._element):n.length?n[n.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(t){let n=this._element.querySelector(`[cdk-focus-initial], [cdkFocusInitial]`);if(n){if(!this._checker.isFocusable(n)){let r=this._getFirstTabbableElement(n);return r?.focus(t),!!r}return n.focus(t),!0}return this.focusFirstTabbableElement(t)}focusFirstTabbableElement(t){let n=this._getRegionBoundary(`start`);return n&&n.focus(t),!!n}focusLastTabbableElement(t){let n=this._getRegionBoundary(`end`);return n&&n.focus(t),!!n}hasAttached(){return this._hasAttached}_getFirstTabbableElement(t){if(this._checker.isFocusable(t)&&this._checker.isTabbable(t))return t;let n=t.children;for(let r=0;r<n.length;r++){let o=n[r].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(n[r]):null;if(o)return o}return null}_getLastTabbableElement(t){if(this._checker.isFocusable(t)&&this._checker.isTabbable(t))return t;let n=t.children;for(let r=n.length-1;r>=0;r--){let o=n[r].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(n[r]):null;if(o)return o}return null}_createAnchor(){let t=this._document.createElement(`div`);return this._toggleAnchorTabIndex(this._enabled,t),t.classList.add(`cdk-visually-hidden`),t.classList.add(`cdk-focus-trap-anchor`),t.setAttribute(`aria-hidden`,`true`),t}_toggleAnchorTabIndex(t,n){t?n.setAttribute(`tabindex`,`0`):n.removeAttribute(`tabindex`)}toggleAnchors(t){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(t,this._startAnchor),this._toggleAnchorTabIndex(t,this._endAnchor))}_executeOnStable(t){Fd(t,{injector:this._injector})}};var VM=(()=>{class e{_checker=p$1(TM);_ngZone=p$1(V);_document=p$1(j$1);_injector=p$1(Z$2);constructor(){p$1(Yt).load(wc)}create(n,r=!1){return new Yf(n,this._checker,this._ngZone,this._document,r,this._injector)}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();var _D=new D(`liveAnnouncerElement`,{providedIn:`root`,factory:()=>null});var ID=new D(`LIVE_ANNOUNCER_DEFAULT_OPTIONS`);var HM=0;var $M=(()=>{class e{_ngZone=p$1(V);_defaultOptions=p$1(ID,{optional:!0});_liveElement;_document=p$1(j$1);_sanitizer=p$1(Ri);_previousTimeout;_currentPromise;_currentResolve;constructor(){let n=p$1(_D,{optional:!0});this._liveElement=n||this._createLiveElement()}announce(n,...r){let o=this._defaultOptions,i,a;return r.length===1&&typeof r[0]==`number`?a=r[0]:[i,a]=r,this.clear(),clearTimeout(this._previousTimeout),i||(i=o&&o.politeness?o.politeness:`polite`),a==null&&o&&(a=o.duration),this._liveElement.setAttribute(`aria-live`,i),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!n||typeof n==`string`?this._liveElement.textContent=n:fD(this._liveElement,n,this._sanitizer),typeof a==`number`&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent=``)}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let n=`cdk-live-announcer-element`,r=this._document.getElementsByClassName(n),o=this._document.createElement(`div`);for(let i=0;i<r.length;i++)r[i].remove();return o.classList.add(n),o.classList.add(`cdk-visually-hidden`),o.setAttribute(`aria-atomic`,`true`),o.setAttribute(`aria-live`,`polite`),o.id=`cdk-live-announcer-${HM++}`,this._document.body.appendChild(o),o}_exposeAnnouncerToModals(n){let r=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let o=0;o<r.length;o++){let i=r[o],a=i.getAttribute(`aria-owns`);a?a.indexOf(n)===-1&&i.setAttribute(`aria-owns`,a+` `+n):i.setAttribute(`aria-owns`,n)}}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();var Sn$1=(function(e){return e[e.NONE=0]=`NONE`,e[e.BLACK_ON_WHITE=1]=`BLACK_ON_WHITE`,e[e.WHITE_ON_BLACK=2]=`WHITE_ON_BLACK`,e})(Sn$1||{});var yD=`cdk-high-contrast-black-on-white`;var DD=`cdk-high-contrast-white-on-black`;var qf=`cdk-high-contrast-active`;var wD=(()=>{class e{_platform=p$1(Ae$1);_hasCheckedHighContrastMode=!1;_document=p$1(j$1);_breakpointSubscription;constructor(){this._breakpointSubscription=p$1(Gf).observe(`(forced-colors: active)`).subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=!1,this._applyBodyHighContrastModeCssClasses())})}getHighContrastMode(){if(!this._platform.isBrowser)return Sn$1.NONE;let n=this._document.createElement(`div`);n.style.backgroundColor=`rgb(1,2,3)`,n.style.position=`absolute`,this._document.body.appendChild(n);let r=this._document.defaultView||window,o=r&&r.getComputedStyle?r.getComputedStyle(n):null,i=(o&&o.backgroundColor||``).replace(/ /g,``);switch(n.remove(),i){case`rgb(0,0,0)`:case`rgb(45,50,54)`:case`rgb(32,32,32)`:return Sn$1.WHITE_ON_BLACK;case`rgb(255,255,255)`:case`rgb(255,250,239)`:return Sn$1.BLACK_ON_WHITE}return Sn$1.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe()}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let n=this._document.body.classList;n.remove(qf,yD,DD),this._hasCheckedHighContrastMode=!0;let r=this.getHighContrastMode();r===Sn$1.BLACK_ON_WHITE?n.add(qf,yD):r===Sn$1.WHITE_ON_BLACK&&n.add(qf,DD)}}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();var UM=(()=>{class e{constructor(){p$1(wD)._applyBodyHighContrastModeCssClasses()}static ɵfac=function(r){return new(r||e)};static ɵmod=Te$1({type:e});static ɵinj=_e$1({imports:[bD]})}return e})();var zM=200;var Cc=class{_letterKeyStream=new U$1;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new U$1;selectedItem=this._selectedItem;constructor(t,n){let r=typeof n?.debounceInterval==`number`?n.debounceInterval:zM;n?.skipPredicate&&(this._skipPredicateFn=n.skipPredicate),this.setItems(t),this._setupKeyHandler(r)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(t){this._selectedItemIndex=t}setItems(t){this._items=t}handleKey(t){let n=t.keyCode;t.key&&t.key.length===1?this._letterKeyStream.next(t.key.toLocaleUpperCase()):(n>=65&&n<=90||n>=48&&n<=57)&&this._letterKeyStream.next(String.fromCharCode(n))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(t){this._letterKeyStream.pipe(Ca$2(n=>this._pressedLetters.push(n)),Pn$1(t),Ln$1(()=>this._pressedLetters.length>0),ge$2(()=>this._pressedLetters.join(``).toLocaleUpperCase())).subscribe(n=>{for(let r=1;r<this._items.length+1;r++){let o=(this._selectedItemIndex+r)%this._items.length,i=this._items[o];if(!this._skipPredicateFn?.(i)&&i.getLabel?.().toLocaleUpperCase().trim().indexOf(n)===0){this._selectedItem.next(i);break}}this._pressedLetters=[]})}};function SD(e,...t){return t.length?t.some(n=>e[n]):e.altKey||e.shiftKey||e.ctrlKey||e.metaKey}var vo=class{_items;_activeItemIndex=Bt$2(-1);_activeItem=Bt$2(null);_wrap=!1;_typeaheadSubscription=te.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=t=>t.disabled;constructor(t,n){this._items=t,t instanceof cr?this._itemChangesSubscription=t.changes.subscribe(r=>this._itemsChanged(r.toArray())):or(t)&&(this._effectRef=Yr(()=>this._itemsChanged(t()),{injector:n}))}tabOut=new U$1;change=new U$1;skipPredicate(t){return this._skipPredicateFn=t,this}withWrap(t=!0){return this._wrap=t,this}withVerticalOrientation(t=!0){return this._vertical=t,this}withHorizontalOrientation(t){return this._horizontal=t,this}withAllowedModifierKeys(t){return this._allowedModifierKeys=t,this}withTypeAhead(t=200){this._typeaheadSubscription.unsubscribe();let n=this._getItemsArray();return this._typeahead=new Cc(n,{debounceInterval:typeof t==`number`?t:void 0,skipPredicate:r=>this._skipPredicateFn(r)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(r=>{this.setActiveItem(r)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(t=!0){return this._homeAndEnd=t,this}withPageUpDown(t=!0,n=10){return this._pageUpAndDown={enabled:t,delta:n},this}setActiveItem(t){let n=this._activeItem();this.updateActiveItem(t),this._activeItem()!==n&&this.change.next(this._activeItemIndex())}onKeydown(t){let n=t.keyCode,o=[`altKey`,`ctrlKey`,`metaKey`,`shiftKey`].every(i=>!t[i]||this._allowedModifierKeys.indexOf(i)>-1);switch(n){case 9:this.tabOut.next();return;case 40:if(this._vertical&&o){this.setNextItemActive();break}else return;case 38:if(this._vertical&&o){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&o){this._horizontal===`rtl`?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&o){this._horizontal===`rtl`?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&o){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&o){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&o){let i=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(i>0?i:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&o){let i=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(i<a?i:a-1,-1);break}else return;default:(o||SD(t,`shiftKey`))&&this._typeahead?.handleKey(t);return}this._typeahead?.reset(),t.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(t){let n=this._getItemsArray(),r=typeof t==`number`?t:n.indexOf(t),o=n[r];this._activeItem.set(o??null),this._activeItemIndex.set(r),this._typeahead?.setCurrentSelectedItemIndex(r)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(t){this._wrap?this._setActiveInWrapMode(t):this._setActiveInDefaultMode(t)}_setActiveInWrapMode(t){let n=this._getItemsArray();for(let r=1;r<=n.length;r++){let o=(this._activeItemIndex()+t*r+n.length)%n.length,i=n[o];if(!this._skipPredicateFn(i)){this.setActiveItem(o);return}}}_setActiveInDefaultMode(t){this._setActiveItemByIndex(this._activeItemIndex()+t,t)}_setActiveItemByIndex(t,n){let r=this._getItemsArray();if(r[t]){for(;this._skipPredicateFn(r[t]);)if(t+=n,!r[t])return;this.setActiveItem(t)}}_getItemsArray(){return or(this._items)?this._items():this._items instanceof cr?this._items.toArray():this._items}_itemsChanged(t){this._typeahead?.setItems(t);let n=this._activeItem();if(n){let r=t.indexOf(n);r>-1&&r!==this._activeItemIndex()&&(this._activeItemIndex.set(r),this._typeahead?.setCurrentSelectedItemIndex(r))}}};var Zf=class extends vo{setActiveItem(t){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(t),this.activeItem&&this.activeItem.setActiveStyles()}};var Kf=class extends vo{_origin=`program`;setFocusOrigin(t){return this._origin=t,this}setActiveItem(t){super.setActiveItem(t),this.activeItem&&this.activeItem.focus(this._origin)}};var CD=/* @__PURE__ */ new Map;var Qf=class e{_appId=p$1(Vt$3);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(t,n=!1){this._appId!==`ng`&&(t+=this._appId);let r=CD.get(t);return r===void 0?r=0:r++,CD.set(t,r),`${t}${n?e._infix+`-`:``}${r}`}static ɵfac=function(n){return new(n||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})};var ND=` `;function WM(e,t,n){let r=Nc(e,t);n=n.trim(),!r.some(o=>o.trim()===n)&&(r.push(n),e.setAttribute(t,r.join(ND)))}function GM(e,t,n){let r=Nc(e,t);n=n.trim();let o=r.filter(i=>i!==n);o.length?e.setAttribute(t,o.join(ND)):e.removeAttribute(t)}function Nc(e,t){return e.getAttribute(t)?.match(/\S+/g)??[]}var TD=`cdk-describedby-message`;var xc=`cdk-describedby-host`;var Jf=0;var S9=(()=>{class e{_platform=p$1(Ae$1);_document=p$1(j$1);_messageRegistry=/* @__PURE__ */ new Map;_messagesContainer=null;_id=`${Jf++}`;constructor(){p$1(Yt).load(wc),this._id=p$1(Vt$3)+`-`+Jf++}describe(n,r,o){if(!this._canBeDescribed(n,r))return;let i=Xf(r,o);typeof r!=`string`?(xD(r,this._id),this._messageRegistry.set(i,{messageElement:r,referenceCount:0})):this._messageRegistry.has(i)||this._createMessageElement(r,o),this._isElementDescribedByMessage(n,i)||this._addMessageReference(n,i)}removeDescription(n,r,o){if(!r||!this._isElementNode(n))return;let i=Xf(r,o);if(this._isElementDescribedByMessage(n,i)&&this._removeMessageReference(n,i),typeof r==`string`){let a=this._messageRegistry.get(i);a&&a.referenceCount===0&&this._deleteMessageElement(i)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let n=this._document.querySelectorAll(`[${xc}="${this._id}"]`);for(let r=0;r<n.length;r++)this._removeCdkDescribedByReferenceIds(n[r]),n[r].removeAttribute(xc);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(n,r){let o=this._document.createElement(`div`);xD(o,this._id),o.textContent=n,r&&o.setAttribute(`role`,r),this._createMessagesContainer(),this._messagesContainer.appendChild(o),this._messageRegistry.set(Xf(n,r),{messageElement:o,referenceCount:0})}_deleteMessageElement(n){this._messageRegistry.get(n)?.messageElement?.remove(),this._messageRegistry.delete(n)}_createMessagesContainer(){if(this._messagesContainer)return;let n=`cdk-describedby-message-container`,r=this._document.querySelectorAll(`.${n}[platform="server"]`);for(let i=0;i<r.length;i++)r[i].remove();let o=this._document.createElement(`div`);o.style.visibility=`hidden`,o.classList.add(n),o.classList.add(`cdk-visually-hidden`),this._platform.isBrowser||o.setAttribute(`platform`,`server`),this._document.body.appendChild(o),this._messagesContainer=o}_removeCdkDescribedByReferenceIds(n){let r=Nc(n,`aria-describedby`).filter(o=>o.indexOf(TD)!=0);n.setAttribute(`aria-describedby`,r.join(` `))}_addMessageReference(n,r){let o=this._messageRegistry.get(r);WM(n,`aria-describedby`,o.messageElement.id),n.setAttribute(xc,this._id),o.referenceCount++}_removeMessageReference(n,r){let o=this._messageRegistry.get(r);o.referenceCount--,GM(n,`aria-describedby`,o.messageElement.id),n.removeAttribute(xc)}_isElementDescribedByMessage(n,r){let o=Nc(n,`aria-describedby`),i=this._messageRegistry.get(r),a=i&&i.messageElement.id;return!!a&&o.indexOf(a)!=-1}_canBeDescribed(n,r){if(!this._isElementNode(n))return!1;if(r&&typeof r==`object`)return!0;let o=r==null?``:`${r}`.trim(),i=n.getAttribute(`aria-label`);return o?!i||i.trim()!==o:!1}_isElementNode(n){return n.nodeType===this._document.ELEMENT_NODE}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();function Xf(e,t){return typeof e==`string`?`${t||``}/${e}`:e}function xD(e,t){e.id||(e.id=`${TD}-${t}-${Jf++}`)}var Bi=(function(e){return e[e.NORMAL=0]=`NORMAL`,e[e.NEGATED=1]=`NEGATED`,e[e.INVERTED=2]=`INVERTED`,e})(Bi||{});var Tc;var vr;function O9(){if(vr==null){if(typeof document!=`object`||!document||typeof Element!=`function`||!Element)return vr=!1,vr;if(document.documentElement?.style&&`scrollBehavior`in document.documentElement.style)vr=!0;else{let e=Element.prototype.scrollTo;e?vr=!/\{\s*\[native code\]\s*\}/.test(e.toString()):vr=!1}}return vr}function R9(){if(typeof document!=`object`||!document)return Bi.NORMAL;if(Tc==null){let e=document.createElement(`div`),t=e.style;e.dir=`rtl`,t.width=`1px`,t.overflow=`auto`,t.visibility=`hidden`,t.pointerEvents=`none`,t.position=`absolute`;let n=document.createElement(`div`),r=n.style;r.width=`2px`,r.height=`1px`,e.appendChild(n),document.body.appendChild(e),Tc=Bi.NORMAL,e.scrollLeft===0&&(e.scrollLeft=1,Tc=e.scrollLeft===0?Bi.NEGATED:Bi.INVERTED),e.remove()}return Tc}function L9(){return typeof __karma__<`u`&&!!__karma__||typeof jasmine<`u`&&!!jasmine||typeof jest<`u`&&!!jest||typeof Mocha<`u`&&!!Mocha}var yo;var MD=[`color`,`button`,`checkbox`,`date`,`datetime-local`,`email`,`file`,`hidden`,`image`,`month`,`number`,`password`,`radio`,`range`,`reset`,`search`,`submit`,`tel`,`text`,`time`,`url`,`week`];function j9(){if(yo)return yo;if(typeof document!=`object`||!document)return yo=new Set(MD),yo;let e=document.createElement(`input`);return yo=new Set(MD.filter(t=>(e.setAttribute(`type`,t),e.type===t))),yo}var qM=new D(`MATERIAL_ANIMATIONS`);var AD=null;function YM(){return p$1(qM,{optional:!0})?.animationsDisabled||p$1(hu,{optional:!0})===`NoopAnimations`?`di-disabled`:(AD??=p$1(Sc).matchMedia(`(prefers-reduced-motion)`).matches,AD?`reduced-motion`:`enabled`)}function Do(){return YM()!==`enabled`}function Y9(e){return e==null?``:typeof e==`string`?e:`${e}px`}function K9(e){return e!=null&&`${e}`!=`false`}var Je$1=(function(e){return e[e.FADING_IN=0]=`FADING_IN`,e[e.VISIBLE=1]=`VISIBLE`,e[e.FADING_OUT=2]=`FADING_OUT`,e[e.HIDDEN=3]=`HIDDEN`,e})(Je$1||{});var em=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=Je$1.HIDDEN;constructor(t,n,r,o=!1){this._renderer=t,this.element=n,this.config=r,this._animationForciblyDisabledThroughCss=o}fadeOut(){this._renderer.fadeOutRipple(this)}};var kD=bo({passive:!0,capture:!0});var tm=class{_events=/* @__PURE__ */ new Map;addHandler(t,n,r,o){let i=this._events.get(n);if(i){let a=i.get(r);a?a.add(o):i.set(r,/* @__PURE__ */ new Set([o]))}else this._events.set(n,/* @__PURE__ */ new Map([[r,/* @__PURE__ */ new Set([o])]])),t.runOutsideAngular(()=>{document.addEventListener(n,this._delegateEventHandler,kD)})}removeHandler(t,n,r){let o=this._events.get(t);if(!o)return;let i=o.get(n);i&&(i.delete(r),i.size===0&&o.delete(n),o.size===0&&(this._events.delete(t),document.removeEventListener(t,this._delegateEventHandler,kD)))}_delegateEventHandler=t=>{let n=ft$3(t);n&&this._events.get(t.type)?.forEach((r,o)=>{(o===n||o.contains(n))&&r.forEach(i=>i.handleEvent(t))})}};var Vi={enterDuration:225,exitDuration:150};var ZM=800;var OD=bo({passive:!0,capture:!0});var RD=[`mousedown`,`touchstart`];var FD=[`mouseup`,`mouseleave`,`touchend`,`touchcancel`];var KM=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵcmp=Le$1({type:e,selectors:[[`ng-component`]],hostAttrs:[`mat-ripple-style-loader`,``],decls:0,vars:0,template:function(r,o){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return e})();var Hi=class e{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=/* @__PURE__ */ new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new tm;constructor(t,n,r,o,i){this._target=t,this._ngZone=n,this._platform=o,o.isBrowser&&(this._containerElement=Ct$1(r)),i&&i.get(Yt).load(KM)}fadeInRipple(t,n,r={}){let o=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),i=R$1(R$1({},Vi),r.animation);r.centered&&(t=o.left+o.width/2,n=o.top+o.height/2);let a=r.radius||QM(t,n,o),s=t-o.left,c=n-o.top,l=i.enterDuration,u=document.createElement(`div`);u.classList.add(`mat-ripple-element`),u.style.left=`${s-a}px`,u.style.top=`${c-a}px`,u.style.height=`${a*2}px`,u.style.width=`${a*2}px`,r.color!=null&&(u.style.backgroundColor=r.color),u.style.transitionDuration=`${l}ms`,this._containerElement.appendChild(u);let d=window.getComputedStyle(u),m=d.transitionProperty,f=d.transitionDuration,h=m===`none`||f===`0s`||f===`0s, 0s`||o.width===0&&o.height===0,g=new em(this,u,r,h);u.style.transform=`scale3d(1, 1, 1)`,g.state=Je$1.FADING_IN,r.persistent||(this._mostRecentTransientRipple=g);let v=null;return!h&&(l||i.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let y=()=>{v&&(v.fallbackTimer=null),clearTimeout(ne),this._finishRippleTransition(g)},S=()=>this._destroyRipple(g),ne=setTimeout(S,l+100);u.addEventListener(`transitionend`,y),u.addEventListener(`transitioncancel`,S),v={onTransitionEnd:y,onTransitionCancel:S,fallbackTimer:ne}}),this._activeRipples.set(g,v),(h||!l)&&this._finishRippleTransition(g),g}fadeOutRipple(t){if(t.state===Je$1.FADING_OUT||t.state===Je$1.HIDDEN)return;let n=t.element,r=R$1(R$1({},Vi),t.config.animation);n.style.transitionDuration=`${r.exitDuration}ms`,n.style.opacity=`0`,t.state=Je$1.FADING_OUT,(t._animationForciblyDisabledThroughCss||!r.exitDuration)&&this._finishRippleTransition(t)}fadeOutAll(){this._getActiveRipples().forEach(t=>t.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(t=>{t.config.persistent||t.fadeOut()})}setupTriggerEvents(t){let n=Ct$1(t);!this._platform.isBrowser||!n||n===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=n,RD.forEach(r=>{e._eventManager.addHandler(this._ngZone,r,n,this)}))}handleEvent(t){t.type===`mousedown`?this._onMousedown(t):t.type===`touchstart`?this._onTouchStart(t):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{FD.forEach(n=>{this._triggerElement.addEventListener(n,this,OD)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(t){t.state===Je$1.FADING_IN?this._startFadeOutTransition(t):t.state===Je$1.FADING_OUT&&this._destroyRipple(t)}_startFadeOutTransition(t){let n=t===this._mostRecentTransientRipple,{persistent:r}=t.config;t.state=Je$1.VISIBLE,!r&&(!n||!this._isPointerDown)&&t.fadeOut()}_destroyRipple(t){let n=this._activeRipples.get(t)??null;this._activeRipples.delete(t),this._activeRipples.size||(this._containerRect=null),t===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),t.state=Je$1.HIDDEN,n!==null&&(t.element.removeEventListener(`transitionend`,n.onTransitionEnd),t.element.removeEventListener(`transitioncancel`,n.onTransitionCancel),n.fallbackTimer!==null&&clearTimeout(n.fallbackTimer)),t.element.remove()}_onMousedown(t){let n=Fi(t),r=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+ZM;!this._target.rippleDisabled&&!n&&!r&&(this._isPointerDown=!0,this.fadeInRipple(t.clientX,t.clientY,this._target.rippleConfig))}_onTouchStart(t){if(!this._target.rippleDisabled&&!Li(t)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let n=t.changedTouches;if(n)for(let r=0;r<n.length;r++)this.fadeInRipple(n[r].clientX,n[r].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(t=>{let n=t.state===Je$1.VISIBLE||t.config.terminateOnPointerUp&&t.state===Je$1.FADING_IN;!t.config.persistent&&n&&t.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let t=this._triggerElement;t&&(RD.forEach(n=>e._eventManager.removeHandler(n,t,this)),this._pointerUpEventsRegistered&&(FD.forEach(n=>t.removeEventListener(n,this,OD)),this._pointerUpEventsRegistered=!1))}};function QM(e,t,n){let r=Math.max(Math.abs(e-n.left),Math.abs(e-n.right)),o=Math.max(Math.abs(t-n.top),Math.abs(t-n.bottom));return Math.sqrt(r*r+o*o)}var nm=new D(`mat-ripple-global-options`);var l7=(()=>{class e{_elementRef=p$1(pe$2);_animationsDisabled=Do();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(n){n&&this.fadeOutAllNonPersistent(),this._disabled=n,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(n){this._trigger=n,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let n=p$1(V),r=p$1(Ae$1),o=p$1(nm,{optional:!0}),i=p$1(Z$2);this._globalOptions=o||{},this._rippleRenderer=new Hi(this,n,this._elementRef,r,i)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:R$1(R$1(R$1({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(n,r=0,o){return typeof n==`number`?this._rippleRenderer.fadeInRipple(n,r,R$1(R$1({},this.rippleConfig),o)):this._rippleRenderer.fadeInRipple(0,0,R$1(R$1({},this.rippleConfig),n))}static ɵfac=function(r){return new(r||e)};static ɵdir=ye$1({type:e,selectors:[[``,`mat-ripple`,``],[``,`matRipple`,``]],hostAttrs:[1,`mat-ripple`],hostVars:2,hostBindings:function(r,o){r&2&&In$1(`mat-ripple-unbounded`,o.unbounded)},inputs:{color:[0,`matRippleColor`,`color`],unbounded:[0,`matRippleUnbounded`,`unbounded`],centered:[0,`matRippleCentered`,`centered`],radius:[0,`matRippleRadius`,`radius`],animation:[0,`matRippleAnimation`,`animation`],disabled:[0,`matRippleDisabled`,`disabled`],trigger:[0,`matRippleTrigger`,`trigger`]},exportAs:[`matRipple`]})}return e})();var XM={capture:!0};var JM=[`focus`,`mousedown`,`mouseenter`,`touchstart`];var rm=`mat-ripple-loader-uninitialized`;var om=`mat-ripple-loader-class-name`;var LD=`mat-ripple-loader-centered`;var Mc=`mat-ripple-loader-disabled`;var PD=(()=>{class e{_document=p$1(j$1);_animationsDisabled=Do();_globalRippleOptions=p$1(nm,{optional:!0});_platform=p$1(Ae$1);_ngZone=p$1(V);_injector=p$1(Z$2);_eventCleanups;_hosts=/* @__PURE__ */ new Map;constructor(){let n=p$1(st$1).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>JM.map(r=>n.listen(this._document,r,this._onInteraction,XM)))}ngOnDestroy(){let n=this._hosts.keys();for(let r of n)this.destroyRipple(r);this._eventCleanups.forEach(r=>r())}configureRipple(n,r){n.setAttribute(rm,this._globalRippleOptions?.namespace??``),(r.className||!n.hasAttribute(om))&&n.setAttribute(om,r.className||``),r.centered&&n.setAttribute(LD,``),r.disabled&&n.setAttribute(Mc,``)}setDisabled(n,r){let o=this._hosts.get(n);o?(o.target.rippleDisabled=r,!r&&!o.hasSetUpEvents&&(o.hasSetUpEvents=!0,o.renderer.setupTriggerEvents(n))):r?n.setAttribute(Mc,``):n.removeAttribute(Mc)}_onInteraction=n=>{let r=ft$3(n);if(r instanceof HTMLElement){let o=r.closest(`[${rm}="${this._globalRippleOptions?.namespace??``}"]`);o&&this._createRipple(o)}};_createRipple(n){if(!this._document||this._hosts.has(n))return;n.querySelector(`.mat-ripple`)?.remove();let r=this._document.createElement(`span`);r.classList.add(`mat-ripple`,n.getAttribute(om)),n.append(r);let o=this._globalRippleOptions,i=this._animationsDisabled?0:o?.animation?.enterDuration??Vi.enterDuration,a=this._animationsDisabled?0:o?.animation?.exitDuration??Vi.exitDuration,s={rippleDisabled:this._animationsDisabled||o?.disabled||n.hasAttribute(Mc),rippleConfig:{centered:n.hasAttribute(LD),terminateOnPointerUp:o?.terminateOnPointerUp,animation:{enterDuration:i,exitDuration:a}}},c=new Hi(s,this._ngZone,r,this._platform,this._injector),l=!s.rippleDisabled;l&&c.setupTriggerEvents(n),this._hosts.set(n,{target:s,renderer:c,hasSetUpEvents:l}),n.removeAttribute(rm)}destroyRipple(n){let r=this._hosts.get(n);r&&(r.renderer._removeTriggerEvents(),this._hosts.delete(n))}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();var jD=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵcmp=Le$1({type:e,selectors:[[`structural-styles`]],decls:0,vars:0,template:function(r,o){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return e})();var eA=new D(`MAT_BUTTON_CONFIG`);function BD(e){return e==null?void 0:wi(e)}var im=(()=>{class e{_elementRef=p$1(pe$2);_ngZone=p$1(V);_animationsDisabled=Do();_config=p$1(eA,{optional:!0});_focusMonitor=p$1(Ec);_cleanupClick;_renderer=p$1(vn$1);_rippleLoader=p$1(PD);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(n){this._disableRipple=n,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(n){this._disabled=n,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(n){this.tabIndex=n}showProgress=go(!1,{transform:Pe$1});constructor(){p$1(Yt).load(jD);let n=this._elementRef.nativeElement;this._isAnchor=n.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(n,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(n=`program`,r){n?this._focusMonitor.focusVia(this._elementRef.nativeElement,n,r):this._elementRef.nativeElement.focus(r)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,n=>{this.disabled&&(n.preventDefault(),n.stopImmediatePropagation())}))}static ɵfac=function(r){return new(r||e)};static ɵdir=ye$1({type:e,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(r,o){r&2&&(hr(`disabled`,o._getDisabledAttribute())(`aria-disabled`,o._getAriaDisabled())(`tabindex`,o._getTabIndex()),Ei(o.color?`mat-`+o.color:``),In$1(`mat-mdc-button-progress-indicator-shown`,o.showProgress())(`mat-mdc-button-disabled`,o.disabled)(`mat-mdc-button-disabled-interactive`,o.disabledInteractive)(`mat-unthemed`,!o.color)(`_mat-animation-noopable`,o._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,Pe$1],disabled:[2,`disabled`,`disabled`,Pe$1],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,Pe$1],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Pe$1],tabIndex:[2,`tabIndex`,`tabIndex`,BD],_tabindex:[2,`tabindex`,`_tabindex`,BD],showProgress:[1,`showProgress`]}})}return e})();var tA=(()=>{class e extends im{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static ɵfac=function(r){return new(r||e)};static ɵcmp=(function(){let n=[`*`,[[``,`progressIndicator`,``]]],r=[`*`,`[progressIndicator]`];function o(i,a){i&1&&(Dn$1(0,`div`,1),ut$3(1,1),En$1())}return Le$1({type:e,selectors:[[`button`,`mat-icon-button`,``],[`a`,`mat-icon-button`,``],[`button`,`matIconButton`,``],[`a`,`matIconButton`,``]],hostAttrs:[1,`mdc-icon-button`,`mat-mdc-icon-button`],exportAs:[`matButton`,`matAnchor`],features:[pr],ngContentSelectors:r,decls:5,vars:1,consts:[[1,`mat-mdc-button-persistent-ripple`,`mdc-icon-button__ripple`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(a,s){a&1&&(gr(n),_n$2(0,`span`,0),ut$3(1),yi$1(2,o,2,0,`div`,1),_n$2(3,`span`,2)(4,`span`,3)),a&2&&(pi(2),Di(s.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--%NS%mat-icon-button-state-layer-size, 40px);
  height: var(--%NS%mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--%NS%mat-icon-button-state-layer-size, 40px) - var(--%NS%mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--%NS%mat-icon-button-icon-size, 24px);
  color: var(--%NS%mat-icon-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--%NS%mat-icon-button-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface-variant) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-icon-button-touch-target-size, 48px);
  display: var(--%NS%mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--%NS%mat-icon-button-icon-size, 24px);
  height: var(--%NS%mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__determinate-circle-graphic {
  width: inherit;
  height: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__indeterminate-circle-graphic {
  height: 100%;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return e})();var nA=new D(`cdk-dir-doc`,{providedIn:`root`,factory:()=>p$1(j$1)});var rA=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function VD(e){let t=e?.toLowerCase()||``;return t===`auto`&&typeof navigator<`u`&&navigator?.language?rA.test(navigator.language)?`rtl`:`ltr`:t===`rtl`?`rtl`:`ltr`}var oA=(()=>{class e{get value(){return this.valueSignal()}valueSignal=Bt$2(`ltr`);change=new Ce;constructor(){let n=p$1(nA,{optional:!0});if(n){let r=n.body?n.body.dir:null,o=n.documentElement?n.documentElement.dir:null;this.valueSignal.set(VD(r||o||`ltr`))}}ngOnDestroy(){this.change.complete()}static ɵfac=function(r){return new(r||e)};static ɵprov=B$2({token:e,factory:e.ɵfac})}return e})();var Ac=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=Te$1({type:e});static ɵinj=_e$1({})}return e})();var HD=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=Te$1({type:e});static ɵinj=_e$1({imports:[Ac]})}return e})();var $D=/* @__PURE__ */ new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var V7=(()=>{class e extends im{get appearance(){return this._appearance}set appearance(n){this.setAppearance(n||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let n=iA(this._elementRef.nativeElement);n&&this.setAppearance(n)}setAppearance(n){if(n===this._appearance)return;let r=this._elementRef.nativeElement.classList,o=this._appearance?$D.get(this._appearance):null,i=$D.get(n);o&&r.remove(...o),r.add(...i),this._appearance=n}static ɵfac=function(r){return new(r||e)};static ɵcmp=(function(){let n=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``],[``,8,`material-symbols-outlined`,3,`iconPositionEnd`,``],[``,8,`material-symbols-rounded`,3,`iconPositionEnd`,``],[``,8,`material-symbols-sharp`,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``],[``,`iconPositionEnd`,``,8,`material-symbols-outlined`],[``,`iconPositionEnd`,``,8,`material-symbols-rounded`],[``,`iconPositionEnd`,``,8,`material-symbols-sharp`]],[[``,`progressIndicator`,``]]],r=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]`,`[progressIndicator]`];function o(i,a){i&1&&(Dn$1(0,`div`,2),ut$3(1,3),En$1())}return Le$1({type:e,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[pr],ngContentSelectors:r,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(a,s){a&1&&(gr(n),_n$2(0,`span`,0),ut$3(1),Dn$1(2,`span`,1),ut$3(3,1),En$1(),ut$3(4,2),yi$1(5,o,2,0,`div`,2),_n$2(6,`span`,3)(7,`span`,4)),a&2&&(In$1(`mdc-button__ripple`,!s._isFab)(`mdc-fab__ripple`,s._isFab),pi(5),Di(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return e})();function iA(e){return e.hasAttribute(`mat-raised-button`)?`elevated`:e.hasAttribute(`mat-stroked-button`)?`outlined`:e.hasAttribute(`mat-flat-button`)?`filled`:e.hasAttribute(`mat-button`)?`text`:null}var H7=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=Te$1({type:e});static ɵinj=_e$1({imports:[HD,Ac]})}return e})();function dm(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function aA(e){if(Array.isArray(e))return e}function sA(e){if(Array.isArray(e))return dm(e)}function cA(e,t){if(!(e instanceof t))throw new TypeError(`Cannot call a class as a function`)}function UD(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,EE(r.key),r)}}function lA(e,t,n){return t&&UD(e.prototype,t),n&&UD(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function Lc(e,t){var n=typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(!n){if(Array.isArray(e)||(n=Cm(e))||t&&e&&typeof e.length==`number`){n&&(e=n);var r=0,o=function(){};return{s:o,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(c){throw c},f:o}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,a=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var c=n.next();return a=c.done,c},e:function(c){s=!0,i=c},f:function(){try{a||n.return==null||n.return()}finally{if(s)throw i}}}}function x(e,t,n){return(t=EE(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function uA(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e)}function dA(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,o,i,a,s=[],c=!0,l=!1;try{if(i=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=i.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(u){l=!0,o=u}finally{try{if(!c&&n.return!=null&&(a=n.return(),Object(a)!==a))return}finally{if(l)throw o}}return s}}function fA(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function mA(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function zD(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function b$1(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?zD(Object(n),!0).forEach(function(r){x(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):zD(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function $c(e,t){return aA(e)||dA(e,t)||Cm(e,t)||fA()}function pt$2(e){return sA(e)||uA(e)||Cm(e)||mA()}function pA(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw new TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function EE(e){var t=pA(e,`string`);return typeof t==`symbol`?t:t+``}function Bc(e){"@babel/helpers - typeof";return Bc=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(t){return typeof t}:function(t){return t&&typeof Symbol==`function`&&t.constructor===Symbol&&t!==Symbol.prototype?`symbol`:typeof t},Bc(e)}function Cm(e,t){if(e){if(typeof e==`string`)return dm(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?dm(e,t):void 0}}var WD=function(){};var xm={};var _E={};var IE=null;var wE={mark:WD,measure:WD};try{typeof window<`u`&&(xm=window),typeof document<`u`&&(_E=document),typeof MutationObserver<`u`&&(IE=MutationObserver),typeof performance<`u`&&(wE=performance)}catch(e){}var GD=(xm.navigator||{}).userAgent;var qD=GD===void 0?``:GD;var xn=xm;var ee=_E;var YD=IE;var kc=wE;xn.document;var Qt=!!ee.documentElement&&!!ee.head&&typeof ee.addEventListener==`function`&&typeof ee.createElement==`function`;var SE=~qD.indexOf(`MSIE`)||~qD.indexOf(`Trident/`);var Oc;var gA=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/;var bA=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i;var CE={classic:{fa:`solid`,fas:`solid`,"fa-solid":`solid`,far:`regular`,"fa-regular":`regular`,fal:`light`,"fa-light":`light`,fat:`thin`,"fa-thin":`thin`,fab:`brands`,"fa-brands":`brands`},duotone:{fa:`solid`,fad:`solid`,"fa-solid":`solid`,"fa-duotone":`solid`,fadr:`regular`,"fa-regular":`regular`,fadl:`light`,"fa-light":`light`,fadt:`thin`,"fa-thin":`thin`},sharp:{fa:`solid`,fass:`solid`,"fa-solid":`solid`,fasr:`regular`,"fa-regular":`regular`,fasl:`light`,"fa-light":`light`,fast:`thin`,"fa-thin":`thin`},"sharp-duotone":{fa:`solid`,fasds:`solid`,"fa-solid":`solid`,fasdr:`regular`,"fa-regular":`regular`,fasdl:`light`,"fa-light":`light`,fasdt:`thin`,"fa-thin":`thin`},slab:{"fa-regular":`regular`,faslr:`regular`},"slab-press":{"fa-regular":`regular`,faslpr:`regular`},"slab-duo":{"fa-regular":`regular`,fasldr:`regular`},"slab-press-duo":{"fa-regular":`regular`,faslpdr:`regular`},thumbprint:{"fa-light":`light`,fatl:`light`},vellum:{"fa-solid":`solid`,favs:`solid`},pixel:{"fa-regular":`regular`,fapr:`regular`},mosaic:{"fa-solid":`solid`,fams:`solid`},whiteboard:{"fa-semibold":`semibold`,fawsb:`semibold`},notdog:{"fa-solid":`solid`,fans:`solid`},"notdog-duo":{"fa-solid":`solid`,fands:`solid`},etch:{"fa-solid":`solid`,faes:`solid`},graphite:{"fa-thin":`thin`,fagt:`thin`},jelly:{"fa-regular":`regular`,fajr:`regular`},"jelly-fill":{"fa-regular":`regular`,fajfr:`regular`},"jelly-duo":{"fa-regular":`regular`,fajdr:`regular`},chisel:{"fa-regular":`regular`,facr:`regular`},utility:{"fa-semibold":`semibold`,fausb:`semibold`},"utility-duo":{"fa-semibold":`semibold`,faudsb:`semibold`},"utility-fill":{"fa-semibold":`semibold`,faufsb:`semibold`}};var vA={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var xE=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];var De=`classic`;var Gi=`duotone`;var NE=`sharp`;var TE=`sharp-duotone`;var ME=`chisel`;var AE=`etch`;var kE=`graphite`;var OE=`jelly`;var RE=`jelly-duo`;var FE=`jelly-fill`;var LE=`mosaic`;var PE=`notdog`;var jE=`notdog-duo`;var BE=`pixel`;var VE=`slab`;var HE=`slab-duo`;var $E=`slab-press`;var UE=`slab-press-duo`;var zE=`thumbprint`;var WE=`utility`;var GE=`utility-duo`;var qE=`utility-fill`;var YE=`vellum`;var ZE=`whiteboard`;var yA=`Classic`;var DA=`Duotone`;var EA=`Sharp`;var _A=`Sharp Duotone`;var IA=`Chisel`;var wA=`Etch`;var SA=`Graphite`;var CA=`Jelly`;var xA=`Jelly Duo`;var NA=`Jelly Fill`;var TA=`Mosaic`;var MA=`Notdog`;var AA=`Notdog Duo`;var kA=`Pixel`;var OA=`Slab`;var RA=`Slab Duo`;var FA=`Slab Press`;var LA=`Slab Press Duo`;var PA=`Thumbprint`;var jA=`Utility`;var BA=`Utility Duo`;var VA=`Utility Fill`;var HA=`Vellum`;var $A=`Whiteboard`;var KE=[De,Gi,NE,TE,ME,AE,kE,OE,RE,FE,LE,PE,jE,BE,VE,HE,$E,UE,zE,WE,GE,qE,YE,ZE];Oc={},x(x(x(x(x(x(x(x(x(x(Oc,De,yA),Gi,DA),NE,EA),TE,_A),ME,IA),AE,wA),kE,SA),OE,CA),RE,xA),FE,NA),x(x(x(x(x(x(x(x(x(x(Oc,LE,TA),PE,MA),jE,AA),BE,kA),VE,OA),HE,RA),$E,FA),UE,LA),zE,PA),WE,jA),x(x(x(x(Oc,GE,BA),qE,VA),YE,HA),ZE,$A);var UA={classic:{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},duotone:{900:`fad`,400:`fadr`,300:`fadl`,100:`fadt`},sharp:{900:`fass`,400:`fasr`,300:`fasl`,100:`fast`},"sharp-duotone":{900:`fasds`,400:`fasdr`,300:`fasdl`,100:`fasdt`},slab:{400:`faslr`},"slab-press":{400:`faslpr`},"slab-duo":{400:`fasldr`},"slab-press-duo":{400:`faslpdr`},vellum:{900:`favs`},mosaic:{900:`fams`},pixel:{400:`fapr`},whiteboard:{600:`fawsb`},thumbprint:{300:`fatl`},notdog:{900:`fans`},"notdog-duo":{900:`fands`},etch:{900:`faes`},graphite:{100:`fagt`},chisel:{400:`facr`},jelly:{400:`fajr`},"jelly-fill":{400:`fajfr`},"jelly-duo":{400:`fajdr`},utility:{600:`fausb`},"utility-duo":{600:`faudsb`},"utility-fill":{600:`faufsb`}};var zA={"Font Awesome 7 Free":{900:`fas`,400:`far`},"Font Awesome 7 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},"Font Awesome 7 Brands":{400:`fab`,normal:`fab`},"Font Awesome 7 Duotone":{900:`fad`,400:`fadr`,normal:`fadr`,300:`fadl`,100:`fadt`},"Font Awesome 7 Sharp":{900:`fass`,400:`fasr`,normal:`fasr`,300:`fasl`,100:`fast`},"Font Awesome 7 Sharp Duotone":{900:`fasds`,400:`fasdr`,normal:`fasdr`,300:`fasdl`,100:`fasdt`},"Font Awesome 7 Jelly":{400:`fajr`,normal:`fajr`},"Font Awesome 7 Jelly Fill":{400:`fajfr`,normal:`fajfr`},"Font Awesome 7 Jelly Duo":{400:`fajdr`,normal:`fajdr`},"Font Awesome 7 Slab":{400:`faslr`,normal:`faslr`},"Font Awesome 7 Slab Press":{400:`faslpr`,normal:`faslpr`},"Font Awesome 7 Slab Duo":{400:`fasldr`,normal:`fasldr`},"Font Awesome 7 Slab Press Duo":{400:`faslpdr`,normal:`faslpdr`},"Font Awesome 7 Pixel":{400:`fapr`,normal:`fapr`},"Font Awesome 7 Mosaic":{900:`fams`,normal:`fams`},"Font Awesome 7 Vellum":{900:`favs`,normal:`favs`},"Font Awesome 7 Thumbprint":{300:`fatl`,normal:`fatl`},"Font Awesome 7 Notdog":{900:`fans`,normal:`fans`},"Font Awesome 7 Notdog Duo":{900:`fands`,normal:`fands`},"Font Awesome 7 Etch":{900:`faes`,normal:`faes`},"Font Awesome 7 Graphite":{100:`fagt`,normal:`fagt`},"Font Awesome 7 Chisel":{400:`facr`,normal:`facr`},"Font Awesome 7 Whiteboard":{600:`fawsb`,normal:`fawsb`},"Font Awesome 7 Utility":{600:`fausb`,normal:`fausb`},"Font Awesome 7 Utility Duo":{600:`faudsb`,normal:`faudsb`},"Font Awesome 7 Utility Fill":{600:`faufsb`,normal:`faufsb`}};var WA=/* @__PURE__ */ new Map([[`classic`,{defaultShortPrefixId:`fas`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`,`brands`],futureStyleIds:[],defaultFontWeight:900}],[`duotone`,{defaultShortPrefixId:`fad`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp`,{defaultShortPrefixId:`fass`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp-duotone`,{defaultShortPrefixId:`fasds`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`chisel`,{defaultShortPrefixId:`facr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`etch`,{defaultShortPrefixId:`faes`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`graphite`,{defaultShortPrefixId:`fagt`,defaultStyleId:`thin`,styleIds:[`thin`],futureStyleIds:[],defaultFontWeight:100}],[`jelly`,{defaultShortPrefixId:`fajr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-duo`,{defaultShortPrefixId:`fajdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-fill`,{defaultShortPrefixId:`fajfr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`mosaic`,{defaultShortPrefixId:`fams`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog`,{defaultShortPrefixId:`fans`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog-duo`,{defaultShortPrefixId:`fands`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`pixel`,{defaultShortPrefixId:`fapr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab`,{defaultShortPrefixId:`faslr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-duo`,{defaultShortPrefixId:`fasldr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press`,{defaultShortPrefixId:`faslpr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press-duo`,{defaultShortPrefixId:`faslpdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`thumbprint`,{defaultShortPrefixId:`fatl`,defaultStyleId:`light`,styleIds:[`light`],futureStyleIds:[],defaultFontWeight:300}],[`utility`,{defaultShortPrefixId:`fausb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-duo`,{defaultShortPrefixId:`faudsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-fill`,{defaultShortPrefixId:`faufsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`vellum`,{defaultShortPrefixId:`favs`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`whiteboard`,{defaultShortPrefixId:`fawsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}]]);var GA={chisel:{regular:`facr`},classic:{brands:`fab`,light:`fal`,regular:`far`,solid:`fas`,thin:`fat`},duotone:{light:`fadl`,regular:`fadr`,solid:`fad`,thin:`fadt`},etch:{solid:`faes`},graphite:{thin:`fagt`},jelly:{regular:`fajr`},"jelly-duo":{regular:`fajdr`},"jelly-fill":{regular:`fajfr`},mosaic:{solid:`fams`},notdog:{solid:`fans`},"notdog-duo":{solid:`fands`},pixel:{regular:`fapr`},sharp:{light:`fasl`,regular:`fasr`,solid:`fass`,thin:`fast`},"sharp-duotone":{light:`fasdl`,regular:`fasdr`,solid:`fasds`,thin:`fasdt`},slab:{regular:`faslr`},"slab-duo":{regular:`fasldr`},"slab-press":{regular:`faslpr`},"slab-press-duo":{regular:`faslpdr`},thumbprint:{light:`fatl`},utility:{semibold:`fausb`},"utility-duo":{semibold:`faudsb`},"utility-fill":{semibold:`faufsb`},vellum:{solid:`favs`},whiteboard:{semibold:`fawsb`}};var QE=[`fak`,`fa-kit`,`fakd`,`fa-kit-duotone`];var ZD={kit:{fak:`kit`,"fa-kit":`kit`},"kit-duotone":{fakd:`kit-duotone`,"fa-kit-duotone":`kit-duotone`}};var qA=[`kit`];x(x({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var XA={kit:{"fa-kit":`fak`},"kit-duotone":{"fa-kit-duotone":`fakd`}};var JA={"Font Awesome Kit":{400:`fak`,normal:`fak`},"Font Awesome Kit Duotone":{400:`fakd`,normal:`fakd`}};var e1$1={kit:{fak:`fa-kit`},"kit-duotone":{fakd:`fa-kit-duotone`}};var KD={kit:{kit:`fak`},"kit-duotone":{"kit-duotone":`fakd`}};var Rc;var Fc={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var t1=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];Rc={},x(x(x(x(x(x(x(x(x(x(Rc,`classic`,`Classic`),`duotone`,`Duotone`),`sharp`,`Sharp`),`sharp-duotone`,`Sharp Duotone`),`chisel`,`Chisel`),`etch`,`Etch`),`graphite`,`Graphite`),`jelly`,`Jelly`),`jelly-duo`,`Jelly Duo`),`jelly-fill`,`Jelly Fill`),x(x(x(x(x(x(x(x(x(x(Rc,`mosaic`,`Mosaic`),`notdog`,`Notdog`),`notdog-duo`,`Notdog Duo`),`pixel`,`Pixel`),`slab`,`Slab`),`slab-duo`,`Slab Duo`),`slab-press`,`Slab Press`),`slab-press-duo`,`Slab Press Duo`),`thumbprint`,`Thumbprint`),`utility`,`Utility`),x(x(x(x(Rc,`utility-duo`,`Utility Duo`),`utility-fill`,`Utility Fill`),`vellum`,`Vellum`),`whiteboard`,`Whiteboard`);x(x({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var ek={classic:{"fa-brands":`fab`,"fa-duotone":`fad`,"fa-light":`fal`,"fa-regular":`far`,"fa-solid":`fas`,"fa-thin":`fat`},duotone:{"fa-regular":`fadr`,"fa-light":`fadl`,"fa-thin":`fadt`},sharp:{"fa-solid":`fass`,"fa-regular":`fasr`,"fa-light":`fasl`,"fa-thin":`fast`},"sharp-duotone":{"fa-solid":`fasds`,"fa-regular":`fasdr`,"fa-light":`fasdl`,"fa-thin":`fasdt`},slab:{"fa-regular":`faslr`},"slab-press":{"fa-regular":`faslpr`},"slab-duo":{"fa-regular":`fasldr`},"slab-press-duo":{"fa-regular":`faslpdr`},pixel:{"fa-regular":`fapr`},mosaic:{"fa-solid":`fams`},vellum:{"fa-solid":`favs`},whiteboard:{"fa-semibold":`fawsb`},thumbprint:{"fa-light":`fatl`},notdog:{"fa-solid":`fans`},"notdog-duo":{"fa-solid":`fands`},etch:{"fa-solid":`faes`},graphite:{"fa-thin":`fagt`},jelly:{"fa-regular":`fajr`},"jelly-fill":{"fa-regular":`fajfr`},"jelly-duo":{"fa-regular":`fajdr`},chisel:{"fa-regular":`facr`},utility:{"fa-semibold":`fausb`},"utility-duo":{"fa-semibold":`faudsb`},"utility-fill":{"fa-semibold":`faufsb`}};var tk={classic:[`fas`,`far`,`fal`,`fat`,`fad`],duotone:[`fadr`,`fadl`,`fadt`],sharp:[`fass`,`fasr`,`fasl`,`fast`],"sharp-duotone":[`fasds`,`fasdr`,`fasdl`,`fasdt`],slab:[`faslr`],"slab-press":[`faslpr`],"slab-duo":[`fasldr`],"slab-press-duo":[`faslpdr`],pixel:[`fapr`],mosaic:[`fams`],vellum:[`favs`],whiteboard:[`fawsb`],thumbprint:[`fatl`],notdog:[`fans`],"notdog-duo":[`fands`],etch:[`faes`],graphite:[`fagt`],jelly:[`fajr`],"jelly-fill":[`fajfr`],"jelly-duo":[`fajdr`],chisel:[`facr`],utility:[`fausb`],"utility-duo":[`faudsb`],"utility-fill":[`faufsb`]};var fm={classic:{fab:`fa-brands`,fad:`fa-duotone`,fal:`fa-light`,far:`fa-regular`,fas:`fa-solid`,fat:`fa-thin`},duotone:{fadr:`fa-regular`,fadl:`fa-light`,fadt:`fa-thin`},sharp:{fass:`fa-solid`,fasr:`fa-regular`,fasl:`fa-light`,fast:`fa-thin`},"sharp-duotone":{fasds:`fa-solid`,fasdr:`fa-regular`,fasdl:`fa-light`,fasdt:`fa-thin`},slab:{faslr:`fa-regular`},"slab-press":{faslpr:`fa-regular`},"slab-duo":{fasldr:`fa-regular`},"slab-press-duo":{faslpdr:`fa-regular`},pixel:{fapr:`fa-regular`},mosaic:{fams:`fa-solid`},vellum:{favs:`fa-solid`},whiteboard:{fawsb:`fa-semibold`},thumbprint:{fatl:`fa-light`},notdog:{fans:`fa-solid`},"notdog-duo":{fands:`fa-solid`},etch:{faes:`fa-solid`},graphite:{fagt:`fa-thin`},jelly:{fajr:`fa-regular`},"jelly-fill":{fajfr:`fa-regular`},"jelly-duo":{fajdr:`fa-regular`},chisel:{facr:`fa-regular`},utility:{fausb:`fa-semibold`},"utility-duo":{faudsb:`fa-semibold`},"utility-fill":{faufsb:`fa-semibold`}};var XE=[`fa`,`fas`,`far`,`fal`,`fat`,`fad`,`fadr`,`fadl`,`fadt`,`fab`,`fass`,`fasr`,`fasl`,`fast`,`fasds`,`fasdr`,`fasdl`,`fasdt`,`faslr`,`faslpr`,`fasldr`,`faslpdr`,`fapr`,`fams`,`favs`,`fawsb`,`fatl`,`fans`,`fands`,`faes`,`fagt`,`fajr`,`fajfr`,`fajdr`,`facr`,`fausb`,`faudsb`,`faufsb`].concat(t1,[`fa-solid`,`fa-regular`,`fa-light`,`fa-thin`,`fa-duotone`,`fa-brands`,`fa-semibold`]);var rk=[`solid`,`regular`,`light`,`thin`,`duotone`,`brands`,`semibold`];var JE=[1,2,3,4,5,6,7,8,9,10];var ok=JE.concat([11,12,13,14,15,16,17,18,19,20]);var ak=[].concat(pt$2(Object.keys(tk)),rk,[`aw`,`fw`,`pull-left`,`pull-right`],[`2xs`,`xs`,`sm`,`lg`,`xl`,`2xl`,`beat`,`beat-fade`,`border`,`bounce`,`buzz`,`canvas-square`,`canvas-roomy`,`fade`,`flip-360`,`flip-both`,`flip-horizontal`,`flip-vertical`,`flip`,`float`,`inverse`,`jello`,`layers`,`layers-bottom-left`,`layers-bottom-right`,`layers-counter`,`layers-text`,`layers-top-left`,`layers-top-right`,`li`,`pull-end`,`pull-start`,`pulse`,`rotate-180`,`rotate-270`,`rotate-90`,`rotate-by`,`shake`,`spin-pulse`,`spin-reverse`,`spin`,`spin-snap`,`spin-snap-4`,`spin-snap-8`,`stack-1x`,`stack-2x`,`stack`,`swing`,`ul`,`wag`,`width-auto`,`width-fixed`,Fc.GROUP,Fc.SWAP_OPACITY,Fc.PRIMARY,Fc.SECONDARY]).concat(JE.map(function(e){return``.concat(e,`x`)})).concat(ok.map(function(e){return`w-`.concat(e)}));var sk={"Font Awesome 5 Free":{900:`fas`,400:`far`},"Font Awesome 5 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`},"Font Awesome 5 Brands":{400:`fab`,normal:`fab`},"Font Awesome 5 Duotone":{900:`fad`}};var Zt=`___FONT_AWESOME___`;var mm=16;var e_=`fa`;var t_=`svg-inline--fa`;var Dr=`data-fa-i2svg`;var pm=`data-fa-pseudo-element`;var ck=`data-fa-pseudo-element-pending`;var Nm=`data-prefix`;var Tm=`data-icon`;var QD=`fontawesome-i2svg`;var lk=`async`;var uk=[`HTML`,`HEAD`,`STYLE`,`SCRIPT`];var n_=[`::before`,`::after`,`:before`,`:after`];var r_=(function(){try{return!0}catch(e){return!1}})();function qi(e){return new Proxy(e,{get:function(n,r){return r in n?n[r]:n[De]}})}var o_=b$1({},CE);o_[De]=b$1(b$1(b$1(b$1({},{"fa-duotone":`duotone`}),CE[De]),ZD.kit),ZD[`kit-duotone`]);var dk=qi(o_);var hm=b$1({},GA);hm[De]=b$1(b$1(b$1(b$1({},{duotone:`fad`}),hm[De]),KD.kit),KD[`kit-duotone`]);var XD=qi(hm);var gm=b$1({},fm);gm[De]=b$1(b$1({},gm[De]),e1$1.kit);var Mm=qi(gm);var bm=b$1({},ek);bm[De]=b$1(b$1({},bm[De]),XA.kit);qi(bm);var fk=gA;var i_=`fa-layers-text`;var mk=bA;qi(b$1({},UA));var hk=[`class`,`data-prefix`,`data-icon`,`data-fa-transform`,`data-fa-mask`];var am=vA;var gk=[].concat(pt$2(qA),pt$2(ak));var Ui=xn.FontAwesomeConfig||{};function bk(e){var t=ee.querySelector(`script[`+e+`]`);if(t)return t.getAttribute(e)}function vk(e){return e===``?!0:e===`false`?!1:e===`true`?!0:e}ee&&typeof ee.querySelector==`function`&&(JD=[[`data-family-prefix`,`familyPrefix`],[`data-css-prefix`,`cssPrefix`],[`data-family-default`,`familyDefault`],[`data-style-default`,`styleDefault`],[`data-replacement-class`,`replacementClass`],[`data-auto-replace-svg`,`autoReplaceSvg`],[`data-auto-add-css`,`autoAddCss`],[`data-search-pseudo-elements`,`searchPseudoElements`],[`data-search-pseudo-elements-warnings`,`searchPseudoElementsWarnings`],[`data-search-pseudo-elements-full-scan`,`searchPseudoElementsFullScan`],[`data-observe-mutations`,`observeMutations`],[`data-mutate-approach`,`mutateApproach`],[`data-keep-original-source`,`keepOriginalSource`],[`data-measure-performance`,`measurePerformance`],[`data-show-missing-icons`,`showMissingIcons`]],JD.forEach(function(e){var t=$c(e,2),n=t[0],r=t[1],o=vk(bk(n));o!=null&&(Ui[r]=o)}));var JD;var a_={styleDefault:`solid`,familyDefault:De,cssPrefix:e_,replacementClass:t_,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:`async`,keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};Ui.familyPrefix&&(Ui.cssPrefix=Ui.familyPrefix);var Io=b$1(b$1({},a_),Ui);Io.autoReplaceSvg||(Io.observeMutations=!1);var C={};Object.keys(a_).forEach(function(e){Object.defineProperty(C,e,{enumerable:!0,set:function(n){Io[e]=n,zi.forEach(function(r){return r(C)})},get:function(){return Io[e]}})});Object.defineProperty(C,"familyPrefix",{enumerable:!0,set:function(t){Io.cssPrefix=t,zi.forEach(function(n){return n(C)})},get:function(){return Io.cssPrefix}});xn.FontAwesomeConfig=C;var zi=[];function yk(e){return zi.push(e),function(){zi.splice(zi.indexOf(e),1)}}var Cn$1=mm;var xt$2={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function Dk(e){if(!(!e||!Qt)){var t=ee.createElement(`style`);t.setAttribute(`type`,`text/css`),t.innerHTML=e;for(var n=ee.head.childNodes,r=null,o=n.length-1;o>-1;o--){var i=n[o],a=(i.tagName||``).toUpperCase();[`STYLE`,`LINK`].indexOf(a)>-1&&(r=i)}return ee.head.insertBefore(t,r),e}}var Ek=`0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`;function eE(){for(var e=12,t=``;e-->0;)t+=Ek[Math.random()*62|0];return t}function wo(e){for(var t=[],n=(e||[]).length>>>0;n--;)t[n]=e[n];return t}function Am(e){return e.classList?wo(e.classList):(e.getAttribute(`class`)||``).split(` `).filter(function(t){return t})}function s_(e){return``.concat(e).replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function _k(e){return Object.keys(e||{}).reduce(function(t,n){return t+``.concat(n,`="`).concat(s_(e[n]),`" `)},``).trim()}function Uc(e){return Object.keys(e||{}).reduce(function(t,n){return t+``.concat(n,`: `).concat(e[n].trim(),`;`)},``)}function km(e){return e.size!==xt$2.size||e.x!==xt$2.x||e.y!==xt$2.y||e.rotate!==xt$2.rotate||e.flipX||e.flipY}function Ik(e){var t=e.transform,n=e.containerWidth,r=e.iconWidth,o={transform:`translate(`.concat(n/2,` 256)`)},i=`translate(`.concat(t.x*32,`, `).concat(t.y*32,`) `),a=`scale(`.concat(t.size/16*(t.flipX?-1:1),`, `).concat(t.size/16*(t.flipY?-1:1),`) `),s=`rotate(`.concat(t.rotate,` 0 0)`);return{outer:o,inner:{transform:``.concat(i,` `).concat(a,` `).concat(s)},path:{transform:`translate(`.concat(r/2*-1,` -256)`)}}}function wk(e){var t=e.transform,n=e.width,r=n===void 0?mm:n,o=e.height,i=o===void 0?mm:o,a=e.startCentered,s=a===void 0?!1:a,c=``;return s&&SE?c+=`translate(`.concat(t.x/Cn$1-r/2,`em, `).concat(t.y/Cn$1-i/2,`em) `):s?c+=`translate(calc(-50% + `.concat(t.x/Cn$1,`em), calc(-50% + `).concat(t.y/Cn$1,`em)) `):c+=`translate(`.concat(t.x/Cn$1,`em, `).concat(t.y/Cn$1,`em) `),c+=`scale(`.concat(t.size/Cn$1*(t.flipX?-1:1),`, `).concat(t.size/Cn$1*(t.flipY?-1:1),`) `),c+=`rotate(`.concat(t.rotate,`deg) `),c}var Sk=`:root, :host {
  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';
  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';
  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';
  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';
  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';
  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';
  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';
  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';
  --fa-font-slab-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Duo';
  --fa-font-slab-press-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Press Duo';
  --fa-font-pixel-regular: normal 400 1em/1 'Font Awesome 7 Pixel';
  --fa-font-mosaic-solid: normal 900 1em/1 'Font Awesome 7 Mosaic';
  --fa-font-vellum-solid: normal 900 1em/1 'Font Awesome 7 Vellum';
  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';
  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';
  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';
  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';
  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';
  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';
  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';
  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';
  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';
  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';
  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';
  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';
  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';
}

.svg-inline--fa {
  box-sizing: content-box;
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285714em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left,
.svg-inline--fa .fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-pull-right,
.svg-inline--fa .fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.fa-layers .svg-inline--fa {
  inset: 0;
  margin: auto;
  position: absolute;
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xs {
  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-sm {
  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-lg {
  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xl {
  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-2xl {
  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-width-auto {
  --fa-width: auto;
}

.fa-fw,
.fa-width-fixed {
  --fa-width: 1.25em;
}

.fa-canvas-square {
  padding-block: 0.125em;
  margin-block-end: -0.125em;
}

.fa-canvas-roomy {
  padding-block: 0.25em;
  padding-inline: 0.125em;
  margin-block-end: -0.25em;
  box-sizing: content-box;
}

.fa-ul {
  list-style-type: none;
  margin-inline-start: var(--fa-li-margin, 2.5em);
  padding-inline-start: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

/* Heads Up: Bordered Icons will not be supported in the future!
  - This feature will be deprecated in the next major release of Font Awesome (v8)!
  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.
*/
/* Notes:
* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)
* --@{v.$css-prefix}-border-padding =
  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)
  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)
*/
.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.0625em);
  box-sizing: var(--fa-border-box-sizing, content-box);
  padding: var(--fa-border-padding, 0.1875em 0.25em);
}

.fa-pull-left,
.fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right,
.fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.5s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip-360 {
  animation-name: fa-flip-360;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.75s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

.fa-spin-snap {
  animation-name: fa-spin-snap;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-4 {
  animation-name: fa-spin-snap-4;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2.4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-8 {
  animation-name: fa-spin-snap-8;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-buzz {
  animation-name: fa-buzz;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.6s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-wag {
  animation-name: fa-wag;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: bottom center;
}

.fa-float {
  animation-name: fa-float;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
  will-change: transform;
}

.fa-swing {
  animation-name: fa-swing;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: top center;
}

.fa-jello {
  animation-name: fa-jello;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
  .fa-bounce,
  .fa-fade,
  .fa-beat-fade,
  .fa-flip,
  .fa-flip-360,
  .fa-pulse,
  .fa-shake,
  .fa-spin,
  .fa-spin-pulse,
  .fa-buzz,
  .fa-float,
  .fa-jello,
  .fa-spin-snap,
  .fa-spin-snap-4,
  .fa-spin-snap-8,
  .fa-swing,
  .fa-wag {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fa-beat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  45% {
    transform: scale(calc(1.22 * var(--fa-beat-scale, 1.22)));
  }
  65% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  90% {
    transform: scale(1);
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
    animation-timing-function: var(--fa-animation-timing);
  }
  14% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.06), var(--fa-bounce-start-scale-y, 0.94)) translateY(var(--fa-bounce-anticipation, 3px));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  32% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.94), var(--fa-bounce-jump-scale-y, 1.12)) translateY(calc(-1 * var(--fa-bounce-height, 0.5em)));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  52% {
    transform: scale(1, 1) translateY(calc(-1 * var(--fa-bounce-height, 0.5em) * 1.1));
    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
  }
  70% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.06), var(--fa-bounce-land-scale-y, 0.92)) translateY(0);
    animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
  }
  85% {
    transform: scale(0.98, 1.04) translateY(calc(-2px * var(--fa-bounce-rebound, 1)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  0% {
    opacity: 1;
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  40% {
    opacity: var(--fa-fade-opacity, 0.4);
    transform: scale(0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes fa-beat-fade {
  0% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  25% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  45% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
}
@keyframes fa-flip {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  35% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: linear;
  }
  65% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.5));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  92% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-flip-360 {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  50% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  80% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(35deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  20% {
    transform: rotate(-22deg) translateX(-1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  35% {
    transform: rotate(15deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  50% {
    transform: rotate(-9deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  65% {
    transform: rotate(5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  78% {
    transform: rotate(-3deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  90% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  12% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  16.67% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  28.67% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  33.33% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  45.33% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  62% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  66.67% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  78.67% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  83.33% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  95.33% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-4 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  15% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  40% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  65% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  90% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-8 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  9% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  12.5% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  21.5% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  34% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  37.5% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  46.5% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  59% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  62.5% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  71.5% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  84% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  87.5% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  96.5% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-buzz {
  0% {
    transform: translateX(0) rotate(0deg);
    animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
  }
  5% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.5deg);
  }
  10% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.5deg);
  }
  15% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.3deg);
  }
  20% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.3deg);
  }
  25% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.7)) rotate(0.2deg);
  }
  30% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
  }
  35% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.4)) rotate(0.1deg);
  }
  40% {
    transform: translateX(0) rotate(0deg);
  }
  100% {
    transform: translateX(0) rotate(0deg);
  }
}
@keyframes fa-wag {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  12% {
    transform: rotate(var(--fa-wag-angle, 12deg));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  24% {
    transform: rotate(2deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  36% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.85));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  58% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.6));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-float {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  15% {
    transform: translateY(calc(-0.4 * var(--fa-float-height, 6px))) translateX(var(--fa-float-drift, 1px)) rotate(var(--fa-float-tilt, 1deg)) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  35% {
    transform: translateY(calc(-1 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-stretch-x, 0.98), var(--fa-float-stretch-y, 1.03));
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
  }
  50% {
    transform: translateY(calc(-0.92 * var(--fa-float-height, 6px))) translateX(calc(-0.5 * var(--fa-float-drift, 1px))) rotate(calc(-0.5 * var(--fa-float-tilt, 1deg))) scale(0.995, 1.01);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  70% {
    transform: translateY(calc(-0.3 * var(--fa-float-height, 6px))) translateX(calc(-1 * var(--fa-float-drift, 1px))) rotate(calc(-1 * var(--fa-float-tilt, 1deg))) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  90% {
    transform: translateY(calc(0.05 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
  }
}
@keyframes fa-swing {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(var(--fa-swing-angle, 22deg));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  18% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.85));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  28% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.65));
    animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
  }
  38% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.45));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  56% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.1));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  64% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-jello {
  0% {
    transform: scale(1, 1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  12% {
    transform: scale(var(--fa-jello-scale-x, 1.15), calc(2 - var(--fa-jello-scale-x, 1.15)));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  24% {
    transform: scale(calc(2 - var(--fa-jello-scale-y, 1.12)), var(--fa-jello-scale-y, 1.12));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  36% {
    transform: scale(calc(1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5), calc(2 - (1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5)));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: scale(calc(2 - (1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3)), calc(1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  58% {
    transform: scale(1.02, 0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: scale(1, 1);
  }
  100% {
    transform: scale(1, 1);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.svg-inline--fa.fa-inverse {
  fill: var(--fa-inverse, #fff);
}

.fa-stack {
  display: inline-block;
  height: 2em;
  line-height: 2em;
  position: relative;
  vertical-align: middle;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.svg-inline--fa.fa-stack-1x {
  --fa-width: 1.25em;
  height: 1em;
  width: var(--fa-width);
}
.svg-inline--fa.fa-stack-2x {
  --fa-width: 2.5em;
  height: 2em;
  width: var(--fa-width);
}

.fa-stack-1x,
.fa-stack-2x {
  inset: 0;
  margin: auto;
  position: absolute;
  z-index: var(--fa-stack-z-index, auto);
}`;function c_(){var e=e_,t=t_,n=C.cssPrefix,r=C.replacementClass,o=Sk;if(n!==e||r!==t){var i=new RegExp(`\\.`.concat(e,`\\-`),`g`),a=new RegExp(`\\--`.concat(e,`\\-`),`g`),s=new RegExp(`\\.`.concat(t),`g`);o=o.replace(i,`.`.concat(n,`-`)).replace(a,`--`.concat(n,`-`)).replace(s,`.`.concat(r))}return o}var tE=!1;function sm(){C.autoAddCss&&!tE&&(Dk(c_()),tE=!0)}var Ck={mixout:function(){return{dom:{css:c_,insertCss:sm}}},hooks:function(){return{beforeDOMElementCreation:function(){sm()},beforeI2svg:function(){sm()}}}};var Kt$1=xn||{};Kt$1[Zt]||(Kt$1[Zt]={});Kt$1[Zt].styles||(Kt$1[Zt].styles={});Kt$1[Zt].hooks||(Kt$1[Zt].hooks={});Kt$1[Zt].shims||(Kt$1[Zt].shims=[]);var mt$1=Kt$1[Zt];var l_=[];var u_=function(){ee.removeEventListener(`DOMContentLoaded`,u_),Vc=1,l_.map(function(t){return t()})};var Vc=!1;Qt&&(Vc=(ee.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(ee.readyState),Vc||ee.addEventListener(`DOMContentLoaded`,u_));function xk(e){Qt&&(Vc?setTimeout(e,0):l_.push(e))}function Yi(e){var t=e.tag,n=e.attributes,r=n===void 0?{}:n,o=e.children,i=o===void 0?[]:o;return typeof e==`string`?s_(e):`<`.concat(t,` `).concat(_k(r),`>`).concat(i.map(Yi).join(``),`</`).concat(t,`>`)}function nE(e,t,n){if(e&&e[t]&&e[t][n])return{prefix:t,iconName:n,icon:e[t][n]}}var Nk=function(t,n){return function(r,o,i,a){return t.call(n,r,o,i,a)}};var cm=function(t,n,r,o){var i=Object.keys(t),a=i.length,s=o!==void 0?Nk(n,o):n,c,l,u;for(r===void 0?(c=1,u=t[i[0]]):(c=0,u=r);c<a;c++)l=i[c],u=s(u,t[l],l,t);return u};function d_(e){return pt$2(e).length!==1?null:e.codePointAt(0).toString(16)}function rE(e){return Object.keys(e).reduce(function(t,n){var r=e[n];return!!r.icon?t[r.iconName]=r.icon:t[n]=r,t},{})}function vm(e,t){var r=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).skipHooks,o=r===void 0?!1:r,i=rE(t);typeof mt$1.hooks.addPack==`function`&&!o?mt$1.hooks.addPack(e,rE(t)):mt$1.styles[e]=b$1(b$1({},mt$1.styles[e]||{}),i),e===`fas`&&vm(`fa`,t)}var Wi=mt$1.styles;var Tk=mt$1.shims;var f_=Object.keys(Mm);var Mk=f_.reduce(function(e,t){return e[t]=Object.keys(Mm[t]),e},{});var Om=null;var m_={};var p_={};var h_={};var g_={};var b_={};function Ak(e){return~gk.indexOf(e)}function kk(e,t){var n=t.split(`-`),r=n[0],o=n.slice(1).join(`-`);return r===e&&o!==``&&!Ak(o)?o:null}var v_=function(){var t=function(i){return cm(Wi,function(a,s,c){return a[c]=cm(s,i,{}),a},{})};m_=t(function(o,i,a){if(i[3]&&(o[i[3]]=a),i[2])i[2].filter(function(c){return typeof c==`number`}).forEach(function(c){o[c.toString(16)]=a});return o}),p_=t(function(o,i,a){if(o[a]=a,i[2])i[2].filter(function(c){return typeof c==`string`}).forEach(function(c){o[c]=a});return o}),b_=t(function(o,i,a){var s=i[2];return o[a]=a,s.forEach(function(c){o[c]=a}),o});var n=`far`in Wi||C.autoFetchSvg,r=cm(Tk,function(o,i){var a=i[0],s=i[1],c=i[2];return s===`far`&&!n&&(s=`fas`),typeof a==`string`&&(o.names[a]={prefix:s,iconName:c}),typeof a==`number`&&(o.unicodes[a.toString(16)]={prefix:s,iconName:c}),o},{names:{},unicodes:{}});h_=r.names,g_=r.unicodes,Om=zc(C.styleDefault,{family:C.familyDefault})};yk(function(e){Om=zc(e.styleDefault,{family:C.familyDefault})});v_();function Rm(e,t){return(m_[e]||{})[t]}function Ok(e,t){return(p_[e]||{})[t]}function yr(e,t){return(b_[e]||{})[t]}function y_(e){return h_[e]||{prefix:null,iconName:null}}function Rk(e){var t=g_[e],n=Rm(`fas`,e);return t||(n?{prefix:`fas`,iconName:n}:null)||{prefix:null,iconName:null}}function Nn$1(){return Om}var D_=function(){return{prefix:null,iconName:null,rest:[]}};function Fk(e){var t=De,n=f_.reduce(function(r,o){return r[o]=``.concat(C.cssPrefix,`-`).concat(o),r},{});return KE.forEach(function(r){(e.includes(n[r])||e.some(function(o){return Mk[r].includes(o)}))&&(t=r)}),t}function zc(e){var n=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).family,r=n===void 0?De:n,o=dk[r][e];if(r===Gi&&!e)return`fad`;var i=XD[r][e]||XD[r][o],a=e in mt$1.styles?e:null;return i||a||null}function Lk(e){var t=[],n=null;return e.forEach(function(r){var o=kk(C.cssPrefix,r);o?n=o:r&&t.push(r)}),{iconName:n,rest:t}}function oE(e){return e.sort().filter(function(t,n,r){return r.indexOf(t)===n})}var iE=XE.concat(QE);function Wc(e){var n=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).skipLookups,r=n===void 0?!1:n,o=null,i=oE(e.filter(function(f){return iE.includes(f)})),a=oE(e.filter(function(f){return!iE.includes(f)})),l=$c(i.filter(function(f){return o=f,!xE.includes(f)}),1)[0],u=l===void 0?null:l,d=Fk(i),m=b$1(b$1({},Lk(a)),{},{prefix:zc(u,{family:d})});return b$1(b$1(b$1({},m),Vk({values:e,family:d,styles:Wi,config:C,canonical:m,givenPrefix:o})),Pk(r,o,m))}function Pk(e,t,n){var r=n.prefix,o=n.iconName;if(e||!r||!o)return{prefix:r,iconName:o};var i=t===`fa`?y_(o):{},a=yr(r,o);return o=i.iconName||a||o,r=i.prefix||r,r===`far`&&!Wi.far&&Wi.fas&&!C.autoFetchSvg&&(r=`fas`),{prefix:r,iconName:o}}var jk=KE.filter(function(e){return e!==De||e!==Gi});var Bk=Object.keys(fm).filter(function(e){return e!==De}).map(function(e){return Object.keys(fm[e])}).flat();function Vk(e){var t=e.values,n=e.family,r=e.canonical,o=e.givenPrefix,i=o===void 0?``:o,a=e.styles,s=a===void 0?{}:a,c=e.config,l=c===void 0?{}:c,u=n===Gi,d=t.includes(`fa-duotone`)||t.includes(`fad`),m=l.familyDefault===`duotone`,f=r.prefix===`fad`||r.prefix===`fa-duotone`;if(!u&&(d||m||f)&&(r.prefix=`fad`),(t.includes(`fa-brands`)||t.includes(`fab`))&&(r.prefix=`fab`),!r.prefix&&jk.includes(n)){if(Object.keys(s).find(function(v){return Bk.includes(v)})||l.autoFetchSvg)r.prefix=WA.get(n).defaultShortPrefixId,r.iconName=yr(r.prefix,r.iconName)||r.iconName}return(r.prefix===`fa`||i===`fa`)&&(r.prefix=Nn$1()||`fas`),r}var Hk=(function(){function e(){cA(this,e),this.definitions={}}return lA(e,[{key:`add`,value:function(){for(var n=this,r=arguments.length,o=new Array(r),i=0;i<r;i++)o[i]=arguments[i];var a=o.reduce(this._pullDefinitions,{});Object.keys(a).forEach(function(s){n.definitions[s]=b$1(b$1({},n.definitions[s]||{}),a[s]),vm(s,a[s]);var c=Mm[De][s];c&&vm(c,a[s]),v_()})}},{key:`reset`,value:function(){this.definitions={}}},{key:`_pullDefinitions`,value:function(n,r){var o=r.prefix&&r.iconName&&r.icon?{0:r}:r;return Object.keys(o).map(function(i){var a=o[i],s=a.prefix,c=a.iconName,l=a.icon,u=l[2];n[s]||(n[s]={}),u.length>0&&u.forEach(function(d){typeof d==`string`&&(n[s][d]=l)}),n[s][c]=l}),n}}])})();var aE=[];var Eo={};var _o={};var $k=Object.keys(_o);function Uk(e,t){var n=t.mixoutsTo;return aE=e,Eo={},Object.keys(_o).forEach(function(r){$k.indexOf(r)===-1&&delete _o[r]}),aE.forEach(function(r){var o=r.mixout?r.mixout():{};if(Object.keys(o).forEach(function(a){typeof o[a]==`function`&&(n[a]=o[a]),Bc(o[a])===`object`&&Object.keys(o[a]).forEach(function(s){n[a]||(n[a]={}),n[a][s]=o[a][s]})}),r.hooks){var i=r.hooks();Object.keys(i).forEach(function(a){Eo[a]||(Eo[a]=[]),Eo[a].push(i[a])})}r.provides&&r.provides(_o)}),n}function ym(e,t){for(var n=arguments.length,r=new Array(n>2?n-2:0),o=2;o<n;o++)r[o-2]=arguments[o];return(Eo[e]||[]).forEach(function(a){t=a.apply(null,[t].concat(r))}),t}function Er(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];(Eo[e]||[]).forEach(function(i){i.apply(null,n)})}function Tn$1(){var e=arguments[0],t=Array.prototype.slice.call(arguments,1);return _o[e]?_o[e].apply(null,t):void 0}function Dm(e){e.prefix===`fa`&&(e.prefix=`fas`);var t=e.iconName,n=e.prefix||Nn$1();if(t)return t=yr(n,t)||t,nE(E_.definitions,n,t)||nE(mt$1.styles,n,t)}var E_=new Hk;var zk=function(){C.autoReplaceSvg=!1,C.observeMutations=!1,Er(`noAuto`)};var ze$1={noAuto:zk,config:C,dom:{i2svg:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Qt?(Er(`beforeI2svg`,t),Tn$1(`pseudoElements2svg`,t),Tn$1(`i2svg`,t)):Promise.reject(/* @__PURE__ */ new Error(`Operation requires a DOM of some kind.`))},watch:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=t.autoReplaceSvgRoot;C.autoReplaceSvg===!1&&(C.autoReplaceSvg=!0),C.observeMutations=!0,xk(function(){qk({autoReplaceSvgRoot:n}),Er(`watch`,t)})}},parse:{icon:function(t){if(t===null)return null;if(Bc(t)===`object`&&t.prefix&&t.iconName)return{prefix:t.prefix,iconName:yr(t.prefix,t.iconName)||t.iconName};if(Array.isArray(t)&&t.length===2){var n=t[1].indexOf(`fa-`)===0?t[1].slice(3):t[1],r=zc(t[0]);return{prefix:r,iconName:yr(r,n)||n}}if(typeof t==`string`&&(t.indexOf(``.concat(C.cssPrefix,`-`))>-1||t.match(fk))){var o=Wc(t.split(` `),{skipLookups:!0});return{prefix:o.prefix||Nn$1(),iconName:yr(o.prefix,o.iconName)||o.iconName}}if(typeof t==`string`){var i=Nn$1();return{prefix:i,iconName:yr(i,t)||t}}}},library:E_,findIconDefinition:Dm,toHtml:Yi};var qk=function(){var n=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).autoReplaceSvgRoot,r=n===void 0?ee:n;(Object.keys(mt$1.styles).length>0||C.autoFetchSvg)&&Qt&&C.autoReplaceSvg&&ze$1.dom.i2svg({node:r})};function Gc(e,t){return Object.defineProperty(e,"abstract",{get:t}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(function(r){return Yi(r)})}}),Object.defineProperty(e,"node",{get:function(){if(Qt){var r=ee.createElement(`div`);return r.innerHTML=e.html,r.children}}}),e}function Yk(e){var t=e.children,n=e.main,r=e.mask,o=e.attributes,i=e.styles,a=e.transform;if(km(a)&&n.found&&!r.found){var l={x:n.width/n.height/2,y:.5};o.style=Uc(b$1(b$1({},i),{},{"transform-origin":``.concat(l.x+a.x/16,`em `).concat(l.y+a.y/16,`em`)}))}return[{tag:`svg`,attributes:o,children:t}]}function Zk(e){var t=e.prefix,n=e.iconName,r=e.children,o=e.attributes,i=e.symbol,a=i===!0?``.concat(t,`-`).concat(C.cssPrefix,`-`).concat(n):i;return[{tag:`svg`,attributes:{style:`display: none;`},children:[{tag:`symbol`,attributes:b$1(b$1({},o),{},{id:a}),children:r}]}]}function Kk(e){return[`aria-label`,`aria-labelledby`,`title`,`role`].some(function(n){return n in e})}function Fm(e){var t=e.icons,n=t.main,r=t.mask,o=e.prefix,i=e.iconName,a=e.transform,s=e.symbol,c=e.maskId,l=e.extra,u=e.watchable,d=u===void 0?!1:u,m=r.found?r:n,f=m.width,h=m.height,g=[C.replacementClass,i?``.concat(C.cssPrefix,`-`).concat(i):``].filter(function(We){return l.classes.indexOf(We)===-1}).filter(function(We){return We!==``||!!We}).concat(l.classes).join(` `),v={children:[],attributes:b$1(b$1({},l.attributes),{},{"data-prefix":o,"data-icon":i,class:g,role:l.attributes.role||`img`,viewBox:`0 0 `.concat(f,` `).concat(h)})};!Kk(l.attributes)&&!l.attributes[`aria-hidden`]&&(v.attributes[`aria-hidden`]=`true`),d&&(v.attributes[Dr]=``);var y=b$1(b$1({},v),{},{prefix:o,iconName:i,main:n,mask:r,maskId:c,transform:a,symbol:s,styles:b$1({},l.styles)}),S=r.found&&n.found?Tn$1(`generateAbstractMask`,y)||{children:[],attributes:{}}:Tn$1(`generateAbstractIcon`,y)||{children:[],attributes:{}},ne=S.children,ht=S.attributes;return y.children=ne,y.attributes=ht,s?Zk(y):Yk(y)}function sE(e){var t=e.content,n=e.width,r=e.height,o=e.transform,i=e.extra,a=e.watchable,s=a===void 0?!1:a,c=b$1(b$1({},i.attributes),{},{class:i.classes.join(` `)});s&&(c[Dr]=``);var l=b$1({},i.styles);km(o)&&(l.transform=wk({transform:o,startCentered:!0,width:n,height:r}),l[`-webkit-transform`]=l.transform);var u=Uc(l);u.length>0&&(c.style=u);var d=[];return d.push({tag:`span`,attributes:c,children:[t]}),d}function Qk(e){var t=e.content,n=e.extra,r=b$1(b$1({},n.attributes),{},{class:n.classes.join(` `)}),o=Uc(n.styles);o.length>0&&(r.style=o);var i=[];return i.push({tag:`span`,attributes:r,children:[t]}),i}var lm=mt$1.styles;function Em(e){var t=e[0],n=e[1],i=$c(e.slice(4),1)[0],a=null;return Array.isArray(i)?a={tag:`g`,attributes:{class:``.concat(C.cssPrefix,`-`).concat(am.GROUP)},children:[{tag:`path`,attributes:{class:``.concat(C.cssPrefix,`-`).concat(am.SECONDARY),fill:`currentColor`,d:i[0]}},{tag:`path`,attributes:{class:``.concat(C.cssPrefix,`-`).concat(am.PRIMARY),fill:`currentColor`,d:i[1]}}]}:a={tag:`path`,attributes:{fill:`currentColor`,d:i}},{found:!0,width:t,height:n,icon:a}}var Xk={found:!1,width:512,height:512};function Jk(e,t){!r_&&!C.showMissingIcons&&e&&console.error(`Icon with name "`.concat(e,`" and prefix "`).concat(t,`" is missing.`))}function _m(e,t){var n=t;return t===`fa`&&C.styleDefault!==null&&(t=Nn$1()),new Promise(function(r,o){if(n===`fa`){var i=y_(e)||{};e=i.iconName||e,t=i.prefix||t}if(e&&t&&lm[t]&&lm[t][e]){var a=lm[t][e];return r(Em(a))}Jk(e,t),r(b$1(b$1({},Xk),{},{icon:C.showMissingIcons&&e?Tn$1(`missingIconAbstract`)||{}:{}}))})}var cE=function(){};var Im=C.measurePerformance&&kc&&kc.mark&&kc.measure?kc:{mark:cE,measure:cE};var $i=`FA "7.3.1"`;var eO=function(t){return Im.mark(``.concat($i,` `).concat(t,` begins`)),function(){return __(t)}};var __=function(t){Im.mark(``.concat($i,` `).concat(t,` ends`)),Im.measure(``.concat($i,` `).concat(t),``.concat($i,` `).concat(t,` begins`),``.concat($i,` `).concat(t,` ends`))};var Lm={begin:eO,end:__};var Pc=function(){};function lE(e){return typeof(e.getAttribute?e.getAttribute(Dr):null)==`string`}function tO(e){var t=e.getAttribute?e.getAttribute(Nm):null,n=e.getAttribute?e.getAttribute(Tm):null;return t&&n}function nO(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(C.replacementClass)}function rO(){if(C.autoReplaceSvg===!0)return jc.replace;return jc[C.autoReplaceSvg]||jc.replace}function oO(e){return ee.createElementNS(`http://www.w3.org/2000/svg`,e)}function iO(e){return ee.createElement(e)}function I_(e){var n=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).ceFn,r=n===void 0?e.tag===`svg`?oO:iO:n;if(typeof e==`string`)return ee.createTextNode(e);var o=r(e.tag);Object.keys(e.attributes||[]).forEach(function(a){o.setAttribute(a,e.attributes[a])});return(e.children||[]).forEach(function(a){o.appendChild(I_(a,{ceFn:r}))}),o}function aO(e){var t=` `.concat(e.outerHTML,` `);return t=``.concat(t,`Font Awesome fontawesome.com `),t}var jc={replace:function(t){var n=t[0];if(n.parentNode)if(t[1].forEach(function(o){n.parentNode.insertBefore(I_(o),n)}),n.getAttribute(Dr)===null&&C.keepOriginalSource){var r=ee.createComment(aO(n));n.parentNode.replaceChild(r,n)}else n.remove()},nest:function(t){var n=t[0],r=t[1];if(~Am(n).indexOf(C.replacementClass))return jc.replace(t);var o=new RegExp(``.concat(C.cssPrefix,`-.*`));if(delete r[0].attributes.id,r[0].attributes.class){var i=r[0].attributes.class.split(` `).reduce(function(s,c){return c===C.replacementClass||c.match(o)?s.toSvg.push(c):s.toNode.push(c),s},{toNode:[],toSvg:[]});r[0].attributes.class=i.toSvg.join(` `),i.toNode.length===0?n.removeAttribute(`class`):n.setAttribute(`class`,i.toNode.join(` `))}var a=r.map(function(s){return Yi(s)}).join(`
`);n.setAttribute(Dr,``),n.innerHTML=a}};function uE(e){e()}function w_(e,t){var n=typeof t==`function`?t:Pc;if(e.length===0)n();else{var r=uE;C.mutateApproach===lk&&(r=xn.requestAnimationFrame||uE),r(function(){var o=rO(),i=Lm.begin(`mutate`);e.map(o),i(),n()})}}var Pm=!1;function S_(){Pm=!0}function wm(){Pm=!1}var Hc=null;function dE(e){if(YD&&C.observeMutations){var t=e.treeCallback,n=t===void 0?Pc:t,r=e.nodeCallback,o=r===void 0?Pc:r,i=e.pseudoElementsCallback,a=i===void 0?Pc:i,s=e.observeMutationsRoot,c=s===void 0?ee:s;Hc=new YD(function(l){if(!Pm){var u=Nn$1();wo(l).forEach(function(d){if(d.type===`childList`&&d.addedNodes.length>0&&!lE(d.addedNodes[0])&&(C.searchPseudoElements&&a(d.target),n(d.target)),d.type===`attributes`&&d.target.parentNode&&C.searchPseudoElements&&a([d.target],!0),d.type===`attributes`&&lE(d.target)&&~hk.indexOf(d.attributeName))if(d.attributeName===`class`&&tO(d.target)){var m=Wc(Am(d.target)),f=m.prefix,h=m.iconName;d.target.setAttribute(Nm,f||u),h&&d.target.setAttribute(Tm,h)}else nO(d.target)&&o(d.target)})}}),Qt&&Hc.observe(c,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function sO(){Hc&&Hc.disconnect()}function cO(e){var t=e.getAttribute(`style`),n=[];return t&&(n=t.split(`;`).reduce(function(r,o){var i=o.split(`:`),a=i[0],s=i.slice(1);return a&&s.length>0&&(r[a]=s.join(`:`).trim()),r},{})),n}function lO(e){var t=e.getAttribute(`data-prefix`),n=e.getAttribute(`data-icon`),r=e.innerText!==void 0?e.innerText.trim():``,o=Wc(Am(e));return o.prefix||(o.prefix=Nn$1()),t&&n&&(o.prefix=t,o.iconName=n),o.iconName&&o.prefix||(o.prefix&&r.length>0&&(o.iconName=Ok(o.prefix,e.innerText)||Rm(o.prefix,d_(e.innerText))),!o.iconName&&C.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(o.iconName=e.firstChild.data)),o}function uO(e){return wo(e.attributes).reduce(function(n,r){return n.name!==`class`&&n.name!==`style`&&(n[r.name]=r.value),n},{})}function dO(){return{iconName:null,prefix:null,transform:xt$2,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function fE(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},n=lO(e),r=n.iconName,o=n.prefix,i=n.rest,a=uO(e),s=ym(`parseNodeAttributes`,{},e);return b$1({iconName:r,prefix:o,transform:xt$2,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:i,styles:t.styleParser?cO(e):[],attributes:a}},s)}var fO=mt$1.styles;function C_(e){var t=C.autoReplaceSvg===`nest`?fE(e,{styleParser:!1}):fE(e);return~t.extra.classes.indexOf(i_)?Tn$1(`generateLayersText`,e,t):Tn$1(`generateSvgReplacementMutation`,e,t)}function mO(){return[].concat(pt$2(QE),pt$2(XE))}function mE(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!Qt)return Promise.resolve();var n=ee.documentElement.classList,r=function(d){return n.add(``.concat(QD,`-`).concat(d))},o=function(d){return n.remove(``.concat(QD,`-`).concat(d))},i=C.autoFetchSvg?mO():xE.concat(Object.keys(fO));i.includes(`fa`)||i.push(`fa`);var a=[`.`.concat(i_,`:not([`).concat(Dr,`])`)].concat(i.map(function(u){return`.`.concat(u,`:not([`).concat(Dr,`])`)})).join(`, `);if(a.length===0)return Promise.resolve();var s=[];try{s=wo(e.querySelectorAll(a))}catch(u){}if(s.length>0)r(`pending`),o(`complete`);else return Promise.resolve();var c=Lm.begin(`onTree`),l=s.reduce(function(u,d){try{var m=C_(d);m&&u.push(m)}catch(f){r_||f.name===`MissingIcon`&&console.error(f)}return u},[]);return new Promise(function(u,d){Promise.all(l).then(function(m){w_(m,function(){r(`active`),r(`complete`),o(`pending`),typeof t==`function`&&t(),c(),u()})}).catch(function(m){c(),d(m)})})}function pO(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;C_(e).then(function(n){n&&w_([n],t)})}function hO(e){return function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=(t||{}).icon?t:Dm(t||{}),o=n.mask;return o&&(o=(o||{}).icon?o:Dm(o||{})),e(r,b$1(b$1({},n),{},{mask:o}))}}var gO=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=n.transform,o=r===void 0?xt$2:r,i=n.symbol,a=i===void 0?!1:i,s=n.mask,c=s===void 0?null:s,l=n.maskId,u=l===void 0?null:l,d=n.classes,m=d===void 0?[]:d,f=n.attributes,h=f===void 0?{}:f,g=n.styles,v=g===void 0?{}:g;if(t){var y=t.prefix,S=t.iconName,ne=t.icon;return Gc(b$1({type:`icon`},t),function(){return Er(`beforeDOMElementCreation`,{iconDefinition:t,params:n}),Fm({icons:{main:Em(ne),mask:c?Em(c.icon):{found:!1,width:null,height:null,icon:{}}},prefix:y,iconName:S,transform:b$1(b$1({},xt$2),o),symbol:a,maskId:u,extra:{attributes:h,styles:v,classes:m}})})}};var bO={mixout:function(){return{icon:hO(gO)}},hooks:function(){return{mutationObserverCallbacks:function(n){return n.treeCallback=mE,n.nodeCallback=pO,n}}},provides:function(t){t.i2svg=function(n){var r=n.node,o=r===void 0?ee:r,i=n.callback;return mE(o,i===void 0?function(){}:i)},t.generateSvgReplacementMutation=function(n,r){var o=r.iconName,i=r.prefix,a=r.transform,s=r.symbol,c=r.mask,l=r.maskId,u=r.extra;return new Promise(function(d,m){Promise.all([_m(o,i),c.iconName?_m(c.iconName,c.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(f){var h=$c(f,2),g=h[0],v=h[1];d([n,Fm({icons:{main:g,mask:v},prefix:i,iconName:o,transform:a,symbol:s,maskId:l,extra:u,watchable:!0})])}).catch(m)})},t.generateAbstractIcon=function(n){var r=n.children,o=n.attributes,i=n.main,a=n.transform,s=n.styles,c=Uc(s);c.length>0&&(o.style=c);var l;return km(a)&&(l=Tn$1(`generateAbstractTransformGrouping`,{main:i,transform:a,containerWidth:i.width,iconWidth:i.width})),r.push(l||i.icon),{children:r,attributes:o}}}};var vO={mixout:function(){return{layer:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},o=r.classes,i=o===void 0?[]:o;return Gc({type:`layer`},function(){Er(`beforeDOMElementCreation`,{assembler:n,params:r});var a=[];return n(function(s){Array.isArray(s)?s.map(function(c){a=a.concat(c.abstract)}):a=a.concat(s.abstract)}),[{tag:`span`,attributes:{class:[``.concat(C.cssPrefix,`-layers`)].concat(pt$2(i)).join(` `)},children:a}]})}}}};var yO={mixout:function(){return{counter:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},o=r.title,i=o===void 0?null:o,a=r.classes,s=a===void 0?[]:a,c=r.attributes,l=c===void 0?{}:c,u=r.styles,d=u===void 0?{}:u;return Gc({type:`counter`,content:n},function(){return Er(`beforeDOMElementCreation`,{content:n,params:r}),Qk({content:n.toString(),title:i,extra:{attributes:l,styles:d,classes:[``.concat(C.cssPrefix,`-layers-counter`)].concat(pt$2(s))}})})}}}};var DO={mixout:function(){return{text:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},o=r.transform,i=o===void 0?xt$2:o,a=r.classes,s=a===void 0?[]:a,c=r.attributes,l=c===void 0?{}:c,u=r.styles,d=u===void 0?{}:u;return Gc({type:`text`,content:n},function(){return Er(`beforeDOMElementCreation`,{content:n,params:r}),sE({content:n,transform:b$1(b$1({},xt$2),i),extra:{attributes:l,styles:d,classes:[``.concat(C.cssPrefix,`-layers-text`)].concat(pt$2(s))}})})}}},provides:function(t){t.generateLayersText=function(n,r){var o=r.transform,i=r.extra,a=null,s=null;if(SE){var c=parseInt(getComputedStyle(n).fontSize,10),l=n.getBoundingClientRect();a=l.width/c,s=l.height/c}return Promise.resolve([n,sE({content:n.innerHTML,width:a,height:s,transform:o,extra:i,watchable:!0})])}}};var x_=new RegExp(`"`,`ug`);var pE=[1105920,1112319];var hE=b$1(b$1(b$1(b$1({},{FontAwesome:{normal:`fas`,400:`fas`}}),zA),sk),JA);var Sm=Object.keys(hE).reduce(function(e,t){return e[t.toLowerCase()]=hE[t],e},{});var EO=Object.keys(Sm).reduce(function(e,t){var n=Sm[t];return e[t]=n[900]||pt$2(Object.entries(n))[0][1],e},{});function _O(e){return d_(pt$2(e.replace(x_,``))[0]||``)}function IO(e){var t=e.getPropertyValue(`font-feature-settings`).includes(`ss01`),r=e.getPropertyValue(`content`).replace(x_,``),o=r.codePointAt(0),i=o>=pE[0]&&o<=pE[1],a=r.length===2?r[0]===r[1]:!1;return i||a||t}function wO(e,t){var n=e.replace(/^['"]|['"]$/g,``).toLowerCase(),r=parseInt(t),o=isNaN(r)?`normal`:r;return(Sm[n]||{})[o]||EO[n]}function gE(e,t){var n=``.concat(ck).concat(t.replace(`:`,`-`));return new Promise(function(r,o){if(e.getAttribute(n)!==null)return r();var a=wo(e.children).filter(function(Nt){return Nt.getAttribute(pm)===t})[0],s=xn.getComputedStyle(e,t),c=s.getPropertyValue(`font-family`),l=c.match(mk),u=s.getPropertyValue(`font-weight`),d=s.getPropertyValue(`content`);if(a&&!l)return e.removeChild(a),r();if(l&&d!==`none`&&d!==``){var m=s.getPropertyValue(`content`),f=wO(c,u),h=_O(m),g=l[0].startsWith(`FontAwesome`),v=IO(s),y=Rm(f,h),S=y;if(g){var ne=Rk(h);ne.iconName&&ne.prefix&&(y=ne.iconName,f=ne.prefix)}if(y&&!v&&(!a||a.getAttribute(Nm)!==f||a.getAttribute(Tm)!==S)){e.setAttribute(n,S),a&&e.removeChild(a);var ht=dO(),We=ht.extra;We.attributes[pm]=t,_m(y,f).then(function(Nt){var L_=Fm(b$1(b$1({},ht),{},{icons:{main:Nt,mask:D_()},prefix:f,iconName:S,extra:We,watchable:!0})),qc=ee.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t===`::before`?e.insertBefore(qc,e.firstChild):e.appendChild(qc),qc.outerHTML=L_.map(function(P_){return Yi(P_)}).join(`
`),e.removeAttribute(n),r()}).catch(o)}else r()}else r()})}function SO(e){return Promise.all([gE(e,`::before`),gE(e,`::after`)])}function CO(e){return e.parentNode!==document.head&&!~uk.indexOf(e.tagName.toUpperCase())&&!e.getAttribute(pm)&&(!e.parentNode||e.parentNode.tagName!==`svg`)}var xO=function(t){return!!t&&n_.some(function(n){return t.includes(n)})};var NO=function(t){if(!t)return[];var n=/* @__PURE__ */ new Set,r=t.split(/,(?![^()]*\))/).map(function(c){return c.trim()});r=r.flatMap(function(c){return c.includes(`(`)?c:c.split(`,`).map(function(l){return l.trim()})});var o=Lc(r),i;try{for(o.s();!(i=o.n()).done;){var a=i.value;if(xO(a)){var s=n_.reduce(function(c,l){return c.replace(l,``)},a);s!==``&&s!==`*`&&n.add(s)}}}catch(c){o.e(c)}finally{o.f()}return n};function bE(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(Qt){var n;if(t)n=e;else if(C.searchPseudoElementsFullScan)n=e.querySelectorAll(`*`);else{var r=/* @__PURE__ */ new Set,o=Lc(document.styleSheets),i;try{for(o.s();!(i=o.n()).done;){var a=i.value;try{var s=Lc(a.cssRules),c;try{for(s.s();!(c=s.n()).done;){var l=c.value,d=Lc(NO(l.selectorText)),m;try{for(d.s();!(m=d.n()).done;){var f=m.value;r.add(f)}}catch(g){d.e(g)}finally{d.f()}}}catch(g){s.e(g)}finally{s.f()}}catch(g){C.searchPseudoElementsWarnings&&console.warn(`Font Awesome: cannot parse stylesheet: `.concat(a.href,` (`).concat(g.message,`)
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`))}}}catch(g){o.e(g)}finally{o.f()}if(!r.size)return;var h=Array.from(r).join(`, `);try{n=e.querySelectorAll(h)}catch(g){}}return new Promise(function(g,v){var y=wo(n).filter(CO).map(SO),S=Lm.begin(`searchPseudoElements`);S_(),Promise.all(y).then(function(){S(),wm(),g()}).catch(function(){S(),wm(),v()})})}}var TO={hooks:function(){return{mutationObserverCallbacks:function(n){return n.pseudoElementsCallback=bE,n}}},provides:function(t){t.pseudoElements2svg=function(n){var r=n.node,o=r===void 0?ee:r;C.searchPseudoElements&&bE(o)}}};var vE=!1;var MO={mixout:function(){return{dom:{unwatch:function(){S_(),vE=!0}}}},hooks:function(){return{bootstrap:function(){dE(ym(`mutationObserverCallbacks`,{}))},noAuto:function(){sO()},watch:function(n){var r=n.observeMutationsRoot;vE?wm():dE(ym(`mutationObserverCallbacks`,{observeMutationsRoot:r}))}}}};var yE=function(t){return t.toLowerCase().split(` `).reduce(function(r,o){var i=o.toLowerCase().split(`-`),a=i[0],s=i.slice(1).join(`-`);if(a&&s===`h`)return r.flipX=!0,r;if(a&&s===`v`)return r.flipY=!0,r;if(s=parseFloat(s),isNaN(s))return r;switch(a){case`grow`:r.size=r.size+s;break;case`shrink`:r.size=r.size-s;break;case`left`:r.x=r.x-s;break;case`right`:r.x=r.x+s;break;case`up`:r.y=r.y-s;break;case`down`:r.y=r.y+s;break;case`rotate`:r.rotate=r.rotate+s}return r},{size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0})};var AO={mixout:function(){return{parse:{transform:function(n){return yE(n)}}}},hooks:function(){return{parseNodeAttributes:function(n,r){var o=r.getAttribute(`data-fa-transform`);return o&&(n.transform=yE(o)),n}}},provides:function(t){t.generateAbstractTransformGrouping=function(n){var r=n.main,o=n.transform,i=n.containerWidth,a=n.iconWidth,s={transform:`translate(`.concat(i/2,` 256)`)},c=`translate(`.concat(o.x*32,`, `).concat(o.y*32,`) `),l=`scale(`.concat(o.size/16*(o.flipX?-1:1),`, `).concat(o.size/16*(o.flipY?-1:1),`) `),u=`rotate(`.concat(o.rotate,` 0 0)`),f={outer:s,inner:{transform:``.concat(c,` `).concat(l,` `).concat(u)},path:{transform:`translate(`.concat(a/2*-1,` -256)`)}};return{tag:`g`,attributes:b$1({},f.outer),children:[{tag:`g`,attributes:b$1({},f.inner),children:[{tag:r.icon.tag,children:r.icon.children,attributes:b$1(b$1({},r.icon.attributes),f.path)}]}]}}}};var um={x:0,y:0,width:`100%`,height:`100%`};function DE(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||t)&&(e.attributes.fill=`black`),e}function kO(e){return e.tag===`g`?e.children:[e]}Uk([Ck,bO,vO,yO,DO,TO,MO,AO,{hooks:function(){return{parseNodeAttributes:function(n,r){var o=r.getAttribute(`data-fa-mask`),i=o?Wc(o.split(` `).map(function(a){return a.trim()})):D_();return i.prefix||(i.prefix=Nn$1()),n.mask=i,n.maskId=r.getAttribute(`data-fa-mask-id`),n}}},provides:function(t){t.generateAbstractMask=function(n){var r=n.children,o=n.attributes,i=n.main,a=n.mask,s=n.maskId,c=n.transform,l=i.width,u=i.icon,d=a.width,m=a.icon,f=Ik({transform:c,containerWidth:d,iconWidth:l}),h={tag:`rect`,attributes:b$1(b$1({},um),{},{fill:`white`})},g=u.children?{children:u.children.map(DE)}:{},v={tag:`g`,attributes:b$1({},f.inner),children:[DE(b$1({tag:u.tag,attributes:b$1(b$1({},u.attributes),f.path)},g))]},y={tag:`g`,attributes:b$1({},f.outer),children:[v]},S=`mask-`.concat(s||eE()),ne=`clip-`.concat(s||eE()),ht={tag:`mask`,attributes:b$1(b$1({},um),{},{id:S,maskUnits:`userSpaceOnUse`,maskContentUnits:`userSpaceOnUse`}),children:[h,y]},We={tag:`defs`,children:[{tag:`clipPath`,attributes:{id:ne},children:kO(m)},ht]};return r.push(We,{tag:`rect`,attributes:b$1({fill:`currentColor`,"clip-path":`url(#`.concat(ne,`)`),mask:`url(#`.concat(S,`)`)},um)}),{children:r,attributes:o}}}},{provides:function(t){var n=!1;xn.matchMedia&&(n=xn.matchMedia(`(prefers-reduced-motion: reduce)`).matches),t.missingIconAbstract=function(){var r=[],o={fill:`currentColor`},i={attributeType:`XML`,repeatCount:`indefinite`,dur:`2s`};r.push({tag:`path`,attributes:b$1(b$1({},o),{},{d:`M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z`})});var a=b$1(b$1({},i),{},{attributeName:`opacity`}),s={tag:`circle`,attributes:b$1(b$1({},o),{},{cx:`256`,cy:`364`,r:`28`}),children:[]};return n||s.children.push({tag:`animate`,attributes:b$1(b$1({},i),{},{attributeName:`r`,values:`28;14;28;28;14;28;`})},{tag:`animate`,attributes:b$1(b$1({},a),{},{values:`1;0;1;1;0;1;`})}),r.push(s),r.push({tag:`path`,attributes:b$1(b$1({},o),{},{opacity:`1`,d:`M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z`}),children:n?[]:[{tag:`animate`,attributes:b$1(b$1({},a),{},{values:`1;0;0;0;0;1;`})}]}),n||r.push({tag:`path`,attributes:b$1(b$1({},o),{},{opacity:`0`,d:`M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z`}),children:[{tag:`animate`,attributes:b$1(b$1({},a),{},{values:`0;0;1;1;0;0;`})}]}),{tag:`g`,attributes:{class:`missing`},children:r}}}},{hooks:function(){return{parseNodeAttributes:function(n,r){var o=r.getAttribute(`data-fa-symbol`);return n.symbol=o===null?!1:o===``?!0:o,n}}}}],{mixoutsTo:ze$1});ze$1.noAuto;var N_=ze$1.config;ze$1.library;var T_=ze$1.dom;var M_=ze$1.parse;ze$1.findIconDefinition;ze$1.toHtml;var A_=ze$1.icon;ze$1.layer;ze$1.text;ze$1.counter;var BO=(()=>{class e{defaultPrefix=`fas`;fallbackIcon=null;fixedWidth;set autoAddCss(n){N_.autoAddCss=n,this._autoAddCss=n}get autoAddCss(){return this._autoAddCss}_autoAddCss=!0;static ɵfac=function(r){return new(r||e)};static ɵprov=L$1({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var VO=(()=>{class e{definitions={};addIcons(...n){for(let r of n){r.prefix in this.definitions||(this.definitions[r.prefix]={}),this.definitions[r.prefix][r.iconName]=r;for(let o of r.icon[2])typeof o==`string`&&(this.definitions[r.prefix][o]=r)}}addIconPacks(...n){for(let r of n){let o=Object.keys(r).map(i=>r[i]);this.addIcons(...o)}}getIconDefinition(n,r){return n in this.definitions&&r in this.definitions[n]?this.definitions[n][r]:null}static ɵfac=function(r){return new(r||e)};static ɵprov=L$1({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var HO=e=>{throw new Error(`Could not find icon with iconName=${e.iconName} and prefix=${e.prefix} in the icon library.`)};var $O=()=>{throw new Error("Property `icon` is required for `fa-icon`/`fa-duotone-icon` components.")};var O_=e=>e!=null&&(e===90||e===180||e===270||e===`90`||e===`180`||e===`270`);var UO=e=>{let t=O_(e.rotate),n={[`fa-${e.animation}`]:e.animation!=null&&!e.animation.startsWith(`spin`),"fa-spin":e.animation===`spin`||e.animation===`spin-reverse`,"fa-spin-pulse":e.animation===`spin-pulse`||e.animation===`spin-pulse-reverse`,"fa-spin-reverse":e.animation===`spin-reverse`||e.animation===`spin-pulse-reverse`,"fa-pulse":e.animation===`spin-pulse`||e.animation===`spin-pulse-reverse`,"fa-fw":e.fixedWidth,"fa-border":e.border,"fa-inverse":e.inverse,"fa-layers-counter":e.counter,"fa-flip-horizontal":e.flip===`horizontal`||e.flip===`both`,"fa-flip-vertical":e.flip===`vertical`||e.flip===`both`,[`fa-${e.size}`]:e.size!=null,[`fa-rotate-${e.rotate}`]:t,"fa-rotate-by":e.rotate!=null&&!t,[`fa-pull-${e.pull}`]:e.pull!=null,[`fa-stack-${e.stackItemSize}`]:e.stackItemSize!=null};return Object.keys(n).map(r=>n[r]?r:null).filter(r=>r!=null)};var jm=/* @__PURE__ */ new WeakSet;var k_=`fa-auto-css`;function zO(e,t,n){if(!t.autoAddCss||jm.has(e))return;if(e.getElementById(k_)!=null){t.autoAddCss=!1,jm.add(e);return}let r=e.createElement(`style`);r.setAttribute(`type`,`text/css`),r.setAttribute(`id`,k_),n&&r.setAttribute(`nonce`,n),r.innerHTML=T_.css();let o=e.head.childNodes,i=null;for(let a=o.length-1;a>-1;a--){let s=o[a],c=s.nodeName.toUpperCase();[`STYLE`,`LINK`].indexOf(c)>-1&&(i=s)}e.head.insertBefore(r,i),t.autoAddCss=!1,jm.add(e)}var WO=e=>e.prefix!==void 0&&e.iconName!==void 0;var GO=(e,t)=>WO(e)?e:Array.isArray(e)&&e.length===2?{prefix:e[0],iconName:e[1]}:{prefix:t,iconName:e};var qO=(()=>{class e{stackItemSize=go(`1x`);size=go();_effect=Yr(()=>{if(this.size())throw new Error(`fa-icon is not allowed to customize size when used inside fa-stack. Set size on the enclosing fa-stack instead: <fa-stack size="4x">...</fa-stack>.`)});static ɵfac=function(r){return new(r||e)};static ɵdir=ye$1({type:e,selectors:[[`fa-icon`,`stackItemSize`,``],[`fa-duotone-icon`,`stackItemSize`,``]],inputs:{stackItemSize:[1,`stackItemSize`],size:[1,`size`]}})}return e})();var YO=(()=>{class e{size=go();classes=nc(()=>{let n=this.size();return se$3(R$1({},n?{[`fa-${n}`]:!0}:{}),{"fa-stack":!0})});static ɵfac=function(r){return new(r||e)};static ɵcmp=(function(){return Le$1({type:e,selectors:[[`fa-stack`]],hostVars:2,hostBindings:function(o,i){o&2&&Ei(i.classes())},inputs:{size:[1,`size`]},ngContentSelectors:[`*`],decls:1,vars:0,template:function(o,i){o&1&&(gr(),ut$3(0))},encapsulation:2})})()}return e})();var uq=(()=>{class e{icon=Me$2();title=Me$2();animation=Me$2();mask=Me$2();flip=Me$2();size=Me$2();pull=Me$2();border=Me$2();inverse=Me$2();symbol=Me$2();rotate=Me$2();fixedWidth=Me$2();transform=Me$2();a11yRole=Me$2();renderedIconHTML=nc(()=>{let n=this.icon()??this.config.fallbackIcon;if(!n)return $O(),``;let r=this.findIconDefinition(n);if(!r)return``;let o=this.buildParams();zO(this.document,this.config,this.cspNonce);let i=A_(r,o);return this.sanitizer.bypassSecurityTrustHtml(i.html.join(`
`))});cspNonce=p$1(hn);document=p$1(j$1);sanitizer=p$1(Ri);config=p$1(BO);iconLibrary=p$1(VO);stackItem=p$1(qO,{optional:!0});stack=p$1(YO,{optional:!0});constructor(){this.stack!=null&&this.stackItem==null&&console.error(`FontAwesome: fa-icon and fa-duotone-icon elements must specify stackItemSize attribute when wrapped into fa-stack. Example: <fa-icon stackItemSize="2x" />.`)}findIconDefinition(n){let r=GO(n,this.config.defaultPrefix);if(`icon`in r)return r;return this.iconLibrary.getIconDefinition(r.prefix,r.iconName)??(HO(r),null)}buildParams(){let n=this.fixedWidth(),r={flip:this.flip(),animation:this.animation(),border:this.border(),inverse:this.inverse(),size:this.size(),pull:this.pull(),rotate:this.rotate(),fixedWidth:typeof n==`boolean`?n:this.config.fixedWidth,stackItemSize:this.stackItem!=null?this.stackItem.stackItemSize():void 0},o=this.transform(),i=typeof o==`string`?M_.transform(o):o,a=this.mask(),s=a!=null?this.findIconDefinition(a):null,c={},l=this.a11yRole();l!=null&&(c.role=l);let u={};return r.rotate!=null&&!O_(r.rotate)&&(u[`--fa-rotate-angle`]=`${r.rotate}`),{title:this.title(),transform:i,classes:UO(r),mask:s??void 0,symbol:this.symbol(),attributes:c,styles:u}}static ɵfac=function(r){return new(r||e)};static ɵcmp=Le$1({type:e,selectors:[[`fa-icon`]],hostAttrs:[1,`ng-fa-icon`],hostVars:2,hostBindings:function(r,o){r&2&&(ec(`innerHTML`,o.renderedIconHTML(),Td),hr(`title`,o.title()??void 0))},inputs:{icon:[1,`icon`],title:[1,`title`],animation:[1,`animation`],mask:[1,`mask`],flip:[1,`flip`],size:[1,`size`],pull:[1,`pull`],border:[1,`border`],inverse:[1,`inverse`],symbol:[1,`symbol`],rotate:[1,`rotate`],fixedWidth:[1,`fixedWidth`],transform:[1,`transform`],a11yRole:[1,`a11yRole`]},outputs:{icon:`iconChange`,title:`titleChange`,animation:`animationChange`,mask:`maskChange`,flip:`flipChange`,size:`sizeChange`,pull:`pullChange`,border:`borderChange`,inverse:`inverseChange`,symbol:`symbolChange`,rotate:`rotateChange`,fixedWidth:`fixedWidthChange`,transform:`transformChange`,a11yRole:`a11yRoleChange`},decls:0,vars:0,template:function(r,o){},encapsulation:2})}return e})();var dq=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=Te$1({type:e});static ɵinj=_e$1({})}return e})();var R_=class{};function hq(e){return e&&typeof e.connect==`function`&&!(e instanceof No)}var Zi=(function(e){return e[e.REPLACED=0]=`REPLACED`,e[e.INSERTED=1]=`INSERTED`,e[e.MOVED=2]=`MOVED`,e[e.REMOVED=3]=`REMOVED`,e})(Zi||{});var F_=class{viewCacheSize=20;_viewCache=[];applyChanges(t,n,r,o,i){t.forEachOperation((a,s,c)=>{let l,u;if(a.previousIndex==null){let d=()=>r(a,s,c);l=this._insertView(d,c,n,o(a)),u=l?Zi.INSERTED:Zi.REPLACED}else c==null?(this._detachAndCacheView(s,n),u=Zi.REMOVED):(l=this._moveView(s,c,n,o(a)),u=Zi.MOVED);i&&i({context:l?.context,operation:u,record:a})})}detach(){for(let t of this._viewCache)t.destroy();this._viewCache=[]}_insertView(t,n,r,o){let i=this._insertViewFromCache(n,r);if(i){i.context.$implicit=o;return}let a=t();return r.createEmbeddedView(a.templateRef,a.context,a.index)}_detachAndCacheView(t,n){let r=n.detach(t);this._maybeCacheView(r,n)}_moveView(t,n,r,o){let i=r.get(t);return r.move(i,n),i.context.$implicit=o,i}_maybeCacheView(t,n){if(this._viewCache.length<this.viewCacheSize)this._viewCache.push(t);else{let r=n.indexOf(t);r===-1?t.destroy():n.remove(r)}}_insertViewFromCache(t,n){let r=this._viewCache.pop();return r&&n.insert(r,t),r||null}};var je$1=Symbol(`FIELD_TREE`);function I$2(i){return typeof i==`function`&&i[je$1]===!0}var mn$1=new D(``);var ae$1=class{_box;_destroyed=new U$1;_resizeSubject=new U$1;_resizeObserver;_elementObservables=/* @__PURE__ */ new Map;constructor(d){this._box=d,typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(d){return this._elementObservables.has(d)||this._elementObservables.set(d,new k$2(e=>{let t=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(d,{box:this._box}),()=>{this._resizeObserver?.unobserve(d),t.unsubscribe(),this._elementObservables.delete(d)}}).pipe(ge$2(e=>e.filter(t=>t.target===d)),Ln$1(e=>e.length>0),xI({bufferSize:1,refCount:!0}),ko(this._destroyed))),this._elementObservables.get(d)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}};var He$1=(()=>{class i{_cleanupErrorListener;_observers=/* @__PURE__ */ new Map;_ngZone=p$1(V);constructor(){}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,t){let r=t?.box||`content-box`;return this._observers.has(r)||this._observers.set(r,new ae$1(r)),this._observers.get(r).observe(e)}static ɵfac=function(t){return new(t||i)};static ɵprov=B$2({token:i,factory:i.ɵfac})}return i})();var se$2=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵdir=ye$1({type:i,selectors:[[`mat-label`]]})}return i})();var ut$2=new D(`MatError`);var ce$3=(()=>{class i{align=`start`;id=p$1(Qf).getId(`mat-mdc-hint-`);static ɵfac=function(t){return new(t||i)};static ɵdir=ye$1({type:i,selectors:[[`mat-hint`]],hostAttrs:[1,`mat-mdc-form-field-hint`,`mat-mdc-form-field-bottom-align`],hostVars:4,hostBindings:function(t,r){t&2&&(ec(`id`,r.id),hr(`align`,null),In$1(`mat-mdc-form-field-hint-end`,r.align===`end`))},inputs:{align:`align`,id:`id`}})}return i})();var ht$2=new D(`MatPrefix`);var pt$1=new D(`MatSuffix`);var Qe$1=new D(`FloatingLabelParent`);var Ke$1=(()=>{class i{_elementRef=p$1(pe$2);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=p$1(He$1);_ngZone=p$1(V);_parent=p$1(Qe$1);_resizeSubscription=new te;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return gt$2(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:`border-box`}).subscribe(()=>this._handleResize())})}static ɵfac=function(t){return new(t||i)};static ɵdir=ye$1({type:i,selectors:[[`label`,`matFormFieldFloatingLabel`,``]],hostAttrs:[1,`mdc-floating-label`,`mat-mdc-floating-label`],hostVars:2,hostBindings:function(t,r){t&2&&In$1(`mdc-floating-label--float-above`,r.floating)},inputs:{floating:`floating`,monitorResize:`monitorResize`}})}return i})();function gt$2(i){let d=i;if(d.offsetParent!==null)return d.scrollWidth;let e=d.cloneNode(!0);e.style.setProperty(`position`,`absolute`),e.style.setProperty(`transform`,`translate(-9999px, -9999px)`),document.documentElement.appendChild(e);let t=e.scrollWidth;return e.remove(),t}var Ue$2=`mdc-line-ripple--active`;var j=`mdc-line-ripple--deactivating`;var Ge$1=(()=>{class i{_elementRef=p$1(pe$2);_cleanupTransitionEnd;constructor(){let e=p$1(V),t=p$1(vn$1);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=t.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(j),e.add(Ue$2)}deactivate(){this._elementRef.nativeElement.classList.add(j)}_handleTransitionEnd=e=>{let t=this._elementRef.nativeElement.classList,r=t.contains(j);e.propertyName===`opacity`&&r&&t.remove(Ue$2,j)};ngOnDestroy(){this._cleanupTransitionEnd()}static ɵfac=function(t){return new(t||i)};static ɵdir=ye$1({type:i,selectors:[[`div`,`matFormFieldLineRipple`,``]],hostAttrs:[1,`mdc-line-ripple`]})}return i})();var We$2=(()=>{class i{_elementRef=p$1(pe$2);_ngZone=p$1(V);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,t=e.querySelector(`.mdc-floating-label`);t?(e.classList.add(`mdc-notched-outline--upgraded`),typeof requestAnimationFrame==`function`&&(t.style.transitionDuration=`0s`,this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>t.style.transitionDuration=``)}))):e.classList.add(`mdc-notched-outline--no-label`)}_setNotchWidth(e){let t=this._notch.nativeElement;!this.open||!e?t.style.width=``:t.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty(`--mat-form-field-notch-max-width`,`calc(100% - ${e}px)`)}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`notch`];return Le$1({type:i,selectors:[[`div`,`matFormFieldNotchedOutline`,``]],viewQuery:function(s,f){if(s&1&&Vv(e,5),s&2){let y;eN(y=tN())&&(f._notch=y.first)}},hostAttrs:[1,`mdc-notched-outline`],hostVars:2,hostBindings:function(s,f){s&2&&In$1(`mdc-notched-outline--notched`,f.open)},inputs:{open:[0,`matFormFieldNotchedOutlineOpen`,`open`]},ngContentSelectors:[`*`],decls:5,vars:0,consts:[[`notch`,``],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__leading`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__notch`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__trailing`]],template:function(s,f){s&1&&(gr(),_n$2(0,`div`,1),Dn$1(1,`div`,2,0),ut$3(3),En$1(),_n$2(4,`div`,3))},encapsulation:2})})()}return i})();var bt$3=(()=>{class i{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static ɵfac=function(t){return new(t||i)};static ɵdir=ye$1({type:i})}return i})();var xt$1=new D(`MatFormField`);var vt$2=new D(`MAT_FORM_FIELD_DEFAULT_OPTIONS`);var $e$2=`fill`;var yt$3=`auto`;var Ye$1=`fixed`;var _t$3=`translateY(-50%)`;var Xe$2=(()=>{class i{_elementRef=p$1(pe$2);_changeDetectorRef=p$1(ac);_platform=p$1(Ae$1);_idGenerator=p$1(Qf);_ngZone=p$1(V);_defaults=p$1(vt$2,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return or(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=c5(`iconPrefixContainer`);_textPrefixContainerSignal=c5(`textPrefixContainer`);_iconSuffixContainerSignal=c5(`iconSuffixContainer`);_textSuffixContainerSignal=c5(`textSuffixContainer`);_prefixSuffixContainers=nc(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=l5(se$2);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=K9(e)}_hideRequiredMarker=!1;color=`primary`;get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||yt$3}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let t=e||this._defaults?.appearance||$e$2;this._appearanceSignal.set(t)}_appearanceSignal=Bt$2($e$2);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||Ye$1}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||Ye$1}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel=``;_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId(`mat-mdc-form-field-label-`);_hintLabelId=this._idGenerator.getId(`mat-mdc-hint-`);_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new U$1;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=Do();constructor(){let e=this._defaults,t=p$1(oA);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),Yr(()=>this._currentDirection=t.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-form-field-animations-enabled`)},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=I$2(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!I$2(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=nc(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel=`always`)}_initializeControl(e){let t=this._control,r=`mat-mdc-form-field-type-`;e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),t.controlType&&this._elementRef.nativeElement.classList.add(r+t.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=t.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=t.stateChanges?.pipe(ba$2([void 0,void 0]),ge$2(()=>[this._unwrapMaybeSignal(t.errorState),t.userAriaDescribedBy]),SI(),Ln$1(([[s,f],[y,R]])=>s!==y||f!==R)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),t.ngControl&&t.ngControl.valueChanges&&!I$2(t.ngField)&&(this._valueChanges=t.ngControl.valueChanges.pipe(ko(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),yI(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle(`mat-focused`,e),this._textField?.nativeElement.classList.toggle(`mdc-text-field--focused`,e)}_syncOutlineLabelOffset(){f5({earlyRead:()=>{if(this._appearanceSignal()!==`outline`)return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:`border-box`})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel===`always`}_hasOutline(){return this.appearance===`outline`}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=nc(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let t=this._control?.ngField||this._control?.ngControl;if(!t)return!1;if(I$2(t)){let r=t();return e===`valid`?r.valid():e===`dirty`?r.dirty():e===`touched`?r.touched():e===`pending`?r.pending():e===`untouched`?!r.touched():e===`pristine`?!r.dirty():e===`invalid`?!r.valid():!1}else{let r=t;return e===`valid`?r.valid:e===`dirty`?r.dirty:e===`touched`?r.touched:e===`pending`?r.pending:e===`untouched`?r.untouched:e===`pristine`?r.pristine:e===`invalid`?r.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?`error`:`hint`}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy==`string`&&e.push(...this._control.userAriaDescribedBy.split(` `)),this._getSubscriptMessageType()===`hint`){let s=this._hintChildren?this._hintChildren.find(y=>y.align===`start`):null,f=this._hintChildren?this._hintChildren.find(y=>y.align===`end`):null;s?e.push(s.id):this._hintLabel&&e.push(this._hintLabelId),f&&e.push(f.id)}else this._errorChildren&&e.push(...this._errorChildren.map(s=>s.id));let t=this._control.describedByIds,r;if(t){let s=this._describedByIds||e;r=e.concat(t.filter(f=>f&&!s.includes(f)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return[``,null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,t=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,s=this._textSuffixContainer?.nativeElement,f=e?.getBoundingClientRect().width??0,y=t?.getBoundingClientRect().width??0,R=r?.getBoundingClientRect().width??0,q=s?.getBoundingClientRect().width??0;return[`var(--mat-mdc-form-field-label-transform, ${_t$3} translateX(${`calc(${this._currentDirection===`rtl`?`-1`:`1`} * (${`${f+y}px`} + var(--mat-mdc-form-field-label-offset-x, 0px)))`}))`,f+y+R+q]}_writeOutlinedLabelStyles(e){if(e!==null){let[t,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=t),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let t=e.getRootNode();return t&&t!==e}return document.documentElement.contains(e)}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`iconPrefixContainer`],t=[`textPrefixContainer`],r=[`iconSuffixContainer`],s=[`textSuffixContainer`],f=[`textField`],y=[`*`,[[`mat-label`]],[[``,`matPrefix`,``],[``,`matIconPrefix`,``]],[[``,`matTextPrefix`,``]],[[``,`matTextSuffix`,``]],[[``,`matSuffix`,``],[``,`matIconSuffix`,``]],[[`mat-error`],[``,`matError`,``]],[[`mat-hint`,3,`align`,`end`]],[[`mat-hint`,`align`,`end`]]],R=[`*`,`mat-label`,`[matPrefix], [matIconPrefix]`,`[matTextPrefix]`,`[matTextSuffix]`,`[matSuffix], [matIconSuffix]`,`mat-error, [matError]`,`mat-hint:not([align='end'])`,`mat-hint[align='end']`];function q(o,a){o&1&&Rv(0,`span`,21)}function H(o,a){if(o&1&&(Bs(0,`label`,20),ut$3(1,1),yi$1(2,q,1,0,`span`,21),mf()),o&2){let n=Qx(2);Ov(`floating`,n._shouldLabelFloat())(`monitorResize`,n._hasOutline())(`id`,n._labelId),hr(`for`,n._control.disableAutomaticLabeling?null:n._control.id),pi(2),Di(!n.hideRequiredMarker&&n._unwrapMaybeSignal(n._control.required)?2:-1)}}function K(o,a){if(o&1&&yi$1(0,H,3,5,`label`,20),o&2){let n=Qx();Di(n._hasFloatingLabel()?0:-1)}}function fe(o,a){o&1&&Rv(0,`div`,7)}function U(o,a){}function G(o,a){if(o&1&&_v(0,U,0,0,`ng-template`,13),o&2){Qx(2);let n=rN(1);Ov(`ngTemplateOutlet`,n)}}function W(o,a){if(o&1&&(Bs(0,`div`,9),yi$1(1,G,1,1,null,13),mf()),o&2){let n=Qx();Ov(`matFormFieldNotchedOutlineOpen`,n._shouldLabelFloat()),pi(),Di(n._forceDisplayInfixLabel()?-1:1)}}function Je(o,a){o&1&&(Bs(0,`div`,10,2),ut$3(2,2),mf())}function et(o,a){o&1&&(Bs(0,`div`,11,3),ut$3(2,3),mf())}function tt(o,a){}function nt(o,a){if(o&1&&_v(0,tt,0,0,`ng-template`,13),o&2){Qx();let n=rN(1);Ov(`ngTemplateOutlet`,n)}}function it(o,a){o&1&&(Bs(0,`div`,14,4),ut$3(2,4),mf())}function rt(o,a){o&1&&(Bs(0,`div`,15,5),ut$3(2,5),mf())}function ot(o,a){o&1&&Rv(0,`div`,16)}function at(o,a){o&1&&(Bs(0,`div`,18),ut$3(1,6),mf())}function lt(o,a){if(o&1&&(Bs(0,`mat-hint`,22),xN(1),mf()),o&2){let n=Qx(2);Ov(`id`,n._hintLabelId),pi(),ey(n.hintLabel)}}function dt(o,a){if(o&1&&(Bs(0,`div`,19),yi$1(1,lt,2,2,`mat-hint`,22),ut$3(2,7),Rv(3,`div`,23),ut$3(4,8),mf()),o&2){let n=Qx();pi(),Di(n.hintLabel?1:-1)}}return Le$1({type:i,selectors:[[`mat-form-field`]],contentQueries:function(a,n,l){if(a&1&&(Hv(l,n._labelChild,se$2,5),Bv(l,bt$3,5)(l,ht$2,5)(l,pt$1,5)(l,ut$2,5)(l,ce$3,5)),a&2){nN();let u;eN(u=tN())&&(n._formFieldControl=u.first),eN(u=tN())&&(n._prefixChildren=u),eN(u=tN())&&(n._suffixChildren=u),eN(u=tN())&&(n._errorChildren=u),eN(u=tN())&&(n._hintChildren=u)}},viewQuery:function(a,n){if(a&1&&($v(n._iconPrefixContainerSignal,e,5)(n._textPrefixContainerSignal,t,5)(n._iconSuffixContainerSignal,r,5)(n._textSuffixContainerSignal,s,5),Vv(f,5)(e,5)(t,5)(r,5)(s,5)(Ke$1,5)(We$2,5)(Ge$1,5)),a&2){nN(4);let l;eN(l=tN())&&(n._textField=l.first),eN(l=tN())&&(n._iconPrefixContainer=l.first),eN(l=tN())&&(n._textPrefixContainer=l.first),eN(l=tN())&&(n._iconSuffixContainer=l.first),eN(l=tN())&&(n._textSuffixContainer=l.first),eN(l=tN())&&(n._floatingLabel=l.first),eN(l=tN())&&(n._notchedOutline=l.first),eN(l=tN())&&(n._lineRipple=l.first)}},hostAttrs:[1,`mat-mdc-form-field`],hostVars:38,hostBindings:function(a,n){a&2&&In$1(`mat-mdc-form-field-label-always-float`,n._shouldAlwaysFloat())(`mat-mdc-form-field-has-icon-prefix`,n._hasIconPrefix)(`mat-mdc-form-field-has-icon-suffix`,n._hasIconSuffix)(`mat-form-field-invalid`,n._unwrapMaybeSignal(n._control.errorState))(`mat-form-field-disabled`,n._unwrapMaybeSignal(n._control.disabled))(`mat-form-field-autofilled`,n._unwrapMaybeSignal(n._control.autofilled))(`mat-form-field-appearance-fill`,n.appearance==`fill`)(`mat-form-field-appearance-outline`,n.appearance==`outline`)(`mat-form-field-hide-placeholder`,n._hasFloatingLabel()&&!n._shouldLabelFloat())(`mat-primary`,n.color!==`accent`&&n.color!==`warn`)(`mat-accent`,n.color===`accent`)(`mat-warn`,n.color===`warn`)(`ng-untouched`,n._shouldForward(`untouched`))(`ng-touched`,n._shouldForward(`touched`))(`ng-pristine`,n._shouldForward(`pristine`))(`ng-dirty`,n._shouldForward(`dirty`))(`ng-valid`,n._shouldForward(`valid`))(`ng-invalid`,n._shouldForward(`invalid`))(`ng-pending`,n._shouldForward(`pending`))},inputs:{hideRequiredMarker:`hideRequiredMarker`,color:`color`,floatLabel:`floatLabel`,appearance:`appearance`,subscriptSizing:`subscriptSizing`,hintLabel:`hintLabel`},exportAs:[`matFormField`],features:[iy([{provide:xt$1,useExisting:i},{provide:Qe$1,useExisting:i}])],ngContentSelectors:R,decls:18,vars:21,consts:[[`labelTemplate`,``],[`textField`,``],[`iconPrefixContainer`,``],[`textPrefixContainer`,``],[`textSuffixContainer`,``],[`iconSuffixContainer`,``],[1,`mat-mdc-text-field-wrapper`,`mdc-text-field`,3,`click`],[1,`mat-mdc-form-field-focus-overlay`],[1,`mat-mdc-form-field-flex`],[`matFormFieldNotchedOutline`,``,3,`matFormFieldNotchedOutlineOpen`],[1,`mat-mdc-form-field-icon-prefix`],[1,`mat-mdc-form-field-text-prefix`],[1,`mat-mdc-form-field-infix`],[3,`ngTemplateOutlet`],[1,`mat-mdc-form-field-text-suffix`],[1,`mat-mdc-form-field-icon-suffix`],[`matFormFieldLineRipple`,``],[`aria-atomic`,`true`,`aria-live`,`polite`,1,`mat-mdc-form-field-subscript-wrapper`,`mat-mdc-form-field-bottom-align`],[1,`mat-mdc-form-field-error-wrapper`],[1,`mat-mdc-form-field-hint-wrapper`],[`matFormFieldFloatingLabel`,``,3,`floating`,`monitorResize`,`id`],[`aria-hidden`,`true`,1,`mat-mdc-form-field-required-marker`,`mdc-floating-label--required`],[3,`id`],[1,`mat-mdc-form-field-hint-spacer`]],template:function(a,n){if(a&1&&(gr(y),_v(0,K,1,1,`ng-template`,null,0,HN),Bs(2,`div`,6,1),Pv(`click`,function(u){return n._control.onContainerClick(u)}),yi$1(4,fe,1,0,`div`,7),Bs(5,`div`,8),yi$1(6,W,2,2,`div`,9),yi$1(7,Je,3,0,`div`,10),yi$1(8,et,3,0,`div`,11),Bs(9,`div`,12),yi$1(10,nt,1,1,null,13),ut$3(11),mf(),yi$1(12,it,3,0,`div`,14),yi$1(13,rt,3,0,`div`,15),mf(),yi$1(14,ot,1,0,`div`,16),mf(),Bs(15,`div`,17),yi$1(16,at,2,0,`div`,18)(17,dt,5,1,`div`,19),mf()),a&2){let l,u=n._unwrapMaybeSignal(n._control.disabled);pi(2),In$1(`mdc-text-field--filled`,!n._hasOutline())(`mdc-text-field--outlined`,n._hasOutline())(`mdc-text-field--no-label`,!n._hasFloatingLabel())(`mdc-text-field--disabled`,u)(`mdc-text-field--invalid`,n._unwrapMaybeSignal(n._control.errorState)),pi(2),Di(!n._hasOutline()&&!u?4:-1),pi(2),Di(n._hasOutline()?6:-1),pi(),Di(n._hasIconPrefix?7:-1),pi(),Di(n._hasTextPrefix?8:-1),pi(2),Di(!n._hasOutline()||n._forceDisplayInfixLabel()?10:-1),pi(2),Di(n._hasTextSuffix?12:-1),pi(),Di(n._hasIconSuffix?13:-1),pi(),Di(n._hasOutline()?-1:14),pi(),In$1(`mat-mdc-form-field-subscript-dynamic-size`,n.subscriptSizing===`dynamic`);let st=n._getSubscriptMessageType();pi(),Di((l=st)===`error`?16:l===`hint`?17:-1)}},dependencies:[Ke$1,We$2,LT,Ge$1,ce$3],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return i})();var Yn$1=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=Te$1({type:i});static ɵinj=_e$1({imports:[bD,Xe$2,Ac]})}return i})();var Xn$1=(()=>{class i{isErrorState(e,t){return!!(e&&e.invalid&&(e.touched||t&&t.submitted))}isSignalErrorState(e){if(!e)return!1;let t=e().invalid(),r=e().touched();return t&&r}static ɵfac=function(t){return new(t||i)};static ɵprov=B$2({token:i,factory:i.ɵfac})}return i})();var Ze$1=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(d,e,t,r,s){this._defaultMatcher=d,this._parentFormGroup=t,this._parentForm=r,this._stateChanges=s,e?or(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let d=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==d&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(d){if(this.formField&&d?.isSignalErrorState)return d.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,t=this.ngControl?this.ngControl.control:null;return d?.isErrorState(t,e)??!1}};var p=class{_multiple;_emitChanges;compareWith;_selection=/* @__PURE__ */ new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new U$1;bulk={select:e=>this._select(e),deselect:e=>this._deselect(e),setSelection:e=>this._setSelection(e)};constructor(e=!1,t,o=!0,n){this._multiple=e,this._emitChanges=o,this.compareWith=n,t&&t.length&&(e?t.forEach(c=>this._markSelected(c)):this._markSelected(t[0]),this._selectedToEmit.length=0)}select(...e){return this._select(e)}deselect(...e){return this._deselect(e)}setSelection(...e){return this._setSelection(e)}toggle(e){return this.isSelected(e)?this.deselect(e):this.select(e)}clear(e=!0){this._unmarkAll();let t=this._hasQueuedChanges();return e&&this._emitChangeEvent(),t}isSelected(e){return this._selection.has(this._getConcreteValue(e))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(e){this._multiple&&this.selected&&this._selected.sort(e)}isMultipleSelection(){return this._multiple}_select(e){this._verifyValueAssignment(e),e.forEach(o=>this._markSelected(o));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}_deselect(e){this._verifyValueAssignment(e),e.forEach(o=>this._unmarkSelected(o));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}_setSelection(e){this._verifyValueAssignment(e);let t=this.selected,o=new Set(e.map(c=>this._getConcreteValue(c)));e.forEach(c=>this._markSelected(c)),t.filter(c=>!o.has(this._getConcreteValue(c,o))).forEach(c=>this._unmarkSelected(c));let n=this._hasQueuedChanges();return this._emitChangeEvent(),n}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(e){e=this._getConcreteValue(e),this.isSelected(e)||(this._multiple||this._unmarkAll(),this.isSelected(e)||this._selection.add(e),this._emitChanges&&this._selectedToEmit.push(e))}_unmarkSelected(e){e=this._getConcreteValue(e),this.isSelected(e)&&(this._selection.delete(e),this._emitChanges&&this._deselectedToEmit.push(e))}_unmarkAll(){this.isEmpty()||this._selection.forEach(e=>this._unmarkSelected(e))}_verifyValueAssignment(e){e.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(e,t){if(this.compareWith){t=t??this._selection;for(let o of t)if(this.compareWith(e,o))return o;return e}else return e}};var y$2=class{applyChanges(e,t,o,n,c){e.forEachOperation((d,l,m)=>{let s,i;if(d.previousIndex==null){let h=o(d,l,m);s=t.createEmbeddedView(h.templateRef,h.context,h.index),i=Zi.INSERTED}else m==null?(t.remove(l),i=Zi.REMOVED):(s=t.get(l),t.move(s,m),i=Zi.MOVED);c&&c({context:s?.context,operation:i,record:d})})}detach(){}};var I$1=(()=>{class a{_animationsDisabled=Do();state=`unchecked`;disabled=!1;appearance=`full`;static ɵfac=function(o){return new(o||a)};static ɵcmp=Le$1({type:a,selectors:[[`mat-pseudo-checkbox`]],hostAttrs:[1,`mat-pseudo-checkbox`],hostVars:12,hostBindings:function(o,n){o&2&&In$1(`mat-pseudo-checkbox-indeterminate`,n.state===`indeterminate`)(`mat-pseudo-checkbox-checked`,n.state===`checked`)(`mat-pseudo-checkbox-disabled`,n.disabled)(`mat-pseudo-checkbox-minimal`,n.appearance===`minimal`)(`mat-pseudo-checkbox-full`,n.appearance===`full`)(`_mat-animation-noopable`,n._animationsDisabled)},inputs:{state:`state`,disabled:`disabled`,appearance:`appearance`},decls:0,vars:0,template:function(o,n){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return a})();var R=(()=>{class a{static ɵfac=function(o){return new(o||a)};static ɵmod=Te$1({type:a});static ɵinj=_e$1({imports:[Ac]})}return a})();var ke=(()=>{class n{_renderer;_elementRef;onChange=t=>{};onTouched=()=>{};constructor(t,r){this._renderer=t,this._elementRef=r}setProperty(t,r){this._renderer.setProperty(this._elementRef.nativeElement,t,r)}registerOnTouched(t){this.onTouched=t}registerOnChange(t){this.onChange=t}setDisabledState(t){this.setProperty(`disabled`,t)}static ɵfac=function(r){return new(r||n)(lt$1(vn$1),lt$1(pe$2))};static ɵdir=ye$1({type:n})}return n})();var st=(()=>{class n extends ke{static ɵfac=(()=>{let t;return function(i){return(t||(t=hd(n)))(i||n)}})();static ɵdir=ye$1({type:n,features:[pr]})}return n})();var Le=new D(``);var at={provide:Le,useExisting:Ua$1(()=>Be),multi:!0};function lt(){let n=Wt$3()?Wt$3().getUserAgent():``;return/android (\d+)/.test(n.toLowerCase())}var ut$1=new D(``);var Be=(()=>{class n extends ke{_compositionMode;_composing=!1;constructor(t,r,i){super(t,r),this._compositionMode=i,this._compositionMode??=!lt()}writeValue(t){let r=t??``;this.setProperty(`value`,r)}_handleInput(t){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(t)}_compositionStart(){this._composing=!0}_compositionEnd(t){this._composing=!1,this._compositionMode&&this.onChange(t)}static ɵfac=function(r){return new(r||n)(lt$1(vn$1),lt$1(pe$2),lt$1(ut$1,8))};static ɵdir=ye$1({type:n,selectors:[[`input`,`formControlName`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`formControl`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControl`,``,3,`ngNoCva`,``],[`input`,`ngModel`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`ngModel`,``,3,`ngNoCva`,``],[``,`ngDefaultControl`,``]],hostBindings:function(r,i){r&1&&Pv(`input`,function(s){return i._handleInput(s.target.value)})(`blur`,function(){return i.onTouched()})(`compositionstart`,function(){return i._compositionStart()})(`compositionend`,function(s){return i._compositionEnd(s.target.value)})},standalone:!1,features:[iy([at]),pr]})}return n})();function ue$1(n){return n==null||de$1(n)===0}function de$1(n){return n==null?null:Array.isArray(n)||typeof n==`string`?n.length:n instanceof Set?n.size:null}var Y=new D(``);var ce$2=new D(``);var dt=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;var ie=class{static min(e){return ct(e)}static max(e){return ht$1(e)}static required(e){return Ue$1(e)}static requiredTrue(e){return pt(e)}static email(e){return ft$2(e)}static minLength(e){return gt$1(e)}static maxLength(e){return mt(e)}static pattern(e){return yt$2(e)}static nullValidator(e){return L()}static compose(e){return Ye(e)}static composeAsync(e){return Xe$1(e)}};function ct(n){return e=>{if(e.value==null||n==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t<n?{min:{min:n,actual:e.value}}:null}}function ht$1(n){return e=>{if(e.value==null||n==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t>n?{max:{max:n,actual:e.value}}:null}}function Ue$1(n){return ue$1(n.value)?{required:!0}:null}function pt(n){return n.value===!0?null:{required:!0}}function ft$2(n){return ue$1(n.value)||dt.test(n.value)?null:{email:!0}}function gt$1(n){return e=>{let t=e.value?.length??de$1(e.value);return t===null||t===0?null:t<n?{minlength:{requiredLength:n,actualLength:t}}:null}}function mt(n){return e=>{let t=e.value?.length??de$1(e.value);return t!==null&&t>n?{maxlength:{requiredLength:n,actualLength:t}}:null}}function yt$2(n){if(!n)return L;let e,t;return typeof n==`string`?(t=``,n.charAt(0)!==`^`&&(t+=`^`),t+=n,n.charAt(n.length-1)!==`$`&&(t+=`$`),e=new RegExp(t)):(t=n.toString(),e=n),r=>{if(ue$1(r.value))return null;let i=r.value;return e.test(i)?null:{pattern:{requiredPattern:t,actualValue:i}}}}function L(n){return null}function He(n){return n!=null}function $e$1(n){return vi$1(n)?bt$4(n):n}function qe$1(n){let e={};return n.forEach(t=>{e=t!=null?R$1(R$1({},e),t):e}),Object.keys(e).length===0?null:e}function We$1(n,e){return e.map(t=>t(n))}function vt$1(n){return!n.validate}function ze(n){return n.map(e=>vt$1(e)?e:t=>e.validate(t))}function Ye(n){if(!n)return null;let e=n.filter(He);return e.length==0?null:function(t){return qe$1(We$1(t,e))}}function he$1(n){return n!=null?Ye(ze(n)):null}function Xe$1(n){if(!n)return null;let e=n.filter(He);return e.length==0?null:function(t){let r=We$1(t,e).map($e$1);return vI(r).pipe(ge$2(qe$1))}}function pe$1(n){return n!=null?Xe$1(ze(n)):null}function we(n,e){return n===null?[e]:Array.isArray(n)?[...n,e]:[n,e]}function Ze(n){return n._rawValidators}function Ke(n){return n._rawAsyncValidators}function oe$1(n){return n?Array.isArray(n)?n:[n]:[]}function B$1(n,e){return Array.isArray(n)?n.includes(e):n===e}function Re(n,e){let t=oe$1(e);return oe$1(n).forEach(i=>{B$1(t,i)||t.push(i)}),t}function xe(n,e){return oe$1(e).filter(t=>!B$1(n,t))}var U=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(e){this._rawValidators=e||[],this._composedValidatorFn=he$1(this._rawValidators)}_setAsyncValidators(e){this._rawAsyncValidators=e||[],this._composedAsyncValidatorFn=pe$1(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(e){this._onDestroyCallbacks.push(e)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(e=>e()),this._onDestroyCallbacks=[]}reset(e=void 0){this.control?.reset(e)}hasError(e,t){return this.control?this.control.hasError(e,t):!1}getError(e,t){return this.control?this.control.getError(e,t):null}};var m=class extends U{name;get formDirective(){return null}get path(){return null}};var I=`VALID`;var G=`INVALID`;var A$1=`PENDING`;var S=`DISABLED`;var y$1=class{};var H$1=class extends y$1{value;source;constructor(e,t){super(),this.value=e,this.source=t}};var O=class extends y$1{pristine;source;constructor(e,t){super(),this.pristine=e,this.source=t}};var w=class extends y$1{touched;source;constructor(e,t){super(),this.touched=e,this.source=t}};var b=class extends y$1{status;source;constructor(e,t){super(),this.status=e,this.source=t}};var $$1=class extends y$1{source;constructor(e){super(),this.source=e}};var v=class extends y$1{source;constructor(e){super(),this.source=e}};function fe$1(n){return(X(n)?n.validators:n)||null}function _t$2(n){return Array.isArray(n)?he$1(n):n||null}function ge$1(n,e){return(X(e)?e.asyncValidators:n)||null}function Ct(n){return Array.isArray(n)?pe$1(n):n||null}function X(n){return n!=null&&!Array.isArray(n)&&typeof n==`object`}function Qe(n,e,t){let r=n.controls;if(!(e?Object.keys(r):r).length)throw new _(1e3,``);if(!et(r,t))throw new _(1001,``)}function Je(n,e,t){n._forEachChild((r,i)=>{if(t[i]===void 0)throw new _(-1002,``)})}var Vt$2=Symbol();var M=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=Bt$2(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(e,t){this[Vt$2]=!0,this._assignValidators(e),this._assignAsyncValidators(t)}get validator(){return this._composedValidatorFn}set validator(e){this._rawValidators=this._composedValidatorFn=e,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(e){this._rawAsyncValidators=this._composedAsyncValidatorFn=e}get parent(){return this._parent}get status(){return rc(this.statusReactive)}set status(e){rc(()=>this.statusReactive.set(e))}_status=nc(()=>this.statusReactive());statusReactive=Bt$2(void 0);get valid(){return this.status===I}get invalid(){return this.status===G}get pending(){return this.status===A$1}get disabled(){return this.status===S}get enabled(){return this.status!==S}get errors(){return rc(this.errorsReactive)}set errors(e){rc(()=>this.errorsReactive.set(e))}_errors=nc(()=>this.errorsReactive());errorsReactive=Bt$2(null);get pristine(){return rc(this.pristineReactive)}set pristine(e){rc(()=>this.pristineReactive.set(e))}_pristine=nc(()=>this.pristineReactive());pristineReactive=Bt$2(!0);get dirty(){return!this.pristine}get touched(){return rc(this.touchedReactive)}set touched(e){rc(()=>this.touchedReactive.set(e))}_touched=nc(()=>this.touchedReactive());touchedReactive=Bt$2(!1);get untouched(){return!this.touched}_events=new U$1;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:`change`}setValidators(e){this._assignValidators(e)}setAsyncValidators(e){this._assignAsyncValidators(e)}addValidators(e){this.setValidators(Re(e,this._rawValidators))}addAsyncValidators(e){this.setAsyncValidators(Re(e,this._rawAsyncValidators))}removeValidators(e){this.setValidators(xe(e,this._rawValidators))}removeAsyncValidators(e){this.setAsyncValidators(xe(e,this._rawAsyncValidators))}hasValidator(e){return B$1(this._rawValidators,e)}hasAsyncValidator(e){return B$1(this._rawAsyncValidators,e)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(e={}){let t=this.touched===!1;this.touched=!0;let r=e.sourceControl??this;e.onlySelf||this._parent?.markAsTouched(se$3(R$1({},e),{sourceControl:r})),t&&e.emitEvent!==!1&&this._events.next(new w(!0,r))}markAllAsDirty(e={}){this.markAsDirty({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsDirty(e))}markAllAsTouched(e={}){this.markAsTouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsTouched(e))}markAsUntouched(e={}){let t=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let r=e.sourceControl??this;this._forEachChild(i=>{i.markAsUntouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:r})}),e.onlySelf||this._parent?._updateTouched(e,r),t&&e.emitEvent!==!1&&this._events.next(new w(!1,r))}markAsDirty(e={}){let t=this.pristine===!0;this.pristine=!1;let r=e.sourceControl??this;e.onlySelf||this._parent?.markAsDirty(se$3(R$1({},e),{sourceControl:r})),t&&e.emitEvent!==!1&&this._events.next(new O(!1,r))}markAsPristine(e={}){let t=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let r=e.sourceControl??this;this._forEachChild(i=>{i.markAsPristine({onlySelf:!0,emitEvent:e.emitEvent})}),e.onlySelf||this._parent?._updatePristine(e,r),t&&e.emitEvent!==!1&&this._events.next(new O(!0,r))}markAsPending(e={}){this.status=A$1;let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new b(this.status,t)),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.markAsPending(se$3(R$1({},e),{sourceControl:t}))}disable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=S,this.errors=null,this._forEachChild(i=>{i.disable(se$3(R$1({},e),{onlySelf:!0}))}),this._updateValue();let r=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new H$1(this.value,r)),this._events.next(new b(this.status,r)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(se$3(R$1({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(i=>i(!0))}enable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=I,this._forEachChild(r=>{r.enable(se$3(R$1({},e),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent}),this._updateAncestors(se$3(R$1({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(r=>r(!1))}_updateAncestors(e,t){e.onlySelf||(this._parent?.updateValueAndValidity(e),e.skipPristineCheck||this._parent?._updatePristine({},t),this._parent?._updateTouched({},t))}setParent(e){this._parent=e}getRawValue(){return this.value}updateValueAndValidity(e={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let r=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===I||this.status===A$1)&&this._runAsyncValidator(r,e.emitEvent)}let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new H$1(this.value,t)),this._events.next(new b(this.status,t)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.updateValueAndValidity(se$3(R$1({},e),{sourceControl:t}))}_updateTreeValidity(e={emitEvent:!0}){this._forEachChild(t=>t._updateTreeValidity(e)),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?S:I}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(e,t){if(this.asyncValidator){this.status=A$1,this._hasOwnPendingAsyncValidator={emitEvent:t!==!1,shouldHaveEmitted:e!==!1};let r=$e$1(this.asyncValidator(this));this._asyncValidationSubscription=r.subscribe(i=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(i,{emitEvent:t,shouldHaveEmitted:e})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let e=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,e}return!1}setErrors(e,t={}){this.errors=e,this._updateControlsErrors(t.emitEvent!==!1,this,t.shouldHaveEmitted)}get(e){let t=e;return t==null||(Array.isArray(t)||(t=t.split(`.`)),t.length===0)?null:t.reduce((r,i)=>r&&r._find(i),this)}getError(e,t){let r=t?this.get(t):this;return r?.errors?r.errors[e]:null}hasError(e,t){return!!this.getError(e,t)}get root(){let e=this;for(;e._parent;)e=e._parent;return e}_updateControlsErrors(e,t,r){this.status=this._calculateStatus(),e&&this.statusChanges.emit(this.status),(e||r)&&this._events.next(new b(this.status,t)),this._parent&&this._parent._updateControlsErrors(e,t,r)}_initObservables(){this.valueChanges=new Ce,this.statusChanges=new Ce}_calculateStatus(){return this._allControlsDisabled()?S:this.errors?G:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(A$1)?A$1:this._anyControlsHaveStatus(G)?G:I}_anyControlsHaveStatus(e){return this._anyControls(t=>t.status===e)}_anyControlsDirty(){return this._anyControls(e=>e.dirty)}_anyControlsTouched(){return this._anyControls(e=>e.touched)}_updatePristine(e,t){let r=!this._anyControlsDirty(),i=this.pristine!==r;this.pristine=r,e.onlySelf||this._parent?._updatePristine(e,t),i&&this._events.next(new O(this.pristine,t))}_updateTouched(e={},t){this.touched=this._anyControlsTouched(),this._events.next(new w(this.touched,t)),e.onlySelf||this._parent?._updateTouched(e,t)}_onDisabledChange=[];_registerOnCollectionChange(e){this._onCollectionChange=e}_setUpdateStrategy(e){X(e)&&e.updateOn!=null&&(this._updateOn=e.updateOn)}_parentMarkedDirty(e){return!e&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(e){return null}_assignValidators(e){this._rawValidators=Array.isArray(e)?e.slice():e,this._composedValidatorFn=_t$2(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(e){this._rawAsyncValidators=Array.isArray(e)?e.slice():e,this._composedAsyncValidatorFn=Ct(this._rawAsyncValidators)}_updateHasRequiredValidator(){rc(()=>this._hasRequired.set(this.hasValidator(ie.required)))}};function et(n,e){return Object.hasOwn(n,e)}function Dt(n){return n.tagName===`INPUT`||n.tagName===`SELECT`||n.tagName===`TEXTAREA`}function At$1(n,e,t,r){switch(t){case`name`:n.setAttribute(e,t,r);break;case`disabled`:case`readonly`:case`required`:r?n.setAttribute(e,t,``):n.removeAttribute(e,t);break;case`max`:case`min`:case`minLength`:case`maxLength`:r!==void 0?n.setAttribute(e,t,r.toString()):n.removeAttribute(e,t)}}var se$1=class{kind;context;control;message;constructor({kind:e,context:t,control:r}){this.kind=e,this.context=t,this.control=r}};var bt$2=new D(``);var me$2=new D(``,{factory:()=>ye});var ye=`always`;function Mt(n,e){return[...e.path,n]}function Et(n,e,t=ye){Z$1(n,e),e.valueAccessor.writeValue(n.value),(n.disabled||t===`always`)&&e.valueAccessor.setDisabledState?.(n.disabled),It(n,e),Ft(n,e),St(n,e),Nt(n,e)}function Te(n,e,t=!0){let r=()=>{};e?.valueAccessor?.registerOnChange(r),e?.valueAccessor?.registerOnTouched(r),W(n,e),n&&(e._invokeOnDestroyCallbacks(),n._registerOnCollectionChange(()=>{}))}function q(n,e){n.forEach(t=>{t.registerOnValidatorChange&&t.registerOnValidatorChange(e)})}function Nt(n,e){if(e.valueAccessor.setDisabledState){let t=r=>{e.valueAccessor.setDisabledState(r)};n.registerOnDisabledChange(t),e._registerOnDestroy(()=>{n._unregisterOnDisabledChange(t)})}}function Z$1(n,e){let t=Ze(n);e.validator!==null?n.setValidators(we(t,e.validator)):typeof t==`function`&&n.setValidators([t]);let r=Ke(n);e.asyncValidator!==null?n.setAsyncValidators(we(r,e.asyncValidator)):typeof r==`function`&&n.setAsyncValidators([r]);let i=()=>n.updateValueAndValidity();q(e._rawValidators,i),q(e._rawAsyncValidators,i)}function W(n,e){let t=!1;if(n!==null){if(e.validator!==null){let i=Ze(n);if(Array.isArray(i)&&i.length>0){let o=i.filter(s=>s!==e.validator);o.length!==i.length&&(t=!0,n.setValidators(o))}}if(e.asyncValidator!==null){let i=Ke(n);if(Array.isArray(i)&&i.length>0){let o=i.filter(s=>s!==e.asyncValidator);o.length!==i.length&&(t=!0,n.setAsyncValidators(o))}}}let r=()=>{};return q(e._rawValidators,r),q(e._rawAsyncValidators,r),t}function It(n,e){e.valueAccessor.registerOnChange(t=>{n._pendingValue=t,n._pendingChange=!0,n._pendingDirty=!0,n.updateOn===`change`&&tt(n,e)})}function St(n,e){e.valueAccessor.registerOnTouched(()=>{n._pendingTouched=!0,n.updateOn===`blur`&&n._pendingChange&&tt(n,e),n.updateOn!==`submit`&&n.markAsTouched()})}function tt(n,e){n._pendingDirty&&n.markAsDirty(),n.setValue(n._pendingValue,{emitModelToViewChange:!1}),e.viewToModelUpdate(n._pendingValue),n._pendingChange=!1}function Ft(n,e){let t=(r,i)=>{e.valueAccessor.writeValue(r),i&&e.viewToModelUpdate(r)};n.registerOnChange(t),e._registerOnDestroy(()=>{n._unregisterOnChange(t)})}function nt(n,e){Z$1(n,e)}function Ot(n,e){return W(n,e)}function wt$1(n,e){if(!Object.hasOwn(n,`model`))return!1;let t=n.model;return t.isFirstChange()?!0:!Object.is(e,t.currentValue)}function Rt(n){return Object.getPrototypeOf(n.constructor)===st}function rt$1(n,e){n._syncPendingControls(),e.forEach(t=>{let r=t.control;r.updateOn===`submit`&&r._pendingChange&&(t.viewToModelUpdate(r._pendingValue),r._pendingChange=!1)})}function xt(n,e){if(!e)return null;let t,r,i;return e.forEach(o=>{o.constructor===Be?t=o:Rt(o)?r=o:i=o}),i||r||t||null}function Tt(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var Pt=(()=>{class n{_validator=L;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=Bt$2(void 0);ngOnChanges(t){if(this.inputName in t){let r=this.normalizeInput(t[this.inputName].currentValue),i=this.enabled(r);this.enabledReactive.set(i),this._validator=i?this.createValidator(r):L,this._onChange?.()}}validate(t){return this._validator(t)}registerOnValidatorChange(t){this._onChange=t}enabled(t){return t!=null}static ɵfac=function(r){return new(r||n)};static ɵdir=ye$1({type:n,features:[ao]})}return n})();var jt$1={provide:Y,useExisting:Ua$1(()=>it),multi:!0};var it=(()=>{class n extends Pt{required;inputName=`required`;normalizeInput=Pe$1;createValidator=t=>Ue$1;enabled(t){return t}static ɵfac=(()=>{let t;return function(i){return(t||(t=hd(n)))(i||n)}})();static ɵdir=ye$1({type:n,selectors:[[``,`required`,``,`formControlName`,``,3,`type`,`checkbox`],[``,`required`,``,`formControl`,``,3,`type`,`checkbox`],[``,`required`,``,`ngModel`,``,3,`type`,`checkbox`]],hostVars:1,hostBindings:function(r,i){r&2&&hr(`required`,i._enabled?``:null)},inputs:{required:`required`},standalone:!1,features:[iy([jt$1]),pr]})}return n})();var Gt$1={provide:bt$2,useFactory:()=>{let n=p$1(E,{self:!0});return{setParseErrors:e=>{n.setParseErrorSource(e)},set onReset(e){n.onReset=e}}}};var E=class extends U{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(e){this.userOnReset=e,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(t=>{t instanceof v&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=xt(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(e,t,r){super(),this.injector=e,this.renderer=t,this.rawValueAccessors=r,this.injector?.get(Ve)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let e=this.control,t=this.injector?.get(ac);if(!e||!t)return;Z$1(e,this);let r=t.markForCheck.bind(t);if(this.subscription=new te,this.subscription.add(()=>this.discardPendingCustomValue(e)),typeof e.registerOnChange==`function`){let i=(o,s)=>{this.discardPendingCustomValue(e),s&&this.viewToModelUpdate(o),r()};e.registerOnChange(i),this.subscription.add(()=>e._unregisterOnChange(i))}this.subscription.add(e.valueChanges.subscribe(r)),this.subscription.add(e.statusChanges.subscribe(r)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=e.events.subscribe(i=>{i instanceof v&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&e.addValidators(this.parseErrorsValidator)}ngControlCreate(e){!e.nativeElement.hasAttribute?.(`ngNoCva`)&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!e.customControl||(this.isCustomControlBased=!0,e.listenToCustomControlModel(i=>{let o=this.control;o&&(o._pendingValue=i,o._pendingChange=!0,o._pendingDirty=!0,this.pendingCustomValue=i,this.hasPendingCustomValue=!0,o.updateOn===`change`&&this.updateControlFromCustom(o))}),e.listenToCustomControlOutput(`touch`,()=>{let i=this.control;i&&(i._pendingTouched=!0,i.updateOn===`blur`&&i._pendingChange&&this.updateControlFromCustom(i),i.updateOn!==`submit`&&i.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=Dt(e.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(i=>i instanceof it))}updateControlFromCustom(e){let t=e._pendingValue;e._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=t),e._pendingDirty&&e.markAsDirty(),e.setValue(t,{emitModelToViewChange:!1}),this.viewToModelUpdate(e.value)}discardPendingCustomValue(e){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),e._pendingValue=e.value,e._pendingChange=!1,e._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(e){if(!this.isCustomControlBased)return;let t=this.control,r=this.customControlBindings;if(!t||!r)return;this.hasPendingCustomValue&&!t._pendingChange&&(r.value=this.pendingCustomValue,this.clearPendingCustomValue()),t._status(),t._errors(),Object.is(r.value,t.value)||(this.discardPendingCustomValue(t),r.value=t.value,e.setCustomControlModelInput(t.value)),this.bindControlProperty(e,r,`touched`,t.touched),this.bindControlProperty(e,r,`dirty`,t.dirty),this.bindControlProperty(e,r,`valid`,t.valid),this.bindControlProperty(e,r,`invalid`,t.invalid),this.bindControlProperty(e,r,`pending`,t.pending),this.bindControlProperty(e,r,`disabled`,t.disabled);let i=this.requiredValidatorViaDi;if(i){let s=this.isRequired;e.setInputOnDirectives(`required`,s,(K,Q)=>Q!==i&&K!==s)}else this.bindControlProperty(e,r,`required`,this.isRequired);let o=t.errors;if(r.errors!==o){r.errors=o;let s=this._convertErrors(o);e.setInputOnDirectives(`errors`,s)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(e,t,r,i){if(t[r]===i)return;t[r]=i;let o=e.setInputOnDirectives(r,i);this.isNativeFormElement&&!o&&(r===`disabled`||r===`required`)&&this.renderer&&At$1(this.renderer,e.nativeElement,r,i)}_convertErrors(e){if(e===null)return[];let t=this.control;return Object.entries(e).map(([r,i])=>new se$1({context:i,kind:r,control:t}))}setParseErrorSource(e){if(e===void 0)return;let t=null,r=nc(()=>{let i=e();return i.length===0?null:i.reduce((o,s)=>(o[s.kind]=s,o),{})});this.parseErrorsValidator=()=>(t=rc(r),t),Yr(()=>{let i=r();i!==t&&(t=i,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(ac)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(e){this.parseErrorsValidator&&(e?.removeValidators(this.parseErrorsValidator),e?.updateValueAndValidity({emitEvent:!1}))}};var z=class{_cd;constructor(e){this._cd=e}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var mn=(()=>{class n extends z{constructor(t){super(t)}static ɵfac=function(r){return new(r||n)(lt$1(E,2))};static ɵdir=ye$1({type:n,selectors:[[``,`formControlName`,``],[``,`ngModel`,``],[``,`formControl`,``]],hostVars:14,hostBindings:function(r,i){r&2&&In$1(`ng-untouched`,i.isUntouched)(`ng-touched`,i.isTouched)(`ng-pristine`,i.isPristine)(`ng-dirty`,i.isDirty)(`ng-valid`,i.isValid)(`ng-invalid`,i.isInvalid)(`ng-pending`,i.isPending)},standalone:!1,features:[pr]})}return n})();var yn=(()=>{class n extends z{constructor(t){super(t)}static ɵfac=function(r){return new(r||n)(lt$1(m,10))};static ɵdir=ye$1({type:n,selectors:[[``,`formGroupName`,``],[``,`formArrayName`,``],[``,`ngModelGroup`,``],[``,`formGroup`,``],[``,`formArray`,``],[`form`,3,`ngNoForm`,``],[``,`ngForm`,``]],hostVars:16,hostBindings:function(r,i){r&2&&In$1(`ng-untouched`,i.isUntouched)(`ng-touched`,i.isTouched)(`ng-pristine`,i.isPristine)(`ng-dirty`,i.isDirty)(`ng-valid`,i.isValid)(`ng-invalid`,i.isInvalid)(`ng-pending`,i.isPending)(`ng-submitted`,i.isSubmitted)},standalone:!1,features:[pr]})}return n})();var N=class extends M{constructor(e,t,r){super(fe$1(t),ge$1(r,t)),this.controls=e,this._initObservables(),this._setUpdateStrategy(t),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(e,t){return this._find(e)||(this.controls[e]=t,t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange),t)}addControl(e,t,r={}){this.registerControl(e,t),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}removeControl(e,t={}){let r=this._find(e);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[e],this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}setControl(e,t,r={}){let i=this._find(e);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[e],t&&this.registerControl(e,t),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}contains(e){return this._find(e)?.enabled===!0}setValue(e,t={}){rc(()=>{Je(this,!0,e),Object.keys(e).forEach(r=>{Qe(this,!0,r),this.controls[r].setValue(e[r],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t)})}patchValue(e,t={}){e!=null&&(Object.keys(e).forEach(r=>{let i=this._find(r);i&&i.patchValue(e[r],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t))}reset(e={},t={}){this._forEachChild((r,i)=>{r.reset(e?e[i]:null,se$3(R$1({},t),{onlySelf:!0}))}),this._updatePristine(t,this),this._updateTouched(t,this),this.updateValueAndValidity(t),t?.emitEvent!==!1&&this._events.next(new v(this))}getRawValue(){return this._reduceChildren({},(e,t,r)=>(e[r]=t.getRawValue(),e))}_syncPendingControls(){let e=this._reduceChildren(!1,(t,r)=>r._syncPendingControls()?!0:t);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){Object.keys(this.controls).forEach(t=>{let r=this.controls[t];r&&e(r,t)})}_setUpControls(){this._forEachChild(e=>{e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(e){for(let[t,r]of Object.entries(this.controls))if(this.contains(t)&&e(r))return!0;return!1}_reduceValue(){return this._reduceChildren({},(t,r,i)=>((r.enabled||this.disabled)&&(t[i]=r.value),t))}_reduceChildren(e,t){let r=e;return this._forEachChild((i,o)=>{r=t(r,i,o)}),r}_allControlsDisabled(){for(let e of Object.keys(this.controls))if(this.controls[e].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(e){return et(this.controls,e)?this.controls[e]:null}};var ae=class extends N{};var kt={provide:m,useExisting:Ua$1(()=>Lt$1)};var F=Promise.resolve();var Lt$1=(()=>{class n extends m{callSetDisabledState;get submitted(){return rc(this.submittedReactive)}_submitted=nc(()=>this.submittedReactive());submittedReactive=Bt$2(!1);_directives=/* @__PURE__ */ new Set;form;ngSubmit=new Ce;options;constructor(t,r,i){super(),this.callSetDisabledState=i,this.form=new N({},he$1(t),pe$1(r))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(t){F.then(()=>{t.control=this._findContainer(t.path).registerControl(t.name,t.control),t._setupWithForm(this.callSetDisabledState),t.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(t)})}getControl(t){return this.form.get(t.path)}removeControl(t){F.then(()=>{this._findContainer(t.path)?.removeControl(t.name),this._directives.delete(t)})}addFormGroup(t){F.then(()=>{let r=this._findContainer(t.path),i=new N({});nt(i,t),r.registerControl(t.name,i),i.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(t){F.then(()=>{this._findContainer(t.path)?.removeControl?.(t.name)})}getFormGroup(t){return this.form.get(t.path)}updateModel(t,r){F.then(()=>{this.form.get(t.path).setValue(r)})}setValue(t){this.control.setValue(t)}onSubmit(t){return this.submittedReactive.set(!0),rt$1(this.form,this._directives),this.ngSubmit.emit(t),this.form._events.next(new $$1(this.control)),t?.target?.method===`dialog`}onReset(){this.resetForm()}resetForm(t=void 0){this.form.reset(t),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(t){return t.pop(),t.length?this.form.get(t):this.form}static ɵfac=function(r){return new(r||n)(lt$1(Y,10),lt$1(ce$2,10),lt$1(me$2,8))};static ɵdir=ye$1({type:n,selectors:[[`form`,3,`ngNoForm`,``,3,`formGroup`,``,3,`formArray`,``],[`ng-form`],[``,`ngForm`,``]],hostBindings:function(r,i){r&1&&Pv(`submit`,function(s){return i.onSubmit(s)})(`reset`,function(){return i.onReset()})},inputs:{options:[0,`ngFormOptions`,`options`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[iy([kt]),pr]})}return n})();function Pe(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function je(n){return typeof n==`object`&&n!==null&&Object.keys(n).length===2&&`value`in n&&`disabled`in n}var k$1=class extends M{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(e=null,t,r){super(fe$1(t),ge$1(r,t)),this._applyFormState(e),this._setUpdateStrategy(t),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),X(t)&&(t.nonNullable||t.initialValueIsDefault)&&(je(e)?this.defaultValue=e.value:this.defaultValue=e)}setValue(e,t={}){rc(()=>{this.value=this._pendingValue=e,this._onChange.length&&t.emitModelToViewChange!==!1&&this._onChange.forEach(r=>r(this.value,t.emitViewToModelChange!==!1)),this.updateValueAndValidity(t)})}patchValue(e,t={}){this.setValue(e,t)}reset(e=this.defaultValue,t={}){this._applyFormState(e),this.markAsPristine(t),this.markAsUntouched(t),this.setValue(this.value,t),t.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,t?.emitEvent!==!1&&this._events.next(new v(this))}_updateValue(){}_anyControls(e){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(e){this._onChange.push(e)}_unregisterOnChange(e){Pe(this._onChange,e)}registerOnDisabledChange(e){this._onDisabledChange.push(e)}_unregisterOnDisabledChange(e){Pe(this._onDisabledChange,e)}_forEachChild(e){}_syncPendingControls(){return this.updateOn===`submit`&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(e){je(e)?(this.value=this._pendingValue=e.value,e.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=e}};var Bt$1=n=>n instanceof k$1;var Ut$1=(()=>{class n extends m{callSetDisabledState;get submitted(){return rc(this._submittedReactive)}set submitted(t){this._submittedReactive.set(t)}_submitted=nc(()=>this._submittedReactive());_submittedReactive=Bt$2(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(t,r,i){super(),this.callSetDisabledState=i,this._setValidators(t),this._setAsyncValidators(r)}ngOnChanges(t){this.onChanges(t)}ngOnDestroy(){this.onDestroy()}onChanges(t){if(!this.form)throw new _(1052,!1);Object.hasOwn(t,`form`)&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(W(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(t){let r=this.form.get(t.path);if(!r)throw new _(-1055,!1);return t._setupWithForm(r,this.callSetDisabledState),r.updateValueAndValidity({emitEvent:!1}),this.directives.push(t),r}getControl(t){return this.form.get(t.path)}removeControl(t){Te(t.control||null,t,!1),Tt(this.directives,t)}addFormGroup(t){this._setUpFormContainer(t)}removeFormGroup(t){this._cleanUpFormContainer(t)}getFormGroup(t){return this.form.get(t.path)}getFormArray(t){return this.form.get(t.path)}addFormArray(t){this._setUpFormContainer(t)}removeFormArray(t){this._cleanUpFormContainer(t)}updateModel(t,r){this.form.get(t.path).setValue(r)}onReset(){this.resetForm()}resetForm(t=void 0,r={}){this.form.reset(t,r),this._submittedReactive.set(!1)}onSubmit(t){return this.submitted=!0,rt$1(this.form,this.directives),this.ngSubmit.emit(t),this.form._events.next(new $$1(this.control)),t?.target?.method===`dialog`}_updateDomValue(){this.directives.forEach(t=>{let r=t.control,i=this.form.get(t.path);r!==i&&(Te(r||null,t),Bt$1(i)&&t._setupWithForm(i,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(t){let r=this.form.get(t.path);nt(r,t),r.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(t){let r=this.form?.get(t.path);r&&Ot(r,t)&&r.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Z$1(this.form,this),this._oldForm&&W(this._oldForm,this)}static ɵfac=function(r){return new(r||n)(lt$1(Y,10),lt$1(ce$2,10),lt$1(me$2,8))};static ɵdir=ye$1({type:n,features:[pr,ao]})}return n})();var Ht$1={provide:m,useExisting:Ua$1(()=>$t$1)};var $t$1=(()=>{class n extends Ut$1{form=null;ngSubmit=new Ce;get control(){return this.form}static ɵfac=(()=>{let t;return function(i){return(t||(t=hd(n)))(i||n)}})();static ɵdir=ye$1({type:n,selectors:[[``,`formGroup`,``]],hostBindings:function(r,i){r&1&&Pv(`submit`,function(s){return i.onSubmit(s)})(`reset`,function(){return i.onReset()})},inputs:{form:[0,`formGroup`,`form`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[iy([Ht$1]),pr]})}return n})();var _n$1=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵdir=ye$1({type:n,selectors:[[`form`,3,`ngNoForm`,``,3,`ngNativeValidate`,``]],hostAttrs:[`novalidate`,``],standalone:!1})}return n})();var le$1=class extends M{constructor(e,t,r){super(fe$1(t),ge$1(r,t)),this.controls=e,this._initObservables(),this._setUpdateStrategy(t),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;at(e){return this.controls[this._adjustIndex(e)]}push(e,t={}){Array.isArray(e)?e.forEach(r=>{this.controls.push(r),this._registerControl(r)}):(this.controls.push(e),this._registerControl(e)),this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}insert(e,t,r={}){this.controls.splice(e,0,t),this._registerControl(t),this.updateValueAndValidity({emitEvent:r.emitEvent})}removeAt(e,t={}){let r=this._adjustIndex(e);r<0&&(r=0),this.controls[r]&&this.controls[r]._registerOnCollectionChange(()=>{}),this.controls.splice(r,1),this.updateValueAndValidity({emitEvent:t.emitEvent})}setControl(e,t,r={}){let i=this._adjustIndex(e);i<0&&(i=0),this.controls[i]&&this.controls[i]._registerOnCollectionChange(()=>{}),this.controls.splice(i,1),t&&(this.controls.splice(i,0,t),this._registerControl(t)),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}get length(){return this.controls.length}setValue(e,t={}){rc(()=>{Je(this,!1,e),e.forEach((r,i)=>{Qe(this,!1,i),this.at(i).setValue(r,{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t)})}patchValue(e,t={}){e!=null&&(e.forEach((r,i)=>{this.at(i)&&this.at(i).patchValue(r,{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t))}reset(e=[],t={}){this._forEachChild((r,i)=>{r.reset(e[i],se$3(R$1({},t),{onlySelf:!0}))}),this._updatePristine(t,this),this._updateTouched(t,this),this.updateValueAndValidity(t),t?.emitEvent!==!1&&this._events.next(new v(this))}getRawValue(){return this.controls.map(e=>e.getRawValue())}clear(e={}){this.controls.length<1||(this._forEachChild(t=>t._registerOnCollectionChange(()=>{})),this.controls.splice(0),this.updateValueAndValidity({emitEvent:e.emitEvent}))}_adjustIndex(e){return e<0?e+this.length:e}_syncPendingControls(){let e=this.controls.reduce((t,r)=>r._syncPendingControls()?!0:t,!1);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){this.controls.forEach((t,r)=>{e(t,r)})}_updateValue(){this.value=this.controls.filter(e=>e.enabled||this.disabled).map(e=>e.value)}_anyControls(e){return this.controls.some(t=>t.enabled&&e(t))}_setUpControls(){this._forEachChild(e=>this._registerControl(e))}_allControlsDisabled(){for(let e of this.controls)if(e.enabled)return!1;return this.controls.length>0||this.disabled}_registerControl(e){e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)}_find(e){return this.at(e)??null}};var ot$1=new D(``);var qt$1={provide:E,useExisting:Ua$1(()=>Wt$2)};var Wt$2=(()=>{class n extends E{_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(t){}model;update=new Ce;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(t,r,i,o,s,K,Q){super(Q,K,o),this._ngModelWarningConfig=s,this._parent=t,this._setValidators(r),this._setAsyncValidators(i)}_setupWithForm(t,r){this.control=t,this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Et(t,this,r))}ngOnChanges(t){this._added||this._setUpControl(),wt$1(t,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(t){this.viewModel=t,this.update.emit(t)}get path(){return Mt(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}ɵngControlCreate(t){super.ngControlCreate(t)}ɵngControlUpdate(t){if(this.isCustomControlBased){if(!this.control){let r=this.formDirective?.getControl(this);if(!r)return;this.control=r}super.ngControlUpdate(t)}}static ɵfac=function(r){return new(r||n)(lt$1(m,13),lt$1(Y,10),lt$1(ce$2,10),lt$1(Le,10),lt$1(ot$1,8),lt$1(vn$1,8),lt$1(Z$2,8))};static ɵdir=ye$1({type:n,selectors:[[``,`formControlName`,``]],inputs:{name:[0,`formControlName`,`name`],isDisabled:[0,`disabled`,`isDisabled`],model:[0,`ngModel`,`model`]},outputs:{update:`ngModelChange`},standalone:!1,features:[iy([qt$1,Gt$1]),pr,ao,KC(null)]})}return n})();var zt$1=(()=>{class n{static ɵfac=function(r){return new(r||n)};static ɵmod=Te$1({type:n});static ɵinj=_e$1({})}return n})();function Ge(n){return!!n&&(n.asyncValidators!==void 0||n.validators!==void 0||n.updateOn!==void 0)}var Cn=(()=>{class n{useNonNullable=!1;get nonNullable(){let t=new n;return t.useNonNullable=!0,t}group(t,r=null){let i=this._reduceControls(t),o={};return Ge(r)?o=r:r!==null&&(o.validators=r.validator,o.asyncValidators=r.asyncValidator),new N(i,o)}record(t,r=null){return new ae(this._reduceControls(t),r)}control(t,r,i){let o={};return this.useNonNullable?(Ge(r)?o=r:(o.validators=r,o.asyncValidators=i),new k$1(t,se$3(R$1({},o),{nonNullable:!0}))):new k$1(t,r,i)}array(t,r,i){return new le$1(t.map(s=>this._createControl(s)),r,i)}_reduceControls(t){let r={};return Object.keys(t).forEach(i=>{r[i]=this._createControl(t[i])}),r}_createControl(t){if(t instanceof k$1)return t;if(t instanceof M)return t;if(Array.isArray(t)){let r=t[0],i=t.length>1?t[1]:null,o=t.length>2?t[2]:null;return this.control(r,i,o)}else return this.control(t)}static ɵfac=function(r){return new(r||n)};static ɵprov=B$2({token:n,factory:n.ɵfac})}return n})();var Vn=(()=>{class n{static withConfig(t){return{ngModule:n,providers:[{provide:ot$1,useValue:t.warnOnNgModelWithFormControl??`always`},{provide:me$2,useValue:t.callSetDisabledState??ye}]}}static ɵfac=function(r){return new(r||n)};static ɵmod=Te$1({type:n});static ɵinj=_e$1({imports:[zt$1]})}return n})();function H(i){i||(i=p$1(Ve));let a=new k$2(c=>{if(i.destroyed){c.next();return}return i.onDestroy(c.next.bind(c))});return c=>c.pipe(ko(a))}function f4(i,a){let c={};for(let e of Object.keys(i))e!==a&&(c[e]=i[e]);return c}var V4=class{state=Bt$2({});hasAny=nc(()=>Object.keys(this.state()).length>0);isLoading(i){return this.state()[i]!==void 0}get(i){return this.state()[i]}set(i,a){this.state.update(c=>se$3(R$1({},c),{[i]:a}))}clear(i){this.state.update(a=>f4(a,i))}clearIfOwner(i,a){this.state.update(c=>c[i]===a?f4(c,i):c)}};var p4=class{};var U4=class G2{handle(c){return c.key}static ɵfac=function(e){return new(e||G2)};static ɵprov=L$1({token:G2,factory:G2.ɵfac})};var b1=class{};var W4=class d2 extends b1{compile(c,e){return c}compileTranslations(c,e){return c}static ɵfac=(()=>{let c;return function(l){return(c||(c=hd(d2)))(l||d2)}})();static ɵprov=L$1({token:d2,factory:d2.ɵfac})};var w1=class{};var q4=class h2 extends w1{getTranslation(c){return nl({})}static ɵfac=(()=>{let c;return function(l){return(c||(c=hd(h2)))(l||h2)}})();static ɵprov=L$1({token:h2,factory:h2.ɵfac})};function j2(i,a){if(i===a)return!0;if(i===null||a===null)return!1;if(i!==i&&a!==a)return!0;if(i instanceof Date||a instanceof Date)return i instanceof Date&&a instanceof Date&&j2(i.getTime(),a.getTime());let c=typeof i,e=typeof a,l;if(c==e&&c==`object`)if(Array.isArray(i)){if(!Array.isArray(a))return!1;if((l=i.length)==a.length){for(let s=0;s<l;s++)if(!j2(i[s],a[s]))return!1;return!0}}else{if(Array.isArray(a))return!1;if(A(i)&&A(a)){let s=Object.create(null);for(let t in i){if(!j2(i[t],a[t]))return!1;s[t]=!0}for(let t in a)if(!(t in s)&&typeof a[t]<`u`)return!1;return!0}}return!1}function k(i){return typeof i<`u`&&i!==null}function x1(i){return i!==void 0}function A(i){return M2(i)&&!Z(i)&&i!==null}function M2(i){return typeof i==`object`&&i!==null}function Z(i){return Array.isArray(i)}function Y2(i){return typeof i==`string`}function G4(i){return typeof i==`function`}function K2(i){if(Z(i))return i.map(a=>K2(a));if(A(i)){let a={};return Object.keys(i).forEach(c=>{a[c]=K2(i[c])}),a}else return i}function _1(i,a){if(!M2(i))return K2(a);let c=K2(i);return M2(c)&&M2(a)&&Object.keys(a).forEach(e=>{A(a[e])?e in i?c[e]=_1(i[e],a[e]):Object.assign(c,{[e]:a[e]}):Object.assign(c,{[e]:a[e]})}),c}function d4(i,a){let c=i,e=a,l=a.split(`.`);a=``;do{a+=l.shift();let s=!l.length;if(k(i)){if(A(i)&&x1(i[a])&&(A(i[a])||Z(i[a])||s)){i=i[a],a=``;continue}if(Z(i)){if(a===`length`&&s){i=i.length,a=``;continue}if(/^\d+$/.test(a)){let t=parseInt(a,10);if(x1(i[t])&&(A(i[t])||Z(i[t])||s)){i=i[t],a=``;continue}}}}if(s){i=void 0;continue}a+=`.`}while(l.length);return typeof i>`u`&&A(c)&&x1(c[e])?c[e]:i}function j4(i,a,c){return _1(i,X4(a,c))}function X4(i,a){return i.split(`.`).reduceRight((c,e)=>({[e]:c}),a)}var N1=class{};var Y4=class z2 extends N1{templateMatcher=/{{\s?([^{}\s]*)\s?}}/g;interpolate(c,e,l){if(Y2(c))return this.interpolateString(c,e,l);if(G4(c))return this.interpolateFunction(c,e,l)}interpolateFunction(c,e,l){return c(e,l)}interpolateString(c,e,l){return e?c.replace(this.templateMatcher,(s,t)=>{let r=this.getInterpolationReplacement(e,t,l);return r!==void 0?r:s}):c}getInterpolationReplacement(c,e,l){return this.formatValue(d4(c,e),l)}formatValue(c,e){if(Y2(c))return c;if(typeof c==`number`||typeof c==`boolean`)return c.toString();if(c===null)return`null`;if(Z(c))return c.join(`, `);if(M2(c))return typeof c.toString==`function`&&c.toString!==Object.prototype.toString?c.toString():JSON.stringify(c)}static ɵfac=(()=>{let c;return function(l){return(c||(c=hd(z2)))(l||z2)}})();static ɵprov=L$1({token:z2,factory:z2.ɵfac})};var h4=class X2{_translations=Bt$2({});translations=this._translations.asReadonly();_languages=Bt$2([]);languages=this._languages.asReadonly();_lastTranslationChange=Bt$2(null);lastTranslationChange=this._lastTranslationChange.asReadonly();_translationChange$=new U$1;translationChange$=this._translationChange$.asObservable();constructor(){p$1(Ve).onDestroy(()=>{this._translationChange$.complete()})}getTranslations(c){return this.translations()[c]}setTranslations(c,e,l){rc(()=>{this._translations.update(t=>se$3(R$1({},t),{[c]:l&&this.hasTranslationFor(c)?_1(t[c],e):e})),this.addLanguages([c]);let s={lang:c,translations:this.getTranslations(c)};this._lastTranslationChange.set(s),this._translationChange$.next(s)})}getLanguages(){return this.languages()}addLanguages(c){this._languages.update(e=>Array.from(/* @__PURE__ */ new Set([...e,...c])))}removeLanguages(c){this._languages.update(e=>e.filter(l=>!c.includes(l)))}hasTranslationFor(c){return typeof this.translations()[c]<`u`}deleteTranslations(c){rc(()=>{if(!this.hasTranslationFor(c))return;this._translations.update(l=>{let r=l,{[c]:s}=r;return V_(r,[ZO(c)])});let e={lang:c,translations:{}};this._lastTranslationChange.set(e),this._translationChange$.next(e)})}getTranslationValue(c,e){return d4(this.getTranslations(c),e)}static ɵfac=function(e){return new(e||X2)};static ɵprov=L$1({token:X2,factory:X2.ɵfac})};var z4=new D(`TRANSLATE_CONFIG`);var W2=i=>sI(i)?i:nl(i);var K4=100;var $4=2**31-1;var y1=class ${loadingTranslations=new V4;loadCancellation=/* @__PURE__ */ new Map;languageRequestSequence=0;lastFallbackRequest=0;languageRequestIds=/* @__PURE__ */ new WeakMap;deletedLanguageRequests=/* @__PURE__ */ new Map;lastUseLanguage=null;retry;currentLoader=p$1(w1);compiler=p$1(b1);parser=p$1(N1);missingTranslationHandler=p$1(p4);store=p$1(h4);destroyRef=p$1(Ve);parent;get isRoot(){return this.parent===null}_onLangChange=new U$1;_onFallbackLangChange=new U$1;_currentLang=Bt$2(null);_fallbackLang=Bt$2(null);_additionalFallbackLangs=Bt$2([]);_fallbackLangs=nc(()=>{let c=this._fallbackLang();return c===null?[]:[c,...this._additionalFallbackLangs()]});_onTranslationRefresh=null;_isLoading=nc(()=>this.loadingTranslations.hasAny()||(this.parent?.isLoading()??!1));getRoot(){let c=this;for(;c.parent;)c=c.parent;return c}getParent(){return this.parent}getActiveRequestedLang(){return this.getRoot().lastUseLanguage}hasTranslationInChain(c){for(let e=this;e;e=e.parent)if(e.store.hasTranslationFor(c))return!0;return!1}chainTranslationChange$(){let c=[];for(let e=this;e;e=e.parent)c.push(e.store.translationChange$);return c.length===1?c[0]:yI(...c)}get onTranslationChange(){return this.store.translationChange$}get onLangChange(){return this.isRoot?this._onLangChange.asObservable():this.parent?this.parent.onLangChange:xo}get onFallbackLangChange(){return this.isRoot?this._onFallbackLangChange.asObservable():this.parent?this.parent.onFallbackLangChange:xo}get onTranslationRefresh(){if(!this._onTranslationRefresh){let c=yI(this.onTranslationChange.pipe(Ln$1(e=>e.lang===this.getCurrentLang()||this.getFallbackLangs().includes(e.lang))),this.onLangChange,this.onFallbackLangChange).pipe(ge$2(()=>{}));this.isRoot?this._onTranslationRefresh=c:this._onTranslationRefresh=this.parent?yI(c,this.parent.onTranslationRefresh):c}return this._onTranslationRefresh}constructor(){let c=R$1({isRoot:!0,fallbackLang:null},p$1(z4,{optional:!0}));if(this.parent=c.isRoot?null:p$1($,{optional:!0,skipSelf:!0}),typeof c.retry==`object`){let{count:l,delay:s,shouldRetry:t}=c.retry;this.retry={count:l,delay:typeof s==`function`?s.bind(c.retry):s,shouldRetry:t?.bind(c.retry)}}else this.retry=Math.max(0,c.retry??0);let e=p$1(Ve);if(this.isRoot)c.langs?.length&&this.addLangs(c.langs),c.lang&&this.use(c.lang),c.fallbackLangs!==void 0?this.setFallbackLangs(c.fallbackLangs):c.fallbackLang&&this.setFallbackLang(c.fallbackLang);else{let l=this.getCurrentLang();l&&this.loadOrExtendLanguage(l)?.pipe(H(e)).subscribe({error:s=>{console.warn(`@ngx-translate/core: child failed to load "${l}". Cause:`,s)}});for(let s of this.getFallbackLangs())s&&s!==l&&this.loadOrExtendLanguage(s)?.pipe(H(e)).subscribe({error:t=>{console.warn(`@ngx-translate/core: child failed to load "${s}". Cause:`,t)}})}this.onLangChange.pipe(H(e)).subscribe(l=>{!this.isRoot&&this.shouldLoadLanguage(l)&&this.loadOrExtendLanguage(l.lang)?.pipe(H(e)).subscribe({error:s=>{console.warn(`@ngx-translate/core: child failed to load "${l.lang}". Cause:`,s)}})}),this.onFallbackLangChange.pipe(H(e)).subscribe(l=>{if(!this.isRoot)for(let s of l.langs??[l.lang])this.shouldLoadLanguage(l,s)&&this.loadOrExtendLanguage(s)?.pipe(H(e)).subscribe({error:t=>{console.warn(`@ngx-translate/core: child failed to load "${s}". Cause:`,t)}})}),e.onDestroy(()=>{this._onLangChange.complete(),this._onFallbackLangChange.complete()})}shouldLoadLanguage(c,e=c.lang){let l=this.deletedLanguageRequests.get(e),s=this.getRoot().languageRequestIds.get(c);return l===void 0||s===void 0||s>l}setFallbackLang(c){return this.isRoot?this.setFallbackLangs([c]).pipe(ge$2(e=>e[0])):this.parent.setFallbackLang(c)}setFallbackLangs(c){return this.isRoot?rc(()=>{let e=[...new Set(c)],l=++this.languageRequestSequence;this.lastFallbackRequest=l,this._fallbackLang()===null&&this.setFallbackLanguageState(e);let s=e.length?vI(e.map(t=>(this.loadOrExtendLanguage(t)??nl(this.store.getTranslations(t))).pipe(Nr(1)))):nl([]);return s.pipe(H(this.destroyRef)).subscribe({next:t=>{if(this.lastFallbackRequest!==l||e.some(o=>(this.deletedLanguageRequests.get(o)??-1)>=l))return;this.setFallbackLanguageState(e);let r=R$1({lang:e[0]??``,translations:t[0]??{}},e.length!==1&&{langs:this.getFallbackLangs()});this.languageRequestIds.set(r,l),this._onFallbackLangChange.next(r)},error:t=>{console.warn(`@ngx-translate/core: failed to load fallback "${e.join(`, `)}". Cause:`,t)}}),s}):this.parent.setFallbackLangs(c)}setFallbackLanguageState(c){this._additionalFallbackLangs.set(c.slice(1)),this._fallbackLang.set(c[0]??null)}get isLoading(){return this._isLoading}use(c){return this.isRoot?rc(()=>{let e=++this.languageRequestSequence,l=this._currentLang(),s=this.lastUseLanguage;this.lastUseLanguage=c,this._currentLang()||this._currentLang.set(c);let t=this.loadOrExtendLanguage(c);return sI(t)?(t.pipe(Nr(1)).subscribe({next:()=>{this.changeLang(c,e)},error:r=>{this.lastUseLanguage===c&&(typeof this.retry==`number`||!this.store.hasTranslationFor(c))&&(this._currentLang.set(l),this.lastUseLanguage=s),console.warn(`@ngx-translate/core: failed to load "${c}". currentLang was NOT changed; remains "${l??`null`}". Cause:`,r)}}),t):(this.changeLang(c,e),nl(this.store.getTranslations(c)))}):this.parent.use(c)}loadOrExtendLanguage(c){return this.store.hasTranslationFor(c)?nl(this.store.getTranslations(c)):this.loadAndCompileTranslations(c)}getTranslations(c){return this.store.getTranslations(c)}changeLang(c,e){if(c!==this.lastUseLanguage)return;this._currentLang.set(c);let l={lang:c,translations:this.store.getTranslations(c)};e!==void 0&&this.languageRequestIds.set(l,e),this._onLangChange.next(l)}getCurrentLang(){return this.isRoot?this._currentLang():this.parent?.getCurrentLang()??null}loadAndCompileTranslations(c){let e=this.loadingTranslations.get(c);if(e)return e;let l=typeof this.retry==`number`?{count:this.retry}:this.retry,s=this.loadCancellation.get(c);s||(s=new To(1),this.loadCancellation.set(c,s));let t=bI(()=>{let f=this.currentLoader.getTranslation(c);return l.count>0?f.pipe(CI({count:l.count,delay:(p,d)=>{if(l.shouldRetry&&!l.shouldRetry(p))return aI(()=>p);let g=l.delay??K4,u=typeof g==`function`?g(p,d):g;if(!Number.isFinite(u)||u<0||u>$4)throw new RangeError(`@ngx-translate/core: retry delay must be a finite number between 0 and 2147483647 milliseconds.`);return At$2(u)}})):f}),r=!1,o=t.pipe(ge$2(f=>this.compiler.compileTranslations(f,c)),Ln$1(()=>this.loadCancellation.get(c)===s),Ca$2({next:f=>{this.store.setTranslations(c,f,!1),this.loadingTranslations.clearIfOwner(c,m)},error:()=>{typeof this.retry!=`number`&&this.loadingTranslations.clearIfOwner(c,m)}}),Ep(f=>this.loadCancellation.get(c)===s?aI(()=>f):xo),Ca$2({complete:()=>{r=this.loadCancellation.get(c)===s}}),ko(s),wI(()=>this.loadingTranslations.clearIfOwner(c,m)),ll({connector:()=>new To(1),resetOnError:typeof this.retry==`number`,resetOnComplete:!1,resetOnRefCountZero:!0})),m=bI(()=>r||this.loadCancellation.get(c)===s?o:xo);return this.loadingTranslations.set(c,m),m.pipe(H(this.destroyRef)).subscribe({error:()=>{}}),m}setTranslation(c,e,l=!1){let s=this.compiler.compileTranslations(e,c);this.store.setTranslations(c,s,l)}setCompiledTranslation(c,e,l=!1){this.store.setTranslations(c,e,l)}getLangs(){return this.store.getLanguages()}addLangs(c){this.store.addLanguages(c)}getParsedResultForKey(c,e,l){let s,t=this.getTextToInterpolate(c,l,o=>{s=o});if(k(t)){let o=s?.translation===t?s.context:{key:c};return this.runInterpolation(t,e,o)}let r=this.getMissingTranslationHandler().handle(R$1({key:c,translateService:this},e!==void 0&&{interpolateParams:e}));return r!==void 0?r:c}getMissingTranslationHandler(){return this.missingTranslationHandler}getFallbackLang(){return this.isRoot?this._fallbackLang():this.parent?.getFallbackLang()??null}getFallbackLangs(){return this.fallbackLangs()}getTextToInterpolate(c,e,l){if(e){let o=this.store.getTranslationValue(e,c);return o!==void 0?(l?.({translation:o,context:{key:c,lang:e}}),o):this.parent?.getTextToInterpolate(c,e,l)}let s=this.getCurrentLang(),t,r;s&&(t=this.store.getTranslationValue(s,c),r=s);for(let o of this.getFallbackLangs()){if(k(t))break;o!==s&&(t=this.store.getTranslationValue(o,c),r=o)}return t!==void 0?(l?.({translation:t,context:r===void 0?{key:c}:{key:c,lang:r}}),t):this.parent?.getTextToInterpolate(c,e,l)}runInterpolation(c,e,l){if(k(c))return Z(c)?this.runInterpolationOnArray(c,e,l):A(c)?this.runInterpolationOnDict(c,e,l):this.parser.interpolate(c,e,l)}runInterpolationOnArray(c,e,l){return c.map(s=>this.runInterpolation(s,e,l))}runInterpolationOnDict(c,e,l){let s={};for(let t in c){let r=this.runInterpolation(c[t],e,l);r!==void 0&&(s[t]=r)}return s}getParsedResult(c,e,l){return c instanceof Array?this.getParsedResultForArray(c,e,l):this.getParsedResultForKey(c,e,l)}getParsedResultForArray(c,e,l){let s={},t=!1;for(let o of c)s[o]=this.getParsedResultForKey(o,e,l),t=t||sI(s[o]);if(!t)return s;let r=c.map(o=>W2(s[o]));return vI(r).pipe(ge$2(o=>{let m={};return o.forEach((f,p)=>{m[c[p]]=f}),m}))}get(c,e,l){if(!k(c)||!c.length)return nl(``);let s=l??this.getActiveRequestedLang()??this.getCurrentLang(),t=/* @__PURE__ */ new Set,r=()=>{let o=/* @__PURE__ */ new Set([...s?[s]:[],...l?[]:this.getFallbackLangs()]),m=[];for(let f=this;f;f=f.parent)for(let p of o){let d=f.loadingTranslations.get(p);d&&!t.has(d)&&(t.add(d),m.push(d.pipe(Nr(1),_I(void 0))))}return m.length?vI(m).pipe(EI(r)):W2(this.getParsedResult(c,e,l))};return r()}getAsync(c,e,l){return cI(this.get(c,e,l))}getStreamOnTranslationChange(c,e,l){if(!k(c)||!c.length)throw new Error(`Parameter "key" is required and cannot be empty`);return en(bI(()=>this.get(c,e,l)),this.onTranslationChange.pipe(_p(()=>{return W2(this.getParsedResult(c,e,l))})))}stream(c,e,l){if(!k(c)||!c.length)throw new Error(`Parameter "key" required`);let s=l?yI(this.onLangChange,this.chainTranslationChange$().pipe(Ln$1(t=>t.lang===l))):this.onLangChange;return en(bI(()=>this.get(c,e,l)),s.pipe(_p(()=>{return W2(this.getParsedResult(c,e,l))})))}instant(c,e,l){if(!k(c)||c.length===0)return``;l&&!this.hasTranslationInChain(l)&&this.warnUnloadedInstantLang(l);let s=this.getParsedResult(c,e,l);return sI(s)?this.keyToObject(c):s}warnedUnloadedInstantLangs=/* @__PURE__ */ new Set;warnUnloadedInstantLang(c){let e=this.getRoot();if(e!==this){e.warnUnloadedInstantLang(c);return}this.warnedUnloadedInstantLangs.has(c)||rc(()=>{this.warnedUnloadedInstantLangs.add(c),console.warn(`@ngx-translate/core: instant() called with lang="${c}" but no translations are loaded for that language. Returning the key as fallback. Load with use("${c}") or setTranslation("${c}", ...) first.`)})}hasTranslationKey(c,e){return!k(c)||c.length===0?!1:k(this.getTextToInterpolate(c,e))}translate(c,e,l){return nc(()=>{let s=typeof c==`function`?c():c,t=typeof e==`function`?e():e,r=typeof l==`function`?l():l;return this.instant(s,t,r)})}keyToObject(c){return Array.isArray(c)?c.reduce((e,l)=>(e[l]=l,e),{}):c}set(c,e,l){rc(()=>{let s=l??this.getCurrentLang();this.store.setTranslations(s,j4(this.store.getTranslations(s),c,Y2(e)?this.compiler.compile(e,s):this.compiler.compileTranslations(e,s)),!1)})}reloadLang(c){return rc(()=>(this.resetLang(c),this.loadAndCompileTranslations(c)))}resetLang(c){this.loadingTranslations.clear(c),this.store.deleteTranslations(c)}deleteLanguage(c){rc(()=>{this.deletedLanguageRequests.set(c,this.getRoot().languageRequestSequence);let e=this.loadCancellation.get(c);this.loadCancellation.delete(c),this.loadingTranslations.clear(c),this.store.removeLanguages([c]),this.store.deleteTranslations(c),e?.next(),e?.complete()})}static getBrowserLang(){if(typeof window>`u`||!window.navigator)return;let c=this.getBrowserCultureLang();return c?c.split(/[-_]/)[0]:void 0}static getBrowserCultureLang(){if(!(typeof window>`u`||typeof window.navigator>`u`))return window.navigator.languages?window.navigator.languages[0]:window.navigator.language||window.navigator.browserLanguage||window.navigator.userLanguage}getBrowserLang(){return $.getBrowserLang()}getBrowserCultureLang(){return $.getBrowserCultureLang()}get currentLang(){return this.isRoot?this._currentLang.asReadonly():this.parent.currentLang}get fallbackLang(){return this.isRoot?this._fallbackLang.asReadonly():this.parent.fallbackLang}get fallbackLangs(){return this.isRoot?this._fallbackLangs:this.parent.fallbackLangs}static ɵfac=function(e){return new(e||$)};static ɵprov=L$1({token:$,factory:$.ɵfac})};var $3=class u2{translateService=p$1(y1);cachedSignal=null;lastKey=null;lastParams;transform(c,...e){if(!c||!c.length)return c;let l=this.parseArgs(e);return(c!==this.lastKey||!j2(l,this.lastParams))&&(this.cachedSignal=this.translateService.translate(c,l),this.lastKey=c,this.lastParams=l),this.cachedSignal()}parseArgs(c){if(!(!k(c[0])||!c.length)){if(Y2(c[0])&&c[0].length){let e=c[0].replace(/(')?([a-zA-Z0-9_]+)(')?(\s)?:/g,`"$2":`).replace(/:(\s)?(')(.*?)(')/g,`:"$3"`);try{return JSON.parse(e)}catch(l){throw new SyntaxError(`Wrong parameter in TranslatePipe. Expected a valid Object, received: ${c[0]}`,{cause:l})}}if(A(c[0]))return c[0]}}static ɵfac=function(e){return new(e||u2)};static ɵpipe=mo({name:`translate`,type:u2,pure:!1});static ɵprov=L$1({token:u2,factory:u2.ɵfac})};function u4(i){return/^class[{\s]/.test(Function.prototype.toString.call(i))}function m4(i,a){return u4(a)?{provide:i,useClass:a}:{provide:i,useFactory:a}}function Z3(i={}){return Z4(se$3(R$1({},i),{isRoot:!0}))}function q2(i,a,c,e,l){if(a===void 0)return m4(i,c);if(typeof a==`function`){if(u4(a)){let s=a.name||`YourClass`;console.warn(`@ngx-translate/core: "${e}" received a bare class (${s}); auto-wrapping with ${l}(). For clarity, prefer ${e}: ${l}(${s}).`)}return m4(i,a)}return a}function Z4(i){let a=[],c=q2(w1,i.loader,q4,`loader`,`provideTranslateLoader`),e=q2(b1,i.compiler,W4,`compiler`,`provideTranslateCompiler`),l=q2(N1,i.parser,Y4,`parser`,`provideTranslateParser`),s=q2(p4,i.missingTranslationHandler,U4,`missingTranslationHandler`,`provideMissingTranslationHandler`);a.push(c,e,l,s),a.push(h4);let t=se$3(R$1({fallbackLang:i.fallbackLang??null},i.fallbackLangs!==void 0&&{fallbackLangs:i.fallbackLangs}),{lang:i.lang,retry:i.retry,langs:i.langs,isRoot:i.isRoot});return a.push({provide:z4,useValue:t}),a.push({provide:y1,useClass:y1}),a}var Q4=20;var Q=(()=>{class i{_ngZone=p$1(V);_platform=p$1(Ae$1);_renderer=p$1(st$1).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new U$1;_scrolledCount=0;scrollContainers=/* @__PURE__ */ new Map;register(c){this.scrollContainers.has(c)||this.scrollContainers.set(c,c.elementScrolled().subscribe(()=>this._scrolled.next(c)))}deregister(c){let e=this.scrollContainers.get(c);e&&(e.unsubscribe(),this.scrollContainers.delete(c))}scrolled(c=Q4){return this._platform.isBrowser?new k$2(e=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen(`document`,`scroll`,()=>this._scrolled.next())));let l=c>0?this._scrolled.pipe(DI(c)).subscribe(e):this._scrolled.subscribe(e);return this._scrolledCount++,()=>{l.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):nl()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((c,e)=>this.deregister(e)),this._scrolled.complete()}ancestorScrolled(c,e){let l=this.getAncestorScrollContainers(c);return this.scrolled(e).pipe(Ln$1(s=>!s||l.indexOf(s)>-1))}getAncestorScrollContainers(c){let e=[];return this.scrollContainers.forEach((l,s)=>{this._targetContainsElement(s,c)&&e.push(s)}),e}_targetContainsElement(c,e){let l=Ct$1(e),s=c.getElementRef().nativeElement;do if(l==s)return!0;while(l=l.parentElement);return!1}static ɵfac=function(e){return new(e||i)};static ɵprov=B$2({token:i,factory:i.ɵfac})}return i})();var J4=(()=>{class i{elementRef=p$1(pe$2);scrollDispatcher=p$1(Q);ngZone=p$1(V);dir=p$1(oA,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new U$1;_renderer=p$1(vn$1);_cleanupScroll;_elementScrolled=new U$1;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,`scroll`,c=>this._elementScrolled.next(c))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(c){let e=this.elementRef.nativeElement,l=this.dir&&this.dir.value==`rtl`;c.left??=l?c.end:c.start,c.right??=l?c.start:c.end,c.bottom!=null&&(c.top=e.scrollHeight-e.clientHeight-c.bottom),l&&R9()!=Bi.NORMAL?(c.left!=null&&(c.right=e.scrollWidth-e.clientWidth-c.left),R9()==Bi.INVERTED?c.left=c.right:R9()==Bi.NEGATED&&(c.left=c.right?-c.right:c.right)):c.right!=null&&(c.left=e.scrollWidth-e.clientWidth-c.right),this._applyScrollToOptions(c)}_applyScrollToOptions(c){let e=this.elementRef.nativeElement;O9()?e.scrollTo(c):(c.top!=null&&(e.scrollTop=c.top),c.left!=null&&(e.scrollLeft=c.left))}measureScrollOffset(c){let e=`left`,l=`right`,s=this.elementRef.nativeElement;if(c==`top`)return s.scrollTop;if(c==`bottom`)return s.scrollHeight-s.clientHeight-s.scrollTop;let t=this.dir&&this.dir.value==`rtl`;return c==`start`?c=t?l:e:c==`end`&&(c=t?e:l),t&&R9()==Bi.INVERTED?c==e?s.scrollWidth-s.clientWidth-s.scrollLeft:s.scrollLeft:t&&R9()==Bi.NEGATED?c==e?s.scrollLeft+s.scrollWidth-s.clientWidth:-s.scrollLeft:c==e?s.scrollLeft:s.scrollWidth-s.clientWidth-s.scrollLeft}static ɵfac=function(e){return new(e||i)};static ɵdir=ye$1({type:i,selectors:[[``,`cdk-scrollable`,``],[``,`cdkScrollable`,``]]})}return i})();var c3=20;var t2=(()=>{class i{_platform=p$1(Ae$1);_listeners;_viewportSize=null;_change=new U$1;_document=p$1(j$1);constructor(){let c=p$1(V),e=p$1(st$1).createRenderer(null,null);c.runOutsideAngular(()=>{if(this._platform.isBrowser){let l=s=>this._change.next(s);this._listeners=[e.listen(`window`,`resize`,l),e.listen(`window`,`orientationchange`,l)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(c=>c()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let c={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),c}getViewportRect(){let c=this.getViewportScrollPosition(),{width:e,height:l}=this.getViewportSize();return{top:c.top,left:c.left,bottom:c.top+l,right:c.left+e,height:l,width:e}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let c=this._document,e=this._getWindow(),l=c.documentElement,s=l.getBoundingClientRect();return{top:-s.top||c.body?.scrollTop||e.scrollY||l.scrollTop||0,left:-s.left||c.body?.scrollLeft||e.scrollX||l.scrollLeft||0}}change(c=c3){return c>0?this._change.pipe(DI(c)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let c=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:c.innerWidth,height:c.innerHeight}:{width:0,height:0}}static ɵfac=function(e){return new(e||i)};static ɵprov=B$2({token:i,factory:i.ɵfac})}return i})();var R0=new D(`CDK_VIRTUAL_SCROLL_VIEWPORT`);var L2=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=Te$1({type:i});static ɵinj=_e$1({})}return i})();var k1=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=Te$1({type:i});static ɵinj=_e$1({imports:[Ac,L2,Ac,L2]})}return i})();var C2=class{_attachedHost=null;attach(a){return this._attachedHost=a,a.attach(this)}detach(){let a=this._attachedHost;a!=null&&(this._attachedHost=null,a.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(a){this._attachedHost=a}};var S2=class extends C2{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(a,c,e,l,s,t){super(),this.component=a,this.viewContainerRef=c,this.injector=e,this.projectableNodes=l,this.bindings=s||null,this.directives=t||null}};var r2=class extends C2{templateRef;viewContainerRef;context;injector;constructor(a,c,e,l){super(),this.templateRef=a,this.viewContainerRef=c,this.context=e,this.injector=l}get origin(){return this.templateRef.elementRef}attach(a,c=this.context){return this.context=c,super.attach(a)}detach(){return this.context=void 0,super.detach()}};var T1=class extends C2{element;constructor(a){super(),this.element=a instanceof pe$2?a.nativeElement:a}};var $2=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(a){if(a instanceof S2)return this._attachedPortal=a,this.attachComponentPortal(a);if(a instanceof r2)return this._attachedPortal=a,this.attachTemplatePortal(a);if(this.attachDomPortal&&a instanceof T1)return this._attachedPortal=a,this.attachDomPortal(a)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(a){this._disposeFn=a}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var Z2=class extends $2{outletElement;_appRef;_defaultInjector;constructor(a,c,e){super(),this.outletElement=a,this._appRef=c,this._defaultInjector=e}attachComponentPortal(a){let c;if(a.viewContainerRef){let e=a.injector||a.viewContainerRef.injector,l=e.get(ci$1,null,{optional:!0})||void 0;c=a.viewContainerRef.createComponent(a.component,{index:a.viewContainerRef.length,injector:e,ngModuleRef:l,projectableNodes:a.projectableNodes||void 0,bindings:a.bindings||void 0,directives:a.directives||void 0}),this.setDisposeFn(()=>c.destroy())}else{let e=this._appRef,l=a.injector||this._defaultInjector||Z$2.NULL,s=l.get(Oe$1,e.injector);c=Cy(a.component,{elementInjector:l,environmentInjector:s,projectableNodes:a.projectableNodes||void 0,bindings:a.bindings||void 0,directives:a.directives||void 0}),e.attachView(c.hostView),this.setDisposeFn(()=>{e.viewCount>0&&e.detachView(c.hostView),c.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(c)),this._attachedPortal=a,c}attachTemplatePortal(a){let c=a.viewContainerRef,e=c.createEmbeddedView(a.templateRef,a.context,{injector:a.injector});return e.rootNodes.forEach(l=>this.outletElement.appendChild(l)),e.detectChanges(),this.setDisposeFn(()=>{let l=c.indexOf(e);l!==-1&&c.remove(l)}),this._attachedPortal=a,e}attachDomPortal=a=>{let c=a.element;c.parentNode;let e=this.outletElement.ownerDocument.createComment(`dom-portal`);c.parentNode.insertBefore(e,c),this.outletElement.appendChild(c),this._attachedPortal=a,super.setDisposeFn(()=>{e.parentNode&&e.parentNode.replaceChild(c,e)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(a){return a.hostView.rootNodes[0]}};var I0=(()=>{class i extends r2{constructor(){let c=p$1(to),e=p$1(fo);super(c,e)}static ɵfac=function(e){return new(e||i)};static ɵdir=ye$1({type:i,selectors:[[``,`cdkPortal`,``]],exportAs:[`cdkPortal`],features:[pr]})}return i})();var V0=(()=>{class i extends $2{_moduleRef=p$1(ci$1,{optional:!0});_document=p$1(j$1);_viewContainerRef=p$1(fo);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(c){this.hasAttached()&&!c&&!this._isInitialized||(this.hasAttached()&&super.detach(),c&&super.attach(c),this._attachedPortal=c||null)}attached=new Ce;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(c){c.setAttachedHost(this);let e=c.viewContainerRef!=null?c.viewContainerRef:this._viewContainerRef,l=e.createComponent(c.component,{index:e.length,injector:c.injector||e.injector,projectableNodes:c.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:c.bindings||void 0,directives:c.directives||void 0});return e!==this._viewContainerRef&&this._insertContent(l.hostView.rootNodes[0]),super.setDisposeFn(()=>l.destroy()),this._attachedPortal=c,this._attachedRef=l,this.attached.emit(l),l}attachTemplatePortal(c){c.setAttachedHost(this);let e=this._viewContainerRef.createEmbeddedView(c.templateRef,c.context,{injector:c.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=c,this._attachedRef=e,this.attached.emit(e),e}attachDomPortal=c=>{let e=c.element;e.parentNode;let l=this._document.createComment(`dom-portal`);c.setAttachedHost(this),e.parentNode.insertBefore(l,e),this._insertContent(e),this._attachedPortal=c,super.setDisposeFn(()=>l.parentNode?.replaceChild(e,l))};_insertContent(c){let e=this._viewContainerRef.element.nativeElement;e.nodeType===e.ELEMENT_NODE?e.appendChild(c):e.parentNode?.insertBefore(c,e)}static ɵfac=(()=>{let c;return function(l){return(c||(c=hd(i)))(l||i)}})();static ɵdir=ye$1({type:i,selectors:[[``,`cdkPortalOutlet`,``]],inputs:{portal:[0,`cdkPortalOutlet`,`portal`]},outputs:{attached:`attached`},exportAs:[`cdkPortalOutlet`],features:[pr]})}return i})();var M4=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=Te$1({type:i});static ɵinj=_e$1({})}return i})();var g4=O9();function w4(i){return new Q2(i.get(t2),i.get(j$1))}var Q2=class{_viewportRuler;_previousHTMLStyles={top:``,left:``};_previousScrollPosition;_isEnabled=!1;_document;constructor(a,c){this._viewportRuler=a,this._document=c}attach(){}enable(){if(this._canBeEnabled()){let a=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=a.style.left||``,this._previousHTMLStyles.top=a.style.top||``,a.style.left=Y9(-this._previousScrollPosition.left),a.style.top=Y9(-this._previousScrollPosition.top),a.classList.add(`cdk-global-scrollblock`),this._isEnabled=!0}}disable(){if(this._isEnabled){let a=this._document.documentElement,c=this._document.body,e=a.style,l=c.style,s=e.scrollBehavior||``,t=l.scrollBehavior||``;this._isEnabled=!1,e.left=this._previousHTMLStyles.left,e.top=this._previousHTMLStyles.top,a.classList.remove(`cdk-global-scrollblock`),g4&&(e.scrollBehavior=l.scrollBehavior=`auto`),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),g4&&(e.scrollBehavior=s,l.scrollBehavior=t)}}_canBeEnabled(){if(this._document.documentElement.classList.contains(`cdk-global-scrollblock`)||this._isEnabled)return!1;let c=this._document.documentElement,e=this._viewportRuler.getViewportSize();return c.scrollHeight>e.height||c.scrollWidth>e.width}};function _4(i,a){return new J2(i.get(Q),i.get(V),i.get(t2),a)}var J2=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(a,c,e,l){this._scrollDispatcher=a,this._ngZone=c,this._viewportRuler=e,this._config=l}attach(a){this._overlayRef,this._overlayRef=a}enable(){if(this._scrollSubscription)return;let a=this._scrollDispatcher.scrolled(0).pipe(Ln$1(c=>!c||!this._overlayRef.overlayElement.contains(c.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=a.subscribe(()=>{let c=this._viewportRuler.getViewportScrollPosition().top;Math.abs(c-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=a.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var x2=class{enable(){}disable(){}attach(){}};function A1(i,a){return a.some(c=>{let e=i.bottom<c.top,l=i.top>c.bottom,s=i.right<c.left,t=i.left>c.right;return e||l||s||t})}function v4(i,a){return a.some(c=>{let e=i.top<c.top,l=i.bottom>c.bottom,s=i.left<c.left,t=i.right>c.right;return e||l||s||t})}function b2(i,a){return new c1(i.get(Q),i.get(t2),i.get(V),a)}var c1=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(a,c,e,l){this._scrollDispatcher=a,this._viewportRuler=c,this._ngZone=e,this._config=l}attach(a){this._overlayRef,this._overlayRef=a}enable(){if(!this._scrollSubscription){let a=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(a).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let c=this._overlayRef.overlayElement.getBoundingClientRect(),{width:e,height:l}=this._viewportRuler.getViewportSize();A1(c,[{width:e,height:l,bottom:l,right:e,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}};var N4=(()=>{class i{_injector=p$1(Z$2);noop=()=>new x2;close=c=>_4(this._injector,c);block=()=>w4(this._injector);reposition=c=>b2(this._injector,c);static ɵfac=function(e){return new(e||i)};static ɵprov=B$2({token:i,factory:i.ɵfac})}return i})();var y2=class{positionStrategy;scrollStrategy=new x2;panelClass=``;hasBackdrop=!1;backdropClass=`cdk-overlay-dark-backdrop`;disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(a){if(a){let c=Object.keys(a);for(let e of c)a[e]!==void 0&&(this[e]=a[e])}}};var e1=class{connectionPair;scrollableViewProperties;constructor(a,c){this.connectionPair=a,this.scrollableViewProperties=c}};var k4=(()=>{class i{_attachedOverlays=[];_document=p$1(j$1);_isAttached=!1;ngOnDestroy(){this.detach()}add(c){this.remove(c),this._attachedOverlays.push(c)}remove(c){let e=this._attachedOverlays.indexOf(c);e>-1&&this._attachedOverlays.splice(e,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(c,e,l){return l.observers.length<1?!1:c.eventPredicate?c.eventPredicate(e):!0}static ɵfac=function(e){return new(e||i)};static ɵprov=B$2({token:i,factory:i.ɵfac})}return i})();var T4=(()=>{class i extends k4{_ngZone=p$1(V);_renderer=p$1(st$1).createRenderer(null,null);_cleanupKeydown;add(c){super.add(c),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen(`body`,`keydown`,this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=c=>{let e=this._attachedOverlays;for(let l=e.length-1;l>-1;l--){let s=e[l];if(this.canReceiveEvent(s,c,s._keydownEvents)){this._ngZone.run(()=>s._keydownEvents.next(c));break}}};static ɵfac=function(e){return new(e||i)};static ɵprov=B$2({token:i,factory:i.ɵfac})}return i})();var P4=(()=>{class i extends k4{_platform=p$1(Ae$1);_ngZone=p$1(V);_renderer=p$1(st$1).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(c){if(super.add(c),!this._isAttached){let e=this._document.body,l={capture:!0},s=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[s.listen(e,`pointerdown`,this._pointerDownListener,l),s.listen(e,`click`,this._clickListener,l),s.listen(e,`auxclick`,this._clickListener,l),s.listen(e,`contextmenu`,this._clickListener,l)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=e.style.cursor,e.style.cursor=`pointer`,this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(c=>c()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=c=>{this._pointerDownEventTarget=ft$3(c)};_clickListener=c=>{let e=ft$3(c),l=c.type===`click`&&this._pointerDownEventTarget?this._pointerDownEventTarget:e;this._pointerDownEventTarget=null;let s=this._attachedOverlays.slice();for(let t=s.length-1;t>-1;t--){let r=s[t],o=r._outsidePointerEvents;if(!(!r.hasAttached()||!this.canReceiveEvent(r,c,o))){if(L4(r.overlayElement,e)||L4(r.overlayElement,l))break;this._ngZone?this._ngZone.run(()=>o.next(c)):o.next(c)}}};static ɵfac=function(e){return new(e||i)};static ɵprov=B$2({token:i,factory:i.ɵfac})}return i})();function L4(i,a){let c=typeof ShadowRoot<`u`&&ShadowRoot,e=a;for(;e;){if(e===i)return!0;e=c&&e instanceof ShadowRoot?e.host:e.parentNode}return!1}var A4=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵcmp=Le$1({type:i,selectors:[[`ng-component`]],hostAttrs:[`cdk-overlay-style-loader`,``],decls:0,vars:0,template:function(e,l){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return i})();var R4=(()=>{class i{_platform=p$1(Ae$1);_containerElement;_document=p$1(j$1);_styleLoader=p$1(Yt);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let c=`cdk-overlay-container`;if(this._platform.isBrowser||L9()){let l=this._document.querySelectorAll(`.${c}[platform="server"], .${c}[platform="test"]`);for(let s=0;s<l.length;s++)l[s].remove()}let e=this._document.createElement(`div`);e.classList.add(c),L9()?e.setAttribute(`platform`,`test`):this._platform.isBrowser||e.setAttribute(`platform`,`server`),this._document.body.appendChild(e),this._containerElement=e}_loadStyles(){this._styleLoader.load(A4)}static ɵfac=function(e){return new(e||i)};static ɵprov=B$2({token:i,factory:i.ɵfac})}return i})();var R1=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(a,c,e,l){this._renderer=c,this._ngZone=e,this.element=a.createElement(`div`),this.element.classList.add(`cdk-overlay-backdrop`),this._cleanupClick=c.listen(this.element,`click`,l)}detach(){this._ngZone.runOutsideAngular(()=>{let a=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(a,`transitionend`,this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),a.style.pointerEvents=`none`,a.classList.remove(`cdk-overlay-backdrop-showing`)})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function B1(i){return i&&i.nodeType===1}var P1=Bt$2([]);var a1=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new U$1;_attachments=new U$1;_detachments=new U$1;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new U$1;_outsidePointerEvents=new U$1;_afterNextRenderRef;constructor(a,c,e,l,s,t,r,o,m,f=!1,p,d){this._portalOutlet=a,this._host=c,this._pane=e,this._config=l,this._ngZone=s,this._keyboardDispatcher=t,this._document=r,this._location=o,this._outsideClickDispatcher=m,this._animationsDisabled=f,this._injector=p,this._renderer=d,l.scrollStrategy&&(this._scrollStrategy=l.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=l.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(a){if(this._disposed)return null;this._attachHost();let c=this._portalOutlet.attach(a);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),rc(()=>{P1.update(e=>e.includes(this)?e:[...e,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Fd(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation===`pop-state`){let e=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>e.unsubscribe()}else this._config.disposeOnNavigation===`url-change`&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof c?.onDestroy==`function`&&c.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),c}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let a=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),rc(()=>{P1.update(c=>c.filter(e=>e!==this))}),a}dispose(){if(this._disposed)return;let a=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,a&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,rc(()=>{P1.update(c=>c.filter(e=>e!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(a){a!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=a,this.hasAttached()&&(a.attach(this),this.updatePosition()))}updateSize(a){this._config=R$1(R$1({},this._config),a),this._updateElementSize()}setDirection(a){this._config=se$3(R$1({},this._config),{direction:a}),this._updateElementDirection()}addPanelClass(a){this._pane&&this._toggleClasses(this._pane,a,!0)}removePanelClass(a){this._pane&&this._toggleClasses(this._pane,a,!1)}getDirection(){let a=this._config.direction;return a?typeof a==`string`?a:a.value:`ltr`}updateScrollStrategy(a){a!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=a,this.hasAttached()&&(a.attach(this),a.enable()))}_updateElementDirection(){this._host.setAttribute(`dir`,this.getDirection())}_updateElementSize(){if(!this._pane)return;let a=this._pane.style;a.width=Y9(this._config.width),a.height=Y9(this._config.height),a.minWidth=Y9(this._config.minWidth),a.minHeight=Y9(this._config.minHeight),a.maxWidth=Y9(this._config.maxWidth),a.maxHeight=Y9(this._config.maxHeight)}_togglePointerEvents(a){this._pane.style.pointerEvents=a?``:`none`}_attachHost(){if(!this._host.parentElement){let a=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;B1(a)?a.after(this._host):a?.type===`parent`?a.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch(a){}}_attachBackdrop(){let a=`cdk-overlay-backdrop-showing`;this._backdropRef?.dispose(),this._backdropRef=new R1(this._document,this._renderer,this._ngZone,c=>{this._backdropClick.next(c)}),this._animationsDisabled&&this._backdropRef.element.classList.add(`cdk-overlay-backdrop-noop-animation`),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<`u`?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(a))}):this._backdropRef.element.classList.add(a)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(a,c,e){let l=Wf(c||[]).filter(s=>!!s);l.length&&(e?a.classList.add(...l):a.classList.remove(...l))}_detachContentWhenEmpty(){let a=!1;try{this._detachContentAfterRenderRef=Fd(()=>{a=!0,this._detachContent()},{injector:this._injector})}catch(c){if(a)throw c;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let a=this._scrollStrategy;a?.disable(),a?.detach?.()}};var C4=`cdk-overlay-connected-position-bounding-box`;var e3=/([A-Za-z%]+)$/;function w2(i,a){return new l1(a,i.get(t2),i.get(j$1),i.get(Ae$1),i.get(R4))}var l1=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new U$1;_resizeSubscription=te.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation=`global`;positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(a,c,e,l,s){this._viewportRuler=c,this._document=e,this._platform=l,this._overlayContainer=s,this.setOrigin(a)}attach(a){this._overlayRef&&this._overlayRef,this._validatePositions(),a.hostElement.classList.add(C4),this._overlayRef=a,this._boundingBox=a.hostElement,this._pane=a.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let a=this._originRect,c=this._overlayRect,e=this._viewportRect,l=this._containerRect,s=[],t;for(let r of this._preferredPositions){let o=this._getOriginPoint(a,l,r),m=this._getOverlayPoint(o,c,r),f=this._getOverlayFit(m,c,e,r);if(f.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(r,o);return}if(this._canFitWithFlexibleDimensions(f,m,e)){s.push({position:r,origin:o,overlayRect:c,boundingBoxRect:this._calculateBoundingBoxRect(o,r)});continue}(!t||t.overlayFit.visibleArea<f.visibleArea)&&(t={overlayFit:f,overlayPoint:m,originPoint:o,position:r,overlayRect:c})}if(s.length){let r=null,o=-1;for(let m of s){let f=m.boundingBoxRect.width*m.boundingBoxRect.height*(m.position.weight||1);f>o&&(o=f,r=m)}this._isPushed=!1,this._applyPosition(r.position,r.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(t.position,t.originPoint);return}this._applyPosition(t.position,t.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&J(this._boundingBox.style,{top:``,left:``,right:``,bottom:``,height:``,width:``,alignItems:``,justifyContent:``}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(C4),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let a=this._lastPosition;a?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(a,this._getOriginPoint(this._originRect,this._containerRect,a))):this.apply()}withScrollableContainers(a){return this._scrollables=a,this}withPositions(a){return this._preferredPositions=a,a.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(a){return this._viewportMargin=a,this}withFlexibleDimensions(a=!0){return this._hasFlexibleDimensions=a,this}withGrowAfterOpen(a=!0){return this._growAfterOpen=a,this}withPush(a=!0){return this._canPush=a,this}withLockedPosition(a=!0){return this._positionLocked=a,this}setOrigin(a){return this._origin=a,this}withDefaultOffsetX(a){return this._offsetX=a,this}withDefaultOffsetY(a){return this._offsetY=a,this}withTransformOriginOn(a){return this._transformOriginSelector=a,this}withPopoverLocation(a){return this._popoverLocation=a,this}getPopoverInsertionPoint(){return this._popoverLocation===`global`?null:this._popoverLocation!==`inline`?this._popoverLocation:this._origin instanceof pe$2?this._origin.nativeElement:B1(this._origin)?this._origin:null}_getOriginPoint(a,c,e){let l;if(e.originX==`center`)l=a.left+a.width/2;else{let t=this._isRtl()?a.right:a.left,r=this._isRtl()?a.left:a.right;l=e.originX==`start`?t:r}c.left<0&&(l-=c.left);let s;return e.originY==`center`?s=a.top+a.height/2:s=e.originY==`top`?a.top:a.bottom,c.top<0&&(s-=c.top),{x:l,y:s}}_getOverlayPoint(a,c,e){let l;e.overlayX==`center`?l=-c.width/2:e.overlayX===`start`?l=this._isRtl()?-c.width:0:l=this._isRtl()?0:-c.width;let s;return e.overlayY==`center`?s=-c.height/2:s=e.overlayY==`top`?0:-c.height,{x:a.x+l,y:a.y+s}}_getOverlayFit(a,c,e,l){let s=x4(c),{x:t,y:r}=a,o=this._getOffset(l,`x`),m=this._getOffset(l,`y`);o&&(t+=o),m&&(r+=m);let f=0-t,p=t+s.width-e.width,d=0-r,g=r+s.height-e.height,u=this._subtractOverflows(s.width,f,p),T=this._subtractOverflows(s.height,d,g),E1=u*T;return{visibleArea:E1,isCompletelyWithinViewport:s.width*s.height===E1,fitsInViewportVertically:T===s.height,fitsInViewportHorizontally:u==s.width}}_canFitWithFlexibleDimensions(a,c,e){if(this._hasFlexibleDimensions){let l=e.bottom-c.y,s=e.right-c.x,t=S4(this._overlayRef.getConfig().minHeight),r=S4(this._overlayRef.getConfig().minWidth),o=a.fitsInViewportVertically||t!=null&&t<=l,m=a.fitsInViewportHorizontally||r!=null&&r<=s;return o&&m}return!1}_pushOverlayOnScreen(a,c,e){if(this._previousPushAmount&&this._positionLocked)return{x:a.x+this._previousPushAmount.x,y:a.y+this._previousPushAmount.y};let l=x4(c),s=this._viewportRect,t=Math.max(a.x+l.width-s.width,0),r=Math.max(a.y+l.height-s.height,0),o=Math.max(s.top-e.top-a.y,0),m=Math.max(s.left-e.left-a.x,0),f=0,p=0;return l.width<=s.width?f=m||-t:f=a.x<this._getViewportMarginStart()?s.left-e.left-a.x:0,l.height<=s.height?p=o||-r:p=a.y<this._getViewportMarginTop()?s.top-e.top-a.y:0,this._previousPushAmount={x:f,y:p},{x:a.x+f,y:a.y+p}}_applyPosition(a,c){if(this._setTransformOrigin(a),this._setOverlayElementStyles(c,a),this._setBoundingBoxStyles(c,a),a.panelClass&&this._addPanelClasses(a.panelClass),this._positionChanges.observers.length){let e=this._getScrollVisibility();if(a!==this._lastPosition||!this._lastScrollVisibility||!a3(this._lastScrollVisibility,e)){let l=new e1(a,e);this._positionChanges.next(l)}this._lastScrollVisibility=e}this._lastPosition=a,this._isInitialRender=!1}_setTransformOrigin(a){if(!this._transformOriginSelector)return;let c=this._boundingBox.querySelectorAll(this._transformOriginSelector),e,l=a.overlayY;a.overlayX===`center`?e=`center`:this._isRtl()?e=a.overlayX===`start`?`right`:`left`:e=a.overlayX===`start`?`left`:`right`;for(let s=0;s<c.length;s++)c[s].style.transformOrigin=`${e} ${l}`}_calculateBoundingBoxRect(a,c){let e=this._viewportRect,l=this._isRtl(),s,t,r;if(c.overlayY===`top`)t=a.y,s=e.height-t+this._getViewportMarginBottom();else if(c.overlayY===`bottom`)r=e.height-a.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),s=e.height-r+this._getViewportMarginTop();else{let g=Math.min(e.bottom-a.y+e.top,a.y),u=this._lastBoundingBoxSize.height;s=g*2,t=a.y-g,s>u&&!this._isInitialRender&&!this._growAfterOpen&&(t=a.y-u/2)}let o=c.overlayX===`start`&&!l||c.overlayX===`end`&&l,m=c.overlayX===`end`&&!l||c.overlayX===`start`&&l,f,p,d;if(m)d=e.width-a.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),f=a.x-this._getViewportMarginStart();else if(o)p=a.x,f=e.right-a.x-this._getViewportMarginEnd();else{let g=Math.min(e.right-a.x+e.left,a.x),u=this._lastBoundingBoxSize.width;f=g*2,p=a.x-g,f>u&&!this._isInitialRender&&!this._growAfterOpen&&(p=a.x-u/2)}return{top:t,left:p,bottom:r,right:d,width:f,height:s}}_setBoundingBoxStyles(a,c){let e=this._calculateBoundingBoxRect(a,c);!this._isInitialRender&&!this._growAfterOpen&&(e.height=Math.min(e.height,this._lastBoundingBoxSize.height),e.width=Math.min(e.width,this._lastBoundingBoxSize.width));let l={};if(this._hasExactPosition())l.top=l.left=`0`,l.bottom=l.right=`auto`,l.maxHeight=l.maxWidth=``,l.width=l.height=`100%`;else{let s=this._overlayRef.getConfig().maxHeight,t=this._overlayRef.getConfig().maxWidth;l.width=Y9(e.width),l.height=Y9(e.height),l.top=Y9(e.top)||`auto`,l.bottom=Y9(e.bottom)||`auto`,l.left=Y9(e.left)||`auto`,l.right=Y9(e.right)||`auto`,c.overlayX===`center`?l.alignItems=`center`:l.alignItems=c.overlayX===`end`?`flex-end`:`flex-start`,c.overlayY===`center`?l.justifyContent=`center`:l.justifyContent=c.overlayY===`bottom`?`flex-end`:`flex-start`,s&&(l.maxHeight=Y9(s)),t&&(l.maxWidth=Y9(t))}this._lastBoundingBoxSize=e,J(this._boundingBox.style,l)}_resetBoundingBoxStyles(){J(this._boundingBox.style,{top:`0`,left:`0`,right:`0`,bottom:`0`,height:``,width:``,alignItems:``,justifyContent:``})}_resetOverlayElementStyles(){J(this._pane.style,{top:``,left:``,bottom:``,right:``,position:``,transform:``})}_setOverlayElementStyles(a,c){let e={},l=this._hasExactPosition(),s=this._hasFlexibleDimensions,t=this._overlayRef.getConfig();if(l){let f=this._viewportRuler.getViewportScrollPosition();J(e,this._getExactOverlayY(c,a,f)),J(e,this._getExactOverlayX(c,a,f))}else e.position=`static`;let r=``,o=this._getOffset(c,`x`),m=this._getOffset(c,`y`);o&&(r+=`translateX(${o}px) `),m&&(r+=`translateY(${m}px)`),e.transform=r.trim(),t.maxHeight&&(l?e.maxHeight=Y9(t.maxHeight):s&&(e.maxHeight=``)),t.maxWidth&&(l?e.maxWidth=Y9(t.maxWidth):s&&(e.maxWidth=``)),J(this._pane.style,e)}_getExactOverlayY(a,c,e){let l={top:``,bottom:``},s=this._getOverlayPoint(c,this._overlayRect,a);if(this._isPushed&&(s=this._pushOverlayOnScreen(s,this._overlayRect,e)),a.overlayY===`bottom`)l.bottom=`${this._document.documentElement.clientHeight-(s.y+this._overlayRect.height)}px`;else l.top=Y9(s.y);return l}_getExactOverlayX(a,c,e){let l={left:``,right:``},s=this._getOverlayPoint(c,this._overlayRect,a);this._isPushed&&(s=this._pushOverlayOnScreen(s,this._overlayRect,e));let t;if(this._isRtl()?t=a.overlayX===`end`?`left`:`right`:t=a.overlayX===`end`?`right`:`left`,t===`right`)l.right=`${this._document.documentElement.clientWidth-(s.x+this._overlayRect.width)}px`;else l.left=Y9(s.x);return l}_getScrollVisibility(){let a=this._getOriginRect(),c=this._pane.getBoundingClientRect(),e=this._scrollables.map(l=>l.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:v4(a,e),isOriginOutsideView:A1(a,e),isOverlayClipped:v4(c,e),isOverlayOutsideView:A1(c,e)}}_subtractOverflows(a,...c){return c.reduce((e,l)=>e-Math.max(l,0),a)}_getNarrowedViewportRect(){let a=this._document.documentElement.clientWidth,c=this._document.documentElement.clientHeight,e=this._viewportRuler.getViewportScrollPosition();return{top:e.top+this._getViewportMarginTop(),left:e.left+this._getViewportMarginStart(),right:e.left+a-this._getViewportMarginEnd(),bottom:e.top+c-this._getViewportMarginBottom(),width:a-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:c-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()===`rtl`}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(a,c){return c===`x`?a.offsetX==null?this._offsetX:a.offsetX:a.offsetY==null?this._offsetY:a.offsetY}_validatePositions(){}_addPanelClasses(a){this._pane&&Wf(a).forEach(c=>{c!==``&&this._appliedPanelClasses.indexOf(c)===-1&&(this._appliedPanelClasses.push(c),this._pane.classList.add(c))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(a=>{this._pane.classList.remove(a)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let a=this._origin;if(a instanceof pe$2)return a.nativeElement.getBoundingClientRect();if(a instanceof Element)return a.getBoundingClientRect();let c=a.width||0,e=a.height||0;return{top:a.y,bottom:a.y+e,left:a.x,right:a.x+c,height:e,width:c}}_getContainerRect(){let a=this._overlayRef.getConfig().usePopover&&this._popoverLocation!==`global`,c=this._overlayContainer.getContainerElement();a&&(c.style.display=`block`);let e=c.getBoundingClientRect();return a&&(c.style.display=``),e}};function J(i,a){for(let c in a)Object.hasOwn(a,c)&&(i[c]=a[c]);return i}function S4(i){if(typeof i!=`number`&&i!=null){let[a,c]=i.split(e3);return!c||c===`px`?parseFloat(a):null}return i||null}function x4(i){return{top:Math.floor(i.top),right:Math.floor(i.right),bottom:Math.floor(i.bottom),left:Math.floor(i.left),width:Math.floor(i.width),height:Math.floor(i.height)}}function a3(i,a){return i===a?!0:i.isOriginClipped===a.isOriginClipped&&i.isOriginOutsideView===a.isOriginOutsideView&&i.isOverlayClipped===a.isOverlayClipped&&i.isOverlayOutsideView===a.isOverlayOutsideView}var y4=`cdk-global-overlay-wrapper`;function D4(i){return new i1}var i1=class{_overlayRef;_cssPosition=`static`;_topOffset=``;_bottomOffset=``;_alignItems=``;_xPosition=``;_xOffset=``;_width=``;_height=``;_isDisposed=!1;attach(a){let c=a.getConfig();this._overlayRef=a,this._width&&!c.width&&a.updateSize({width:this._width}),this._height&&!c.height&&a.updateSize({height:this._height}),a.hostElement.classList.add(y4),this._isDisposed=!1}top(a=``){return this._bottomOffset=``,this._topOffset=a,this._alignItems=`flex-start`,this}left(a=``){return this._xOffset=a,this._xPosition=`left`,this}bottom(a=``){return this._topOffset=``,this._bottomOffset=a,this._alignItems=`flex-end`,this}right(a=``){return this._xOffset=a,this._xPosition=`right`,this}start(a=``){return this._xOffset=a,this._xPosition=`start`,this}end(a=``){return this._xOffset=a,this._xPosition=`end`,this}width(a=``){return this._overlayRef?this._overlayRef.updateSize({width:a}):this._width=a,this}height(a=``){return this._overlayRef?this._overlayRef.updateSize({height:a}):this._height=a,this}centerHorizontally(a=``){return this.left(a),this._xPosition=`center`,this}centerVertically(a=``){return this.top(a),this._alignItems=`center`,this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let a=this._overlayRef.overlayElement.style,c=this._overlayRef.hostElement.style,{width:l,height:s,maxWidth:t,maxHeight:r}=this._overlayRef.getConfig(),o=(l===`100%`||l===`100vw`)&&(!t||t===`100%`||t===`100vw`),m=(s===`100%`||s===`100vh`)&&(!r||r===`100%`||r===`100vh`),f=this._xPosition,p=this._xOffset,d=this._overlayRef.getConfig().direction===`rtl`,g=``,u=``,T=``;o?T=`flex-start`:f===`center`?(T=`center`,d?u=p:g=p):d?f===`left`||f===`end`?(T=`flex-end`,g=p):(f===`right`||f===`start`)&&(T=`flex-start`,u=p):f===`left`||f===`start`?(T=`flex-start`,g=p):(f===`right`||f===`end`)&&(T=`flex-end`,u=p),a.position=this._cssPosition,a.marginLeft=o?`0`:g,a.marginTop=m?`0`:this._topOffset,a.marginBottom=this._bottomOffset,a.marginRight=o?`0`:u,c.justifyContent=T,c.alignItems=m?`flex-start`:this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let a=this._overlayRef.overlayElement.style,c=this._overlayRef.hostElement,e=c.style;c.classList.remove(y4),e.justifyContent=e.alignItems=a.marginTop=a.marginBottom=a.marginLeft=a.marginRight=a.position=``,this._overlayRef=null,this._isDisposed=!0}};var B4=(()=>{class i{_injector=p$1(Z$2);global(){return D4()}flexibleConnectedTo(c){return w2(this._injector,c)}static ɵfac=function(e){return new(e||i)};static ɵprov=B$2({token:i,factory:i.ɵfac})}return i})();var O1=new D(`OVERLAY_DEFAULT_CONFIG`);function _2(i,a){i.get(Yt).load(A4);let c=i.get(R4),e=i.get(j$1),l=i.get(Qf),s=i.get(yn$1),t=i.get(oA),r=i.get(vn$1,null,{optional:!0})||i.get(st$1).createRenderer(null,null),o=new y2(a),m=i.get(O1,null,{optional:!0})?.usePopover??!0;o.direction=o.direction||t.value,!e.body||!(`showPopover`in e.body)?o.usePopover=!1:o.usePopover=a?.usePopover??m;let f=e.createElement(`div`),p=e.createElement(`div`);f.id=l.getId(`cdk-overlay-`),f.classList.add(`cdk-overlay-pane`),p.appendChild(f),o.usePopover&&(p.setAttribute(`popover`,`manual`),p.classList.add(`cdk-overlay-popover`));let d=o.usePopover?o.positionStrategy?.getPopoverInsertionPoint?.():null;return B1(d)?d.after(p):d?.type===`parent`?d.element.appendChild(p):c.getContainerElement().appendChild(p),new a1(new Z2(f,s,i),p,f,o,i.get(V),i.get(T4),e,i.get(ky),i.get(P4),a?.disableAnimations??i.get(hu,null,{optional:!0})===`NoopAnimations`,i.get(Oe$1),r)}var O4=(()=>{class i{scrollStrategies=p$1(N4);_positionBuilder=p$1(B4);_injector=p$1(Z$2);create(c){return _2(this._injector,c)}position(){return this._positionBuilder}static ɵfac=function(e){return new(e||i)};static ɵprov=B$2({token:i,factory:i.ɵfac})}return i})();var l3=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`}];var i3=new D(`cdk-connected-overlay-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=p$1(Z$2);return()=>b2(i)}});var D1=(()=>{class i{elementRef=p$1(pe$2);static ɵfac=function(e){return new(e||i)};static ɵdir=ye$1({type:i,selectors:[[``,`cdk-overlay-origin`,``],[``,`overlay-origin`,``],[``,`cdkOverlayOrigin`,``]],exportAs:[`cdkOverlayOrigin`]})}return i})();var F4=new D(`cdk-connected-overlay-default-config`);var s3=(()=>{class i{_dir=p$1(oA,{optional:!0});_injector=p$1(Z$2);_overlayRef;_templatePortal;_backdropSubscription=te.EMPTY;_attachSubscription=te.EMPTY;_detachSubscription=te.EMPTY;_positionSubscription=te.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=p$1(i3);_ngZone=p$1(V);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(c){this._offsetX=c,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(c){this._offsetY=c,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(c){typeof c!=`string`&&this._assignConfig(c)}backdropClick=new Ce;positionChange=new Ce;attach=new Ce;detach=new Ce;overlayKeydown=new Ce;overlayOutsideClick=new Ce;constructor(){let c=p$1(to),e=p$1(fo),l=p$1(F4,{optional:!0}),s=p$1(O1,{optional:!0});this.usePopover=s?.usePopover===!1?null:`global`,this._templatePortal=new r2(c,e),this.scrollStrategy=this._scrollStrategyFactory(),l&&this._assignConfig(l)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:`ltr`}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(c){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),c.origin&&this.open&&this._position.apply()),c.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=l3);let c=this._overlayRef=_2(this._injector,this._buildConfig());this._attachSubscription=c.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=c.detachments().subscribe(()=>this.detach.emit()),c.keydownEvents().subscribe(e=>{this.overlayKeydown.next(e),e.keyCode===27&&!this.disableClose&&!SD(e)&&(e.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(e=>{let l=this._getOriginElement(),s=ft$3(e);(!l||l!==s&&!l.contains(s))&&this.overlayOutsideClick.next(e)})}_buildConfig(){let c=this._position=this.positionStrategy||this._createPositionStrategy(),e=new y2({direction:this._dir||`ltr`,positionStrategy:c,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(e.height=this.height),(this.minWidth||this.minWidth===0)&&(e.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(e.minHeight=this.minHeight),this.backdropClass&&(e.backdropClass=this.backdropClass),this.panelClass&&(e.panelClass=this.panelClass),e}_updatePositionStrategy(c){let e=this.positions.map(l=>({originX:l.originX,originY:l.originY,overlayX:l.overlayX,overlayY:l.overlayY,offsetX:l.offsetX||this.offsetX,offsetY:l.offsetY||this.offsetY,panelClass:l.panelClass||void 0}));return c.setOrigin(this._getOrigin()).withPositions(e).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?`global`:this.usePopover)}_createPositionStrategy(){let c=w2(this._injector,this._getOrigin());return this._updatePositionStrategy(c),c}_getOrigin(){return this.origin instanceof D1?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof D1?this.origin.elementRef.nativeElement:this.origin instanceof pe$2?this.origin.nativeElement:typeof Element<`u`&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let c=this._overlayRef;c.getConfig().hasBackdrop=this.hasBackdrop,c.updateSize({width:this._getWidth()}),c.hasAttached()||c.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=c.backdropClick().subscribe(e=>this.backdropClick.emit(e)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(NI(()=>this.positionChange.observers.length>0)).subscribe(e=>{this._ngZone.run(()=>this.positionChange.emit(e)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(c){this.origin=c.origin??this.origin,this.positions=c.positions??this.positions,this.positionStrategy=c.positionStrategy??this.positionStrategy,this.offsetX=c.offsetX??this.offsetX,this.offsetY=c.offsetY??this.offsetY,this.width=c.width??this.width,this.height=c.height??this.height,this.minWidth=c.minWidth??this.minWidth,this.minHeight=c.minHeight??this.minHeight,this.backdropClass=c.backdropClass??this.backdropClass,this.panelClass=c.panelClass??this.panelClass,this.viewportMargin=c.viewportMargin??this.viewportMargin,this.scrollStrategy=c.scrollStrategy??this.scrollStrategy,this.disableClose=c.disableClose??this.disableClose,this.transformOriginSelector=c.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=c.hasBackdrop??this.hasBackdrop,this.lockPosition=c.lockPosition??this.lockPosition,this.flexibleDimensions=c.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=c.growAfterOpen??this.growAfterOpen,this.push=c.push??this.push,this.disposeOnNavigation=c.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=c.usePopover??this.usePopover,this.matchWidth=c.matchWidth??this.matchWidth}static ɵfac=function(e){return new(e||i)};static ɵdir=ye$1({type:i,selectors:[[``,`cdk-connected-overlay`,``],[``,`connected-overlay`,``],[``,`cdkConnectedOverlay`,``]],inputs:{origin:[0,`cdkConnectedOverlayOrigin`,`origin`],positions:[0,`cdkConnectedOverlayPositions`,`positions`],positionStrategy:[0,`cdkConnectedOverlayPositionStrategy`,`positionStrategy`],offsetX:[0,`cdkConnectedOverlayOffsetX`,`offsetX`],offsetY:[0,`cdkConnectedOverlayOffsetY`,`offsetY`],width:[0,`cdkConnectedOverlayWidth`,`width`],height:[0,`cdkConnectedOverlayHeight`,`height`],minWidth:[0,`cdkConnectedOverlayMinWidth`,`minWidth`],minHeight:[0,`cdkConnectedOverlayMinHeight`,`minHeight`],backdropClass:[0,`cdkConnectedOverlayBackdropClass`,`backdropClass`],panelClass:[0,`cdkConnectedOverlayPanelClass`,`panelClass`],viewportMargin:[0,`cdkConnectedOverlayViewportMargin`,`viewportMargin`],scrollStrategy:[0,`cdkConnectedOverlayScrollStrategy`,`scrollStrategy`],open:[0,`cdkConnectedOverlayOpen`,`open`],disableClose:[0,`cdkConnectedOverlayDisableClose`,`disableClose`],transformOriginSelector:[0,`cdkConnectedOverlayTransformOriginOn`,`transformOriginSelector`],hasBackdrop:[2,`cdkConnectedOverlayHasBackdrop`,`hasBackdrop`,Pe$1],lockPosition:[2,`cdkConnectedOverlayLockPosition`,`lockPosition`,Pe$1],flexibleDimensions:[2,`cdkConnectedOverlayFlexibleDimensions`,`flexibleDimensions`,Pe$1],growAfterOpen:[2,`cdkConnectedOverlayGrowAfterOpen`,`growAfterOpen`,Pe$1],push:[2,`cdkConnectedOverlayPush`,`push`,Pe$1],disposeOnNavigation:[2,`cdkConnectedOverlayDisposeOnNavigation`,`disposeOnNavigation`,c=>c===`url-change`||c===`pop-state`?c:Pe$1(c)],usePopover:[0,`cdkConnectedOverlayUsePopover`,`usePopover`],matchWidth:[2,`cdkConnectedOverlayMatchWidth`,`matchWidth`,Pe$1],_config:[0,`cdkConnectedOverlay`,`_config`]},outputs:{backdropClick:`backdropClick`,positionChange:`positionChange`,attach:`attach`,detach:`detach`,overlayKeydown:`overlayKeydown`,overlayOutsideClick:`overlayOutsideClick`},exportAs:[`cdkConnectedOverlay`],features:[ao]})}return i})();var F1=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=Te$1({type:i});static ɵinj=_e$1({providers:[O4],imports:[Ac,M4,k1,k1]})}return i})();var t3=20;var r3=new D(`mat-tooltip-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=p$1(Z$2);return()=>b2(i,{scrollThrottle:t3})}});var n3=new D(`mat-tooltip-default-options`,{providedIn:`root`,factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var E4=`tooltip-panel`;var o3={passive:!0};var f3=8;var m3=8;var p3=24;var d3=200;var h3=(()=>{class i{_elementRef=p$1(pe$2);_ngZone=p$1(V);_platform=p$1(Ae$1);_ariaDescriber=p$1(S9);_focusMonitor=p$1(Ec);_dir=p$1(oA);_injector=p$1(Z$2);_viewContainerRef=p$1(fo);_mediaMatcher=p$1(Sc);_document=p$1(j$1);_renderer=p$1(vn$1);_animationsDisabled=Do();_defaultOptions=p$1(n3,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position=`below`;_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=H4;_viewportMargin=8;_currentPosition;_cssClassPrefix=`mat-mdc`;_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(c){c!==this._position&&(this._position=c,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(c){this._positionAtOrigin=K9(c),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(c){let e=K9(c);this._disabled!==e&&(this._disabled=e,e?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(c){this._showDelay=Uf(c)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(c){this._hideDelay=Uf(c),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures=`auto`;get message(){return this._message}set message(c){let e=this._message;this._message=c!=null?String(c).trim():``,!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(e)}_message=``;get tooltipClass(){return this._tooltipClass}set tooltipClass(c){this._tooltipClass=c,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new U$1;_isDestroyed=!1;constructor(){let c=this._defaultOptions;c&&(this._showDelay=c.showDelay,this._hideDelay=c.hideDelay,c.position&&(this.position=c.position),c.positionAtOrigin&&(this.positionAtOrigin=c.positionAtOrigin),c.touchGestures&&(this.touchGestures=c.touchGestures),c.tooltipClass&&(this.tooltipClass=c.tooltipClass)),this._viewportMargin=f3}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(ko(this._destroyed)).subscribe(c=>{c?c===`keyboard`&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let c=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(e=>e()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(c,this.message,`tooltip`),this._focusMonitor.stopMonitoring(c)}show(c=this.showDelay,e){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let l=this._createOverlay(e);this._detach(),this._portal=this._portal||new S2(this._tooltipComponent,this._viewContainerRef);let s=this._tooltipInstance=l.attach(this._portal).instance;s._triggerElement=this._elementRef.nativeElement,s._mouseLeaveHideDelay=this._hideDelay,s.afterHidden().pipe(ko(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),s.show(c)}hide(c=this.hideDelay){let e=this._tooltipInstance;e&&(e.isVisible()?e.hide(c):(e._cancelPendingAnimations(),this._detach()))}toggle(c){this._isTooltipVisible()?this.hide():this.show(void 0,c)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(c){if(this._overlayRef){let t=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!c)&&t._origin instanceof pe$2)return this._overlayRef;this._detach()}let e=this._injector.get(Q).getAncestorScrollContainers(this._elementRef),l=`${this._cssClassPrefix}-${E4}`,s=w2(this._injector,this.positionAtOrigin?c||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(e).withPopoverLocation(`global`);return s.positionChanges.pipe(ko(this._destroyed)).subscribe(t=>{this._updateCurrentPositionClass(t.connectionPair),this._tooltipInstance&&t.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=_2(this._injector,{direction:this._dir,positionStrategy:s,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,l]:l,scrollStrategy:this._injector.get(r3)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(ko(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(ko(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(ko(this._destroyed)).subscribe(t=>{t.preventDefault(),t.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(ko(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(c){let e=c.getConfig().positionStrategy,l=this._getOrigin(),s=this._getOverlayPosition();e.withPositions([this._addOffset(R$1(R$1({},l.main),s.main)),this._addOffset(R$1(R$1({},l.fallback),s.fallback))])}_addOffset(c){let e=m3,l=!this._dir||this._dir.value==`ltr`;return c.originY===`top`?c.offsetY=-e:c.originY===`bottom`?c.offsetY=e:c.originX===`start`?c.offsetX=l?-e:e:c.originX===`end`&&(c.offsetX=l?e:-e),c}_getOrigin(){let c=!this._dir||this._dir.value==`ltr`,e=this.position,l;e==`above`||e==`below`?l={originX:`center`,originY:e==`above`?`top`:`bottom`}:e==`before`||e==`left`&&c||e==`right`&&!c?l={originX:`start`,originY:`center`}:(e==`after`||e==`right`&&c||e==`left`&&!c)&&(l={originX:`end`,originY:`center`});let{x:s,y:t}=this._invertPosition(l.originX,l.originY);return{main:l,fallback:{originX:s,originY:t}}}_getOverlayPosition(){let c=!this._dir||this._dir.value==`ltr`,e=this.position,l;e==`above`?l={overlayX:`center`,overlayY:`bottom`}:e==`below`?l={overlayX:`center`,overlayY:`top`}:e==`before`||e==`left`&&c||e==`right`&&!c?l={overlayX:`end`,overlayY:`center`}:(e==`after`||e==`right`&&c||e==`left`&&!c)&&(l={overlayX:`start`,overlayY:`center`});let{x:s,y:t}=this._invertPosition(l.overlayX,l.overlayY);return{main:l,fallback:{overlayX:s,overlayY:t}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),Fd(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(c){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=c instanceof Set?Array.from(c):c,this._tooltipInstance._markForCheck())}_invertPosition(c,e){return this.position===`above`||this.position===`below`?e===`top`?e=`bottom`:e===`bottom`&&(e=`top`):c===`end`?c=`start`:c===`start`&&(c=`end`),{x:c,y:e}}_updateCurrentPositionClass(c){let{overlayY:e,originX:l,originY:s}=c,t;if(e===`center`?this._dir&&this._dir.value===`rtl`?t=l===`end`?`left`:`right`:t=l===`start`?`left`:`right`:t=e===`bottom`&&s===`top`?`above`:`below`,t!==this._currentPosition){let r=this._overlayRef;if(r){let o=`${this._cssClassPrefix}-${E4}-`;r.removePanelClass(o+this._currentPosition),r.addPanelClass(o+t)}this._currentPosition=t}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!==`off`&&(this._disableNativeGesturesIfNecessary(),this._addListener(`touchstart`,c=>{let e=c.targetTouches?.[0],l=e?{x:e.clientX,y:e.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let s=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,l)},this._defaultOptions?.touchLongPressShowDelay??s)})):this._addListener(`mouseenter`,c=>{this._setupPointerExitEventsIfNeeded();let e;c.x!==void 0&&c.y!==void 0&&(e=c),this.show(void 0,e)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener(`mouseleave`,c=>{let e=c.relatedTarget;(!e||!this._overlayRef?.overlayElement.contains(e))&&this.hide()}),this._addListener(`wheel`,c=>{if(this._isTooltipVisible()){let e=this._document.elementFromPoint(c.clientX,c.clientY),l=this._elementRef.nativeElement;e!==l&&!l.contains(e)&&this.hide()}});else if(this.touchGestures!==`off`){this._disableNativeGesturesIfNecessary();let c=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener(`touchend`,c),this._addListener(`touchcancel`,c)}}}_addListener(c,e){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,c,e,o3))}_isTouchPlatform(){let c=this._defaultOptions?.detectHoverCapability;return typeof c==`function`?!c():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!c&&this._mediaMatcher.matchMedia(`(any-hover: none)`).matches:!1}_disableNativeGesturesIfNecessary(){let c=this.touchGestures;if(c!==`off`){let e=this._elementRef.nativeElement,l=e.style;(c===`on`||e.nodeName!==`INPUT`&&e.nodeName!==`TEXTAREA`)&&(l.userSelect=l.msUserSelect=l.webkitUserSelect=l.MozUserSelect=`none`),(c===`on`||!e.draggable)&&(l.webkitUserDrag=`none`),l.touchAction=`none`,l.webkitTapHighlightColor=`transparent`}}_syncAriaDescription(c){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,c,`tooltip`),this._isDestroyed||Fd({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,`tooltip`)}},{injector:this._injector}))}_overlayEventPredicate=c=>c.type===`keydown`?this._isTooltipVisible()&&c.keyCode===27&&!SD(c):!0;static ɵfac=function(e){return new(e||i)};static ɵdir=ye$1({type:i,selectors:[[``,`matTooltip`,``]],hostAttrs:[1,`mat-mdc-tooltip-trigger`],hostVars:2,hostBindings:function(e,l){e&2&&In$1(`mat-mdc-tooltip-disabled`,l.disabled)},inputs:{position:[0,`matTooltipPosition`,`position`],positionAtOrigin:[0,`matTooltipPositionAtOrigin`,`positionAtOrigin`],disabled:[0,`matTooltipDisabled`,`disabled`],showDelay:[0,`matTooltipShowDelay`,`showDelay`],hideDelay:[0,`matTooltipHideDelay`,`hideDelay`],touchGestures:[0,`matTooltipTouchGestures`,`touchGestures`],message:[0,`matTooltip`,`message`],tooltipClass:[0,`matTooltipClass`,`tooltipClass`]},exportAs:[`matTooltip`]})}return i})();var H4=(()=>{class i{_changeDetectorRef=p$1(ac);_elementRef=p$1(pe$2);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=Do();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new U$1;_showAnimation=`mat-mdc-tooltip-show`;_hideAnimation=`mat-mdc-tooltip-hide`;show(c){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},c)}hide(c){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},c)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:c}){(!c||!this._triggerElement.contains(c))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let c=this._elementRef.nativeElement.getBoundingClientRect();return c.height>p3&&c.width>=d3}_handleAnimationEnd({animationName:c}){(c===this._showAnimation||c===this._hideAnimation)&&this._finalizeAnimation(c===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(c){c?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(c){let e=this._tooltip.nativeElement,l=this._showAnimation,s=this._hideAnimation;if(e.classList.remove(c?s:l),e.classList.add(c?l:s),this._isVisible!==c&&(this._isVisible=c,this._changeDetectorRef.markForCheck()),c&&!this._animationsDisabled&&typeof getComputedStyle==`function`){let t=getComputedStyle(e);(t.getPropertyValue(`animation-duration`)===`0s`||t.getPropertyValue(`animation-name`)===`none`)&&(this._animationsDisabled=!0)}c&&this._onShow(),this._animationsDisabled&&(e.classList.add(`_mat-animation-noopable`),this._finalizeAnimation(c))}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let c=[`tooltip`];return Le$1({type:i,selectors:[[`mat-tooltip-component`]],viewQuery:function(l,s){if(l&1&&Vv(c,7),l&2){let t;eN(t=tN())&&(s._tooltip=t.first)}},hostAttrs:[`aria-hidden`,`true`],hostBindings:function(l,s){l&1&&Pv(`mouseleave`,function(r){return s._handleMouseLeave(r)})},decls:4,vars:5,consts:[[`tooltip`,``],[1,`mdc-tooltip`,`mat-mdc-tooltip`,3,`animationend`],[1,`mat-mdc-tooltip-surface`,`mdc-tooltip__surface`]],template:function(l,s){l&1&&(Dn$1(0,`div`,1,0),jv(`animationend`,function(r){return s._handleAnimationEnd(r)}),Dn$1(2,`div`,2),xN(3),En$1()()),l&2&&(Ei(s.tooltipClass),In$1(`mdc-tooltip--multiline`,s._isMultiline),pi(3),ey(s.message))},styles:[`.mat-mdc-tooltip {
  position: relative;
  transform: scale(0);
  display: inline-flex;
}
.mat-mdc-tooltip::before {
  content: "";
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  position: absolute;
}
.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {
  top: -8px;
}
.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {
  bottom: -8px;
}
.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {
  left: -8px;
}
.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {
  right: -8px;
}
.mat-mdc-tooltip._mat-animation-noopable {
  animation: none;
  transform: scale(1);
}

.mat-mdc-tooltip-surface {
  word-break: normal;
  overflow-wrap: anywhere;
  padding: 4px 8px;
  min-width: 40px;
  max-width: 200px;
  min-height: 24px;
  max-height: 40vh;
  box-sizing: border-box;
  overflow: hidden;
  text-align: center;
  will-change: transform, opacity;
  background-color: var(--%NS%mat-tooltip-container-color, var(--%NS%mat-sys-inverse-surface));
  color: var(--%NS%mat-tooltip-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-tooltip-container-shape, var(--%NS%mat-sys-corner-extra-small));
  font-family: var(--%NS%mat-tooltip-supporting-text-font, var(--%NS%mat-sys-body-small-font));
  font-size: var(--%NS%mat-tooltip-supporting-text-size, var(--%NS%mat-sys-body-small-size));
  font-weight: var(--%NS%mat-tooltip-supporting-text-weight, var(--%NS%mat-sys-body-small-weight));
  line-height: var(--%NS%mat-tooltip-supporting-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  letter-spacing: var(--%NS%mat-tooltip-supporting-text-tracking, var(--%NS%mat-sys-body-small-tracking));
}
.mat-mdc-tooltip-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: left;
}
[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: right;
}

.mat-mdc-tooltip-panel {
  line-height: normal;
}
.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {
  pointer-events: none;
}

@keyframes mat-mdc-tooltip-show {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes mat-mdc-tooltip-hide {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}
.mat-mdc-tooltip-show {
  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}

.mat-mdc-tooltip-hide {
  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
`],encapsulation:2})})()}return i})();var c8=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=Te$1({type:i});static ɵinj=_e$1({imports:[UM,F1,Ac,L2]})}return i})();var a8={prefix:`fas`,iconName:`trash`,icon:[448,512,[],`f1f8`,`M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z`]};var l8={prefix:`fas`,iconName:`ellipsis-vertical`,icon:[128,512,[`ellipsis-v`],`f142`,`M64 144a56 56 0 1 1 0-112 56 56 0 1 1 0 112zm0 224c30.9 0 56 25.1 56 56s-25.1 56-56 56-56-25.1-56-56 25.1-56 56-56zm56-112c0 30.9-25.1 56-56 56s-56-25.1-56-56 25.1-56 56-56 56 25.1 56 56z`]};var i8={prefix:`fas`,iconName:`address-card`,icon:[576,512,[62140,`contact-card`,`vcard`],`f2bb`,`M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l448 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm80 256l64 0c44.2 0 80 35.8 80 80 0 8.8-7.2 16-16 16L80 384c-8.8 0-16-7.2-16-16 0-44.2 35.8-80 80-80zm-24-96a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm240-48l112 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-112 0c-13.3 0-24-10.7-24-24s10.7-24 24-24zm0 96l112 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-112 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z`]};var s8={prefix:`fas`,iconName:`file`,icon:[384,512,[128196,128459,61462],`f15b`,`M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-277.5c0-17-6.7-33.3-18.7-45.3L258.7 18.7C246.7 6.7 230.5 0 213.5 0L64 0zM325.5 176L232 176c-13.3 0-24-10.7-24-24L208 58.5 325.5 176z`]};var t8={prefix:`fas`,iconName:`arrow-up`,icon:[384,512,[8593],`f062`,`M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z`]};var r8={prefix:`fas`,iconName:`check`,icon:[448,512,[10003,10004],`f00c`,`M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z`]};var n8={prefix:`fas`,iconName:`skull-crossbones`,icon:[448,512,[128369,9760],`f714`,`M384 144C384 64.5 312.4 0 224 0S64 64.5 64 144c0 47.1 25.1 88.9 64 115.2l0 28.8c0 17.7 14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-28.8c38.9-26.3 64-68.1 64-115.2zM160 128a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm96 32a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zM445.5 339.7c-6.8-16.3-25.5-24-41.8-17.2L224 397.3 44.3 322.5c-16.3-6.8-35 .9-41.8 17.2s.9 35 17.2 41.8L140.8 432 19.7 482.5C3.4 489.3-4.3 508 2.5 524.3s25.5 24 41.8 17.2L224 466.7 403.7 541.5c16.3 6.8 35-.9 41.8-17.2s-.9-35-17.2-41.8L307.2 432 428.3 381.5c16.3-6.8 24-25.5 17.2-41.8z`]};var o8={prefix:`fas`,iconName:`copy`,icon:[448,512,[],`f0c5`,`M192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-200.6c0-17.4-7.1-34.1-19.7-46.2L370.6 17.8C358.7 6.4 342.8 0 326.3 0L192 0zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-64 0 0 16-192 0 0-256 16 0 0-64-16 0z`]};function bt$1(a,u){return Object.entries(a).filter(([e])=>isNaN(Number(e))).find(([,e])=>e===u)?.[0]}function yt$1(a,u){return Object.entries(a).filter(([e])=>isNaN(Number(e))).map(([e,t])=>({labelTranslateKey:`${u}.${e.toLowerCase()}`,value:t}))}function _t$1(a){return a!=null}var se=new D(`MAT_OPTION_PARENT_COMPONENT`);var ce$1=new D(`MatOptgroup`);var le=class{source;isUserInput;constructor(u,e=!1){this.source=u,this.isUserInput=e}};var $=(()=>{class a{_element=p$1(pe$2);_changeDetectorRef=p$1(ac);_parent=p$1(se,{optional:!0});group=p$1(ce$1,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=p$1(Qf).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=Bt$2(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Ce;_text;_stateChanges=new U$1;constructor(){let e=p$1(Yt);e.load(jD),e.load(wc),this._signalDisableRipple=!!this._parent&&or(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let i=this._getHostElement();typeof i.focus==`function`&&i.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!SD(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new le(this,e))}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[`text`],t=[[[`mat-icon`]],`*`],i=[`mat-icon`,`*`];function c(s,h){if(s&1&&Rv(0,`mat-pseudo-checkbox`,1),s&2){let o=Qx();Ov(`disabled`,o.disabled)(`state`,o.selected?`checked`:`unchecked`)}}function m(s,h){if(s&1&&Rv(0,`mat-pseudo-checkbox`,3),s&2){let o=Qx();Ov(`disabled`,o.disabled)}}function y(s,h){if(s&1&&(Bs(0,`span`,4),xN(1),mf()),s&2){let o=Qx();pi(),gf(`(`,o.group.label,`)`)}}return Le$1({type:a,selectors:[[`mat-option`]],viewQuery:function(h,o){if(h&1&&Vv(e,7),h&2){let l;eN(l=tN())&&(o._text=l.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(h,o){h&1&&Pv(`click`,function(){return o._selectViaInteraction()})(`keydown`,function(p){return o._handleKeydown(p)}),h&2&&(ec(`id`,o.id),hr(`aria-selected`,o.selected)(`aria-disabled`,o.disabled.toString()),In$1(`mdc-list-item--selected`,o.selected)(`mat-mdc-option-multiple`,o.multiple)(`mat-mdc-option-active`,o.active)(`mdc-list-item--disabled`,o.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,Pe$1]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:i,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(h,o){h&1&&(gr(t),yi$1(0,c,1,2,`mat-pseudo-checkbox`,1),ut$3(1),Bs(2,`span`,2,0),ut$3(4,1),mf(),yi$1(5,m,1,1,`mat-pseudo-checkbox`,3),yi$1(6,y,2,1,`span`,4),Rv(7,`div`,5)),h&2&&(Di(o.multiple?0:-1),pi(5),Di(!o.multiple&&o.selected&&!o.hideSingleSelectionIndicator?5:-1),pi(),Di(o.group&&o.group._inert?6:-1),pi(),Ov(`matRippleTrigger`,o._getHostElement())(`matRippleDisabled`,o.disabled||o.disableRipple))},dependencies:[I$1,l7],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return a})();function ot(a,u,e){if(e.length){let t=u.toArray(),i=e.toArray(),c=0;for(let m=0;m<a+1;m++)t[m].group&&t[m].group===i[c]&&c++;return c}return 0}function rt(a,u,e,t){return a<e?a:a+u>e+t?Math.max(0,a-t+u):e}var de=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=Te$1({type:a});static ɵinj=_e$1({imports:[HD,R,$,Ac]})}return a})();var ut=new D(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let a=p$1(Z$2);return()=>b2(a)}});var gt=new D(`MAT_SELECT_CONFIG`);var ft$1=new D(`MatSelectTrigger`);var me$1=class{source;value;constructor(u,e){this.source=u,this.value=e}};var _n=(()=>{class a{_viewportRuler=p$1(t2);_changeDetectorRef=p$1(ac);_elementRef=p$1(pe$2);_dir=p$1(oA,{optional:!0});_idGenerator=p$1(Qf);_renderer=p$1(vn$1);_parentFormField=p$1(xt$1,{optional:!0});ngControl=p$1(E,{self:!0,optional:!0});_liveAnnouncer=p$1($M);_defaultOptions=p$1(gt,{optional:!0});_animationsDisabled=Do();_popoverLocation;_initialized=new U$1;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let i=this.panel.nativeElement,c=ot(e,this.options,this.optionGroups),m=t._getHostElement();e===0&&c===1?i.scrollTop=0:i.scrollTop=rt(m.offsetTop,m.offsetHeight,i.scrollTop,i.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new me$1(this,e)}_scrollStrategyFactory=p$1(ut);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new U$1;_errorStateTracker;stateChanges=new U$1;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=Bt$2(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(ie.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=bI(()=>{let e=this.options;return e?e.changes.pipe(ba$2(e),_p(()=>yI(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(_p(()=>this.optionSelectionChanges))});openedChange=new Ce;_openedStream=this.openedChange.pipe(Ln$1(e=>e),ge$2(()=>{}));_closedStream=this.openedChange.pipe(Ln$1(e=>!e),ge$2(()=>{}));selectionChange=new Ce;valueChange=new Ce;constructor(){let e=p$1(Xn$1),t=p$1(Lt$1,{optional:!0}),i=p$1($t$1,{optional:!0}),c=p$1(new dy(`tabindex`),{optional:!0}),m=p$1(O1,{optional:!0}),y=p$1(mn$1,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Ze$1(e,y||this.ngControl,i,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=c==null?0:parseInt(c)||0,this._popoverLocation=m?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new p(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(ko(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(ko(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(ba$2(null),ko(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let i=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?i.setAttribute(`aria-labelledby`,e):i.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(Nr(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(i),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,c=>{c.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),i=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,i=t===40||t===38||t===37||t===39,c=t===13||t===32,m=this._keyManager;if(!m.isTyping()&&c&&!SD(e)||(this.multiple||e.altKey)&&i)e.preventDefault(),this.open();else if(!this.multiple){let y=this.selected;m.onKeydown(e);let s=this.selected;s&&y!==s&&this._liveAnnouncer.announce(s.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,i=e.keyCode,c=i===40||i===38,m=t.isTyping();if(c&&e.altKey)e.preventDefault(),this.close();else if(!m&&(i===13||i===32)&&t.activeItem&&!SD(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!m&&this._multiple&&i===65&&e.ctrlKey){e.preventDefault();let y=this.options.some(s=>!s.disabled&&!s.selected);this.options.forEach(s=>{s.disabled||(y?s.select():s.deselect())})}else{let y=t.activeItemIndex;t.onKeydown(e),this._multiple&&c&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==y&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!SD(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(i=>{if(this._selectionModel.isSelected(i))return!1;try{return(i.value!=null||this.canSelectNullableOptions)&&this._compareWith(i.value,e)}catch(c){return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof D1?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new Zf(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=yI(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(ko(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),yI(...this.options.map(t=>t._stateChanges)).pipe(ko(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let i=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(i!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),i!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,i)=>this.sortComparator?this.sortComparator(t,i,e):e.indexOf(t)-e.indexOf(i)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(i=>i.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=ft$3(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],i=[[[`mat-select-trigger`]],`*`],c=[`mat-select-trigger`,`*`];function m(l,p){if(l&1&&(Bs(0,`span`,4),xN(1),mf()),l&2){let n=Qx();pi(),ey(n.placeholder)}}function y(l,p){l&1&&ut$3(0)}function s(l,p){if(l&1&&(Bs(0,`span`,11),xN(1),mf()),l&2){let n=Qx(2);pi(),ey(n.triggerValue)}}function h(l,p){if(l&1&&(Bs(0,`span`,5),yi$1(1,y,1,0)(2,s,2,1,`span`,11),mf()),l&2){let n=Qx();pi(),Di(n.customTrigger?1:2)}}function o(l,p){if(l&1){let n=Zx();Bs(0,`div`,12,1),Pv(`keydown`,function(g){ih(n);let ct=Qx();return ah(ct._handleKeydown(g))}),ut$3(2,1),mf()}if(l&2){let n=Qx();Ei(n.panelClass),In$1(`mat-select-panel-animations-enabled`,!n._animationsDisabled)(`mat-primary`,n._parentFormField?.color===`primary`)(`mat-accent`,n._parentFormField?.color===`accent`)(`mat-warn`,n._parentFormField?.color===`warn`)(`mat-undefined`,!n._parentFormField?.color),hr(`id`,n.id+`-panel`)(`aria-multiselectable`,n.multiple)(`aria-label`,n.ariaLabel||null)(`aria-labelledby`,n._getPanelAriaLabelledby())}}return Le$1({type:a,selectors:[[`mat-select`]],contentQueries:function(p,n,d){if(p&1&&Bv(d,ft$1,5)(d,$,5)(d,ce$1,5),p&2){let g;eN(g=tN())&&(n.customTrigger=g.first),eN(g=tN())&&(n.options=g),eN(g=tN())&&(n.optionGroups=g)}},viewQuery:function(p,n){if(p&1&&Vv(e,5)(t,5)(s3,5),p&2){let d;eN(d=tN())&&(n.trigger=d.first),eN(d=tN())&&(n.panel=d.first),eN(d=tN())&&(n._overlayDir=d.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(p,n){p&1&&Pv(`keydown`,function(g){return n._handleKeydown(g)})(`focus`,function(){return n._onFocus()})(`blur`,function(){return n._onBlur()}),p&2&&(hr(`id`,n.id)(`tabindex`,n.disabled?-1:n.tabIndex)(`aria-controls`,n.panelOpen?n.id+`-panel`:null)(`aria-expanded`,n.panelOpen)(`aria-label`,n.ariaLabel||null)(`aria-required`,n.required.toString())(`aria-disabled`,n.disabled.toString())(`aria-invalid`,n.errorState)(`aria-activedescendant`,n._getAriaActiveDescendant()),In$1(`mat-mdc-select-disabled`,n.disabled)(`mat-mdc-select-invalid`,n.errorState)(`mat-mdc-select-required`,n.required)(`mat-mdc-select-empty`,n.empty)(`mat-mdc-select-multiple`,n.multiple)(`mat-select-open`,n.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,Pe$1],disableRipple:[2,`disableRipple`,`disableRipple`,Pe$1],tabIndex:[2,`tabIndex`,`tabIndex`,l=>l==null?0:wi(l)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,Pe$1],placeholder:`placeholder`,required:[2,`required`,`required`,Pe$1],multiple:[2,`multiple`,`multiple`,Pe$1],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,Pe$1],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,wi],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,Pe$1]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[iy([{provide:bt$3,useExisting:a},{provide:se,useExisting:a}]),ao],ngContentSelectors:c,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(p,n){if(p&1&&(gr(i),Bs(0,`div`,2,0),Pv(`click`,function(){return n.open()}),Bs(3,`div`,3),yi$1(4,m,2,1,`span`,4)(5,h,3,1,`span`,5),mf(),Bs(6,`div`,6)(7,`div`,7),yh(),Bs(8,`svg`,8),Rv(9,`path`,9),mf()()()(),_v(10,o,3,16,`ng-template`,10),Pv(`detach`,function(){return n.close()})(`backdropClick`,function(){return n.close()})(`overlayKeydown`,function(g){return n._handleOverlayKeydown(g)})),p&2){let d=rN(1);pi(3),hr(`id`,n._valueId),pi(),Di(n.empty?4:5),pi(6),Ov(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,n._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,n._scrollStrategy)(`cdkConnectedOverlayOrigin`,n._preferredOverlayOrigin||d)(`cdkConnectedOverlayPositions`,n._positions)(`cdkConnectedOverlayWidth`,n._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,n._popoverLocation)}},dependencies:[D1,s3],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return a})();var vn=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=Te$1({type:a});static ɵinj=_e$1({imports:[F1,de,Ac,L2,Yn$1,de]})}return a})();var zt=new D(`MAT_MENU_PANEL`);var Xe=(()=>{class a{_isAnchor;_elementRef=p$1(pe$2);_document=p$1(j$1);_focusMonitor=p$1(Ec);_parentMenu=p$1(zt,{optional:!0});_changeDetectorRef=p$1(ac);role=`menuitem`;disabled=!1;disabledInteractive=!1;disableRipple=!1;_hovered=new U$1;_focused=new U$1;_highlighted=!1;_triggersSubmenu=!1;constructor(){p$1(Yt).load(jD),this._parentMenu?.addItem?.(this),this._isAnchor=this._elementRef.nativeElement.tagName===`A`}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled&&!this.disabledInteractive?`-1`:`0`}_getAriaDisabled(){return this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabled(){return this.disabledInteractive||!this.disabled?null:!0}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll(`mat-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp`);for(let n=0;n<t.length;n++)t[n].remove();return e.textContent?.trim()||``}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[[[`mat-icon`],[``,`matMenuItemIcon`,``]],`*`],t=[`mat-icon, [matMenuItemIcon]`,`*`];function n(i,r){i&1&&(yh(),Bs(0,`svg`,2),Rv(1,`polygon`,3),mf())}return Le$1({type:a,selectors:[[``,`mat-menu-item`,``]],hostAttrs:[1,`mat-mdc-menu-item`,`mat-focus-indicator`],hostVars:12,hostBindings:function(r,o){r&1&&Pv(`click`,function(m){return o._checkDisabled(m)})(`mouseenter`,function(){return o._handleMouseEnter()}),r&2&&(hr(`role`,o.role)(`tabindex`,o._getTabIndex())(`aria-disabled`,o._getAriaDisabled())(`disabled`,o._getDisabled()),In$1(`mat-mdc-menu-item-highlighted`,o._highlighted)(`mat-mdc-menu-item-submenu-trigger`,o._triggersSubmenu)(`mat-mdc-menu-item-disabled`,o.disabled)(`mat-mdc-menu-item-disabled-interactive`,o.disabledInteractive))},inputs:{role:`role`,disabled:[2,`disabled`,`disabled`,Pe$1],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Pe$1],disableRipple:[2,`disableRipple`,`disableRipple`,Pe$1]},exportAs:[`matMenuItem`],ngContentSelectors:t,decls:5,vars:3,consts:[[1,`mat-mdc-menu-item-text`],[`matRipple`,``,1,`mat-mdc-menu-ripple`,3,`matRippleDisabled`,`matRippleTrigger`],[`viewBox`,`0 0 5 10`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-menu-submenu-icon`],[`points`,`0,0 5,5 0,10`]],template:function(r,o){r&1&&(gr(e),ut$3(0),Bs(1,`span`,0),ut$3(2,1),mf(),Rv(3,`div`,1),yi$1(4,n,2,0,`svg`,2)),r&2&&(pi(3),Ov(`matRippleDisabled`,o.disableRipple||o.disabled)(`matRippleTrigger`,o._getHostElement()),pi(),Di(o._triggersSubmenu?4:-1))},dependencies:[l7],encapsulation:2})})()}return a})();var _a$1=new D(`MatMenuContent`);var ba$1=(()=>{class a{_template=p$1(to);_appRef=p$1(yn$1);_injector=p$1(Z$2);_viewContainerRef=p$1(fo);_document=p$1(j$1);_changeDetectorRef=p$1(ac);_portal;_outlet;_attached=new U$1;attach(e={}){this._portal||(this._portal=new r2(this._template,this._viewContainerRef)),this.detach(),this._outlet||(this._outlet=new Z2(this._document.createElement(`div`),this._appRef,this._injector));let t=this._template.elementRef.nativeElement;t.parentNode.insertBefore(this._outlet.outletElement,t),this._changeDetectorRef.markForCheck(),this._portal.attach(this._outlet,e),this._attached.next()}detach(){this._portal?.isAttached&&this._portal.detach()}ngOnDestroy(){this.detach(),this._outlet?.dispose()}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[`ng-template`,`matMenuContent`,``]],features:[iy([{provide:_a$1,useExisting:a}])]})}return a})();var ri=new D(`mat-menu-default-options`,{providedIn:`root`,factory:()=>({overlapTrigger:!1,xPosition:`after`,yPosition:`below`,backdropClass:`cdk-overlay-transparent-backdrop`})});var At=`_mat-menu-enter`;var ft=`_mat-menu-exit`;var Ee=(()=>{class a{_elementRef=p$1(pe$2);_changeDetectorRef=p$1(ac);_injector=p$1(Z$2);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=Do();_allItems;_directDescendantItems=new cr;_classList={};_panelAnimationState=`void`;_animationDone=new U$1;_isAnimating=Bt$2(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;get panelClass(){return this._previousPanelClass}set panelClass(e){let t=this._previousPanelClass,n=R$1({},this._classList);t&&t.length&&t.split(` `).forEach(i=>{n[i]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(` `).forEach(i=>{n[i]=!0}),this._elementRef.nativeElement.className=``),this._classList=n}_previousPanelClass=``;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new Ce;close=this.closed;panelId=p$1(Qf).getId(`mat-menu-panel-`);constructor(){let e=p$1(ri);this.overlayPanelClass=e.overlayPanelClass||``,this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new Kf(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd().skipPredicate(e=>e.disabled&&!e.disabledInteractive),this._keyManager.tabOut.subscribe(()=>this.closed.emit(`tab`)),this._directDescendantItems.changes.pipe(ba$2(this._directDescendantItems),_p(e=>yI(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState===`enter`&&t.activeItem?._hasFocus()){let n=e.toArray(),i=Math.max(0,Math.min(n.length-1,t.activeItemIndex||0));n[i]&&!n[i].disabled?t.setActiveItem(i):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(ba$2(this._directDescendantItems),_p(t=>yI(...t.map(n=>n._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,n=this._keyManager;switch(t){case 27:SD(e)||(e.preventDefault(),this.closed.emit(`keydown`));break;case 37:this.parentMenu&&this.direction===`ltr`&&this.closed.emit(`keydown`);break;case 39:this.parentMenu&&this.direction===`rtl`&&this.closed.emit(`keydown`);break;default:(t===38||t===40)&&n.setFocusOrigin(`keyboard`),n.onKeydown(e);return}}focusFirstItem(e=`program`){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=Fd(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let n=this._keyManager;n.setFocusOrigin(e).setFirstItemActive(),!n.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=se$3(R$1({},this._classList),{"mat-menu-before":e===`before`,"mat-menu-after":e===`after`,"mat-menu-above":t===`above`,"mat-menu-below":t===`below`}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===ft;(t||e===At)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?`void`:`enter`),this._isAnimating.set(!1))}_onAnimationStart(e){(e===At||e===ft)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?`enter`:`void`,e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(ft),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?At:ft)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(ba$2(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest(`[role="menu"]`)),e}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[`*`];function t(n,i){if(n&1){let r=Zx();Dn$1(0,`div`,0),jv(`click`,function(){ih(r);let s=Qx();return ah(s.closed.emit(`click`))})(`animationstart`,function(s){ih(r);let m=Qx();return ah(m._onAnimationStart(s.animationName))})(`animationend`,function(s){ih(r);let m=Qx();return ah(m._onAnimationDone(s.animationName))})(`animationcancel`,function(s){ih(r);let m=Qx();return ah(m._onAnimationDone(s.animationName))}),Dn$1(1,`div`,1),ut$3(2),En$1()()}if(n&2){let r=Qx();Ei(r._classList),In$1(`mat-menu-panel-animations-disabled`,r._animationsDisabled)(`mat-menu-panel-exit-animation`,r._panelAnimationState===`void`)(`mat-menu-panel-animating`,r._isAnimating()),ec(`id`,r.panelId),hr(`aria-label`,r.ariaLabel||null)(`aria-labelledby`,r.ariaLabelledby||null)(`aria-describedby`,r.ariaDescribedby||null)}}return Le$1({type:a,selectors:[[`mat-menu`]],contentQueries:function(i,r,o){if(i&1&&Bv(o,_a$1,5)(o,Xe,5)(o,Xe,4),i&2){let s;eN(s=tN())&&(r.lazyContent=s.first),eN(s=tN())&&(r._allItems=s),eN(s=tN())&&(r.items=s)}},viewQuery:function(i,r){if(i&1&&Vv(to,5),i&2){let o;eN(o=tN())&&(r.templateRef=o.first)}},hostVars:3,hostBindings:function(i,r){i&2&&hr(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null)},inputs:{backdropClass:`backdropClass`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],xPosition:`xPosition`,yPosition:`yPosition`,overlapTrigger:[2,`overlapTrigger`,`overlapTrigger`,Pe$1],hasBackdrop:[2,`hasBackdrop`,`hasBackdrop`,n=>n==null?null:Pe$1(n)],panelClass:[0,`class`,`panelClass`],classList:`classList`},outputs:{closed:`closed`,close:`close`},exportAs:[`matMenu`],features:[iy([{provide:zt,useExisting:a}])],ngContentSelectors:e,decls:1,vars:0,consts:[[`tabindex`,`-1`,`role`,`menu`,1,`mat-mdc-menu-panel`,3,`click`,`animationstart`,`animationend`,`animationcancel`,`id`],[1,`mat-mdc-menu-content`]],template:function(i,r){i&1&&(gr(),Iv(0,t,3,12,`ng-template`))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--%NS%mat-menu-item-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-menu-item-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-menu-item-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-menu-item-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-menu-item-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--%NS%mat-menu-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-menu-container-color, var(--%NS%mat-sys-surface-container));
  box-shadow: var(--%NS%mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--%NS%mat-menu-divider-color, var(--%NS%mat-sys-surface-variant));
  margin-bottom: var(--%NS%mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--%NS%mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--%NS%mat-menu-item-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--%NS%mat-menu-item-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--%NS%mat-menu-item-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled], .mat-mdc-menu-item.mat-mdc-menu-item-disabled {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after, .mat-mdc-menu-item.mat-mdc-menu-item-disabled::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--%NS%mat-menu-item-spacing, 12px);
  height: var(--%NS%mat-menu-item-icon-size, 24px);
  width: var(--%NS%mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--%NS%mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--%NS%mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--%NS%mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--%NS%mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--%NS%mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--%NS%mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2})})()}return a})();var oi=new D(`mat-menu-scroll-strategy`,{providedIn:`root`,factory:()=>{let a=p$1(Z$2);return()=>b2(a)}});var Oe=/* @__PURE__ */ new WeakMap;var si=(()=>{class a{_canHaveBackdrop;_element=p$1(pe$2);_viewContainerRef=p$1(fo);_menuItemInstance=p$1(Xe,{optional:!0,self:!0});_dir=p$1(oA,{optional:!0});_focusMonitor=p$1(Ec);_ngZone=p$1(V);_injector=p$1(Z$2);_scrollStrategy=p$1(oi);_changeDetectorRef=p$1(ac);_animationsDisabled=Do();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=te.EMPTY;_menuCloseSubscription=te.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e?(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t===`click`||t===`tab`)&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})):this._destroyMenu(),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=p$1(zt,{optional:!0});this._parentMaterialMenu=t instanceof Ee?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&Oe.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let n=Oe.get(t);Oe.set(t,this),n&&n!==this&&n._closeMenu();let i=this._createOverlay(t),r=i.getConfig(),o=r.positionStrategy;this._setPosition(t,o),this._canHaveBackdrop?r.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:r.hasBackdrop=t.hasBackdrop??!1,i.hasAttached()||(i.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||`program`),this._setIsMenuOpen(!0),t instanceof Ee&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(ko(t.close)).subscribe(()=>{o.withLockedPosition(!1).reapplyLastPosition(),o.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,n=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),n instanceof Ee&&this._ownsMenu(n)?(this._pendingRemoval=n._animationDone.pipe(Nr(1)).subscribe(()=>{t.detach(),Oe.has(n)||n.lazyContent?.detach()}),n._setIsOpen(!1)):(t.detach(),n?.lazyContent?.detach()),n&&this._ownsMenu(n)&&Oe.delete(n),this.restoreFocus&&(e===`keydown`||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=_2(this._injector,t),this._overlayRef.keydownEvents().subscribe(n=>{this._menu instanceof Ee&&this._menu._handleKeydown(n)})}return this._overlayRef}_getOverlayConfig(e){return new y2({positionStrategy:w2(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(`.mat-menu-panel, .mat-mdc-menu-panel`),backdropClass:e.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||`ltr`,disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(n=>{this._ngZone.run(()=>{let i=n.connectionPair.overlayX===`start`?`after`:`before`,r=n.connectionPair.overlayY===`top`?`below`:`above`;e.setPositionClasses(i,r)})})}_setPosition(e,t){let[n,i]=e.xPosition===`before`?[`end`,`start`]:[`start`,`end`],[r,o]=e.yPosition===`above`?[`bottom`,`top`]:[`top`,`bottom`],[s,m]=[r,o],[c,_]=[n,i],y=0;if(this._triggersSubmenu()){if(_=n=e.xPosition===`before`?`start`:`end`,i=c=n===`end`?`start`:`end`,this._parentMaterialMenu){if(this._parentInnerPadding==null){let R=this._parentMaterialMenu.items.first;this._parentInnerPadding=R?R._getHostElement().offsetTop:0}y=r===`bottom`?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(s=r===`top`?`bottom`:`top`,m=o===`top`?`bottom`:`top`);t.withPositions([{originX:n,originY:s,overlayX:c,overlayY:r,offsetY:y},{originX:i,originY:s,overlayX:_,overlayY:r,offsetY:y},{originX:n,originY:m,overlayX:c,overlayY:o,offsetY:-y},{originX:i,originY:m,overlayX:_,overlayY:o,offsetY:-y}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),n=this._parentMaterialMenu?this._parentMaterialMenu.closed:nl(),i=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(Ln$1(r=>this._menuOpen&&r!==this._menuItemInstance)):nl();return yI(e,n,i,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new r2(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return Oe.get(e)===this}_triggerIsAriaDisabled(){return Pe$1(this._element.nativeElement.getAttribute(`aria-disabled`))}static ɵfac=function(t){sC()};static ɵdir=ye$1({type:a})}return a})();var ya$1=(()=>{class a extends si{_cleanupTouchstart;_hoverSubscription=te.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new Ce;onMenuOpen=this.menuOpened;menuClosed=new Ce;onMenuClose=this.menuClosed;constructor(){super(!0);let e=p$1(vn$1);this._cleanupTouchstart=e.listen(this._element.nativeElement,`touchstart`,t=>{Li(t)||(this._openedBy=`touch`)},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){Fi(e)||(this._openedBy=e.button===0?`mouse`:void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy=`keyboard`),this.triggersSubmenu()&&(t===39&&this.dir===`ltr`||t===37&&this.dir===`rtl`)&&(this._openedBy=`keyboard`,this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!==`void`&&(this._openedBy=`mouse`,this._openMenu(!1))}))}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[``,`mat-menu-trigger-for`,``],[``,`matMenuTriggerFor`,``]],hostAttrs:[1,`mat-mdc-menu-trigger`],hostVars:3,hostBindings:function(t,n){t&1&&Pv(`click`,function(r){return n._handleClick(r)})(`mousedown`,function(r){return n._handleMousedown(r)})(`keydown`,function(r){return n._handleKeydown(r)}),t&2&&hr(`aria-haspopup`,n.menu?`menu`:null)(`aria-expanded`,n.menuOpen)(`aria-controls`,n.menuOpen?n.menu?.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,`mat-menu-trigger-for`,`_deprecatedMatMenuTriggerFor`],menu:[0,`matMenuTriggerFor`,`menu`],menuData:[0,`matMenuTriggerData`,`menuData`],restoreFocus:[0,`matMenuTriggerRestoreFocus`,`restoreFocus`]},outputs:{menuOpened:`menuOpened`,onMenuOpen:`onMenuOpen`,menuClosed:`menuClosed`,onMenuClose:`onMenuClose`},exportAs:[`matMenuTrigger`],features:[pr]})}return a})();var va$1=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=Te$1({type:a});static ɵinj=_e$1({imports:[HD,F1,Ac,L2]})}return a})();var Bt=(()=>{class a{changes=new U$1;itemsPerPageLabel=`Items per page:`;nextPageLabel=`Next page`;previousPageLabel=`Previous page`;firstPageLabel=`First page`;lastPageLabel=`Last page`;getRangeLabel=(e,t,n)=>{if(n==0||t==0)return`0 of ${n}`;n=Math.max(n,0);let i=e*t,r=i<n?Math.min(i+t,n):i+t;return`${i+1} \u2013 ${r} of ${n}`};static ɵfac=function(t){return new(t||a)};static ɵprov=B$2({token:a,factory:a.ɵfac})}return a})();var ci=50;var di=new D(`MAT_PAGINATOR_DEFAULT_OPTIONS`);var Fe=(()=>{class a{_intl=p$1(Bt);_changeDetectorRef=p$1(ac);_formFieldAppearance;_pageSizeLabelId=p$1(Qf).getId(`mat-paginator-page-size-label-`);_intlChanges;_isInitialized=!1;_initializedStream=new To(1);color;get pageIndex(){return this._pageIndex}set pageIndex(e){this._pageIndex=Math.max(e||0,0),this._changeDetectorRef.markForCheck()}_pageIndex=0;get length(){return this._length}set length(e){this._length=e||0,this._changeDetectorRef.markForCheck()}_length=0;get pageSize(){return this._pageSize}set pageSize(e){this._pageSize=Math.max(e||0,0),this._updateDisplayedPageSizeOptions()}_pageSize;get pageSizeOptions(){return this._pageSizeOptions}set pageSizeOptions(e){this._pageSizeOptions=(e||[]).map(t=>wi(t,0)),this._updateDisplayedPageSizeOptions()}_pageSizeOptions=[];hidePageSize=!1;showFirstLastButtons=!1;selectConfig={};disabled=!1;page=new Ce;_displayedPageSizeOptions;initialized=this._initializedStream;constructor(){let e=this._intl,t=p$1(di,{optional:!0});if(this._intlChanges=e.changes.subscribe(()=>this._changeDetectorRef.markForCheck()),t){let{pageSize:n,pageSizeOptions:i,hidePageSize:r,showFirstLastButtons:o}=t;n!=null&&(this._pageSize=n),i!=null&&(this._pageSizeOptions=i),r!=null&&(this.hidePageSize=r),o!=null&&(this.showFirstLastButtons=o)}this._formFieldAppearance=t?.formFieldAppearance||`outline`}ngOnInit(){this._isInitialized=!0,this._updateDisplayedPageSizeOptions(),this._initializedStream.next()}ngOnDestroy(){this._initializedStream.complete(),this._intlChanges.unsubscribe()}nextPage(){this.hasNextPage()&&this._navigate(this.pageIndex+1)}previousPage(){this.hasPreviousPage()&&this._navigate(this.pageIndex-1)}firstPage(){this.hasPreviousPage()&&this._navigate(0)}lastPage(){this.hasNextPage()&&this._navigate(this.getNumberOfPages()-1)}hasPreviousPage(){return this.pageIndex>=1&&this.pageSize!=0}hasNextPage(){let e=this.getNumberOfPages()-1;return this.pageIndex<e&&this.pageSize!=0}getNumberOfPages(){return this.pageSize?Math.ceil(this.length/this.pageSize):0}_changePageSize(e){let t=this.pageIndex*this.pageSize,n=this.pageIndex;this.pageIndex=Math.floor(t/e)||0,this.pageSize=e,this._emitPageEvent(n)}_nextButtonsDisabled(){return this.disabled||!this.hasNextPage()}_previousButtonsDisabled(){return this.disabled||!this.hasPreviousPage()}_updateDisplayedPageSizeOptions(){this._isInitialized&&(this.pageSize||(this._pageSize=this.pageSizeOptions.length!=0?this.pageSizeOptions[0]:ci),this._displayedPageSizeOptions=this.pageSizeOptions.slice(),this._displayedPageSizeOptions.indexOf(this.pageSize)===-1&&this._displayedPageSizeOptions.push(this.pageSize),this._displayedPageSizeOptions.sort((e,t)=>e-t),this._changeDetectorRef.markForCheck())}_emitPageEvent(e){this.page.emit({previousPageIndex:e,pageIndex:this.pageIndex,pageSize:this.pageSize,length:this.length})}_navigate(e){let t=this.pageIndex;e!==t&&(this.pageIndex=e,this._emitPageEvent(t))}_buttonClicked(e,t){t||this._navigate(e)}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){function e(s,m){if(s&1&&(Bs(0,`mat-option`,17),xN(1),mf()),s&2){let c=m.$implicit;Ov(`value`,c),pi(),gf(` `,c,` `)}}function t(s,m){if(s&1){let c=Zx();Bs(0,`mat-form-field`,14)(1,`mat-select`,16,0),Pv(`selectionChange`,function(y){ih(c);let R=Qx(2);return ah(R._changePageSize(y.value))}),$x(3,e,2,2,`mat-option`,17,Hx),mf(),Bs(5,`div`,18),Pv(`click`,function(){ih(c);let y=rN(2);return ah(y.open())}),mf()()}if(s&2){let c=Qx(2);Ov(`appearance`,c._formFieldAppearance)(`color`,c.color),pi(),Ov(`value`,c.pageSize)(`disabled`,c.disabled),kv(`aria-labelledby`,c._pageSizeLabelId),Ov(`panelClass`,c.selectConfig.panelClass||``)(`disableOptionCentering`,c.selectConfig.disableOptionCentering),pi(2),Ux(c._displayedPageSizeOptions)}}function n(s,m){if(s&1&&(Bs(0,`div`,15),xN(1),mf()),s&2){let c=Qx(2);pi(),ey(c.pageSize)}}function i(s,m){if(s&1&&(Bs(0,`div`,3)(1,`div`,13),xN(2),mf(),yi$1(3,t,6,7,`mat-form-field`,14),yi$1(4,n,2,1,`div`,15),mf()),s&2){let c=Qx();pi(),hr(`id`,c._pageSizeLabelId),pi(),gf(` `,c._intl.itemsPerPageLabel,` `),pi(),Di(c._displayedPageSizeOptions.length>1?3:-1),pi(),Di(c._displayedPageSizeOptions.length<=1?4:-1)}}function r(s,m){if(s&1){let c=Zx();Bs(0,`button`,19),Pv(`click`,function(){ih(c);let y=Qx();return ah(y._buttonClicked(0,y._previousButtonsDisabled()))}),yh(),Bs(1,`svg`,8),Rv(2,`path`,20),mf()()}if(s&2){let c=Qx();Ov(`matTooltip`,c._intl.firstPageLabel)(`matTooltipDisabled`,c._previousButtonsDisabled())(`disabled`,c._previousButtonsDisabled())(`tabindex`,c._previousButtonsDisabled()?-1:null),hr(`aria-label`,c._intl.firstPageLabel)}}function o(s,m){if(s&1){let c=Zx();Bs(0,`button`,21),Pv(`click`,function(){ih(c);let y=Qx();return ah(y._buttonClicked(y.getNumberOfPages()-1,y._nextButtonsDisabled()))}),yh(),Bs(1,`svg`,8),Rv(2,`path`,22),mf()()}if(s&2){let c=Qx();Ov(`matTooltip`,c._intl.lastPageLabel)(`matTooltipDisabled`,c._nextButtonsDisabled())(`disabled`,c._nextButtonsDisabled())(`tabindex`,c._nextButtonsDisabled()?-1:null),hr(`aria-label`,c._intl.lastPageLabel)}}return Le$1({type:a,selectors:[[`mat-paginator`]],hostAttrs:[`role`,`group`,1,`mat-mdc-paginator`],inputs:{color:`color`,pageIndex:[2,`pageIndex`,`pageIndex`,wi],length:[2,`length`,`length`,wi],pageSize:[2,`pageSize`,`pageSize`,wi],pageSizeOptions:`pageSizeOptions`,hidePageSize:[2,`hidePageSize`,`hidePageSize`,Pe$1],showFirstLastButtons:[2,`showFirstLastButtons`,`showFirstLastButtons`,Pe$1],selectConfig:`selectConfig`,disabled:[2,`disabled`,`disabled`,Pe$1]},outputs:{page:`page`},exportAs:[`matPaginator`],decls:14,vars:14,consts:[[`selectRef`,``],[1,`mat-mdc-paginator-outer-container`],[1,`mat-mdc-paginator-container`],[1,`mat-mdc-paginator-page-size`],[1,`mat-mdc-paginator-range-actions`],[`aria-atomic`,`true`,`aria-live`,`polite`,`role`,`status`,1,`mat-mdc-paginator-range-label`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-first`,3,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-previous`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`viewBox`,`0 0 24 24`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-paginator-icon`],[`d`,`M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-next`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`d`,`M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-last`,3,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`aria-hidden`,`true`,1,`mat-mdc-paginator-page-size-label`],[1,`mat-mdc-paginator-page-size-select`,3,`appearance`,`color`],[1,`mat-mdc-paginator-page-size-value`],[`hideSingleSelectionIndicator`,``,3,`selectionChange`,`value`,`disabled`,`aria-labelledby`,`panelClass`,`disableOptionCentering`],[3,`value`],[1,`mat-mdc-paginator-touch-target`,3,`click`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-first`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`d`,`M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-last`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`d`,`M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z`]],template:function(m,c){m&1&&(Bs(0,`div`,1)(1,`div`,2),yi$1(2,i,5,4,`div`,3),Bs(3,`div`,4)(4,`div`,5),xN(5),mf(),yi$1(6,r,3,5,`button`,6),Bs(7,`button`,7),Pv(`click`,function(){return c._buttonClicked(c.pageIndex-1,c._previousButtonsDisabled())}),yh(),Bs(8,`svg`,8),Rv(9,`path`,9),mf()(),Dh(),Bs(10,`button`,10),Pv(`click`,function(){return c._buttonClicked(c.pageIndex+1,c._nextButtonsDisabled())}),yh(),Bs(11,`svg`,8),Rv(12,`path`,11),mf()(),yi$1(13,o,3,5,`button`,12),mf()()()),m&2&&(pi(2),Di(c.hidePageSize?-1:2),pi(3),gf(` `,c._intl.getRangeLabel(c.pageIndex,c.pageSize,c.length),` `),pi(),Di(c.showFirstLastButtons?6:-1),pi(),Ov(`matTooltip`,c._intl.previousPageLabel)(`matTooltipDisabled`,c._previousButtonsDisabled())(`disabled`,c._previousButtonsDisabled())(`tabindex`,c._previousButtonsDisabled()?-1:null),hr(`aria-label`,c._intl.previousPageLabel),pi(3),Ov(`matTooltip`,c._intl.nextPageLabel)(`matTooltipDisabled`,c._nextButtonsDisabled())(`disabled`,c._nextButtonsDisabled())(`tabindex`,c._nextButtonsDisabled()?-1:null),hr(`aria-label`,c._intl.nextPageLabel),pi(3),Di(c.showFirstLastButtons?13:-1))},dependencies:[Xe$2,_n,$,tA,h3],styles:[`.mat-mdc-paginator {
  display: block;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-paginator-container-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-paginator-container-background-color, var(--%NS%mat-sys-surface));
  font-family: var(--%NS%mat-paginator-container-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-paginator-container-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-paginator-container-text-size, var(--%NS%mat-sys-body-small-size));
  font-weight: var(--%NS%mat-paginator-container-text-weight, var(--%NS%mat-sys-body-small-weight));
  letter-spacing: var(--%NS%mat-paginator-container-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  --%NS%mat-form-field-container-height: var(--%NS%mat-paginator-form-field-container-height, 40px);
  --%NS%mat-form-field-container-vertical-padding: var(--%NS%mat-paginator-form-field-container-vertical-padding, 8px);
}
.mat-mdc-paginator .mat-mdc-select-value {
  font-size: var(--%NS%mat-paginator-select-trigger-text-size, var(--%NS%mat-sys-body-small-size));
}
.mat-mdc-paginator .mat-mdc-form-field-subscript-wrapper {
  display: none;
}
.mat-mdc-paginator .mat-mdc-select {
  line-height: 1.5;
}

.mat-mdc-paginator-outer-container {
  display: flex;
}

.mat-mdc-paginator-container {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 8px;
  flex-wrap: wrap;
  width: 100%;
  min-height: var(--%NS%mat-paginator-container-size, 56px);
}

.mat-mdc-paginator-page-size {
  display: flex;
  align-items: baseline;
  margin-right: 8px;
}
[dir=rtl] .mat-mdc-paginator-page-size {
  margin-right: 0;
  margin-left: 8px;
}

.mat-mdc-paginator-page-size-label {
  margin: 0 4px;
}

.mat-mdc-paginator-page-size-select {
  margin: 0 4px;
  width: var(--%NS%mat-paginator-page-size-select-width, 84px);
}

.mat-mdc-paginator-range-label {
  margin: 0 32px 0 24px;
}

.mat-mdc-paginator-range-actions {
  display: flex;
  align-items: center;
}

.mat-mdc-paginator-icon {
  display: inline-block;
  width: 28px;
  fill: var(--%NS%mat-paginator-enabled-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon {
  fill: var(--%NS%mat-paginator-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
[dir=rtl] .mat-mdc-paginator-icon {
  transform: rotate(180deg);
}

@media (forced-colors: active) {
  .mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon,
  .mat-mdc-paginator-icon {
    fill: currentColor;
  }
  .mat-mdc-paginator-range-actions .mat-mdc-icon-button {
    outline: solid 1px;
  }
  .mat-mdc-paginator-range-actions .mat-mdc-icon-button[aria-disabled] {
    color: GrayText;
  }
}
.mat-mdc-paginator-touch-target {
  display: var(--%NS%mat-paginator-touch-target-display, block);
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--%NS%mat-paginator-page-size-select-width, 84px);
  height: var(--%NS%mat-paginator-page-size-select-touch-target-height, 48px);
  background-color: transparent;
  transform: translate(-50%, -50%);
  cursor: pointer;
}
`],encapsulation:2})})()}return a})();var wa$1=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=Te$1({type:a});static ɵinj=_e$1({imports:[H7,vn,c8,Fe]})}return a})();var ui=new D(`MAT_PROGRESS_BAR_DEFAULT_OPTIONS`);var Da$1=(()=>{class a{_elementRef=p$1(pe$2);_ngZone=p$1(V);_changeDetectorRef=p$1(ac);_renderer=p$1(vn$1);_cleanupTransitionEnd;constructor(){let e=YM(),t=p$1(ui,{optional:!0});this._isNoopAnimation=e===`di-disabled`,e===`reduced-motion`&&this._elementRef.nativeElement.classList.add(`mat-progress-bar-reduced-motion`),t&&(t.color&&(this.color=this._defaultColor=t.color),this.mode=t.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor=`primary`;get value(){return this._value}set value(e){this._value=Ca$1(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=Ca$1(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new Ce;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode=`determinate`;ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode===`buffer`?this.bufferValue:100}%`}_isIndeterminate(){return this.mode===`indeterminate`||this.mode===`query`}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains(`mdc-linear-progress__primary-bar`)||(this.mode===`determinate`||this.mode===`buffer`)&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){function e(t,n){t&1&&_n$2(0,`div`,2)}return Le$1({type:a,selectors:[[`mat-progress-bar`]],hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,`tabindex`,`-1`,1,`mat-mdc-progress-bar`,`mdc-linear-progress`],hostVars:10,hostBindings:function(n,i){n&2&&(hr(`aria-valuenow`,i._isIndeterminate()?null:i.value)(`mode`,i.mode),Ei(`mat-`+i.color),In$1(`_mat-animation-noopable`,i._isNoopAnimation)(`mdc-linear-progress--animation-ready`,!i._isNoopAnimation)(`mdc-linear-progress--indeterminate`,i._isIndeterminate()))},inputs:{color:`color`,value:[2,`value`,`value`,wi],bufferValue:[2,`bufferValue`,`bufferValue`,wi],mode:`mode`},outputs:{animationEnd:`animationEnd`},exportAs:[`matProgressBar`],decls:7,vars:5,consts:[[`aria-hidden`,`true`,1,`mdc-linear-progress__buffer`],[1,`mdc-linear-progress__buffer-bar`],[1,`mdc-linear-progress__buffer-dots`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__primary-bar`],[1,`mdc-linear-progress__bar-inner`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__secondary-bar`]],template:function(n,i){n&1&&(Dn$1(0,`div`,0),_n$2(1,`div`,1),yi$1(2,e,1,0,`div`,2),En$1(),Dn$1(3,`div`,3),_n$2(4,`span`,4),En$1(),Dn$1(5,`div`,5),_n$2(6,`span`,4),En$1()),n&2&&(pi(),tc(`flex-basis`,i._getBufferBarFlexBasis()),pi(),Di(i.mode===`buffer`?2:-1),pi(),tc(`transform`,i._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
  --%NS%mat-progress-bar-animation-multiplier: 1;
  display: block;
  text-align: start;
}
.mat-mdc-progress-bar[mode=query] {
  transform: scaleX(-1);
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner {
  animation: none;
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar {
  transition: transform 1ms;
}

.mat-progress-bar-reduced-motion {
  --%NS%mat-progress-bar-animation-multiplier: 2;
}

.mdc-linear-progress {
  position: relative;
  width: 100%;
  transform: translateZ(0);
  outline: 1px solid transparent;
  overflow-x: hidden;
  transition: opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: max(var(--%NS%mat-progress-bar-track-height, 4px), var(--%NS%mat-progress-bar-active-indicator-height, 4px));
}
@media (forced-colors: active) {
  .mdc-linear-progress {
    outline-color: CanvasText;
  }
}

.mdc-linear-progress__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  animation: none;
  transform-origin: top left;
  transition: transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: var(--%NS%mat-progress-bar-active-indicator-height, 4px);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__bar {
  transition: none;
}
[dir=rtl] .mdc-linear-progress__bar {
  right: 0;
  transform-origin: center right;
}

.mdc-linear-progress__bar-inner {
  display: inline-block;
  position: absolute;
  width: 100%;
  animation: none;
  border-top-style: solid;
  border-color: var(--%NS%mat-progress-bar-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-progress-bar-active-indicator-height, 4px);
}

.mdc-linear-progress__buffer {
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  overflow: hidden;
  height: var(--%NS%mat-progress-bar-track-height, 4px);
  border-radius: var(--%NS%mat-progress-bar-track-shape, var(--%NS%mat-sys-corner-none));
}

.mdc-linear-progress__buffer-dots {
  background-image: radial-gradient(circle, var(--%NS%mat-progress-bar-track-color, var(--%NS%mat-sys-surface-variant)) calc(var(--%NS%mat-progress-bar-track-height, 4px) / 2), transparent 0);
  background-repeat: repeat-x;
  background-size: calc(calc(var(--%NS%mat-progress-bar-track-height, 4px) / 2) * 5);
  background-position: left;
  flex: auto;
  transform: rotate(180deg);
  animation: mdc-linear-progress-buffering calc(250ms * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
@media (forced-colors: active) {
  .mdc-linear-progress__buffer-dots {
    background-color: ButtonBorder;
  }
}
[dir=rtl] .mdc-linear-progress__buffer-dots {
  animation: mdc-linear-progress-buffering-reverse calc(250ms * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
  transform: rotate(0);
}

.mdc-linear-progress__buffer-bar {
  flex: 0 1 100%;
  transition: flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  background-color: var(--%NS%mat-progress-bar-track-color, var(--%NS%mat-sys-surface-variant));
}

.mdc-linear-progress__primary-bar {
  transform: scaleX(0);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  left: -145.166611%;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation: mdc-linear-progress-primary-indeterminate-translate calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-primary-indeterminate-scale calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation-name: mdc-linear-progress-primary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  right: -145.166611%;
  left: auto;
}

.mdc-linear-progress__secondary-bar {
  display: none;
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  left: -54.888891%;
  display: block;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation: mdc-linear-progress-secondary-indeterminate-translate calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-secondary-indeterminate-scale calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation-name: mdc-linear-progress-secondary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  right: -54.888891%;
  left: auto;
}

@keyframes mdc-linear-progress-buffering {
  from {
    transform: rotate(180deg) translateX(calc(var(--%NS%mat-progress-bar-track-height, 4px) * -2.5));
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(83.67142%);
  }
  100% {
    transform: translateX(200.611057%);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-scale {
  0% {
    transform: scaleX(0.08);
  }
  36.65% {
    animation-timing-function: cubic-bezier(0.334731, 0.12482, 0.785844, 1);
    transform: scaleX(0.08);
  }
  69.15% {
    animation-timing-function: cubic-bezier(0.06, 0.11, 0.6, 1);
    transform: scaleX(0.661479);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(84.386165%);
  }
  100% {
    transform: translateX(160.277782%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-scale {
  0% {
    animation-timing-function: cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);
    transform: scaleX(0.08);
  }
  19.15% {
    animation-timing-function: cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);
    transform: scaleX(0.457104);
  }
  44.15% {
    animation-timing-function: cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);
    transform: scaleX(0.72796);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(-83.67142%);
  }
  100% {
    transform: translateX(-200.611057%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(-37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(-84.386165%);
  }
  100% {
    transform: translateX(-160.277782%);
  }
}
@keyframes mdc-linear-progress-buffering-reverse {
  from {
    transform: translateX(-10px);
  }
}
`],encapsulation:2})})()}return a})();function Ca$1(a,l=0,e=100){return Math.max(l,Math.min(e,a))}var Sa$1=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=Te$1({type:a});static ɵinj=_e$1({imports:[Ac]})}return a})();var ce=new D(`CDK_TABLE`);var bt=(()=>{class a{template=p$1(to);static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[``,`cdkCellDef`,``]]})}return a})();var yt=(()=>{class a{template=p$1(to);static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[``,`cdkHeaderCellDef`,``]]})}return a})();var Ra$1=(()=>{class a{template=p$1(to);static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[``,`cdkFooterCellDef`,``]]})}return a})();var ve$1=(()=>{class a{_table=p$1(ce,{optional:!0});_hasStickyChanged=!1;get name(){return this._name}set name(e){this._setNameInput(e)}_name;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;get stickyEnd(){return this._stickyEnd}set stickyEnd(e){e!==this._stickyEnd&&(this._stickyEnd=e,this._hasStickyChanged=!0)}_stickyEnd=!1;cell;headerCell;footerCell;cssClassFriendlyName;_columnCssClassName;hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}_updateColumnCssClassName(){this._columnCssClassName=[`cdk-column-${this.cssClassFriendlyName}`]}_setNameInput(e){e&&(this._name=e,this.cssClassFriendlyName=e.replace(/[^a-z0-9_-]/gi,`-`),this._updateColumnCssClassName())}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[``,`cdkColumnDef`,``]],contentQueries:function(t,n,i){if(t&1&&Bv(i,bt,5)(i,yt,5)(i,Ra$1,5),t&2){let r;eN(r=tN())&&(n.cell=r.first),eN(r=tN())&&(n.headerCell=r.first),eN(r=tN())&&(n.footerCell=r.first)}},inputs:{name:[0,`cdkColumnDef`,`name`],sticky:[2,`sticky`,`sticky`,Pe$1],stickyEnd:[2,`stickyEnd`,`stickyEnd`,Pe$1]}})}return a})();var _t=class{constructor(l,e){e.nativeElement.classList.add(...l._columnCssClassName)}};var Ta$1=(()=>{class a extends _t{constructor(){super(p$1(ve$1),p$1(pe$2))}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[`cdk-header-cell`],[`th`,`cdk-header-cell`,``]],hostAttrs:[`role`,`columnheader`,1,`cdk-header-cell`],features:[pr]})}return a})();var Ia$1=(()=>{class a extends _t{constructor(){let e=p$1(ve$1),t=p$1(pe$2);super(e,t);let n=e._table?._getCellRole();n&&t.nativeElement.setAttribute(`role`,n)}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[`cdk-cell`],[`td`,`cdk-cell`,``]],hostAttrs:[1,`cdk-cell`],features:[pr]})}return a})();var Ht=(()=>{class a{template=p$1(to);_differs=p$1(Iy);columns;_columnsDiffer;ngOnChanges(e){if(!this._columnsDiffer){let t=e.columns&&e.columns.currentValue||[];this._columnsDiffer=this._differs.find(t).create(),this._columnsDiffer.diff(t)}}getColumnsDiff(){return this._columnsDiffer.diff(this.columns)}extractCellTemplate(e){return this instanceof Ue?e.headerCell.template:this instanceof Vt$1?e.footerCell.template:e.cell.template}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,features:[ao]})}return a})();var Ue=(()=>{class a extends Ht{_table=p$1(ce,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵdir=ye$1({type:a,selectors:[[``,`cdkHeaderRowDef`,``]],inputs:{columns:[0,`cdkHeaderRowDef`,`columns`],sticky:[2,`cdkHeaderRowDefSticky`,`sticky`,Pe$1]},features:[pr,ao]})}return a})();var Vt$1=(()=>{class a extends Ht{_table=p$1(ce,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵdir=ye$1({type:a,selectors:[[``,`cdkFooterRowDef`,``]],inputs:{columns:[0,`cdkFooterRowDef`,`columns`],sticky:[2,`cdkFooterRowDefSticky`,`sticky`,Pe$1]},features:[pr,ao]})}return a})();var vt=(()=>{class a extends Ht{_table=p$1(ce,{optional:!0});when;static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵdir=ye$1({type:a,selectors:[[``,`cdkRowDef`,``]],inputs:{columns:[0,`cdkRowDefColumns`,`columns`],when:[0,`cdkRowDefWhen`,`when`]},features:[pr]})}return a})();var Me$1=(()=>{class a{_viewContainer=p$1(fo);cells;context;static mostRecentCellOutlet=null;constructor(){a.mostRecentCellOutlet=this}ngOnDestroy(){a.mostRecentCellOutlet===this&&(a.mostRecentCellOutlet=null)}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[``,`cdkCellOutlet`,``]]})}return a})();var jt=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵcmp=Le$1({type:a,selectors:[[`cdk-header-row`],[`tr`,`cdk-header-row`,``]],hostAttrs:[`role`,`row`,1,`cdk-header-row`],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Lv(0,0)},dependencies:[Me$1],encapsulation:2,changeDetection:1})}return a})();var Xt=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵcmp=Le$1({type:a,selectors:[[`cdk-row`],[`tr`,`cdk-row`,``]],hostAttrs:[`role`,`row`,1,`cdk-row`],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Lv(0,0)},dependencies:[Me$1],encapsulation:2,changeDetection:1})}return a})();var wt=(()=>{class a{templateRef=p$1(to);_contentClassNames=[`cdk-no-data-row`,`cdk-row`];_cellClassNames=[`cdk-cell`,`cdk-no-data-cell`];_cellSelector=`td, cdk-cell, [cdk-cell], .cdk-cell`;static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[`ng-template`,`cdkNoDataRow`,``]]})}return a})();var xa$1=[`top`,`bottom`,`left`,`right`];var Lt=class{_isNativeHtmlTable;_stickCellCss;_isBrowser;_needsPositionStickyOnElement;direction;_positionListener;_tableInjector;_elemSizeCache=/* @__PURE__ */ new WeakMap;_resizeObserver=globalThis?.ResizeObserver?new globalThis.ResizeObserver(l=>this._updateCachedSizes(l)):null;_updatedStickyColumnsParamsToReplay=[];_stickyColumnsReplayTimeout=null;_cachedCellWidths=[];_borderCellCss;_destroyed=!1;constructor(l,e,t=!0,n=!0,i,r,o){this._isNativeHtmlTable=l,this._stickCellCss=e,this._isBrowser=t,this._needsPositionStickyOnElement=n,this.direction=i,this._positionListener=r,this._tableInjector=o,this._borderCellCss={top:`${e}-border-elem-top`,bottom:`${e}-border-elem-bottom`,left:`${e}-border-elem-left`,right:`${e}-border-elem-right`}}clearStickyPositioning(l,e){(e.includes(`left`)||e.includes(`right`))&&this._removeFromStickyColumnReplayQueue(l);let t=[];for(let n of l)n.nodeType===n.ELEMENT_NODE&&t.push(n,...Array.from(n.children));Fd({write:()=>{for(let n of t)this._removeStickyStyle(n,e)}},{injector:this._tableInjector})}updateStickyColumns(l,e,t,n=!0,i=!0){if(!l.length||!this._isBrowser||!(e.some(W=>W)||t.some(W=>W))){this._positionListener?.stickyColumnsUpdated({sizes:[]}),this._positionListener?.stickyEndColumnsUpdated({sizes:[]});return}let r=l[0],o=r.children.length,s=this.direction===`rtl`,m=s?`right`:`left`,c=s?`left`:`right`,_=e.lastIndexOf(!0),y=t.indexOf(!0),R,Ye,Qe;i&&this._updateStickyColumnReplayQueue({rows:[...l],stickyStartStates:[...e],stickyEndStates:[...t]}),Fd({earlyRead:()=>{R=this._getCellWidths(r,n),Ye=this._getStickyStartColumnPositions(R,e),Qe=this._getStickyEndColumnPositions(R,t)},write:()=>{for(let W of l)for(let j=0;j<o;j++){let Ge=W.children[j];e[j]&&this._addStickyStyle(Ge,m,Ye[j],j===_),t[j]&&this._addStickyStyle(Ge,c,Qe[j],j===y)}this._positionListener&&R.some(W=>!!W)&&(this._positionListener.stickyColumnsUpdated({sizes:_===-1?[]:R.slice(0,_+1).map((W,j)=>e[j]?W:null)}),this._positionListener.stickyEndColumnsUpdated({sizes:y===-1?[]:R.slice(y).map((W,j)=>t[j+y]?W:null).reverse()}))}},{injector:this._tableInjector})}stickRows(l,e,t){if(!this._isBrowser)return;let n=t===`bottom`?l.slice().reverse():l,i=t===`bottom`?e.slice().reverse():e,r=[],o=[],s=[];Fd({earlyRead:()=>{for(let m=0,c=0;m<n.length;m++){if(!i[m])continue;r[m]=c;let _=n[m];s[m]=this._isNativeHtmlTable?Array.from(_.children):[_];let y=this._retrieveElementSize(_).height;c+=y,o[m]=y}},write:()=>{let m=i.lastIndexOf(!0);for(let c=0;c<n.length;c++){if(!i[c])continue;let _=r[c],y=c===m;for(let R of s[c])this._addStickyStyle(R,t,_,y)}t===`top`?this._positionListener?.stickyHeaderRowsUpdated({sizes:o,offsets:r,elements:s}):this._positionListener?.stickyFooterRowsUpdated({sizes:o,offsets:r,elements:s})}},{injector:this._tableInjector})}updateStickyFooterContainer(l,e){this._isNativeHtmlTable&&Fd({write:()=>{let t=l.querySelector(`tfoot`);t&&(e.some(n=>!n)?this._removeStickyStyle(t,[`bottom`]):this._addStickyStyle(t,`bottom`,0,!1))}},{injector:this._tableInjector})}destroy(){this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._resizeObserver?.disconnect(),this._destroyed=!0}_removeStickyStyle(l,e){if(!l.classList.contains(this._stickCellCss))return;for(let n of e)l.style[n]=``,l.classList.remove(this._borderCellCss[n]);xa$1.some(n=>e.indexOf(n)===-1&&l.style[n])?l.style.zIndex=this._getCalculatedZIndex(l):(l.style.zIndex=``,this._needsPositionStickyOnElement&&(l.style.position=``),l.classList.remove(this._stickCellCss))}_addStickyStyle(l,e,t,n){l.classList.add(this._stickCellCss),n&&l.classList.add(this._borderCellCss[e]),l.style[e]=`${t}px`,l.style.zIndex=this._getCalculatedZIndex(l),this._needsPositionStickyOnElement&&(l.style.cssText+=`position: -webkit-sticky; position: sticky; `)}_getCalculatedZIndex(l){let e={top:100,bottom:10,left:1,right:1},t=0;for(let n of xa$1)l.style[n]&&(t+=e[n]);return t?`${t}`:``}_getCellWidths(l,e=!0){if(!e&&this._cachedCellWidths.length)return this._cachedCellWidths;let t=[],n=l.children;for(let i=0;i<n.length;i++){let r=n[i];t.push(this._retrieveElementSize(r).width)}return this._cachedCellWidths=t,t}_getStickyStartColumnPositions(l,e){let t=[],n=0;for(let i=0;i<l.length;i++)e[i]&&(t[i]=n,n+=l[i]);return t}_getStickyEndColumnPositions(l,e){let t=[],n=0;for(let i=l.length;i>0;i--)e[i]&&(t[i]=n,n+=l[i]);return t}_retrieveElementSize(l){let e=this._elemSizeCache.get(l);if(e)return e;let t=l.getBoundingClientRect(),n={width:t.width,height:t.height};return this._resizeObserver&&(this._elemSizeCache.set(l,n),this._resizeObserver.observe(l,{box:`border-box`})),n}_updateStickyColumnReplayQueue(l){this._removeFromStickyColumnReplayQueue(l.rows),this._stickyColumnsReplayTimeout||this._updatedStickyColumnsParamsToReplay.push(l)}_removeFromStickyColumnReplayQueue(l){let e=new Set(l);for(let t of this._updatedStickyColumnsParamsToReplay)t.rows=t.rows.filter(n=>!e.has(n));this._updatedStickyColumnsParamsToReplay=this._updatedStickyColumnsParamsToReplay.filter(t=>!!t.rows.length)}_updateCachedSizes(l){let e=!1;for(let t of l){let n=t.borderBoxSize?.length?{width:t.borderBoxSize[0].inlineSize,height:t.borderBoxSize[0].blockSize}:{width:t.contentRect.width,height:t.contentRect.height};n.width!==this._elemSizeCache.get(t.target)?.width&&gi(t.target)&&(e=!0),this._elemSizeCache.set(t.target,n)}e&&this._updatedStickyColumnsParamsToReplay.length&&(this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._stickyColumnsReplayTimeout=setTimeout(()=>{if(!this._destroyed){for(let t of this._updatedStickyColumnsParamsToReplay)this.updateStickyColumns(t.rows,t.stickyStartStates,t.stickyEndStates,!0,!1);this._updatedStickyColumnsParamsToReplay=[],this._stickyColumnsReplayTimeout=null}},0))}};function gi(a){return[`cdk-cell`,`cdk-header-cell`,`cdk-footer-cell`].some(l=>a.classList.contains(l))}function Ma$1(a){return Error(`Could not find column with id "${a}".`)}var qe=new D(`STICKY_POSITIONING_LISTENER`);var qt=(()=>{class a{viewContainer=p$1(fo);elementRef=p$1(pe$2);constructor(){let e=p$1(ce);e._rowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[``,`rowOutlet`,``]]})}return a})();var Ut=(()=>{class a{viewContainer=p$1(fo);elementRef=p$1(pe$2);constructor(){let e=p$1(ce);e._headerRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[``,`headerRowOutlet`,``]]})}return a})();var $t=(()=>{class a{viewContainer=p$1(fo);elementRef=p$1(pe$2);constructor(){let e=p$1(ce);e._footerRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[``,`footerRowOutlet`,``]]})}return a})();var Kt=(()=>{class a{viewContainer=p$1(fo);elementRef=p$1(pe$2);constructor(){let e=p$1(ce);e._noDataRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[``,`noDataRowOutlet`,``]]})}return a})();var Wt$1=(()=>{class a{_differs=p$1(Iy);_changeDetectorRef=p$1(ac);_elementRef=p$1(pe$2);_dir=p$1(oA,{optional:!0});_platform=p$1(Ae$1);_viewRepeater;_viewportRuler=p$1(t2);_injector=p$1(Z$2);_virtualScrollViewport=p$1(R0,{optional:!0,host:!0});_positionListener=p$1(qe,{optional:!0})||p$1(qe,{optional:!0,skipSelf:!0});_document=p$1(j$1);_data;_renderedRange;_onDestroy=new U$1;_renderRows;_renderChangeSubscription=null;_columnDefsByName=/* @__PURE__ */ new Map;_rowDefs;_headerRowDefs;_footerRowDefs;_dataDiffer;_defaultRowDef=null;_customColumnDefs=/* @__PURE__ */ new Set;_customRowDefs=/* @__PURE__ */ new Set;_customHeaderRowDefs=/* @__PURE__ */ new Set;_customFooterRowDefs=/* @__PURE__ */ new Set;_customNoDataRow=null;_headerRowDefChanged=!0;_footerRowDefChanged=!0;_stickyColumnStylesNeedReset=!0;_forceRecalculateCellWidths=!0;_cachedRenderRowsMap=/* @__PURE__ */ new Map;_rowDefsByView=/* @__PURE__ */ new WeakMap;_isNativeHtmlTable;_stickyStyler;stickyCssClass=`cdk-table-sticky`;needsPositionStickyOnElement=!0;_isServer;_isShowingNoDataRow=!1;_hasAllOutlets=!1;_hasInitialized=!1;_headerRowStickyUpdates=new U$1;_footerRowStickyUpdates=new U$1;_disableVirtualScrolling=!1;_getCellRole(){if(this._cellRoleInternal===void 0){let e=this._elementRef.nativeElement.getAttribute(`role`);return e===`grid`||e===`treegrid`?`gridcell`:`cell`}return this._cellRoleInternal}_cellRoleInternal=void 0;get trackBy(){return this._trackByFn}set trackBy(e){this._trackByFn=e}_trackByFn;get dataSource(){return this._dataSource}set dataSource(e){this._dataSource!==e&&(this._switchDataSource(e),this._changeDetectorRef.markForCheck())}_dataSource;_dataSourceChanges=new U$1;_dataStream=new U$1;get multiTemplateDataRows(){return this._multiTemplateDataRows}set multiTemplateDataRows(e){this._multiTemplateDataRows=e,this._rowOutlet&&this._rowOutlet.viewContainer.length&&(this._forceRenderDataRows(),this.updateStickyColumnStyles())}_multiTemplateDataRows=!1;get fixedLayout(){return this._virtualScrollEnabled()?!0:this._fixedLayout}set fixedLayout(e){this._fixedLayout=e,this._forceRecalculateCellWidths=!0,this._stickyColumnStylesNeedReset=!0}_fixedLayout=!1;recycleRows=!1;contentChanged=new Ce;viewChange=new Fn({start:0,end:Number.MAX_VALUE});_rowOutlet;_headerRowOutlet;_footerRowOutlet;_noDataRowOutlet;_contentColumnDefs;_contentRowDefs;_contentHeaderRowDefs;_contentFooterRowDefs;_noDataRow;get renderedRows(){return this._renderRows}constructor(){p$1(new dy(`role`),{optional:!0})||this._elementRef.nativeElement.setAttribute(`role`,`table`),this._isServer=!this._platform.isBrowser,this._isNativeHtmlTable=this._elementRef.nativeElement.nodeName===`TABLE`,this._dataDiffer=this._differs.find([]).create((t,n)=>this.trackBy?this.trackBy(n.dataIndex,n.data):n)}ngOnInit(){this._setupStickyStyler(),this._viewportRuler.change().pipe(ko(this._onDestroy)).subscribe(()=>{this._forceRecalculateCellWidths=!0})}ngAfterContentInit(){this._viewRepeater=this.recycleRows||this._virtualScrollEnabled()?new F_:new y$2,this._virtualScrollEnabled()&&this._setupVirtualScrolling(this._virtualScrollViewport),this._hasInitialized=!0}ngAfterContentChecked(){this._canRender()&&this._render()}ngOnDestroy(){this._stickyStyler?.destroy(),[this._rowOutlet?.viewContainer,this._headerRowOutlet?.viewContainer,this._footerRowOutlet?.viewContainer,this._cachedRenderRowsMap,this._customColumnDefs,this._customRowDefs,this._customHeaderRowDefs,this._customFooterRowDefs,this._columnDefsByName].forEach(e=>{e?.clear()}),this._headerRowDefs=[],this._footerRowDefs=[],this._defaultRowDef=null,this._headerRowStickyUpdates.complete(),this._footerRowStickyUpdates.complete(),this._onDestroy.next(),this._onDestroy.complete(),hq(this.dataSource)&&this.dataSource.disconnect(this)}renderRows(){this._renderRows=this._getAllRenderRows();let e=this._dataDiffer.diff(this._renderRows);if(!e){this._updateNoDataRow(),this.contentChanged.next();return}let t=this._rowOutlet.viewContainer;this._viewRepeater.applyChanges(e,t,(n,i,r)=>this._getEmbeddedViewArgs(n.item,r),n=>n.item.data,n=>{if(n.operation===Zi.INSERTED&&n.context){this._renderCellTemplateForItem(n.record.item.rowDef,n.context);let i=t.get(n.record.currentIndex);this._rowDefsByView.set(i,n.record.item.rowDef)}}),e.forEachIdentityChange(n=>{let i=n.currentIndex,r=t.get(i);if(this._rowDefsByView.get(r)!==n.item.rowDef){t.remove(i);let o=this._renderRow(this._rowOutlet,n.item.rowDef,i,{$implicit:n.item.data});this._rowDefsByView.set(o,n.item.rowDef)}else r.context.$implicit=n.item.data}),this._updateRowIndexContext(),this._updateNoDataRow(),this.contentChanged.next(),this.updateStickyColumnStyles()}addColumnDef(e){this._customColumnDefs.add(e)}removeColumnDef(e){this._customColumnDefs.delete(e)}addRowDef(e){this._customRowDefs.add(e)}removeRowDef(e){this._customRowDefs.delete(e)}addHeaderRowDef(e){this._customHeaderRowDefs.add(e),this._headerRowDefChanged=!0}removeHeaderRowDef(e){this._customHeaderRowDefs.delete(e),this._headerRowDefChanged=!0}addFooterRowDef(e){this._customFooterRowDefs.add(e),this._footerRowDefChanged=!0}removeFooterRowDef(e){this._customFooterRowDefs.delete(e),this._footerRowDefChanged=!0}setNoDataRow(e){this._customNoDataRow=e}updateStickyHeaderRowStyles(){let e=this._getRenderedRows(this._headerRowOutlet);if(this._isNativeHtmlTable){let n=ka$1(this._headerRowOutlet,`thead`);n&&(n.style.display=e.length?``:`none`)}let t=this._headerRowDefs.map(n=>n.sticky);this._stickyStyler.clearStickyPositioning(e,[`top`]),this._stickyStyler.stickRows(e,t,`top`),this._headerRowDefs.forEach(n=>n.resetStickyChanged())}updateStickyFooterRowStyles(){let e=this._getRenderedRows(this._footerRowOutlet);if(this._isNativeHtmlTable){let n=ka$1(this._footerRowOutlet,`tfoot`);n&&(n.style.display=e.length?``:`none`)}let t=this._footerRowDefs.map(n=>n.sticky);this._stickyStyler.clearStickyPositioning(e,[`bottom`]),this._stickyStyler.stickRows(e,t,`bottom`),this._stickyStyler.updateStickyFooterContainer(this._elementRef.nativeElement,t),this._footerRowDefs.forEach(n=>n.resetStickyChanged())}updateStickyColumnStyles(){let e=this._getRenderedRows(this._headerRowOutlet),t=this._getRenderedRows(this._rowOutlet),n=this._getRenderedRows(this._footerRowOutlet);(this._isNativeHtmlTable&&!this.fixedLayout||this._stickyColumnStylesNeedReset)&&(this._stickyStyler.clearStickyPositioning([...e,...t,...n],[`left`,`right`]),this._stickyColumnStylesNeedReset=!1),e.forEach((i,r)=>{this._addStickyColumnStyles([i],this._headerRowDefs[r])}),this._rowDefs.forEach(i=>{let r=[];for(let o=0;o<t.length;o++)this._renderRows[o].rowDef===i&&r.push(t[o]);this._addStickyColumnStyles(r,i)}),n.forEach((i,r)=>{this._addStickyColumnStyles([i],this._footerRowDefs[r])}),Array.from(this._columnDefsByName.values()).forEach(i=>i.resetStickyChanged())}stickyColumnsUpdated(e){this._positionListener?.stickyColumnsUpdated(e)}stickyEndColumnsUpdated(e){this._positionListener?.stickyEndColumnsUpdated(e)}stickyHeaderRowsUpdated(e){this._headerRowStickyUpdates.next(e),this._positionListener?.stickyHeaderRowsUpdated(e)}stickyFooterRowsUpdated(e){this._footerRowStickyUpdates.next(e),this._positionListener?.stickyFooterRowsUpdated(e)}_outletAssigned(){!this._hasAllOutlets&&this._rowOutlet&&this._headerRowOutlet&&this._footerRowOutlet&&this._noDataRowOutlet&&(this._hasAllOutlets=!0,this._canRender()&&this._render())}_canRender(){return this._hasAllOutlets&&this._hasInitialized}_render(){this._cacheRowDefs(),this._cacheColumnDefs(),!this._headerRowDefs.length&&!this._footerRowDefs.length&&this._rowDefs.length;let t=this._renderUpdatedColumns()||this._headerRowDefChanged||this._footerRowDefChanged;this._stickyColumnStylesNeedReset=this._stickyColumnStylesNeedReset||t,this._forceRecalculateCellWidths=t,this._headerRowDefChanged&&(this._forceRenderHeaderRows(),this._headerRowDefChanged=!1),this._footerRowDefChanged&&(this._forceRenderFooterRows(),this._footerRowDefChanged=!1),this.dataSource&&this._rowDefs.length>0&&!this._renderChangeSubscription?this._observeRenderChanges():this._stickyColumnStylesNeedReset&&this.updateStickyColumnStyles(),this._checkStickyStates()}_getAllRenderRows(){if(!Array.isArray(this._data)||!this._renderedRange)return[];let e=[],t=Math.min(this._data.length,this._renderedRange.end),n=this._cachedRenderRowsMap;this._cachedRenderRowsMap=/* @__PURE__ */ new Map;for(let i=this._renderedRange.start;i<t;i++){let r=this._data[i],o=this._getRenderRowsForData(r,i,n.get(r));this._cachedRenderRowsMap.has(r)||this._cachedRenderRowsMap.set(r,/* @__PURE__ */ new WeakMap);for(let s=0;s<o.length;s++){let m=o[s],c=this._cachedRenderRowsMap.get(m.data);c.has(m.rowDef)?c.get(m.rowDef).push(m):c.set(m.rowDef,[m]),e.push(m)}}return e}_getRenderRowsForData(e,t,n){return this._getRowDefs(e,t).map(r=>{let o=n&&n.has(r)?n.get(r):[];if(o.length){let s=o.shift();return s.dataIndex=t,s}else return{data:e,rowDef:r,dataIndex:t}})}_cacheColumnDefs(){this._columnDefsByName.clear(),ht(this._getOwnDefs(this._contentColumnDefs),this._customColumnDefs).forEach(t=>{this._columnDefsByName.has(t.name),this._columnDefsByName.set(t.name,t)})}_cacheRowDefs(){this._headerRowDefs=ht(this._getOwnDefs(this._contentHeaderRowDefs),this._customHeaderRowDefs),this._footerRowDefs=ht(this._getOwnDefs(this._contentFooterRowDefs),this._customFooterRowDefs),this._rowDefs=ht(this._getOwnDefs(this._contentRowDefs),this._customRowDefs);let e=this._rowDefs.filter(t=>!t.when);this._defaultRowDef=e[0]}_renderUpdatedColumns(){let e=(r,o)=>{let s=!!o.getColumnsDiff();return r||s},t=this._rowDefs.reduce(e,!1);t&&this._forceRenderDataRows();let n=this._headerRowDefs.reduce(e,!1);n&&this._forceRenderHeaderRows();let i=this._footerRowDefs.reduce(e,!1);return i&&this._forceRenderFooterRows(),t||n||i}_switchDataSource(e){this._data=[],hq(this.dataSource)&&this.dataSource.disconnect(this),this._renderChangeSubscription&&(this._renderChangeSubscription.unsubscribe(),this._renderChangeSubscription=null),e||(this._dataDiffer&&this._dataDiffer.diff([]),this._rowOutlet&&this._rowOutlet.viewContainer.clear()),this._dataSource=e}_observeRenderChanges(){if(!this.dataSource)return;let e;hq(this.dataSource)?e=this.dataSource.connect(this):sI(this.dataSource)?e=this.dataSource:Array.isArray(this.dataSource)&&(e=nl(this.dataSource)),this._renderChangeSubscription=al([e,this.viewChange]).pipe(ko(this._onDestroy)).subscribe(([t,n])=>{this._data=t||[],this._renderedRange=n,this._dataStream.next(t),this.renderRows()})}_forceRenderHeaderRows(){this._headerRowOutlet.viewContainer.length>0&&this._headerRowOutlet.viewContainer.clear(),this._headerRowDefs.forEach((e,t)=>this._renderRow(this._headerRowOutlet,e,t)),this.updateStickyHeaderRowStyles()}_forceRenderFooterRows(){this._footerRowOutlet.viewContainer.length>0&&this._footerRowOutlet.viewContainer.clear(),this._footerRowDefs.forEach((e,t)=>this._renderRow(this._footerRowOutlet,e,t)),this.updateStickyFooterRowStyles()}_addStickyColumnStyles(e,t){let n=Array.from(t?.columns||[]).map(o=>{let s=this._columnDefsByName.get(o);if(!s)throw Ma$1(o);return s}),i=n.map(o=>o.sticky),r=n.map(o=>o.stickyEnd);this._stickyStyler.updateStickyColumns(e,i,r,!this.fixedLayout||this._forceRecalculateCellWidths)}_getRenderedRows(e){let t=[];for(let n=0;n<e.viewContainer.length;n++){let i=e.viewContainer.get(n);t.push(i.rootNodes[0])}return t}_getRowDefs(e,t){if(this._rowDefs.length===1)return[this._rowDefs[0]];let n=[];if(this.multiTemplateDataRows)n=this._rowDefs.filter(i=>!i.when||i.when(t,e));else{let i=this._rowDefs.find(r=>r.when&&r.when(t,e))||this._defaultRowDef;i&&n.push(i)}return n.length,n}_getEmbeddedViewArgs(e,t){let n=e.rowDef,i={$implicit:e.data};return{templateRef:n.template,context:i,index:t}}_renderRow(e,t,n,i={}){let r=e.viewContainer.createEmbeddedView(t.template,i,n);return this._renderCellTemplateForItem(t,i),r}_renderCellTemplateForItem(e,t){for(let n of this._getCellTemplates(e))Me$1.mostRecentCellOutlet&&Me$1.mostRecentCellOutlet._viewContainer.createEmbeddedView(n,t);this._changeDetectorRef.markForCheck()}_updateRowIndexContext(){let e=this._rowOutlet.viewContainer;for(let t=0,n=e.length;t<n;t++){let r=e.get(t).context;r.count=n,r.first=t===0,r.last=t===n-1,r.even=t%2===0,r.odd=!r.even,this.multiTemplateDataRows?(r.dataIndex=this._renderRows[t].dataIndex,r.renderIndex=t):r.index=this._renderRows[t].dataIndex}}_getCellTemplates(e){return!e||!e.columns?[]:Array.from(e.columns,t=>{let n=this._columnDefsByName.get(t);if(!n)throw Ma$1(t);return e.extractCellTemplate(n)})}_forceRenderDataRows(){this._dataDiffer.diff([]),this._rowOutlet.viewContainer.clear(),this.renderRows()}_checkStickyStates(){let e=(t,n)=>t||n.hasStickyChanged();this._headerRowDefs.reduce(e,!1)&&this.updateStickyHeaderRowStyles(),this._footerRowDefs.reduce(e,!1)&&this.updateStickyFooterRowStyles(),Array.from(this._columnDefsByName.values()).reduce(e,!1)&&(this._stickyColumnStylesNeedReset=!0,this.updateStickyColumnStyles())}_setupStickyStyler(){let e=this._dir?this._dir.value:`ltr`,t=this._injector;this._stickyStyler=new Lt(this._isNativeHtmlTable,this.stickyCssClass,this._platform.isBrowser,this.needsPositionStickyOnElement,e,this,t),(this._dir?this._dir.change:nl()).pipe(ko(this._onDestroy)).subscribe(n=>{this._stickyStyler.direction=n,this.updateStickyColumnStyles()})}_setupVirtualScrolling(e){let t=typeof requestAnimationFrame<`u`?iI:oI;this.viewChange.next({start:0,end:0}),e.renderedRangeStream.pipe(DI(0,t),ko(this._onDestroy)).subscribe(this.viewChange),e.attach({dataStream:this._dataStream,measureRangeSize:(n,i)=>this._measureRangeSize(n,i)}),al([e.renderedContentOffset,this._headerRowStickyUpdates]).pipe(ko(this._onDestroy)).subscribe(([n,i])=>{if(!(!i.sizes||!i.offsets||!i.elements))for(let r=0;r<i.elements.length;r++){let o=i.elements[r];if(o){let s=i.offsets[r],m=n!==0?Math.max(n-s,s):-s;for(let c of o)c.style.top=`${-m}px`}}}),al([e.renderedContentOffset,this._footerRowStickyUpdates]).pipe(ko(this._onDestroy)).subscribe(([n,i])=>{if(!(!i.sizes||!i.offsets||!i.elements))for(let r=0;r<i.elements.length;r++){let o=i.elements[r];if(o)for(let s of o)s.style.bottom=`${n+i.offsets[r]}px`}})}_getOwnDefs(e){return e.filter(t=>!t._table||t._table===this)}_updateNoDataRow(){let e=this._customNoDataRow||this._noDataRow;if(!e)return;let t=this._rowOutlet.viewContainer.length===0;if(t===this._isShowingNoDataRow)return;let n=this._noDataRowOutlet.viewContainer;if(t){let i=n.createEmbeddedView(e.templateRef),r=i.rootNodes[0];if(i.rootNodes.length===1&&r?.nodeType===this._document.ELEMENT_NODE){r.setAttribute(`role`,`row`),r.classList.add(...e._contentClassNames);let o=r.querySelectorAll(e._cellSelector);for(let s=0;s<o.length;s++)o[s].classList.add(...e._cellClassNames)}}else n.clear();this._isShowingNoDataRow=t,this._changeDetectorRef.markForCheck()}_measureRangeSize(e,t){if(e.start>=e.end||t!==`vertical`)return 0;let n=this.viewChange.value,i=this._rowOutlet.viewContainer;e.start<n.start||(e.end,n.end);let r=e.start-n.start,o=e.end-e.start,s,m;for(let y=0;y<o;y++){let R=i.get(y+r);if(R&&R.rootNodes.length){s=m=R.rootNodes[0];break}}for(let y=o-1;y>-1;y--){let R=i.get(y+r);if(R&&R.rootNodes.length){m=R.rootNodes[R.rootNodes.length-1];break}}let c=s?.getBoundingClientRect?.(),_=m?.getBoundingClientRect?.();return c&&_?_.bottom-c.top:0}_virtualScrollEnabled(){return!this._disableVirtualScrolling&&this._virtualScrollViewport!=null}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[[[`caption`]],[[`colgroup`],[`col`]],`*`],t=[`caption`,`colgroup, col`,`*`];function n(o,s){o&1&&ut$3(0,2)}function i(o,s){o&1&&(Bs(0,`thead`,0),Lv(1,1),mf(),Bs(2,`tbody`,0),Lv(3,2)(4,3),mf(),Bs(5,`tfoot`,0),Lv(6,4),mf())}function r(o,s){o&1&&Lv(0,1)(1,2)(2,3)(3,4)}return Le$1({type:a,selectors:[[`cdk-table`],[`table`,`cdk-table`,``]],contentQueries:function(s,m,c){if(s&1&&Bv(c,wt,5)(c,ve$1,5)(c,vt,5)(c,Ue,5)(c,Vt$1,5),s&2){let _;eN(_=tN())&&(m._noDataRow=_.first),eN(_=tN())&&(m._contentColumnDefs=_),eN(_=tN())&&(m._contentRowDefs=_),eN(_=tN())&&(m._contentHeaderRowDefs=_),eN(_=tN())&&(m._contentFooterRowDefs=_)}},hostAttrs:[1,`cdk-table`],hostVars:2,hostBindings:function(s,m){s&2&&In$1(`cdk-table-fixed-layout`,m.fixedLayout)},inputs:{trackBy:`trackBy`,dataSource:`dataSource`,multiTemplateDataRows:[2,`multiTemplateDataRows`,`multiTemplateDataRows`,Pe$1],fixedLayout:[2,`fixedLayout`,`fixedLayout`,Pe$1],recycleRows:[2,`recycleRows`,`recycleRows`,Pe$1]},outputs:{contentChanged:`contentChanged`},exportAs:[`cdkTable`],features:[iy([{provide:ce,useExisting:a},{provide:qe,useValue:null}])],ngContentSelectors:t,decls:5,vars:2,consts:[[`role`,`rowgroup`],[`headerRowOutlet`,``],[`rowOutlet`,``],[`noDataRowOutlet`,``],[`footerRowOutlet`,``]],template:function(s,m){s&1&&(gr(e),ut$3(0),ut$3(1,1),yi$1(2,n,1,0),yi$1(3,i,7,0)(4,r,4,0)),s&2&&(pi(2),Di(m._isServer?2:-1),pi(),Di(m._isNativeHtmlTable?3:4))},dependencies:[Ut,qt,Kt,$t],styles:[`.cdk-table-fixed-layout {
  table-layout: fixed;
}
`],encapsulation:2,changeDetection:1})})()}return a})();function ht(a,l){return a.concat(Array.from(l))}function ka$1(a,l){let e=l.toUpperCase(),t=a.viewContainer.element.nativeElement;for(;t;){let n=t.nodeType===1?t.nodeName:null;if(n===e)return t;if(n===`TABLE`)break;t=t.parentNode}return null}var Oa$1=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=Te$1({type:a});static ɵinj=_e$1({imports:[k1]})}return a})();var Ea$1=new D(`MAT_SORT_DEFAULT_OPTIONS`);var Ae=(()=>{class a{_defaultOptions;_initializedStream=new To(1);sortables=/* @__PURE__ */ new Map;_stateChanges=new U$1;active;start=`asc`;get direction(){return this._direction}set direction(e){this._direction=e}_direction=``;disableClear;disabled=!1;sortChange=new Ce;initialized=this._initializedStream;constructor(e){this._defaultOptions=e}register(e){this.sortables.set(e.id,e)}deregister(e){this.sortables.delete(e.id)}sort(e){this.active!=e.id?(this.active=e.id,this.direction=e.start?e.start:this.start):this.direction=this.getNextSortDirection(e),this.sortChange.emit({active:this.active,direction:this.direction})}getNextSortDirection(e){if(!e)return``;let t=e?.disableClear??this.disableClear??!!this._defaultOptions?.disableClear,n=fi(e.start||this.start,t),i=n.indexOf(this.direction)+1;return i>=n.length&&(i=0),n[i]}ngOnInit(){this._initializedStream.next()}ngOnChanges(){this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete(),this._initializedStream.complete()}static ɵfac=function(t){return new(t||a)(lt$1(Ea$1,8))};static ɵdir=ye$1({type:a,selectors:[[``,`matSort`,``]],hostAttrs:[1,`mat-sort`],inputs:{active:[0,`matSortActive`,`active`],start:[0,`matSortStart`,`start`],direction:[0,`matSortDirection`,`direction`],disableClear:[2,`matSortDisableClear`,`disableClear`,Pe$1],disabled:[2,`matSortDisabled`,`disabled`,Pe$1]},outputs:{sortChange:`matSortChange`},exportAs:[`matSort`],features:[ao]})}return a})();function fi(a,l){let e=[`asc`,`desc`];return a==`desc`&&e.reverse(),l||e.push(``),e}var Na$1=(()=>{class a{_sort=p$1(Ae,{optional:!0});_columnDef=p$1(ve$1,{optional:!0});_changeDetectorRef=p$1(ac);_focusMonitor=p$1(Ec);_elementRef=p$1(pe$2);_ariaDescriber=p$1(S9,{optional:!0});_renderChanges;_animationsDisabled=Do();_recentlyCleared=Bt$2(null);_sortButton;id;arrowPosition=`after`;start;disabled=!1;get sortActionDescription(){return this._sortActionDescription}set sortActionDescription(e){this._updateSortActionDescription(e)}_sortActionDescription=`Sort`;disableClear;constructor(){p$1(Yt).load(jD);let e=p$1(Ea$1,{optional:!0});this._sort,e?.arrowPosition&&(this.arrowPosition=e?.arrowPosition)}ngOnInit(){!this.id&&this._columnDef&&(this.id=this._columnDef.name),this._sort.register(this),this._renderChanges=yI(this._sort._stateChanges,this._sort.sortChange).subscribe(()=>this._changeDetectorRef.markForCheck()),this._sortButton=this._elementRef.nativeElement.querySelector(`.mat-sort-header-container`),this._updateSortActionDescription(this._sortActionDescription)}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(()=>{Promise.resolve().then(()=>this._recentlyCleared.set(null))})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._sort.deregister(this),this._renderChanges?.unsubscribe(),this._sortButton&&this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription)}_toggleOnInteraction(){if(!this._isDisabled()){let e=this._isSorted(),t=this._sort.direction;this._sort.sort(this),this._recentlyCleared.set(e&&!this._isSorted()?t:null)}}_handleKeydown(e){(e.keyCode===32||e.keyCode===13)&&(e.preventDefault(),this._toggleOnInteraction())}_isSorted(){return this._sort.active==this.id&&(this._sort.direction===`asc`||this._sort.direction===`desc`)}_isDisabled(){return this._sort.disabled||this.disabled}_getAriaSortAttribute(){return this._isSorted()?this._sort.direction==`asc`?`ascending`:`descending`:`none`}_renderArrow(){return!this._isDisabled()||this._isSorted()}_updateSortActionDescription(e){this._sortButton&&(this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription),this._ariaDescriber?.describe(this._sortButton,e)),this._sortActionDescription=e}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[`*`,[[``,`matSortHeaderIcon`,``]]],t=[`*`,`[matSortHeaderIcon]`];function n(r,o){r&1&&(yh(),Dn$1(0,`svg`,3),_n$2(1,`path`,4),En$1())}function i(r,o){r&1&&(Dn$1(0,`div`,2),ut$3(1,1,null,n,2,0),En$1())}return Le$1({type:a,selectors:[[``,`mat-sort-header`,``]],hostAttrs:[1,`mat-sort-header`],hostVars:3,hostBindings:function(o,s){o&1&&Pv(`click`,function(){return s._toggleOnInteraction()})(`keydown`,function(c){return s._handleKeydown(c)})(`mouseleave`,function(){return s._recentlyCleared.set(null)}),o&2&&(hr(`aria-sort`,s._getAriaSortAttribute()),In$1(`mat-sort-header-disabled`,s._isDisabled()))},inputs:{id:[0,`mat-sort-header`,`id`],arrowPosition:`arrowPosition`,start:`start`,disabled:[2,`disabled`,`disabled`,Pe$1],sortActionDescription:`sortActionDescription`,disableClear:[2,`disableClear`,`disableClear`,Pe$1]},exportAs:[`matSortHeader`],ngContentSelectors:t,decls:4,vars:17,consts:[[1,`mat-sort-header-container`,`mat-focus-indicator`],[1,`mat-sort-header-content`],[1,`mat-sort-header-arrow`],[`viewBox`,`0 -960 960 960`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M440-240v-368L296-464l-56-56 240-240 240 240-56 56-144-144v368h-80Z`]],template:function(o,s){o&1&&(gr(e),Dn$1(0,`div`,0)(1,`div`,1),ut$3(2),En$1(),yi$1(3,i,3,0,`div`,2),En$1()),o&2&&(In$1(`mat-sort-header-sorted`,s._isSorted())(`mat-sort-header-position-before`,s.arrowPosition===`before`)(`mat-sort-header-descending`,s._sort.direction===`desc`)(`mat-sort-header-ascending`,s._sort.direction===`asc`)(`mat-sort-header-recently-cleared-ascending`,s._recentlyCleared()===`asc`)(`mat-sort-header-recently-cleared-descending`,s._recentlyCleared()===`desc`)(`mat-sort-header-animations-disabled`,s._animationsDisabled),hr(`tabindex`,s._isDisabled()?null:0)(`role`,s._isDisabled()?null:`button`),pi(3),Di(s._renderArrow()?3:-1))},styles:[`.mat-sort-header {
  cursor: pointer;
}

.mat-sort-header-disabled {
  cursor: default;
}

.mat-sort-header-container {
  display: flex;
  align-items: center;
  letter-spacing: normal;
  outline: 0;
}
[mat-sort-header].cdk-keyboard-focused .mat-sort-header-container, [mat-sort-header].cdk-program-focused .mat-sort-header-container {
  border-bottom: var(--%NS%mat-focus-indicator-fallback-border-style, solid) 1px currentColor;
}
.mat-sort-header-container::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 4px) * -1);
}

.mat-sort-header-content {
  display: flex;
  align-items: center;
}

.mat-sort-header-position-before {
  flex-direction: row-reverse;
}

@keyframes _mat-sort-header-recently-cleared-ascending {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-25%);
    opacity: 0;
  }
}
@keyframes _mat-sort-header-recently-cleared-descending {
  from {
    transform: translateY(0) rotate(180deg);
    opacity: 1;
  }
  to {
    transform: translateY(25%) rotate(180deg);
    opacity: 0;
  }
}
.mat-sort-header-arrow {
  height: 12px;
  width: 12px;
  position: relative;
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1), opacity 225ms cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  overflow: visible;
  color: var(--%NS%mat-sort-arrow-color, var(--%NS%mat-sys-on-surface));
}
.mat-sort-header.cdk-keyboard-focused .mat-sort-header-arrow, .mat-sort-header.cdk-program-focused .mat-sort-header-arrow, .mat-sort-header:hover .mat-sort-header-arrow {
  opacity: 0.54;
}
.mat-sort-header .mat-sort-header-sorted .mat-sort-header-arrow {
  opacity: 1;
}
.mat-sort-header-descending .mat-sort-header-arrow {
  transform: rotate(180deg);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transform: translateY(-25%);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-ascending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-recently-cleared-descending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-descending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-animations-disabled .mat-sort-header-arrow {
  transition-duration: 0ms;
  animation-duration: 0ms;
}
.mat-sort-header-arrow > svg, .mat-sort-header-arrow [matSortHeaderIcon] {
  width: 24px;
  height: 24px;
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -12px 0 0 -12px;
  transform: translateZ(0);
}
.mat-sort-header-arrow, [dir=rtl] .mat-sort-header-position-before .mat-sort-header-arrow {
  margin: 0 0 0 6px;
}
.mat-sort-header-position-before .mat-sort-header-arrow, [dir=rtl] .mat-sort-header-arrow {
  margin: 0 6px 0 0;
}
`],encapsulation:2})})()}return a})();var Pa$1=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=Te$1({type:a});static ɵinj=_e$1({imports:[Ac]})}return a})();var Fa$1=(()=>{class a extends Wt$1{stickyCssClass=`mat-mdc-table-sticky`;needsPositionStickyOnElement=!1;static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵcmp=(function(){let e=[[[`caption`]],[[`colgroup`],[`col`]],`*`],t=[`caption`,`colgroup, col`,`*`];function n(o,s){o&1&&ut$3(0,2)}function i(o,s){o&1&&(Bs(0,`thead`,0),Lv(1,1),mf(),Bs(2,`tbody`,2),Lv(3,3)(4,4),mf(),Bs(5,`tfoot`,0),Lv(6,5),mf())}function r(o,s){o&1&&Lv(0,1)(1,3)(2,4)(3,5)}return Le$1({type:a,selectors:[[`mat-table`],[`table`,`mat-table`,``]],hostAttrs:[1,`mat-mdc-table`,`mdc-data-table__table`],hostVars:2,hostBindings:function(s,m){s&2&&In$1(`mat-table-fixed-layout`,m.fixedLayout)},exportAs:[`matTable`],features:[iy([{provide:Wt$1,useExisting:a},{provide:ce,useExisting:a},{provide:qe,useValue:null}]),pr],ngContentSelectors:t,decls:5,vars:2,consts:[[`role`,`rowgroup`],[`headerRowOutlet`,``],[`role`,`rowgroup`,1,`mdc-data-table__content`],[`rowOutlet`,``],[`noDataRowOutlet`,``],[`footerRowOutlet`,``]],template:function(s,m){s&1&&(gr(e),ut$3(0),ut$3(1,1),yi$1(2,n,1,0),yi$1(3,i,7,0)(4,r,4,0)),s&2&&(pi(2),Di(m._isServer?2:-1),pi(),Di(m._isNativeHtmlTable?3:4))},dependencies:[Ut,qt,Kt,$t],styles:[`.mat-mdc-table-sticky {
  position: sticky !important;
}

mat-table {
  display: block;
}

mat-header-row {
  min-height: var(--%NS%mat-table-header-container-height, 56px);
}

mat-row {
  min-height: var(--%NS%mat-table-row-item-container-height, 52px);
}

mat-footer-row {
  min-height: var(--%NS%mat-table-footer-container-height, 52px);
}

mat-row, mat-header-row, mat-footer-row {
  display: flex;
  border-width: 0;
  border-bottom-width: 1px;
  border-style: solid;
  align-items: center;
  box-sizing: border-box;
}

mat-cell:first-of-type, mat-header-cell:first-of-type, mat-footer-cell:first-of-type {
  padding-left: 24px;
}
[dir=rtl] mat-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:first-of-type:not(:only-of-type) {
  padding-left: 0;
  padding-right: 24px;
}
mat-cell:last-of-type, mat-header-cell:last-of-type, mat-footer-cell:last-of-type {
  padding-right: 24px;
}
[dir=rtl] mat-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:last-of-type:not(:only-of-type) {
  padding-right: 0;
  padding-left: 24px;
}

mat-cell, mat-header-cell, mat-footer-cell {
  flex: 1;
  display: flex;
  align-items: center;
  overflow: hidden;
  word-wrap: break-word;
  min-height: inherit;
}

.mat-mdc-table {
  min-width: 100%;
  border: 0;
  border-spacing: 0;
  table-layout: auto;
  white-space: normal;
  background-color: var(--%NS%mat-table-background-color, var(--%NS%mat-sys-surface));
}

.mat-table-fixed-layout {
  table-layout: fixed;
}

.mdc-data-table__cell {
  box-sizing: border-box;
  overflow: hidden;
  text-align: start;
  text-overflow: ellipsis;
}

.mdc-data-table__cell,
.mdc-data-table__header-cell {
  padding: 0 16px;
}

.mat-mdc-header-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-header-container-height, 56px);
  color: var(--%NS%mat-table-header-headline-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-header-headline-font, var(--%NS%mat-sys-title-small-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-header-headline-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-size: var(--%NS%mat-table-header-headline-size, var(--%NS%mat-sys-title-small-size, 14px));
  font-weight: var(--%NS%mat-table-header-headline-weight, var(--%NS%mat-sys-title-small-weight, 500));
}

.mat-mdc-row {
  height: var(--%NS%mat-table-row-item-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
}

.mat-mdc-row,
.mdc-data-table__content {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-table-row-item-label-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-row-item-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-row-item-label-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-row-item-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}

.mat-mdc-footer-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-footer-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-footer-supporting-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-footer-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-footer-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-footer-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-table-footer-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

.mat-mdc-header-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-header-headline-tracking, var(--%NS%mat-sys-title-small-tracking));
  font-weight: inherit;
  line-height: inherit;
  box-sizing: border-box;
  text-overflow: ellipsis;
  overflow: hidden;
  outline: none;
  text-align: start;
}
.mdc-data-table__row:last-child > .mat-mdc-header-cell {
  border-bottom: none;
}

.mat-mdc-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  line-height: inherit;
}
.mdc-data-table__row:last-child > .mat-mdc-cell {
  border-bottom: none;
}

.mat-mdc-footer-cell {
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

mat-row.mat-mdc-row,
mat-header-row.mat-mdc-header-row,
mat-footer-row.mat-mdc-footer-row {
  border-bottom: none;
}

.mat-mdc-table tbody,
.mat-mdc-table tfoot,
.mat-mdc-table thead,
.mat-mdc-cell,
.mat-mdc-footer-cell,
.mat-mdc-header-row,
.mat-mdc-row,
.mat-mdc-footer-row,
.mat-mdc-table .mat-mdc-header-cell {
  background: inherit;
}

.mat-mdc-table mat-header-row.mat-mdc-header-row,
.mat-mdc-table mat-row.mat-mdc-row,
.mat-mdc-table mat-footer-row.mat-mdc-footer-cell {
  height: unset;
}

mat-header-cell.mat-mdc-header-cell,
mat-cell.mat-mdc-cell,
mat-footer-cell.mat-mdc-footer-cell {
  align-self: stretch;
}
`],encapsulation:2,changeDetection:1})})()}return a})();var Aa$1=(()=>{class a extends bt{static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵdir=ye$1({type:a,selectors:[[``,`matCellDef`,``]],features:[iy([{provide:bt,useExisting:a}]),pr]})}return a})();var za$1=(()=>{class a extends yt{static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵdir=ye$1({type:a,selectors:[[``,`matHeaderCellDef`,``]],features:[iy([{provide:yt,useExisting:a}]),pr]})}return a})();var Ba$1=(()=>{class a extends ve$1{get name(){return this._name}set name(e){this._setNameInput(e)}_updateColumnCssClassName(){super._updateColumnCssClassName(),this._columnCssClassName.push(`mat-column-${this.cssClassFriendlyName}`)}static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵdir=ye$1({type:a,selectors:[[``,`matColumnDef`,``]],inputs:{name:[0,`matColumnDef`,`name`]},features:[iy([{provide:ve$1,useExisting:a}]),pr]})}return a})();var La$1=(()=>{class a extends Ta$1{static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵdir=ye$1({type:a,selectors:[[`mat-header-cell`],[`th`,`mat-header-cell`,``]],hostAttrs:[`role`,`columnheader`,1,`mat-mdc-header-cell`,`mdc-data-table__header-cell`],features:[pr]})}return a})();var Ha$1=(()=>{class a extends Ia$1{static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵdir=ye$1({type:a,selectors:[[`mat-cell`],[`td`,`mat-cell`,``]],hostAttrs:[1,`mat-mdc-cell`,`mdc-data-table__cell`],features:[pr]})}return a})();var Va$1=(()=>{class a extends Ue{static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵdir=ye$1({type:a,selectors:[[``,`matHeaderRowDef`,``]],inputs:{columns:[0,`matHeaderRowDef`,`columns`],sticky:[2,`matHeaderRowDefSticky`,`sticky`,Pe$1]},features:[iy([{provide:Ue,useExisting:a}]),pr]})}return a})();var ja$1=(()=>{class a extends vt{static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵdir=ye$1({type:a,selectors:[[``,`matRowDef`,``]],inputs:{columns:[0,`matRowDefColumns`,`columns`],when:[0,`matRowDefWhen`,`when`]},features:[iy([{provide:vt,useExisting:a}]),pr]})}return a})();var Xa=(()=>{class a extends jt{static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵcmp=Le$1({type:a,selectors:[[`mat-header-row`],[`tr`,`mat-header-row`,``]],hostAttrs:[`role`,`row`,1,`mat-mdc-header-row`,`mdc-data-table__header-row`],exportAs:[`matHeaderRow`],features:[iy([{provide:jt,useExisting:a}]),pr],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Lv(0,0)},dependencies:[Me$1],encapsulation:2,changeDetection:1})}return a})();var qa=(()=>{class a extends Xt{static ɵfac=(()=>{let e;return function(n){return(e||(e=hd(a)))(n||a)}})();static ɵcmp=Le$1({type:a,selectors:[[`mat-row`],[`tr`,`mat-row`,``]],hostAttrs:[`role`,`row`,1,`mat-mdc-row`,`mdc-data-table__row`],exportAs:[`matRow`],features:[iy([{provide:Xt,useExisting:a}]),pr],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Lv(0,0)},dependencies:[Me$1],encapsulation:2,changeDetection:1})}return a})();var Ua=(()=>{class a extends wt{_cellSelector=`td, mat-cell, [mat-cell], .mat-cell`;constructor(){super(),this._contentClassNames.push(`mat-mdc-no-data-row`,`mat-mdc-row`,`mdc-data-table__row`),this._cellClassNames.push(`mat-mdc-cell`,`mdc-data-table__cell`,`mat-no-data-cell`)}static ɵfac=function(t){return new(t||a)};static ɵdir=ye$1({type:a,selectors:[[`ng-template`,`matNoDataRow`,``]],features:[iy([{provide:wt,useExisting:a}]),pr]})}return a})();var $a=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=Te$1({type:a});static ɵinj=_e$1({imports:[Oa$1,Ac]})}return a})();var _i=9007199254740991;var $e=class extends R_{_data;_renderData=new Fn([]);_filter=new Fn(``);_internalPageChanges=new U$1;_renderChangesSubscription=null;filteredData;get data(){return this._data.value}set data(l){l=Array.isArray(l)?l:[],this._data.next(l),this._renderChangesSubscription||this._filterData(l)}get filter(){return this._filter.value}set filter(l){this._filter.next(l),this._renderChangesSubscription||this._filterData(this.data)}get sort(){return this._sort}set sort(l){this._sort=l,this._updateChangeSubscription()}_sort;get paginator(){return this._paginator}set paginator(l){this._paginator=l,this._updateChangeSubscription()}_paginator;sortingDataAccessor=(l,e)=>{let t=l[e];if(aD(t)){let n=Number(t);return n<_i?n:t}return t};sortData=(l,e)=>{let t=e.active,n=e.direction;return!t||n==``?l:l.sort((i,r)=>{let o=this.sortingDataAccessor(i,t),s=this.sortingDataAccessor(r,t),m=typeof o,c=typeof s;m!==c&&(m===`number`&&(o+=``),c===`number`&&(s+=``));let _=0;return o!=null&&s!=null?o>s?_=1:o<s&&(_=-1):o!=null?_=1:s!=null&&(_=-1),_*(n==`asc`?1:-1)})};filterPredicate=(l,e)=>{let t=e.trim().toLowerCase();return Object.values(l).some(n=>`${n}`.toLowerCase().includes(t))};constructor(l=[]){super(),this._data=new Fn(l),this._updateChangeSubscription()}_updateChangeSubscription(){let l=this._sort?yI(this._sort.sortChange,this._sort.initialized):nl(null),e=this._paginator?yI(this._paginator.page,this._internalPageChanges,this._paginator.initialized):nl(null),t=this._data,n=al([t,this._filter]).pipe(ge$2(([o])=>this._filterData(o))),i=al([n,l]).pipe(ge$2(([o])=>this._orderData(o))),r=al([i,e]).pipe(ge$2(([o])=>this._pageData(o)));this._renderChangesSubscription?.unsubscribe(),this._renderChangesSubscription=r.subscribe(o=>this._renderData.next(o))}_filterData(l){return this.filteredData=this.filter==null||this.filter===``?l:l.filter(e=>this.filterPredicate(e,this.filter)),this.paginator&&this._updatePaginator(this.filteredData.length),this.filteredData}_orderData(l){return this.sort?this.sortData(l.slice(),this.sort):l}_pageData(l){if(!this.paginator)return l;let e=this.paginator.pageIndex*this.paginator.pageSize;return l.slice(e,e+this.paginator.pageSize)}_updatePaginator(l){Promise.resolve().then(()=>{let e=this.paginator;if(e&&(e.length=l,e.pageIndex>0)){let t=Math.ceil(e.length/e.pageSize)-1||0,n=Math.min(e.pageIndex,t);n!==e.pageIndex&&(e.pageIndex=n,this._internalPageChanges.next())}})}connect(){return this._renderChangesSubscription||this._updateChangeSubscription(),this._renderData}disconnect(){this._renderChangesSubscription?.unsubscribe(),this._renderChangesSubscription=null}};var Ka=class Yt{constructor(){this.column=go.required({alias:`bpaCell`}),this.template=p$1(to)}static{this.ɵfac=function(t){return new(t||Yt)}}static{this.ɵdir=ye$1({type:Yt,selectors:[[`ng-template`,`bpaCell`,``]],inputs:{column:[1,`bpaCell`,`column`]}})}};var Wa=class Ke{constructor(){this.localeId=p$1(bi),this.datePipe=new UT(this.localeId,null,p$1(Gy,{optional:!0}))}transform(e,t,n){if(t&&!this.localeId.startsWith(t))try{return this.datePipe.transform(e,n,void 0,t)}catch(i){}return this.datePipe.transform(e,n)}static{this.ɵfac=function(t){return new(t||Ke)}}static{this.ɵpipe=mo({name:`localizedDate`,type:Ke,pure:!0})}static{this.ɵprov=L$1({token:Ke,factory:Ke.ɵfac})}};var We=(function(a){return a[a.Unknown=-1]=`Unknown`,a[a.Date=0]=`Date`,a[a.Enum=1]=`Enum`,a[a.Number=2]=`Number`,a})(We||{});var yi=class Qt{constructor(){this.columns=go.required(),this.dataset=go([]),this.translateKey=go(`core.components.table.`),this.sortable=go(!0),this.paging=go(!0),this.displayedColumns=go([]),this.columnConfig=go(),this.deleteIcon=go(`skull-crossbones`),this.editIcon=go(`address-card`),this.edit=go(!1),this.delete=go(!1),this.rowClickedObserved=go(!1),this.progress=go(!1),this.loading=go(!0),this.pageSizeOptions=go([10,20,50]),this.rowActions=go([]),this.cellTemplates=go({}),this.defaultSort=go(),this.filter=go(``),this.deleteEvent=s5(),this.editEvent=s5(),this.rowClicked=s5(),this.paginator=c5(Fe),this.sort=c5(Ae),this.translate=p$1(y1),this.datePipe=p$1(Wa),this.dataSource=new $e,p$1(VO).addIcons(i8,n8,l8),yI(this.translate.onLangChange,this.translate.onTranslationChange,this.translate.onFallbackLangChange).pipe(H()).subscribe(()=>this.dataSource.filter=this.getFilter())}ngOnChanges(){this.dataSource=new $e(this.dataset());let e=this.sort();e&&(this.dataSource.sort=e),this.dataSource.sortingDataAccessor=(n,i)=>this.getSortingAccessor(n,i),this.dataSource.filterPredicate=(n,i)=>this.columns().some(r=>this.getText(n,r).toLowerCase().includes(i)),this.dataSource.filter=this.getFilter();let t=this.paginator();t&&(this.dataSource.paginator=t)}ngAfterViewInit(){let e=this.sort();e&&(this.dataSource.sort=e);let t=this.paginator();t&&(this.dataSource.paginator=t)}deleteAction(e){this.deleteEvent.emit(e)}editAction(e){this.editEvent.emit(e)}getFilter(){return this.filter().trim().toLowerCase()}getRowActions(e){return this.rowActions().filter(t=>t.visible?.(e)??!0)}getText(e,t){let n=this.columnConfig()?.[t],i=this.getValue(e,t);if(i==null)return``;switch(n?.type){case We.Date:return this.datePipe.transform(i,this.translate.currentLang(),n.format)??``;case We.Enum:{let r=bt$1(n.args??{},i)??``;return this.translate.instant(`${this.translateKey()}${t}.${r}`.toLowerCase())}}return String(i)}getValue(e,t){let n=this.columnConfig()?.[t]?.getter;return n?n(e):e[t]}getSortingAccessor(e,t){let n=this.columnConfig()?.[t],i=this.getValue(e,t);if(i==null)return null;switch(n?.type){case We.Number:return Number(i);case We.Date:return new Date(i).getTime()}return n?.getter?i:String(i)}static{this.ɵfac=function(t){return new(t||Qt)}}static{this.ɵcmp=(function(){let e=()=>[`loading`],t=u=>({$implicit:u}),n=u=>({element:u}),i=(u,C)=>C.name;function r(u,C){if(u&1&&(Bs(0,`th`,17),xN(1),PN(2,`lowercase`),PN(3,`translate`),mf()),u&2){let p=Qx().$implicit,M=Qx();Ei(M.columnConfig()?.[p]?.cssClass),pi(),ey(BN(3,5,BN(2,3,M.translateKey()+p)))}}function o(u,C){if(u&1&&Lv(0,19),u&2){let p=Qx().$implicit;Ov(`ngTemplateOutlet`,C)(`ngTemplateOutletContext`,FN(2,t,p))}}function s(u,C){if(u&1&&xN(0),u&2){let p=Qx().$implicit,M=Qx().$implicit,z=Qx();gf(` `,z.getText(p,M),` `)}}function m(u,C){if(u&1&&(Bs(0,`td`,18),yi$1(1,o,1,4,`ng-container`,19)(2,s,1,1),mf()),u&2){let p,M=Qx().$implicit,z=Qx();Ei(z.columnConfig()?.[M]?.cssClass),pi(),Di((p=z.cellTemplates()[M])?1:2,p)}}function c(u,C){if(u&1&&(pf(0,2),_v(1,r,4,7,`th`,15)(2,m,3,3,`td`,16),hf()),u&2){let p=C.$implicit;Ov(`matColumnDef`,p)}}function _(u,C){if(u&1&&(Bs(0,`th`,20),xN(1),PN(2,`lowercase`),PN(3,`translate`),mf()),u&2){let p=Qx();pi(),gf(` `,BN(3,3,BN(2,1,p.translateKey()+`actions`)),` `)}}function y(u,C){if(u&1&&(Bs(0,`button`,23),PN(1,`lowercase`),PN(2,`translate`),Pv(`click`,function(M){return M.stopPropagation()}),Rv(3,`fa-icon`,24),mf()),u&2){let p=Qx().$implicit,M=Qx(),z=rN(15);Ov(`matMenuTriggerData`,FN(7,n,p))(`matMenuTriggerFor`,z),hr(`aria-label`,BN(2,5,BN(1,3,M.translateKey()+`actions`)))}}function R(u,C){if(u&1&&(Bs(0,`td`,21),yi$1(1,y,4,9,`button`,22),mf()),u&2){let p=C.$implicit,M=Qx();pi(),Di(M.edit()||M.delete()||M.getRowActions(p).length?1:-1)}}function Ye(u,C){if(u&1&&(Rv(0,`mat-progress-bar`,26),PN(1,`translate`)),u&2){let p=Qx(2);Ov(`mode`,p.loading()?`indeterminate`:`determinate`),hr(`aria-label`,BN(1,2,`bpa.components.table.loading`))}}function Qe(u,C){if(u&1&&(Bs(0,`th`,25),yi$1(1,Ye,2,4,`mat-progress-bar`,26),mf()),u&2){let p=Qx();Ov(`colSpan`,p.displayedColumns().length+1),pi(),Di(p.progress()?1:-1)}}function W(u,C){u&1&&Rv(0,`tr`,27)}function j(u,C){u&1&&Rv(0,`tr`,28)}function Ge(u,C){if(u&1){let p=Zx();Bs(0,`tr`,29),Pv(`click`,function(){let z=ih(p).$implicit,de=Qx();return ah(de.rowClickedObserved()&&de.rowClicked.emit(z))})(`keydown.enter`,function(z){let de=ih(p).$implicit,Zt=Qx();return ah(Zt.rowClickedObserved()&&z.target===z.currentTarget&&Zt.rowClicked.emit(de))}),mf()}if(u&2){let p=Qx();gN(p.rowClickedObserved()?`cursor: pointer`:``),hr(`tabindex`,p.rowClickedObserved()?0:null)}}function Ya(u,C){u&1&&(xN(0),PN(1,`translate`)),u&2&&gf(` `,BN(1,1,`bpa.components.table.empty`),` `)}function Qa(u,C){if(u&1&&(Bs(0,`tr`,30)(1,`td`,31),yi$1(2,Ya,2,3),mf()()),u&2){let p=Qx();pi(),Ov(`colSpan`,p.displayedColumns().length),pi(),Di(p.loading()?-1:2)}}function Ga(u,C){if(u&1&&Rv(0,`mat-paginator`,13),u&2){let p=Qx();Ov(`showFirstLastButtons`,!0)(`pageSizeOptions`,p.pageSizeOptions())}}function Za(u,C){if(u&1){let p=Zx();Bs(0,`button`,33),Pv(`click`,function(){ih(p);let z=Qx().element,de=Qx();return ah(de.editAction(z))}),Rv(1,`fa-icon`,34),Bs(2,`span`),xN(3),PN(4,`translate`),mf()()}if(u&2){let p=Qx(2);pi(),Ov(`icon`,p.editIcon()),pi(2),gf(`\xA0\xA0`,BN(4,2,p.translateKey()+`action.edit`))}}function Ja(u,C){if(u&1){let p=Zx();Bs(0,`button`,33),Pv(`click`,function(){let z=ih(p).$implicit,de=Qx().element;return ah(z.action(de))}),Rv(1,`fa-icon`,34),Bs(2,`span`),xN(3),PN(4,`translate`),mf()()}if(u&2){let p=C.$implicit,M=Qx(2);pi(),Ov(`icon`,p.icon),pi(2),gf(`\xA0\xA0`,BN(4,2,M.translateKey()+`action.`+p.name))}}function ei(u,C){if(u&1){let p=Zx();Bs(0,`button`,33),Pv(`click`,function(){ih(p);let z=Qx().element,de=Qx();return ah(de.deleteAction(z))}),Rv(1,`fa-icon`,34),Bs(2,`span`),xN(3),PN(4,`translate`),mf()()}if(u&2){let p=Qx(2);pi(),Ov(`icon`,p.deleteIcon()),pi(2),gf(`\xA0\xA0`,BN(4,2,p.translateKey()+`action.delete`))}}function ti(u,C){if(u&1&&(yi$1(0,Za,5,4,`button`,32),$x(1,Ja,5,4,`button`,32,i),yi$1(3,ei,5,4,`button`,32)),u&2){let p=C.element,M=Qx();Di(M.edit()?0:-1),pi(),Ux(M.getRowActions(p)),pi(2),Di(M.delete()?3:-1)}}return Le$1({type:Qt,selectors:[[`bpa-inner-table`]],viewQuery:function(C,p){C&1&&$v(p.paginator,Fe,5)(p.sort,Ae,5),C&2&&nN(2)},inputs:{columns:[1,`columns`],dataset:[1,`dataset`],translateKey:[1,`translateKey`],sortable:[1,`sortable`],paging:[1,`paging`],displayedColumns:[1,`displayedColumns`],columnConfig:[1,`columnConfig`],deleteIcon:[1,`deleteIcon`],editIcon:[1,`editIcon`],edit:[1,`edit`],delete:[1,`delete`],rowClickedObserved:[1,`rowClickedObserved`],progress:[1,`progress`],loading:[1,`loading`],pageSizeOptions:[1,`pageSizeOptions`],rowActions:[1,`rowActions`],cellTemplates:[1,`cellTemplates`],defaultSort:[1,`defaultSort`],filter:[1,`filter`]},outputs:{deleteEvent:`deleteEvent`,editEvent:`editEvent`,rowClicked:`rowClicked`},features:[iy([Wa]),ao],decls:17,vars:11,consts:[[`menu`,`matMenu`],[`mat-table`,``,`matSort`,``,1,`mat-elevation-z8`,3,`dataSource`,`matSortActive`,`matSortDirection`,`matSortDisabled`],[3,`matColumnDef`],[`matColumnDef`,`actions`],[`mat-header-cell`,``,`style`,`text-align: center; width: 1px`,4,`matHeaderCellDef`],[`mat-cell`,``,`style`,`text-align: center`,4,`matCellDef`],[`matColumnDef`,`loading`],[`style`,`padding: 0`,3,`colSpan`,4,`matHeaderCellDef`],[`mat-header-row`,``,4,`matHeaderRowDef`,`matHeaderRowDefSticky`],[`mat-header-row`,``,`style`,`height: auto`,4,`matHeaderRowDef`,`matHeaderRowDefSticky`],[`mat-row`,``,3,`style`,`click`,`keydown.enter`,4,`matRowDef`,`matRowDefColumns`],[`class`,`mat-mdc-row`,4,`matNoDataRow`],[1,`spacer`],[3,`showFirstLastButtons`,`pageSizeOptions`],[`matMenuContent`,``],[`mat-header-cell`,``,`mat-sort-header`,``,3,`class`,4,`matHeaderCellDef`],[`mat-cell`,``,3,`class`,4,`matCellDef`],[`mat-header-cell`,``,`mat-sort-header`,``],[`mat-cell`,``],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`mat-header-cell`,``,2,`text-align`,`center`,`width`,`1px`],[`mat-cell`,``,2,`text-align`,`center`],[`mat-icon-button`,``,3,`matMenuTriggerData`,`matMenuTriggerFor`],[`mat-icon-button`,``,3,`click`,`matMenuTriggerData`,`matMenuTriggerFor`],[`icon`,`ellipsis-vertical`],[2,`padding`,`0`,3,`colSpan`],[3,`mode`],[`mat-header-row`,``],[`mat-header-row`,``,2,`height`,`auto`],[`mat-row`,``,3,`click`,`keydown.enter`],[1,`mat-mdc-row`],[1,`mat-mdc-cell`,`empty`,3,`colSpan`],[`mat-menu-item`,``],[`mat-menu-item`,``,3,`click`],[3,`icon`]],template:function(C,p){C&1&&(Bs(0,`table`,1),$x(1,c,3,1,`ng-container`,2,Hx),pf(3,3),_v(4,_,4,5,`th`,4)(5,R,2,1,`td`,5),hf(),pf(6,6),_v(7,Qe,2,2,`th`,7),hf(),_v(8,W,1,0,`tr`,8)(9,j,1,0,`tr`,9)(10,Ge,1,3,`tr`,10)(11,Qa,3,2,`tr`,11),mf(),Rv(12,`div`,12),yi$1(13,Ga,1,2,`mat-paginator`,13),Bs(14,`mat-menu`,null,0),_v(16,ti,4,2,`ng-template`,14),mf()),C&2&&(Ov(`dataSource`,p.dataSource)(`matSortActive`,p.defaultSort()?.active??``)(`matSortDirection`,p.defaultSort()?.direction??``)(`matSortDisabled`,!p.sortable()),pi(),Ux(p.columns()),pi(7),Ov(`matHeaderRowDef`,p.displayedColumns())(`matHeaderRowDefSticky`,!0),pi(),Ov(`matHeaderRowDef`,RN(10,e))(`matHeaderRowDefSticky`,!0),pi(),Ov(`matRowDefColumns`,p.displayedColumns()),pi(3),Di(p.paging()&&p.dataset()?13:-1))},dependencies:[dq,uq,H7,tA,va$1,Ee,Xe,ba$1,ya$1,wa$1,Fe,Sa$1,Da$1,Pa$1,Ae,Na$1,$a,Fa$1,za$1,Va$1,Ba$1,Aa$1,ja$1,La$1,Ha$1,Xa,qa,Ua,LT,VT,$3],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;flex:1}table[_ngcontent-%COMP%]{width:100%}.spacer[_ngcontent-%COMP%]{flex:1}mat-paginator[_ngcontent-%COMP%]{position:sticky;bottom:0}.empty[_ngcontent-%COMP%]{padding:16px;text-align:center}`]})})()}};var Xo=class Gt{constructor(){this.columns=go.required(),this.dataset=go([]),this.translateKey=go(`core.components.table.`),this.columnConfig=go(),this.progressBar=go(`always`),this.sortable=go(!0),this.paging=go(!0),this.deleteIcon=go(`skull-crossbones`),this.editIcon=go(`address-card`),this.pageSizeOptions=go([10,20,50]),this.actions=go({delete:!1,edit:!1,rowClicked:!1}),this.rowActions=go([]),this.defaultSort=go(),this.filter=go(``),this.cells=u5(Ka),this.cellTemplates=nc(()=>Object.fromEntries(this.cells().map(e=>[e.column(),e.template]))),this.rowClicked=s5(),this.deleteEvent=s5(),this.editEvent=s5(),this.loading=!0,this.innerData=[]}get progress(){let e=this.progressBar();return e===`always`||e===`auto`&&this.loading}ngOnChanges(){this.displayedColumns=[...this.columns()],(this.actions().delete||this.actions().edit||this.rowActions().length)&&this.displayedColumns.push(`actions`),this.loading=!this.dataset(),this.loading||(this.innerData=this.dataset())}deleteAction(e){this.deleteEvent.emit(e)}editAction(e){this.editEvent.emit(e)}static{this.ɵfac=function(t){return new(t||Gt)}}static{this.ɵcmp=(function(){let e=[`*`];function t(n,i){if(n&1){let r=Zx();Bs(0,`bpa-inner-table`,1),Pv(`deleteEvent`,function(s){ih(r);let m=Qx();return ah(m.deleteAction(s))})(`editEvent`,function(s){ih(r);let m=Qx();return ah(m.editAction(s))})(`rowClicked`,function(s){ih(r);let m=Qx();return ah(m.rowClicked.emit(s))}),ut$3(1),mf()}if(n&2){let r=Qx();Ov(`columnConfig`,r.columnConfig())(`columns`,r.columns())(`sortable`,r.sortable())(`paging`,r.paging())(`edit`,r.actions().edit)(`delete`,r.actions().delete)(`editIcon`,r.editIcon())(`deleteIcon`,r.deleteIcon())(`rowClickedObserved`,r.actions().rowClicked)(`translateKey`,r.translateKey())(`dataset`,r.innerData)(`displayedColumns`,r.displayedColumns)(`progress`,r.progress)(`loading`,r.loading)(`pageSizeOptions`,r.pageSizeOptions())(`rowActions`,r.rowActions())(`cellTemplates`,r.cellTemplates())(`defaultSort`,r.defaultSort())(`filter`,r.filter())}}return Le$1({type:Gt,selectors:[[`bpa-table`]],contentQueries:function(i,r,o){i&1&&Hv(o,r.cells,Ka,4),i&2&&nN()},inputs:{columns:[1,`columns`],dataset:[1,`dataset`],translateKey:[1,`translateKey`],columnConfig:[1,`columnConfig`],progressBar:[1,`progressBar`],sortable:[1,`sortable`],paging:[1,`paging`],deleteIcon:[1,`deleteIcon`],editIcon:[1,`editIcon`],pageSizeOptions:[1,`pageSizeOptions`],actions:[1,`actions`],rowActions:[1,`rowActions`],defaultSort:[1,`defaultSort`],filter:[1,`filter`]},outputs:{rowClicked:`rowClicked`,deleteEvent:`deleteEvent`,editEvent:`editEvent`},features:[ao],ngContentSelectors:e,decls:1,vars:1,consts:[[3,`columnConfig`,`columns`,`sortable`,`paging`,`edit`,`delete`,`editIcon`,`deleteIcon`,`rowClickedObserved`,`translateKey`,`dataset`,`displayedColumns`,`progress`,`loading`,`pageSizeOptions`,`rowActions`,`cellTemplates`,`defaultSort`,`filter`],[3,`deleteEvent`,`editEvent`,`rowClicked`,`columnConfig`,`columns`,`sortable`,`paging`,`edit`,`delete`,`editIcon`,`deleteIcon`,`rowClickedObserved`,`translateKey`,`dataset`,`displayedColumns`,`progress`,`loading`,`pageSizeOptions`,`rowActions`,`cellTemplates`,`defaultSort`,`filter`]],template:function(i,r){i&1&&(gr(),yi$1(0,t,2,19,`bpa-inner-table`,0)),i&2&&Di(r.innerData&&r.displayedColumns?0:-1)},dependencies:[yi],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;flex:1}`]})})()}};var vi=class Ct{constructor(){this.translate=p$1(y1),this.changes=new U$1,yI(this.translate.onLangChange,this.translate.onTranslationChange,this.translate.onFallbackLangChange).pipe(H()).subscribe(()=>this.changes.next())}get itemsPerPageLabel(){return this.translate.instant(`bpa.components.table.items-per-page`)}get firstPageLabel(){return this.translate.instant(`bpa.components.table.first-page`)}get lastPageLabel(){return this.translate.instant(`bpa.components.table.last-page`)}get nextPageLabel(){return this.translate.instant(`bpa.components.table.next-page`)}get previousPageLabel(){return this.translate.instant(`bpa.components.table.previous-page`)}getRangeLabel(e,t,n){if(n===0)return``;let i=Math.ceil(n/t);return this.translate.instant(`bpa.components.table.page`,{page:e+1,amountPages:i})}static{this.ɵfac=function(t){return new(t||Ct)}}static{this.ɵprov=L$1({token:Ct,factory:Ct.ɵfac})}};function qo(){return Za([{provide:Bt,useClass:vi}])}var y=class{_document;_textarea;constructor(n,i){this._document=i;let e=this._textarea=this._document.createElement(`textarea`),t=e.style;t.position=`fixed`,t.top=t.opacity=`0`,t.left=`-999em`,e.setAttribute(`aria-hidden`,`true`),e.value=n,e.readOnly=!0,(this._document.fullscreenElement||this._document.body).appendChild(e)}copy(){let n=this._textarea,i=!1;try{if(n){let e=this._document.activeElement;n.select(),n.setSelectionRange(0,n.value.length),i=this._document.execCommand(`copy`),e&&e.focus()}}catch(e){}return i}destroy(){let n=this._textarea;n&&(n.remove(),this._textarea=void 0)}};var B=(()=>{class o{_document=p$1(j$1);copy(i){let e=this.beginCopy(i),t=e.copy();return e.destroy(),t}beginCopy(i){return new y(i,this._document)}static ɵfac=function(e){return new(e||o)};static ɵprov=B$2({token:o,factory:o.ɵfac})}return o})();var oe=(()=>{class o{constructor(){this.code=go.required(),this.language=go(``),this.copied=Bt$2(!1),this.faCopy=o8,this.faCheck=r8,this.clipboard=p$1(B)}copy(){this.clipboard.copy(this.code())&&(this.copied.set(!0),clearTimeout(this.timeout),this.timeout=setTimeout(()=>this.copied.set(!1),2e3))}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=Le$1({type:o,selectors:[[`app-code-block`]],inputs:{code:[1,`code`],language:[1,`language`]},decls:13,vars:14,consts:[[1,`header`],[1,`language`],[`mat-icon-button`,``,`type`,`button`,1,`copy`,3,`click`,`matTooltip`],[3,`icon`],[`aria-live`,`polite`,1,`sr-only`]],template:function(e,t){e&1&&(Bs(0,`div`,0)(1,`span`,1),xN(2),mf(),Bs(3,`button`,2),PN(4,`translate`),PN(5,`translate`),Pv(`click`,function(){return t.copy()}),Rv(6,`fa-icon`,3),mf()(),Bs(7,`pre`)(8,`code`),xN(9),mf()(),Bs(10,`span`,4),xN(11),PN(12,`translate`),mf()),e&2&&(pi(2),ey(t.language()),pi(),In$1(`copied`,t.copied()),Ov(`matTooltip`,BN(4,8,t.copied()?`content.code.copied`:`content.code.copy`)),hr(`aria-label`,BN(5,10,`content.code.copy`)),pi(3),Ov(`icon`,t.copied()?t.faCheck:t.faCopy),pi(3),ey(t.code()),pi(2),ey(t.copied()?BN(12,12,`content.code.copied`):``))},dependencies:[tA,h3,uq,$3],styles:[`[_nghost-%COMP%]{display:block;margin:12px 0 24px;border-radius:10px;overflow:hidden;background:#1e1e2e;color:#cdd6f4;box-shadow:0 4px 14px #0000001f}.header[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;height:40px;padding:0 4px 0 16px;background:#181825;border-bottom:1px solid #313244}.language[_ngcontent-%COMP%]{font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:#a6adc8}.copy[_ngcontent-%COMP%]{--%NS%mat-icon-button-state-layer-size: 36px;width:36px;height:36px;padding:0;font-size:14px;color:#a6adc8}.copy[_ngcontent-%COMP%]:hover{color:#cdd6f4}.copy.copied[_ngcontent-%COMP%]{color:#a6e3a1}pre[_ngcontent-%COMP%]{margin:0;padding:16px;overflow-x:auto;font-family:JetBrains Mono,Fira Code,Consolas,monospace;font-size:13px;line-height:1.6}.sr-only[_ngcontent-%COMP%]{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}`]})}}return o})();function Hn(n){let t=Math.floor(Math.abs(n)),e=n.toString().replace(/^[^.]*\.?/,``).length;return t===1&&e===0?1:5}var kn=[`de`,[[`AM`,`PM`]],void 0,[[`S`,`M`,`D`,`M`,`D`,`F`,`S`],[`So.`,`Mo.`,`Di.`,`Mi.`,`Do.`,`Fr.`,`Sa.`],[`Sonntag`,`Montag`,`Dienstag`,`Mittwoch`,`Donnerstag`,`Freitag`,`Samstag`],[`So.`,`Mo.`,`Di.`,`Mi.`,`Do.`,`Fr.`,`Sa.`]],[[`S`,`M`,`D`,`M`,`D`,`F`,`S`],[`So`,`Mo`,`Di`,`Mi`,`Do`,`Fr`,`Sa`],[`Sonntag`,`Montag`,`Dienstag`,`Mittwoch`,`Donnerstag`,`Freitag`,`Samstag`],[`So.`,`Mo.`,`Di.`,`Mi.`,`Do.`,`Fr.`,`Sa.`]],[[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],[`Jan.`,`Feb.`,`März`,`Apr.`,`Mai`,`Juni`,`Juli`,`Aug.`,`Sept.`,`Okt.`,`Nov.`,`Dez.`],[`Januar`,`Februar`,`März`,`April`,`Mai`,`Juni`,`Juli`,`August`,`September`,`Oktober`,`November`,`Dezember`]],[[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],[`Jan`,`Feb`,`Mär`,`Apr`,`Mai`,`Jun`,`Jul`,`Aug`,`Sep`,`Okt`,`Nov`,`Dez`],[`Januar`,`Februar`,`März`,`April`,`Mai`,`Juni`,`Juli`,`August`,`September`,`Oktober`,`November`,`Dezember`]],[[`v. Chr.`,`n. Chr.`]],1,[6,0],[`dd.MM.yy`,`dd.MM.y`,`d. MMMM y`,`EEEE, d. MMMM y`],[`HH:mm`,`HH:mm:ss`,`HH:mm:ss z`,`HH:mm:ss zzzz`],[`{1}, {0}`,void 0,void 0,void 0],[`,`,`.`,`;`,`%`,`+`,`-`,`E`,`·`,`‰`,`∞`,`NaN`,`:`],[`#,##0.###`,`#,##0\xA0%`,`#,##0.00\xA0¤`,`#E0`],`EUR`,`€`,`Euro`,{ATS:[`öS`],AUD:[`AU$`,`$`],BGM:[`BGK`],BGO:[`BGJ`],BYN:[void 0,`р.`],CUC:[void 0,`Cub$`],DEM:[`DM`],FKP:[void 0,`Fl£`],GHS:[void 0,`₵`],GNF:[void 0,`F.G.`],KMF:[void 0,`FC`],PHP:[void 0,`₱`],RON:[void 0,`L`],RUR:[void 0,`р.`],RWF:[void 0,`F.Rw`],SYP:[void 0,`SYP`],THB:[`฿`],TWD:[`NT$`],XXX:[],ZMW:[void 0,`K`]},`ltr`,Hn];var Tn=new D(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var Sn=new D(`MatButtonToggleGroup`);var qn={provide:Le,useExisting:Ua$1(()=>me),multi:!0};var Gt=class{source;value;constructor(v,t){this.source=v,this.value=t}};var me=(()=>{class n{_changeDetector=p$1(ac);_dir=p$1(oA,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(t){this._name=t,this._markButtonsForCheck()}_name=p$1(Qf).getId(`mat-button-toggle-group-`);vertical=!1;get value(){let t=this._selectionModel?this._selectionModel.selected:[];return this.multiple?t.map(e=>e.value):t[0]?t[0].value:void 0}set value(t){this._setSelectionByValue(t),this.valueChange.emit(this.value)}valueChange=new Ce;get selected(){let t=this._selectionModel?this._selectionModel.selected:[];return this.multiple?t:t[0]||null}get multiple(){return this._multiple}set multiple(t){this._multiple=t,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}change=new Ce;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(t){this._hideMultipleSelectionIndicator=t,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let t=p$1(Tn,{optional:!0});this.appearance=t&&t.appearance?t.appearance:`standard`,this._hideSingleSelectionIndicator=t?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=t?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new p(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(t=>t.checked)),this.multiple||this._initializeTabIndex()}writeValue(t){this.value=t,this._changeDetector.markForCheck()}registerOnChange(t){this._controlValueAccessorChangeFn=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t}_keydown(t){if(this.multiple||this.disabled||SD(t))return;let a=t.target.id,i=this._buttonToggles.toArray().findIndex(o=>o.buttonId===a),r=null;switch(t.keyCode){case 32:case 13:r=this._buttonToggles.get(i)||null;break;case 38:r=this._getNextButton(i,-1);break;case 37:r=this._getNextButton(i,this.dir===`ltr`?-1:1);break;case 40:r=this._getNextButton(i,1);break;case 39:r=this._getNextButton(i,this.dir===`ltr`?1:-1);break;default:return}r&&(t.preventDefault(),r._onButtonClick(),r.focus())}_emitChangeEvent(t){let e=new Gt(t,this.value);this._rawValue=e.value,this._controlValueAccessorChangeFn(e.value),this.change.emit(e)}_syncButtonToggle(t,e,a=!1,i=!1){!this.multiple&&this.selected&&!t.checked&&(this.selected.checked=!1),this._selectionModel?e?this._selectionModel.select(t):this._selectionModel.deselect(t):i=!0,i?Promise.resolve().then(()=>this._updateModelValue(t,a)):this._updateModelValue(t,a)}_isSelected(t){return this._selectionModel&&this._selectionModel.isSelected(t)}_isPrechecked(t){return typeof this._rawValue>`u`?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(e=>t.value!=null&&e===t.value):t.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(t=>{t.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let t=0;t<this._buttonToggles.length;t++){let e=this._buttonToggles.get(t);if(!e.disabled){e.tabIndex=0;break}}}_getNextButton(t,e){let a=this._buttonToggles;for(let i=1;i<=a.length;i++){let r=(t+e*i+a.length)%a.length,o=a.get(r);if(o&&!o.disabled)return o}return null}_setSelectionByValue(t){if(this._rawValue=t,!this._buttonToggles)return;let e=this._buttonToggles.toArray();if(this.multiple&&t?(this._clearSelection(),t.forEach(a=>this._selectValue(a,e))):(this._clearSelection(),this._selectValue(t,e)),!this.multiple&&e.every(a=>a.tabIndex===-1)){for(let a of e)if(!a.disabled){a.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(t=>{t.checked=!1,this.multiple||(t.tabIndex=-1)})}_selectValue(t,e){for(let a of e)if(a.value===t){a.checked=!0,this._selectionModel.select(a),this.multiple||(a.tabIndex=0);break}}_updateModelValue(t,e){e&&this._emitChangeEvent(t),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(t=>t._markForCheck())}static ɵfac=function(e){return new(e||n)};static ɵdir=ye$1({type:n,selectors:[[`mat-button-toggle-group`]],contentQueries:function(e,a,i){if(e&1&&Bv(i,Vt,5),e&2){let r;eN(r=tN())&&(a._buttonToggles=r)}},hostAttrs:[1,`mat-button-toggle-group`],hostVars:6,hostBindings:function(e,a){e&1&&Pv(`keydown`,function(r){return a._keydown(r)}),e&2&&(hr(`role`,a.multiple?`group`:`radiogroup`)(`aria-disabled`,a.disabled),In$1(`mat-button-toggle-vertical`,a.vertical)(`mat-button-toggle-group-appearance-standard`,a.appearance===`standard`))},inputs:{appearance:`appearance`,name:`name`,vertical:[2,`vertical`,`vertical`,Pe$1],value:`value`,multiple:[2,`multiple`,`multiple`,Pe$1],disabled:[2,`disabled`,`disabled`,Pe$1],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Pe$1],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,Pe$1],hideMultipleSelectionIndicator:[2,`hideMultipleSelectionIndicator`,`hideMultipleSelectionIndicator`,Pe$1]},outputs:{valueChange:`valueChange`,change:`change`},exportAs:[`matButtonToggleGroup`],features:[iy([qn,{provide:Sn,useExisting:n}])]})}return n})();var Vt=(()=>{class n{_changeDetectorRef=p$1(ac);_elementRef=p$1(pe$2);_focusMonitor=p$1(Ec);_idGenerator=p$1(Qf);_animationDisabled=Do();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(t){this._tabIndex.set(t)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(t){this._appearance=t}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(t){t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(t){this._disabled=t}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t}_disabledInteractive;change=new Ce;constructor(){p$1(Yt).load(jD);let t=p$1(Sn,{optional:!0}),e=p$1(new dy(`tabindex`),{optional:!0})||``,a=p$1(Tn,{optional:!0});this._tabIndex=Bt$2(parseInt(e)||0),this.buttonToggleGroup=t,this._appearance=a&&a.appearance?a.appearance:`standard`,this._disabledInteractive=a?.disabledInteractive??!1}ngOnInit(){let t=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),t&&(t._isPrechecked(this)?this.checked=!0:t._isSelected(this)!==this._checked&&t._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let t=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),t&&t._isSelected(this)&&t._syncButtonToggle(this,!1,!1,!0)}focus(t){this._buttonElement.nativeElement.focus(t)}_onButtonClick(){if(this.disabled)return;let t=this.isSingleSelector()?!0:!this._checked;if(t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let e=this.buttonToggleGroup._buttonToggles.find(a=>a.tabIndex===0);e&&(e.tabIndex=-1),this.tabIndex=0}this.change.emit(new Gt(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`button`],e=[`*`];function a(i,r){if(i&1&&(Bs(0,`div`,2),Rv(1,`mat-pseudo-checkbox`,6),mf()),i&2){let o=Qx();pi(),Ov(`disabled`,o.disabled)}}return Le$1({type:n,selectors:[[`mat-button-toggle`]],viewQuery:function(r,o){if(r&1&&Vv(t,5),r&2){let T;eN(T=tN())&&(o._buttonElement=T.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(r,o){r&1&&Pv(`focus`,function(){return o.focus()}),r&2&&(hr(`aria-label`,null)(`aria-labelledby`,null)(`id`,o.id)(`name`,null),In$1(`mat-button-toggle-standalone`,!o.buttonToggleGroup)(`mat-button-toggle-checked`,o.checked)(`mat-button-toggle-disabled`,o.disabled)(`mat-button-toggle-disabled-interactive`,o.disabledInteractive)(`mat-button-toggle-appearance-standard`,o.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,Pe$1],appearance:`appearance`,checked:[2,`checked`,`checked`,Pe$1],disabled:[2,`disabled`,`disabled`,Pe$1],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Pe$1]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:e,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(r,o){if(r&1&&(gr(),Bs(0,`button`,1,0),Pv(`click`,function(){return o._onButtonClick()}),yi$1(2,a,2,1,`div`,2),Bs(3,`span`,3),ut$3(4),mf()(),Rv(5,`span`,4)(6,`span`,5)),r&2){let T=rN(1);Ov(`id`,o.buttonId)(`disabled`,o.disabled&&!o.disabledInteractive||null),hr(`role`,o.isSingleSelector()?`radio`:`button`)(`tabindex`,o.disabled&&!o.disabledInteractive?-1:o.tabIndex)(`aria-pressed`,o.isSingleSelector()?null:o.checked)(`aria-checked`,o.isSingleSelector()?o.checked:null)(`name`,o._getButtonName())(`aria-label`,o.ariaLabel)(`aria-labelledby`,o.ariaLabelledby)(`aria-disabled`,o.disabled&&o.disabledInteractive?`true`:null),pi(2),Di(o.buttonToggleGroup&&(!o.buttonToggleGroup.multiple&&!o.buttonToggleGroup.hideSingleSelectionIndicator||o.buttonToggleGroup.multiple&&!o.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),pi(4),Ov(`matRippleTrigger`,T)(`matRippleDisabled`,o.disableRipple||o.disabled)}},dependencies:[l7,I$1],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--%NS%mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--%NS%mat-button-toggle-legacy-text-color);
  font-family: var(--%NS%mat-button-toggle-legacy-label-text-font);
  font-size: var(--%NS%mat-button-toggle-legacy-label-text-size);
  line-height: var(--%NS%mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--%NS%mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--%NS%mat-button-toggle-legacy-label-text-tracking);
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-state-background-color);
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--%NS%mat-button-toggle-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-button-toggle-background-color, transparent);
  font-family: var(--%NS%mat-button-toggle-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-toggle-label-text-size, var(--%NS%mat-sys-label-large-size));
  line-height: var(--%NS%mat-button-toggle-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-weight: var(--%NS%mat-button-toggle-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-button-toggle-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-toggle-selected-state-background-color, var(--%NS%mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--%NS%mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--%NS%mat-button-toggle-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--%NS%mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--%NS%mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--%NS%mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
`],encapsulation:2})})()}return n})();var wn=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=Te$1({type:n});static ɵinj=_e$1({imports:[HD,Vt,Ac]})}return n})();var Qn=new D(`MatTabContent`);var fe=(()=>{class n{template=p$1(to);static ɵfac=function(e){return new(e||n)};static ɵdir=ye$1({type:n,selectors:[[``,`matTabContent`,``]],features:[iy([{provide:Qn,useExisting:n}])]})}return n})();var Kn=new D(`MatTabLabel`);var Nn=new D(`MAT_TAB`);var Un=(()=>{class n extends I0{_closestTab=p$1(Nn,{optional:!0});static ɵfac=(()=>{let t;return function(a){return(t||(t=hd(n)))(a||n)}})();static ɵdir=ye$1({type:n,selectors:[[``,`mat-tab-label`,``],[``,`matTabLabel`,``]],features:[iy([{provide:Kn,useExisting:n}]),pr]})}return n})();var Rn=new D(`MAT_TAB_GROUP`);var _e=(()=>{class n{_viewContainerRef=p$1(fo);_closestTabGroup=p$1(Rn,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(t){this._setTemplateLabelInput(t)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel=``;ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new U$1;position=null;origin=null;isActive=!1;constructor(){p$1(Yt).load(jD)}ngOnChanges(t){(Object.hasOwn(t,`textLabel`)||Object.hasOwn(t,`disabled`))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new r2(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(t){t&&t._closestTab===this&&(this._templateLabel=t)}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`*`];function e(a,i){a&1&&ut$3(0)}return Le$1({type:n,selectors:[[`mat-tab`]],contentQueries:function(i,r,o){if(i&1&&Bv(o,Un,5)(o,fe,7,to),i&2){let T;eN(T=tN())&&(r.templateLabel=T.first),eN(T=tN())&&(r._explicitContent=T.first)}},viewQuery:function(i,r){if(i&1&&Vv(to,7),i&2){let o;eN(o=tN())&&(r._implicitContent=o.first)}},hostAttrs:[`hidden`,``],hostVars:1,hostBindings:function(i,r){i&2&&hr(`id`,null)},inputs:{disabled:[2,`disabled`,`disabled`,Pe$1],textLabel:[0,`label`,`textLabel`],ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],labelClass:`labelClass`,bodyClass:`bodyClass`,id:`id`},exportAs:[`matTab`],features:[iy([{provide:Nn,useExisting:n}]),ao],ngContentSelectors:t,decls:1,vars:0,template:function(i,r){i&1&&(gr(),Iv(0,e,1,0,`ng-template`))},encapsulation:2,changeDetection:1})})()}return n})();var be=`mdc-tab-indicator--active`;var In=`mdc-tab-indicator--no-transition`;var ue=class{_items;_currentItem;constructor(v){this._items=v}hide(){this._items.forEach(v=>v.deactivateInkBar()),this._currentItem=void 0}alignToElement(v){let t=this._items.find(a=>a.elementRef.nativeElement===v),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let a=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(a),this._currentItem=t}}};var Zn=(()=>{class n{_elementRef=p$1(pe$2);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(be);return}let a=e.getBoundingClientRect(),i=t.width/a.width,r=t.left-a.left;e.classList.add(In),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${r}px) scaleX(${i})`),e.getBoundingClientRect(),e.classList.remove(In),e.classList.add(be),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(be)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement(`span`),a=this._inkBarContentElement=t.createElement(`span`);e.className=`mdc-tab-indicator`,a.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(e){return new(e||n)};static ɵdir=ye$1({type:n,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,Pe$1]}})}return n})();var En=(()=>{class n extends Zn{elementRef=p$1(pe$2);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static ɵfac=(()=>{let t;return function(a){return(t||(t=hd(n)))(a||n)}})();static ɵdir=ye$1({type:n,selectors:[[``,`matTabLabelWrapper`,``]],hostVars:3,hostBindings:function(e,a){e&2&&(hr(`aria-disabled`,!!a.disabled),In$1(`mat-mdc-tab-disabled`,a.disabled))},inputs:{disabled:[2,`disabled`,`disabled`,Pe$1]},features:[pr]})}return n})();var Mn={passive:!0};var Jn=650;var Yn=100;function pe(n){let v=n+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(v)?`${n}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(v)?v:``}var Xn=(()=>{class n{_elementRef=p$1(pe$2);_changeDetectorRef=p$1(ac);_viewportRuler=p$1(t2);_dir=p$1(oA,{optional:!0});_ngZone=p$1(V);_platform=p$1(Ae$1);_sharedResizeObserver=p$1(He$1);_injector=p$1(Z$2);_renderer=p$1(vn$1);_animationsDisabled=Do();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new U$1;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new U$1;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new Ce;indexFocused=new Ce;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),Mn),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),Mn))}ngAfterContentInit(){let t=this._dir?this._dir.change:nl(`ltr`),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(Pn$1(32),ko(this._destroyed)),a=this._viewportRuler.change(150).pipe(ko(this._destroyed)),i=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new Kf(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),Fd(i,{injector:this._injector}),yI(t,a,e,this._items.changes,this._itemsResized()).pipe(ko(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),i()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(r=>{this.indexFocused.emit(r),this._setTabFocus(r)})}_itemsResized(){return typeof ResizeObserver!=`function`?xo:this._items.changes.pipe(ba$2(this._items),_p(t=>new k$2(e=>this._ngZone.runOutsideAngular(()=>{let a=new ResizeObserver(i=>e.next(i));return t.forEach(i=>a.observe(i.elementRef.nativeElement)),()=>{a.disconnect()}}))),Ao(1),Ln$1(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!SD(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()===`ltr`?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,a=(t==`before`?-1:1)*e/3;return this._scrollTo(this._scrollDistance+a)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let a=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:i,offsetWidth:r}=e.elementRef.nativeElement,o,T;this._getLayoutDirection()==`ltr`?(o=i,T=o+r):(T=this._tabListInner.nativeElement.offsetWidth-i,o=T-r);let M=this.scrollDistance,c=this.scrollDistance+a;o<M?this.scrollDistance-=M-o:T>c&&(this.scrollDistance+=Math.min(T-c,o-M))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let a=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;a||(this.scrollDistance=0),a!==this._showPaginationControls&&(this._showPaginationControls=a,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),At$2(Jn,Yn).pipe(ko(yI(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:a,distance:i}=this._scrollHeader(t);(i===0||i>=a)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static ɵfac=function(e){return new(e||n)};static ɵdir=ye$1({type:n,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,Pe$1],selectedIndex:[2,`selectedIndex`,`selectedIndex`,wi]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return n})();var ta=(()=>{class n extends Xn{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new ue(this._items),super.ngAfterContentInit()}_itemSelected(t){t.preventDefault()}static ɵfac=(()=>{let t;return function(a){return(t||(t=hd(n)))(a||n)}})();static ɵcmp=(function(){let t=[`tabListContainer`],e=[`tabList`],a=[`tabListInner`],i=[`nextPaginator`],r=[`previousPaginator`];return Le$1({type:n,selectors:[[`mat-tab-header`]],contentQueries:function(M,c,u){if(M&1&&Bv(u,En,4),M&2){let f;eN(f=tN())&&(c._items=f)}},viewQuery:function(M,c){if(M&1&&Vv(t,7)(e,7)(a,7)(i,5)(r,5),M&2){let u;eN(u=tN())&&(c._tabListContainer=u.first),eN(u=tN())&&(c._tabList=u.first),eN(u=tN())&&(c._tabListInner=u.first),eN(u=tN())&&(c._nextPaginator=u.first),eN(u=tN())&&(c._previousPaginator=u.first)}},hostAttrs:[1,`mat-mdc-tab-header`],hostVars:4,hostBindings:function(M,c){M&2&&In$1(`mat-mdc-tab-header-pagination-controls-enabled`,c._showPaginationControls)(`mat-mdc-tab-header-rtl`,c._getLayoutDirection()==`rtl`)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],disableRipple:[2,`disableRipple`,`disableRipple`,Pe$1]},features:[pr],ngContentSelectors:[`*`],decls:13,vars:10,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-label-container`,3,`keydown`],[`role`,`tablist`,1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-labels`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(M,c){M&1&&(gr(),Bs(0,`div`,5,0),Pv(`click`,function(){return c._handlePaginatorClick(`before`)})(`mousedown`,function(f){return c._handlePaginatorPress(`before`,f)})(`touchend`,function(){return c._stopInterval()}),Rv(2,`div`,6),mf(),Bs(3,`div`,7,1),Pv(`keydown`,function(f){return c._handleKeydown(f)}),Bs(5,`div`,8,2),Pv(`cdkObserveContent`,function(){return c._onContentChanges()}),Bs(7,`div`,9,3),ut$3(9),mf()()(),Bs(10,`div`,10,4),Pv(`mousedown`,function(f){return c._handlePaginatorPress(`after`,f)})(`click`,function(){return c._handlePaginatorClick(`after`)})(`touchend`,function(){return c._stopInterval()}),Rv(12,`div`,6),mf()),M&2&&(In$1(`mat-mdc-tab-header-pagination-disabled`,c._disableScrollBefore),Ov(`matRippleDisabled`,c._disableScrollBefore||c.disableRipple),pi(3),In$1(`_mat-animation-noopable`,c._animationsDisabled),pi(2),hr(`aria-label`,c.ariaLabel||null)(`aria-labelledby`,c.ariaLabelledby||null),pi(5),In$1(`mat-mdc-tab-header-pagination-disabled`,c._disableScrollAfter),Ov(`matRippleDisabled`,c._disableScrollAfter||c.disableRipple))},dependencies:[l7,NG],styles:[`.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--%NS%mat-tab-header-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--%NS%mat-tab-pagination-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-label-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--%NS%mat-tab-divider-height, 1px);
  border-bottom-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container {
  border-bottom: none;
  border-top-style: solid;
  border-top-width: var(--%NS%mat-tab-divider-height, 1px);
  border-top-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}

.mat-mdc-tab-labels {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-labels, .mat-mdc-tab-labels.cdk-drop-list {
  min-height: var(--%NS%mat-tab-container-height, 48px);
}

.mat-mdc-tab::before {
  margin: 5px;
}
@media (forced-colors: active) {
  .mat-mdc-tab[aria-disabled=true] {
    color: GrayText;
  }
}
`],encapsulation:2,changeDetection:1})})()}return n})();var ea=new D(`MAT_TABS_CONFIG`);var Dn=(()=>{class n extends V0{_host=p$1(ge);_ngZone=p$1(V);_centeringSub=te.EMPTY;_leavingSub=te.EMPTY;ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(ba$2(this._host._isCenterPosition())).subscribe(t=>{this._host._content&&t&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static ɵfac=(()=>{let t;return function(a){return(t||(t=hd(n)))(a||n)}})();static ɵdir=ye$1({type:n,selectors:[[``,`matTabBodyHost`,``]],features:[pr]})}return n})();var ge=(()=>{class n{_elementRef=p$1(pe$2);_dir=p$1(oA,{optional:!0});_ngZone=p$1(V);_injector=p$1(Z$2);_renderer=p$1(vn$1);_diAnimationsDisabled=Do();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=te.EMPTY;_position;_previousPosition;_onCentering=new Ce;_beforeCentering=new Ce;_afterLeavingCenter=new Ce;_onCentered=new Ce(!0);_portalHost;_contentElement;_content;animationDuration=`500ms`;preserveContent=!1;set position(t){this._positionIndex=t,this._computePositionAnimationState()}constructor(){if(this._dir){let t=p$1(ac);this._dirChangeSubscription=this._dir.change.subscribe(e=>{this._computePositionAnimationState(e),t.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position===`center`&&(this._setActiveClass(!0),Fd(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(t=>t()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let t=this._elementRef.nativeElement,e=a=>{a.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove(`mat-tab-body-animating`),a.type===`transitionend`&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(t,`transitionstart`,a=>{a.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add(`mat-tab-body-animating`),this._transitionStarted())}),this._renderer.listen(t,`transitionend`,e),this._renderer.listen(t,`transitioncancel`,e)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let t=this._position===`center`;this._beforeCentering.emit(t),t&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position===`center`?this._onCentered.emit():this._previousPosition===`center`&&this._afterLeavingCenter.emit()}_setActiveClass(t){this._elementRef.nativeElement.classList.toggle(`mat-mdc-tab-body-active`,t)}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(t=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=t==`ltr`?`left`:`right`:this._positionIndex>0?this._position=t==`ltr`?`right`:`left`:this._position=`center`,this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position===`center`||this._previousPosition===`center`)&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),Fd(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration===`0ms`||this.animationDuration===`0s`}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`content`];function e(a,i){}return Le$1({type:n,selectors:[[`mat-tab-body`]],viewQuery:function(i,r){if(i&1&&Vv(Dn,5)(t,5),i&2){let o;eN(o=tN())&&(r._portalHost=o.first),eN(o=tN())&&(r._contentElement=o.first)}},hostAttrs:[1,`mat-mdc-tab-body`],hostVars:1,hostBindings:function(i,r){i&2&&hr(`inert`,r._position===`center`?null:``)},inputs:{_content:[0,`content`,`_content`],animationDuration:`animationDuration`,preserveContent:`preserveContent`,position:`position`},outputs:{_onCentering:`_onCentering`,_beforeCentering:`_beforeCentering`,_onCentered:`_onCentered`},decls:3,vars:6,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-mdc-tab-body-content`],[`matTabBodyHost`,``]],template:function(i,r){i&1&&(Bs(0,`div`,1,0),_v(2,e,0,0,`ng-template`,2),mf()),i&2&&In$1(`mat-tab-body-content-left`,r._position===`left`)(`mat-tab-body-content-right`,r._position===`right`)(`mat-tab-body-content-can-animate`,r._position===`center`||r._previousPosition===`center`)},dependencies:[Dn,J4],styles:[`.mat-mdc-tab-body {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  overflow: hidden;
  outline: 0;
  flex-basis: 100%;
}
.mat-mdc-tab-body.mat-mdc-tab-body-active {
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  z-index: 1;
  flex-grow: 1;
}
.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active {
  overflow-y: hidden;
}

.mat-mdc-tab-body-content {
  height: 100%;
  overflow: auto;
  transform: none;
  visibility: hidden;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content, .mat-mdc-tab-body-active > .mat-mdc-tab-body-content {
  visibility: visible;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content {
  min-height: 1px;
}
.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content {
  overflow: hidden;
}

.mat-tab-body-content-can-animate {
  transition: transform var(--%NS%mat-tab-body-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate {
  transition: none;
}

.mat-tab-body-content-left {
  transform: translate3d(-100%, 0, 0);
}

.mat-tab-body-content-right {
  transform: translate3d(100%, 0, 0);
}
`],encapsulation:2,changeDetection:1})})()}return n})();var Bn=(()=>{class n{_elementRef=p$1(pe$2);_changeDetectorRef=p$1(ac);_ngZone=p$1(V);_tabsSubscription=te.EMPTY;_tabLabelSubscription=te.EMPTY;_tabBodySubscription=te.EMPTY;_diAnimationsDisabled=Do();_bodyAnimationDuration;_headerAnimationDuration;_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new cr;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(t){this._fitInkBarToContent=t,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){this._indexToSelect=isNaN(t)?null:t}_selectedIndex=null;headerPosition=`above`;get animationDuration(){return this._animationDuration}set animationDuration(t){this._animationDuration=t,t&&typeof t==`object`?(this._bodyAnimationDuration=pe(t.body),this._headerAnimationDuration=pe(t.header)):this._headerAnimationDuration=this._bodyAnimationDuration=pe(t)}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(t){this._contentTabIndex=isNaN(t)?null:t}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),t&&e.add(`mat-tabs-with-background`,`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new Ce;focusChange=new Ce;animationDone=new Ce;selectedTabChange=new Ce(!0);_groupId;_isServer=!p$1(Ae$1).isBrowser;constructor(){let t=p$1(ea,{optional:!0});this._groupId=p$1(Qf).getId(`mat-tab-group-`),this.animationDuration=t&&t.animationDuration?t.animationDuration:`500ms`,this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.dynamicHeight=t&&t.dynamicHeight!=null?t.dynamicHeight:!1,t?.contentTabIndex!=null&&(this.contentTabIndex=t.contentTabIndex),this.preserveContent=!!t?.preserveContent,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0,this.alignTabs=t&&t.alignTabs!=null?t.alignTabs:null}ngAfterContentChecked(){let t=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=t){let e=this._selectedIndex==null;if(!e){this.selectedTabChange.emit(this._createChangeEvent(t));let a=this._tabBodyWrapper.nativeElement;a.style.minHeight=a.clientHeight+`px`}Promise.resolve().then(()=>{this._tabs.forEach((a,i)=>a.isActive=i===t),e||(this.selectedIndexChange.emit(t),this._tabBodyWrapper.nativeElement.style.minHeight=``)})}this._tabs.forEach((e,a)=>{e.position=a-t,this._selectedIndex!=null&&e.position==0&&!e.origin&&(e.origin=t-this._selectedIndex)}),this._selectedIndex!==t&&(this._selectedIndex=t,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let t=this._clampTabIndex(this._indexToSelect);if(t===this._selectedIndex){let e=this._tabs.toArray(),a;for(let i=0;i<e.length;i++)if(e[i].isActive){this._indexToSelect=this._selectedIndex=i,this._lastFocusedTabIndex=null,a=e[i];break}!a&&e[t]&&Promise.resolve().then(()=>{e[t].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(t))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(ba$2(this._allTabs)).subscribe(t=>{this._tabs.reset(t.filter(e=>e._closestTabGroup===this||!e._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(t){let e=this._tabHeader;e&&(e.focusIndex=t)}_focusChanged(t){this._lastFocusedTabIndex=t,this.focusChange.emit(this._createChangeEvent(t))}_createChangeEvent(t){let e=new he;return e.index=t,this._tabs&&this._tabs.length&&(e.tab=this._tabs.toArray()[t]),e}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=yI(...this._tabs.map(t=>t._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(t){return Math.min(this._tabs.length-1,Math.max(t||0,0))}_getTabLabelId(t,e){return t.id||`${this._groupId}-label-${e}`}_getTabContentId(t){return`${this._groupId}-content-${t}`}_setTabBodyWrapperHeight(t){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=t;return}let e=this._tabBodyWrapper.nativeElement;e.style.height=this._tabBodyWrapperHeight+`px`,this._tabBodyWrapper.nativeElement.offsetHeight&&(e.style.height=t+`px`)}_removeTabBodyWrapperHeight(){let t=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=t.clientHeight,t.style.height=``,this._ngZone.run(()=>this.animationDone.emit())}_handleClick(t,e,a){e.focusIndex=a,t.disabled||(this.selectedIndex=a)}_getTabIndex(t){return t===(this._lastFocusedTabIndex??this.selectedIndex)?0:-1}_tabFocusChanged(t,e){t&&t!==`mouse`&&t!==`touch`&&(this._tabHeader.focusIndex=e)}_bodyCentered(t){t&&this._tabBodies?.forEach((e,a)=>e._setActiveClass(a===this._selectedIndex))}_bodyAnimationsDisabled(){return this._diAnimationsDisabled||this._bodyAnimationDuration===`0`||this._bodyAnimationDuration===`0ms`}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`tabBodyWrapper`],e=[`tabHeader`],a=[`*`];function i(u,f){}function r(u,f){if(u&1&&_v(0,i,0,0,`ng-template`,12),u&2){let s=Qx().$implicit;Ov(`cdkPortalOutlet`,s.templateLabel)}}function o(u,f){if(u&1&&xN(0),u&2){let s=Qx().$implicit;ey(s.textLabel)}}function T(u,f){if(u&1){let s=Zx();Bs(0,`div`,7,2),Pv(`click`,function(){let k=ih(s),E=k.$implicit,ht=k.$index,Qt=Qx(),Kt=rN(1);return ah(Qt._handleClick(E,Kt,ht))})(`cdkFocusChange`,function(k){let E=ih(s).$index,ht=Qx();return ah(ht._tabFocusChanged(k,E))}),Rv(2,`span`,8)(3,`div`,9),Bs(4,`span`,10)(5,`span`,11),yi$1(6,r,1,1,null,12)(7,o,1,1),mf()()()}if(u&2){let s=f.$implicit,C=f.$index,k=rN(1),E=Qx();Ei(s.labelClass),In$1(`mdc-tab--active`,E.selectedIndex===C),Ov(`id`,E._getTabLabelId(s,C))(`disabled`,s.disabled)(`fitInkBarToContent`,E.fitInkBarToContent),hr(`tabIndex`,E._getTabIndex(C))(`aria-posinset`,C+1)(`aria-setsize`,E._tabs.length)(`aria-controls`,E._getTabContentId(C))(`aria-selected`,E.selectedIndex===C)(`aria-label`,s.ariaLabel||null)(`aria-labelledby`,!s.ariaLabel&&s.ariaLabelledby?s.ariaLabelledby:null),pi(3),Ov(`matRippleTrigger`,k)(`matRippleDisabled`,s.disabled||E.disableRipple),pi(3),Di(s.templateLabel?6:7)}}function M(u,f){u&1&&ut$3(0)}function c(u,f){if(u&1){let s=Zx();Bs(0,`mat-tab-body`,13),Pv(`_onCentered`,function(){ih(s);let k=Qx();return ah(k._removeTabBodyWrapperHeight())})(`_onCentering`,function(k){ih(s);let E=Qx();return ah(E._setTabBodyWrapperHeight(k))})(`_beforeCentering`,function(k){ih(s);let E=Qx();return ah(E._bodyCentered(k))}),mf()}if(u&2){let s=f.$implicit,C=f.$index,k=Qx();Ei(s.bodyClass),Ov(`id`,k._getTabContentId(C))(`content`,s.content)(`position`,s.position)(`animationDuration`,k._bodyAnimationDuration)(`preserveContent`,k.preserveContent),hr(`tabindex`,k.contentTabIndex!=null&&k.selectedIndex===C?k.contentTabIndex:null)(`aria-labelledby`,k._getTabLabelId(s,C))(`aria-hidden`,k.selectedIndex!==C)}}return Le$1({type:n,selectors:[[`mat-tab-group`]],contentQueries:function(f,s,C){if(f&1&&Bv(C,_e,5),f&2){let k;eN(k=tN())&&(s._allTabs=k)}},viewQuery:function(f,s){if(f&1&&Vv(t,5)(e,5)(ge,5),f&2){let C;eN(C=tN())&&(s._tabBodyWrapper=C.first),eN(C=tN())&&(s._tabHeader=C.first),eN(C=tN())&&(s._tabBodies=C)}},hostAttrs:[1,`mat-mdc-tab-group`],hostVars:13,hostBindings:function(f,s){f&2&&(hr(`mat-align-tabs`,s.alignTabs),Ei(`mat-`+(s.color||`primary`)),tc(`--%NS%mat-tab-body-animation-duration`,s._bodyAnimationDuration)(`--%NS%mat-tab-header-animation-duration`,s._headerAnimationDuration),In$1(`mat-mdc-tab-group-dynamic-height`,s.dynamicHeight)(`mat-mdc-tab-group-inverted-header`,s.headerPosition===`below`)(`mat-mdc-tab-group-stretch-tabs`,s.stretchTabs))},inputs:{color:`color`,fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,Pe$1],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,Pe$1],alignTabs:[0,`mat-align-tabs`,`alignTabs`],dynamicHeight:[2,`dynamicHeight`,`dynamicHeight`,Pe$1],selectedIndex:[2,`selectedIndex`,`selectedIndex`,wi],headerPosition:`headerPosition`,animationDuration:`animationDuration`,contentTabIndex:[2,`contentTabIndex`,`contentTabIndex`,wi],disablePagination:[2,`disablePagination`,`disablePagination`,Pe$1],disableRipple:[2,`disableRipple`,`disableRipple`,Pe$1],preserveContent:[2,`preserveContent`,`preserveContent`,Pe$1],backgroundColor:`backgroundColor`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`]},outputs:{selectedIndexChange:`selectedIndexChange`,focusChange:`focusChange`,animationDone:`animationDone`,selectedTabChange:`selectedTabChange`},exportAs:[`matTabGroup`],features:[iy([{provide:Rn,useExisting:n}])],ngContentSelectors:a,decls:9,vars:8,consts:[[`tabHeader`,``],[`tabBodyWrapper`,``],[`tabNode`,``],[3,`indexFocused`,`selectFocusedIndex`,`selectedIndex`,`disableRipple`,`disablePagination`,`aria-label`,`aria-labelledby`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`id`,`mdc-tab--active`,`class`,`disabled`,`fitInkBarToContent`],[1,`mat-mdc-tab-body-wrapper`],[`role`,`tabpanel`,3,`id`,`class`,`content`,`position`,`animationDuration`,`preserveContent`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`click`,`cdkFocusChange`,`id`,`disabled`,`fitInkBarToContent`],[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`],[3,`cdkPortalOutlet`],[`role`,`tabpanel`,3,`_onCentered`,`_onCentering`,`_beforeCentering`,`id`,`content`,`position`,`animationDuration`,`preserveContent`]],template:function(f,s){f&1&&(gr(),Bs(0,`mat-tab-header`,3,0),Pv(`indexFocused`,function(k){return s._focusChanged(k)})(`selectFocusedIndex`,function(k){return s.selectedIndex=k}),$x(2,T,8,17,`div`,4,Hx),mf(),yi$1(4,M,1,0),Bs(5,`div`,5,1),$x(7,c,1,10,`mat-tab-body`,6,Hx),mf()),f&2&&(Ov(`selectedIndex`,s.selectedIndex||0)(`disableRipple`,s.disableRipple)(`disablePagination`,s.disablePagination),kv(`aria-label`,s.ariaLabel)(`aria-labelledby`,s.ariaLabelledby),pi(2),Ux(s._tabs),pi(2),Di(s._isServer?4:-1),pi(),In$1(`_mat-animation-noopable`,s._bodyAnimationsDisabled()),pi(2),Ux(s._tabs))},dependencies:[ta,En,IM,l7,V0,ge],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--%NS%mat-tab-header-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--%NS%mat-tab-container-height, 48px);
  font-family: var(--%NS%mat-tab-label-text-font, var(--%NS%mat-sys-title-small-font));
  font-size: var(--%NS%mat-tab-label-text-size, var(--%NS%mat-sys-title-small-size));
  letter-spacing: var(--%NS%mat-tab-label-text-tracking, var(--%NS%mat-sys-title-small-tracking));
  line-height: var(--%NS%mat-tab-label-text-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-weight: var(--%NS%mat-tab-label-text-weight, var(--%NS%mat-sys-title-small-weight));
}
.mat-mdc-tab.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-tab-active-indicator-height, 2px);
  border-radius: var(--%NS%mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab.mdc-tab--active .mat-ripple-element {
  background-color: var(--%NS%mat-tab-active-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-hover-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-focus-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--%NS%mat-tab-disabled-ripple-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-tab .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-label-text-color, var(--%NS%mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs > .mat-mdc-tab-header .mat-mdc-tab {
  flex-grow: 1;
}

.mat-mdc-tab-group {
  display: flex;
  flex-direction: column;
  max-width: 100%;
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--%NS%mat-tab-background-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-focus-indicator::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mdc-tab__ripple::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header {
  flex-direction: column-reverse;
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline {
  align-self: flex-start;
}

.mat-mdc-tab-body-wrapper {
  position: relative;
  overflow: hidden;
  display: flex;
  transition: height 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var he=class{index;tab};var An=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=Te$1({type:n});static ɵinj=_e$1({imports:[Ac]})}return n})();var ve=new D(`bpa strapi templates`);var Wt=class ye{constructor(){this.type=go.required({alias:`bpaStrapiBlock`}),this.template=p$1(to)}static{this.ɵfac=function(e){return new(e||ye)}}static{this.ɵdir=ye$1({type:ye,selectors:[[`ng-template`,`bpaStrapiBlock`,``]],inputs:{type:[1,`bpaStrapiBlock`,`type`]}})}};var aa=class xe{constructor(){this.language=go()}static{this.ɵfac=function(e){return new(e||xe)}}static{this.ɵcmp=(function(){return Le$1({type:xe,selectors:[[`bpa-code-renderer`]],inputs:{language:[1,`language`]},ngContentSelectors:[`*`],decls:3,vars:2,template:function(a,i){a&1&&(gr(),Dn$1(0,`pre`)(1,`code`),ut$3(2),En$1()()),a&2&&(pi(),Ei(i.language()?`language-`+i.language():``))},styles:[`pre[_ngcontent-%COMP%]{padding:1rem;background-color:#e1e1e1;overflow-x:auto}`],changeDetection:1})})()}};var ia=class ke{constructor(){this.content=go.required()}static{this.ɵfac=function(e){return new(e||ke)}}static{this.ɵcmp=(function(){let t=[`*`];function e(c,u){if(c&1&&(Bs(0,`h1`),Lv(1,1),mf()),c&2){Qx();let f=rN(7);pi(),Ov(`ngTemplateOutlet`,f)}}function a(c,u){if(c&1&&(Bs(0,`h2`),Lv(1,1),mf()),c&2){Qx();let f=rN(7);pi(),Ov(`ngTemplateOutlet`,f)}}function i(c,u){if(c&1&&(Bs(0,`h3`),Lv(1,1),mf()),c&2){Qx();let f=rN(7);pi(),Ov(`ngTemplateOutlet`,f)}}function r(c,u){if(c&1&&(Bs(0,`h4`),Lv(1,1),mf()),c&2){Qx();let f=rN(7);pi(),Ov(`ngTemplateOutlet`,f)}}function o(c,u){if(c&1&&(Bs(0,`h5`),Lv(1,1),mf()),c&2){Qx();let f=rN(7);pi(),Ov(`ngTemplateOutlet`,f)}}function T(c,u){if(c&1&&(Bs(0,`h6`),Lv(1,1),mf()),c&2){Qx();let f=rN(7);pi(),Ov(`ngTemplateOutlet`,f)}}function M(c,u){c&1&&ut$3(0)}return Le$1({type:ke,selectors:[[`bpa-heading-renderer`]],inputs:{content:[1,`content`]},ngContentSelectors:t,decls:8,vars:1,consts:[[`ngContent`,``],[3,`ngTemplateOutlet`]],template:function(u,f){if(u&1&&(gr(),yi$1(0,e,2,1,`h1`)(1,a,2,1,`h2`)(2,i,2,1,`h3`)(3,r,2,1,`h4`)(4,o,2,1,`h5`)(5,T,2,1,`h6`),_v(6,M,1,0,`ng-template`,null,0,HN)),u&2){let s;Di((s=f.content().level)===1?0:s===2?1:s===3?2:s===4?3:s===5?4:s===6?5:-1)}},dependencies:[LT],encapsulation:2,changeDetection:1})})()}};var oa=class Ce{constructor(){this.content=go.required(),this.priority=go(!1)}static{this.ɵfac=function(e){return new(e||Ce)}}static{this.ɵcmp=Le$1({type:Ce,selectors:[[`bpa-image-renderer`]],inputs:{content:[1,`content`],priority:[1,`priority`]},decls:1,vars:5,consts:[[3,`ngSrc`,`width`,`height`,`alt`,`priority`]],template:function(e,a){e&1&&Rv(0,`img`,0),e&2&&Ov(`ngSrc`,a.content().image.url)(`width`,a.content().image.width)(`height`,a.content().image.height)(`alt`,a.content().image.alternativeText??a.content().image.caption??``)(`priority`,a.priority())},dependencies:[PW],encapsulation:2,changeDetection:1})}};var ra=class Te{constructor(){this.content=go.required()}static{this.ɵfac=function(e){return new(e||Te)}}static{this.ɵcmp=(function(){return Le$1({type:Te,selectors:[[`bpa-link-renderer`]],inputs:{content:[1,`content`]},ngContentSelectors:[`*`],decls:2,vars:1,consts:[[3,`href`]],template:function(a,i){a&1&&(gr(),Dn$1(0,`a`,0),ut$3(1),En$1()),a&2&&ec(`href`,i.content().url,A0)},encapsulation:2,changeDetection:1})})()}};var la=class Se{static{this.ɵfac=function(e){return new(e||Se)}}static{this.ɵcmp=(function(){return Le$1({type:Se,selectors:[[`bpa-quote-renderer`]],ngContentSelectors:[`*`],decls:2,vars:0,template:function(a,i){a&1&&(gr(),Dn$1(0,`blockquote`),ut$3(1),En$1())},styles:[`blockquote[_ngcontent-%COMP%]{display:inline-block;position:relative;font-weight:100;font-size:1.2rem;line-height:1.4;margin:0;padding:1.5rem}blockquote[_ngcontent-%COMP%]:before, blockquote[_ngcontent-%COMP%]:after{position:absolute;color:#f1efe6;font-size:4rem}blockquote[_ngcontent-%COMP%]:before{content:"\\201c";left:0;top:0}blockquote[_ngcontent-%COMP%]:after{content:"\\201d";right:0;bottom:-2rem}`],changeDetection:1})})()}};var sa=class we{constructor(){this.content=go.required(),this.textStyle=nc(()=>{let t=this.content(),e=[t.underline?`underline`:void 0,t.strikethrough?`line-through`:void 0].filter(_t$1).join(` `);return[t.bold?`font-weight: bold`:void 0,t.italic?`font-style: italic`:void 0,e?`text-decoration: ${e}`:void 0].filter(_t$1).join(`; `)})}static{this.ɵfac=function(e){return new(e||we)}}static{this.ɵcmp=(function(){function t(i,r){if(i&1&&(Dn$1(0,`code`),xN(1),En$1()),i&2){let o=Qx();gN(o.textStyle()),pi(),ey(o.content().text)}}function e(i,r){if(i&1&&(Dn$1(0,`span`),xN(1),En$1()),i&2){let o=Qx();gN(o.textStyle()),pi(),ey(o.content().text)}}function a(i,r){if(i&1&&xN(0),i&2){let o=Qx();ey(o.content().text)}}return Le$1({type:we,selectors:[[`bpa-text-renderer`]],inputs:{content:[1,`content`]},decls:3,vars:1,consts:[[3,`style`]],template:function(r,o){r&1&&yi$1(0,t,2,3,`code`,0)(1,e,2,3,`span`,0)(2,a,1,1),r&2&&Di(o.content().code?0:o.textStyle().length?1:2)},encapsulation:2,changeDetection:1})})()}};var da=class $t{constructor(){this.content=go.required(),this.debug=go.required(),this.prioritizeFirstImage=go(!1),this.templates=p$1(ve),this.firstImageIndex=nc(()=>this.content().findIndex(t=>t.type===`image`)),this.isParagraph=t=>t.type===`paragraph`,this.isText=t=>t.type===`text`,this.isLink=t=>t.type===`link`,this.isHeading=t=>t.type===`heading`,this.isCode=t=>t.type===`code`,this.isQuote=t=>t.type===`quote`,this.isList=t=>t.type===`list`,this.isImage=t=>t.type===`image`}groupItems(t){let e=[];for(let a of t.children)a.type===`list-item`?e.push({item:a,lists:[]}):e.length?e[e.length-1].lists.push(a):e.push({lists:[a]});return e}static{this.ɵfac=function(e){return new(e||$t)}}static{this.ɵcmp=(function(){let t=m=>({$implicit:m});function e(m,S){if(m&1&&Lv(0,2),m&2){let _=Qx().$implicit;Ov(`ngTemplateOutlet`,S)(`ngTemplateOutletContext`,FN(2,t,_))}}function a(m,S){if(m&1&&(Bs(0,`p`),Rv(1,`bpa-inner-strapi-renderer`,6),mf()),m&2){let _=Qx().$implicit,y=Qx();pi(),Ov(`content`,_.children)(`debug`,y.debug())}}function i(m,S){if(m&1&&Rv(0,`bpa-text-renderer`,3),m&2){let _=Qx().$implicit;Ov(`content`,_)}}function r(m,S){if(m&1&&(Bs(0,`bpa-link-renderer`,3),Rv(1,`bpa-inner-strapi-renderer`,6),mf()),m&2){let _=Qx().$implicit,y=Qx();Ov(`content`,_),pi(),Ov(`content`,_.children)(`debug`,y.debug())}}function o(m,S){if(m&1&&(Bs(0,`bpa-quote-renderer`),Rv(1,`bpa-inner-strapi-renderer`,6),mf()),m&2){let _=Qx().$implicit,y=Qx();pi(),Ov(`content`,_.children)(`debug`,y.debug())}}function T(m,S){if(m&1&&(Bs(0,`bpa-code-renderer`,4),Rv(1,`bpa-inner-strapi-renderer`,6),mf()),m&2){let _=Qx().$implicit,y=Qx();Ov(`language`,_.language),pi(),Ov(`content`,_.children)(`debug`,y.debug())}}function M(m,S){if(m&1&&(Bs(0,`bpa-heading-renderer`,3),Rv(1,`bpa-inner-strapi-renderer`,6),mf()),m&2){let _=Qx().$implicit,y=Qx();Ov(`content`,_),pi(),Ov(`content`,_.children)(`debug`,y.debug())}}function c(m,S){if(m&1&&Lv(0,2),m&2){let _=Qx().$implicit;Qx();let y=rN(3);Ov(`ngTemplateOutlet`,y)(`ngTemplateOutletContext`,FN(2,t,_))}}function u(m,S){if(m&1&&Rv(0,`bpa-image-renderer`,5),m&2){let _=Qx(),y=_.$implicit,H=_.$index,De=Qx();Ov(`content`,y)(`priority`,De.prioritizeFirstImage()&&H===De.firstImageIndex())}}function f(m,S){if(m&1&&(Bs(0,`p`),xN(1),PN(2,`json`),mf()),m&2){let _=Qx().$implicit;pi(),gf(` Not supported type: `,BN(2,1,_),` `)}}function s(m,S){if(m&1&&yi$1(0,e,1,4,`ng-container`,2)(1,a,2,2,`p`)(2,i,1,1,`bpa-text-renderer`,3)(3,r,2,3,`bpa-link-renderer`,3)(4,o,2,2,`bpa-quote-renderer`)(5,T,2,3,`bpa-code-renderer`,4)(6,M,2,3,`bpa-heading-renderer`,3)(7,c,1,4,`ng-container`,2)(8,u,1,2,`bpa-image-renderer`,5)(9,f,3,3,`p`),m&2){let _,y=S.$implicit,H=Qx();Di((_=H.templates()[y.type])?0:H.isParagraph(y)?1:H.isText(y)?2:H.isLink(y)?3:H.isQuote(y)?4:H.isCode(y)?5:H.isHeading(y)?6:H.isList(y)?7:H.isImage(y)?8:H.debug()?9:-1,_)}}function C(m,S){if(m&1&&(Bs(0,`ol`),Lv(1,2),mf()),m&2){let _=Qx().$implicit;Qx();let y=rN(5);pi(),Ov(`ngTemplateOutlet`,y)(`ngTemplateOutletContext`,FN(2,t,_))}}function k(m,S){if(m&1&&(Bs(0,`ul`),Lv(1,2),mf()),m&2){let _=Qx().$implicit;Qx();let y=rN(5);pi(),Ov(`ngTemplateOutlet`,y)(`ngTemplateOutletContext`,FN(2,t,_))}}function E(m,S){if(m&1&&yi$1(0,C,2,4,`ol`)(1,k,2,4,`ul`),m&2){let _=S.$implicit;Di(_.format===`ordered`?0:1)}}function ht(m,S){if(m&1&&Rv(0,`bpa-inner-strapi-renderer`,6),m&2){let _=Qx().$implicit,y=Qx(2);Ov(`content`,_.item.children)(`debug`,y.debug())}}function Qt(m,S){if(m&1&&Lv(0,2),m&2){let _=S.$implicit;Qx(3);let y=rN(3);Ov(`ngTemplateOutlet`,y)(`ngTemplateOutletContext`,FN(2,t,_))}}function Kt(m,S){if(m&1&&(Bs(0,`li`),yi$1(1,ht,1,2,`bpa-inner-strapi-renderer`,6),$x(2,Qt,1,4,`ng-container`,2,Vx),mf()),m&2){let _=S.$implicit;pi(),Di(_.item?1:-1),pi(),Ux(_.lists)}}function On(m,S){if(m&1&&$x(0,Kt,4,1,`li`,null,Vx),m&2){let _=S.$implicit,y=Qx();Ux(y.groupItems(_))}}return Le$1({type:$t,selectors:[[`bpa-inner-strapi-renderer`]],inputs:{content:[1,`content`],debug:[1,`debug`],prioritizeFirstImage:[1,`prioritizeFirstImage`]},decls:6,vars:0,consts:[[`list`,``],[`items`,``],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`content`],[3,`language`],[3,`content`,`priority`],[3,`content`,`debug`]],template:function(S,_){S&1&&($x(0,s,10,1,null,null,Vx),_v(2,E,2,1,`ng-template`,null,0,HN)(4,On,2,0,`ng-template`,null,1,HN)),S&2&&Ux(_.content())},dependencies:[$t,sa,ra,ia,aa,la,oa,LT,zT],encapsulation:2,changeDetection:1})})()}};var Pn=class qt{constructor(){this.content=go.required(),this.debug=go(!1),this.prioritizeFirstImage=go(!1),this.blocks=u5(Wt),this.parentTemplates=p$1(ve,{optional:!0,skipSelf:!0}),this.templates=nc(()=>R$1(R$1({},this.parentTemplates?.()),Object.fromEntries(this.blocks().map(t=>[t.type(),t.template]))))}static{this.ɵfac=function(e){return new(e||qt)}}static{this.ɵcmp=Le$1({type:qt,selectors:[[`bpa-strapi-renderer`]],contentQueries:function(e,a,i){e&1&&Hv(i,a.blocks,Wt,4),e&2&&nN()},inputs:{content:[1,`content`],debug:[1,`debug`],prioritizeFirstImage:[1,`prioritizeFirstImage`]},features:[iy([{provide:ve,useFactory:()=>p$1(qt).templates}])],decls:1,vars:3,consts:[[3,`content`,`debug`,`prioritizeFirstImage`]],template:function(e,a){e&1&&Rv(0,`bpa-inner-strapi-renderer`,0),e&2&&Ov(`content`,a.content())(`debug`,a.debug())(`prioritizeFirstImage`,a.prioritizeFirstImage())},dependencies:[da],styles:[`[_nghost-%COMP%]{white-space:pre-line}`],changeDetection:1})}};var ca=(n,v)=>v.key;function ma(n,v){if(n&1&&(Bs(0,`li`,1)(1,`span`,2),xN(2),mf(),Bs(3,`div`,3)(4,`h3`),xN(5),PN(6,`translate`),mf(),Bs(7,`p`),xN(8),PN(9,`translate`),mf(),Rv(10,`app-code-block`,4),mf()()),n&2){let t=v.$implicit,e=v.$index;pi(2),ey(e+1),pi(3),ey(BN(6,5,`content.headline.`+t.key)),pi(3),ey(BN(9,7,`content.text.`+t.key)),pi(2),Ov(`code`,t.code)(`language`,t.language)}}var Ln=(()=>{class n{constructor(){this.install=`npm install @bolzplatzarena/components @angular/material @fortawesome/angular-fontawesome @fortawesome/free-solid-svg-icons @ngx-translate/core`,this.providers=`import { bootstrapApplication } from '@angular/platform-browser';
import { providePaginatorTexts } from '@bolzplatzarena/components/table';
import { provideTranslateService } from '@ngx-translate/core';

bootstrapApplication(AppComponent, {
  providers: [
    provideTranslateService(),
    providePaginatorTexts(), // optional: translated paginator labels
  ],
});`,this.entryPoints=`// enum helpers, no Material dependency
import { EnumKeyPipe, getTranslatableFrom } from '@bolzplatzarena/components';
import { ButtonComponent } from '@bolzplatzarena/components/button';
import { DialogComponent, DialogService, FormDialogComponent } from '@bolzplatzarena/components/dialog';
import { StrapiRendererComponent } from '@bolzplatzarena/components/strapi';
import { ColumnConfig, ColumnType, providePaginatorTexts, TableComponent } from '@bolzplatzarena/components/table';`,this.translations=`{
  "bpa": {
    "global": { "no": "Cancel", "okay": "Okay" },
    "components": {
      "table": {
        "items-per-page": "Items per page",
        "page": "Page {{ page }} of {{ amountPages }}",
        "first-page": "First page",
        "previous-page": "Previous page",
        "loading": "Loading table",
        "empty": "No entries",
        "next-page": "Next page",
        "last-page": "Last page"
      }
    }
  }
}`,this.steps=[{key:`install`,language:`bash`,code:this.install},{key:`providers`,language:`typescript`,code:this.providers},{key:`entry_points`,language:`typescript`,code:this.entryPoints},{key:`translations`,language:`json`,code:this.translations}]}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Le$1({type:n,selectors:[[`app-getting-started`]],decls:6,vars:3,consts:[[1,`steps`],[1,`step`],[`aria-hidden`,`true`,1,`number`],[1,`body`],[3,`code`,`language`]],template:function(e,a){e&1&&(Bs(0,`h2`),xN(1),PN(2,`translate`),mf(),Bs(3,`ol`,0),$x(4,ma,11,9,`li`,1,ca),mf()),e&2&&(pi(),ey(BN(2,1,`content.headline.getting_started`)),pi(3),Ux(a.steps))},dependencies:[oe,$3],styles:[`[_nghost-%COMP%]{display:block;max-width:960px;padding-bottom:32px}.steps[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0}.step[_ngcontent-%COMP%]{display:flex;gap:16px;position:relative}.step[_ngcontent-%COMP%]:not(:last-child):before{content:"";position:absolute;top:40px;bottom:0;left:15px;width:2px;background:#e0e0e0}.number[_ngcontent-%COMP%]{flex:none;display:grid;place-items:center;width:32px;height:32px;margin-top:16px;border-radius:50%;background:#3f51b5;color:#fff;font-weight:600}.body[_ngcontent-%COMP%]{flex:1;min-width:0}.body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#555;line-height:1.6}`]})}}return n})();var Ie={};KO(Ie,{bpa:()=>pa,content:()=>ba,default:()=>ha,dialog:()=>ga,hero:()=>ua});var ba={code:{copy:`Code kopieren`,copied:`Kopiert!`},text:{"1":`Dies ist eine Sammlungen von Komponenten welche auf Basis von Angular Material gebaut wurden. Zudem finden sich hier noch diverse Helferlein, welche euch das Arbeiten möglichst vereinfachen sollen.`,examples:`Hier findet man viele praktische Beispiele.`,table:`Einfache Implementierung der Tabelle, welche viele Sachen abnimmt und es daher einfach machen die Material Table zu nutzen.`,column:`Erweiterte Spaltenkonfiguration (columnConfig) ist verfügbar für:`,options:`Inputs von bpa-table:`,enum:`Enums sind toll, Enums sind wichtig. Aber manchmal sind sie schwer zu nutzen, vor allem in Tempülates.<br>Hier findet ihr Tools die euch unterstützen.`,enum_options:`Dies ist eine Methode um aus einem Enum eine Datenquelle für ein Dropdown zu machen und dabei die Werte auch noch zu übersetzen.`,pipe:`Die Pipe gibt euch die Möglichkeit den Enum-Schlüssel in einer View zu nutzen. Dies ist vor allem dann wichtig, wenn das Enum nicht auf einem String basiert.`,dialogs:`Diese Bibliothek gibt einige Möglichkeiten, einfach Dialoge zu erstellen und vorgefertigte Dialoge zu nutzen.`,strapi:`Der Strapi-Renderer stellt Rich-Text-Blöcke aus Strapi (Absätze, Überschriften, Listen, Zitate, Code, Bilder und Links) dar. Mit debug = true werden nicht unterstützte Knoten als JSON ausgegeben. Bilder werden lazy geladen; steht oben ein Bild im sichtbaren Bereich, lädt prioritizeFirstImage = true das erste Bild sofort mit hoher Priorität (dazu ein preconnect zum Bildserver in index.html eintragen).`,strapi_custom:`Mit ng-template bpaStrapiBlock ersetzt man die Darstellung eines Blocktyps, hier die der Zitate:`,loading_button:`Unterschiedliche Varianten des Loading-Buttons. Der Button ruft die übergebene Funktion auf, zeigt einen Spinner und bleibt deaktiviert, bis das zurückgegebene Promise abgeschlossen ist (auch im Fehlerfall).`,install:`Installiere die Bibliothek zusammen mit ihren Peer Dependencies.`,providers:`Ein Modul ist nicht nötig: Komponenten, Pipes und der DialogService werden direkt importiert bzw. injiziert, die Tabelle registriert ihre Icons selbst. Stelle ngx-translate bereit und optional providePaginatorTexts(), damit der Paginator der Tabelle übersetzt wird. Wer eigene Texte möchte, stellt stattdessen einen eigenen MatPaginatorIntl bereit.`,entry_points:`Jede Funktion hat einen eigenen Entry Point (table, dialog, button, strapi), damit nur gebündelt wird, was auch genutzt wird. Der Haupteinstieg enthält nur die Enum-Helfer und kommt ohne Angular Material aus.`,translations:`Alle Texte der Komponenten werden über ngx-translate übersetzt. Diese Schlüssel müssen in den Übersetzungsdateien vorhanden sein (oder man stellt einen eigenen MatPaginatorIntl bereit).`,outputs:`Outputs von bpa-table:`,actions_example:`Dieses Beispiel aktiviert über den Input actions das Aktionsmenü und den Klick auf eine Zeile.`,custom_example:`Die Tabelle ist nach Level sortiert, der Name ist eine eigene Zelle und Befördern gibt es nur unter Level 100.`,search:`Suchen`,columns_doc:{date:`type: ColumnType.Date - der Wert (Date, ISO-String oder Zeitstempel) wird mit der Date-Pipe formatiert und chronologisch sortiert`,enum:`type: ColumnType.Enum, args: MyEnum - der Enum-Schlüssel wird über translateKey + Spalte + '.' + Schlüssel übersetzt`,number:`type: ColumnType.Number - die Spalte wird numerisch sortiert`,getter:`getter: (item) => Wert - eigener Wert zum Anzeigen und Sortieren`,css:`cssClass - CSS-Klasse für alle Zellen der Spalte, z. B. für Breite oder Ausrichtung`,format:`format - Format für Datumsspalten wie bei der Date-Pipe, z. B. 'short' oder 'dd.MM.yyyy'`,cell:`ng-template bpaCell="spalte" - eigener Inhalt für die Zellen einer Spalte, let-item liefert die Zeile`},options_doc:{columns:`columns (Pflicht) - die anzuzeigenden Eigenschaften in dieser Reihenfolge`,dataset:`dataset - die Daten; null oder undefined zeigt den Ladezustand`,translate_key:`translateKey (Standard: 'core.components.table.') - Präfix der Übersetzungsschlüssel für Spaltenköpfe, Enum-Werte und Aktionen`,column_config:`columnConfig - Konfiguration pro Spalte, siehe oben`,sortable:`sortable (Standard: true) - auf false setzen, um die Sortierung zu deaktivieren`,paging:`paging (Standard: true) - auf false setzen, um den Paginator auszublenden`,page_size_options:`pageSizeOptions (Standard: [10, 20, 50]) - wählbare Seitengrößen`,progress_bar:`progressBar (Standard: 'always') - 'always', 'never' oder 'auto' (nur während des Ladens)`,actions:`actions (Standard: alles false) - { delete, edit, rowClicked } aktiviert das Aktionsmenü und den Klick auf eine Zeile`,icons:`editIcon / deleteIcon (Standard: 'address-card' / 'skull-crossbones') - Font-Awesome-Icons der Aktionen`,row_actions:`rowActions - weitere Aktionen für das Menü: { name, icon, action, visible? }; der Text kommt aus translateKey + 'action.' + name`,default_sort:`defaultSort - Startsortierung, z. B. { active: 'name', direction: 'asc' }`,filter:`filter - zeigt nur Zeilen, die den Text in einer der sichtbaren Spalten enthalten`},outputs_doc:{row_clicked:`rowClicked - eine Zeile wurde angeklickt (benötigt actions.rowClicked)`,edit:`editEvent - die Aktion Bearbeiten wurde gewählt (benötigt actions.edit)`,delete:`deleteEvent - die Aktion Löschen wurde gewählt (benötigt actions.delete)`},button_doc:{type:`type (Pflicht) - 'raised', 'stroked', 'flat', 'text' oder 'icon'`,function:`function - () => Promise<void> | void, wird beim Klick aufgerufen; als Arrow-Function-Property definieren, wenn this benötigt wird`,color:`color (Standard: 'primary') - 'primary', 'accent' oder 'warn'`,disabled:`disabled (Standard: false) - deaktiviert den Button`,submit:`submit (Standard: false) - schickt das umgebende Formular ab`,aria_label:`ariaLabel - Beschriftung für Screenreader, nötig bei type 'icon'`}},headline:{custom_table:`Filter, eigene Zellen und eigene Aktionen`,first:`Bolzplatzarena Components`,examples:`Beispiele`,table:`Die Tabelle`,options:`Optionen`,enum:`Enum Helferlein`,enum_options:`Select Options mit Enumerationen`,pipe:`Pipe`,static_data:`Verwendung von statischen Daten`,no_paging:`Verwendung ohne Paging`,observables:`Verwendung von Observables`,dialogs:`Verwendung von Dialogen`,strapi:`Strapi Renderer`,getting_started:`Einrichtung`,install:`Installation`,providers:`Provider`,entry_points:`Entry Points`,translations:`Benötigte Übersetzungen`,outputs:`Outputs`,loading_button:`Loading-Button`}};var pa={global:{no:`Abbrechen`,okay:`Okay`},components:{table:{"items-per-page":`Einträge pro Seite`,page:`Seite {{ page }} von {{ amountPages }}`,"next-page":`Nächste Seite`,"last-page":`Letzte Seite`,"first-page":`Erste Seite`,"previous-page":`Vorherige Seite`,loading:`Tabelle wird geladen`,empty:`Keine Einträge`}}};var ua={components:{"hero-list":{name:`Name`,level:`Level`,type:`Type`,"type.hammer":`Hammer`,"type.fighter":`Fighter`,"type.spy":`Spion`,"type.scientist":`Wissenschaftler`,health:`Health`,birthday:`Birthday`,custom:`Custom`,actions:`Actions`,action:{edit:`Mehr Details`,promote:`Befördern`,delete:`Entlassen`}}},types:{fighter:`Fighter`,hammer:`Thor`,scientist:`Wissenschaftler`,spy:`Spion`}};var ga={confirm_delete:{title:`Löschen bestätigen`,content:`Wollen Sie diesen Eintrag wirklich löschen?`,okay:`Löschen`,cancel:`Behalten`},simple_dialog:{title:`Einfacher Dialog`,content:`Dies ist ein einfacher Dialog. Der Inhalt muss komplett selbst gestaltet werden. Allerdings kann man den Dialog bereits mit ESC schließen.`},confirmation:{title:`Bestätigung`,content:`Der Service bietet die Möglichkeit nach eine Bestätigung zu fragen. Dabei kann man das Ergebnis selbst auswerden oder die Methode, welche aufgerufen werden soll gleich mitliefern.`,result:`confirm(translateKey) liefert ein Promise mit true oder false:`,action:`confirm(translateKey, action) ruft die Aktion nur bei Okay auf und wartet auf sie:`,options:`Knopftexte (okayKey, cancelKey) und Optionen des Material-Dialogs wie width gibt man als letzten Parameter mit:`},layout:{title:`Layout gleich mitliefern lassen`,content:`Keine Lust Überschrift und Buttons jedesmal zu schreiben? Dann kann man einfach eine Basis-Componente nutzen, welche die Überschrift und die Headline direkt mitliefern.`,form:`Hier gibt es ein Beispiel mit einem Formular. Dieses Formular wird in einem Dialog angezeigt und kann auch direkt validiert werden.`},keyboard:{title:`Tastatur`,content:`Dialoge, die von DialogComponent erben, schließen mit Escape (registerEscKey, Standard: true). Mit registerEnterKey = true wird mit Enter abgeschickt; ein FormDialogComponent schickt nur ein gültiges Formular ab.`}};var ha={content:ba,bpa:pa,hero:ua,dialog:ga};var Me={};KO(Me,{bpa:()=>_a,content:()=>fa,default:()=>xa,dialog:()=>ya,hero:()=>va});var fa={code:{copy:`Copy code`,copied:`Copied!`},text:{"1":`This is a collection of components build on top of angular material to make it easier to use it. Additionally little helpers could be found.`,examples:`Collection of conmponents and utilities based on the angular material library.`,table:`Easy way to use a table, without the need to implement the headers and columns by your own.`,column:`Custom column configuration (columnConfig) is available for:`,options:`Inputs of bpa-table:`,enum:`Sometimes it is hard to handle enums, but it is important to use an enum instead of just using a number or a string.
    <br>Here you can find some little helpers, which enable you to use enum for material select or in the tempalte as a
    string very easily.`,enum_options:`Easy way to use a typescript enum as source of the material select.`,pipe:`The pipe provides an easy way to get the selected key of an enumeration in the template.`,dialogs:`This library provides a way to use dialogs in your application.`,strapi:`The Strapi renderer displays rich text blocks from Strapi (paragraphs, headings, lists, quotes, code, images and links). With debug = true unsupported nodes are printed as JSON. Images are loaded lazily; if the content starts with an image above the fold, prioritizeFirstImage = true loads the first image eagerly with high priority (add a preconnect to the image host in index.html).`,strapi_custom:`Use ng-template bpaStrapiBlock to replace the output of a block type, here of quotes:`,loading_button:`Different variants of the loading button. The button calls the given function, shows a spinner and stays disabled until the returned promise is settled (also if it fails).`,install:`Install the library together with its peer dependencies.`,providers:`No module is needed: components, pipes and the DialogService are imported or injected directly, and the table registers its own icons. Provide ngx-translate and optionally providePaginatorTexts() to translate the table paginator. For custom texts provide your own MatPaginatorIntl instead.`,entry_points:`Every feature has its own entry point (table, dialog, button, strapi), so you only bundle what you use. The primary entry point only contains the enum helpers and has no Angular Material dependency.`,translations:`All texts of the components are translated with ngx-translate. Add these keys to your translation files (or provide your own MatPaginatorIntl).`,outputs:`Outputs of bpa-table:`,actions_example:`This example enables the actions menu and the row click via the actions input.`,custom_example:`The table is sorted by level, the name is a custom cell, and promote is only available below level 100.`,search:`Search`,columns_doc:{date:`type: ColumnType.Date - the value (Date, ISO string or timestamp) is formatted with the date pipe and sorted chronologically`,enum:`type: ColumnType.Enum, args: MyEnum - the enum key is translated with translateKey + column + '.' + key`,number:`type: ColumnType.Number - the column is sorted numerically`,getter:`getter: (item) => value - custom value to display and to sort by`,css:`cssClass - CSS class for all cells of the column, e.g. for width or alignment`,format:`format - format of date columns as in the date pipe, e.g. 'short' or 'dd.MM.yyyy'`,cell:`ng-template bpaCell="column" - custom content for the cells of a column, let-item provides the row`},options_doc:{columns:`columns (required) - the properties to show, in this order`,dataset:`dataset - the data; null or undefined shows the loading state`,translate_key:`translateKey (default: 'core.components.table.') - prefix of the translation keys for headers, enum values and actions`,column_config:`columnConfig - configuration per column, see above`,sortable:`sortable (default: true) - set to false to disable sorting`,paging:`paging (default: true) - set to false to hide the paginator`,page_size_options:`pageSizeOptions (default: [10, 20, 50]) - selectable page sizes`,progress_bar:`progressBar (default: 'always') - 'always', 'never' or 'auto' (only while loading)`,actions:`actions (default: all false) - { delete, edit, rowClicked } enables the actions menu and the row click`,icons:`editIcon / deleteIcon (default: 'address-card' / 'skull-crossbones') - Font Awesome icons of the actions`,row_actions:`rowActions - more actions for the menu: { name, icon, action, visible? }; the label is translated with translateKey + 'action.' + name`,default_sort:`defaultSort - initial sorting, e.g. { active: 'name', direction: 'asc' }`,filter:`filter - shows only rows that contain the text in one of the visible columns`},outputs_doc:{row_clicked:`rowClicked - a row was clicked (requires actions.rowClicked)`,edit:`editEvent - the edit action was chosen (requires actions.edit)`,delete:`deleteEvent - the delete action was chosen (requires actions.delete)`},button_doc:{type:`type (required) - 'raised', 'stroked', 'flat', 'text' or 'icon'`,function:`function - () => Promise<void> | void, called on click; use an arrow function property if it needs this`,color:`color (default: 'primary') - 'primary', 'accent' or 'warn'`,disabled:`disabled (default: false) - disables the button`,submit:`submit (default: false) - submits the surrounding form`,aria_label:`ariaLabel - label for screen readers, needed for type 'icon'`}},headline:{custom_table:`Filter, custom cells and custom actions`,first:`Bolzplatzarena Components`,examples:`Examples`,table:`The table`,options:`Options`,enum:`Enum Helper`,enum_options:`Select Options with enumeration`,select:`Select options with enumeration`,pipe:`Pipe`,static_data:`Using of static data`,no_paging:`No paging`,observables:`Using of observables`,dialogs:`Usage of dialogs`,strapi:`Strapi renderer`,getting_started:`Getting started`,install:`Installation`,providers:`Providers`,entry_points:`Entry points`,translations:`Required translations`,outputs:`Outputs`,loading_button:`Loading button`}};var _a={global:{no:`Cancel`,okay:`Okay`},components:{table:{"items-per-page":`Items per page`,page:`Page {{ page }} of {{ amountPages }}`,"next-page":`Next page`,"last-page":`Last page`,"first-page":`First page`,"previous-page":`Previous page`,loading:`Loading table`,empty:`No entries`}}};var va={components:{"hero-list":{name:`Name`,level:`Level`,type:`Type`,"type.hammer":`Hammer`,"type.fighter":`Fighter`,"type.spy":`Spy`,"type.scientist":`Scientist`,health:`Health`,birthday:`Birthday`,custom:``,actions:`Actions`,action:{edit:`More Details`,promote:`Promote`,delete:`Kill`}}},types:{fighter:`Fighter`,hammer:`Thor`,scientist:`Scientist`,spy:`Spy`}};var ya={confirm_delete:{title:`Confirm delete`,content:`Do you really want to delete this item?`,okay:`Delete`,cancel:`Keep`},simple_dialog:{title:`Simple Dialog`,content:`This is a simple dialog without any special features in it. But it brings already the possibility to use esc key to close the dialog.`},confirmation:{title:`Confirmation Dialog`,content:`The service provides several function to handle confirmation. Either you handle the result of the confirmation screen by you own or you give already the function which needs to be called (or not) if the okay button is clicked.`,result:`confirm(translateKey) returns a promise with true or false:`,action:`confirm(translateKey, action) calls the action only if okay is clicked and waits for it:`,options:`Pass button texts (okayKey, cancelKey) and options of the Material dialog such as width as the last parameter:`},layout:{title:`Use layout`,content:`Well, all the dialogs should look like the others. So you can use a simple component which provides the layout with headline, okay and cancel button.`,form:`Here you can find a simple form, it is displayed in the dialog, the form is validated and the submit button is disabled until the form is valid.`},keyboard:{title:`Keyboard`,content:`Dialogs extending DialogComponent close on Escape (registerEscKey, default: true). Set registerEnterKey to true to submit with Enter; a FormDialogComponent only submits a valid form.`}};var xa={content:fa,bpa:_a,hero:va,dialog:ya};var ka=()=>[import(`./chunk-BSRgptjW.js`).then(n=>n.TableComponent)];var Ca=()=>[import(`./chunk-x-k-7T3Z.js`).then(n=>n.FullTableComponent)];var Ta=()=>[import(`./chunk-qtqQfeFL.js`).then(n=>n.DialogsComponent)];var Sa=()=>[import(`./chunk-ChM-DLtU.js`).then(n=>n.EnumComponent)];var wa=()=>[import(`./chunk-DngUMyqQ.js`).then(n=>n.FileListComponent)];var Ia=()=>[import(`./chunk-W92BRLP2.js`).then(n=>n.LoadingComponent)];var Ma=()=>[Wt,Pn,import(`./chunk-s6jTZcpV.js`).then(n=>n.CodeBlockComponent),$3];function Da(n,v){n&1&&(Bs(0,`section`,0),Rv(1,`app-table`),mf())}function Na(n,v){n&1&&(Iv(0,Da,2,0),Lx(1,0,ka),Px())}function Ra(n,v){n&1&&Rv(0,`app-full-table`,13)}function Ea(n,v){n&1&&(Iv(0,Ra,1,0),Lx(1,0,Ca),Px())}function Ba(n,v){n&1&&(Bs(0,`section`,0),Rv(1,`app-dialogs`),mf())}function Aa(n,v){n&1&&(Iv(0,Ba,2,0),Lx(1,0,Ta),Px())}function Pa(n,v){n&1&&(Bs(0,`section`,0),Rv(1,`app-enum`),mf())}function La(n,v){n&1&&(Iv(0,Pa,2,0),Lx(1,0,Sa),Px())}function za(n,v){n&1&&(Bs(0,`section`,0),Rv(1,`app-file-list`),mf())}function Fa(n,v){n&1&&(Iv(0,za,2,0),Lx(1,0,wa),Px())}function Oa(n,v){n&1&&(Bs(0,`section`,0),Rv(1,`app-loading`),mf())}function Ha(n,v){n&1&&(Iv(0,Oa,2,0),Lx(1,0,Ia),Px())}function Ga(n,v){if(n&1&&(Bs(0,`strong`),xN(1,`„`),Rv(2,`bpa-strapi-renderer`,17),xN(3,`“`),mf()),n&2){let t=v.$implicit;pi(2),Ov(`content`,t.children)}}function ja(n,v){if(n&1&&(Bs(0,`section`,0)(1,`h2`),xN(2),PN(3,`translate`),mf(),Bs(4,`p`),xN(5),PN(6,`translate`),mf(),Bs(7,`div`,14),Rv(8,`bpa-strapi-renderer`,15),mf(),Rv(9,`app-code-block`,16),Bs(10,`p`),xN(11),PN(12,`translate`),mf(),Bs(13,`div`,14)(14,`bpa-strapi-renderer`,17),_v(15,Ga,4,1,`ng-template`,18),mf()(),Rv(16,`app-code-block`,16),mf()),n&2){let t=Qx(2);pi(2),ey(BN(3,8,`content.headline.strapi`)),pi(3),ey(BN(6,10,`content.text.strapi`)),pi(3),Ov(`content`,t.strapiContent)(`debug`,!0),pi(),Ov(`code`,t.strapiExample),pi(2),ey(BN(12,12,`content.text.strapi_custom`)),pi(3),Ov(`content`,t.strapiQuote),pi(2),Ov(`code`,t.strapiCustomExample)}}function Va(n,v){n&1&&(Iv(0,ja,17,14),Lx(1,0,Ma),Px())}var zn=(()=>{class n{constructor(){this.translate=p$1(y1),this.strapiExample=`<bpa-strapi-renderer [content]="content" [debug]="true"></bpa-strapi-renderer>

<!-- content starts with an image above the fold -->
<bpa-strapi-renderer [content]="content" [prioritizeFirstImage]="true"></bpa-strapi-renderer>`,this.strapiCustomExample=`<bpa-strapi-renderer [content]="content">
  <ng-template bpaStrapiBlock="quote" let-node>
    <strong>\u201E<bpa-strapi-renderer [content]="node.children"></bpa-strapi-renderer>\u201C</strong>
  </ng-template>
</bpa-strapi-renderer>`,this.strapiQuote=[{type:`quote`,children:[{type:`text`,text:`Mein cooles Zitat`}]}],this.strapiContent=[{type:`image`,image:{name:`0870ac59-5bf8-4a95-b08c-6eed753b9c9d-technical-system-update.jpeg`,alternativeText:`Ein Roboterarm hantiert an einem Chip. Das Bild ist im Comic-Stil.`,url:`https://cms.bolzplatzarena.net/uploads/0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794.jpeg`,caption:`Ein Roboterarm hantiert an einem Chip. Das Bild ist im Comic-Stil.`,width:1024,height:1024,formats:{thumbnail:{name:`thumbnail_0870ac59-5bf8-4a95-b08c-6eed753b9c9d-technical-system-update.jpeg`,hash:`thumbnail_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794`,ext:`.jpeg`,mime:`image/jpeg`,path:null,width:156,height:156,size:9.83,sizeInBytes:9829,url:`/uploads/thumbnail_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794.jpeg`},small:{name:`small_0870ac59-5bf8-4a95-b08c-6eed753b9c9d-technical-system-update.jpeg`,hash:`small_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794`,ext:`.jpeg`,mime:`image/jpeg`,path:null,width:500,height:500,size:81.62,sizeInBytes:81619,url:`/uploads/small_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794.jpeg`},medium:{name:`medium_0870ac59-5bf8-4a95-b08c-6eed753b9c9d-technical-system-update.jpeg`,hash:`medium_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794`,ext:`.jpeg`,mime:`image/jpeg`,path:null,width:750,height:750,size:170.59,sizeInBytes:170594,url:`/uploads/medium_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794.jpeg`},large:{name:`large_0870ac59-5bf8-4a95-b08c-6eed753b9c9d-technical-system-update.jpeg`,hash:`large_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794`,ext:`.jpeg`,mime:`image/jpeg`,path:null,width:1e3,height:1e3,size:283.43,sizeInBytes:283431,url:`/uploads/large_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794.jpeg`}},hash:`0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794`,ext:`.jpeg`,mime:`image/jpeg`,size:270.14,previewUrl:null,provider:`local`,provider_metadata:null,createdAt:`2024-12-29T10:10:21.272Z`,updatedAt:`2024-12-29T10:15:22.733Z`},children:[{type:`text`,text:``}]},{type:`heading`,children:[{type:`text`,text:`Headline 1`}],level:1},{type:`heading`,children:[{type:`text`,text:`Headline 2`}],level:2},{type:`heading`,children:[{type:`text`,text:`Headline 3`}],level:3},{type:`heading`,children:[{type:`text`,text:`Headline 4`}],level:4},{type:`heading`,children:[{type:`text`,text:`Headline 5`}],level:5},{type:`heading`,children:[{type:`text`,text:`Headline 6`}],level:6},{type:`list`,format:`ordered`,children:[{type:`list-item`,children:[{type:`text`,text:`Test`}]},{type:`list-item`,children:[{type:`text`,text:`Test 2`}]},{type:`list-item`,children:[{type:`text`,text:`Test 3`}]}]},{type:`list`,format:`unordered`,children:[{type:`list-item`,children:[{type:`text`,text:`Bullet 1`}]},{type:`list-item`,children:[{type:`text`,text:`Bullet 2`}]},{type:`list-item`,children:[{type:`text`,text:`Bullet 3`}]}]},{type:`quote`,children:[{type:`text`,text:`Mein cooles Zitat`}]},{type:`code`,children:[{type:`text`,text:`var test = '';`}],language:`plaintext`},{type:`paragraph`,children:[{type:`text`,text:``}]},{type:`paragraph`,children:[{type:`text`,text:``}]},{type:`paragraph`,children:[{type:`text`,text:``}]},{type:`paragraph`,children:[{type:`text`,text:``}]},{type:`paragraph`,children:[{type:`text`,text:`Seit einigen Wochen nutze ich Matomo für die Analyse der Nutzung von Webseiten. Nach dem letzten Update wollte ich die Tutorials zu Ende machen, welche man als Administrator angezeigt bekommt. Man hat das Gefühl, dass man so das System näher kennen lernt. Allerdings kann man im System etwas einstellen, was man nun so nicht erwartet hat. Vor allem wenn man vielleicht eine Sache nicht ganz zu Ende gebracht hat.`}]},{type:`paragraph`,children:[{type:`text`,text:`Wie bemerkt man den "Fehler": Sowohl in der App als auch im Dashboard der Webanwendung fallen die Zahlen im Graph der letzten Besuche auf 0. Dabei bleiben die "`},{type:`text`,text:`alten`,underline:!0},{type:`text`,text:`" Daten erhalten. Die Daten des aktuellen Tages - also das Besucher-Log - war aber weiterhin gefüllt.`}]},{type:`paragraph`,children:[{type:`text`,text:`Matomo schlug vor, die Art der Archivierung von Daten zu ändern. Leichtgläubig bin ich davon ausgegangen, dass es sich um alte Daten handelt, welche ich mir nicht mehr ansehen will, weil diese eben veraltet sind. Aber es handelte sich um die Umwandlung von Daten des aktuellen Tages in die historische Daten. `}]},{type:`paragraph`,children:[{type:`text`,text:`Was ich also eingestellt hatte, war dass diese Umwandlung nicht mehr ständig passiert. Stattdessen sollte man eine Cronjob einrichtigen oder eine Alternativ dazu. Das hatte ich aber schlichtweg vergessen.`}]},{type:`paragraph`,children:[{type:`text`,text:`Was man also tun kann, ist auf folgender Seite beschrieben: `},{type:`link`,url:`https://matomo.org/docs/setup-auto-archiving/#web-cron-when-your-web-host-does-not-support-cron-tasks`,children:[{type:`text`,text:`https://matomo.org/docs/setup-auto-archiving/#web-cron-when-your-web-host-does-not-support-cron-tasks`}]},{text:``,type:`text`}]},{type:`paragraph`,children:[{type:`text`,text:`Wer schneller Unterstützung bzw. eine kleine Lösung benötigt. Ruft die Archivierung unter Nutzung des Auth Tokenes einfach selber auf:`}]},{type:`paragraph`,children:[{type:`text`,text:`https://DOMAIN/PFAD/matomo/misc/cron/archive.php?token_auth=TOKEN`}]},{type:`paragraph`,children:[{type:`text`,text:`Man muss nur `},{type:`text`,text:`DOMAIN`,italic:!0},{type:`text`,text:`, `},{type:`text`,text:`PFAD`,italic:!0},{type:`text`,text:` und `},{type:`text`,text:`TOKEN`,italic:!0},{type:`text`,text:` adäquat ersetzen. `},{type:`text`,text:`DOMAIN`,italic:!0},{type:`text`,text:` und `},{type:`text`,text:`PFAD`,italic:!0},{type:`text`,text:` sollte man kennen und den Token findet man in den Einstellungen.`}]}];let t=p$1(VO),e=this.translate;e.setTranslation(`en`,Me,!0),e.setTranslation(`de`,Ie,!0),e.use(`de`),t.addIcons(t8),t.addIcons(s8),t.addIcons(l8),t.addIcons(a8)}setLanguage(t){this.translate.use(t)}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Le$1({type:n,selectors:[[`app-root`]],decls:30,vars:7,consts:[[1,`tw-px-8`],[3,`click`,`checked`],[3,`click`],[1,`tw-flex-1`,`tw-overflow-hidden`],[`label`,`Getting started`],[`label`,`Table`],[`matTabContent`,``],[`label`,`Full table`],[`label`,`Dialogs`],[`label`,`Enums`],[`label`,`File List`],[`label`,`Loading`],[`label`,`Strapi`],[1,`tw-flex`,`tw-flex-col`,`tw-flex-1`],[1,`demo`],[3,`content`,`debug`],[`language`,`html`,3,`code`],[3,`content`],[`bpaStrapiBlock`,`quote`]],template:function(e,a){e&1&&(Bs(0,`section`,0)(1,`mat-button-toggle-group`)(2,`mat-button-toggle`,1),Pv(`click`,function(){return a.setLanguage(`de`)}),xN(3,`Deutsch`),mf(),Bs(4,`mat-button-toggle`,2),Pv(`click`,function(){return a.setLanguage(`en`)}),xN(5,`English`),mf()(),Bs(6,`h1`),xN(7),PN(8,`translate`),mf(),Bs(9,`p`),xN(10),PN(11,`translate`),mf()(),Bs(12,`mat-tab-group`,3)(13,`mat-tab`,4)(14,`section`,0),Rv(15,`app-getting-started`),mf()(),Bs(16,`mat-tab`,5),_v(17,Na,3,0,`ng-template`,6),mf(),Bs(18,`mat-tab`,7),_v(19,Ea,3,0,`ng-template`,6),mf(),Bs(20,`mat-tab`,8),_v(21,Aa,3,0,`ng-template`,6),mf(),Bs(22,`mat-tab`,9),_v(23,La,3,0,`ng-template`,6),mf(),Bs(24,`mat-tab`,10),_v(25,Fa,3,0,`ng-template`,6),mf(),Bs(26,`mat-tab`,11),_v(27,Ha,3,0,`ng-template`,6),mf(),Bs(28,`mat-tab`,12),_v(29,Va,3,0,`ng-template`,6),mf()()),e&2&&(pi(2),Ov(`checked`,!0),pi(5),ey(BN(8,3,`content.headline.first`)),pi(3),ey(BN(11,5,`content.text.1`)))},dependencies:[wn,me,Vt,An,fe,_e,Bn,Ln,$3],encapsulation:2})}}return n})();({production:!0}).production;LW(kn);pM(zn,{providers:[Z3(),qo()]}).catch(n=>console.error(n));export{Bt$2 as $,to as $n,V_ as $t,Lt$1 as A,iy as An,Pe$1 as At,Yn$1 as B,or as Bn,Td as Bt,r2 as C,ge$2 as Cn,Le$1 as Ct,Be as D,hd as Dn,Nr as Dt,$t$1 as E,gr as En,NG as Et,mn as F,mo as Fn,R$1 as Ft,xt$1 as G,rN as Gn,UM as Gt,bt$3 as H,pe$2 as Hn,To as Ht,yn as I,nc as In,RN as It,Ae$1 as J,tA as Jn,Ux as Jt,$x as K,se$3 as Kn,UT as Kt,R as L,nl as Ln,Rv as Lt,Wt$2 as M,j9 as Mn,QC as Mt,_n$1 as N,jD as Nn,Qf as Nt,Cn as O,hr as On,Ov as Ot,ie as P,mf as Pn,Qx as Pt,Bs as Q,te as Qn,VN as Qt,Xe$2 as R,nm as Rn,SD as Rt,a1 as S,ey as Sn,LT as St,y2 as T,go as Tn,Lv as Tt,mn$1 as U,pi as Un,Tt$1 as Ut,Ze$1 as V,p$1 as Vn,Te$1 as Vt,se$2 as W,pr as Wn,U$1 as Wt,BN as X,tN as Xn,V7 as Xt,B$2 as Y,tC as Yn,V as Yt,BT as Z,tc as Zn,VM as Zt,M4 as _,cI as _n,In$1 as _t,$ as a,Zx as an,xN as ar,Di as at,V0 as b,eN as bn,K9 as bt,de as c,_p as cn,ye$1 as cr,Ec as ct,$2 as d,ac as dn,Fd as dt,Vv as en,ty as er,Bv as et,$3 as f,ah as fn,H7 as ft,J4 as g,ba$2 as gn,Hx as gt,H as h,bI as hn,Hi as ht,Xo as i,Z$2 as in,wi as ir,Dh as it,Vn as j,j$1 as jn,Pv as jt,E as k,ih as kn,PN as kt,vn as l,_r as ln,yh as lr,Ei as lt,F1 as m,bD as mn,HN as mt,Ka as n,Yr as nn,ut$3 as nr,Ct$1 as nt,_n as o,_M as on,xo as or,Dn$1 as ot,D4 as p,ao as pn,HD as pt,Ac as q,st$1 as qn,Uf as qt,We as r,Yt as rn,vn$1 as rr,D as rt,bt$1 as s,_e$1 as sn,yI as sr,Do as st,oe as t,YM as tn,uq as tr,Ce as tt,yt$1 as u,_v as un,yi$1 as ur,En$1 as ut,R4 as v,dq as vn,JS as vt,w4 as w,gf as wn,Ln$1 as wt,_2 as x,ec as xn,L$1 as xt,S2 as y,eI as yn,J_ as yt,Xn$1 as z,oA as zn,TM as zt};