var S6=Object.defineProperty;var qp=Object.defineProperties;var Yp=Object.getOwnPropertyDescriptors;var qa$1=Object.getOwnPropertySymbols;var _6=Object.prototype.hasOwnProperty;var w6=Object.prototype.propertyIsEnumerable;var C6=(e,n,t)=>n in e?S6(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var L=(e,n)=>{for(var t in n||={})_6.call(n,t)&&C6(e,t,n[t]);if(qa$1)for(var t of qa$1(n))w6.call(n,t)&&C6(e,t,n[t]);return e};var Z$1=(e,n)=>qp(e,Yp(n));var x6=e=>typeof e==`symbol`?e:e+``;var u3=(e,n)=>{var t={};for(var r in e)_6.call(e,r)&&n.indexOf(r)<0&&(t[r]=e[r]);if(e!=null&&qa$1)for(var r of qa$1(e))n.indexOf(r)<0&&w6.call(e,r)&&(t[r]=e[r]);return t};var oz=(e,n)=>{for(var t in n)S6(e,t,{get:n[t],enumerable:!0})};var n1=(e,n,t)=>new Promise((r,a)=>{var i=c=>{try{s(t.next(c))}catch(l){a(l)}},o=c=>{try{s(t.throw(c))}catch(l){a(l)}},s=c=>c.done?r(c.value):Promise.resolve(c.value).then(i,o);s((t=t.apply(e,n)).next())});function F(e){return typeof e==`function`}function Ya(e){return e&&F(e.schedule)}function d3(e){return e[e.length-1]}function Za(e){return F(d3(e))?e.pop():void 0}function Pt(e){return Ya(d3(e))?e.pop():void 0}function L6(e,n){return typeof d3(e)==`number`?e.pop():n}function z6(e,n,t,r){function a(i){return i instanceof t?i:new t(function(o){o(i)})}return new(t||(t=Promise))(function(i,o){function s(f){try{l(r.next(f))}catch(u){o(u)}}function c(f){try{l(r.throw(f))}catch(u){o(u)}}function l(f){f.done?i(f.value):a(f.value).then(s,c)}l((r=r.apply(e,n||[])).next())})}function D6(e){var n=typeof Symbol==`function`&&Symbol.iterator,t=n&&e[n],r=0;if(t)return t.call(e);if(e&&typeof e.length==`number`)return{next:function(){return e&&r>=e.length&&(e=void 0),{value:e&&e[r++],done:!e}}};throw new TypeError(n?`Object is not iterable.`:`Symbol.iterator is not defined.`)}function a2(e){return this instanceof a2?(this.v=e,this):new a2(e)}function E6(e,n,t){if(!Symbol.asyncIterator)throw new TypeError(`Symbol.asyncIterator is not defined.`);var r=t.apply(e,n||[]),a,i=[];return a=Object.create((typeof AsyncIterator==`function`?AsyncIterator:Object).prototype),s(`next`),s(`throw`),s(`return`,o),a[Symbol.asyncIterator]=function(){return this},a;function o(d){return function(h){return Promise.resolve(h).then(d,u)}}function s(d,h){r[d]&&(a[d]=function(g){return new Promise(function(b,M){i.push([d,g,b,M])>1||c(d,g)})},h&&(a[d]=h(a[d])))}function c(d,h){try{l(r[d](h))}catch(g){m(i[0][3],g)}}function l(d){d.value instanceof a2?Promise.resolve(d.value.v).then(f,u):m(i[0][2],d)}function f(d){c(`next`,d)}function u(d){c(`throw`,d)}function m(d,h){d(h),i.shift(),i.length&&c(i[0][0],i[0][1])}}function N6(e){if(!Symbol.asyncIterator)throw new TypeError(`Symbol.asyncIterator is not defined.`);var n=e[Symbol.asyncIterator],t;return n?n.call(e):(e=typeof D6==`function`?D6(e):e[Symbol.iterator](),t={},r(`next`),r(`throw`),r(`return`),t[Symbol.asyncIterator]=function(){return this},t);function r(i){t[i]=e[i]&&function(o){return new Promise(function(s,c){o=e[i](o),a(s,c,o.done,o.value)})}}function a(i,o,s,c){Promise.resolve(c).then(function(l){i({value:l,done:s})},o)}}var Ka$1=(e=>e&&typeof e.length==`number`&&typeof e!=`function`);function Xa$1(e){return F(e?.then)}function r1(e){let t=e(r=>{Error.call(r),r.stack=(/* @__PURE__ */ new Error()).stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var Qa=r1(e=>function(t){e(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((r,a)=>`${a+1}) ${r.toString()}`).join(`
  `)}`:``,this.name=`UnsubscriptionError`,this.errors=t});function i2(e,n){if(e){let t=e.indexOf(n);0<=t&&e.splice(t,1)}}var W=class e{constructor(n){this.initialTeardown=n,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let n;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let i of t)i.remove(this);else t.remove(this);let{initialTeardown:r}=this;if(F(r))try{r()}catch(i){n=i instanceof Qa?i.errors:[i]}let{_finalizers:a}=this;if(a){this._finalizers=null;for(let i of a)try{I6(i)}catch(o){n=n??[],o instanceof Qa?n=[...n,...o.errors]:n.push(o)}}if(n)throw new Qa(n)}}add(n){var t;if(n&&n!==this)if(this.closed)I6(n);else{if(n instanceof e){if(n.closed||n._hasParent(this))return;n._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(n)}}_hasParent(n){let{_parentage:t}=this;return t===n||Array.isArray(t)&&t.includes(n)}_addParent(n){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(n),t):t?[t,n]:n}_removeParent(n){let{_parentage:t}=this;t===n?this._parentage=null:Array.isArray(t)&&i2(t,n)}remove(n){let{_finalizers:t}=this;t&&i2(t,n),n instanceof e&&n._removeParent(this)}};W.EMPTY=(()=>{let e=new W;return e.closed=!0,e})();var m3=W.EMPTY;function Ja(e){return e instanceof W||e&&`closed`in e&&F(e.remove)&&F(e.add)&&F(e.unsubscribe)}function I6(e){F(e)?e():e.unsubscribe()}var gt$2={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var a1={setTimeout(e,n,...t){let{delegate:r}=a1;return r?.setTimeout?r.setTimeout(e,n,...t):setTimeout(e,n,...t)},clearTimeout(e){let{delegate:n}=a1;return(n?.clearTimeout||clearTimeout)(e)},delegate:void 0};function ei$1(e){a1.setTimeout(()=>{let{onUnhandledError:n}=gt$2;if(n)n(e);else throw e})}function o2(){}var T6=p3(`C`,void 0,void 0);function k6(e){return p3(`E`,void 0,e)}function A6(e){return p3(`N`,e,void 0)}function p3(e,n,t){return{kind:e,value:n,error:t}}var s2=null;function i1(e){if(gt$2.useDeprecatedSynchronousErrorHandling){let n=!s2;if(n&&(s2={errorThrown:!1,error:null}),e(),n){let{errorThrown:t,error:r}=s2;if(s2=null,t)throw r}}else e()}function R6(e){gt$2.useDeprecatedSynchronousErrorHandling&&s2&&(s2.errorThrown=!0,s2.error=e)}var c2=class extends W{constructor(n){super(),this.isStopped=!1,n?(this.destination=n,Ja(n)&&n.add(this)):this.destination=Xp}static create(n,t,r){return new vt$2(n,t,r)}next(n){this.isStopped?g3(A6(n),this):this._next(n)}error(n){this.isStopped?g3(k6(n),this):(this.isStopped=!0,this._error(n))}complete(){this.isStopped?g3(T6,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(n){this.destination.next(n)}_error(n){try{this.destination.error(n)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}};var Zp=Function.prototype.bind;function h3(e,n){return Zp.call(e,n)}var v3=class{constructor(n){this.partialObserver=n}next(n){let{partialObserver:t}=this;if(t.next)try{t.next(n)}catch(r){ti$1(r)}}error(n){let{partialObserver:t}=this;if(t.error)try{t.error(n)}catch(r){ti$1(r)}else ti$1(n)}complete(){let{partialObserver:n}=this;if(n.complete)try{n.complete()}catch(t){ti$1(t)}}};var vt$2=class extends c2{constructor(n,t,r){super();let a;if(F(n)||!n)a={next:n??void 0,error:t??void 0,complete:r??void 0};else{let i;this&&gt$2.useDeprecatedNextContext?(i=Object.create(n),i.unsubscribe=()=>this.unsubscribe(),a={next:n.next&&h3(n.next,i),error:n.error&&h3(n.error,i),complete:n.complete&&h3(n.complete,i)}):a=n}this.destination=new v3(a)}};function ti$1(e){gt$2.useDeprecatedSynchronousErrorHandling?R6(e):ei$1(e)}function Kp(e){throw e}function g3(e,n){let{onStoppedNotification:t}=gt$2;t&&a1.setTimeout(()=>t(e,n))}var Xp={closed:!0,next:o2,error:Kp,complete:o2};var o1=typeof Symbol==`function`&&Symbol.observable||`@@observable`;function Ze(e){return e}function O6(e){return e.length===0?Ze:e.length===1?e[0]:function(t){return e.reduce((r,a)=>a(r),t)}}var I=class e{constructor(n){n&&(this._subscribe=n)}lift(n){let t=new e;return t.source=this,t.operator=n,t}subscribe(n,t,r){let a=Jp(n)?n:new vt$2(n,t,r);return i1(()=>{let{operator:i,source:o}=this;a.add(i?i.call(a,o):o?this._subscribe(a):this._trySubscribe(a))}),a}_trySubscribe(n){try{return this._subscribe(n)}catch(t){n.error(t)}}forEach(n,t){return t=P6(t),new t((r,a)=>{let i=new vt$2({next:o=>{try{n(o)}catch(s){a(s),i.unsubscribe()}},error:a,complete:r});this.subscribe(i)})}_subscribe(n){var t;return(t=this.source)===null||t===void 0?void 0:t.subscribe(n)}[o1](){return this}pipe(...n){return O6(n)(this)}toPromise(n){return n=P6(n),new n((t,r)=>{let a;this.subscribe(i=>a=i,i=>r(i),()=>t(a))})}};I.create=e=>new I(e);function P6(e){var n;return(n=e??gt$2.Promise)!==null&&n!==void 0?n:Promise}function Qp(e){return e&&F(e.next)&&F(e.error)&&F(e.complete)}function Jp(e){return e&&e instanceof c2||Qp(e)&&Ja(e)}function ni$1(e){return F(e[o1])}function ri$2(e){return Symbol.asyncIterator&&F(e?.[Symbol.asyncIterator])}function ai$1(e){return/* @__PURE__ */ new TypeError(`You provided ${e!==null&&typeof e==`object`?`an invalid object`:`'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function eh(){return typeof Symbol!=`function`||!Symbol.iterator?`@@iterator`:Symbol.iterator}var ii$1=eh();function oi$2(e){return F(e?.[ii$1])}function si$2(e){return E6(this,arguments,function*(){let t=e.getReader();try{for(;;){let{value:r,done:a}=yield a2(t.read());if(a)return yield a2(void 0);yield yield a2(r)}}finally{t.releaseLock()}})}function ci$2(e){return F(e?.getReader)}function G(e){if(e instanceof I)return e;if(e!=null){if(ni$1(e))return th(e);if(Ka$1(e))return nh(e);if(Xa$1(e))return rh(e);if(ri$2(e))return F6(e);if(oi$2(e))return ah(e);if(ci$2(e))return ih(e)}throw ai$1(e)}function th(e){return new I(n=>{let t=e[o1]();if(F(t.subscribe))return t.subscribe(n);throw new TypeError(`Provided object does not correctly implement Symbol.observable`)})}function nh(e){return new I(n=>{for(let t=0;t<e.length&&!n.closed;t++)n.next(e[t]);n.complete()})}function rh(e){return new I(n=>{e.then(t=>{n.closed||(n.next(t),n.complete())},t=>n.error(t)).then(null,ei$1)})}function ah(e){return new I(n=>{for(let t of e)if(n.next(t),n.closed)return;n.complete()})}function F6(e){return new I(n=>{oh(e,n).catch(t=>n.error(t))})}function ih(e){return F6(si$2(e))}function oh(e,n){var t,r,a,i;return z6(this,void 0,void 0,function*(){try{for(t=N6(e);r=yield t.next(),!r.done;){let o=r.value;if(n.next(o),n.closed)return}}catch(o){a={error:o}}finally{try{r&&!r.done&&(i=t.return)&&(yield i.call(t))}finally{if(a)throw a.error}}n.complete()})}function $e$1(e,n,t,r=0,a=!1){let i=n.schedule(function(){t(),a?e.add(this.schedule(null,r)):this.unsubscribe()},r);if(e.add(i),!a)return i}function b3(e){return F(e?.lift)}function O(e){return n=>{if(b3(n))return n.lift(function(t){try{return e(t,this)}catch(r){this.error(r)}});throw new TypeError(`Unable to lift unknown Observable type`)}}function T(e,n,t,r,a){return new y3(e,n,t,r,a)}var y3=class extends c2{constructor(n,t,r,a,i,o){super(n),this.onFinalize=i,this.shouldUnsubscribe=o,this._next=t?function(s){try{t(s)}catch(c){n.error(c)}}:super._next,this._error=a?function(s){try{a(s)}catch(c){n.error(c)}finally{this.unsubscribe()}}:super._error,this._complete=r?function(){try{r()}catch(s){n.error(s)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((n=this.onFinalize)===null||n===void 0||n.call(this))}}};function li$1(e,n=0){return O((t,r)=>{t.subscribe(T(r,a=>$e$1(r,e,()=>r.next(a),n),()=>$e$1(r,e,()=>r.complete(),n),a=>$e$1(r,e,()=>r.error(a),n)))})}function fi$2(e,n=0){return O((t,r)=>{r.add(e.schedule(()=>t.subscribe(r),n))})}function B6(e,n){return G(e).pipe(fi$2(n),li$1(n))}function j6(e,n){return G(e).pipe(fi$2(n),li$1(n))}function H6(e,n){return new I(t=>{let r=0;return n.schedule(function(){r===e.length?t.complete():(t.next(e[r++]),t.closed||this.schedule())})})}function V6(e,n){return new I(t=>{let r;return $e$1(t,n,()=>{r=e[ii$1](),$e$1(t,n,()=>{let a,i;try{({value:a,done:i}=r.next())}catch(o){t.error(o);return}i?t.complete():t.next(a)},0,!0)}),()=>F(r?.return)&&r.return()})}function ui$2(e,n){if(!e)throw new Error(`Iterable cannot be null`);return new I(t=>{$e$1(t,n,()=>{let r=e[Symbol.asyncIterator]();$e$1(t,n,()=>{r.next().then(a=>{a.done?t.complete():t.next(a.value)})},0,!0)})})}function U6(e,n){return ui$2(si$2(e),n)}function $6(e,n){if(e!=null){if(ni$1(e))return B6(e,n);if(Ka$1(e))return H6(e,n);if(Xa$1(e))return j6(e,n);if(ri$2(e))return ui$2(e,n);if(oi$2(e))return V6(e,n);if(ci$2(e))return U6(e,n)}throw ai$1(e)}function Ft(e,n){return n?$6(e,n):G(e)}function Ke(...e){return Ft(e,Pt(e))}function ue$3(e,n){return O((t,r)=>{let a=0;t.subscribe(T(r,i=>{r.next(e.call(n,i,a++))}))})}function W6(e,n,t,r,a,i,o,s){let c=[],l=0,f=0,u=!1,m=()=>{u&&!c.length&&!l&&n.complete()},d=g=>l<r?h(g):c.push(g),h=g=>{i&&n.next(g),l++;let b=!1;G(t(g,f++)).subscribe(T(n,M=>{a?.(M),i?d(M):n.next(M)},()=>{b=!0},void 0,()=>{if(b)try{for(l--;c.length&&l<r;){let M=c.shift();o?$e$1(n,o,()=>h(M)):h(M)}m()}catch(M){n.error(M)}}))};return e.subscribe(T(n,d,()=>{u=!0,m()})),()=>{s?.()}}function en$1(e,n,t=1/0){return F(n)?en$1((r,a)=>ue$3((i,o)=>n(r,i,a,o))(G(e(r,a))),t):(typeof n==`number`&&(t=n),O((r,a)=>W6(r,a,e,t)))}var di$2=class extends W{constructor(n,t){super()}schedule(n,t=0){return this}};var lr$1={setInterval(e,n,...t){let{delegate:r}=lr$1;return r?.setInterval?r.setInterval(e,n,...t):setInterval(e,n,...t)},clearInterval(e){let{delegate:n}=lr$1;return(n?.clearInterval||clearInterval)(e)},delegate:void 0};var En$2=class extends di$2{constructor(n,t){super(n,t),this.scheduler=n,this.work=t,this.pending=!1}schedule(n,t=0){var r;if(this.closed)return this;this.state=n;let a=this.id,i=this.scheduler;return a!=null&&(this.id=this.recycleAsyncId(i,a,t)),this.pending=!0,this.delay=t,this.id=(r=this.id)!==null&&r!==void 0?r:this.requestAsyncId(i,this.id,t),this}requestAsyncId(n,t,r=0){return lr$1.setInterval(n.flush.bind(n,this),r)}recycleAsyncId(n,t,r=0){if(r!=null&&this.delay===r&&this.pending===!1)return t;t!=null&&lr$1.clearInterval(t)}execute(n,t){if(this.closed)return/* @__PURE__ */ new Error(`executing a cancelled action`);this.pending=!1;let r=this._execute(n,t);if(r)return r;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(n,t){let r=!1,a;try{this.work(n)}catch(i){r=!0,a=i||/* @__PURE__ */ new Error(`Scheduled action threw falsy error`)}if(r)return this.unsubscribe(),a}unsubscribe(){if(!this.closed){let{id:n,scheduler:t}=this,{actions:r}=t;this.work=this.state=this.scheduler=null,this.pending=!1,i2(r,this),n!=null&&(this.id=this.recycleAsyncId(t,n,null)),this.delay=null,super.unsubscribe()}}};var fr={now(){return(fr.delegate||Date).now()},delegate:void 0};var s1=class e{constructor(n,t=e.now){this.schedulerActionCtor=n,this.now=t}schedule(n,t=0,r){return new this.schedulerActionCtor(this,n).schedule(r,t)}};s1.now=fr.now;var Nn$2=class extends s1{constructor(n,t=s1.now){super(n,t),this.actions=[],this._active=!1}flush(n){let{actions:t}=this;if(this._active){t.push(n);return}let r;this._active=!0;do if(r=n.execute(n.state,n.delay))break;while(n=t.shift());if(this._active=!1,r){for(;n=t.shift();)n.unsubscribe();throw r}}};var tn$1=new Nn$2(En$2);var G6=tn$1;function q6(e){return e instanceof Date&&!isNaN(e)}function bt$2(e=0,n,t=G6){let r=-1;return n!=null&&(Ya(n)?t=n:r=n),new I(a=>{let i=q6(e)?+e-t.now():e;i<0&&(i=0);let o=0;return t.schedule(function(){a.closed||(a.next(o++),0<=r?this.schedule(void 0,r):a.complete())},i)})}function sh(e=0,n=tn$1){return e<0&&(e=0),bt$2(e,e,n)}function mi$1(e=1/0){return en$1(Ze,e)}function Y6(){return mi$1(1)}function yt$2(...e){return Y6()(Ft(e,Pt(e)))}var Bt$1=new I(e=>e.complete());function jt$1(e){return e<=0?()=>Bt$1:O((n,t)=>{let r=0;n.subscribe(T(t,a=>{++r<=e&&(t.next(a),e<=r&&t.complete())}))})}function Z6(){return O((e,n)=>{e.subscribe(T(n,o2))})}function K6(e){return ue$3(()=>e)}function M3(e,n){return n?t=>yt$2(n.pipe(jt$1(1),Z6()),t.pipe(M3(e))):en$1((t,r)=>G(e(t,r)).pipe(jt$1(1),K6(t)))}function ch(e,n=tn$1){let t=bt$2(e,n);return M3(()=>t)}function ur$1(...e){let n=Pt(e);return O((t,r)=>{(n?yt$2(e,t,n):yt$2(e,t)).subscribe(r)})}function X6(){return O((e,n)=>{let t=null;e._refCount++;let r=T(n,void 0,void 0,void 0,()=>{if(!e||e._refCount<=0||0<--e._refCount){t=null;return}let a=e._connection,i=t;t=null,a&&(!i||a===i)&&a.unsubscribe(),n.unsubscribe()});e.subscribe(r),r.closed||(t=e.connect())})}var dr$1=class extends I{constructor(n,t){super(),this.source=n,this.subjectFactory=t,this._subject=null,this._refCount=0,this._connection=null,b3(n)&&(this.lift=n.lift)}_subscribe(n){return this.getSubject().subscribe(n)}getSubject(){let n=this._subject;return(!n||n.isStopped)&&(this._subject=this.subjectFactory()),this._subject}_teardown(){this._refCount=0;let{_connection:n}=this;this._subject=this._connection=null,n?.unsubscribe()}connect(){let n=this._connection;if(!n){n=this._connection=new W;let t=this.getSubject();n.add(this.source.subscribe(T(t,void 0,()=>{this._teardown(),t.complete()},r=>{this._teardown(),t.error(r)},()=>this._teardown()))),n.closed&&(this._connection=null,n=W.EMPTY)}return n}refCount(){return X6()(this)}};var c1={schedule(e){let n=requestAnimationFrame,t=cancelAnimationFrame,{delegate:r}=c1;r&&(n=r.requestAnimationFrame,t=r.cancelAnimationFrame);let a=n(i=>{t=void 0,e(i)});return new W(()=>t?.(a))},requestAnimationFrame(...e){let{delegate:n}=c1;return(n?.requestAnimationFrame||requestAnimationFrame)(...e)},cancelAnimationFrame(...e){let{delegate:n}=c1;return(n?.cancelAnimationFrame||cancelAnimationFrame)(...e)},delegate:void 0};var Q6=r1(e=>function(){e(this),this.name=`ObjectUnsubscribedError`,this.message=`object unsubscribed`});var E=class extends I{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(n){let t=new pi$1(this,this);return t.operator=n,t}_throwIfClosed(){if(this.closed)throw new Q6}next(n){i1(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let t of this.currentObservers)t.next(n)}})}error(n){i1(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=n;let{observers:t}=this;for(;t.length;)t.shift().error(n)}})}complete(){i1(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:n}=this;for(;n.length;)n.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var n;return((n=this.observers)===null||n===void 0?void 0:n.length)>0}_trySubscribe(n){return this._throwIfClosed(),super._trySubscribe(n)}_subscribe(n){return this._throwIfClosed(),this._checkFinalizedStatuses(n),this._innerSubscribe(n)}_innerSubscribe(n){let{hasError:t,isStopped:r,observers:a}=this;return t||r?m3:(this.currentObservers=null,a.push(n),new W(()=>{this.currentObservers=null,i2(a,n)}))}_checkFinalizedStatuses(n){let{hasError:t,thrownError:r,isStopped:a}=this;t?n.error(r):a&&n.complete()}asObservable(){let n=new I;return n.source=this,n}};E.create=(e,n)=>new pi$1(e,n);var pi$1=class extends E{constructor(n,t){super(),this.destination=n,this.source=t}next(n){var t,r;(r=(t=this.destination)===null||t===void 0?void 0:t.next)===null||r===void 0||r.call(t,n)}error(n){var t,r;(r=(t=this.destination)===null||t===void 0?void 0:t.error)===null||r===void 0||r.call(t,n)}complete(){var n,t;(t=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||t===void 0||t.call(n)}_subscribe(n){var t,r;return(r=(t=this.source)===null||t===void 0?void 0:t.subscribe(n))!==null&&r!==void 0?r:m3}};var l2=class extends E{constructor(n){super(),this._value=n}get value(){return this.getValue()}_subscribe(n){let t=super._subscribe(n);return!t.closed&&n.next(this._value),t}getValue(){let{hasError:n,thrownError:t,_value:r}=this;if(n)throw t;return this._throwIfClosed(),r}next(n){super.next(this._value=n)}};var nn$1=class extends E{constructor(n=1/0,t=1/0,r=fr){super(),this._bufferSize=n,this._windowTime=t,this._timestampProvider=r,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=t===1/0,this._bufferSize=Math.max(1,n),this._windowTime=Math.max(1,t)}next(n){let{isStopped:t,_buffer:r,_infiniteTimeWindow:a,_timestampProvider:i,_windowTime:o}=this;t||(r.push(n),!a&&r.push(i.now()+o)),this._trimBuffer(),super.next(n)}_subscribe(n){this._throwIfClosed(),this._trimBuffer();let t=this._innerSubscribe(n),{_infiniteTimeWindow:r,_buffer:a}=this,i=a.slice();for(let o=0;o<i.length&&!n.closed;o+=r?1:2)n.next(i[o]);return this._checkFinalizedStatuses(n),t}_trimBuffer(){let{_bufferSize:n,_timestampProvider:t,_buffer:r,_infiniteTimeWindow:a}=this,i=(a?1:2)*n;if(n<1/0&&i<r.length&&r.splice(0,r.length-i),!a){let o=t.now(),s=0;for(let c=1;c<r.length&&r[c]<=o;c+=2)s=c;s&&r.splice(0,s+1)}}};var lh=1;var C3;var S3={};function J6(e){return e in S3?(delete S3[e],!0):!1}var{setImmediate:fh,clearImmediate:uh}={setImmediate(e){let n=lh++;return S3[n]=!0,C3||(C3=Promise.resolve()),C3.then(()=>J6(n)&&e()),n},clearImmediate(e){J6(e)}},mr={setImmediate(...e){let{delegate:n}=mr;return(n?.setImmediate||fh)(...e)},clearImmediate(e){let{delegate:n}=mr;return(n?.clearImmediate||uh)(e)},delegate:void 0};var hi$1=class extends En$2{constructor(n,t){super(n,t),this.scheduler=n,this.work=t}requestAsyncId(n,t,r=0){return r!==null&&r>0?super.requestAsyncId(n,t,r):(n.actions.push(this),n._scheduled||(n._scheduled=mr.setImmediate(n.flush.bind(n,void 0))))}recycleAsyncId(n,t,r=0){var a;if(r!=null?r>0:this.delay>0)return super.recycleAsyncId(n,t,r);let{actions:i}=n;t!=null&&((a=i[i.length-1])===null||a===void 0?void 0:a.id)!==t&&(mr.clearImmediate(t),n._scheduled===t&&(n._scheduled=void 0))}};var gi$2=class extends Nn$2{flush(n){this._active=!0;let t=this._scheduled;this._scheduled=void 0;let{actions:r}=this,a;n=n||r.shift();do if(a=n.execute(n.state,n.delay))break;while((n=r[0])&&n.id===t&&r.shift());if(this._active=!1,a){for(;(n=r[0])&&n.id===t&&r.shift();)n.unsubscribe();throw a}}};var t8=new gi$2(hi$1);var vi$2=class extends En$2{constructor(n,t){super(n,t),this.scheduler=n,this.work=t}requestAsyncId(n,t,r=0){return r!==null&&r>0?super.requestAsyncId(n,t,r):(n.actions.push(this),n._scheduled||(n._scheduled=c1.requestAnimationFrame(()=>n.flush(void 0))))}recycleAsyncId(n,t,r=0){var a;if(r!=null?r>0:this.delay>0)return super.recycleAsyncId(n,t,r);let{actions:i}=n;t!=null&&t===n._scheduled&&((a=i[i.length-1])===null||a===void 0?void 0:a.id)!==t&&(c1.cancelAnimationFrame(t),n._scheduled=void 0)}};var bi$1=class extends Nn$2{flush(n){this._active=!0;let t;n?t=n.id:(t=this._scheduled,this._scheduled=void 0);let{actions:r}=this,a;n=n||r.shift();do if(a=n.execute(n.state,n.delay))break;while((n=r[0])&&n.id===t&&r.shift());if(this._active=!1,a){for(;(n=r[0])&&n.id===t&&r.shift();)n.unsubscribe();throw a}}};var n8=new bi$1(vi$2);function yi$2(e,n){let t=F(e)?e:()=>e,r=a=>a.error(t());return new I(n?a=>n.schedule(r,0,a):r)}function f2(e){return!!e&&(e instanceof I||F(e.lift)&&F(e.subscribe))}var r8=r1(e=>function(){e(this),this.name=`EmptyError`,this.message=`no elements in sequence`});function _3(e,n){let t=typeof n==`object`;return new Promise((r,a)=>{let i=new vt$2({next:o=>{r(o),i.unsubscribe()},error:a,complete:()=>{t?r(n.defaultValue):a(new r8)}});e.subscribe(i)})}var{isArray:dh}=Array;function mh(e,n){return dh(n)?e(...n):e(n)}function Mi$1(e){return ue$3(n=>mh(e,n))}var{isArray:ph}=Array,{getPrototypeOf:hh,prototype:gh,keys:vh}=Object;function Ci$1(e){if(e.length===1){let n=e[0];if(ph(n))return{args:n,keys:null};if(bh(n)){let t=vh(n);return{args:t.map(r=>n[r]),keys:t}}}return{args:e,keys:null}}function bh(e){return e&&typeof e==`object`&&hh(e)===gh}function Si$1(e,n){return e.reduce((t,r,a)=>(t[r]=n[a],t),{})}function w3(...e){let n=Pt(e),t=Za(e),{args:r,keys:a}=Ci$1(e);if(r.length===0)return Ft([],n);let i=new I(yh(r,n,a?o=>Si$1(a,o):Ze));return t?i.pipe(Mi$1(t)):i}function yh(e,n,t=Ze){return r=>{a8(n,()=>{let{length:a}=e,i=new Array(a),o=a,s=a;for(let c=0;c<a;c++)a8(n,()=>{let l=Ft(e[c],n),f=!1;l.subscribe(T(r,u=>{i[c]=u,f||(f=!0,s--),s||r.next(t(i.slice()))},()=>{--o||r.complete()}))},r)},r)}}function a8(e,n,t){e?$e$1(t,e,n):n()}function l1(e){return new I(n=>{G(e()).subscribe(n)})}function pr(...e){let n=Za(e),{args:t,keys:r}=Ci$1(e),a=new I(i=>{let{length:o}=t;if(!o){i.complete();return}let s=new Array(o),c=o,l=o;for(let f=0;f<o;f++){let u=!1;G(t[f]).subscribe(T(i,m=>{u||(u=!0,l--),s[f]=m},()=>c--,void 0,()=>{(!c||!u)&&(l||i.next(r?Si$1(r,s):s),i.complete())}))}});return n?a.pipe(Mi$1(n)):a}function f1(...e){let n=Pt(e),t=L6(e,1/0),r=e;return r.length?r.length===1?G(r[0]):mi$1(t)(Ft(r,n)):Bt$1}function Pe(e,n){return O((t,r)=>{let a=0;t.subscribe(T(r,i=>e.call(n,i,a++)&&r.next(i)))})}function i8(e){return O((n,t)=>{let r=!1,a=null,i=null,o=!1,s=()=>{if(i?.unsubscribe(),i=null,r){r=!1;let l=a;a=null,t.next(l)}o&&t.complete()},c=()=>{i=null,o&&t.complete()};n.subscribe(T(t,l=>{r=!0,a=l,i||G(e(l)).subscribe(i=T(t,s,c))},()=>{o=!0,(!r||!i||i.closed)&&t.complete()}))})}function _i$2(e,n=tn$1){return i8(()=>bt$2(e,n))}function wi$1(e){return O((n,t)=>{let r=null,a=!1,i;r=n.subscribe(T(t,void 0,void 0,o=>{i=G(e(o,wi$1(e)(n))),r?(r.unsubscribe(),r=null,i.subscribe(t)):a=!0})),a&&(r.unsubscribe(),r=null,i.subscribe(t))})}function x3(e,n){return F(n)?en$1(e,n,1):en$1(e,1)}function u2(e,n=tn$1){return O((t,r)=>{let a=null,i=null,o=null,s=()=>{if(a){a.unsubscribe(),a=null;let l=i;i=null,r.next(l)}};function c(){let l=o+e,f=n.now();if(f<l){a=this.schedule(void 0,l-f),r.add(a);return}s()}t.subscribe(T(r,l=>{i=l,o=n.now(),a||(a=n.schedule(c,e),r.add(a))},()=>{s(),r.complete()},void 0,()=>{i=a=null}))})}function L3(e){return O((n,t)=>{let r=!1;n.subscribe(T(t,a=>{r=!0,t.next(a)},()=>{r||t.next(e),t.complete()}))})}function xi$1(e,n=Ze){return e=e??Mh,O((t,r)=>{let a,i=!0;t.subscribe(T(r,o=>{let s=n(o);(i||!e(a,s))&&(i=!1,a=s,r.next(o))}))})}function Mh(e,n){return e===n}function D3(e){return O((n,t)=>{try{n.subscribe(t)}finally{t.add(e)}})}function o8(){return O((e,n)=>{let t,r=!1;e.subscribe(T(n,a=>{let i=t;t=a,r&&n.next([i,a]),r=!0}))})}function z3(e=1/0){let n;e&&typeof e==`object`?n=e:n={count:e};let{count:t=1/0,delay:r,resetOnSuccess:a=!1}=n;return t<=0?Ze:O((i,o)=>{let s=0,c,l=()=>{let f=!1;c=i.subscribe(T(o,u=>{a&&(s=0),o.next(u)},void 0,u=>{if(s++<t){let m=()=>{c?(c.unsubscribe(),c=null,l()):f=!0};if(r!=null){let d=typeof r==`number`?bt$2(r):G(r(u,s)),h=T(o,()=>{h.unsubscribe(),m()},()=>{o.complete()});d.subscribe(h)}else m()}else o.error(u)})),f&&(c.unsubscribe(),c=null,l())};l()})}function hr(e={}){let{connector:n=()=>new E,resetOnError:t=!0,resetOnComplete:r=!0,resetOnRefCountZero:a=!0}=e;return i=>{let o,s,c,l=0,f=!1,u=!1,m=()=>{s?.unsubscribe(),s=void 0},d=()=>{m(),o=c=void 0,f=u=!1},h=()=>{let g=o;d(),g?.unsubscribe()};return O((g,b)=>{l++,!u&&!f&&m();let M=c=c??n();b.add(()=>{l--,l===0&&!u&&!f&&(s=E3(h,a))}),M.subscribe(b),!o&&l>0&&(o=new vt$2({next:x=>M.next(x),error:x=>{u=!0,m(),s=E3(d,t,x),M.error(x)},complete:()=>{f=!0,m(),s=E3(d,r),M.complete()}}),G(g).subscribe(o))})(i)}}function E3(e,n,...t){if(n===!0){e();return}if(n===!1)return;let r=new vt$2({next:()=>{r.unsubscribe(),e()}});return G(n(...t)).subscribe(r)}function s8(e,n,t){let r,a=!1;return e&&typeof e==`object`?{bufferSize:r=1/0,windowTime:n=1/0,refCount:a=!1,scheduler:t}=e:r=e??1/0,hr({connector:()=>new nn$1(r,n,t),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:a})}function gr(e){return Pe((n,t)=>e<=t)}function u1(e,n){return O((t,r)=>{let a=null,i=0,o=!1,s=()=>o&&!a&&r.complete();t.subscribe(T(r,c=>{a?.unsubscribe();let l=0,f=i++;G(e(c,f)).subscribe(a=T(r,u=>r.next(n?n(c,u,f,l++):u),()=>{a=null,s()}))},()=>{o=!0,s()}))})}function Le(e){return O((n,t)=>{G(e).subscribe(T(t,()=>t.complete(),o2)),!t.closed&&n.subscribe(t)})}function N3(e,n=!1){return O((t,r)=>{let a=0;t.subscribe(T(r,i=>{let o=e(i,a++);(o||n)&&r.next(i),!o&&r.complete()}))})}function d2(e,n,t){let r=F(e)||n||t?{next:e,error:n,complete:t}:e;return r?O((a,i)=>{var o;(o=r.subscribe)===null||o===void 0||o.call(r);let s=!0;a.subscribe(T(i,c=>{var l;(l=r.next)===null||l===void 0||l.call(r,c),i.next(c)},()=>{var c;s=!1,(c=r.complete)===null||c===void 0||c.call(r),i.complete()},c=>{var l;s=!1,(l=r.error)===null||l===void 0||l.call(r,c),i.error(c)},()=>{var c,l;s&&((c=r.unsubscribe)===null||c===void 0||c.call(r)),(l=r.finalize)===null||l===void 0||l.call(r)}))}):Ze}var vr=[null];var Li$1=[!1];var m2=1;var Ch=null;var ye=Symbol(`SIGNAL`);function _(e){let n=vr[0];return vr[0]=e,n}function Ni$1(){return vr[0]}var h2={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:`unknown`,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function rn$1(e){if(Li$1[0])throw new Error(``);let n=vr[0];if(n===null)return;n.consumerOnSignalRead(e);let t=n.producersTail;if(t!==void 0&&t.producer===e)return;let r,a=n.recomputing;if(a&&(r=t!==void 0?t.nextProducer:n.producers,r!==void 0&&r.producer===e)){n.producersTail=r,r.lastReadVersion=e.version,r.knownValidAtEpoch=m2;return}let i=e.consumersTail;if(i!==void 0&&i.consumer===n&&(!a||i.knownValidAtEpoch===m2))return;let o=m1(n),s={producer:e,consumer:n,nextProducer:r,prevConsumer:void 0,knownValidAtEpoch:m2,lastReadVersion:e.version,nextConsumer:void 0};n.producersTail=s,t!==void 0?t.nextProducer=s:n.producers=s,o&&u8(e,s)}function c8(){m2++}function br(e){if(!(m1(e)&&!e.dirty)&&!(!e.dirty&&e.lastCleanEpoch===m2)){if(!e.producerMustRecompute(e)&&!d1(e)){Ei$1(e);return}e.producerRecomputeValue(e),Ei$1(e)}}function I3(e){if(e.consumers===void 0)return;let n=Li$1[0];Li$1[0]=!0;try{for(let t=e.consumers;t!==void 0;t=t.nextConsumer){let r=t.consumer;r.dirty||Sh(r)}}finally{Li$1[0]=n}}function T3(){return vr[0]?.consumerAllowSignalWrites!==!1}function Sh(e){e.dirty=!0,I3(e),e.consumerMarkedDirty?.(e)}function Ei$1(e){e.dirty=!1,e.lastCleanEpoch=m2}function In$1(e){return e&&l8(e),_(e)}function l8(e){if(e.producersTail?.knownValidAtEpoch===m2){let n=e.producers;for(;n!==void 0;)n.knownValidAtEpoch=null,n=n.nextProducer}e.producersTail=void 0,e.recomputing=!0}function g2(e,n){_(n),e&&f8(e)}function f8(e){e.recomputing=!1;let n=e.producersTail,t=n!==void 0?n.nextProducer:e.producers;if(t!==void 0){if(m1(e))do t=k3(t);while(t!==void 0);n!==void 0?n.nextProducer=void 0:e.producers=void 0}}function d1(e){for(let n=e.producers;n!==void 0;n=n.nextProducer){let t=n.producer,r=n.lastReadVersion;if(r!==t.version||(br(t),r!==t.version))return!0}return!1}function Tn$1(e){if(m1(e)){let n=e.producers;for(;n!==void 0;)n=k3(n)}e.producers=void 0,e.producersTail=void 0,e.consumers=void 0,e.consumersTail=void 0}function u8(e,n){let t=e.consumersTail,r=m1(e);if(t!==void 0?(n.nextConsumer=t.nextConsumer,t.nextConsumer=n):(n.nextConsumer=void 0,e.consumers=n),n.prevConsumer=t,e.consumersTail=n,!r)for(let a=e.producers;a!==void 0;a=a.nextProducer)u8(a.producer,a)}function k3(e){let n=e.producer,t=e.nextProducer,r=e.nextConsumer,a=e.prevConsumer;if(e.nextConsumer=void 0,e.prevConsumer=void 0,r!==void 0?r.prevConsumer=a:n.consumersTail=a,a!==void 0)a.nextConsumer=r;else if(n.consumers=r,!m1(n)){let i=n.producers;for(;i!==void 0;)i=k3(i)}return t}function m1(e){return e.consumerIsAlwaysLive||e.consumers!==void 0}function Ii$1(e){Ch?.(e)}function Ti$1(e,n){return Object.is(e,n)}function yr(e,n){let t=Object.create(_h);t.computation=e,n!==void 0&&(t.equal=n);let r=()=>{if(br(t),rn$1(t),t.value===p2)throw t.error;return t.value};return r[ye]=t,Ii$1(t),r}var Di$1=Symbol(`UNSET`);var zi$1=Symbol(`COMPUTING`);var p2=Symbol(`ERRORED`);var _h=Z$1(L({},h2),{value:Di$1,dirty:!0,error:null,equal:Ti$1,kind:`computed`,producerMustRecompute(e){return e.value===Di$1||e.value===zi$1},producerRecomputeValue(e){if(e.value===zi$1)throw new Error(``);let n=e.value;e.value=zi$1;let t=In$1(e),r,a=!1;try{r=e.computation(),_(null),a=n!==Di$1&&n!==p2&&r!==p2&&e.equal(n,r),e.error=null}catch(i){r=p2,e.error=i}finally{g2(e,t)}if(a){e.value=n;return}e.value=r,e.version++}});function wh(){throw new Error}var d8=wh;function m8(e){d8(e)}function A3(e){d8=e}var xh=null;function R3(e,n){let t=Object.create(p1);t.value=e,n!==void 0&&(t.equal=n);let r=()=>p8(t);return r[ye]=t,Ii$1(t),[r,o=>kn$1(t,o),o=>O3(t,o)]}function p8(e){return rn$1(e),e.value}function kn$1(e,n){T3()||m8(e),e.equal(e.value,n)||(e.value=n,Lh(e))}function O3(e,n){T3()||m8(e),kn$1(e,n(e.value))}var p1=Z$1(L({},h2),{equal:Ti$1,value:void 0,kind:`signal`});function Lh(e){e.version++,c8(),I3(e),xh?.(e)}var P3=Z$1(L({},h2),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:`effect`});function F3(e){if(e.dirty=!1,e.version>0&&!d1(e))return;e.version++;let n=In$1(e);try{e.cleanup(),e.fn()}finally{g2(e,n)}}var B3=[void 0];function ki$1(){return B3[0]}function Ht$1(e){let n=B3[0];return B3[0]=e,n}var h8=Symbol(`NotFound`);function h1(e){return e===h8||e?.name===`ɵNotFound`}function g8(e){let n=_(null);try{return e()}finally{_(n)}}var ts=`https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss`;var S=class extends Error{code;constructor(n,t){super(On(n,t)),this.code=n}};function Dh(e){return`NG0${Math.abs(e)}`}function On(e,n){return`${Dh(e)}${n?`: `+n:``}`}function K$1(e){for(let n in e)if(e[n]===K$1)return n;throw Error(``)}function S8(e,n){for(let t in n)Object.hasOwn(n,t)&&!Object.hasOwn(e,t)&&(e[t]=n[t])}function ji$1(e){if(typeof e==`string`)return e;if(Array.isArray(e))return`[${e.map(ji$1).join(`, `)}]`;if(e==null)return``+e;let n=e.overriddenName||e.name;if(n)return`${n}`;let t=e.toString();if(t==null)return``+t;let r=t.indexOf(`
`);return r>=0?t.slice(0,r):t}function Hi(e,n){return e?n?`${e} ${n}`:e:n||``}var zh=K$1({__forward_ref__:K$1});function b1(e){return e.__forward_ref__=b1,e}function we$1(e){return ns(e)?e():e}function ns(e){return typeof e==`function`&&Object.hasOwn(e,zh)&&e.__forward_ref__===b1}function P$1(e){return{token:e.token,providedIn:e.providedIn||null,factory:e.factory,value:void 0}}function ae(e){return{providers:e.providers||[],imports:e.imports||[]}}function Vi(e){return Eh(e,Ui)}function Eh(e,n){return Object.hasOwn(e,n)&&e[n]||null}function Nh(e){return(e?.[Ui]??null)||null}function H3(e){return e&&Object.hasOwn(e,Ri$1)?e[Ri$1]:null}var Ui=K$1({ɵprov:K$1});var Ri$1=K$1({ɵinj:K$1});var y$1=class{_desc;ngMetadataName=`InjectionToken`;ɵprov;constructor(n,t){this._desc=n,this.ɵprov=void 0,typeof t==`number`?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.ɵprov=P$1({token:this,providedIn:t.providedIn||`root`,factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function rs(e){return e&&!!e.ɵproviders}var xr=K$1({ɵcmp:K$1});var Lr=K$1({ɵdir:K$1});var as=K$1({ɵpipe:K$1});var Sr=K$1({ɵfac:K$1});var S2=K$1({__NG_ELEMENT_ID__:K$1});var v8=K$1({__NG_ENV_ID__:K$1});function cn$1(e){return os(e,`@Component`),e[xr]||null}function y1(e){return os(e,`@Directive`),e[Lr]||null}function is(e){return os(e,`@Pipe`),e[as]||null}function os(e,n){if(e==null)throw new S(-919,!1)}function _2(e){return typeof e==`string`?e:e==null?``:String(e)}var _8=K$1({ngErrorCode:K$1});var Ih=K$1({ngErrorMessage:K$1});var Th=K$1({ngTokenPath:K$1});function ss(e,n){return w8(``,-200,n)}function $i(e,n){throw new S(-201,!1)}function w8(e,n,t){let r=new S(n,e);return r[_8]=n,r[Ih]=e,t&&(r[Th]=t),r}function kh(e){return e[_8]}var V3;function x8(){return V3}function Fe$2(e){let n=V3;return V3=e,n}function cs(e,n,t){let r=Vi(e);if(r&&r.providedIn==`root`)return r.value===void 0?r.value=r.factory():r.value;if(t&8)return null;if(n!==void 0)return n;$i(e,``)}var rt$2=globalThis;var v2={};var Rh=`__NG_DI_FLAG__`;var U3=class{injector;constructor(n){this.injector=n}retrieve(n,t){let r=b2(t)||0;try{return this.injector.get(n,r&8?null:v2,r)}catch(a){if(h1(a))return a;throw a}}};function Oh(e,n=0){let t=ki$1();if(t===void 0)throw new S(-203,!1);if(t===null)return cs(e,void 0,n);{let r=Ph(n),a=t.retrieve(e,r);if(h1(a)){if(r.optional)return null;throw a}return a}}function H$1(e,n=0){return(x8()||Oh)(we$1(e),n)}function p(e,n){return H$1(e,b2(n))}function b2(e){return typeof e>`u`||typeof e==`number`?e:0|(e.optional&&8)|(e.host&&1)|(e.self&&2)|(e.skipSelf&&4)}function Ph(e){return{optional:!!(e&8),host:!!(e&1),self:!!(e&2),skipSelf:!!(e&4)}}function $3(e){let n=[];for(let t=0;t<e.length;t++){let r=we$1(e[t]);if(Array.isArray(r)){if(r.length===0)throw new S(900,!1);let a,i=0;for(let o=0;o<r.length;o++){let s=r[o],c=Fh(s);typeof c==`number`?c===-1?a=s.token:i|=c:a=s}n.push(H$1(a,i))}else n.push(H$1(r))}return n}function Fh(e){return e[Rh]}function Rn$1(e,n){return Object.hasOwn(e,Sr)?e[Sr]:null}function L8(e,n,t){if(e.length!==n.length)return!1;for(let r=0;r<e.length;r++){let a=e[r],i=n[r];if(t&&(a=t(a),i=t(i)),i!==a)return!1}return!0}function D8(e){return e.flat(Number.POSITIVE_INFINITY)}function Wi(e,n){e.forEach(t=>Array.isArray(t)?Wi(t,n):n(t))}function ls(e,n,t){n>=e.length?e.push(t):e.splice(n,0,t)}function Dr(e,n){return n>=e.length-1?e.pop():e.splice(n,1)[0]}function z8(e,n){let t=[];for(let r=0;r<e;r++)t.push(n);return t}function E8(e,n,t,r){let a=e.length;if(a==n)e.push(t,r);else if(a===1)e.push(r,e[0]),e[0]=t;else{for(a--,e.push(e[a-1],e[a]);a>n;){let i=a-2;e[a]=e[i],a--}e[n]=t,e[n+1]=r}}function zr(e,n,t){let r=M1(e,n);return r>=0?e[r|1]=t:(r=~r,E8(e,r,n,t)),r}function Gi(e,n){let t=M1(e,n);if(t>=0)return e[t|1]}function M1(e,n){return Bh(e,n,1)}function Bh(e,n,t){let r=0,a=e.length>>t;for(;a!==r;){let i=r+(a-r>>1),o=e[i<<t];if(n===o)return i<<t;o>n?a=i:r=i+1}return~(a<<t)}var Pn={};var Ae$1=[];var C1=new y$1(``);var fs=new y$1(``,-1);var us=new y$1(``);var v1=class{get(n,t=v2){if(t===v2){let a=w8(``,-201);throw a.name=`ɵNotFound`,a}return t}};function qi(e){return{ɵproviders:e}}function N8(...e){return{ɵproviders:Yi(!0,e),ɵfromNgModule:!0}}function Yi(e,...n){let t=[],r=/* @__PURE__ */ new Set,a,i=o=>{t.push(o)};return Wi(n,o=>{let s=o;Oi$1(s,i,[],r)&&(a||=[],a.push(s))}),a!==void 0&&I8(a,i),t}function I8(e,n){for(let t=0;t<e.length;t++){let{ngModule:r,providers:a}=e[t];ds(a,i=>{n(i,r)})}}function Oi$1(e,n,t,r){if(e=we$1(e),!e)return!1;let a=null,i=H3(e),o=!i&&cn$1(e);if(!i&&!o){let c=e.ngModule;if(i=H3(c),i)a=c;else return!1}else{if(o&&!o.standalone)return!1;a=e}let s=r.has(a);if(o){if(s)return!1;if(r.add(a),o.dependencies){let c=typeof o.dependencies==`function`?o.dependencies():o.dependencies;for(let l of c)Oi$1(l,n,t,r)}}else if(i){if(i.imports!=null&&!s){r.add(a);let l;Wi(i.imports,f=>{Oi$1(f,n,t,r)&&(l||=[],l.push(f))}),l!==void 0&&I8(l,n)}if(!s){let l=Rn$1(a)||(()=>new a);n({provide:a,useFactory:l,deps:Ae$1},a),n({provide:us,useValue:a,multi:!0},a),n({provide:C1,useValue:()=>H$1(a),multi:!0},a)}let c=i.providers;if(c!=null&&!s){let l=e;ds(c,f=>{n(f,l)})}}else return!1;return a!==e&&e.providers!==void 0}function ds(e,n){for(let t of e)rs(t)&&(t=t.ɵproviders),Array.isArray(t)?ds(t,n):n(t)}var jh=K$1({provide:String,useValue:K$1});function T8(e){return e!==null&&typeof e==`object`&&jh in e}function Hh(e){return!!(e&&e.useExisting)}function Vh(e){return!!(e&&e.useFactory)}function y2(e){return typeof e==`function`}function k8(e){return!!e.useClass}var Er=new y$1(``);var Ai$1={};var b8={};var j3;function S1(){return j3===void 0&&(j3=new v1),j3}var De$1=class{};var M2=class extends De$1{parent;source;scopes;records=/* @__PURE__ */ new Map;_ngOnDestroyHooks=/* @__PURE__ */ new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(n,t,r,a){super(),this.parent=t,this.source=r,this.scopes=a,G3(n,o=>this.processProvider(o)),this.records.set(fs,g1(void 0,this)),a.has(`environment`)&&this.records.set(De$1,g1(void 0,this));let i=this.records.get(Er);i!=null&&typeof i.value==`string`&&this.scopes.add(i.value),this.injectorDefTypes=new Set(this.get(us,Ae$1,{self:!0}))}retrieve(n,t){let r=b2(t)||0;try{return this.get(n,v2,r)}catch(a){if(h1(a))return a;throw a}}destroy(){Mr(this),this._destroyed=!0;let n=_(null);try{for(let r of this._ngOnDestroyHooks)r.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let r of t)r()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),_(n)}}onDestroy(n){return Mr(this),this._onDestroyHooks.push(n),()=>this.removeOnDestroy(n)}runInContext(n){Mr(this);let t=Ht$1(this),r=Fe$2(void 0);try{return n()}finally{Ht$1(t),Fe$2(r)}}get(n,t=v2,r){if(Mr(this),Object.hasOwn(n,v8))return n[v8](this);let a=b2(r),o=Ht$1(this),s=Fe$2(void 0);try{if(!(a&4)){let l=this.records.get(n);if(l===void 0){let f=qh(n)&&Vi(n);f&&this.injectableDefInScope(f)?l=g1(W3(n),Ai$1):l=null,this.records.set(n,l)}if(l!=null)return this.hydrate(n,l,a)}let c=a&2?S1():this.parent;return t=a&8&&t===v2?null:t,c.get(n,t)}catch(c){let l=kh(c);throw l===-200||l===-201?new S(l,null):c}finally{Fe$2(s),Ht$1(o)}}resolveInjectorInitializers(){let n=_(null),t=Ht$1(this),r=Fe$2(void 0);try{let i=this.get(C1,Ae$1,{self:!0});for(let o of i)o()}finally{Ht$1(t),Fe$2(r),_(n)}}toString(){return`R3Injector[...]`}processProvider(n){n=we$1(n);let t=y2(n)?n:we$1(n&&n.provide),r=$h(n);if(!y2(n)&&n.multi===!0){let a=this.records.get(t);a||(a=g1(void 0,Ai$1,!0),a.factory=()=>$3(a.multi),this.records.set(t,a)),t=n,a.multi.push(n)}this.records.set(t,r)}hydrate(n,t,r){let a=_(null);try{if(t.value===b8)throw ss(``);return t.value===Ai$1&&(t.value=b8,t.value=t.factory(void 0,r)),typeof t.value==`object`&&t.value&&Gh(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{_(a)}}injectableDefInScope(n){if(!n.providedIn)return!1;let t=we$1(n.providedIn);return typeof t==`string`?t===`any`||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(n){let t=this._onDestroyHooks.indexOf(n);t!==-1&&this._onDestroyHooks.splice(t,1)}};function W3(e){let n=Vi(e),t=n!==null?n.factory:Rn$1(e);if(t!==null)return t;if(e instanceof y$1)throw new S(-204,!1);if(e instanceof Function)return Uh(e);throw new S(-204,!1)}function Uh(e){if(e.length>0)throw new S(-204,!1);let t=Nh(e);return t!==null?()=>t.factory(e):()=>new e}function $h(e){if(T8(e))return g1(void 0,e.useValue);return g1(ms(e),Ai$1)}function ms(e,n,t){let r;if(y2(e)){let a=we$1(e);return Rn$1(a)||W3(a)}else if(T8(e))r=()=>we$1(e.useValue);else if(Vh(e))r=()=>e.useFactory(...$3(e.deps||[]));else if(Hh(e))r=(a,i)=>H$1(we$1(e.useExisting),i!==void 0&&i&8?8:void 0);else{let a=we$1(e&&(e.useClass||e.provide));if(Wh(e))r=()=>new a(...$3(e.deps));else return Rn$1(a)||W3(a)}return r}function Mr(e){if(e.destroyed)throw new S(-205,!1)}function g1(e,n,t=!1){return{factory:e,value:n,multi:t?[]:void 0}}function Wh(e){return!!e.deps}function Gh(e){return e!==null&&typeof e==`object`&&typeof e.ngOnDestroy==`function`}function qh(e){return typeof e==`function`||typeof e==`object`&&e.ngMetadataName===`InjectionToken`}function G3(e,n){for(let t of e)Array.isArray(t)?G3(t,n):t&&rs(t)?G3(t.ɵproviders,n):n(t)}function Zi(e,n){let t;e instanceof M2?(Mr(e),t=e):t=new U3(e);let a=Ht$1(t),i=Fe$2(void 0);try{return n()}finally{Ht$1(a),Fe$2(i)}}function A8(){return x8()!==void 0||ki$1()!=null}var Mt=0;var C=1;var N=2;var de$1=3;var at$1=4;var ze=5;var w2=6;var _1=7;var me$1=8;var Be=9;var Ct=10;var te=11;var w1=12;var ps=13;var Fn$3=14;var Ie$2=15;var Bn$1=16;var x2=17;var Ut$2=18;var Nr=19;var hs=20;var an$1=21;var Ki=22;var on$1=23;var Xe$1=24;var L2=25;var R8=26;var x1=27;var X$1=28;var O8=1;var jn=6;var D2=7;var Ir=8;var z2=9;var pe$2=10;function ln$1(e){return Array.isArray(e)&&typeof e[O8]==`object`}function it$2(e){return Array.isArray(e)&&e[O8]===!0}function gs(e){return(e.flags&4)!==0}function $t$2(e){return e.componentOffset>-1}function L1(e){return(e.flags&1)===1}function Wt$3(e){return!!e.template}function D1(e){return(e[N]&512)!==0}function Hn$1(e){return(e[N]&256)===256}var re=(function(e){return e[e.NONE=0]=`NONE`,e[e.HTML=1]=`HTML`,e[e.STYLE=2]=`STYLE`,e[e.SCRIPT=3]=`SCRIPT`,e[e.URL=4]=`URL`,e[e.RESOURCE_URL=5]=`RESOURCE_URL`,e[e.ATTRIBUTE_NO_BINDING=6]=`ATTRIBUTE_NO_BINDING`,e})(re||{});var Cr;var C2=`svg`;var Xi=`math`;var q3=``;var y8=`*`;var Y3=()=>Object.create(null);function Yh(){return Cr||(Cr=Y3(),An$2(re.HTML,void 0,[[`iframe`,[`srcdoc`]],[`*`,[`innerHTML`,`outerHTML`]]]),An$2(re.STYLE,void 0,[[`*`,[`style`]]]),An$2(re.URL,void 0,[[`*`,[`formAction`]],[`area`,[`href`]],[`a`,[`href`,`xlink:href`]],[`form`,[`action`]]]),An$2(re.URL,Xi,[[`*`,[`href`,`xlink:href`]]]),An$2(re.RESOURCE_URL,void 0,[[`base`,[`href`]],[`embed`,[`src`]],[`frame`,[`src`]],[`iframe`,[`src`]],[`link`,[`href`]],[`object`,[`codebase`,`data`]]]),An$2(re.URL,C2,[[`a`,[`href`,`xlink:href`]]]),An$2(re.ATTRIBUTE_NO_BINDING,C2,[[`animate`,[`attributeName`,`values`,`to`,`from`]],[`set`,[`to`,`attributeName`]],[`animateMotion`,[`attributeName`]],[`animateTransform`,[`attributeName`]]]),An$2(re.ATTRIBUTE_NO_BINDING,void 0,[[`unknown`,[`attributeName`,`values`,`to`,`from`,`sandbox`,`allow`,`allowFullscreen`,`referrerPolicy`,`csp`,`fetchPriority`,`credentialless`]],[`iframe`,[`sandbox`,`allow`,`allowFullscreen`,`referrerPolicy`,`csp`,`fetchPriority`,`credentialless`]]]),Cr)}function An$2(e,n,t){let r=n??q3;for(let[a,i]of t){let o=a.toLowerCase();for(let s of i){let c=s.toLowerCase(),l=Cr[c]??=Y3(),f=l[r]??=Y3();f[o]=e}}}function P8(e,n,t){let i=Yh()[n.replace(/^:+/,``).toLowerCase()];if(!i)return re.NONE;let o=e.toLowerCase(),s;if(t){let c=i[t];c&&(s=c[o]??c[y8])}if(s===void 0){let c=i[q3];c&&(s=c[o]??c[y8])}if(s===void 0&&(!t||t===q3)){let c=i[C2];c&&(s=c[o])}return s??re.NONE}function Te$1(e){for(;Array.isArray(e);)e=e[Mt];return e}function vs(e,n){return Te$1(n[e])}function We$1(e,n){return Te$1(n[e.index])}function z1(e,n){return e.data[n]}function Qi(e,n){return e[n]}function bs(e,n,t,r){t>=e.data.length&&(e.data[t]=null,e.blueprint[t]=null),n[t]=r}function ot$2(e,n){let t=n[e];return ln$1(t)?t:t[Mt]}function F8(e){return(e[N]&4)===4}function Ji(e){return(e[N]&128)===128}function B8(e){return it$2(e[de$1])}function Qe(e,n){return n==null?null:e[n]}function ys(e){e[x2]=0}function eo(e){e[N]&1024||(e[N]|=1024,Ji(e)&&E2(e))}function j8(e,n){for(;e>0;)n=n[Fn$3],e--;return n}function Tr(e){return!!(e[N]&5120||e[Xe$1]?.dirty)}function to(e){e[Ct].changeDetectionScheduler?.notify(8),e[N]&64&&(e[N]|=1024),Tr(e)&&E2(e)}function E2(e){e[Ct].changeDetectionScheduler?.notify(0);let n=sn$1(e);for(;n!==null&&!(n[N]&4096||(n[N]|=4096,!Ji(n)));)n=sn$1(n)}function kr(e,n){if(Hn$1(e))throw new S(911,!1);e[an$1]===null&&(e[an$1]=[]),e[an$1].push(n)}function Ms(e,n){if(e[an$1]===null)return;let t=e[an$1].indexOf(n);t!==-1&&e[an$1].splice(t,1)}function sn$1(e){let n=e[de$1];return it$2(n)?n[de$1]:n}function Cs(e){return e[_1]??=[]}function Ss(e){return e.cleanup??=[]}function H8(e,n,t,r){let a=Cs(n);a.push(t),e.firstCreatePass&&Ss(e).push(r,a.length-1)}var B$1={lFrame:t5(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Z3=!1;function V8(){return B$1.lFrame.elementDepthCount}function U8(){B$1.lFrame.elementDepthCount++}function _s(){B$1.lFrame.elementDepthCount--}function no(){return B$1.bindingsEnabled}function ws(){return B$1.skipHydrationRootTNode!==null}function xs(e){return B$1.skipHydrationRootTNode===e}function Ls(){B$1.skipHydrationRootTNode=null}function w(){return B$1.lFrame.lView}function Q$1(){return B$1.lFrame.tView}function $8(e){return B$1.lFrame.contextLView=e,e[me$1]}function W8(e){return B$1.lFrame.contextLView=null,e}function ge$2(){let e=Ds();for(;e!==null&&e.type===64;)e=e.parent;return e}function Ds(){return B$1.lFrame.currentTNode}function G8(){let e=B$1.lFrame,n=e.currentTNode;return e.isParent?n:n.parent}function E1(e,n){let t=B$1.lFrame;t.currentTNode=e,t.isParent=n}function zs(){return B$1.lFrame.isParent}function Es(){B$1.lFrame.isParent=!1}function q8(){return B$1.lFrame.contextLView}function Ns(){return Z3}function _r(e){let n=Z3;return Z3=e,n}function Ar(){let e=B$1.lFrame,n=e.bindingRootIndex;return n===-1&&(n=e.bindingRootIndex=e.tView.bindingStartIndex),n}function Y8(){return B$1.lFrame.bindingIndex}function Z8(e){return B$1.lFrame.bindingIndex=e}function Vn$3(){return B$1.lFrame.bindingIndex++}function ro(e){let n=B$1.lFrame,t=n.bindingIndex;return n.bindingIndex=n.bindingIndex+e,t}function K8(){return B$1.lFrame.inI18n}function X8(e,n){let t=B$1.lFrame;t.bindingIndex=t.bindingRootIndex=e,ao(n)}function Q8(){return B$1.lFrame.currentDirectiveIndex}function ao(e){B$1.lFrame.currentDirectiveIndex=e}function J8(e){let n=B$1.lFrame.currentDirectiveIndex;return n===-1?null:e[n]}function io(){return B$1.lFrame.currentQueryIndex}function Rr(e){B$1.lFrame.currentQueryIndex=e}function Zh(e){let n=e[C];return n.type===2?n.declTNode:n.type===1?e[ze]:null}function Is(e,n,t){if(t&4){let a=n,i=e;for(;a=a.parent,a===null&&!(t&1);)if(a=Zh(i),a===null||(i=i[Fn$3],a.type&10))break;if(a===null)return!1;n=a,e=i}let r=B$1.lFrame=e5();return r.currentTNode=n,r.lView=e,!0}function oo(e){let n=e5(),t=e[C];B$1.lFrame=n,n.currentTNode=t.firstChild,n.lView=e,n.tView=t,n.contextLView=e,n.bindingIndex=t.bindingStartIndex,n.inI18n=!1}function e5(){let e=B$1.lFrame,n=e===null?null:e.child;return n===null?t5(e):n}function t5(e){let n={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:e,child:null,inI18n:!1};return e!==null&&(e.child=n),n}function n5(){let e=B$1.lFrame;return B$1.lFrame=e.parent,e.currentTNode=null,e.lView=null,e}var Ts=n5;function so(){let e=n5();e.isParent=!0,e.tView=null,e.selectedIndex=-1,e.contextLView=null,e.elementDepthCount=0,e.currentDirectiveIndex=-1,e.currentNamespace=null,e.bindingRootIndex=-1,e.bindingIndex=-1,e.currentQueryIndex=0}function r5(e){return(B$1.lFrame.contextLView=j8(e,B$1.lFrame.contextLView))[me$1]}function St(){return B$1.lFrame.selectedIndex}function Un$2(e){B$1.lFrame.selectedIndex=e}function N2(){let e=B$1.lFrame;return z1(e.tView,e.selectedIndex)}function a5(){B$1.lFrame.currentNamespace=C2}function i5(){Kh()}function Kh(){B$1.lFrame.currentNamespace=null}function ks(){return B$1.lFrame.currentNamespace}var o5=!0;function co(){return o5}function Or(e){o5=e}function K3(e,n=null,t=null,r){let a=s5(e,n,t,r);return a.resolveInjectorInitializers(),a}function s5(e,n=null,t=null,r,a=/* @__PURE__ */ new Set){return new M2([t||Ae$1,N8(e)],n||S1(),null,a)}var j=class e{static THROW_IF_NOT_FOUND=v2;static NULL=new v1;static create(n,t){if(Array.isArray(n))return K3({name:``},t,n,``);{let r=n.name??``;return K3({name:r},n.parent,n.providers,r)}}static ɵprov=P$1({token:e,providedIn:`any`,factory:()=>H$1(fs)});static __NG_ELEMENT_ID__=-1};var k$1=new y$1(``);var Me$3=class{static __NG_ELEMENT_ID__=Xh;static __NG_ENV_ID__=n=>n};var Pi$1=class extends Me$3{_lView;constructor(n){super(),this._lView=n}get destroyed(){return Hn$1(this._lView)}onDestroy(n){let t=this._lView;return kr(t,n),()=>Ms(t,n)}};function Xh(){return new Pi$1(w())}var c5=!1;var l5=new y$1(``);var I2=(()=>{class e{taskId=0;pendingTasks=/* @__PURE__ */ new Set;destroyed=!1;pendingTask=new l2(!1);debugTaskTracker=p(l5,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new I(t=>{t.next(!1),t.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),this.debugTaskTracker?.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.debugTaskTracker?.remove(t),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static ɵprov=P$1({token:e,providedIn:`root`,factory:()=>new e})}return e})();var X3=class extends E{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(n=!1){super(),this.__isAsync=n,A8()&&(this.destroyRef=p(Me$3,{optional:!0})??void 0,this.pendingTasks=p(I2,{optional:!0})??void 0)}emit(n){let t=_(null);try{super.next(n)}finally{_(t)}}subscribe(n,t,r){let a=n,i=t||(()=>null),o=r;if(n&&typeof n==`object`){let c=n;a=c.next?.bind(c),i=c.error?.bind(c),o=c.complete?.bind(c)}this.__isAsync&&(i=this.wrapInTimeout(i),a&&(a=this.wrapInTimeout(a)),o&&(o=this.wrapInTimeout(o)));let s=super.subscribe({next:a,error:i,complete:o});return n instanceof W&&n.add(s),s}wrapInTimeout(n){return t=>{let r=this.pendingTasks?.add();setTimeout(()=>{try{n(t)}finally{r!==void 0&&this.pendingTasks?.remove(r)}})}}};var oe$1=X3;function Fi$1(...e){}function As(e){let n,t;function r(){e=Fi$1;try{t!==void 0&&typeof cancelAnimationFrame==`function`&&cancelAnimationFrame(t),n!==void 0&&clearTimeout(n)}catch(a){}}return n=setTimeout(()=>{e(),r()}),typeof requestAnimationFrame==`function`&&(t=requestAnimationFrame(()=>{e(),r()})),()=>r()}function f5(e){return queueMicrotask(()=>e()),()=>{e=Fi$1}}var u5=`isAngularZone`;var A=class e{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new oe$1(!1);onMicrotaskEmpty=new oe$1(!1);onStable=new oe$1(!1);onError=new oe$1(!1);constructor(n){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:r=!1,shouldCoalesceRunChangeDetection:a=!1,scheduleInRootZone:i=c5}=n;if(typeof Zone>`u`)throw new S(908,!1);Zone.assertZonePatched();let o=this;o._nesting=0,o._outer=o._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(o._inner=o._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(o._inner=o._inner.fork(Zone.longStackTraceZoneSpec)),o.shouldCoalesceEventChangeDetection=!a&&r,o.shouldCoalesceRunChangeDetection=a,o.callbackScheduled=!1,o.scheduleInRootZone=i,eg(o)}static isInAngularZone(){return typeof Zone<`u`&&Zone.current.get(u5)===!0}static assertInAngularZone(){if(!e.isInAngularZone())throw new S(909,!1)}static assertNotInAngularZone(){if(e.isInAngularZone())throw new S(909,!1)}run(n,t,r){return this._inner.run(n,t,r)}runTask(n,t,r,a){let i=this._inner,o=i.scheduleEventTask(`NgZoneEvent: `+a,n,Qh,Fi$1,Fi$1);try{return i.runTask(o,t,r)}finally{i.cancelTask(o)}}runGuarded(n,t,r){return this._inner.runGuarded(n,t,r)}runOutsideAngular(n){return this._outer.run(n)}};var Qh={};function Rs(e){if(e._nesting==0&&!e.hasPendingMicrotasks&&!e.isStable)try{e._nesting++,e.onMicrotaskEmpty.emit(null)}finally{if(e._nesting--,!e.hasPendingMicrotasks)try{e.runOutsideAngular(()=>e.onStable.emit(null))}finally{e.isStable=!0}}}function Jh(e){if(e.isCheckStableRunning||e.callbackScheduled)return;e.callbackScheduled=!0;function n(){As(()=>{e.callbackScheduled=!1,Q3(e),e.isCheckStableRunning=!0,Rs(e),e.isCheckStableRunning=!1})}e.scheduleInRootZone?Zone.root.run(()=>{n()}):e._outer.run(()=>{n()}),Q3(e)}function eg(e){let n=()=>{Jh(e)};e._inner=e._inner.fork({name:`angular`,properties:{[u5]:!0},onInvokeTask:(t,r,a,i,o,s)=>{if(tg(s))return t.invokeTask(a,i,o,s);try{return M8(e),t.invokeTask(a,i,o,s)}finally{(e.shouldCoalesceEventChangeDetection&&i.type===`eventTask`||e.shouldCoalesceRunChangeDetection)&&n(),C8(e)}},onInvoke:(t,r,a,i,o,s,c)=>{try{return M8(e),t.invoke(a,i,o,s,c)}finally{e.shouldCoalesceRunChangeDetection&&!e.callbackScheduled&&!ng(s)&&n(),C8(e)}},onHasTask:(t,r,a,i)=>{t.hasTask(a,i),r===a&&(i.change==`microTask`?(e._hasPendingMicrotasks=i.microTask,Q3(e),Rs(e)):i.change==`macroTask`&&(e.hasPendingMacrotasks=i.macroTask))},onHandleError:(t,r,a,i)=>(t.handleError(a,i),e.runOutsideAngular(()=>e.onError.emit(i)),!1)})}function Q3(e){e._hasPendingMicrotasks||(e.shouldCoalesceEventChangeDetection||e.shouldCoalesceRunChangeDetection)&&e.callbackScheduled===!0?e.hasPendingMicrotasks=!0:e.hasPendingMicrotasks=!1}function M8(e){e._nesting++,e.isStable&&(e.isStable=!1,e.onUnstable.emit(null))}function C8(e){e._nesting--,Rs(e)}var wr=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new oe$1;onMicrotaskEmpty=new oe$1;onStable=new oe$1;onError=new oe$1;run(n,t,r){return n.apply(t,r)}runGuarded(n,t,r){return n.apply(t,r)}runOutsideAngular(n){return n()}runTask(n,t,r,a){return n.apply(t,r)}};function tg(e){return d5(e,`__ignore_ng_zone__`)}function ng(e){return d5(e,`__scheduler_tick__`)}function d5(e,n){return!Array.isArray(e)||e.length!==1?!1:e[0]?.data?.[n]===!0}var nt$1=class{_console=console;handleError(n){this._console.error(`ERROR`,n)}};function m5(e){return p5(e)?e:new J3(e)}function p5(e){return e instanceof Error||typeof e==`object`&&e!==null&&typeof e.name==`string`&&typeof e.message==`string`}var J3=class extends Error{constructor(n){super(String(n),{cause:n}),this.name=`ErrorBoundaryWrappedError`}};var fn$1=new y$1(``,{factory:()=>{let e=p(A),n=p(De$1),t;return r=>{e.runOutsideAngular(()=>{n.destroyed&&!t?setTimeout(()=>{throw r}):(t??=n.get(nt$1),t.handleError(r))})}}});var h5={provide:C1,useValue:()=>{p(nt$1,{optional:!0})},multi:!0};function ve$2(e,n){let[t,r,a]=R3(e,n?.equal),i=t;i[ye];return i.set=r,i.update=a,i.asReadonly=lo.bind(i),i}function lo(){let e=this[ye];if(e.readonlyFn===void 0){let n=()=>this();n[ye]=e,e.readonlyFn=n}return e.readonlyFn}var un$1=new y$1(``,{factory:()=>rg});var rg=`ng`;var fo=new y$1(``);var T2=new y$1(``,{providedIn:`platform`,factory:()=>`unknown`});var Pr=new y$1(``);var $n$1=new y$1(``,{factory:()=>p(k$1).body?.querySelector(`[ngCspNonce]`)?.getAttribute(`ngCspNonce`)||null});var uo={breakpoints:[16,32,48,64,96,128,256,384,640,750,828,1080,1200,1920,2048,3840],placeholderResolution:30,disableImageSizeWarning:!1,disableImageLazyLoadWarning:!1};var mo=new y$1(``,{factory:()=>uo});var N1=(()=>{class e{view;node;constructor(t,r){this.view=t,this.node=r}static __NG_ELEMENT_ID__=ag}return e})();function ag(){return new N1(w(),ge$2())}var Vt$2=class{};var Fr=new y$1(``,{factory:()=>!0});var Os=new y$1(``);var po=(()=>{class e{static ɵprov=P$1({token:e,providedIn:`root`,factory:()=>new es})}return e})();var es=class{dirtyEffectCount=0;queues=/* @__PURE__ */ new Map;add(n){this.enqueue(n),this.schedule(n)}schedule(n){n.dirty&&this.dirtyEffectCount++}remove(n){let t=n.zone,r=this.queues.get(t);r.has(n)&&(r.delete(n),n.dirty&&this.dirtyEffectCount--)}enqueue(n){let t=n.zone;this.queues.has(t)||this.queues.set(t,/* @__PURE__ */ new Set);let r=this.queues.get(t);r.has(n)||r.add(n)}flush(){for(;this.dirtyEffectCount>0;){let n=!1;for(let[t,r]of this.queues)t===null?n||=this.flushQueue(r):n||=t.run(()=>this.flushQueue(r));n||(this.dirtyEffectCount=0)}}flushQueue(n){let t=!1;for(let r of n)r.dirty&&(this.dirtyEffectCount--,t=!0,r.run());return t}};var Bi=class{constructor(n){this[ye]=n}destroy(){this[ye].destroy()}};function dn$1(e,n){let t=n?.injector??p(j),r=n?.manualCleanup!==!0?t.get(Me$3):null,a,i=t.get(N1,null,{optional:!0}),o=t.get(Vt$2);return i!==null?(a=v5(i.view,o,e),r instanceof Pi$1&&r._lView===i.view&&(r=null)):a=sg(e,t.get(po),o),a.injector=t,r!==null&&(a.onDestroyFns=[r.onDestroy(()=>a.destroy())]),new Bi(a)}var g5=Z$1(L({},P3),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let e=_r(!1);try{F3(this)}finally{_r(e)}},cleanup(){if(!this.cleanupFns?.length)return;let e=_(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],_(e)}}});var ig=Z$1(L({},g5),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(Tn$1(this),this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();this.cleanup(),this.scheduler.remove(this)}});var og=Z$1(L({},g5),{consumerMarkedDirty(){this.view[N]|=4096,E2(this.view),this.notifier.notify(13)},destroy(){if(Tn$1(this),this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();this.cleanup(),this.view[on$1]?.delete(this)}});function v5(e,n,t){let r=Object.create(og);return r.view=e,r.zone=typeof Zone<`u`?Zone.current:null,r.notifier=n,r.userFn=t,r.fn=b5(r,t),e[on$1]??=/* @__PURE__ */ new Set,e[on$1].add(r),r.consumerMarkedDirty(r),r}function sg(e,n,t){let r=Object.create(ig);return r.userFn=e,r.fn=b5(r,e),r.scheduler=n,r.notifier=t,r.zone=typeof Zone<`u`?Zone.current:null,r.scheduler.add(r),r.notifier.notify(12),r}function b5(e,n){return()=>{n(t=>(e.cleanupFns??=[]).push(t))}}function k2(e){return typeof e==`function`&&e[ye]!==void 0}var Br=(()=>{class e{internalPendingTasks=p(I2);scheduler=p(Vt$2);errorHandler=p(fn$1);add(){let t=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(t)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(t))}}run(t){let r=this.add();try{t().catch(this.errorHandler).finally(r)}catch(a){this.errorHandler(a),r()}}static ɵprov=P$1({token:e,providedIn:`root`,factory:()=>new e})}return e})();var j1=Symbol(`InputSignalNode#UNSET`);var k0=Z$1(L({},p1),{transformFn:void 0,applyValueToInputSignal(e,n){kn$1(e,n)}});function Kr(e){return{toString:e}.toString()}var V=(function(e){return e[e.TemplateCreateStart=0]=`TemplateCreateStart`,e[e.TemplateCreateEnd=1]=`TemplateCreateEnd`,e[e.TemplateUpdateStart=2]=`TemplateUpdateStart`,e[e.TemplateUpdateEnd=3]=`TemplateUpdateEnd`,e[e.LifecycleHookStart=4]=`LifecycleHookStart`,e[e.LifecycleHookEnd=5]=`LifecycleHookEnd`,e[e.OutputStart=6]=`OutputStart`,e[e.OutputEnd=7]=`OutputEnd`,e[e.BootstrapApplicationStart=8]=`BootstrapApplicationStart`,e[e.BootstrapApplicationEnd=9]=`BootstrapApplicationEnd`,e[e.BootstrapComponentStart=10]=`BootstrapComponentStart`,e[e.BootstrapComponentEnd=11]=`BootstrapComponentEnd`,e[e.ChangeDetectionStart=12]=`ChangeDetectionStart`,e[e.ChangeDetectionEnd=13]=`ChangeDetectionEnd`,e[e.ChangeDetectionSyncStart=14]=`ChangeDetectionSyncStart`,e[e.ChangeDetectionSyncEnd=15]=`ChangeDetectionSyncEnd`,e[e.AfterRenderHooksStart=16]=`AfterRenderHooksStart`,e[e.AfterRenderHooksEnd=17]=`AfterRenderHooksEnd`,e[e.ComponentStart=18]=`ComponentStart`,e[e.ComponentEnd=19]=`ComponentEnd`,e[e.DeferBlockStateStart=20]=`DeferBlockStateStart`,e[e.DeferBlockStateEnd=21]=`DeferBlockStateEnd`,e[e.DynamicComponentStart=22]=`DynamicComponentStart`,e[e.DynamicComponentEnd=23]=`DynamicComponentEnd`,e[e.HostBindingsUpdateStart=24]=`HostBindingsUpdateStart`,e[e.HostBindingsUpdateEnd=25]=`HostBindingsUpdateEnd`,e})(V||{});var wo=class{previousValue;currentValue;firstChange;constructor(n,t,r){this.previousValue=n,this.currentValue=t,this.firstChange=r}isFirstChange(){return this.firstChange}};function vf(e,n,t,r){n!==null?n.applyValueToInputSignal(n,r):e[t]=r}var bf=null;var hn$1=(()=>{bf=y5;let e=()=>y5;return e.ngInherit=!0,e})();function yg(){return bf}function y5(e){return e.type.prototype.ngOnChanges&&(e.setInput=Cg),Mg}function Mg(){let e=yf(this),n=e?.current;if(n){let t=e.previous;if(t===Pn)e.previous=n;else for(let r in n)t[r]=n[r];e.current=null,this.ngOnChanges(n)}}function Cg(e,n,t,r,a){let i=this.declaredInputs[r],o=yf(e)||Sg(e,{previous:Pn,current:null}),s=o.current||(o.current={}),c=o.previous,l=c[i];s[i]=new wo(l&&l.currentValue,t,c===Pn),vf(e,n,a,t)}var Zs=`__ngSimpleChanges__`;function yf(e){return Object.hasOwn(e,Zs)&&e[Zs]||null}function Sg(e,n){return e[Zs]=n}var M5=[];var $=function(e,n=null,t){for(let r=0;r<M5.length;r++){let a=M5[r];a(e,n,t)}};function _g(e,n,t){let{ngOnChanges:r,ngOnInit:a,ngDoCheck:i}=n.type.prototype;if(r){let o=yg()(n);(t.preOrderHooks??=[]).push(e,o),(t.preOrderCheckHooks??=[]).push(e,o)}a&&(t.preOrderHooks??=[]).push(0-e,a),i&&((t.preOrderHooks??=[]).push(e,i),(t.preOrderCheckHooks??=[]).push(e,i))}function Mf(e,n){for(let t=n.directiveStart,r=n.directiveEnd;t<r;t++){let{ngAfterContentInit:o,ngAfterContentChecked:s,ngAfterViewInit:c,ngAfterViewChecked:l,ngOnDestroy:f}=e.data[t].type.prototype;o&&(e.contentHooks??=[]).push(-t,o),s&&((e.contentHooks??=[]).push(t,s),(e.contentCheckHooks??=[]).push(t,s)),c&&(e.viewHooks??=[]).push(-t,c),l&&((e.viewHooks??=[]).push(t,l),(e.viewCheckHooks??=[]).push(t,l)),f!=null&&(e.destroyHooks??=[]).push(t,f)}}function yo(e,n,t){Cf(e,n,3,t)}function Mo(e,n,t,r){(e[N]&3)===t&&Cf(e,n,t,r)}function Ps(e,n){let t=e[N];(t&3)===n&&(t&=8191,t+=1,e[N]=t)}function Cf(e,n,t,r){let a=r!==void 0?e[x2]&65535:0,i=r??-1,o=n.length-1,s=0;for(let c=a;c<o;c++)if(typeof n[c+1]==`number`){if(s=n[c],r!=null&&s>=r)break}else n[c]<0&&(e[x2]+=65536),(s<i||i==-1)&&(wg(e,t,n,c),e[x2]=(e[x2]&4294901760)+c+2),c++}function C5(e,n){$(V.LifecycleHookStart,e,n);let t=_(null);try{n.call(e)}finally{_(t),$(V.LifecycleHookEnd,e,n)}}function wg(e,n,t,r){let a=t[r]<0,i=t[r+1],s=e[a?-t[r]:t[r]];a?e[N]>>13<e[x2]>>16&&(e[N]&3)===n&&(e[N]+=8192,C5(s,i)):C5(s,i)}var k1=-1;var O2=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(n,t,r,a){this.factory=n,this.name=a,this.canSeeViewProviders=t,this.injectImpl=r}};function xg(e){return(e.flags&8)!==0}function Lg(e){return(e.flags&16)!==0}function Dg(e,n,t){let r=0;for(;r<t.length;){let a=t[r];if(typeof a==`number`){if(a!==0)break;r++;let i=t[r++],o=t[r++],s=t[r++];e.setAttribute(n,o,s,i)}else{let i=a,o=t[++r];zg(i)?e.setProperty(n,i,o):e.setAttribute(n,i,o),r++}}return r}function Sf(e){return e===3||e===4||e===6}function zg(e){return e.charCodeAt(0)===64}function R1(e,n){if(!(n===null||n.length===0))if(e===null||e.length===0)e=n.slice();else{let t=-1;for(let r=0;r<n.length;r++){let a=n[r];typeof a==`number`?t=a:t===0||(t===-1||t===2?S5(e,t,a,null,n[++r]):S5(e,t,a,null,null))}}return e}function S5(e,n,t,r,a){let i=0,o=e.length;if(n===-1)o=-1;else for(;i<e.length;){let s=e[i++];if(typeof s==`number`){if(s===n){o=-1;break}else if(s>n){o=i-1;break}}}for(;i<e.length;){let s=e[i];if(typeof s==`number`)break;if(s===t){a!==null&&(e[i+1]=a);return}i++,a!==null&&i++}o!==-1&&(e.splice(o,0,n),i=o+1),e.splice(i++,0,t),a!==null&&e.splice(i++,0,a)}function _f(e){return e!==k1}function xo(e){return e&32767}function Eg(e){return e>>16}function Lo(e,n){let t=Eg(e),r=n;for(;t>0;)r=r[Fn$3],t--;return r}var Ks=!0;function Do(e){let n=Ks;return Ks=e,n}var wf=255;var xf=5;var Ig=0;var Gt$1={};function Tg(e,n,t){let r;typeof t==`string`?r=t.charCodeAt(0)||0:Object.hasOwn(t,S2)&&(r=t[S2]),r??=t[S2]=Ig++;let a=r&wf,i=1<<a;n.data[e+(a>>xf)]|=i}function zo(e,n){let t=Lf(e,n);if(t!==-1)return t;let r=n[C];r.firstCreatePass&&(e.injectorIndex=n.length,Fs(r.data,e),Fs(n,null),Fs(r.blueprint,null));let a=A0(e,n),i=e.injectorIndex;if(_f(a)){let o=xo(a),s=Lo(a,n),c=s[C].data;for(let l=0;l<8;l++)n[i+l]=s[o+l]|c[o+l]}return n[i+8]=a,i}function Fs(e,n){e.push(0,0,0,0,0,0,0,0,n)}function Lf(e,n){return e.injectorIndex===-1||e.parent&&e.parent.injectorIndex===e.injectorIndex||n[e.injectorIndex+8]===null?-1:e.injectorIndex}function A0(e,n){if(e.parent&&e.parent.injectorIndex!==-1)return e.parent.injectorIndex;let t=0,r=null,a=n;for(;a!==null;){if(r=If(a),r===null)return k1;if(t++,a=a[Fn$3],r.injectorIndex!==-1)return r.injectorIndex|t<<16}return k1}function Xs(e,n,t){Tg(e,n,t)}function kg(e,n){if(n===`class`)return e.classes;if(n===`style`)return e.styles;let t=e.attrs;if(t){let r=t.length,a=0;for(;a<r;){let i=t[a];if(Sf(i))break;if(i===0)a=a+2;else if(typeof i==`number`)for(a++;a<r&&typeof t[a]==`string`;)a++;else{if(i===n)return t[a+1];a=a+2}}}return null}function Df(e,n,t){if(t&8||e!==void 0)return e;$i(n,`NodeInjector`)}function zf(e,n,t,r){if(t&8&&r===void 0&&(r=null),(t&3)===0){let a=e[Be],i=Fe$2(void 0);try{return a?a.get(n,r,t&8):cs(n,r,t&8)}finally{Fe$2(i)}}return Df(r,n,t)}function Ef(e,n,t,r=0,a){if(e!==null){if(n[N]&2048&&!(r&2)){let o=Pg(e,n,t,r,Gt$1);if(o!==Gt$1)return o}let i=Nf(e,n,t,r,Gt$1);if(i!==Gt$1)return i}return zf(n,t,r,a)}function Nf(e,n,t,r,a){let i=Rg(t);if(typeof i==`function`){if(!Is(n,e,r))return r&1?Df(a,t,r):zf(n,t,r,a);try{let o;if(o=i(r),o==null&&!(r&8))$i(t);else return o}finally{Ts()}}else if(typeof i==`number`){let o=null,s=Lf(e,n),c=k1,l=r&1?n[Ie$2][ze]:null;for((s===-1||r&4)&&(c=s===-1?A0(e,n):n[s+8],c===k1||!w5(r,!1)?s=-1:(o=n[C],s=xo(c),n=Lo(c,n)));s!==-1;){let f=n[C];if(_5(i,s,f.data)){let u=Ag(s,n,t,o,r,l);if(u!==Gt$1)return u}c=n[s+8],c!==k1&&w5(r,n[C].data[s+8]===l)&&_5(i,s,n)?(o=f,s=xo(c),n=Lo(c,n)):s=-1}}return a}function Ag(e,n,t,r,a,i){let o=n[C],s=o.data[e+8],f=Co(s,o,t,r==null?$t$2(s)&&Ks:r!=o&&(s.type&3)!==0,a&1&&i===s);return f!==null?$r(n,o,f,s,a):Gt$1}function Co(e,n,t,r,a){let i=e.providerIndexes,o=n.data,s=i&1048575,c=e.directiveStart,l=e.directiveEnd,f=i>>20,u=r?s:s+f,m=a?s+f:l;for(let d=u;d<m;d++){let h=o[d];if(d<c&&t===h||d>=c&&h.type===t)return d}if(a){let d=o[c];if(d&&Wt$3(d)&&d.type===t)return c}return null}function $r(e,n,t,r,a){let i=e[t],o=n.data;if(i instanceof O2){let s=i;if(s.resolving)throw ss(``);let c=Do(s.canSeeViewProviders);s.resolving=!0;o[t].type||o[t];let u=s.injectImpl?Fe$2(s.injectImpl):null;Is(e,r,0);try{i=e[t]=s.factory(void 0,a,o,e,r),n.firstCreatePass&&t>=r.directiveStart&&_g(t,o[t],n)}finally{u!==null&&Fe$2(u),Do(c),s.resolving=!1,Ts()}}return i}function Rg(e){if(typeof e==`string`)return e.charCodeAt(0)||0;let n=Object.hasOwn(e,S2)?e[S2]:void 0;return typeof n==`number`?n>=0?n&wf:Og:n}function _5(e,n,t){let r=1<<e;return!!(t[n+(e>>xf)]&r)}function w5(e,n){return!(e&2)&&!(e&1&&n)}var mn$1=class{_tNode;_lView;constructor(n,t){this._tNode=n,this._lView=t}get(n,t,r){return Ef(this._tNode,this._lView,n,b2(r),t)}};function Og(){return new mn$1(ge$2(),w())}function Yt$1(e){return Kr(()=>{let n=e.prototype.constructor,t=n[Sr]||Qs(n),r=Object.prototype,a=Object.getPrototypeOf(e.prototype).constructor;for(;a&&a!==r;){let i=a[Sr]||Qs(a);if(i&&i!==t)return i;a=Object.getPrototypeOf(a)}return i=>new i})}function Qs(e){return ns(e)?()=>{let n=Qs(we$1(e));return n&&n()}:Rn$1(e)}function Pg(e,n,t,r,a){let i=e,o=n,s=r&1?n[Ie$2][ze]:null;for(;i!==null&&o!==null&&o[N]&2048&&!D1(o);){let c=Nf(i,o,t,r|2,Gt$1);if(c!==Gt$1)return c;if(r&=-5,r&1&&i===s)return a;let l=i.parent;if(!l){let f=o[hs];if(f){let u=f.get(t,Gt$1,r);if(u!==Gt$1)return u}l=If(o),o=o[Fn$3]}i=l}return a}function If(e){let n=e[C],t=n.type;return t===2?n.declTNode:t===1?e[ze]:null}function R0(e){return kg(ge$2(),e)}var Fg=()=>(typeof requestIdleCallback<`u`?requestIdleCallback:e=>setTimeout(e)).bind(globalThis);var Bg=()=>(typeof requestIdleCallback<`u`?cancelIdleCallback:clearTimeout).bind(globalThis);var Tf=new y$1(``,{factory:()=>new Js});var Js=class{requestIdleCallback=Fg();cancelIdleCallback=Bg();requestOnIdle(n,t){return this.requestIdleCallback(n,t)}cancelOnIdle(n){return this.cancelIdleCallback(n)}};function R(e){return{token:e.token,providedIn:e.autoProvided===!1?null:`root`,factory:e.factory,value:void 0}}function jg(){return H1(ge$2(),w())}function H1(e,n){return new U(We$1(e,n))}var U=(()=>{class e{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=jg}return e})();function kf(e){return e instanceof U?e.nativeElement:e}function Hg(){return this._results[Symbol.iterator]()}var P2=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new E}constructor(n=!1){this._emitDistinctChangesOnly=n}get(n){return this._results[n]}map(n){return this._results.map(n)}filter(n){return this._results.filter(n)}find(n){return this._results.find(n)}reduce(n,t){return this._results.reduce(n,t)}forEach(n){this._results.forEach(n)}some(n){return this._results.some(n)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(n,t){this.dirty=!1;let r=D8(n);(this._changesDetected=!L8(this._results,r,t))&&(this._results=r,this.length=r.length,this.last=r[this.length-1],this.first=r[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(n){this._onDirty=n}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=Hg};var Vg=/(^-?|--!?)>|<(?=!--|!-$)/g;var Ug=/(<|>)/g;var $g=`​$1​`;function Wg(e){return e.replace(Vg,n=>n.replace(Ug,$g))}function Af(e){let n=e.nextSibling;if(n&&e!==n.previousSibling)throw Rf(n);return n}function Gg(e){let n=e.firstChild;if(n&&(n.parentNode!==e||n.previousSibling!==null))throw Rf(n);return n}function x5(e){let n=e.nodeName;return typeof n==`string`?n:`FORM`}function Rf(e){return/* @__PURE__ */ new Error(`Action failed because the element is clobbered: ${e.outerHTML}`)}function Of(e){return(e.flags&128)===128}var O0=(function(e){return e[e.OnPush=0]=`OnPush`,e[e.Eager=1]=`Eager`,e[e.Default=1]=`Default`,e})(O0||{});var Pf=/* @__PURE__ */ new Map;var qg=0;function Yg(){return qg++}function Zg(e){Pf.set(e[Nr],e)}function e0(e){Pf.delete(e[Nr])}var L5=`__ngContext__`;function O1(e,n){ln$1(n)?(e[L5]=n[Nr],Zg(n)):e[L5]=n}function Ff(e){return jf(e[w1])}function Bf(e){return jf(e[at$1])}function jf(e){for(;e!==null&&!it$2(e);)e=e[at$1];return e}var t0;function P0(e){t0=e}function F0(){if(t0!==void 0)return t0;if(typeof document<`u`)return document;throw new S(210,!1)}var Hf=`r`;var B0=`di`;var j0=`s`;var Vf=!1;var Uf=new y$1(``,{factory:()=>Vf});var $f=new y$1(``);var D5=/* @__PURE__ */ new WeakMap;function Kg(e,n){if(e==null||typeof e!=`object`)return;let t=D5.get(e);t||(t=/* @__PURE__ */ new WeakSet,D5.set(e,t)),t.add(n)}var Wf=new y$1(``);function Bo(e){return(e.flags&32)===32}var Jg=()=>null;function Gf(e,n,t=!1){return Jg(e,n,t)}function H0(e){return e.get($f,!1,{optional:!0})}function qf(e,n){let t=e.contentQueries;if(t!==null){let r=_(null);try{for(let a=0;a<t.length;a+=2){let i=t[a],o=t[a+1];if(o!==-1){let s=e.data[o];Rr(i),s.contentQueries(2,n[o],o)}}}finally{_(r)}}}function n0(e,n,t){Rr(0);let r=_(null);try{n(e,t)}finally{_(r)}}function V0(e,n,t){if(gs(n)){let r=_(null);try{let a=n.directiveStart,i=n.directiveEnd;for(let o=a;o<i;o++){let s=e.data[o];if(s.contentQueries){let c=t[o];s.contentQueries(1,c,o)}}}finally{_(r)}}}var wt$1=(function(e){return e[e.Emulated=0]=`Emulated`,e[e.None=2]=`None`,e[e.ShadowDom=3]=`ShadowDom`,e[e.ExperimentalIsolatedShadowDom=4]=`ExperimentalIsolatedShadowDom`,e})(wt$1||{});var pn$1=class{changingThisBreaksApplicationSecurity;constructor(n){this.changingThisBreaksApplicationSecurity=n}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}};var r0=class extends pn$1{getTypeName(){return`HTML`}};var a0=class extends pn$1{getTypeName(){return`Style`}};var i0=class extends pn$1{getTypeName(){return`Script`}};var o0=class extends pn$1{getTypeName(){return`URL`}};var s0=class extends pn$1{getTypeName(){return`ResourceURL`}};function Re$1(e){return e instanceof pn$1?e.changingThisBreaksApplicationSecurity:e}function gn$1(e,n){let t=Yf(e);if(t!=null&&t!==n){if(t===`ResourceURL`&&n===`URL`)return!0;throw new Error(`Required a safe ${n}, got a ${t} (see ${ts})`)}return t===n}function Yf(e){return e instanceof pn$1&&e.getTypeName()||null}function U0(e){return new r0(e)}function $0(e){return new a0(e)}function W0(e){return new i0(e)}function G0(e){return new o0(e)}function q0(e){return new s0(e)}var ev={"http://www.w3.org/2000/svg":C2,"http://www.w3.org/1998/Math/MathML":Xi};var ho;function tv(){if(ho===void 0&&(ho=null,rt$2.trustedTypes))try{ho=rt$2.trustedTypes.createPolicy(`angular`,{createHTML:e=>e,createScript:e=>e,createScriptURL:e=>e})}catch(e){}return ho}function jo(e){return tv()?.createHTML(e)||e}var go;function nv(){if(go===void 0&&(go=null,rt$2.trustedTypes))try{go=rt$2.trustedTypes.createPolicy(`angular#unsafe-bypass`,{createHTML:e=>e,createScript:e=>e,createScriptURL:e=>e})}catch(e){}return go}function z5(e){return nv()?.createHTML(e)||e}function rv(e){let n=new l0(e);return av()?new c0(n):n}var c0=class{inertDocumentHelper;constructor(n){this.inertDocumentHelper=n}getInertBodyElement(n){n=`<body><remove></remove>`+n;try{let t=new window.DOMParser().parseFromString(jo(n),`text/html`).body;return t===null?this.inertDocumentHelper.getInertBodyElement(n):(t.firstChild?.remove(),t)}catch(t){return null}}};var l0=class{inertDocument;constructor(n){this.inertDocument=n.implementation.createHTMLDocument(`sanitization-inert`)}getInertBodyElement(n){let t=this.inertDocument.createElement(`template`);return t.innerHTML=jo(n),t}};function av(){try{return!!new window.DOMParser().parseFromString(jo(``),`text/html`)}catch(e){return!1}}var iv=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function Xr(e){return e=String(e),e.match(iv)?e:`unsafe:`+e}function vn$2(e){let n=Object.create(null);for(let t of e.split(`,`))n[t]=!0;return n}function Qr(...e){let n=Object.create(null);for(let t of e)for(let r in t)Object.hasOwn(t,r)&&(n[r]=!0);return n}var Zf=vn$2(`area,br,col,hr,img,wbr`);var Kf=vn$2(`colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr`);var Xf=vn$2(`rp,rt`);var ov=Qr(Xf,Kf);var E5=Qr(Zf,Qr(Kf,vn$2(`address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul`)),Qr(Xf,vn$2(`a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video`)),ov);var Qf=vn$2(`background,cite,href,itemtype,longdesc,poster,src,xlink:href`);var uv=Qr(Qf,vn$2(`abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width`),vn$2(`aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext`));var dv=vn$2(`script,style,template`);var f0=class{sanitizedSomething=!1;buf=[];sanitizeChildren(n){let t=n.firstChild,r=!0,a=[];for(;t;){if(t.nodeType===Node.ELEMENT_NODE?r=this.startElement(t):t.nodeType===Node.TEXT_NODE?this.chars(t.nodeValue):this.sanitizedSomething=!0,r&&t.firstChild){a.push(t),t=Gg(t);continue}for(;t;){t.nodeType===Node.ELEMENT_NODE&&this.endElement(t);let i=Af(t);if(i){t=i;break}t=a.pop()}}return this.buf.join(``)}startElement(n){let t=x5(n).toLowerCase();if(!Object.hasOwn(E5,t))return this.sanitizedSomething=!0,!Object.hasOwn(dv,t);this.buf.push(`<`),this.buf.push(t);let r=n.attributes;for(let a=0;a<r.length;a++){let i=r.item(a),o=i.name,s=o.toLowerCase();if(!Object.hasOwn(uv,s)){this.sanitizedSomething=!0;continue}let c=i.value;Qf[s]&&(c=Xr(c)),this.buf.push(` `,o,`="`,N5(c),`"`)}return this.buf.push(`>`),!0}endElement(n){let t=x5(n).toLowerCase();Object.hasOwn(E5,t)&&!Object.hasOwn(Zf,t)&&(this.buf.push(`</`),this.buf.push(t),this.buf.push(`>`))}chars(n){this.buf.push(N5(n))}};var mv=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g;var pv=/([^\#-~ |!])/g;function N5(e){return e.replace(/&/g,`&amp;`).replace(mv,function(n){let t=n.charCodeAt(0),r=n.charCodeAt(1);return`&#`+((t-55296)*1024+(r-56320)+65536)+`;`}).replace(pv,function(n){return`&#`+n.charCodeAt(0)+`;`}).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}var vo;function Ho(e,n){let t=null;try{vo=vo||rv(e);let r=n?String(n):``;t=vo.getInertBodyElement(r);let a=5,i=r;do{if(a===0)throw new Error(`Failed to sanitize html because the input is unstable`);a--,r=i,i=t.innerHTML,I5(t),t=null,t=vo.getInertBodyElement(r)}while(r!==i);return jo(new f0().sanitizeChildren(Jf(t)||t))}finally{t&&I5(t)}}function I5(e){let n=Jf(e)||e;for(;n.firstChild;)n.firstChild.remove()}function Jf(e){return`content`in e&&hv(e)?e.content:null}function hv(e){return e.nodeType===Node.ELEMENT_NODE&&e.nodeName===`TEMPLATE`}function gv(e,n){return e.createText(n)}function vv(e,n,t){e.setValue(n,t)}function bv(e,n){return e.createComment(Wg(n))}function e7(e,n,t){return e.createElement(n,t)}function A2(e,n,t,r,a){e.insertBefore(n,t,r,a)}function t7(e,n,t){e.appendChild(n,t)}function T5(e,n,t,r,a){r!==null?A2(e,n,t,r,a):t7(e,n,t)}function n7(e,n,t,r){e.removeChild(null,n,t,r)}function r7(e,n,t,r,a,i,o){if(i==null)o?.(i,r||``,a),e.removeAttribute(n,a,t);else{let s=o==null?_2(i):o(i,r||``,a);e.setAttribute(n,a,s,t)}}function yv(e,n,t){e.setAttribute(n,`style`,t)}function Mv(e,n,t){t===``?e.removeAttribute(n,`class`):e.setAttribute(n,`class`,t)}function a7(e,n,t){let{mergedAttrs:r,classes:a,styles:i}=t;r!==null&&Dg(e,n,r),a!==null&&Mv(e,n,a),i!==null&&yv(e,n,i)}function Cv(e,n=!0){if(e[0]!=`:`)return[null,e];let t=e.indexOf(`:`,1);if(t===-1||t===1){if(n)throw new Error(`Unsupported format "${e}" expecting ":namespace:name"`);return[null,e]}return[e.slice(1,t),e.slice(t+1)]}function Y0(e,n,t){if(n!==void 0&&t!==void 0&&_v(n,t)!==re.HTML)return e;let r=i7();return r?z5(r.sanitize(re.HTML,e)||``):gn$1(e,`HTML`)?z5(Re$1(e)):Ho(F0(),_2(e))}function Sv(e){let n=i7();return n?n.sanitize(re.URL,e)||``:gn$1(e,`URL`)?Re$1(e):Xr(_2(e))}function i7(){let e=w();return e&&e[Ct].sanitizer}function _v(e,n){let[t,r]=wv(e);return P8(r,n,t)}function wv(e){e=e.toLowerCase();let n=Cv(e,!1);if(n[0])return n;let r=St()===-1?null:N2(),a=r?.namespace;if(e===`#host`&&r?.type===2){let i=We$1(r,w());if(i.tagName&&(e=i.tagName.toLowerCase()),a==null){let o=i.namespaceURI;a=o&&ev[o]}}return[a,e]}function xv(e,n,t){let r=e.length;for(;;){let a=e.indexOf(n,t);if(a===-1)return a;if(a===0||e.charCodeAt(a-1)<=32){let i=n.length;if(a+i===r||e.charCodeAt(a+i)<=32)return a}t=a+1}}var o7=`ng-template`;function Lv(e,n,t,r){let a=0;if(r){for(;a<n.length&&typeof n[a]==`string`;a+=2)if(n[a]===`class`&&xv(n[a+1].toLowerCase(),t,0)!==-1)return!0}else if(Z0(e))return!1;if(a=n.indexOf(1,a),a>-1){let i;for(;++a<n.length&&typeof(i=n[a])==`string`;)if(i.toLowerCase()===t)return!0}return!1}function Z0(e){return e.type===4&&e.value!==o7}function Dv(e,n,t){return n===(e.type===4&&!t?o7:e.value)}function zv(e,n,t){let r=4,a=e.attrs,i=a!==null?Iv(a):0,o=!1;for(let s=0;s<n.length;s++){let c=n[s];if(typeof c==`number`){if(!o&&!_t$2(r)&&!_t$2(c))return!1;if(o&&_t$2(c))continue;o=!1,r=c|r&1;continue}if(!o)if(r&4){if(r=2|r&1,c!==``&&!Dv(e,c,t)||c===``&&n.length===1){if(_t$2(r))return!1;o=!0}}else if(r&8){if(a===null||!Lv(e,a,c,t)){if(_t$2(r))return!1;o=!0}}else{let l=n[++s],f=Ev(c,a,Z0(e),t);if(f===-1){if(_t$2(r))return!1;o=!0;continue}if(l!==``){let u;if(f>i?u=``:u=a[f+1].toLowerCase(),r&2&&l!==u){if(_t$2(r))return!1;o=!0}}}}return _t$2(r)||o}function _t$2(e){return(e&1)===0}function Ev(e,n,t,r){if(n===null)return-1;let a=0;if(r||!t){let i=!1;for(;a<n.length;){let o=n[a];if(o===e)return a;if(o===3||o===6)i=!0;else if(o===1||o===2){let s=n[++a];for(;typeof s==`string`;)s=n[++a];continue}else{if(o===4)break;if(o===0){a+=4;continue}}a+=i?1:2}return-1}else return Tv(n,e)}function s7(e,n,t=!1){for(let r=0;r<n.length;r++)if(zv(e,n[r],t))return!0;return!1}function Nv(e){let n=e.attrs;if(n!=null){let t=n.indexOf(5);if((t&1)===0)return n[t+1]}return null}function Iv(e){for(let n=0;n<e.length;n++){let t=e[n];if(Sf(t))return n}return e.length}function Tv(e,n){let t=e.indexOf(4);if(t>-1)for(t++;t<e.length;){let r=e[t];if(typeof r==`number`)return-1;if(r===n)return t;t++}return-1}function kv(e,n){e:for(let t=0;t<n.length;t++){let r=n[t];if(e.length===r.length){for(let a=0;a<e.length;a++)if(e[a]!==r[a])continue e;return!0}}return!1}function k5(e,n){return e?`:not(`+n.trim()+`)`:n}function Av(e){let n=e[0],t=1,r=2,a=``,i=!1;for(;t<e.length;){let o=e[t];if(typeof o==`string`)if(r&2){let s=e[++t];a+=`[`+o+(s.length>0?`="`+s+`"`:``)+`]`}else r&8?a+=`.`+o:r&4&&(a+=` `+o);else a!==``&&!_t$2(o)&&(n+=k5(i,a),a=``),r=o,i=i||!_t$2(r);t++}return a!==``&&(n+=k5(i,a)),n}function Rv(e){return e.map(Av).join(`,`)}function Ov(e){let n=[],t=[],r=1,a=2;for(;r<e.length;){let i=e[r];if(typeof i==`string`)a===2?i!==``&&n.push(i,e[++r]):a===8&&t.push(i);else{if(!_t$2(a))break;a=i}r++}return t.length&&n.push(1,...t),n}var je={};var qt$2=(function(e){return e[e.Important=1]=`Important`,e[e.DashCase=2]=`DashCase`,e})(qt$2||{});var Pv;function K0(e,n){return Pv(e,n)}var X0=/* @__PURE__ */ new Set;typeof document<`u`&&document?.documentElement?.getAnimations;var u0=/* @__PURE__ */ new WeakMap;function c7(e){return e?e[Fn$3]??e:null}var I1=/* @__PURE__ */ new WeakSet;function Fv(e,n,t){let r=u0.get(e);if(!r||r.length===0)return;let a=n.parentNode,i=n.previousSibling,o=c7(t);for(let s=r.length-1;s>=0;s--){let{el:c,declarationView:l}=r[s],f=c.parentNode;c===n?(r.splice(s,1),I1.add(c),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}}))):i&&c===i?(r.splice(s,1),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}})),c.parentNode?.removeChild(c)):f&&a&&f!==a&&(o===null||l===null||o===l)&&(r.splice(s,1),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}})),c.parentNode?.removeChild(c))}}function Bv(e,n,t){let r=c7(t),a=u0.get(e);a?a.some(i=>i.el===n)||a.push({el:n,declarationView:r}):u0.set(e,[{el:n,declarationView:r}])}var Vo=(function(e){return e[e.CHANGE_DETECTION=0]=`CHANGE_DETECTION`,e[e.AFTER_NEXT_RENDER=1]=`AFTER_NEXT_RENDER`,e})(Vo||{});var Zt$1=new y$1(``);var A5=/* @__PURE__ */ new Set;function xt$1(e){A5.has(e)||(A5.add(e),performance?.mark?.(`mark_feature_usage`,{detail:{feature:e}}))}var Uo=(()=>{class e{impl=null;execute(){this.impl?.execute()}static ɵprov=P$1({token:e,providedIn:`root`,factory:()=>new e})}return e})();var Q0=[0,1,2,3];var J0=(()=>{class e{ngZone=p(A);scheduler=p(Vt$2);errorHandler=p(nt$1,{optional:!0});sequences=/* @__PURE__ */ new Set;deferredRegistrations=/* @__PURE__ */ new Set;executing=!1;constructor(){p(Zt$1,{optional:!0})}execute(){let t=this.sequences.size>0;t&&$(V.AfterRenderHooksStart),this.executing=!0;for(let r of Q0)for(let a of this.sequences)if(!(a.erroredOrDestroyed||!a.hooks[r]))try{a.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let i=a.hooks[r];return i(a.pipelinedValue)},a.snapshot))}catch(i){a.erroredOrDestroyed=!0,this.errorHandler?.handleError(i)}this.executing=!1;for(let r of this.sequences)r.afterRun(),r.once&&(this.sequences.delete(r),r.destroy());for(let r of this.deferredRegistrations)this.sequences.add(r);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),t&&$(V.AfterRenderHooksEnd)}register(t){let{view:r}=t;r!==void 0?((r[L2]??=[]).push(t),E2(r),r[N]|=4096):this.addSequence(t)}addSequence(t){this.executing?this.deferredRegistrations.add(t):this.sequences.add(t),this.scheduler.notify(7)}unregister(t){this.executing&&this.sequences.has(t)?(t.erroredOrDestroyed=!0,t.pipelinedValue=void 0,t.once=!0):(this.sequences.delete(t),this.deferredRegistrations.delete(t))}maybeTrace(t,r){return r?r.run(Vo.AFTER_NEXT_RENDER,t):t()}static ɵprov=P$1({token:e,providedIn:`root`,factory:()=>new e})}return e})();var Wr=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(n,t,r,a,i,o=null){this.impl=n,this.hooks=t,this.view=r,this.once=a,this.snapshot=o,this.unregisterOnDestroy=i?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let n=this.view?.[L2];n&&(this.view[L2]=n.filter(t=>t!==this))}};function Kt$2(e,n){let t=n?.injector??p(j);return xt$1(`NgAfterNextRender`),Hv(e,t,n,!0)}function jv(e){return e instanceof Function?[void 0,void 0,e,void 0]:[e.earlyRead,e.write,e.mixedReadWrite,e.read]}function Hv(e,n,t,r){let a=n.get(Uo);a.impl??=n.get(J0);let i=n.get(Zt$1,null,{optional:!0}),o=t?.manualCleanup!==!0?n.get(Me$3):null,s=n.get(N1,null,{optional:!0}),c=new Wr(a.impl,jv(e),s?.view,r,o,i?.snapshot(null));return a.impl.register(c),c}var d0=null;var l7=null;function R5(e,n,t,r){d0?.maybeQueueEnterAnimation(e,n,t,r)}function O5(e,n,t,r){d0===null?r(!1):d0.runLeaveAnimationsWithCallback(e,n,t,r)}function Vv(e){l7?.initViewDetachAnimations(e)}function Uv(e){l7?.clearViewDetachAnimations(e)}function T1(e,n,t,r,a,i,o,s){if(a!=null){let c,l=!1;it$2(a)?c=a:ln$1(a)&&(l=!0,a=a[Mt]);let f=Te$1(a);e===0&&r!==null?(R5(s,r,i,t),o==null?t7(n,r,f):A2(n,r,f,o||null,!0)):e===1&&r!==null?(A2(n,r,f,o||null,!0),Fv(i,f,s),I1.has(f)||R5(s,r,i,t)):e===2?(s?.[R8]?.leave?.has(i.index)&&Bv(i,f,s),I1.delete(f),O5(s,i,t,u=>{if(I1.has(f)){I1.delete(f);return}n7(n,f,l,u)})):e===3&&(I1.delete(f),O5(s,i,t,()=>{n.destroyNode(f)})),c!=null&&eb(n,e,t,c,i,r,o)}}function $v(e,n){f7(e,n),n[Mt]=null,n[ze]=null}function Wv(e,n,t,r,a,i){r[Mt]=a,r[ze]=n,Wo(e,r,t,1,a,i)}function f7(e,n){n[Ct].changeDetectionScheduler?.notify(9),Wo(e,n,n[te],2,null,null)}function Gv(e){let n=e[w1];if(!n)return Bs(e[C],e);for(;n;){let t=null;if(ln$1(n))t=n[w1];else{let r=n[pe$2];r&&(t=r)}if(!t){for(;n&&!n[at$1]&&n!==e;)ln$1(n)&&Bs(n[C],n),n=n[de$1];n===null&&(n=e),ln$1(n)&&Bs(n[C],n),t=n&&n[at$1]}n=t}}function ec(e,n){let t=e[z2],r=t.indexOf(n);t.splice(r,1)}function $o(e,n){if(Hn$1(n))return;let t=n[te];t.destroyNode&&Wo(e,n,t,3,null,null),Gv(n)}function Bs(e,n){if(Hn$1(n))return;let t=_(null);try{n[N]&=-129,n[N]|=256,n[Xe$1]&&Tn$1(n[Xe$1]),Yv(e,n),qv(e,n),n[C].type===1&&n[te].destroy();let r=n[Bn$1];if(r!==null&&it$2(n[de$1])){r!==n[de$1]&&ec(r,n);let a=n[Ut$2];a!==null&&a.detachView(e)}e0(n)}finally{_(t)}}function qv(e,n){let t=e.cleanup,r=n[_1];if(t!==null)for(let o=0;o<t.length-1;o+=2)if(typeof t[o]==`string`){let s=t[o+3];s>=0?r[s]():r[-s].unsubscribe(),o+=2}else{let s=r[t[o+1]];t[o].call(s)}r!==null&&(n[_1]=null);let a=n[an$1];if(a!==null){n[an$1]=null;for(let o=0;o<a.length;o++){let s=a[o];s()}}let i=n[on$1];if(i!==null){n[on$1]=null;for(let o of i)o.destroy()}}function Yv(e,n){let t;if(e!=null&&(t=e.destroyHooks)!=null)for(let r=0;r<t.length;r+=2){let a=n[t[r]];if(!(a instanceof O2)){let i=t[r+1];if(Array.isArray(i))for(let o=0;o<i.length;o+=2){let s=a[i[o]],c=i[o+1];$(V.LifecycleHookStart,s,c);try{c.call(s)}finally{$(V.LifecycleHookEnd,s,c)}}else{$(V.LifecycleHookStart,a,i);try{i.call(a)}finally{$(V.LifecycleHookEnd,a,i)}}}}}function u7(e,n,t){if(n===null)throw new S(510,!1);return Zv(e,n.parent,t)}function Zv(e,n,t){let r=n;for(;r!==null&&r.type&168;)n=r,r=n.parent;if(r===null)return t[Mt];if($t$2(r)){let{encapsulation:a}=e.data[r.directiveStart+r.componentOffset];if(a===wt$1.None||a===wt$1.Emulated)return null}return We$1(r,t)}function d7(e,n,t){return Xv(e,n,t)}function Kv(e,n,t){return e.type&40?We$1(e,t):null}var Xv=Kv;function tc(e,n,t,r){let a=u7(e,r,n),i=n[te],s=d7(r.parent||n[ze],r,n);if(a!=null)if(Array.isArray(t))for(let c=0;c<t.length;c++)T5(i,a,t[c],s,!1);else T5(i,a,t,s,!1)}function Hr(e,n){if(n!==null){let t=n.type;if(t&3)return We$1(n,e);if(t&4)return m0(-1,e[n.index]);if(t&8){let r=n.child;if(r!==null)return Hr(e,r);{let a=e[n.index];return it$2(a)?m0(-1,a):Te$1(a)}}else{if(t&128)return Hr(e,n.next);if(t&32)return K0(n,e)()||Te$1(e[n.index]);{let r=m7(e,n);if(r!==null){if(Array.isArray(r))return r[0];return Hr(sn$1(e[Ie$2]),r)}else return Hr(e,n.next)}}}return null}function m7(e,n){if(n!==null){let r=e[Ie$2][ze],a=n.projection;return r.projection[a]}return null}function m0(e,n){let t=pe$2+e+1;if(t<n.length){let r=n[t],a=r[C].firstChild;if(a!==null)return Hr(r,a)}return n[D2]}function nc(e,n,t,r,a,i,o){for(;t!=null;){let s=r[Be];if(t.type===128){t=t.next;continue}let c=r[t.index],l=t.type;if(o&&n===0&&(c&&O1(Te$1(c),r),t.flags|=2),!Bo(t))if(l&8)nc(e,n,t.child,r,a,i,!1),T1(n,e,s,a,c,t,i,r);else if(l&32){let f=K0(t,r),u;for(;u=f();)T1(n,e,s,a,u,t,i,r);T1(n,e,s,a,c,t,i,r)}else l&16?p7(e,n,r,t,a,i):T1(n,e,s,a,c,t,i,r);t=o?t.projectionNext:t.next}}function Wo(e,n,t,r,a,i){e.type===3?Qv(t,r,n,a,i):nc(t,r,e.firstChild,n,a,i,!1)}function Qv(e,n,t,r,a){let o=t[C].firstChild,s=o.next,c=Te$1(t[o.index]),l=Te$1(t[s.index]),f=s.index+1,u=t[f];if(n===1||n===0)r!==null&&(u&&u.hasChildNodes()?A2(e,r,u,a,!0):(A2(e,r,c,a,!0),A2(e,r,l,a,!0)));else if(n===2){if(u||(u=document.createDocumentFragment(),t[f]=u),c&&c.parentNode===u)return;let m=c;for(;m!==null;){let d=m.nextSibling;if(u.appendChild(m),m===l)break;m=d}}}function Jv(e,n,t){let r=n[te];p7(r,0,n,t,u7(e,t,n),d7(t.parent||n[ze],t,n))}function p7(e,n,t,r,a,i){let o=t[Ie$2],c=o[ze].projection[r.projection];if(Array.isArray(c))for(let l=0;l<c.length;l++){let f=c[l];T1(n,e,t[Be],a,f,r,i,t)}else{let l=c,f=o[de$1];Of(r)&&(l.flags|=128),nc(e,n,l,f,a,i,!0)}}function eb(e,n,t,r,a,i,o){let s=r[D2];if(s!==Te$1(r)&&T1(n,e,t,i,s,a,o),(r[N]&4)===0)for(let l=pe$2;l<r.length;l++){let f=r[l];Wo(f[C],f,e,n,i,s)}}function tb(e,n,t,r,a){if(n)a?e.addClass(t,r):e.removeClass(t,r);else{let i=r.indexOf(`-`)===-1?void 0:qt$2.DashCase;a==null?e.removeStyle(t,r,i):(typeof a==`string`&&a.endsWith(`!important`)&&(a=a.slice(0,-10),i|=qt$2.Important),e.setStyle(t,r,a,i))}}function rc(e,n,t,r,a,i,o,s,c,l,f){let u=X$1+r,m=u+a,d=nb(u,m),h=typeof l==`function`?l():l;return d[C]={type:e,blueprint:d,template:t,queries:null,viewQuery:s,declTNode:n,data:d.slice().fill(null,u),bindingStartIndex:u,expandoStartIndex:m,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof i==`function`?i():i,pipeRegistry:typeof o==`function`?o():o,firstChild:null,schemas:c,consts:h,incompleteFirstPass:!1,ssrId:f}}function nb(e,n){let t=[];for(let r=0;r<n;r++)t.push(r<e?null:je);return t}function rb(e){let n=e.tView;return n===null||n.incompleteFirstPass?e.tView=rc(1,null,e.template,e.decls,e.vars,e.directiveDefs,e.pipeDefs,e.viewQuery,e.schemas,e.consts,e.id):n}function ac(e,n,t,r,a,i,o,s,c,l,f){let u=n.blueprint.slice();return u[Mt]=a,u[N]=r|1228,(l!==null||e&&e[N]&2048)&&(u[N]|=2048),ys(u),u[de$1]=u[Fn$3]=e,u[me$1]=t,u[Ct]=o||e&&e[Ct],u[te]=s||e&&e[te],u[Be]=c||e&&e[Be]||null,u[ze]=i,u[Nr]=Yg(),u[w2]=f,u[hs]=l,u[Ie$2]=n.type==2?e[Ie$2]:u,u}function ab(e,n,t){let r=We$1(n,e),a=rb(t),i=e[Ct].rendererFactory,o=ic(e,ac(e,a,null,h7(t),r,n,null,i.createRenderer(r,t),null,null,null));return e[n.index]=o}function h7(e){let n=16;return e.onPush&&(n=64),n}function g7(e,n,t,r){if(t===0)return-1;let a=n.length;for(let i=0;i<t;i++)n.push(r),e.blueprint.push(r),e.data.push(null);return a}function ic(e,n){return e[w1]?e[ps][at$1]=n:e[w1]=n,e[ps]=n,n}function bn(e=1){v7(Q$1(),w(),St()+e,!1)}function v7(e,n,t,r){if(!r)if((n[N]&3)===3){let i=e.preOrderCheckHooks;i!==null&&yo(n,i,t)}else{let i=e.preOrderHooks;i!==null&&Mo(n,i,0,t)}Un$2(t)}var Jr=(function(e){return e[e.None=0]=`None`,e[e.SignalBased=1]=`SignalBased`,e[e.HasDecoratorInputTransform=2]=`HasDecoratorInputTransform`,e})(Jr||{});function F2(e,n,t,r){let a=_(null);try{let[i,o,s]=e.inputs[t],c=null;(o&Jr.SignalBased)!==0&&(c=n[i][ye]),c!==null&&c.transformFn!==void 0?r=c.transformFn(r):s!==null&&(r=s.call(n,r)),e.setInput!==null?e.setInput(n,c,r,t,i):vf(n,c,i,r)}finally{_(a)}}function b7(e,n,t,r,a){let i=St(),o=r&2;try{Un$2(-1),o&&n.length>X$1&&v7(e,n,X$1,!1);$(o?V.TemplateUpdateStart:V.TemplateCreateStart,a,t),t(r,a)}finally{Un$2(i);$(o?V.TemplateUpdateEnd:V.TemplateCreateEnd,a,t)}}function Go(e,n,t){fb(e,n,t),(t.flags&64)===64&&ub(e,n,t)}function ea$1(e,n,t=We$1){let r=n.localNames;if(r!==null){let a=n.index+1;for(let i=0;i<r.length;i+=2){let o=r[i+1],s=o===-1?t(n,e):e[o];e[a++]=s}}}function ib(e,n,t,r){let i=r.get(Uf,Vf)||t===wt$1.ShadowDom||t===wt$1.ExperimentalIsolatedShadowDom;return e.selectRootElement(n,i)}function cb(e){return e===`class`?`className`:e===`for`?`htmlFor`:e===`formaction`?`formAction`:e===`innerHtml`?`innerHTML`:e===`readonly`?`readOnly`:e===`tabindex`?`tabIndex`:e}function lb(e,n,t,r,a,i){let o=n[C];if(qo$1(e,o,n,t,r)){$t$2(e)&&C7(n,e.index);return}e.type&3&&(t=cb(t)),y7(e,n,t,r,a,i)}function y7(e,n,t,r,a,i){if(e.type&3){let o=We$1(e,n);r=i!=null?i(r,e.value||``,t):r,r=M7(t,o,r),a.setProperty(o,t,r)}else e.type&12}function M7(e,n,t,r=!1){return e===`src`&&(n.tagName===`IMG`||n.tagName===`VIDEO`)?t==null?r?t:``:Re$1(t):t}function C7(e,n){let t=ot$2(n,e);t[N]&16||(t[N]|=64)}function fb(e,n,t){let r=t.directiveStart,a=t.directiveEnd;$t$2(t)&&ab(n,t,e.data[r+t.componentOffset]),e.firstCreatePass||zo(t,n);let i=t.initialInputs;for(let o=r;o<a;o++){let s=e.data[o],c=$r(n,e,o,t);if(O1(c,n),i!==null&&pb(n,o-r,c,s,t,i),Wt$3(s)){let l=ot$2(t.index,n);l[me$1]=$r(n,e,o,t)}}}function ub(e,n,t){let r=t.directiveStart,a=t.directiveEnd,i=t.index,o=Q8();try{Un$2(i);for(let s=r;s<a;s++){let c=e.data[s],l=n[s];ao(s),(c.hostBindings!==null||c.hostVars!==0||c.hostAttrs!==null)&&db(c,l)}}finally{Un$2(-1),ao(o)}}function db(e,n){e.hostBindings!==null&&e.hostBindings(1,n)}function oc(e,n){let t=e.directiveRegistry,r=null;if(t)for(let a=0;a<t.length;a++){let i=t[a];s7(n,i.selectors,!1)&&(r??=[],Wt$3(i)?r.unshift(i):r.push(i))}return r}function mb(e,n,t,r,a,i){let o=We$1(e,n);r=M7(t,o,r,!0),r7(n[te],o,i,e.value,t,r,a)}function pb(e,n,t,r,a,i){let o=i[n];if(o!==null)for(let s=0;s<o.length;s+=2){let c=o[s],l=o[s+1];F2(r,t,c,l)}}function sc(e,n,t,r,a){let i=X$1+t,o=n[C],s=a(o,n,e,r,t);n[i]=s,E1(e,!0);let c=e.type===2;return c?(a7(n[te],s,e),(V8()===0||L1(e))&&O1(s,n),U8()):O1(s,n),co()&&(!c||!Bo(e))&&tc(o,n,s,e),e}function cc(e){let n=e;return zs()?Es():(n=n.parent,E1(n,!1)),n}function lc(e,n){let t=e[Be];if(!t)return;let r;try{r=t.get(fn$1,null)}catch(a){r=null}r?.(n)}function qo$1(e,n,t,r,a){let i=e.inputs?.[r],o=e.hostDirectiveInputs?.[r],s=!1;if(o)for(let c=0;c<o.length;c+=2){let l=o[c],f=o[c+1],u=n.data[l];F2(u,t[l],f,a),s=!0}if(i)for(let c of i){let l=t[c],f=n.data[c];F2(f,l,r,a),s=!0}return s}function hb(e,n,t,r,a,i){let o=null,s=null,c=null,l=!1,f=e.directiveToIndex.get(r.type);if(typeof f==`number`?o=f:[o,s,c]=f,s!==null&&c!==null&&e.hostDirectiveInputs&&Object.hasOwn(e.hostDirectiveInputs,a)){let u=e.hostDirectiveInputs[a];for(let m=0;m<u.length;m+=2){let d=u[m];if(d>=s&&d<=c){let h=n.data[d],g=u[m+1];F2(h,t[d],g,i),l=!0}else if(d>c)break}}return o!==null&&Object.hasOwn(r.inputs,a)&&(F2(r,t[o],a,i),l=!0),l}function gb(e,n){let t=ot$2(n,e),r=t[C];vb(r,t);let a=t[Mt];a!==null&&t[w2]===null&&(t[w2]=Gf(a,t[Be])),$(V.ComponentStart);try{fc(r,t,t[me$1])}finally{$(V.ComponentEnd,t[me$1])}}function vb(e,n){for(let t=n.length;t<e.blueprint.length;t++)n.push(e.blueprint[t])}function fc(e,n,t){oo(n);try{let r=e.viewQuery;r!==null&&n0(1,r,t);let a=e.template;a!==null&&b7(e,n,a,1,t),e.firstCreatePass&&(e.firstCreatePass=!1),n[Ut$2]?.finishViewCreation(e),e.staticContentQueries&&qf(e,n),e.staticViewQueries&&n0(2,e.viewQuery,t);let i=e.components;i!==null&&bb(n,i)}catch(r){throw e.firstCreatePass&&(e.incompleteFirstPass=!0,e.firstCreatePass=!1),r}finally{n[N]&=-5,so()}}function bb(e,n){for(let t=0;t<n.length;t++)gb(e,n[t])}function V1(e,n,t,r){let a=_(null);try{let i=n.tView,o=ac(e,i,t,16,null,n,null,null,r?.injector??null,r?.embeddedViewInjector??null,r?.dehydratedView??null);o[Bn$1]=e[n.index];let c=e[Ut$2];return c!==null&&(o[Ut$2]=c.createEmbeddedView(i)),fc(i,o,t),o}finally{_(a)}}function B2(e,n){return!n||n.firstChild===null||Of(e)}function Gr(e,n,t,r,a=!1){if(e.type===3){let i=e.firstChild,o=i.next,s=Te$1(n[i.index]),c=Te$1(n[o.index]),l=s;for(;l!==null&&(r.push(l),l!==c);)l=l.nextSibling;return r}for(;t!==null;){if(t.type===128){t=a?t.projectionNext:t.next;continue}let i=n[t.index];if(i!==null)if(it$2(i)){let s=i[D2];s!==i[Mt]&&r.push(Te$1(i)),i[N]&4||S7(i,r),r.push(s)}else r.push(Te$1(i));let o=t.type;if(o&8)Gr(e,n,t.child,r);else if(o&32){let s=K0(t,n),c;for(;c=s();)r.push(c)}else if(o&16){let s=m7(n,t);if(Array.isArray(s))r.push(...s);else{let c=sn$1(n[Ie$2]);Gr(c[C],c,s,r,!0)}}t=a?t.projectionNext:t.next}return r}function S7(e,n){for(let t=pe$2;t<e.length;t++){let r=e[t],a=r[C].firstChild;a!==null&&Gr(r[C],r,a,n)}}function _7(e){if(e[L2]!==null){for(let n of e[L2])n.impl.addSequence(n);e[L2].length=0}}var w7=[];function yb(e){return e[Xe$1]??Mb(e)}function Mb(e){let n=w7.pop()??Object.create(Sb);return n.lView=e,n}function Cb(e){e.lView[Xe$1]!==e&&(e.lView=null,w7.push(e))}var Sb=Z$1(L({},h2),{consumerIsAlwaysLive:!0,kind:`template`,consumerMarkedDirty:e=>{E2(e.lView)},consumerOnSignalRead(){this.lView[Xe$1]=this}});function _b(e){let n=e[Xe$1]??Object.create(wb);return n.lView=e,n}var wb=Z$1(L({},h2),{consumerIsAlwaysLive:!0,kind:`template`,consumerMarkedDirty:e=>{let n=sn$1(e.lView);for(;n&&!x7(n[C]);)n=sn$1(n);n&&eo(n)},consumerOnSignalRead(){this.lView[Xe$1]=this}});function x7(e){return e.type!==2}function L7(e){if(e[on$1]===null)return;let n=!0;for(;n;){let t=!1;for(let r of e[on$1])if(r.dirty&&(t=!0,r.zone===null||Zone.current===r.zone?r.run():r.zone.run(()=>r.run()),e[on$1]===null))return;n=t&&!!(e[N]&4096)}}var xb=100;function D7(e,n=0){let r=e[Ct].rendererFactory;r.begin?.();try{Lb(e,n)}finally{r.end?.()}}function Lb(e,n){let t=Ns();try{_r(!0),p0(e,n);let r=0;for(;Tr(e);){if(r===xb)throw new S(103,!1);r++,p0(e,1)}}finally{_r(t)}}function Db(e,n,t,r){if(Hn$1(n))return;let a=n[N],i=!1;oo(n);let s=!0,c=null,l=null;x7(e)?(l=yb(n),c=In$1(l)):Ni$1()===null?(s=!1,l=_b(n),c=In$1(l)):n[Xe$1]&&(Tn$1(n[Xe$1]),n[Xe$1]=null);try{ys(n),Z8(e.bindingStartIndex),t!==null&&b7(e,n,t,2,r);let f=(a&3)===3;if(f){let d=e.preOrderCheckHooks;d!==null&&yo(n,d,null)}else{let d=e.preOrderHooks;d!==null&&Mo(n,d,0,null),Ps(n,0)}if(zb(n),L7(n),E7(n,0),e.contentQueries!==null&&qf(e,n),true)if(f){let d=e.contentCheckHooks;d!==null&&yo(n,d)}else{let d=e.contentHooks;d!==null&&Mo(n,d,1),Ps(n,1)}Nb(e,n);let u=e.components;u!==null&&I7(n,u,0);let m=e.viewQuery;if(m!==null&&n0(2,m,r),true)if(f){let d=e.viewCheckHooks;d!==null&&yo(n,d)}else{let d=e.viewHooks;d!==null&&Mo(n,d,2),Ps(n,2)}if(e.firstUpdatePass===!0&&(e.firstUpdatePass=!1),n[Ki]){for(let d of n[Ki])d();n[Ki]=null}_7(n),n[N]&=-73}catch(f){z7(n,f,i)}finally{l!==null&&(g2(l,c),s&&Cb(l)),so()}}function z7(e,n,t){let r=!1,a=n,i=e,o=_(null);try{for(;i!==null;){if(it$2(i)){i=i[de$1];continue}let s=i[x1];if(s)try{let c=e[Ie$2][me$1],f={declarationInstance:c,declarationType:c?.constructor,caughtBy:s},u=_(null);try{s(m5(a),f)}finally{_(u)}r=!0;break}catch(c){a=c}i=i[de$1]}}finally{_(o)}if(!r)throw t||E2(e),a}function E7(e,n){for(let t=Ff(e);t!==null;t=Bf(t))for(let r=pe$2;r<t.length;r++){let a=t[r];N7(a,n)}}function zb(e){for(let n=Ff(e);n!==null;n=Bf(n)){if(!(n[N]&2))continue;let t=n[z2];for(let r=0;r<t.length;r++){let a=t[r];eo(a)}}}function Eb(e,n,t){$(V.ComponentStart);let r=ot$2(n,e);try{N7(r,t)}finally{$(V.ComponentEnd,r[me$1])}}function N7(e,n){Ji(e)&&p0(e,n)}function p0(e,n){let r=e[C],a=e[N],i=e[Xe$1],o=!!(n===0&&a&16);if(o||=!!(a&64&&n===0),o||=!!(a&1024),o||=!!(i?.dirty&&d1(i)),o||=!1,i&&(i.dirty=!1),e[N]&=-5121,o)Db(r,e,r.template,e[me$1]);else if(a&4096){let s=_(null);try{try{L7(e)}catch(l){z7(e,l,!1)}E7(e,1);let c=r.components;c!==null&&I7(e,c,1),_7(e)}finally{_(s)}}}function I7(e,n,t){for(let r=0;r<n.length;r++)Eb(e,n[r],t)}function Nb(e,n){let t=e.hostBindingOpCodes;if(t!==null)try{for(let r=0;r<t.length;r++){let a=t[r];if(a<0)Un$2(~a);else{let i=a,o=t[++r],s=t[++r];X8(o,i);let c=n[i];$(V.HostBindingsUpdateStart,c);try{s(2,c)}finally{$(V.HostBindingsUpdateEnd,c)}}}}finally{Un$2(-1)}}function uc(e,n){let t=Ns()?64:1088;for(e[Ct].changeDetectionScheduler?.notify(n);e;){e[N]|=t;let r=sn$1(e);if(D1(e)&&!r)return e;e=r}return null}function T7(e,n,t,r){return[e,!0,0,n,null,r,null,t,null,null]}function k7(e,n){let t=pe$2+n;if(t<e.length)return e[t]}function U1(e,n,t,r=!0){let a=n[C];if(Ib(a,n,e,t),r){let o=m0(t,e),s=n[te],c=s.parentNode(e[D2]);c!==null&&Wv(a,e[ze],s,n,c,o)}let i=n[w2];i!==null&&i.firstChild!==null&&(i.firstChild=null)}function dc(e,n){let t=qr(e,n);return t!==void 0&&$o(t[C],t),t}function qr(e,n){if(e.length<=pe$2)return;let t=pe$2+n,r=e[t];if(r){let a=r[Bn$1];a!==null&&a!==e&&ec(a,r),n>0&&(e[t-1][at$1]=r[at$1]);let i=Dr(e,pe$2+n);$v(r[C],r);let o=i[Ut$2];o!==null&&o.detachView(i[C]),r[de$1]=null,r[at$1]=null,r[N]&=-129}return r}function Ib(e,n,t,r){let a=pe$2+r,i=t.length;r>0&&(t[a-1][at$1]=n),r<i-pe$2?(n[at$1]=t[a],ls(t,pe$2+r,n)):(t.push(n),n[at$1]=null),n[de$1]=t;let o=n[Bn$1];o!==null&&t!==o&&A7(o,n);let s=n[Ut$2];s!==null&&s.insertView(e),to(n),n[N]|=128}function A7(e,n){let t=e[z2],r=n[de$1];if(ln$1(r))e[N]|=2;else{let a=r[de$1][Ie$2];n[Ie$2]!==a&&(e[N]|=2)}t===null?e[z2]=[n]:t.push(n)}var Gn=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let n=this._lView,t=n[C];return Gr(t,n,t.firstChild,[])}constructor(n,t){this._lView=n,this._cdRefInjectingView=t}get context(){return this._lView[me$1]}set context(n){this._lView[me$1]=n}get destroyed(){return Hn$1(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let n=this._lView[de$1];if(it$2(n)){let t=n[Ir],r=t?t.indexOf(this):-1;r>-1&&(qr(n,r),Dr(t,r))}this._attachedToViewContainer=!1}$o(this._lView[C],this._lView)}onDestroy(n){kr(this._lView,n)}markForCheck(){uc(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[N]&=-129}reattach(){to(this._lView),this._lView[N]|=128}detectChanges(){this._lView[N]|=1024,D7(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new S(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let n=D1(this._lView),t=this._lView[Bn$1];t!==null&&!n&&ec(t,this._lView),f7(this._lView[C],this._lView)}attachToAppRef(n){if(this._attachedToViewContainer)throw new S(902,!1);this._appRef=n;let t=D1(this._lView),r=this._lView[Bn$1];r!==null&&!t&&A7(r,this._lView),to(this._lView)}};var st$2=(()=>{class e{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=Tb;constructor(t,r,a){this._declarationLView=t,this._declarationTContainer=r,this.elementRef=a}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(t,r){return this.createEmbeddedViewImpl(t,r)}createEmbeddedViewImpl(t,r,a){return new Gn(V1(this._declarationLView,this._declarationTContainer,t,{embeddedViewInjector:r,dehydratedView:a}))}}return e})();function Tb(){return Yo(ge$2(),w())}function Yo(e,n){return e.type&4?new st$2(n,e,H1(e,n)):null}function $1(e,n,t,r,a){let i=e.data[n];if(i===null)i=kb(e,n,t,r,a),K8()&&(i.flags|=32);else if(i.type&64){i.type=t,i.value=r,i.attrs=a;let o=G8();i.injectorIndex=o===null?-1:o.injectorIndex}return E1(i,!0),i}function kb(e,n,t,r,a){let i=Ds(),o=zs(),s=o?i:i&&i.parent,c=e.data[n]=Rb(e,s,t,n,r,a);return Ab(e,c,i,o),c}function Ab(e,n,t,r){e.firstChild===null&&(e.firstChild=n),t!==null&&(r?t.child==null&&n.parent!==null&&(t.child=n):t.next===null&&(t.next=n,n.prev=t))}function Rb(e,n,t,r,a,i){let o=n?n.injectorIndex:-1,s=0;return ws()&&(s|=128),{type:t,index:r,insertBeforeIndex:null,injectorIndex:o,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:s,providerIndexes:0,value:a,namespace:ks(),attrs:i,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:n,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function Ob(e){let n=e[jn]??[],r=e[de$1][te],a=[];for(let i of n)i.data[B0]!==void 0?a.push(i):Pb(i,r);e[jn]=a}function Pb(e,n){let t=0,r=e.firstChild;if(r){let a=e.data[Hf];for(;t<a;){let i=Af(r);n7(n,r,!1),r=i,t++}}}var Fb=()=>null;var Bb=()=>null;function Eo(e,n){return Fb(e,n)}function R7(e,n,t){return Bb(e,n,t)}var O7=class{};var Ee$2=class{};var qe$1=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>jb()};function jb(){let e=w(),t=ot$2(ge$2().index,e);return(ln$1(t)?t:e)[te]}var P7=(()=>{class e{static ɵprov=P$1({token:e,providedIn:`root`,factory:()=>null})}return e})();function F7(e){return e.debugInfo?.className||e.type.name||null}var So={};var R2=class{injector;parentInjector;constructor(n,t){this.injector=n,this.parentInjector=t}get(n,t,r){let a=this.injector.get(n,So,r);return a!==So||t===So?a:this.parentInjector.get(n,t,r)}};function mc(e){return j7(e)?Array.isArray(e)||!(e instanceof Map)&&Symbol.iterator in e:!1}function B7(e,n){if(Array.isArray(e))for(let t=0;t<e.length;t++)n(e[t]);else{let t=e[Symbol.iterator](),r;for(;!(r=t.next()).done;)n(r.value)}}function j7(e){return e!==null&&(typeof e==`function`||typeof e==`object`)}function pc(e,n,t){return e[n]=t}function Hb(e,n){return e[n]}function ct$1(e,n,t){if(t===je)return!1;let r=e[n];return Object.is(r,t)?!1:(e[n]=t,!0)}function H7(e,n,t,r){let a=ct$1(e,n,t);return ct$1(e,n+1,r)||a}function A1(e,n,t){return function r(a){let i=r.__ngNativeEl__;i!==void 0&&Kg(a,i);uc($t$2(e)?ot$2(e.index,n):n,5);let s=n[me$1],c=F5(n,s,t,a),l=r.__ngNextListenerFn__;for(;l;)c=F5(n,s,l,a)&&c,l=l.__ngNextListenerFn__;return c}}function F5(e,n,t,r){let a=_(null);try{return $(V.OutputStart,n,t),t(r)!==!1}catch(i){return lc(e,i),!1}finally{$(V.OutputEnd,n,t),_(a)}}function V7(e,n,t,r,a,i,o,s){let c=L1(e),l=!1,f=null;if(!r&&c&&(f=Ub(n,t,i,e.index)),f!==null){let u=f.__ngLastListenerFn__||f;u.__ngNextListenerFn__=o,f.__ngLastListenerFn__=o,l=!0}else{let u=We$1(e,t),m=r?r(u):u;r||(s.__ngNativeEl__=u);let d=a.listen(m,i,s);if(!Vb(i))U7(r?g=>r(Te$1(g[e.index])):e.index,n,t,i,s,d,!1)}return l}function Vb(e){return e.startsWith(`animation`)||e.startsWith(`transition`)}function Ub(e,n,t,r){let a=e.cleanup;if(a!=null)for(let i=0;i<a.length-1;i+=2){let o=a[i];if(o===t&&a[i+1]===r){let s=n[_1],c=a[i+2];return s&&s.length>c?s[c]:null}typeof o==`string`&&(i+=2)}return null}function U7(e,n,t,r,a,i,o){let s=n.firstCreatePass?Ss(n):null,c=Cs(t),l=c.length;c.push(a,i),s&&s.push(r,e,l,(l+1)*(o?-1:1))}function B5(e,n,t,r,a){let i=null,o=null,s=null,c=!1,l=e.directiveToIndex.get(t.type);if(typeof l==`number`?i=l:[i,o,s]=l,o!==null&&s!==null&&e.hostDirectiveOutputs&&Object.hasOwn(e.hostDirectiveOutputs,r)){let f=e.hostDirectiveOutputs[r];for(let u=0;u<f.length;u+=2){let m=f[u];if(m>=o&&m<=s)c=!0,No(e,n,m,f[u+1],r,a);else if(m>s)break}}return Object.hasOwn(t.outputs,r)&&(c=!0,No(e,n,i,r,r,a)),c}function No(e,n,t,r,a,i){let o=n[t],s=n[C],u=o[s.data[t].outputs[r]].subscribe(i);U7(e.index,s,n,a,i,u,!0)}function $b(){Wb()}function Wb(){let e=w(),n=Q$1(),t=ge$2();if(n.firstCreatePass&&Yb(n,t),t.controlDirectiveIndex===-1)return;xt$1(`NgSignalForms`);let r=e[t.controlDirectiveIndex];n.data[t.controlDirectiveIndex].controlDef.create(r,new Io(e,n,t))}function Gb(){qb()}function qb(){let e=w(),n=Q$1(),t=N2();if(t.controlDirectiveIndex===-1)return;let r=n.data[t.controlDirectiveIndex].controlDef,a=e[t.controlDirectiveIndex];r.update(a,new Io(e,n,t))}var Io=class{lView;tView;tNode;hasPassThrough;constructor(n,t,r){this.lView=n,this.tView=t,this.tNode=r,this.hasPassThrough=!!(r.flags&4096)}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return We$1(this.tNode,this.lView)}get descriptor(){return`<${this.tNode.value}>`}listenToCustomControlOutput(n,t){let r=this.tView.data[this.tNode.customControlIndex];B5(this.tNode,this.lView,r,n,A1(this.tNode,this.lView,t))}listenToCustomControlModel(n){let t=this.tNode.flags&1024?`valueChange`:`checkedChange`,r=this.tView.data[this.tNode.customControlIndex];B5(this.tNode,this.lView,r,t,A1(this.tNode,this.lView,n))}setInputOnDirectives(n,t,r){let a=this.tNode.inputs?.[n],i=this.tNode.hostDirectiveInputs?.[n];if(!a&&!i)return!1;let o=!1;if(a)for(let s of a){if(s===this.tNode.controlDirectiveIndex)continue;let c=this.lView[s],l=this.tView.data[s];(!r||r(H5(c,l,n),c))&&(F2(l,c,n,t),o=!0)}if(i)for(let s=0;s<i.length;s+=2){let c=i[s];if(c===this.tNode.controlDirectiveIndex)continue;let l=this.lView[c],f=i[s+1],u=this.tView.data[c];(!r||r(H5(l,u,n),l))&&(F2(u,l,f,t),o=!0)}return o}setCustomControlModelInput(n){let t=this.tView.data[this.tNode.customControlIndex],r=this.tNode.flags&1024?`value`:`checked`;hb(this.tNode,this.tView,this.lView,t,r,n)}customControlHasInput(n){if(this.tNode.customControlIndex===-1)return!1;let t=this.tView.data[this.tNode.customControlIndex];return(t.signalFormsInputPresence??=this._buildCustomControlInputCache(t))[n]===!0}_buildCustomControlInputCache(n){let t={};for(let r in n.inputs)t[r]=!0;if(n.hostDirectives!==null){let r=[...n.hostDirectives];for(;r.length>0;){let a=r.shift();if(typeof a!=`function`){for(let o in a.inputs)t[a.inputs[o]]=!0;let i=j5(a.directive);i!==null&&r.push(...i);continue}for(let i of a()){if(typeof i==`function`)continue;if(i.inputs)for(let s=0;s<i.inputs.length;s+=2){let c=i.inputs[s+1]||i.inputs[s];t[c]=!0}let o=j5(i.directive);o!==null&&r.push(...o)}}}return t}};function j5(e){return typeof e==`function`&&`ɵdir`in e?e.ɵdir.hostDirectives??null:null}function H5(e,n,t){if(!n.inputs||!Object.hasOwn(n.inputs,t))return;let[r,a]=n.inputs[t];if((a&Jr.SignalBased)!==0){let o=e[r][ye];return o.value===j1?void 0:o.value}return e[r]}function Yb(e,n,t){for(let a=n.directiveStart;a<n.directiveEnd;a++)if(e.data[a].controlDef){n.controlDirectiveIndex=a;break}if(n.controlDirectiveIndex===-1)return;let r=e.data[n.controlDirectiveIndex].controlDef;if(r.passThroughInput&&(n.inputs?.[r.passThroughInput]?.length??0)>1){n.flags|=4096;return}Zb(e,n)}function Zb(e,n){for(let t=n.directiveStart;t<n.directiveEnd;t++){let r=e.data[t];if(!(n.directiveToIndex&&!n.directiveToIndex.has(r.type))){if(V5(r,`value`)){n.flags|=1024,n.customControlIndex=t;return}if(V5(r,`checked`)){n.flags|=2048,n.customControlIndex=t;return}}}if(n.hostDirectiveInputs!==null&&n.hostDirectiveOutputs!==null&&n.directiveToIndex!==null){let t=(r,a)=>{let i=n.hostDirectiveInputs[r],o=n.hostDirectiveOutputs[r+`Change`];if(!i||!o)return!1;for(let s=0;s<i.length;s+=2){let c=i[s];for(let l=0;l<o.length;l+=2)if(c===o[l])for(let u of n.directiveToIndex.values()){if(!Array.isArray(u))continue;let[m,d,h]=u;if(c>=d&&c<=h)return n.flags|=a,n.customControlIndex=m,!0}}return!1};if(t(`value`,1024)||t(`checked`,2048))return}}function V5(e,n){return Kb(e,n)&&Xb(e,n+`Change`)}function Kb(e,n){return n in e.inputs}function Xb(e,n){return n in e.outputs}var h0=Symbol(`BINDING`);var V2=new y$1(``);function To$1(e,n,t){let r=t?e.styles:null,a=t?e.classes:null,i=0;if(n!==null)for(let o=0;o<n.length;o++){let s=n[o];if(typeof s==`number`)i=s;else if(i==1)a=Hi(a,s);else if(i==2){let c=s,l=n[++o];r=Hi(r,c+`: `+l+`;`)}}t?e.styles=r:e.stylesWithoutHost=r,t?e.classes=a:e.classesWithoutHost=a}function Lt$1(e,n=0){let t=w();if(t===null)return H$1(e,n);return Ef(ge$2(),t,we$1(e),n)}function Qb(){throw new Error(`invalid`)}function $7(e,n,t,r,a){let i=r===null?null:{"":-1},o=a(e,t);if(o!==null){let s=o,c=null,l=null;for(let f of o)if(f.resolveHostDirectives!==null){[s,c,l]=f.resolveHostDirectives(o);break}ty(e,n,t,s,i,c,l)}i!==null&&r!==null&&Jb(t,r,i)}function Jb(e,n,t){let r=e.localNames=[];for(let a=0;a<n.length;a+=2){let i=t[n[a+1]];if(i==null)throw new S(-301,!1);r.push(n[a],i)}}function ey(e,n,t){n.componentOffset=t,(e.components??=[]).push(n.index)}function ty(e,n,t,r,a,i,o){let s=r.length,c=null;for(let m=0;m<s;m++){let d=r[m];c===null&&Wt$3(d)&&(c=d,ey(e,t,m)),Xs(zo(t,n),e,d.type)}sy(t,e.data.length,s),c?.viewProvidersResolver&&c.viewProvidersResolver(c);for(let m=0;m<s;m++){let d=r[m];d.providersResolver&&d.providersResolver(d)}let l=!1,f=!1,u=g7(e,n,s,null);s>0&&(t.directiveToIndex=/* @__PURE__ */ new Map);for(let m=0;m<s;m++){let d=r[m];if(t.mergedAttrs=R1(t.mergedAttrs,d.hostAttrs),ry(e,t,n,u,d),oy(u,d,a),o!==null&&o.has(d)){let[g,b]=o.get(d);t.directiveToIndex.set(d.type,[u,g+t.directiveStart,b+t.directiveStart])}else(i===null||!i.has(d))&&t.directiveToIndex.set(d.type,u);d.contentQueries!==null&&(t.flags|=4),(d.hostBindings!==null||d.hostAttrs!==null||d.hostVars!==0)&&(t.flags|=64);let h=d.type.prototype;!l&&(h.ngOnChanges||h.ngOnInit||h.ngDoCheck)&&((e.preOrderHooks??=[]).push(t.index),l=!0),!f&&(h.ngOnChanges||h.ngDoCheck)&&((e.preOrderCheckHooks??=[]).push(t.index),f=!0),u++}ny(e,t,i)}function ny(e,n,t){for(let r=n.directiveStart;r<n.directiveEnd;r++){let a=e.data[r];if(t===null||!t.has(a))U5(0,n,a,r),U5(1,n,a,r),W5(n,r,!1);else{let i=t.get(a);$5(0,n,i,r),$5(1,n,i,r),W5(n,r,!0)}}}function U5(e,n,t,r){let a=e===0?t.inputs:t.outputs;for(let i in a)if(Object.hasOwn(a,i)){let o;e===0?(o=n.inputs??={},W7(n,i)):o=n.outputs??={},o[i]??=[],o[i].push(r)}}function $5(e,n,t,r){let a=e===0?t.inputs:t.outputs;for(let i in a)if(Object.hasOwn(a,i)){let o=a[i],s;e===0?(s=n.hostDirectiveInputs??={},W7(n,o)):s=n.hostDirectiveOutputs??={},s[o]??=[],s[o].push(r,i)}}function W7(e,n){n===`class`?e.flags|=8:n===`style`&&(e.flags|=16)}function W5(e,n,t){let{attrs:r,inputs:a,hostDirectiveInputs:i}=e;if(r===null||!t&&a===null||t&&i===null||Z0(e)){e.initialInputs??=[],e.initialInputs.push(null);return}let o=null,s=0;for(;s<r.length;){let c=r[s];if(c===0){s+=4;continue}else if(c===5){s+=2;continue}else if(typeof c==`number`)break;if(!t&&Object.hasOwn(a,c)){let l=a[c];for(let f of l)if(f===n){o??=[],o.push(c,r[s+1]);break}}else if(t&&Object.hasOwn(i,c)){let l=i[c];for(let f=0;f<l.length;f+=2)if(l[f]===n){o??=[],o.push(l[f+1],r[s+1]);break}}s+=2}e.initialInputs??=[],e.initialInputs.push(o)}function ry(e,n,t,r,a){e.data[r]=a;let o=new O2(a.factory||(a.factory=Rn$1(a.type,!0)),Wt$3(a),Lt$1,null);e.blueprint[r]=o,t[r]=o,ay(e,n,r,g7(e,t,a.hostVars,je),a)}function ay(e,n,t,r,a){let i=a.hostBindings;if(i){let o=e.hostBindingOpCodes;o===null&&(o=e.hostBindingOpCodes=[]);let s=~n.index;iy(o)!=s&&o.push(s),o.push(t,r,i)}}function iy(e){let n=e.length;for(;n>0;){let t=e[--n];if(typeof t==`number`&&t<0)return t}return 0}function oy(e,n,t){if(t){if(n.exportAs)for(let r=0;r<n.exportAs.length;r++)t[n.exportAs[r]]=e;Wt$3(n)&&(t[``]=e)}}function sy(e,n,t){e.flags|=1,e.directiveStart=n,e.directiveEnd=n+t,e.providerIndexes=n}function hc(e,n,t,r,a,i,o,s){let c=n[C],l=c.consts,u=$1(c,e,t,r,Qe(l,o));return i&&$7(c,n,u,Qe(l,s),a),u.mergedAttrs=R1(u.mergedAttrs,u.attrs),u.attrs!==null&&To$1(u,u.attrs,!1),u.mergedAttrs!==null&&To$1(u,u.mergedAttrs,!0),c.queries!==null&&c.queries.elementStart(c,u),u}function gc(e,n){Mf(e,n),gs(n)&&e.queries.elementEnd(n)}function cy(e,n,t,r,a,i){let o=n.consts,c=$1(n,e,t,r,Qe(o,a));if(c.mergedAttrs=R1(c.mergedAttrs,c.attrs),i!=null){let l=Qe(o,i);c.localNames=[];for(let f=0;f<l.length;f+=2)c.localNames.push(l[f],-1)}return c.attrs!==null&&To$1(c,c.attrs,!1),c.mergedAttrs!==null&&To$1(c,c.mergedAttrs,!0),n.queries!==null&&n.queries.elementStart(n,c),c}var jr=void 0;function ly(e){let n=Math.floor(Math.abs(e)),t=e.toString().replace(/^[^.]*\.?/,``).length;return n===1&&t===0?1:5}var fy=[`en`,[[`a`,`p`],[`AM`,`PM`]],[[`AM`,`PM`]],[[`S`,`M`,`T`,`W`,`T`,`F`,`S`],[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`],[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`]],jr,[[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]],jr,[[`B`,`A`],[`BC`,`AD`],[`Before Christ`,`Anno Domini`]],0,[6,0],[`M/d/yy`,`MMM d, y`,`MMMM d, y`,`EEEE, MMMM d, y`],[`h:mm a`,`h:mm:ss a`,`h:mm:ss a z`,`h:mm:ss a zzzz`],[`{1}, {0}`,jr,jr,jr],[`.`,`,`,`;`,`%`,`+`,`-`,`E`,`×`,`‰`,`∞`,`NaN`,`:`],[`#,##0.###`,`#,##0%`,`¤#,##0.00`,`#E0`],`USD`,`$`,`US Dollar`,{},`ltr`,ly];var Vr=Object.create(null);function vc(e,n,t){typeof n!=`string`&&(t=n,n=e[he$2.LocaleId]),n=n.toLowerCase().replace(/_/g,`-`),Vr[n]=e,t&&(Vr[n][he$2.ExtraData]=t)}function Je(e){let n=uy(e),t=G5(n);if(t)return t;let r=n.split(`-`)[0];if(t=G5(r),t)return t;if(r===`en`)return fy;throw new S(701,!1)}function G5(e){if(!(e in Vr)){let n=rt$2.ng&&rt$2.ng.common&&rt$2.ng.common.locales&&rt$2.ng.common.locales[e];return n!==void 0&&(Vr[e]=n),n}return Vr[e]}var he$2={LocaleId:0,DayPeriodsFormat:1,DayPeriodsStandalone:2,DaysFormat:3,DaysStandalone:4,MonthsFormat:5,MonthsStandalone:6,Eras:7,FirstDayOfWeek:8,WeekendRange:9,DateFormat:10,TimeFormat:11,DateTimeFormat:12,NumberSymbols:13,NumberFormats:14,CurrencyCode:15,CurrencySymbol:16,CurrencyName:17,Currencies:18,Directionality:19,PluralCase:20,ExtraData:21};function uy(e){return e.toLowerCase().replace(/_/g,`-`)}var bc=`en-US`;function dy(){return typeof $localize<`u`&&$localize.locale||bc}var ta=new y$1(``,{factory:()=>p(ta,{optional:!0,skipSelf:!0})||dy()});var G7=typeof ShadowRoot<`u`;var my=typeof Document<`u`;function py(e){return Object.keys(e).map(n=>{let[t,r,a]=e[n],i={propName:t,templateName:n,isSignal:(r&Jr.SignalBased)!==0};return a&&(i.transform=a),i})}function hy(e){return Object.keys(e).map(n=>({propName:e[n],templateName:n}))}function gy(e,n,t){let r=n instanceof De$1?n:n?.injector;return r&&e.getStandaloneInjector!==null&&(r=e.getStandaloneInjector(r)||r),r?new R2(t,r):t}function vy(e){let n=e.get(Ee$2,null);if(n===null)throw new S(407,!1);return{rendererFactory:n,sanitizer:e.get(P7,null),changeDetectionScheduler:e.get(Vt$2,null),ngReflect:!1,tracingService:e.get(Zt$1,null,{optional:!0}),locale:e.get(ta,bc)}}function by(e,n,t){let r=q7(e);return e7(n,r,r===`svg`?C2:r===`math`?Xi:t)}function yy(e){if((e&&`localName`in e&&typeof e.localName==`string`?e.localName:e?.tagName)?.toLowerCase()===`script`)throw new S(905,!1)}function q7(e){return(e.selectors[0][0]||`div`).toLowerCase()}var P1=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=py(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=hy(this.componentDef.outputs),this.cachedOutputs}constructor(n,t){this.componentDef=n,this.ngModule=t,this.componentType=n.type,this.selector=Rv(n.selectors),this.ngContentSelectors=n.ngContentSelectors??[],this.isBoundToModule=!!t}create(n,t,r,a,i,o,s,c){$(V.DynamicComponentStart);let l=_(null);try{let f=this.componentDef,u=gy(f,a||this.ngModule,n),m=vy(u),d=m.tracingService;return d&&d.componentCreate?d.componentCreate(F7(f),()=>this.createComponentRef(m,u,t,r,i,o,s,c)):this.createComponentRef(m,u,t,r,i,o,s,c)}finally{_(l)}}createComponentRef(n,t,r,a,i,o,s,c){let l=this.componentDef,f=My(a,l,o,i,c),u=n.rendererFactory.createRenderer(null,l),m=a?ib(u,a,l.encapsulation,t):by(l,u,s??null);yy(m);let d=t.get(V2,null),h=Cy(m,()=>t.get(k$1,null)??F0());d&&d.addHost(h);let g=o?.some(q5)||i?.some(x=>typeof x!=`function`&&x.bindings.some(q5)),b=ac(null,f,null,512|h7(l),null,null,n,u,t,null,Gf(m,t,!0));d&&G7&&h instanceof ShadowRoot&&kr(b,()=>{d.removeHost(h)}),b[X$1]=m,oo(b);let M=null;try{let x=hc(X$1,b,2,`#host`,()=>f.directiveRegistry,!0,0);a7(u,m,x),O1(m,b),Go(f,b,x),V0(f,x,b),gc(f,x),r!==void 0&&_y(x,this.ngContentSelectors,r),M=ot$2(x.index,b),b[me$1]=M[me$1],fc(f,b,null)}catch(x){throw M!==null&&e0(M),e0(b),x}finally{$(V.DynamicComponentEnd),so()}return new ko$1(this.componentType,b,!!g)}};function My(e,n,t,r,a){let i=e?[`ng-version`,`22.3.0`]:Ov(n.selectors[0]),o=null,s=null,c=0;if(t)for(let u of t)c+=u[h0].requiredVars,u.create&&(u.targetIdx=0,(o??=[]).push(u)),u.update&&(u.targetIdx=0,(s??=[]).push(u));if(r)for(let u=0;u<r.length;u++){let m=r[u];if(typeof m!=`function`)for(let d of m.bindings){c+=d[h0].requiredVars;let h=u+1;d.create&&(d.targetIdx=h,(o??=[]).push(d)),d.update&&(d.targetIdx=h,(s??=[]).push(d))}}let l=[n];if(r)for(let u of r){let d=y1(typeof u==`function`?u:u.type);l.push(d)}return rc(0,null,Sy(o,s),1,c,l,null,null,null,[i],null)}function Cy(e,n){let t=e.getRootNode?.();return my&&t instanceof Document?t.head:t&&G7&&t instanceof ShadowRoot?t:n().head}function Sy(e,n){return!e&&!n?null:t=>{if(t&1&&e)for(let r of e)r.create();if(t&2&&n)for(let r of n)r.update()}}function q5(e){let n=e[h0].kind;return n===`input`||n===`twoWay`}var ko$1=class extends O7{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(n,t,r){super(),this._rootLView=t,this._hasInputBindings=r,this._tNode=z1(t[C],X$1),this.location=H1(this._tNode,t),this.instance=ot$2(this._tNode.index,t)[me$1],this.hostView=this.changeDetectorRef=new Gn(t,void 0),this.componentType=n}setInput(n,t){this._hasInputBindings;let r=this._tNode;if(this.previousInputValues??=/* @__PURE__ */ new Map,this.previousInputValues.has(n)&&Object.is(this.previousInputValues.get(n),t))return;let a=this._rootLView;qo$1(r,a[C],a,n,t);this.previousInputValues.set(n,t);uc(ot$2(r.index,a),1)}get injector(){return new mn$1(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(n){this.hostView.onDestroy(n)}};function _y(e,n,t){let r=e.projection=[];for(let a=0;a<n.length;a++){let i=t[a];r.push(i!=null&&i.length?Array.from(i):null)}}var He=(()=>{class e{static __NG_ELEMENT_ID__=wy}return e})();function wy(){return Y7(ge$2(),w())}var g0=class e extends He{_lContainer;_hostTNode;_hostLView;constructor(n,t,r){super(),this._lContainer=n,this._hostTNode=t,this._hostLView=r}get element(){return H1(this._hostTNode,this._hostLView)}get injector(){return new mn$1(this._hostTNode,this._hostLView)}get parentInjector(){let n=A0(this._hostTNode,this._hostLView);if(_f(n)){let t=Lo(n,this._hostLView),r=xo(n),a=t[C].data[r+8];return new mn$1(a,t)}else return new mn$1(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(n){let t=Y5(this._lContainer);return t!==null&&t[n]||null}get length(){return this._lContainer.length-pe$2}createEmbeddedView(n,t,r){let a,i,o;typeof r==`number`?a=r:r!=null&&(a=r.index,i=r.injector,o=r.onError);let s=Eo(this._lContainer,n.ssrId),c=n.createEmbeddedViewImpl(t||{},i,s);return o&&(c._lView[x1]=o),this.insertImpl(c,a,B2(this._hostTNode,s)),c}createComponent(n,t,r,a,i,o,s){let c,l,f=t||{};c=f.index,r=f.injector,a=f.projectableNodes,i=f.environmentInjector||f.ngModuleRef,o=f.directives,s=f.bindings,l=f.onError;let u=new P1(cn$1(n)),m=r||this.parentInjector;if(!i&&u.ngModule==null){let x=this.parentInjector.get(De$1,null);x&&(i=x)}let d=cn$1(u.componentType??{}),h=Eo(this._lContainer,d?.id??null),g=h?.firstChild??null,b=u.create(m,a,g,i,o,s,this._getHostElementNamespace());return l&&(b.hostView._lView[x1]=l),this.insertImpl(b.hostView,c,B2(this._hostTNode,h)),b}_getHostElementNamespace(){if(this._hostTNode.type&2){let n=this._hostTNode.parent??this._hostLView[ze];return n!==null&&n.type&2&&typeof n.value==`string`&&n.value.toLowerCase()===`foreignobject`?null:n?.namespace??null}return this._hostTNode.namespace}insert(n,t){return this.insertImpl(n,t,!0)}insertImpl(n,t,r){let a=n._lView;if(B8(a)){let s=this.indexOf(n);if(s!==-1)this.detach(s);else{let c=a[de$1],l=new e(c,c[ze],c[de$1]);l.detach(l.indexOf(n))}}let i=this._adjustIndex(t),o=this._lContainer;return U1(o,a,i,r),n.attachToViewContainerRef(),ls(js(o),i,n),n}move(n,t){return this.insert(n,t)}indexOf(n){let t=Y5(this._lContainer);return t!==null?t.indexOf(n):-1}remove(n){let t=this._adjustIndex(n,-1),r=qr(this._lContainer,t);r&&(Dr(js(this._lContainer),t),$o(r[C],r))}detach(n){let t=this._adjustIndex(n,-1),r=qr(this._lContainer,t);return r&&Dr(js(this._lContainer),t)!=null?new Gn(r):null}_adjustIndex(n,t=0){return n??this.length+t}};function Y5(e){return e[Ir]}function js(e){return e[Ir]||(e[Ir]=[])}function Y7(e,n){let t,r=n[e.index];return it$2(r)?t=r:(t=T7(r,n,null,e),n[e.index]=t,ic(n,t)),Ly(t,n,e,r),new g0(t,e,n)}function xy(e,n){let t=e[te],r=t.createComment(``),a=We$1(n,e);return A2(t,t.parentNode(a),r,t.nextSibling(a),!1),r}var Ly=zy;var Dy=()=>!1;function Z7(e,n,t){return Dy(e,n,t)}function zy(e,n,t,r){if(e[D2])return;let a;t.type&8?a=Te$1(r):a=xy(n,t),e[D2]=a}var v0=class e{queryList;matches=null;constructor(n){this.queryList=n}clone(){return new e(this.queryList)}setDirty(){this.queryList.setDirty()}};var b0=class e{queries;constructor(n=[]){this.queries=n}createEmbeddedView(n){let t=n.queries;if(t!==null){let r=n.contentQueries!==null?n.contentQueries[0]:t.length,a=[];for(let i=0;i<r;i++){let o=t.getByIndex(i),s=this.queries[o.indexInDeclarationView];a.push(s.clone())}return new e(a)}return null}insertView(n){this.dirtyQueriesWithMatches(n)}detachView(n){this.dirtyQueriesWithMatches(n)}finishViewCreation(n){this.dirtyQueriesWithMatches(n)}dirtyQueriesWithMatches(n){for(let t=0;t<this.queries.length;t++)Mc(n,t).matches!==null&&this.queries[t].setDirty()}};var Ao=class{flags;read;predicate;constructor(n,t,r=null){this.flags=t,this.read=r,typeof n==`string`?this.predicate=ky(n):this.predicate=n}};var y0=class e{queries;constructor(n=[]){this.queries=n}elementStart(n,t){for(let r=0;r<this.queries.length;r++)this.queries[r].elementStart(n,t)}elementEnd(n){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(n)}embeddedTView(n){let t=null;for(let r=0;r<this.length;r++){let a=t!==null?t.length:0,i=this.getByIndex(r).embeddedTView(n,a);i&&(i.indexInDeclarationView=r,t!==null?t.push(i):t=[i])}return t!==null?new e(t):null}template(n,t){for(let r=0;r<this.queries.length;r++)this.queries[r].template(n,t)}getByIndex(n){return this.queries[n]}get length(){return this.queries.length}track(n){this.queries.push(n)}};var M0=class e{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(n,t=-1){this.metadata=n,this._declarationNodeIndex=t}elementStart(n,t){this.isApplyingToNode(t)&&this.matchTNode(n,t)}elementEnd(n){this._declarationNodeIndex===n.index&&(this._appliesToNextNode=!1)}template(n,t){this.elementStart(n,t)}embeddedTView(n,t){return this.isApplyingToNode(n)?(this.crossesNgTemplate=!0,this.addMatch(-n.index,t),new e(this.metadata)):null}isApplyingToNode(n){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,r=n.parent;for(;r!==null&&r.type&8&&r.index!==t;)r=r.parent;return t===(r!==null?r.index:-1)}return this._appliesToNextNode}matchTNode(n,t){let r=this.metadata.predicate;if(Array.isArray(r))for(let a=0;a<r.length;a++){let i=r[a];this.matchTNodeWithReadOption(n,t,Ey(t,i)),this.matchTNodeWithReadOption(n,t,Co(t,n,i,!1,!1))}else r===st$2?t.type&4&&this.matchTNodeWithReadOption(n,t,-1):this.matchTNodeWithReadOption(n,t,Co(t,n,r,!1,!1))}matchTNodeWithReadOption(n,t,r){if(r!==null){let a=this.metadata.read;if(a!==null)if(a===U||a===He||a===j||a===st$2&&t.type&4)this.addMatch(t.index,-2);else{let i=Co(t,n,a,!1,!1);i!==null&&this.addMatch(t.index,i)}else this.addMatch(t.index,r)}}addMatch(n,t){this.matches===null?this.matches=[n,t]:this.matches.push(n,t)}};function Ey(e,n){let t=e.localNames;if(t!==null){for(let r=0;r<t.length;r+=2)if(t[r]===n)return t[r+1]}return null}function Ny(e,n){return e.type&11?H1(e,n):e.type&4?Yo(e,n):null}function Iy(e,n,t,r){return t===-1?Ny(n,e):t===-2?Ty(e,n,r):$r(e,e[C],t,n)}function Ty(e,n,t){if(t===U)return H1(n,e);if(t===st$2)return Yo(n,e);if(t===He)return Y7(n,e);if(t===j)return new mn$1(n,e)}function K7(e,n,t,r){let a=n[Ut$2].queries[r];if(a.matches===null){let i=e.data,o=t.matches,s=[];for(let c=0;o!==null&&c<o.length;c+=2){let l=o[c];if(l<0)s.push(null);else{let f=i[l];s.push(Iy(n,f,o[c+1],t.metadata.read))}}a.matches=s}return a.matches}function C0(e,n,t,r){let a=e.queries.getByIndex(t),i=a.matches;if(i!==null){let o=K7(e,n,a,t);for(let s=0;s<i.length;s+=2){let c=i[s];if(c>0)r.push(o[s/2]);else{let l=i[s+1],f=n[-c];for(let u=pe$2;u<f.length;u++){let m=f[u];m[Bn$1]===m[de$1]&&C0(m[C],m,l,r)}if(f[z2]!==null){let u=f[z2];for(let m=0;m<u.length;m++){let d=u[m];C0(d[C],d,l,r)}}}}}return r}function yc(e,n){return e[Ut$2].queries[n].queryList}function X7(e,n,t){let r=new P2((t&4)===4);return H8(e,n,r,r.destroy),(n[Ut$2]??=new b0).queries.push(new v0(r))-1}function Q7(e,n,t){let r=Q$1();return r.firstCreatePass&&(eu(r,new Ao(e,n,t),-1),(n&2)===2&&(r.staticViewQueries=!0)),X7(r,w(),n)}function J7(e,n,t,r){let a=Q$1();if(a.firstCreatePass){let i=ge$2();eu(a,new Ao(n,t,r),i.index),Ay(a,e),(t&2)===2&&(a.staticContentQueries=!0)}return X7(a,w(),t)}function ky(e){return e.split(`,`).map(n=>n.trim())}function eu(e,n,t){e.queries===null&&(e.queries=new y0),e.queries.track(new M0(n,t))}function Ay(e,n){let t=e.contentQueries||(e.contentQueries=[]);n!==(t.length?t[t.length-1]:-1)&&t.push(e.queries.length-1,n)}function Mc(e,n){return e.queries.getByIndex(n)}function tu(e,n){let t=e[C],r=Mc(t,n);return r.crossesNgTemplate?C0(t,e,n,[]):K7(t,e,r,n)}function Cc(e,n,t){let r,a=yr(()=>{r._dirtyCounter();let i=Ry(r,e);if(n&&i===void 0)throw new S(-951,!1);return i});return r=a[ye],r._dirtyCounter=ve$2(0),r._flatValue=void 0,a}function Sc(e){return Cc(!0,!1,e)}function _c(e){return Cc(!0,!0,e)}function nu(e){return Cc(!1,!1,e)}function ru(e,n){let t=e[ye];t._lView=w(),t._queryIndex=n,t._queryList=yc(t._lView,n),t._queryList.onDirty(()=>t._dirtyCounter.update(r=>r+1))}function Ry(e,n){let t=e._lView,r=e._queryIndex;if(t===void 0||r===void 0||t[N]&4)return n?void 0:Ae$1;let a=yc(t,r),i=tu(t,r);return a.reset(i,kf),n?a.first:a._changesDetected||e._flatValue===void 0?e._flatValue=a.toArray():e._flatValue}function na$1(e){return!!e&&typeof e.then==`function`}function Zo(e){return!!e&&typeof e.subscribe==`function`}var qn$2=class{};var Yr=class extends qn$2{injector;instance=null;constructor(n){super();let t=new M2([...n.providers,{provide:qn$2,useValue:this}],n.parent||S1(),n.debugName,/* @__PURE__ */ new Set([`environment`]));this.injector=t,n.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(n){this.injector.onDestroy(n)}};function wc(e,n,t=null){return new Yr({providers:e,parent:n,debugName:t,runEnvironmentInitializers:!0}).injector}var Oy=(()=>{class e{_injector;cachedInjectors=/* @__PURE__ */ new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let r=Yi(!1,t.type),a=r.length>0?wc([r],this._injector,``):null;this.cachedInjectors.set(t,a)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static ɵprov=P$1({token:e,providedIn:`environment`,factory:()=>new e(H$1(De$1))})}return e})();function Se$1(e){return Kr(()=>{let n=au(e),t=Z$1(L({},n),{decls:e.decls,vars:e.vars,template:e.template,consts:e.consts||null,ngContentSelectors:e.ngContentSelectors,onPush:e.changeDetection!==O0.Eager,directiveDefs:null,pipeDefs:null,dependencies:n.standalone&&e.dependencies||null,getStandaloneInjector:n.standalone?a=>a.get(Oy).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,data:e.data||{},encapsulation:e.encapsulation||wt$1.Emulated,styles:e.styles||Ae$1,_:null,schemas:e.schemas||null,tView:null,id:``});n.standalone&&xt$1(`NgStandalone`),iu(t);let r=e.dependencies;return t.directiveDefs=Z5(r,Py),t.pipeDefs=Z5(r,is),t.id=jy(t),t})}function Py(e){return cn$1(e)||y1(e)}function se$1(e){return Kr(()=>({type:e.type,bootstrap:e.bootstrap||Ae$1,declarations:e.declarations||Ae$1,imports:e.imports||Ae$1,exports:e.exports||Ae$1,transitiveCompileScopes:null,schemas:e.schemas||null,id:e.id||null}))}function Fy(e,n){if(e==null)return Pn;let t={};for(let r in e)if(Object.hasOwn(e,r)){let a=e[r],i,o,s,c;Array.isArray(a)?(s=a[0],i=a[1],o=a[2]??i,c=a[3]||null):(i=a,o=a,s=Jr.None,c=null),t[i]=[r,s,c],n[i]=o}return t}function By(e){if(e==null)return Pn;let n={};for(let t in e)Object.hasOwn(e,t)&&(n[e[t]]=t);return n}function J$1(e){return Kr(()=>{let n=au(e);return iu(n),n})}function Yn$2(e){return{type:e.type,name:e.name,factory:null,pure:e.pure!==!1,standalone:e.standalone??!0,onDestroy:e.type.prototype.ngOnDestroy||null}}function au(e){let n={};return{type:e.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:e.hostBindings||null,hostVars:e.hostVars||0,hostAttrs:e.hostAttrs||null,contentQueries:e.contentQueries||null,declaredInputs:n,inputConfig:e.inputs||Pn,exportAs:e.exportAs||null,standalone:e.standalone??!0,selectors:e.selectors||Ae$1,viewQuery:e.viewQuery||null,features:e.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:Fy(e.inputs,n),outputs:By(e.outputs),debugInfo:null}}function iu(e){e.features?.forEach(n=>n(e))}function Z5(e,n){return e?()=>{let t=typeof e==`function`?e():e,r=[];for(let a of t){let i=n(a);i!==null&&r.push(i)}return r}:null}function jy(e){let n=0,t=typeof e.consts==`function`?``:e.consts,r=[e.selectors,e.ngContentSelectors,e.hostVars,e.hostAttrs,t,e.vars,e.decls,e.encapsulation,e.standalone,e.exportAs,JSON.stringify(e.inputs),JSON.stringify(e.outputs),Object.getOwnPropertyNames(e.type.prototype),!!e.contentQueries,!!e.viewQuery];for(let i of r.join(`|`))n=Math.imul(31,n)+i.charCodeAt(0)<<0;return n+=2147483648,`c`+n}var ou=new y$1(``);var xc=(()=>{class e{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,r)=>{this.resolve=t,this.reject=r});appInits=p(ou,{optional:!0})??[];injector=p(j);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let a of this.appInits){let i=Zi(this.injector,a);if(na$1(i))t.push(i);else if(Zo(i)){let o=new Promise((s,c)=>{i.subscribe({complete:s,error:c})});t.push(o)}}let r=()=>{this.done=!0,this.resolve()};Promise.all(t).then(()=>{r()}).catch(a=>{this.reject(a)}),t.length===0&&r(),this.initialized=!0}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();function Hy(e){return n=>{n.controlDef={create:(t,r)=>{t?.ɵngControlCreate(r)},update:(t,r)=>{t?.ɵngControlUpdate?.(r)},passThroughInput:e}}}function Vy(e){let n=t=>{let r=Array.isArray(e);t.hostDirectives===null?(t.resolveHostDirectives=Uy,t.hostDirectives=r?e.map(S0):[e]):r?t.hostDirectives.unshift(...e.map(S0)):t.hostDirectives.unshift(e)};return n.ngInherit=!0,n}function Uy(e){let n=[],t=!1,r=null,a=null;for(let i=0;i<e.length;i++){let o=e[i];if(o.hostDirectives!==null){let s=n.length;r??=/* @__PURE__ */ new Map,a??=/* @__PURE__ */ new Map,su(o,n,r,e),a.set(o,[s,n.length-1])}i===0&&Wt$3(o)&&(t=!0,n.push(o))}for(let i=t?1:0;i<e.length;i++)n.push(e[i]);return r!==null&&r.forEach((i,o)=>{$y(o.declaredInputs,i.inputs)}),[n,r,a]}function su(e,n,t,r){if(e.hostDirectives!==null)for(let a of e.hostDirectives)if(typeof a==`function`){let i=a();for(let o of i)K5(S0(o),n,t,r)}else K5(a,n,t,r)}function K5(e,n,t,r){let a=y1(e.directive);if(su(a,n,t,r),t.has(a)){let i=t.get(a);X5(i,e.inputs,`input`),X5(i,e.outputs,`output`)}else r.includes(a)||(t.set(a,e),n.push(a))}function X5(e,n,t){let r=t===`input`?e.inputs:e.outputs;Object.keys(n).forEach(a=>{let i=n[a];(!Object.hasOwn(r,a)||r[a]===i)&&(r[a]=i)})}function S0(e){return typeof e==`function`?{directive:we$1(e),inputs:{},outputs:{}}:{directive:we$1(e.directive),inputs:Q5(e.inputs),outputs:Q5(e.outputs)}}function Q5(e){let n={};if(e!==void 0&&e.length>0)for(let t=0;t<e.length;t+=2)n[e[t]]=e[t+1];return n}function $y(e,n){for(let t in n)if(Object.hasOwn(n,t)){let r=n[t];e[r]=e[t]}}function Wy(e){return Object.getPrototypeOf(e.prototype).constructor}function Dt(e){let n=Wy(e.type),t=!0,r=[e];for(;n&&n!==Function.prototype&&n!==Object.prototype;){let a,i=Object.hasOwn(n,xr)?n[xr]:void 0,o=Object.hasOwn(n,Lr)?n[Lr]:void 0;if(Wt$3(e))a=i??o;else{if(i&&e.selectors&&e.selectors.length>0)throw new S(903,!1);a=i??o}if(a){if(t){r.push(a);let c=e;c.inputs=Hs(e.inputs),c.declaredInputs=Hs(e.declaredInputs),c.outputs=Hs(e.outputs);let l=a.hostBindings;l&&Ky(e,l);let f=a.viewQuery,u=a.contentQueries;f&&Yy(e,f),u&&Zy(e,u),Gy(e,a),S8(e.outputs,a.outputs);let m=a.data?.animation;if(m){let d=e.data??={};d.animation=(d.animation||[]).concat(m)}}let s=a.features;if(s)for(let c=0;c<s.length;c++){let l=s[c];l&&l.ngInherit&&l(e),l===Dt&&(t=!1)}}n=Object.getPrototypeOf(n)}qy(r)}function Gy(e,n){for(let t in n.inputs){if(!Object.hasOwn(n.inputs,t)||Object.hasOwn(e.inputs,t))continue;let r=n.inputs[t];r!==void 0&&(e.inputs[t]=r,e.declaredInputs[t]=n.declaredInputs[t])}}function qy(e){let n=0,t=null;for(let r=e.length-1;r>=0;r--){let a=e[r];a.hostVars=n+=a.hostVars,a.hostAttrs=R1(a.hostAttrs,t=R1(t,a.hostAttrs))}}function Hs(e){return e===Pn?{}:e===Ae$1?[]:e}function Yy(e,n){let t=e.viewQuery;t?e.viewQuery=(r,a)=>{n(r,a),t(r,a)}:e.viewQuery=n}function Zy(e,n){let t=e.contentQueries;t?e.contentQueries=(r,a,i)=>{n(r,a,i),t(r,a,i)}:e.contentQueries=n}function Ky(e,n){let t=e.hostBindings;t?e.hostBindings=(r,a)=>{n(r,a),t(r,a)}:e.hostBindings=n}function cu(e,n,t,r,a,i,o,s){if(t.firstCreatePass){e.mergedAttrs=R1(e.mergedAttrs,e.attrs);let f=e.tView=rc(2,e,a,i,o,t.directiveRegistry,t.pipeRegistry,null,t.schemas,t.consts,null);t.queries!==null&&(t.queries.template(t,e),f.queries=t.queries.embeddedTView(e))}s&&(e.flags|=s),E1(e,!1);let c=Qy(t,n,e,r);co()&&tc(t,n,c,e),O1(c,n);let l=T7(c,n,c,e);n[r+X$1]=l,ic(n,l),Z7(l,e,n)}function Xy(e,n,t,r,a,i,o,s,c,l,f){let u=t+X$1,m;return n.firstCreatePass?(m=$1(n,u,4,o||null,s||null),no()&&$7(n,e,m,Qe(n.consts,l),oc),Mf(n,m)):m=n.data[u],cu(m,e,n,t,r,a,i,c),L1(m)&&Go(n,e,m),l!=null&&ea$1(e,m,f),m}function j2(e,n,t,r,a,i,o,s,c,l,f){let u=t+X$1,m;if(n.firstCreatePass){if(m=$1(n,u,4,o||null,s||null),l!=null){let d=Qe(n.consts,l);m.localNames=[];for(let h=0;h<d.length;h+=2)m.localNames.push(d[h],-1)}}else m=n.data[u];return cu(m,e,n,t,r,a,i,c),l!=null&&ea$1(e,m,f),m}function lu(e,n,t,r,a,i,o,s){let c=w(),l=Q$1();return Xy(c,l,e,n,t,r,a,Qe(l.consts,i),void 0,o,s),lu}function fu(e,n,t,r,a,i,o,s){let c=w(),l=Q$1();return j2(c,l,e,n,t,r,a,Qe(l.consts,i),void 0,o,s),fu}var Qy=Jy;function Jy(e,n,t,r){return Or(!0),n[te].createComment(``)}var Ge=(function(e){return e[e.NOT_STARTED=0]=`NOT_STARTED`,e[e.IN_PROGRESS=1]=`IN_PROGRESS`,e[e.COMPLETE=2]=`COMPLETE`,e[e.FAILED=3]=`FAILED`,e})(Ge||{});var J5=0;var eM=1;var Ce$1=(function(e){return e[e.Placeholder=0]=`Placeholder`,e[e.Loading=1]=`Loading`,e[e.Complete=2]=`Complete`,e[e.Error=3]=`Error`,e})(Ce$1||{});var uu=(function(e){return e[e.Initial=-1]=`Initial`,e})(uu||{});var tM=0;var Ko=1;var nM=4;var rM=5;var aM=6;var iM=7;var Vs=8;var oM=9;var Lc=(function(e){return e[e.Manual=0]=`Manual`,e[e.Playthrough=1]=`Playthrough`,e})(Lc||{});function du(e,n,t){let r=pu(e);n[r]===null&&(n[r]=[]),n[r].push(t)}function _o(e,n){let t=pu(e),r=n[t];if(r!==null){for(let a of r)a();n[t]=null}}function mu(e){_o(1,e),_o(0,e),_o(2,e)}function pu(e){let n=nM;return e===1?n=rM:e===2&&(n=oM),n}function Xo$1(e){return e+1}function W1(e,n){e[C];return e[Xo$1(n.index)]}function sM(e,n,t){e[C];let a=Xo$1(n);e[a]=t}function G1(e,n){let t=Xo$1(n.index);return e.data[t]}function cM(e,n,t){let r=Xo$1(n);e.data[r]=t}function lM(e,n,t){let r=n[C],a=G1(r,t);switch(e){case Ce$1.Complete:return a.primaryTmplIndex;case Ce$1.Loading:return a.loadingTmplIndex;case Ce$1.Error:return a.errorTmplIndex;case Ce$1.Placeholder:return a.placeholderTmplIndex;default:return null}}function ef(e,n){return n===Ce$1.Placeholder?e.placeholderBlockConfig?.[J5]??null:n===Ce$1.Loading?e.loadingBlockConfig?.[J5]??null:null}function fM(e){return e.loadingBlockConfig?.[eM]??null}function tf(e,n){if(!e||e.length===0)return n;let t=new Set(e);for(let r of n)t.add(r);return e.length===t.size?e:Array.from(t)}function uM(e,n){return z1(e,n.primaryTmplIndex+X$1)}var dM=(()=>{class e{cachedInjectors=/* @__PURE__ */ new Map;getOrCreateInjector(t,r,a,i){if(!this.cachedInjectors.has(t)){let o=a.length>0?wc(a,r,i):null;this.cachedInjectors.set(t,o)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static ɵprov=P$1({token:e,providedIn:`environment`,factory:()=>new e})}return e})();var hu=new y$1(``);function Us(e,n,t){return e.get(dM).getOrCreateInjector(n,e,t,``)}function mM(e,n,t){if(e instanceof R2){let a=e.injector,i=e.parentInjector;return new R2(a,Us(i,n,t))}let r=e.get(De$1);if(r!==e)return new R2(e,Us(r,n,t));return Us(e,n,t)}function Wn$2(e,n,t,r=!1){let a=t[de$1],i=a[C];if(Hn$1(a))return;let o=W1(a,n),s=o[Ko],c=o[iM];if(!(c!==null&&e<c)&&nf(s,e)&&nf(o[tM]??-1,e)){let l=G1(i,n),u=!r&&(fM(l)!==null||ef(l,Ce$1.Loading)!==null||ef(l,Ce$1.Placeholder))?vM:hM;try{u(e,o,t,n,a)}catch(m){lc(a,m)}}}function pM(e,n){let t=e[jn]?.findIndex(a=>a.data[j0]===n[Ko])??-1;return{dehydratedView:t>-1?e[jn][t]:null,dehydratedViewIx:t}}function hM(e,n,t,r,a){$(V.DeferBlockStateStart);let i=lM(e,a,r);if(i!==null){n[Ko]=e;let o=a[C],c=z1(o,i+X$1),l=0;dc(t,l);let f;if(e===Ce$1.Complete){let h=G1(o,r),g=h.providers;g&&g.length>0&&(f=mM(a[Be],h,g))}let{dehydratedView:u,dehydratedViewIx:m}=pM(t,n),d=V1(a,c,null,{injector:f,dehydratedView:u});if(U1(t,d,l,B2(c,u)),eo(d),m>-1&&t[jn]?.splice(m,1),(e===Ce$1.Complete||e===Ce$1.Error)&&Array.isArray(n[Vs])){for(let h of n[Vs])h();n[Vs]=null}}$(V.DeferBlockStateEnd)}function nf(e,n){return e<n}function gM(e,n){let t=e[n.index];Wn$2(Ce$1.Placeholder,n,t)}function rf(e,n,t){e.loadingPromise.then(()=>{e.loadingState===Ge.COMPLETE?Wn$2(Ce$1.Complete,n,t):e.loadingState===Ge.FAILED&&Wn$2(Ce$1.Error,n,t)})}var vM=null;function gu(e,n){return n[Be].get(hu,null,{optional:!0})?.behavior!==Lc.Manual}var Dc=new y$1(``);var zc=new y$1(``);function vu(){A3(e=>{throw new S(-600,``)})}var bM=10;var zt$1=(()=>{class e{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=p(fn$1);afterRenderManager=p(Uo);zonelessEnabled=p(Fr);rootEffectScheduler=p(po);dirtyFlags=0;tracingSnapshot=null;allTestViews=/* @__PURE__ */ new Set;autoDetectTestViews=/* @__PURE__ */ new Set;includeAllTestViews=!1;afterTick=new E;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=p(I2);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(ue$3(t=>!t))}constructor(){p(Zt$1,{optional:!0})}whenStable(){let t;return new Promise(r=>{t=this.isStable.subscribe({next:a=>{a&&r()}})}).finally(()=>{t.unsubscribe()})}_injector=p(De$1);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,r){return this.bootstrapImpl(t,r)}bootstrapImpl(t,r,a=j.NULL){return this._injector.get(A).run(()=>{if($(V.BootstrapComponentStart),!this._injector.get(xc).done)throw new S(405,``);let s=cn$1(t),c=this._injector.get(qn$2),l=new P1(s,c);this.componentTypes.push(t);let{hostElement:f,directives:u,bindings:m}=yM(r),d=f||l.selector,h=l.create(a,[],d,c.injector,u,m),g=h.location.nativeElement,b=h.injector.get(Dc,null);return b?.registerApplication(g),h.onDestroy(()=>{this.detachView(h.hostView),Ur(this.components,h),b?.unregisterApplication(g)}),this._loadComponent(h),$(V.BootstrapComponentEnd,h),h})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){$(V.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(Vo.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw $(V.ChangeDetectionEnd),new S(101,!1);let t=_(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,_(t),this.afterTick.next(),$(V.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Ee$2,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<bM;){$(V.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{$(V.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let t=!1;if(this.dirtyFlags&7){let r=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:a}of this.allViews){if(!r&&!Tr(a))continue;D7(a,r&&!this.zonelessEnabled?0:1),t=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}t||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>Tr(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let r=t;this._views.push(r),r.attachToAppRef(this)}detachView(t){let r=t;Ur(this._views,r),r.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView);try{this.tick()}catch(a){this.internalErrorHandler(a)}this.components.push(t),this._injector.get(zc,[]).forEach(a=>a(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(t){return this._destroyListeners.push(t),()=>Ur(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new S(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();function yM(e){return e===void 0||typeof e==`string`||e instanceof Element?{hostElement:e}:e}function Ur(e,n){let t=e.indexOf(n);t>-1&&e.splice(t,1)}function MM(e,n,t){let r=n.get(SM),a=()=>r.remove(e);return r.add(e,t),a}function CM(e){return(n,t)=>MM(n,t,e)}var SM=(()=>{class e{buckets=/* @__PURE__ */ new Map;callbackBucket=/* @__PURE__ */ new Map;applicationRef=p(zt$1);ngZone=p(A);idleService=p(Tf);add(t,r){let a=af(r);this.callbackBucket.set(t,a);let i=this.buckets.get(a);i??(i={idleId:null,queue:/* @__PURE__ */ new Set},this.buckets.set(a,i)),i.queue.add(t),this.scheduleBucket(i,r)}remove(t){let r=this.callbackBucket.get(t);if(r===void 0)return;this.callbackBucket.delete(t);let a=this.buckets.get(r);a&&(a.queue.delete(t),a.queue.size===0&&(this.cancelBucket(a),this.buckets.delete(r)))}scheduleBucket(t,r){if(t.idleId!==null)return;let a=af(r),i=o=>{for(let s of t.queue)try{s(),this.applicationRef._tick()}finally{if(t.queue.delete(s),this.callbackBucket.delete(s),o&&o.timeRemaining()===0&&!o.didTimeout)break}t.idleId=null,t.queue.size>0?this.scheduleBucket(t,r):this.buckets.get(a)===t&&this.buckets.delete(a)};t.idleId=this.idleService.requestOnIdle(o=>this.ngZone.run(()=>i(o)),r)}cancelBucket(t){t.idleId!==null&&(this.idleService.cancelOnIdle(t.idleId),t.idleId=null)}ngOnDestroy(){for(let t of this.buckets.values())this.cancelBucket(t);this.buckets.clear(),this.callbackBucket.clear()}static ɵprov=P$1({token:e,providedIn:`root`,factory:()=>new e})}return e})();function af(e){return!e||e.timeout==null?``:`${e.timeout}`}function _M(e){let n=w(),t=ge$2();if(gM(n,t),!gu(0,n))return;let r=n[Be];du(0,W1(n,t),e(()=>wM(0,n,t),r))}function bu(e,n,t){let r=n[Be],a=n[C];if(e.loadingState!==Ge.NOT_STARTED)return e.loadingPromise??Promise.resolve();let i=W1(n,t),o=uM(a,e);e.loadingState=Ge.IN_PROGRESS,_o(1,i);let s=e.dependencyResolverFn,c=r.get(Br).add();return s?(e.loadingPromise=Promise.allSettled(s()).then(l=>{let f=!1,m=[],d=[];for(let h=0;h<l.length;h++){let g=l[h];if(g.status===`fulfilled`){let b=g.value,M=cn$1(b)||y1(b);if(M)m.push(M);else{let x=is(b);x&&d.push(x)}}else{f=!0,g.reason instanceof Error?g.reason:new Error(String(g.reason));break}}if(f){if(e.loadingState=Ge.FAILED,e.errorTmplIndex===null)lc(n,new S(-750,``))}else{e.loadingState=Ge.COMPLETE;let h=o.tView;if(m.length>0){h.directiveRegistry=tf(h.directiveRegistry,m);e.providers=Yi(!1,...m.map(M=>M.type))}d.length>0&&(h.pipeRegistry=tf(h.pipeRegistry,d))}}),e.loadingPromise.finally(()=>{e.loadingPromise=null,c()})):(e.loadingPromise=Promise.resolve().then(()=>{e.loadingPromise=null,e.loadingState=Ge.COMPLETE,c()}),e.loadingPromise)}function wM(e,n,t){let r=n[C],a=n[t.index];if(!gu(e,n))return;let i=W1(n,t),o=G1(r,t);switch(mu(i),o.loadingState){case Ge.NOT_STARTED:Wn$2(Ce$1.Loading,t,a),bu(o,n,t),o.loadingState===Ge.IN_PROGRESS&&rf(o,t,a);break;case Ge.IN_PROGRESS:Wn$2(Ce$1.Loading,t,a),rf(o,t,a);break;case Ge.COMPLETE:Wn$2(Ce$1.Complete,t,a);break;case Ge.FAILED:Wn$2(Ce$1.Error,t,a)}}function xM(e,n,t){return e===0?of(n,t):e===2?!of(n,t):!0}function LM(e){return e!=null&&(e&1)===1}function of(e,n){let t=e[Be],r=G1(e[C],n),a=H0(t),i=LM(r.flags),s=W1(e,n)[aM]!==null;return!(i&&s&&a)}function DM(e,n,t,r,a,i,o,s,c,l){let f=w(),u=Q$1(),m=e+X$1,d=j2(f,u,e,null,0,0),h=f[Be],g=H0(h);if(u.firstCreatePass){xt$1(`NgDefer`);let Jt={primaryTmplIndex:n,loadingTmplIndex:r??null,placeholderTmplIndex:a??null,errorTmplIndex:i??null,placeholderBlockConfig:null,loadingBlockConfig:null,dependencyResolverFn:t??null,loadingState:Ge.NOT_STARTED,loadingPromise:null,providers:null,hydrateTriggers:null,debug:null,flags:l??0};c?.(u,Jt,s,o),cM(u,m,Jt)}let b=f[m];Z7(b,d,f);let M=null,x=null;if(b[jn]?.length>0){let Jt=b[jn][0].data;x=Jt[B0]??null,M=Jt[j0]}let fe=[null,uu.Initial,null,null,null,null,x,M,null,null];sM(f,m,fe);let Ot=null;x!==null&&g&&(Ot=h.get(Wf),Ot.add(x,{lView:f,tNode:d,lContainer:b}));let tt=()=>{mu(fe),x!==null&&Ot?.cleanup([x])};du(0,fe,()=>Ms(f,tt)),kr(f,tt)}function zM(e){xM(0,w(),ge$2())&&_M(CM({timeout:e}))}function yu(e,n){let t=w();if(ct$1(t,Vn$3(),n)){let a=Q$1(),i=N2();if(qo$1(i,a,t,e,n))$t$2(i)&&C7(t,i.index);else{let s=We$1(i,t);r7(t[te],s,null,i.value,e,n,null)}}return yu}function U2(e,n,t,r){let a=w();if(ct$1(a,Vn$3(),n)){Q$1();mb(N2(),a,e,n,t,r)}return U2}var _0=class{destroy(n){}updateValue(n,t){}swap(n,t){let r=Math.min(n,t),a=Math.max(n,t),i=this.detach(a);if(a-r>1){let o=this.detach(r);this.attach(r,i),this.attach(a,o)}else this.attach(r,i)}move(n,t){this.attach(t,this.detach(n))}};function $s(e,n,t,r,a){return e===t&&Object.is(n,r)?1:Object.is(a(e,n),a(t,r))?-1:0}function EM(e,n,t,r){let a,i,o=0,s=e.length-1;if(Array.isArray(n)){_(r);let l=n.length-1;for(_(null);o<=s&&o<=l;){let f=e.at(o),u=n[o],m=$s(o,f,o,u,t);if(m!==0){m<0&&e.updateValue(o,u),o++;continue}let d=e.at(s),h=n[l],g=$s(s,d,l,h,t);if(g!==0){g<0&&e.updateValue(s,h),s--,l--;continue}let b=t(o,f),M=t(s,d),x=t(o,u);if(Object.is(x,M)){let fe=t(l,h);Object.is(fe,b)?(e.swap(o,s),e.updateValue(s,h),l--,s--):e.move(s,o),e.updateValue(o,u),o++;continue}if(a??=new Ro,i??=cf(e,o,s,t),w0(e,a,o,x))e.updateValue(o,u),o++,s++;else if(i.has(x))a.set(b,e.detach(o)),s--;else{let fe=e.create(o,n[o]);e.attach(o,fe),o++,s++}}for(;o<=l;)sf(e,a,t,o,n[o]),o++}else if(n!=null){_(r);let l=n[Symbol.iterator]();_(null);let f=l.next();for(;!f.done&&o<=s;){let u=e.at(o),m=f.value,d=$s(o,u,o,m,t);if(d!==0)d<0&&e.updateValue(o,m),o++,f=l.next();else{a??=new Ro,i??=cf(e,o,s,t);let h=t(o,m);if(w0(e,a,o,h))e.updateValue(o,m),o++,s++,f=l.next();else if(!i.has(h))e.attach(o,e.create(o,m)),o++,s++,f=l.next();else{let g=t(o,u);a.set(g,e.detach(o)),s--}}}for(;!f.done;)sf(e,a,t,e.length,f.value),f=l.next()}for(;o<=s;)e.destroy(e.detach(s--));a?.forEach(l=>{e.destroy(l)})}function w0(e,n,t,r){return n!==void 0&&n.has(r)?(e.attach(t,n.get(r)),n.delete(r),!0):!1}function sf(e,n,t,r,a){if(w0(e,n,r,t(r,a)))e.updateValue(r,a);else{let i=e.create(r,a);e.attach(r,i)}}function cf(e,n,t,r){let a=/* @__PURE__ */ new Set;for(let i=n;i<=t;i++)a.add(r(i,e.at(i)));return a}var Ro=class{kvMap=/* @__PURE__ */ new Map;_vMap=void 0;has(n){return this.kvMap.has(n)}delete(n){if(!this.has(n))return!1;let t=this.kvMap.get(n);return this._vMap!==void 0&&this._vMap.has(t)?(this.kvMap.set(n,this._vMap.get(t)),this._vMap.delete(t)):this.kvMap.delete(n),!0}get(n){return this.kvMap.get(n)}set(n,t){if(this.kvMap.has(n)){let r=this.kvMap.get(n);this._vMap===void 0&&(this._vMap=/* @__PURE__ */ new Map);let a=this._vMap;for(;a.has(r);)r=a.get(r);a.set(r,t)}else this.kvMap.set(n,t)}forEach(n){for(let[t,r]of this.kvMap)if(n(r,t),this._vMap!==void 0){let a=this._vMap;for(;a.has(r);)r=a.get(r),n(r,t)}}};function q1(e,n,t,r,a,i,o,s){xt$1(`NgControlFlow`);let c=w(),l=Q$1();return j2(c,l,e,n,t,r,a,Qe(l.consts,i),256,o,s),Ec}function Ec(e,n,t,r,a,i,o,s){return xt$1(`NgControlFlow`),NM(e,n,t,r,a,i,o,s),Ec}function NM(e,n,t,r,a,i,o,s){let c=w(),l=Q$1();j2(c,l,e,n,t,r,a,Qe(l.consts,i),512,o,s)}function Y1(e,n){xt$1(`NgControlFlow`);let t=w(),r=Vn$3(),a=t[r]!==je?t[r]:-1,i=a!==-1?Oo(t,X$1+a):void 0,o=0;if(ct$1(t,r,e)){let s=_(null);try{if(i!==void 0&&dc(i,o),e!==-1){let c=X$1+e,l=Oo(t,c),f=z0(t[C],c),u=R7(l,f,t);U1(l,V1(t,f,n,{dehydratedView:u}),o,B2(f,u))}}finally{_(s)}}else if(i!==void 0){let s=k7(i,o);s!==void 0&&(s[me$1]=n)}}var x0=class{lContainer;$implicit;$index;constructor(n,t,r){this.lContainer=n,this.$implicit=t,this.$index=r}get $count(){return this.lContainer.length-pe$2}};function IM(e){return e}function TM(e,n){return n}var L0=class{hasEmptyBlock;trackByFn;liveCollection;constructor(n,t,r){this.hasEmptyBlock=n,this.trackByFn=t,this.liveCollection=r}};function Mu(e,n,t,r,a,i,o,s,c,l,f,u,m){xt$1(`NgControlFlow`);let d=w(),h=Q$1(),g=c!==void 0,b=w(),x=new L0(g,s?o.bind(b[Ie$2][me$1]):o);b[X$1+e]=x,j2(d,h,e+1,n,t,r,a,Qe(h.consts,i),256),g&&j2(d,h,e+2,c,l,f,u,Qe(h.consts,m),512)}var D0=class extends _0{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(n,t,r){super(),this.lContainer=n,this.hostLView=t,this.templateTNode=r}get length(){return this.lContainer.length-pe$2}at(n){return this.getLView(n)[me$1].$implicit}attach(n,t){let r=t[w2];this.needsIndexUpdate||=n!==this.length,U1(this.lContainer,t,n,B2(this.templateTNode,r)),kM(this.lContainer,n)}detach(n){return this.needsIndexUpdate||=n!==this.length-1,AM(this.lContainer,n),RM(this.lContainer,n)}create(n,t){let r=Eo(this.lContainer,this.templateTNode.tView.ssrId);return V1(this.hostLView,this.templateTNode,new x0(this.lContainer,t,n),{dehydratedView:r})}destroy(n){$o(n[C],n)}updateValue(n,t){this.getLView(n)[me$1].$implicit=t}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let n=0;n<this.length;n++)this.getLView(n)[me$1].$index=n}getLView(n){return OM(this.lContainer,n)}};function Cu(e){let n=_(null),t=St();try{let r=w(),a=r[C],i=r[t],o=t+1,s=Oo(r,o);if(i.liveCollection===void 0)i.liveCollection=new D0(s,r,z0(a,o));else i.liveCollection.reset();let c=i.liveCollection;if(EM(c,e,i.trackByFn,n),c.updateIndexes(),i.hasEmptyBlock){let l=Vn$3(),f=c.length===0;if(ct$1(r,l,f)){let u=t+2,m=Oo(r,u);if(f){let d=z0(a,u),h=R7(m,d,r);U1(m,V1(r,d,void 0,{dehydratedView:h}),0,B2(d,h))}else a.firstUpdatePass&&Ob(m),dc(m,0)}}}finally{_(n)}}function Oo(e,n){return e[n]}function kM(e,n){if(e.length<=pe$2)return;let r=e[pe$2+n];r&&Uv(r)}function AM(e,n){if(e.length<=pe$2)return;let r=e[pe$2+n];r&&Vv(r)}function RM(e,n){return qr(e,n)}function OM(e,n){return k7(e,n)}function z0(e,n){return z1(e,n)}function Nc(e,n,t){let r=w();if(ct$1(r,Vn$3(),n)){Q$1();lb(N2(),r,e,n,r[te],t)}return Nc}function E0(e,n,t,r,a){qo$1(n,e,t,a?`class`:`style`,r)}function Po(e,n,t,r){let a=w(),i=a[C],o=e+X$1,s=i.firstCreatePass?hc(o,a,2,n,oc,no(),t,r):i.data[o];if($t$2(s)){let c=a[Ct].tracingService;if(c&&c.componentCreate){let l=i.data[s.directiveStart+s.componentOffset];return c.componentCreate(F7(l),()=>(lf(e,n,a,s,r),Po))}}return lf(e,n,a,s,r),Po}function lf(e,n,t,r,a){if(sc(r,t,e,n,_u),L1(r)){let i=t[C];Go(i,t,r),V0(i,r,t)}a!=null&&ea$1(t,r)}function Ic(){let e=Q$1(),t=cc(ge$2());return e.firstCreatePass&&gc(e,t),xs(t)&&Ls(),_s(),t.classesWithoutHost!=null&&xg(t)&&E0(e,t,w(),t.classesWithoutHost,!0),t.stylesWithoutHost!=null&&Lg(t)&&E0(e,t,w(),t.stylesWithoutHost,!1),Ic}function Su(e,n,t,r){return Po(e,n,t,r),Ic(),Su}function lt$2(e,n,t,r){let a=w(),i=a[C],o=e+X$1,s=i.firstCreatePass?cy(o,i,2,n,t,r):i.data[o];return sc(s,a,e,n,_u),r!=null&&ea$1(a,s),lt$2}function Et(){return xs(cc(ge$2()))&&Ls(),_s(),Et}function yn$1(e,n,t,r){return lt$2(e,n,t,r),Et(),yn$1}var _u=(e,n,t,r,a)=>(Or(!0),e7(n[te],r,ks()));function Qo(e,n,t){let r=w(),a=r[C],i=e+X$1,o=a.firstCreatePass?hc(i,r,8,`ng-container`,oc,no(),n,t):a.data[i];if(sc(o,r,e,`ng-container`,PM),L1(o)){let s=r[C];Go(s,r,o),V0(s,o,r)}return t!=null&&ea$1(r,o),Qo}function Jo(){let e=Q$1(),t=cc(ge$2());return e.firstCreatePass&&gc(e,t),Jo}function Tc(e,n,t){return Qo(e,n,t),Jo(),Tc}var PM=(e,n,t,r,a)=>(Or(!0),bv(n[te],``));function FM(){return w()}function e4(e,n,t){let r=w();if(ct$1(r,Vn$3(),n)){Q$1();y7(N2(),r,e,n,r[te],t)}return e4}function t4(e,n,t){let r=w(),a=Q$1(),i=ge$2();return BM(a,r,r[te],i,e,n,t),t4}function n4(e,n,t){let r=w(),a=Q$1(),i=ge$2();return(i.type&3||t)&&V7(i,a,r,t,r[te],e,n,A1(i,r,n)),n4}function BM(e,n,t,r,a,i,o){let s=!0,c=null;if((r.type&3||o)&&(c??=A1(r,n,i),V7(r,e,n,o,t,a,i,c)&&(s=!1)),s){let l=r.outputs?.[a],f=r.hostDirectiveOutputs?.[a];if(f&&f.length)for(let u=0;u<f.length;u+=2){let m=f[u],d=f[u+1];c??=A1(r,n,i),No(r,n,m,d,a,c)}if(l&&l.length)for(let u of l)c??=A1(r,n,i),No(r,n,u,a,a,c)}}function wu(e=1){return r5(e)}function jM(e,n){let t=null,r=Nv(e);for(let a=0;a<n.length;a++){let i=n[a];if(i===`*`){t=a;continue}if(r===null?s7(e,i,!0):kv(r,i))return a}return t}function Zn$2(e){let n=w()[Ie$2][ze];if(!n.projection){let r=n.projection=z8(e?e.length:1,null),a=r.slice(),i=n.child;for(;i!==null;){if(i.type!==128){let o=e?jM(i,e):0;o!==null&&(a[o]?a[o].projectionNext=i:r[o]=i,a[o]=i)}i=i.next}}}function ft$2(e,n=0,t,r,a,i){let o=w(),s=Q$1(),c=r?e+1:null;c!==null&&j2(o,s,c,r,a,i,null,t);let l=$1(s,X$1+e,16,null,t||null);l.projection===null&&(l.projection=n),Es();let u=!o[w2]||ws();o[Ie$2][ze].projection[l.projection]===null&&c!==null?HM(o,s,c):u&&!Bo(l)&&Jv(s,o,l)}function HM(e,n,t){let r=X$1+t,a=n.data[r],i=e[r],o=Eo(i,a.tView.ssrId);U1(i,V1(e,a,void 0,{dehydratedView:o}),0,B2(a,o))}function xu(e,n,t,r){return J7(e,n,t,r),xu}function ra$1(e,n,t){return Q7(e,n,t),ra$1}function r4(e){let n=w(),t=Q$1(),r=io();Rr(r+1);let a=Mc(t,r);if(e.dirty&&F8(n)===((a.metadata.flags&2)===2)){if(a.matches===null)e.reset([]);else{let i=tu(n,r);e.reset(i,kf),e.notifyOnChanges()}return!0}return!1}function a4(){return yc(w(),io())}function kc(e,n,t,r,a){return ru(n,J7(e,t,r,a)),kc}function Lu(e,n,t,r){return ru(e,Q7(n,t,r)),Lu}function Du(e=1){Rr(io()+e)}function VM(e){return Qi(q8(),X$1+e)}function bo(e,n){return e<<17|n<<2}function H2(e){return e>>17&32767}function UM(e){return(e&2)==2}function $M(e,n){return e&131071|n<<17}function N0(e){return e|2}function F1(e){return(e&131068)>>2}function Ws(e,n){return e&-131069|n<<2}function WM(e){return(e&1)===1}function I0(e){return e|1}function GM(e,n,t,r,a,i){let o=i?n.classBindings:n.styleBindings,s=H2(o),c=F1(o);e[r]=t;let l=!1,f;if(Array.isArray(t)){let u=t;f=u[1],(f===null||M1(u,f)>0)&&(l=!0)}else f=t;if(a)if(c!==0){let m=H2(e[s+1]);e[r+1]=bo(m,s),m!==0&&(e[m+1]=Ws(e[m+1],r)),e[s+1]=$M(e[s+1],r)}else e[r+1]=bo(s,0),s!==0&&(e[s+1]=Ws(e[s+1],r)),s=r;else e[r+1]=bo(c,0),s===0?s=r:e[c+1]=Ws(e[c+1],r),c=r;l&&(e[r+1]=N0(e[r+1])),ff(e,f,r,!0),ff(e,f,r,!1),qM(n,f,e,r,i),o=bo(s,c),i?n.classBindings=o:n.styleBindings=o}function qM(e,n,t,r,a){let i=a?e.residualClasses:e.residualStyles;i!=null&&typeof n==`string`&&M1(i,n)>=0&&(t[r+1]=I0(t[r+1]))}function ff(e,n,t,r){let a=e[t+1],i=n===null,o=r?H2(a):F1(a),s=!1;for(;o!==0&&(s===!1||i);){let c=e[o],l=e[o+1];YM(c,n)&&(s=!0,e[o+1]=r?I0(l):N0(l)),o=r?H2(l):F1(l)}s&&(e[t+1]=r?N0(a):I0(a))}function YM(e,n){return e===null||n==null||(Array.isArray(e)?e[1]:e)===n?!0:Array.isArray(e)&&typeof n==`string`?M1(e,n)>=0:!1}var xe$1={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function zu(e){return e.substring(xe$1.key,xe$1.keyEnd)}function ZM(e){return e.substring(xe$1.value,xe$1.valueEnd)}function KM(e){return Iu(e),Eu(e,B1(e,0,xe$1.textEnd))}function Eu(e,n){let t=xe$1.textEnd;return t===n?-1:(n=xe$1.keyEnd=QM(e,xe$1.key=n,t),B1(e,n,t))}function XM(e){return Iu(e),Nu(e,B1(e,0,xe$1.textEnd))}function Nu(e,n){let t=xe$1.textEnd,r=xe$1.key=B1(e,n,t);return t===r?-1:(r=xe$1.keyEnd=JM(e,r,t),r=uf(e,r,t,58),r=xe$1.value=B1(e,r,t),r=xe$1.valueEnd=eC(e,r,t),uf(e,r,t,59))}function Iu(e){xe$1.key=0,xe$1.keyEnd=0,xe$1.value=0,xe$1.valueEnd=0,xe$1.textEnd=e.length}function B1(e,n,t){for(;n<t&&e.charCodeAt(n)<=32;)n++;return n}function QM(e,n,t){for(;n<t&&e.charCodeAt(n)>32;)n++;return n}function JM(e,n,t){let r;for(;n<t&&((r=e.charCodeAt(n))===45||r===95||(r&-33)>=65&&(r&-33)<=90||r>=48&&r<=57);)n++;return n}function uf(e,n,t,r){return n=B1(e,n,t),n<t&&n++,n}function eC(e,n,t){let r=-1,a=-1,i=-1,o=n,s=o;for(;o<t;){let c=e.charCodeAt(o++);if(c===59)return s;c===34||c===39?s=o=df(e,c,o,t):n===o-4&&i===85&&a===82&&r===76&&c===40?s=o=df(e,41,o,t):c>32&&(s=o),i=a,a=r,r=c&-33}return s}function df(e,n,t,r){let a=-1,i=t;for(;i<r;){let o=e.charCodeAt(i++);if(o==n&&a!==92)return i;o==92&&a===92?a=0:a=o}throw new Error}function aa$1(e,n,t){return Tu(e,n,t,!1),aa$1}function ut$1(e,n){return Tu(e,n,null,!0),ut$1}function tC(e){ku(Ou,nC,e,!1)}function nC(e,n){for(let t=XM(n);t>=0;t=Nu(n,t))Ou(e,zu(n),ZM(n))}function $2(e){ku(lC,rC,e,!0)}function rC(e,n){for(let t=KM(n);t>=0;t=Eu(n,t))zr(e,zu(n),!0)}function Tu(e,n,t,r){let a=w(),i=Q$1(),o=ro(2);if(i.firstUpdatePass&&Ru(i,e,o,r),n!==je&&ct$1(a,o,n)){let s=i.data[St()];Pu(i,s,a,a[te],e,a[o+1]=uC(n,t),r,o)}}function ku(e,n,t,r){let a=Q$1(),i=ro(2);a.firstUpdatePass&&Ru(a,null,i,r);let o=w();if(t!==je&&ct$1(o,i,t)){let s=a.data[St()];if(Fu(s,r)&&!Au(a,i)){let c=r?s.classesWithoutHost:s.stylesWithoutHost;c!==null&&(t=Hi(c,t||``)),E0(a,s,o,t,r)}else fC(a,s,o,o[te],o[i+1],o[i+1]=cC(e,n,t),r,i)}}function Au(e,n){return n>=e.expandoStartIndex}function Ru(e,n,t,r){let a=e.data;if(a[t+1]===null){let i=a[St()],o=Au(e,t);Fu(i,r)&&n===null&&!o&&(n=!1),n=aC(a,i,n,r),GM(a,i,n,t,o,r)}}function aC(e,n,t,r){let a=J8(e),i=r?n.residualClasses:n.residualStyles;if(a===null)(r?n.classBindings:n.styleBindings)===0&&(t=Gs(null,e,n,t,r),t=Zr$1(t,n.attrs,r),i=null);else{let o=n.directiveStylingLast;if(o===-1||e[o]!==a)if(t=Gs(a,e,n,t,r),i===null){let c=iC(e,n,r);c!==void 0&&Array.isArray(c)&&(c=Gs(null,e,n,c[1],r),c=Zr$1(c,n.attrs,r),oC(e,n,r,c))}else i=sC(e,n,r)}return i!==void 0&&(r?n.residualClasses=i:n.residualStyles=i),t}function iC(e,n,t){let r=t?n.classBindings:n.styleBindings;if(F1(r)!==0)return e[H2(r)]}function oC(e,n,t,r){let a=t?n.classBindings:n.styleBindings;e[H2(a)]=r}function sC(e,n,t){let r,a=n.directiveEnd;for(let i=1+n.directiveStylingLast;i<a;i++){let o=e[i].hostAttrs;r=Zr$1(r,o,t)}return Zr$1(r,n.attrs,t)}function Gs(e,n,t,r,a){let i=null,o=t.directiveEnd,s=t.directiveStylingLast;for(s===-1?s=t.directiveStart:s++;s<o&&(i=n[s],r=Zr$1(r,i.hostAttrs,a),i!==e);)s++;return e!==null&&(t.directiveStylingLast=s),r}function Zr$1(e,n,t){let r=t?1:2,a=-1;if(n!==null)for(let i=0;i<n.length;i++){let o=n[i];typeof o==`number`?a=o:a===r&&(Array.isArray(e)||(e=e===void 0?[]:[``,e]),zr(e,o,t?!0:n[++i]))}return e===void 0?null:e}function cC(e,n,t){if(t==null||t===``)return Ae$1;let r=[],a=Re$1(t);if(Array.isArray(a))for(let i=0;i<a.length;i++)e(r,a[i],!0);else if(a instanceof Set)for(let i of a)e(r,i,!0);else if(typeof a==`object`)for(let i in a)Object.hasOwn(a,i)&&e(r,i,a[i]);else typeof a==`string`&&n(r,a);return r}function Ou(e,n,t){zr(e,n,Re$1(t))}function lC(e,n,t){let r=String(n);r!==``&&!r.includes(` `)&&zr(e,r,t)}function fC(e,n,t,r,a,i,o,s){a===je&&(a=Ae$1);let c=0,l=0,f=0<a.length?a[0]:null,u=0<i.length?i[0]:null;for(;f!==null||u!==null;){let m=c<a.length?a[c+1]:void 0,d=l<i.length?i[l+1]:void 0,h=null,g;f===u?(c+=2,l+=2,m!==d&&(h=u,g=d)):u===null||f!==null&&f<u?(c+=2,h=f):(l+=2,h=u,g=d),h!==null&&Pu(e,n,t,r,h,g,o,s),f=c<a.length?a[c]:null,u=l<i.length?i[l]:null}}function Pu(e,n,t,r,a,i,o,s){if(!(n.type&3))return;let c=e.data,l=c[s+1];if(!Fo(WM(l)?mf(c,n,t,a,F1(l),o):void 0)){Fo(i)||UM(l)&&(i=mf(c,null,t,a,s,o));tb(r,o,vs(St(),t),a,i)}}function mf(e,n,t,r,a,i){let o=n===null,s;for(;a>0;){let c=e[a],l=Array.isArray(c),f=l?c[1]:c,u=f===null,m=t[a+1];m===je&&(m=u?Ae$1:void 0);let d=u?Gi(m,r):f===r?m:void 0;if(l&&!Fo(d)&&(d=Gi(c,r)),Fo(d)&&(s=d,o))return s;let h=e[a+1];a=o?H2(h):F1(h)}if(n!==null){let c=i?n.residualClasses:n.residualStyles;c!=null&&(s=Gi(c,r))}return s}function Fo(e){return e!==void 0}function uC(e,n){return e==null||e===``||(typeof n==`string`?e=Re$1(e)+n:typeof e==`object`&&(e=ji$1(Re$1(e)))),e}function Fu(e,n){return(e.flags&(n?8:16))!==0}function i4(e,n=``){let t=w(),r=Q$1(),a=e+X$1,i=r.firstCreatePass?$1(r,a,1,n,null):r.data[a],o=dC(r,t,i,n);t[a]=o,co()&&tc(r,t,o,i),E1(i,!1)}var dC=(e,n,t,r)=>(Or(!0),gv(n[te],r));function mC(e,n,t,r=``){return ct$1(e,Vn$3(),t)?n+_2(t)+r:je}function pC(e,n,t,r,a,i=``){let s=H7(e,Y8(),t,a);return ro(2),s?n+_2(t)+r+_2(a)+i:je}function ia$1(e){return Ac(``,e),ia$1}function Ac(e,n,t){let r=w(),a=mC(r,e,n,t);return a!==je&&ju(r,St(),a),Ac}function Bu(e,n,t,r,a){let i=w(),o=pC(i,e,n,t,r,a);return o!==je&&ju(i,St(),o),Bu}function ju(e,n,t){let r=vs(n,e);vv(e[te],r,t)}function pf(e,n,t){let r=Q$1();r.firstCreatePass&&Hu(n,r.data,r.blueprint,Wt$3(e),t)}function Hu(e,n,t,r,a){if(e=we$1(e),Array.isArray(e))for(let i=0;i<e.length;i++)Hu(e[i],n,t,r,a);else{let i=Q$1(),o=w(),s=ge$2(),c=y2(e)?e:we$1(e.provide),l=ms(e),f=s.providerIndexes&1048575,u=s.directiveStart,m=s.providerIndexes>>20;if(y2(e)||!e.multi){let d=new O2(l,a,Lt$1,null),h=Ys(c,n,a?f:f+m,u);h===-1?(Xs(zo(s,o),i,c),qs(i,e,n.length),n.push(c),s.directiveStart++,s.directiveEnd++,a&&(s.providerIndexes+=1048576),t.push(d),o.push(d)):(t[h]=d,o[h]=d)}else{let d=Ys(c,n,f+m,u),h=Ys(c,n,f,f+m),g=d>=0&&t[d],b=h>=0&&t[h];if(a&&!b||!a&&!g){Xs(zo(s,o),i,c);let M=vC(a?gC:hC,t.length,a,r,l,e);!a&&b&&(t[h].providerFactory=M),qs(i,e,n.length,0),n.push(c),s.directiveStart++,s.directiveEnd++,a&&(s.providerIndexes+=1048576),t.push(M),o.push(M)}else{let M=Vu(t[a?h:d],l,!a&&r);qs(i,e,d>-1?d:h,M)}!a&&r&&b&&t[h].componentProviders++}}}function qs(e,n,t,r){let a=y2(n),i=k8(n);if(a||i){let c=(i?we$1(n.useClass):n).prototype.ngOnDestroy;if(c){let l=e.destroyHooks||(e.destroyHooks=[]);if(!a&&n.multi){let f=l.indexOf(t);f===-1?l.push(t,[r,c]):l[f+1].push(r,c)}else l.push(t,c)}}}function Vu(e,n,t){return t&&e.componentProviders++,e.multi.push(n)-1}function Ys(e,n,t,r){for(let a=t;a<r;a++)if(n[a]===e)return a;return-1}function hC(e,n,t,r,a){return T0(this.multi,[])}function gC(e,n,t,r,a){let i=this.multi,o;if(this.providerFactory){let s=this.providerFactory.componentProviders,c=$r(r,r[C],this.providerFactory.index,a);o=c.slice(0,s),T0(i,o);for(let l=s;l<c.length;l++)o.push(c[l])}else o=[],T0(i,o);return o}function T0(e,n){for(let t=0;t<e.length;t++){let r=e[t];n.push(r())}return n}function vC(e,n,t,r,a,i){let o=new O2(e,t,Lt$1,null);return o.multi=[],o.index=n,o.componentProviders=0,Vu(o,a,r&&!t),o}function Rc(e,n){return t=>{t.providersResolver=(r,a)=>pf(r,a?a(e):e,!1),n&&(t.viewProvidersResolver=(r,a)=>pf(r,a?a(n):n,!0))}}function bC(e,n){let t=Ar()+e,r=w();return r[t]===je?pc(r,t,n()):Hb(r,t)}function yC(e,n,t){return $u(w(),Ar(),e,n,t)}function Uu(e,n){let t=e[n];return t===je?void 0:t}function $u(e,n,t,r,a,i){let o=n+t;return ct$1(e,o,a)?pc(e,o+1,i?r.call(i,a):r(a)):Uu(e,o+1)}function MC(e,n,t,r,a,i,o){let s=n+t;return H7(e,s,a,i)?pc(e,s+2,o?r.call(o,a,i):r(a,i)):Uu(e,s+2)}function CC(e,n){let t=Q$1(),r,a=e+X$1;t.firstCreatePass?(r=SC(n,t.pipeRegistry),t.data[a]=r,r.onDestroy&&(t.destroyHooks??=[]).push(a,r.onDestroy)):r=t.data[a];let i=r.factory||(r.factory=Rn$1(r.type,!0)),s=Fe$2(Lt$1);try{let c=Do(!1),l=i();return Do(c),bs(t,w(),a,l),l}finally{Fe$2(s)}}function SC(e,n){if(n)for(let t=n.length-1;t>=0;t--){let r=n[t];if(e===r.name)return r}}function _C(e,n,t){let r=e+X$1,a=w(),i=Qi(a,r);return Wu(a,r)?$u(a,Ar(),n,i.transform,t,i):i.transform(t)}function wC(e,n,t,r){let a=e+X$1,i=w(),o=Qi(i,a);return Wu(i,a)?MC(i,Ar(),n,o.transform,t,r,o):o.transform(t,r)}function Wu(e,n){return e[C].data[n].pure}function xC(e,n){return Yo(e,n)}var Gu=(()=>{class e{applicationErrorHandler=p(fn$1);appRef=p(zt$1);taskService=p(I2);ngZone=p(A);zonelessEnabled=p(Fr);tracing=p(Zt$1,{optional:!0});zoneIsDefined=typeof Zone<`u`&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new W;innerNgZone=this.zoneIsDefined?this.ngZone._inner??null:null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(p(Os,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let t=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(t);return}this.switchToMicrotaskScheduler(),this.taskService.remove(t)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let t=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})})}notify(t){if(!this.zonelessEnabled&&t===5)return;switch(t){case 0:case 2:this.appRef.dirtyFlags|=2;break;case 3:case 4:case 5:case 1:this.appRef.dirtyFlags|=4;break;case 6:this.appRef.dirtyFlags|=2;break;case 12:this.appRef.dirtyFlags|=16;break;case 13:this.appRef.dirtyFlags|=2;break;case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let r=this.useMicrotaskScheduler?f5:As;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.innerNgZone!==null&&this.isInNgZone())}isInNgZone(){let t=Zone.current;for(;t;){if(t===this.innerNgZone)return!0;t=t.parent}return!1}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(r){this.applicationErrorHandler(r)}finally{this.taskService.remove(t),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();function qu(){return[{provide:Vt$2,useExisting:Gu},{provide:A,useClass:wr},{provide:Fr,useValue:!0}]}var oa$1=class{destroyed=!1;listeners=null;errorHandler=p(nt$1,{optional:!0});isEmitting=!1;hasNullListeners=!1;destroyRef=p(Me$3);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(n){if(this.destroyed)throw new S(953,!1);return(this.listeners??=[]).push(n),{unsubscribe:()=>{let t=this.listeners?this.listeners.indexOf(n):-1;t>-1&&(this.isEmitting?(this.hasNullListeners=!0,this.listeners[t]=null):this.listeners.splice(t,1))}}}emit(n){if(this.destroyed){console.warn(On(953,!1));return}if(this.listeners===null)return;this.isEmitting=!0;let t=_(null);try{for(let r of this.listeners)try{r!==null&&r(n)}catch(a){this.errorHandler?.handleError(a)}}finally{this.hasNullListeners&&(this.hasNullListeners=!1,this.listeners&&LC(this.listeners)),_(t),this.isEmitting=!1}}};function LC(e){let n=e.length-1;for(;n>-1;)e[n]===null&&e.splice(n,1),n--}function Mn$2(e,n){return yr(e,n?.equal)}function Ne$1(e){return g8(e)}function rd(e,n){let t=Object.create(k0);t.value=e,t.transformFn=n?.transform;function r(){if(rn$1(t),t.value===j1)throw new S(-950,null);return t.value}return r[ye]=t,r}var Yu=class{attributeName;constructor(n){this.attributeName=n}__NG_ELEMENT_ID__=()=>R0(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function vU(e){return new oa$1}function Zu(e,n){return rd(e,n)}function BC(e){return rd(j1,e)}var W2=(Zu.required=BC,Zu);function ad(e,n){let t=Object.create(k0),r=new oa$1;t.value=e;function a(){return rn$1(t),Ku(t.value),t.value}return a[ye]=t,a.asReadonly=lo.bind(a),a.set=i=>{t.equal(t.value,i)||(kn$1(t,i),r.emit(i))},a.update=i=>{Ku(t.value),a.set(i(t.value))},a.subscribe=r.subscribe.bind(r),a.destroyRef=r.destroyRef,a}function Ku(e){if(e===j1)throw new S(952,!1)}function Xu(e,n){return ad(e,n)}function jC(e){return ad(j1,e)}var Ve=(Xu.required=jC,Xu);function Qu(e,n){return Sc(n)}function HC(e,n){return _c(n)}var bU=(Qu.required=HC,Qu);function Ju(e,n){return Sc(n)}function VC(e,n){return _c(n)}var yU=(Ju.required=VC,Ju);function UC(e,n){return nu(n)}var Pc=class{supports(n){return mc(n)}create(n){return new Fc(n)}};var WC=(e,n)=>n;var Fc=class{length=0;collection;_linkedRecords=null;_unlinkedRecords=null;_previousItHead=null;_itHead=null;_itTail=null;_additionsHead=null;_additionsTail=null;_movesHead=null;_movesTail=null;_removalsHead=null;_removalsTail=null;_identityChangesHead=null;_identityChangesTail=null;_trackByFn;constructor(n){this._trackByFn=n||WC}forEachItem(n){let t;for(t=this._itHead;t!==null;t=t._next)n(t)}forEachOperation(n){let t=this._itHead,r=this._removalsHead,a=0,i=null;for(;t||r;){let o=!r||t&&t.currentIndex<ed(r,a,i)?t:r,s=ed(o,a,i),c=o.currentIndex;if(o===r)a--,r=r._nextRemoved;else if(t=t._next,o.previousIndex==null)a++;else{i||(i=[]);let l=s-a,f=c-a;if(l!=f){for(let m=0;m<l;m++){let d=m<i.length?i[m]:i[m]=0,h=d+m;f<=h&&h<l&&(i[m]=d+1)}let u=o.previousIndex;i[u]=f-l}}s!==c&&n(o,s,c)}}forEachPreviousItem(n){let t;for(t=this._previousItHead;t!==null;t=t._nextPrevious)n(t)}forEachAddedItem(n){let t;for(t=this._additionsHead;t!==null;t=t._nextAdded)n(t)}forEachMovedItem(n){let t;for(t=this._movesHead;t!==null;t=t._nextMoved)n(t)}forEachRemovedItem(n){let t;for(t=this._removalsHead;t!==null;t=t._nextRemoved)n(t)}forEachIdentityChange(n){let t;for(t=this._identityChangesHead;t!==null;t=t._nextIdentityChange)n(t)}diff(n){if(n??=[],!mc(n))throw new S(900,!1);return this.check(n)?this:null}onDestroy(){}check(n){this._reset();let t=this._itHead,r=!1,a,i,o;if(Array.isArray(n)){this.length=n.length;for(let s=0;s<this.length;s++)i=n[s],o=this._trackByFn(s,i),t===null||!Object.is(t.trackById,o)?(t=this._mismatch(t,i,o,s),r=!0):(r&&(t=this._verifyReinsertion(t,i,o,s)),Object.is(t.item,i)||this._addIdentityChange(t,i)),t=t._next}else a=0,B7(n,s=>{o=this._trackByFn(a,s),t===null||!Object.is(t.trackById,o)?(t=this._mismatch(t,s,o,a),r=!0):(r&&(t=this._verifyReinsertion(t,s,o,a)),Object.is(t.item,s)||this._addIdentityChange(t,s)),t=t._next,a++}),this.length=a;return this._truncate(t),this.collection=n,this.isDirty}get isDirty(){return this._additionsHead!==null||this._movesHead!==null||this._removalsHead!==null||this._identityChangesHead!==null}_reset(){if(this.isDirty){let n;for(n=this._previousItHead=this._itHead;n!==null;n=n._next)n._nextPrevious=n._next;for(n=this._additionsHead;n!==null;n=n._nextAdded)n.previousIndex=n.currentIndex;for(this._additionsHead=this._additionsTail=null,n=this._movesHead;n!==null;n=n._nextMoved)n.previousIndex=n.currentIndex;this._movesHead=this._movesTail=null,this._removalsHead=this._removalsTail=null,this._identityChangesHead=this._identityChangesTail=null}}_mismatch(n,t,r,a){let i;return n===null?i=this._itTail:(i=n._prev,this._remove(n)),n=this._unlinkedRecords===null?null:this._unlinkedRecords.get(r,null),n!==null?(Object.is(n.item,t)||this._addIdentityChange(n,t),this._reinsertAfter(n,i,a)):(n=this._linkedRecords===null?null:this._linkedRecords.get(r,a),n!==null?(Object.is(n.item,t)||this._addIdentityChange(n,t),this._moveAfter(n,i,a)):n=this._addAfter(new Bc(t,r),i,a)),n}_verifyReinsertion(n,t,r,a){let i=this._unlinkedRecords===null?null:this._unlinkedRecords.get(r,null);return i!==null?n=this._reinsertAfter(i,n._prev,a):n.currentIndex!=a&&(n.currentIndex=a,this._addToMoves(n,a)),n}_truncate(n){for(;n!==null;){let t=n._next;this._addToRemovals(this._unlink(n)),n=t}this._unlinkedRecords!==null&&this._unlinkedRecords.clear(),this._additionsTail!==null&&(this._additionsTail._nextAdded=null),this._movesTail!==null&&(this._movesTail._nextMoved=null),this._itTail!==null&&(this._itTail._next=null),this._removalsTail!==null&&(this._removalsTail._nextRemoved=null),this._identityChangesTail!==null&&(this._identityChangesTail._nextIdentityChange=null)}_reinsertAfter(n,t,r){this._unlinkedRecords!==null&&this._unlinkedRecords.remove(n);let a=n._prevRemoved,i=n._nextRemoved;return a===null?this._removalsHead=i:a._nextRemoved=i,i===null?this._removalsTail=a:i._prevRemoved=a,this._insertAfter(n,t,r),this._addToMoves(n,r),n}_moveAfter(n,t,r){return this._unlink(n),this._insertAfter(n,t,r),this._addToMoves(n,r),n}_addAfter(n,t,r){return this._insertAfter(n,t,r),this._additionsTail===null?this._additionsTail=this._additionsHead=n:this._additionsTail=this._additionsTail._nextAdded=n,n}_insertAfter(n,t,r){let a=t===null?this._itHead:t._next;return n._next=a,n._prev=t,a===null?this._itTail=n:a._prev=n,t===null?this._itHead=n:t._next=n,this._linkedRecords===null&&(this._linkedRecords=new s4),this._linkedRecords.put(n),n.currentIndex=r,n}_remove(n){return this._addToRemovals(this._unlink(n))}_unlink(n){this._linkedRecords!==null&&this._linkedRecords.remove(n);let t=n._prev,r=n._next;return t===null?this._itHead=r:t._next=r,r===null?this._itTail=t:r._prev=t,n}_addToMoves(n,t){return n.previousIndex===t||(this._movesTail===null?this._movesTail=this._movesHead=n:this._movesTail=this._movesTail._nextMoved=n),n}_addToRemovals(n){return this._unlinkedRecords===null&&(this._unlinkedRecords=new s4),this._unlinkedRecords.put(n),n.currentIndex=null,n._nextRemoved=null,this._removalsTail===null?(this._removalsTail=this._removalsHead=n,n._prevRemoved=null):(n._prevRemoved=this._removalsTail,this._removalsTail=this._removalsTail._nextRemoved=n),n}_addIdentityChange(n,t){return n.item=t,this._identityChangesTail===null?this._identityChangesTail=this._identityChangesHead=n:this._identityChangesTail=this._identityChangesTail._nextIdentityChange=n,n}};var Bc=class{item;trackById;currentIndex=null;previousIndex=null;_nextPrevious=null;_prev=null;_next=null;_prevDup=null;_nextDup=null;_prevRemoved=null;_nextRemoved=null;_nextAdded=null;_nextMoved=null;_nextIdentityChange=null;constructor(n,t){this.item=n,this.trackById=t}};var jc=class{_head=null;_tail=null;add(n){this._head===null?(this._head=this._tail=n,n._nextDup=null,n._prevDup=null):(this._tail._nextDup=n,n._prevDup=this._tail,n._nextDup=null,this._tail=n)}get(n,t){let r;for(r=this._head;r!==null;r=r._nextDup)if((t===null||t<=r.currentIndex)&&Object.is(r.trackById,n))return r;return null}remove(n){let t=n._prevDup,r=n._nextDup;return t===null?this._head=r:t._nextDup=r,r===null?this._tail=t:r._prevDup=t,this._head===null}};var s4=class{map=/* @__PURE__ */ new Map;put(n){let t=n.trackById,r=this.map.get(t);r||(r=new jc,this.map.set(t,r)),r.add(n)}get(n,t){let r=n,a=this.map.get(r);return a?a.get(n,t):null}remove(n){let t=n.trackById;return this.map.get(t).remove(n)&&this.map.delete(t),n}get isEmpty(){return this.map.size===0}clear(){this.map.clear()}};function ed(e,n,t){let r=e.previousIndex;if(r===null)return r;let a=0;return t&&r<t.length&&(a=t[r]),r+n+a}function td(){return new $c([new Pc])}var $c=(()=>{class e{factories;static ɵprov=P$1({token:e,providedIn:`root`,factory:td});constructor(t){this.factories=t}static create(t,r){if(r!=null){let a=r.factories.slice();t=t.concat(a)}return new e(t)}static extend(t){return{provide:e,useFactory:()=>{let r=p(e,{optional:!0,skipSelf:!0});return e.create(t,r||td())}}}find(t){let r=this.factories.find(a=>a.supports(t));if(r!=null)return r;throw new S(901,!1)}}return e})();var Kn$2=(()=>{class e{static __NG_ELEMENT_ID__=GC}return e})();function GC(e){return qC(ge$2(),w(),(e&16)===16)}function qC(e,n,t){if($t$2(e)&&!t){let r=ot$2(e.index,n);return new Gn(r,r)}else if(e.type&175){let r=n[Ie$2];return new Gn(r,n)}return null}var Hc=new y$1(``);var YC=new y$1(``);function sa$1(e){return!e.moduleRef}function ZC(e){let n=sa$1(e)?e.r3Injector:e.moduleRef.injector,t=n.get(A);return t.run(()=>{sa$1(e)?e.r3Injector.resolveInjectorInitializers():e.moduleRef.resolveInjectorInitializers();let r=n.get(fn$1),a;if(t.runOutsideAngular(()=>{a=t.onError.subscribe({next:r})}),sa$1(e)){let i=()=>n.destroy(),o=e.platformInjector.get(Hc);o.add(i),n.onDestroy(()=>{a.unsubscribe(),o.delete(i)})}else{let i=()=>e.moduleRef.destroy(),o=e.platformInjector.get(Hc);o.add(i),e.moduleRef.onDestroy(()=>{Ur(e.allPlatformModules,e.moduleRef),a.unsubscribe(),o.delete(i)})}return XC(r,t,()=>{let i=n.get(I2),o=i.add(),s=n.get(xc);return s.runInitializers(),s.donePromise.then(()=>{if(!n.get(YC,!0))return sa$1(e)?n.get(zt$1):(e.allPlatformModules.push(e.moduleRef),e.moduleRef);if(sa$1(e)){let l=n.get(zt$1);return e.rootComponent!==void 0&&l.bootstrap(e.rootComponent),l}else return KC?.(e.moduleRef,e.allPlatformModules),e.moduleRef}).finally(()=>{i.remove(o)})})})}var KC;function XC(e,n,t){try{let r=t();return na$1(r)?r.catch(a=>{throw n.runOutsideAngular(()=>e(a)),a}):r}catch(r){throw n.runOutsideAngular(()=>e(r)),r}}var o4=null;function QC(e=[],n){return j.create({name:n,providers:[{provide:Er,useValue:`platform`},{provide:Hc,useValue:/* @__PURE__ */ new Set([()=>o4=null])},...e]})}function JC(e=[]){if(o4)return o4;let n=QC(e);return o4=n,vu(),eS(n),n}function eS(e){let n=e.get(fo,null);Zi(e,()=>{n?.forEach(t=>t())})}function id(e){let{rootComponent:n,appProviders:t,platformProviders:r,platformRef:a}=e;$(V.BootstrapApplicationStart);try{let i=a?.injector??JC(r);return ZC({r3Injector:new Yr({providers:[qu(),h5,...t||[]],parent:i,debugName:``,runEnvironmentInitializers:!1}).injector,platformInjector:i,rootComponent:n})}catch(i){return Promise.reject(i)}finally{$(V.BootstrapApplicationEnd)}}function le$1(e){return typeof e==`boolean`?e:e!=null&&e!==`false`}function ca$1(e,n=NaN){return!isNaN(parseFloat(e))&&!isNaN(Number(e))?Number(e):n}var Oc=Symbol(`NOT_SET`);var od=/* @__PURE__ */ new Set;var tS=Z$1(L({},p1),{kind:`afterRenderEffectPhase`,consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,value:Oc,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=!0}this.sequence.scheduler.notify(7)},phaseFn(e){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=!1,this.value!==Oc&&!d1(this))return this.signal;try{for(let a of this.cleanup??od)a()}finally{this.cleanup?.clear()}let n=[];e!==void 0&&n.push(e),n.push(this.registerCleanupFn);let t=In$1(this),r;try{r=this.userFn.apply(null,n)}finally{g2(this,t)}return(this.value===Oc||!this.equal(this.value,r))&&(this.value=r,this.version++),this.signal}});var Vc=class extends Wr{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(n,t,r,a,i,o=null,s){super(n,[void 0,void 0,void 0,void 0],r,!1,i.get(Me$3),o),this.scheduler=a;for(let c of Q0){let l=t[c];if(l===void 0)continue;let f=Object.create(tS);f.sequence=this,f.phase=c,f.userFn=l,f.dirty=!0,f.signal=()=>(rn$1(f),f.value),f.signal[ye]=f,f.registerCleanupFn=u=>(f.cleanup??=/* @__PURE__ */ new Set).add(u),this.nodes[c]=f,this.hooks[c]=u=>f.phaseFn(u)}}afterRun(){super.afterRun(),this.lastPhase=null}destroy(){if(this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();super.destroy();for(let n of this.nodes)if(n)try{for(let t of n.cleanup??od)t()}finally{Tn$1(n)}}};function CU(e,n){let t=n?.injector??p(j),r=t.get(Vt$2),a=t.get(Uo),i=t.get(Zt$1,null,{optional:!0});a.impl??=t.get(J0);let o=e;typeof o==`function`&&(o={mixedReadWrite:e});let s=t.get(N1,null,{optional:!0}),c=new Vc(a.impl,[o.earlyRead,o.write,o.mixedReadWrite,o.read],s?.view,r,t,i?.snapshot(null),void 0);return a.impl.register(c),c}function c4(e,n){let t=cn$1(e),r=n.elementInjector||S1(),i=new P1(t).create(r,n.projectableNodes,n.hostElement,n.environmentInjector,n.directives,n.bindings);return n.onError&&(i.hostView._lView[x1]=n.onError),i}var sd=null;function Cn$2(){return sd}function Wc(e){sd??=e}var la$1=class{};var l4=(()=>{class e{historyGo(t){throw new Error(``)}static ɵfac=function(r){return new(r||e)};static ɵprov=P$1({token:e,factory:()=>p(cd),providedIn:`platform`})}return e})();var cd=(()=>{class e extends l4{_location;_history;_doc=p(k$1);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Cn$2().getBaseHref(this._doc)}onPopState(t){let r=Cn$2().getGlobalEventTarget(this._doc,`window`);return r.addEventListener(`popstate`,t,!1),()=>r.removeEventListener(`popstate`,t)}onHashChange(t){let r=Cn$2().getGlobalEventTarget(this._doc,`window`);return r.addEventListener(`hashchange`,t,!1),()=>r.removeEventListener(`hashchange`,t)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(t){this._location.pathname=t}pushState(t,r,a){this._history.pushState(t,r,a)}replaceState(t,r,a){this._history.replaceState(t,r,a)}forward(){this._history.forward()}back(){this._history.back()}historyGo(t=0){this._history.go(t)}getState(){return this._history.state}static ɵfac=function(r){return new(r||e)};static ɵprov=P$1({token:e,factory:()=>new e,providedIn:`platform`})}return e})();function ud(e,n){return e?n?e.endsWith(`/`)?n.startsWith(`/`)?e+n.slice(1):e+n:n.startsWith(`/`)?e+n:`${e}/${n}`:e:n}function ld(e){let n=e.search(/#|\?|$/);return e[n-1]===`/`?e.slice(0,n-1)+e.slice(n):e}function Xn$2(e){return e&&e[0]!==`?`?`?${e}`:e}var f4=(()=>{class e{historyGo(t){throw new Error(``)}static ɵfac=function(r){return new(r||e)};static ɵprov=P$1({token:e,factory:()=>p(rS),providedIn:`root`})}return e})();var nS=new y$1(``);var rS=(()=>{class e extends f4{_platformLocation;_baseHref;_removeListenerFns=[];constructor(t,r){super(),this._platformLocation=t,this._baseHref=r??this._platformLocation.getBaseHrefFromDOM()??p(k$1).location?.origin??``}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(t){this._removeListenerFns.push(this._platformLocation.onPopState(t),this._platformLocation.onHashChange(t))}getBaseHref(){return this._baseHref}prepareExternalUrl(t){return ud(this._baseHref,t)}path(t=!1){let r=this._platformLocation.pathname+Xn$2(this._platformLocation.search),a=this._platformLocation.hash;return a&&t?`${r}${a}`:r}pushState(t,r,a,i){let o=this.prepareExternalUrl(a+Xn$2(i));this._platformLocation.pushState(t,r,o)}replaceState(t,r,a,i){let o=this.prepareExternalUrl(a+Xn$2(i));this._platformLocation.replaceState(t,r,o)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(t=0){this._platformLocation.historyGo?.(t)}static ɵfac=function(r){return new(r||e)(H$1(l4),H$1(nS,8))};static ɵprov=P$1({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var u4=(()=>{class e{_subject=new E;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(t){this._locationStrategy=t;let r=this._locationStrategy.getBaseHref();this._basePath=oS(ld(fd(r))),this._locationStrategy.onPopState(a=>{let i={url:this.path(!0),pop:!0,state:a.state,type:a.type};a.hasUAVisualTransition&&(i.hasUAVisualTransition=!0),this._subject.next(i)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(t=!1){return this.normalize(this._locationStrategy.path(t))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(t,r=``){return this.path()==this.normalize(t+Xn$2(r))}normalize(t){return e.stripTrailingSlash(iS(this._basePath,fd(t)))}prepareExternalUrl(t){return t&&t[0]!==`/`&&(t=`/`+t),this._locationStrategy.prepareExternalUrl(t)}go(t,r=``,a=null){this._locationStrategy.pushState(a,``,t,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(t+Xn$2(r)),a)}replaceState(t,r=``,a=null){this._locationStrategy.replaceState(a,``,t,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(t+Xn$2(r)),a)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(t=0){this._locationStrategy.historyGo?.(t)}onUrlChange(t){return this._urlChangeListeners.push(t),this._urlChangeSubscription??=this.subscribe(r=>{this._notifyUrlChangeListeners(r.url,r.state)}),()=>{let r=this._urlChangeListeners.indexOf(t);this._urlChangeListeners.splice(r,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(t=``,r){this._urlChangeListeners.forEach(a=>a(t,r))}subscribe(t,r,a){return this._subject.subscribe({next:t,error:r??void 0,complete:a??void 0})}static normalizeQueryParams=Xn$2;static joinWithSlash=ud;static stripTrailingSlash=ld;static ɵfac=function(r){return new(r||e)(H$1(f4))};static ɵprov=P$1({token:e,factory:()=>aS(),providedIn:`root`})}return e})();function aS(){return new u4(H$1(f4))}function iS(e,n){if(!e||!n.startsWith(e))return n;let t=n.substring(e.length);return t===``||[`/`,`;`,`?`,`#`].includes(t[0])?t:n}function fd(e){return e.replace(/\/index\.html$/,``)}function oS(e){if((/* @__PURE__ */ new RegExp(`^(https?:)?//`)).test(e)){let[,t]=e.split(/\/\/[^\/]+/);return t}return e}var Oe$2=(function(e){return e[e.Format=0]=`Format`,e[e.Standalone=1]=`Standalone`,e})(Oe$2||{});var ee$1=(function(e){return e[e.Narrow=0]=`Narrow`,e[e.Abbreviated=1]=`Abbreviated`,e[e.Wide=2]=`Wide`,e[e.Short=3]=`Short`,e})(ee$1||{});var Ye=(function(e){return e[e.Short=0]=`Short`,e[e.Medium=1]=`Medium`,e[e.Long=2]=`Long`,e[e.Full=3]=`Full`,e})(Ye||{});var _n$1={Decimal:0,Group:1,List:2,PercentSign:3,PlusSign:4,MinusSign:5,Exponential:6,SuperscriptingExponent:7,PerMille:8,Infinity:9,NaN:10,TimeSeparator:11,CurrencyDecimal:12,CurrencyGroup:13};function md(e){return Je(e)[he$2.LocaleId]}function pd(e,n,t){let r=Je(e);return dt$1(dt$1([r[he$2.DayPeriodsFormat],r[he$2.DayPeriodsStandalone]],n),t)}function hd(e,n,t){let r=Je(e);return dt$1(dt$1([r[he$2.DaysFormat],r[he$2.DaysStandalone]],n),t)}function gd(e,n,t){let r=Je(e);return dt$1(dt$1([r[he$2.MonthsFormat],r[he$2.MonthsStandalone]],n),t)}function vd(e,n){let r=Je(e)[he$2.Eras];return dt$1(r,n)}function fa$1(e,n){return dt$1(Je(e)[he$2.DateFormat],n)}function ua$1(e,n){return dt$1(Je(e)[he$2.TimeFormat],n)}function da$1(e,n){let r=Je(e)[he$2.DateTimeFormat];return dt$1(r,n)}function ma$1(e,n){let t=Je(e),r=t[he$2.NumberSymbols][n];if(typeof r>`u`){if(n===_n$1.CurrencyDecimal)return t[he$2.NumberSymbols][_n$1.Decimal];if(n===_n$1.CurrencyGroup)return t[he$2.NumberSymbols][_n$1.Group]}return r}function bd(e){if(!e[he$2.ExtraData])throw new S(2303,!1)}function yd(e){let n=Je(e);return bd(n),(n[he$2.ExtraData][2]||[]).map(r=>typeof r==`string`?Gc(r):[Gc(r[0]),Gc(r[1])])}function Md(e,n,t){let r=Je(e);bd(r);return dt$1(dt$1([r[he$2.ExtraData][0],r[he$2.ExtraData][1]],n)||[],t)||[]}function dt$1(e,n){for(let t=n;t>-1;t--)if(typeof e[t]<`u`)return e[t];throw new S(2304,!1)}function Gc(e){let[n,t]=e.split(`:`);return{hours:+n,minutes:+t}}var sS=/^(\d{4,})-?(\d\d)-?(\d\d)(?:T(\d\d)(?::?(\d\d)(?::?(\d\d)(?:\.(\d+))?)?)?(Z|([+-])(\d\d):?(\d\d))?)?$/;var d4=Object.create(null);var cS=/((?:[^BEGHLMOSWYZabcdhmswyz']+)|(?:'(?:[^']|'')*')|(?:G{1,5}|y{1,4}|Y{1,4}|M{1,5}|L{1,5}|w{1,2}|W{1}|d{1,2}|E{1,6}|c{1,6}|a{1,5}|b{1,5}|B{1,5}|h{1,2}|H{1,2}|m{1,2}|s{1,2}|S{1,3}|z{1,4}|Z{1,5}|O{1,4}))([\s\S]*)/;var lS=256;function Cd(e,n,t,r){let a=yS(e);fS(n),n=Sn$2(t,n)||n;let o=[],s;for(;n;)if(s=cS.exec(n),s){o=o.concat(s.slice(1));let f=o.pop();if(!f)break;n=f}else{o.push(n);break}let c=a.getTimezoneOffset();r&&(c=_d(r,c),a=bS(a,r));let l=``;return o.forEach(f=>{let u=gS(f);l+=u?u(a,t,c):f===`''`?`'`:f.replace(/(^'|'$)/g,``).replace(/''/g,`'`)}),l}function fS(e){if(e.length>lS)throw new S(2300,!1)}function v4(e,n,t){let r=/* @__PURE__ */ new Date(0);return r.setFullYear(e,n,t),r.setHours(0,0,0),r}function Sn$2(e,n){let t=md(e);if(d4[t]??=Object.create(null),d4[t][n])return d4[t][n];let r=``;switch(n){case`shortDate`:r=fa$1(e,Ye.Short);break;case`mediumDate`:r=fa$1(e,Ye.Medium);break;case`longDate`:r=fa$1(e,Ye.Long);break;case`fullDate`:r=fa$1(e,Ye.Full);break;case`shortTime`:r=ua$1(e,Ye.Short);break;case`mediumTime`:r=ua$1(e,Ye.Medium);break;case`longTime`:r=ua$1(e,Ye.Long);break;case`fullTime`:r=ua$1(e,Ye.Full);break;case`short`:let a=Sn$2(e,`shortTime`),i=Sn$2(e,`shortDate`);r=m4(da$1(e,Ye.Short),[a,i]);break;case`medium`:let o=Sn$2(e,`mediumTime`),s=Sn$2(e,`mediumDate`);r=m4(da$1(e,Ye.Medium),[o,s]);break;case`long`:let c=Sn$2(e,`longTime`),l=Sn$2(e,`longDate`);r=m4(da$1(e,Ye.Long),[c,l]);break;case`full`:let f=Sn$2(e,`fullTime`),u=Sn$2(e,`fullDate`);r=m4(da$1(e,Ye.Full),[f,u])}return r&&(d4[t][n]=r),r}function m4(e,n){return n&&(e=e.replace(/\{([^}]+)}/g,function(t,r){return Object.hasOwn(n,r)?n[r]:t})),e}function Nt(e,n,t=`-`,r,a){let i=``;(e<0||a&&e<=0)&&(a?e=-e+1:(e=-e,i=t));let o=String(e);for(;o.length<n;)o=`0`+o;return r&&(o=o.slice(o.length-n)),i+o}function uS(e,n){return Nt(e,3).substring(0,n)}function _e$2(e,n,t=0,r=!1,a=!1){return function(i,o){let s=dS(e,i);if((t>0||s>-t)&&(s+=t),e===3)s===0&&t===-12&&(s=12);else if(e===6)return uS(s,n);let c=ma$1(o,_n$1.MinusSign);return Nt(s,n,c,r,a)}}function dS(e,n){switch(e){case 0:return n.getFullYear();case 1:return n.getMonth();case 2:return n.getDate();case 3:return n.getHours();case 4:return n.getMinutes();case 5:return n.getSeconds();case 6:return n.getMilliseconds();case 7:return n.getDay();default:throw new S(2301,!1)}}function ne$1(e,n,t=Oe$2.Format,r=!1){return function(a,i){return mS(a,i,e,n,t,r)}}function mS(e,n,t,r,a,i){switch(t){case 2:return gd(n,a,r)[e.getMonth()];case 1:return hd(n,a,r)[e.getDay()];case 0:let o=e.getHours(),s=e.getMinutes();if(i){let l=yd(n),f=Md(n,a,r),u=l.findIndex(m=>{if(Array.isArray(m)){let[d,h]=m,g=o>=d.hours&&s>=d.minutes,b=o<h.hours||o===h.hours&&s<h.minutes;if(d.hours<h.hours){if(g&&b)return!0}else if(g||b)return!0}else if(m.hours===o&&m.minutes===s)return!0;return!1});if(u!==-1)return f[u]}return pd(n,a,r)[o<12?0:1];case 3:return vd(n,r)[e.getFullYear()<=0?0:1];default:throw new S(2302,!1)}}function p4(e){return function(n,t,r){let a=-1*r,i=ma$1(t,_n$1.MinusSign),o=a>0?Math.floor(a/60):Math.ceil(a/60);switch(e){case 0:return(a>=0?`+`:``)+Nt(o,2,i)+Nt(Math.abs(a%60),2,i);case 1:return`GMT`+(a>=0?`+`:``)+Nt(o,1,i);case 2:return`GMT`+(a>=0?`+`:``)+Nt(o,2,i)+`:`+Nt(Math.abs(a%60),2,i);case 3:return r===0?`Z`:(a>=0?`+`:``)+Nt(o,2,i)+`:`+Nt(Math.abs(a%60),2,i);default:throw new S(2310,!1)}}}var pS=0;var g4=4;function hS(e){let n=v4(e,pS,1).getDay();return v4(e,0,1+(n<=g4?g4:g4+7)-n)}function Sd(e){let n=e.getDay(),t=n===0?-3:g4-n;return v4(e.getFullYear(),e.getMonth(),e.getDate()+t)}function qc(e,n=!1){return function(t,r){let a;if(n){let i=new Date(t.getFullYear(),t.getMonth(),1).getDay()-1,o=t.getDate();a=1+Math.floor((o+i)/7)}else{let i=Sd(t),o=hS(i.getFullYear()),s=i.getTime()-o.getTime();a=1+Math.round(s/6048e5)}return Nt(a,e,ma$1(r,_n$1.MinusSign))}}function h4(e,n=!1){return function(t,r){return Nt(Sd(t).getFullYear(),e,ma$1(r,_n$1.MinusSign),n)}}var Yc=Object.create(null);function gS(e){if(Yc[e])return Yc[e];let n;switch(e){case`G`:case`GG`:case`GGG`:n=ne$1(3,ee$1.Abbreviated);break;case`GGGG`:n=ne$1(3,ee$1.Wide);break;case`GGGGG`:n=ne$1(3,ee$1.Narrow);break;case`y`:n=_e$2(0,1,0,!1,!0);break;case`yy`:n=_e$2(0,2,0,!0,!0);break;case`yyy`:n=_e$2(0,3,0,!1,!0);break;case`yyyy`:n=_e$2(0,4,0,!1,!0);break;case`Y`:n=h4(1);break;case`YY`:n=h4(2,!0);break;case`YYY`:n=h4(3);break;case`YYYY`:n=h4(4);break;case`M`:case`L`:n=_e$2(1,1,1);break;case`MM`:case`LL`:n=_e$2(1,2,1);break;case`MMM`:n=ne$1(2,ee$1.Abbreviated);break;case`MMMM`:n=ne$1(2,ee$1.Wide);break;case`MMMMM`:n=ne$1(2,ee$1.Narrow);break;case`LLL`:n=ne$1(2,ee$1.Abbreviated,Oe$2.Standalone);break;case`LLLL`:n=ne$1(2,ee$1.Wide,Oe$2.Standalone);break;case`LLLLL`:n=ne$1(2,ee$1.Narrow,Oe$2.Standalone);break;case`w`:n=qc(1);break;case`ww`:n=qc(2);break;case`W`:n=qc(1,!0);break;case`d`:n=_e$2(2,1);break;case`dd`:n=_e$2(2,2);break;case`c`:case`cc`:n=_e$2(7,1);break;case`ccc`:n=ne$1(1,ee$1.Abbreviated,Oe$2.Standalone);break;case`cccc`:n=ne$1(1,ee$1.Wide,Oe$2.Standalone);break;case`ccccc`:n=ne$1(1,ee$1.Narrow,Oe$2.Standalone);break;case`cccccc`:n=ne$1(1,ee$1.Short,Oe$2.Standalone);break;case`E`:case`EE`:case`EEE`:n=ne$1(1,ee$1.Abbreviated);break;case`EEEE`:n=ne$1(1,ee$1.Wide);break;case`EEEEE`:n=ne$1(1,ee$1.Narrow);break;case`EEEEEE`:n=ne$1(1,ee$1.Short);break;case`a`:case`aa`:case`aaa`:n=ne$1(0,ee$1.Abbreviated);break;case`aaaa`:n=ne$1(0,ee$1.Wide);break;case`aaaaa`:n=ne$1(0,ee$1.Narrow);break;case`b`:case`bb`:case`bbb`:n=ne$1(0,ee$1.Abbreviated,Oe$2.Standalone,!0);break;case`bbbb`:n=ne$1(0,ee$1.Wide,Oe$2.Standalone,!0);break;case`bbbbb`:n=ne$1(0,ee$1.Narrow,Oe$2.Standalone,!0);break;case`B`:case`BB`:case`BBB`:n=ne$1(0,ee$1.Abbreviated,Oe$2.Format,!0);break;case`BBBB`:n=ne$1(0,ee$1.Wide,Oe$2.Format,!0);break;case`BBBBB`:n=ne$1(0,ee$1.Narrow,Oe$2.Format,!0);break;case`h`:n=_e$2(3,1,-12);break;case`hh`:n=_e$2(3,2,-12);break;case`H`:n=_e$2(3,1);break;case`HH`:n=_e$2(3,2);break;case`m`:n=_e$2(4,1);break;case`mm`:n=_e$2(4,2);break;case`s`:n=_e$2(5,1);break;case`ss`:n=_e$2(5,2);break;case`S`:n=_e$2(6,1);break;case`SS`:n=_e$2(6,2);break;case`SSS`:n=_e$2(6,3);break;case`Z`:case`ZZ`:case`ZZZ`:n=p4(0);break;case`ZZZZZ`:n=p4(3);break;case`O`:case`OO`:case`OOO`:case`z`:case`zz`:case`zzz`:n=p4(1);break;case`OOOO`:case`ZZZZ`:case`zzzz`:n=p4(2);break;default:return null}return Yc[e]=n,n}function _d(e,n){e=e.replace(/:/g,``);let t=Date.parse(`Jan 01, 1970 00:00:00 `+e)/6e4;return isNaN(t)?n:t}function vS(e,n){return e=new Date(e.getTime()),e.setMinutes(e.getMinutes()+n),e}function bS(e,n,t){let a=e.getTimezoneOffset();return vS(e,-1*(_d(n,a)-a))}function yS(e){if(dd(e))return e;if(typeof e==`number`&&!isNaN(e))return new Date(e);if(typeof e==`string`){if(e=e.trim(),/^(\d{4}(-\d{1,2}(-\d{1,2})?)?)$/.test(e)){let[a,i=1,o=1]=e.split(`-`).map(s=>+s);return v4(a,i-1,o)}let t=parseFloat(e);if(!isNaN(e-t))return new Date(t);let r;if(r=e.match(sS))return MS(r)}let n=new Date(e);if(!dd(n))throw new S(2311,!1);return n}function MS(e){let n=/* @__PURE__ */ new Date(0),t=0,r=0,a=e[8]?n.setUTCFullYear:n.setFullYear,i=e[8]?n.setUTCHours:n.setHours;e[9]&&(t=Number(e[9]+e[10]),r=Number(e[9]+e[11])),a.call(n,Number(e[1]),Number(e[2])-1,Number(e[3]));let o=Number(e[4]||0)-t,s=Number(e[5]||0)-r,c=Number(e[6]||0),l=Math.floor(parseFloat(`0.`+(e[7]||0))*1e3);return i.call(n,o,s,c,l),n}function dd(e){return e instanceof Date&&!isNaN(e.valueOf())}var CS=(()=>{class e{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=p(j);constructor(t){this._viewContainerRef=t}ngOnChanges(t){if(this._shouldRecreateView(t)){let r=this._viewContainerRef;if(this._viewRef&&r.remove(r.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let a=this._createContextForwardProxy();this._viewRef=r.createEmbeddedView(this.ngTemplateOutlet,a,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector===`outlet`?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(t){return!!t.ngTemplateOutlet||!!t.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(t,r,a)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,r,a):!1,get:(t,r,a)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,r,a)}})}static ɵfac=function(r){return new(r||e)(Lt$1(He))};static ɵdir=J$1({type:e,selectors:[[``,`ngTemplateOutlet`,``]],inputs:{ngTemplateOutletContext:`ngTemplateOutletContext`,ngTemplateOutlet:`ngTemplateOutlet`,ngTemplateOutletInjector:`ngTemplateOutletInjector`},features:[hn$1]})}return e})();function Xc(e,n){return new S(2100,!1)}var Zc=class{createSubscription(n,t,r){return Ne$1(()=>n.subscribe({next:t,error:r}))}dispose(n){Ne$1(()=>n.unsubscribe())}};var Kc=class{createSubscription(n,t,r){return n.then(a=>t?.(a),a=>r?.(a)),{unsubscribe:()=>{t=null,r=null}}}dispose(n){n.unsubscribe()}};var SS=new Kc;var _S=new Zc;var wS=(()=>{class e{_ref;_latestValue=null;markForCheckOnValueUpdate=!0;_subscription=null;_obj=null;_strategy=null;applicationErrorHandler=p(fn$1);constructor(t){this._ref=t}ngOnDestroy(){this._subscription&&this._dispose(),this._ref=null}transform(t){if(!this._obj){if(t)try{this.markForCheckOnValueUpdate=!1,this._subscribe(t)}finally{this.markForCheckOnValueUpdate=!0}return this._latestValue}return t!==this._obj?(this._dispose(),this.transform(t)):this._latestValue}_subscribe(t){this._obj=t,this._strategy=this._selectStrategy(t),this._subscription=this._strategy.createSubscription(t,r=>this._updateLatestValue(t,r),r=>this.applicationErrorHandler(r))}_selectStrategy(t){if(na$1(t))return SS;if(Zo(t))return _S;throw Xc(e,t)}_dispose(){this._strategy.dispose(this._subscription),this._latestValue=null,this._subscription=null,this._obj=null}_updateLatestValue(t,r){t===this._obj&&(this._latestValue=r,this.markForCheckOnValueUpdate&&this._ref?.markForCheck())}static ɵfac=function(r){return new(r||e)(Lt$1(Kn$2,16))};static ɵpipe=Yn$2({name:`async`,type:e,pure:!1})}return e})();var xS=(()=>{class e{transform(t){return t==null?null:(LS(e,t),t.toLowerCase())}static ɵfac=function(r){return new(r||e)};static ɵpipe=Yn$2({name:`lowercase`,type:e,pure:!0})}return e})();function LS(e,n){if(typeof n!=`string`)throw Xc(e,n)}var DS=`mediumDate`;var wd=new y$1(``);var xd=new y$1(``);var zS=(()=>{class e{locale;defaultTimezone;defaultOptions;constructor(t,r,a){this.locale=t,this.defaultTimezone=r,this.defaultOptions=a}transform(t,r,a,i){if(t==null||t===``||t!==t)return null;try{let o=r??this.defaultOptions?.dateFormat??DS,s=a??this.defaultOptions?.timezone??this.defaultTimezone??void 0;return Cd(t,o,i||this.locale,s)}catch(o){throw Xc(e,o.message)}}static ɵfac=function(r){return new(r||e)(Lt$1(ta,16),Lt$1(wd,24),Lt$1(xd,24))};static ɵpipe=Yn$2({name:`date`,type:e,pure:!0})}return e})();var ES=(()=>{class e{transform(t){return JSON.stringify(t,null,2)}static ɵfac=function(r){return new(r||e)};static ɵpipe=Yn$2({name:`json`,type:e,pure:!1})}return e})();function Qc(e,n){n=encodeURIComponent(n);for(let t of e.split(`;`)){let r=t.indexOf(`=`),[a,i]=r==-1?[t,``]:[t.slice(0,r),t.slice(r+1)];if(a.trim()!==n)continue;let o=i;try{o=decodeURIComponent(i)}catch(s){}return o.length>1&&o[0]===`"`&&o[o.length-1]===`"`&&(o=o.slice(1,-1)),o}return null}function W$(e,n,t){return vc(e,n,t)}var Jc=`browser`;function zd(e){return e===Jc}function Ld(e){return e.replace(/\\/g,`\\\\`).replace(/[\n\r\f\0]/g,``).replace(/"/g,`\\"`)}var Ed=e=>e.src;var TS=new y$1(``,{factory:()=>Ed});var Dd=/^((\s*\d+w\s*(,|$)){1,})$/;var kS=[1,2];var AS=640;var RS=1920;var OS=1080;var G$=(()=>{class e{imageLoader=p(TS);config=PS(p(mo));renderer=p(qe$1);imgElement=p(U).nativeElement;injector=p(j);destroyRef=p(Me$3);lcpObserver;_renderedSrc=null;ngSrc;ngSrcset;sizes;width;height;decoding;loading;priority=!1;loaderParams;disableOptimizedSrcset=!1;fill=!1;placeholder;placeholderConfig;src;srcset;constructor(){this.destroyRef.onDestroy(()=>{this.renderer.removeAttribute(this.imgElement,`loading`)})}ngOnInit(){xt$1(`NgOptimizedImage`),this.placeholder&&this.removePlaceholderOnLoad(this.imgElement),this.setHostAttributes()}setHostAttributes(){this.fill?this.sizes||=`100vw`:(this.setHostAttribute(`width`,this.width.toString()),this.setHostAttribute(`height`,this.height.toString())),this.setHostAttribute(`loading`,this.getLoadingBehavior()),this.setHostAttribute(`fetchpriority`,this.getFetchPriority()),this.setHostAttribute(`decoding`,this.getDecoding()),this.setHostAttribute(`ng-img`,`true`);this.updateSrcAndSrcset();this.sizes?this.getLoadingBehavior()===`lazy`?this.setHostAttribute(`sizes`,`auto, `+this.sizes):this.setHostAttribute(`sizes`,this.sizes):this.ngSrcset&&Dd.test(this.ngSrcset)&&this.getLoadingBehavior()===`lazy`&&this.setHostAttribute(`sizes`,`auto, 100vw`)}ngOnChanges(t){if(t.ngSrc&&!t.ngSrc.isFirstChange()){this._renderedSrc;this.updateSrcAndSrcset(!0)}}getAspectRatio(){return this.width&&this.height&&this.height!==0?this.width/this.height:null}callImageLoader(t){let r=t;this.loaderParams&&(r.loaderParams=this.loaderParams);let a=this.getAspectRatio();return a!==null&&r.width&&(r.height=Math.round(r.width/a)),this.imageLoader(r)}getLoadingBehavior(){return!this.priority&&this.loading!==void 0?this.loading:this.priority?`eager`:`lazy`}getFetchPriority(){return this.priority?`high`:`auto`}getDecoding(){return this.priority?`sync`:this.decoding??`auto`}getRewrittenSrc(){if(!this._renderedSrc){let t={src:this.ngSrc};this._renderedSrc=this.callImageLoader(t)}return this._renderedSrc}getRewrittenSrcset(){let t=Dd.test(this.ngSrcset);return this.ngSrcset.split(`,`).filter(a=>a!==``).map(a=>{a=a.trim();let i=t?parseFloat(a):parseFloat(a)*this.width;return`${this.callImageLoader({src:this.ngSrc,width:i})} ${a}`}).join(`, `)}getAutomaticSrcset(){return this.sizes?this.getResponsiveSrcset():this.getFixedSrcset()}getResponsiveSrcset(){let{breakpoints:t}=this.config,r=t;return this.sizes?.trim()===`100vw`&&(r=t.filter(i=>i>=AS)),r.map(i=>`${this.callImageLoader({src:this.ngSrc,width:i})} ${i}w`).join(`, `)}updateSrcAndSrcset(t=!1){t&&(this._renderedSrc=null);let r=this.getRewrittenSrc();this.setHostAttribute(`src`,r);let a;return this.ngSrcset?a=this.getRewrittenSrcset():this.shouldGenerateAutomaticSrcset()&&(a=this.getAutomaticSrcset()),a?this.setHostAttribute(`srcset`,a):this.disableOptimizedSrcset&&this.srcset&&this.setHostAttribute(`srcset`,this.srcset),a}getFixedSrcset(){return kS.map(r=>`${this.callImageLoader({src:this.ngSrc,width:this.width*r})} ${r}x`).join(`, `)}shouldGenerateAutomaticSrcset(){let t=!1;return this.sizes||(t=this.width>RS||this.height>OS),!this.disableOptimizedSrcset&&!this.srcset&&this.imageLoader!==Ed&&!t}generatePlaceholder(t){let{placeholderResolution:r}=this.config;return t===!0?`url("${Ld(this.callImageLoader({src:this.ngSrc,width:r,isPlaceholder:!0}))}")`:typeof t==`string`?`url("${Ld(t)}")`:null}shouldBlurPlaceholder(t){return!t||!Object.hasOwn(t,`blur`)?!0:!!t.blur}removePlaceholderOnLoad(t){let r=()=>{let o=this.injector.get(Kn$2);a(),i(),this.placeholder=!1,o.markForCheck()},a=this.renderer.listen(t,`load`,r),i=this.renderer.listen(t,`error`,r);this.destroyRef.onDestroy(()=>{a(),i()}),FS(t,r)}setHostAttribute(t,r){this.renderer.setAttribute(this.imgElement,t,r)}static ɵfac=function(r){return new(r||e)};static ɵdir=J$1({type:e,selectors:[[`img`,`ngSrc`,``]],hostVars:18,hostBindings:function(r,a){r&2&&aa$1(`position`,a.fill?`absolute`:null)(`width`,a.fill?`100%`:null)(`height`,a.fill?`100%`:null)(`inset`,a.fill?`0`:null)(`background-size`,a.placeholder?`cover`:null)(`background-position`,a.placeholder?`50% 50%`:null)(`background-repeat`,a.placeholder?`no-repeat`:null)(`background-image`,a.placeholder?a.generatePlaceholder(a.placeholder):null)(`filter`,a.placeholder&&a.shouldBlurPlaceholder(a.placeholderConfig)?`blur(15px)`:null)},inputs:{ngSrc:[2,`ngSrc`,`ngSrc`,BS],ngSrcset:`ngSrcset`,sizes:`sizes`,width:[2,`width`,`width`,ca$1],height:[2,`height`,`height`,ca$1],decoding:`decoding`,loading:`loading`,priority:[2,`priority`,`priority`,le$1],loaderParams:`loaderParams`,disableOptimizedSrcset:[2,`disableOptimizedSrcset`,`disableOptimizedSrcset`,le$1],fill:[2,`fill`,`fill`,le$1],placeholder:[2,`placeholder`,`placeholder`,jS],placeholderConfig:`placeholderConfig`,src:`src`,srcset:`srcset`},features:[hn$1]})}return e})();function PS(e){let n={};return e.breakpoints&&(n.breakpoints=e.breakpoints.sort((t,r)=>t-r)),Object.assign({},uo,e,n)}function FS(e,n){e.complete&&e.naturalWidth&&n()}function BS(e){return typeof e==`string`?e:Re$1(e)}function jS(e){return typeof e==`string`&&e!==`true`&&e!==`false`&&e!==``?e:le$1(e)}var pa$1=class{_doc;constructor(n){this._doc=n}manager};var b4=(()=>{class e extends pa$1{constructor(t){super(t)}supports(t){return!0}addEventListener(t,r,a,i){return t.addEventListener(r,a,i),()=>this.removeEventListener(t,r,a,i)}removeEventListener(t,r,a,i){return t.removeEventListener(r,a,i)}static ɵfac=function(r){return new(r||e)(H$1(k$1))};static ɵprov=P$1({token:e,factory:e.ɵfac})}return e})();var C4=new y$1(``);var rl=(()=>{class e{_zone;_plugins;_eventNameToPlugin=/* @__PURE__ */ new Map;constructor(t,r){this._zone=r,t.forEach(o=>{o.manager=this});let a=t.filter(o=>!(o instanceof b4));this._plugins=a.slice().reverse();let i=t.find(o=>o instanceof b4);i&&this._plugins.push(i)}addEventListener(t,r,a,i){return this._findPluginFor(r).addEventListener(t,r,a,i)}getZone(){return this._zone}_findPluginFor(t){let r=this._eventNameToPlugin.get(t);if(r)return r;if(r=this._plugins.find(i=>i.supports(t)),!r)throw new S(-5101,!1);return this._eventNameToPlugin.set(t,r),r}static ɵfac=function(r){return new(r||e)(H$1(C4),H$1(A))};static ɵprov=P$1({token:e,factory:e.ɵfac})}return e})();var el=`ng-app-id`;function Nd(e){for(let n of e)n.remove()}function Id(e,n){let t=n.createElement(`style`);return t.textContent=e,t}function HS(e,n,t,r){let a=e.head?.querySelectorAll(`style[${el}="${n}"],link[${el}="${n}"]`);if(!a||a.length===0)return!1;for(let i of a)i.removeAttribute(el),i instanceof HTMLLinkElement?r.set(i.href.slice(i.href.lastIndexOf(`/`)+1),{usage:0,elements:[i]}):i.textContent&&t.set(i.textContent,{usage:0,elements:[i]});return!0}function nl(e,n){let t=n.createElement(`link`);return t.setAttribute(`rel`,`stylesheet`),t.setAttribute(`href`,e),t}var al=(()=>{class e{doc;appId;nonce;inline=/* @__PURE__ */ new Map;external=/* @__PURE__ */ new Map;hosts=/* @__PURE__ */ new Set;constructor(t,r,a,i={}){this.doc=t,this.appId=r,this.nonce=a,HS(t,r,this.inline,this.external)&&this.hosts.add(t.head)}addStyles(t,r){for(let a of t)this.addUsage(a,this.inline,Id);r?.forEach(a=>this.addUsage(a,this.external,nl))}removeStyles(t,r){for(let a of t)this.removeUsage(a,this.inline);r?.forEach(a=>this.removeUsage(a,this.external))}addUsage(t,r,a){let i=r.get(t);i?i.usage++:r.set(t,{usage:1,elements:[...this.hosts].map(o=>this.addElement(o,a(t,this.doc)))})}removeUsage(t,r){let a=r.get(t);a&&(a.usage--,a.usage<=0&&(Nd(a.elements),r.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])Nd(t);this.hosts.clear()}addHost(t){if(!this.hosts.has(t)){this.hosts.add(t);for(let[r,{elements:a}]of this.inline)a.push(this.addElement(t,Id(r,this.doc)));for(let[r,{elements:a}]of this.external)a.push(this.addElement(t,nl(r,this.doc)))}}removeHost(t){this.hosts.delete(t);for(let r of[...this.inline.values(),...this.external.values()]){let a=[];for(let i of r.elements)i.parentNode===t?i.remove():a.push(i);r.elements=a}}addElement(t,r){return this.nonce&&r.setAttribute(`nonce`,this.nonce),t.appendChild(r)}static ɵfac=function(r){return new(r||e)(H$1(k$1),H$1(un$1),H$1($n$1,8),H$1(T2))};static ɵprov=P$1({token:e,factory:e.ɵfac})}return e})();var tl={svg:`http://www.w3.org/2000/svg`,xhtml:`http://www.w3.org/1999/xhtml`,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`,math:`http://www.w3.org/1998/Math/MathML`};var il=/%COMP%/g;var kd=`%COMP%`;var VS=`_nghost-${kd}`;var US=`_ngcontent-${kd}`;var $S=!0;var WS=new y$1(``,{factory:()=>$S});var GS=new y$1(``);function qS(e){return US.replace(il,e)}function YS(e){return VS.replace(il,e)}function Ad(e,n){return n.map(t=>t.replace(il,e))}var ol=(()=>{class e{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=/* @__PURE__ */ new Map;defaultRenderer;cssVarNamespace;constructor(t,r,a,i,o,s,c=null,l=null,f=null){this.eventManager=t,this.sharedStylesHost=r,this.appId=a,this.removeStylesOnCompDestroy=i,this.doc=o,this.ngZone=s,this.nonce=c,this.tracingService=l,this.cssVarNamespace=f??``,this.defaultRenderer=new ha$1(t,o,s,this.tracingService,this.cssVarNamespace)}createRenderer(t,r){if(!t||!r)return this.defaultRenderer;let a=this.getOrCreateRenderer(t,r);return a instanceof M4?a.applyToHost(t):a instanceof ga$1&&a.applyStyles(),a}getOrCreateRenderer(t,r){let a=this.rendererByCompId,i=a.get(r.id);if(!i){let o=this.doc,s=this.ngZone,c=this.eventManager,l=this.sharedStylesHost,f=this.removeStylesOnCompDestroy,u=this.tracingService;switch(r.encapsulation){case wt$1.Emulated:i=new M4(c,l,r,this.appId,f,o,s,u,this.cssVarNamespace);break;case wt$1.ShadowDom:return new y4(c,t,r,o,s,this.nonce,u,this.cssVarNamespace,l);case wt$1.ExperimentalIsolatedShadowDom:return new y4(c,t,r,o,s,this.nonce,u,this.cssVarNamespace);default:i=new ga$1(c,l,r,f,o,s,u,this.cssVarNamespace)}a.set(r.id,i)}return i}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static ɵfac=function(r){return new(r||e)(H$1(rl),H$1(V2),H$1(un$1),H$1(WS),H$1(k$1),H$1(A),H$1($n$1),H$1(Zt$1,8),H$1(GS,8))};static ɵprov=P$1({token:e,factory:e.ɵfac})}return e})();var ha$1=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,t,r,a,i=``){this.eventManager=n,this.doc=t,this.ngZone=r,this.tracingService=a,this.cssVarNamespace=i}destroy(){}destroyNode=null;createElement(n,t){return t?this.doc.createElementNS(tl[t]||t,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,t){(Td(n)?n.content:n).appendChild(t)}insertBefore(n,t,r){if(n){let a=Td(n)?n.content:n;if(r!=null&&r.parentNode!==a)throw new S(-5106,!1);a.insertBefore(t,r)}}removeChild(n,t){t.remove()}selectRootElement(n,t){let r=typeof n==`string`?this.doc.querySelector(n):n;if(!r)throw new S(-5104,!1);return t||(r.textContent=``),r}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,t,r,a){if(a){t=a+`:`+t;let i=tl[a];i?n.setAttributeNS(i,t,r):n.setAttribute(t,r)}else n.setAttribute(t,r)}removeAttribute(n,t,r){if(r){let a=tl[r];a?n.removeAttributeNS(a,t):n.removeAttribute(`${r}:${t}`)}else n.removeAttribute(t)}addClass(n,t){n.classList.add(t)}removeClass(n,t){n.classList.remove(t)}setStyle(n,t,r,a){let i=t.startsWith(`--`);i&&(t=t.replace(`%NS%`,this.cssVarNamespace)),i||a&(qt$2.DashCase|qt$2.Important)?n.style.setProperty(t,r,a&qt$2.Important?`important`:``):n.style[t]=r}removeStyle(n,t,r){let a=t.startsWith(`--`);a&&(t=t.replace(`%NS%`,this.cssVarNamespace)),a||r&qt$2.DashCase?n.style.removeProperty(t):n.style[t]=``}setProperty(n,t,r){n!=null&&(n[t]=r)}setValue(n,t){n.nodeValue=t}listen(n,t,r,a){if(typeof n==`string`&&(n=Cn$2().getGlobalEventTarget(this.doc,n),!n))throw new S(-5102,!1);let i=this.decoratePreventDefault(r);return this.tracingService?.wrapEventListener&&(i=this.tracingService.wrapEventListener(n,t,i)),this.eventManager.addEventListener(n,t,i,a)}decoratePreventDefault(n){return t=>{if(t===`__ngUnwrap__`)return n;n(t)===!1&&t.preventDefault()}}};function Td(e){return e.tagName===`TEMPLATE`&&e.content!==void 0}var y4=class extends ha$1{hostEl;sharedStylesHost;shadowRoot;constructor(n,t,r,a,i,o,s,c,l){super(n,a,i,s,c),this.hostEl=t,this.sharedStylesHost=l,this.shadowRoot=t.attachShadow({mode:`open`}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let f=r.styles;f=Ad(r.id,f).map(m=>m.replace(/%NS%/g,c));for(let m of f){let d=document.createElement(`style`);o&&d.setAttribute(`nonce`,o),d.textContent=m,this.shadowRoot.appendChild(d)}let u=r.getExternalStyles?.();if(u)for(let m of u){let d=nl(m,a);o&&d.setAttribute(`nonce`,o),this.shadowRoot.appendChild(d)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,t){return super.appendChild(this.nodeOrShadowRoot(n),t)}insertBefore(n,t,r){return super.insertBefore(this.nodeOrShadowRoot(n),t,r)}removeChild(n,t){return super.removeChild(null,t)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}};var ga$1=class extends ha$1{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,t,r,a,i,o,s,c,l){super(n,i,o,s,c),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=a;let f=r.styles,u=l?Ad(l,f):f;this.styles=u.map(m=>m.replace(/%NS%/g,c)),this.styleUrls=r.getExternalStyles?.(l)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&X0.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}};var M4=class extends ga$1{contentAttr;hostAttr;constructor(n,t,r,a,i,o,s,c,l){let f=a+`-`+r.id;super(n,t,r,i,o,s,c,l,f),this.contentAttr=qS(f),this.hostAttr=YS(f)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,``)}createElement(n,t){let r=super.createElement(n,t);return super.setAttribute(r,this.contentAttr,``),r}};var S4=class e extends la$1{supportsDOMEvents=!0;static makeCurrent(){Wc(new e)}onAndCancel(n,t,r,a){return n.addEventListener(t,r,a),()=>{n.removeEventListener(t,r,a)}}dispatchEvent(n,t){n.dispatchEvent(t)}remove(n){n.remove()}createElement(n,t){return t=t||this.getDefaultDocument(),t.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument(`fakeTitle`)}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,t){return t===`window`?window:t===`document`?n:t===`body`?n.body:null}getBaseHref(n){let t=ZS();return t==null?null:KS(t)}resetBaseElement(){va$2=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return Qc(document.cookie,n)}};var va$2=null;function ZS(){return va$2=va$2||document.head.querySelector(`base`),va$2?va$2.getAttribute(`href`):null}function KS(e){return new URL(e,document.baseURI).pathname}var Rd=[`alt`,`control`,`meta`,`shift`];var XS={"\b":`Backspace`,"	":`Tab`,"":`Delete`,"\x1B":`Escape`,Del:`Delete`,Esc:`Escape`,Left:`ArrowLeft`,Right:`ArrowRight`,Up:`ArrowUp`,Down:`ArrowDown`,Menu:`ContextMenu`,Scroll:`ScrollLock`,Win:`OS`};var QS={alt:e=>e.altKey,control:e=>e.ctrlKey,meta:e=>e.metaKey,shift:e=>e.shiftKey};var Od=(()=>{class e extends pa$1{constructor(t){super(t)}supports(t){return e.parseEventName(t)!=null}addEventListener(t,r,a,i){let o=e.parseEventName(r),s=e.eventCallback(o.fullKey,a,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Cn$2().onAndCancel(t,o.domEventName,s,i))}static parseEventName(t){let r=t.toLowerCase().split(`.`),a=r.shift();if(r.length===0||!(a===`keydown`||a===`keyup`))return null;let i=e._normalizeKey(r.pop()),o=``,s=r.indexOf(`code`);if(s>-1&&(r.splice(s,1),o=`code.`),Rd.forEach(l=>{let f=r.indexOf(l);f>-1&&(r.splice(f,1),o+=l+`.`)}),o+=i,r.length!=0||i.length===0)return null;let c={};return c.domEventName=a,c.fullKey=o,c}static matchEventFullKeyCode(t,r){let a=XS[t.key]||t.key,i=``;return r.indexOf(`code.`)>-1&&(a=t.code,i=`code.`),a==null||!a?!1:(a=a.toLowerCase(),a===` `?a=`space`:a===`.`&&(a=`dot`),Rd.forEach(o=>{if(o!==a){let s=QS[o];s(t)&&(i+=o+`.`)}}),i+=a,i===r)}static eventCallback(t,r,a){return i=>{e.matchEventFullKeyCode(i,t)&&a.runGuarded(()=>r(i))}}static _normalizeKey(t){return t===`esc`?`escape`:t}static ɵfac=function(r){return new(r||e)(H$1(k$1))};static ɵprov=P$1({token:e,factory:e.ɵfac})}return e})();function JS(e,n,t){return n1(this,null,function*(){return id(L({rootComponent:e},e_(n,t)))})}function e_(e,n){return{platformRef:n?.platformRef,appProviders:[...i_,...e?.providers??[]],platformProviders:a_}}function t_(){S4.makeCurrent()}function n_(){return new nt$1}function r_(){return P0(document),document}var a_=[{provide:T2,useValue:Jc},{provide:fo,useValue:t_,multi:!0},{provide:k$1,useFactory:r_}];var i_=[{provide:Er,useValue:`root`},{provide:nt$1,useFactory:n_},{provide:C4,useClass:b4,multi:!0},{provide:C4,useClass:Od,multi:!0},ol,{provide:V2,useClass:al},{provide:al,useExisting:V2},rl,{provide:Ee$2,useExisting:ol},[]];var ba$2=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵprov=P$1({token:e,factory:function(r){let a=null;return r?a=new(r||e):a=H$1(o_),a},providedIn:`root`})}return e})();var o_=(()=>{class e extends ba$2{_doc=p(k$1);sanitize(t,r){if(r==null)return null;switch(t){case re.NONE:return r;case re.HTML:return gn$1(r,`HTML`)?Re$1(r):Ho(this._doc,String(r)).toString();case re.STYLE:return gn$1(r,`Style`)?Re$1(r):r;case re.SCRIPT:if(gn$1(r,`Script`))return Re$1(r);throw new S(5200,!1);case re.URL:return gn$1(r,`URL`)?Re$1(r):Xr(String(r));case re.RESOURCE_URL:if(gn$1(r,`ResourceURL`))return Re$1(r);throw new S(-5201,!1);default:throw new S(5202,!1)}}bypassSecurityTrustHtml(t){return U0(t)}bypassSecurityTrustStyle(t){return $0(t)}bypassSecurityTrustScript(t){return W0(t)}bypassSecurityTrustUrl(t){return G0(t)}bypassSecurityTrustResourceUrl(t){return q0(t)}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();function ya$2(e){return e.buttons===0||e.detail===0}function Ma$2(e){let n=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}var sl;function Pd(){if(sl==null){let e=typeof document<`u`?document.head:null;sl=!!(e&&(e.createShadowRoot||e.attachShadow))}return sl}function cl(e){if(Pd()){let n=e.getRootNode?e.getRootNode():null;if(typeof ShadowRoot<`u`&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function s_(){let e=typeof document<`u`&&document?document.activeElement:null;for(;e&&e.shadowRoot;){let n=e.shadowRoot.activeElement;if(n===e)break;e=n}return e}function Ue$1(e){if(e.composedPath)try{return e.composedPath()[0]}catch(n){}return e.target}var ll;try{ll=typeof Intl<`u`&&Intl.v8BreakIterator}catch(e){ll=!1}var ce$2=(()=>{class e{_platformId=p(T2);isBrowser=this._platformId?zd(this._platformId):typeof document==`object`&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||ll)&&typeof CSS<`u`&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!(`MSStream`in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var Ca$2;function Fd(){if(Ca$2==null&&typeof window<`u`)try{window.addEventListener(`test`,null,Object.defineProperty({},"passive",{get:()=>Ca$2=!0}))}finally{Ca$2=Ca$2||!1}return Ca$2}function Z1(e){return Fd()?e:!!e.capture}function G2(e,n=0){return Bd(e)?Number(e):arguments.length===2?n:0}function Bd(e){return!isNaN(parseFloat(e))&&!isNaN(Number(e))}function mt$1(e){return e instanceof U?e.nativeElement:e}var jd=new y$1(`cdk-input-modality-detector-options`);var Hd={ignoreKeys:[18,17,224,91,16]};var Vd=650;var fl={passive:!0,capture:!0};var Ud=(()=>{class e{_platform=p(ce$2);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new l2(null);_options;_lastTouchMs=0;_onKeydown=t=>{this._options?.ignoreKeys?.some(r=>r===t.keyCode)||(this._modality.next(`keyboard`),this._mostRecentTarget=Ue$1(t))};_onMousedown=t=>{Date.now()-this._lastTouchMs<Vd||(this._modality.next(ya$2(t)?`keyboard`:`mouse`),this._mostRecentTarget=Ue$1(t))};_onTouchstart=t=>{if(Ma$2(t)){this._modality.next(`keyboard`);return}this._lastTouchMs=Date.now(),this._modality.next(`touch`),this._mostRecentTarget=Ue$1(t)};constructor(){let t=p(A),r=p(k$1),a=p(jd,{optional:!0});if(this._options=L(L({},Hd),a),this.modalityDetected=this._modality.pipe(gr(1)),this.modalityChanged=this.modalityDetected.pipe(xi$1()),this._platform.isBrowser){let i=p(Ee$2).createRenderer(null,null);this._listenerCleanups=t.runOutsideAngular(()=>[i.listen(r,`keydown`,this._onKeydown,fl),i.listen(r,`mousedown`,this._onMousedown,fl),i.listen(r,`touchstart`,this._onTouchstart,fl)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(t=>t())}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var Sa$2=(function(e){return e[e.IMMEDIATE=0]=`IMMEDIATE`,e[e.EVENTUAL=1]=`EVENTUAL`,e})(Sa$2||{});var $d=new y$1(`cdk-focus-monitor-default-options`);var _4=Z1({passive:!0,capture:!0});var K1=(()=>{class e{_ngZone=p(A);_platform=p(ce$2);_inputModalityDetector=p(Ud);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=/* @__PURE__ */ new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=/* @__PURE__ */ new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=p(k$1);_stopInputModalityDetector=new E;constructor(){let t=p($d,{optional:!0});this._detectionMode=t?.detectionMode||Sa$2.IMMEDIATE}_rootNodeFocusAndBlurListener=t=>{let r=Ue$1(t);for(let a=r;a;a=a.parentElement)t.type===`focus`?this._onFocus(t,a):this._onBlur(t,a)};monitor(t,r=!1){let a=mt$1(t);if(!this._platform.isBrowser||a.nodeType!==1)return Ke();let i=cl(a)||this._document,o=this._elementInfo.get(a);if(o)return r&&(o.checkChildren=!0),o.subject;let s={checkChildren:r,subject:new E,rootNode:i};return this._elementInfo.set(a,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(t){let r=mt$1(t),a=this._elementInfo.get(r);a&&(a.subject.complete(),this._setClasses(r),this._elementInfo.delete(r),this._removeGlobalListeners(a))}focusVia(t,r,a){let i=mt$1(t);i===this._document.activeElement?this._getClosestElementsInfo(i).forEach(([s,c])=>this._originChanged(s,r,c)):(this._setOrigin(r),typeof i.focus==`function`&&i.focus(a))}ngOnDestroy(){this._elementInfo.forEach((t,r)=>this.stopMonitoring(r))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(t){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(t)?`touch`:`program`:this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:t&&this._isLastInteractionFromInputLabel(t)?`mouse`:`program`}_shouldBeAttributedToTouch(t){return this._detectionMode===Sa$2.EVENTUAL||!!t?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(t,r){t.classList.toggle(`cdk-focused`,!!r),t.classList.toggle(`cdk-touch-focused`,r===`touch`),t.classList.toggle(`cdk-keyboard-focused`,r===`keyboard`),t.classList.toggle(`cdk-mouse-focused`,r===`mouse`),t.classList.toggle(`cdk-program-focused`,r===`program`)}_setOrigin(t,r=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=t,this._originFromTouchInteraction=t===`touch`&&r,this._detectionMode===Sa$2.IMMEDIATE){clearTimeout(this._originTimeoutId);let a=this._originFromTouchInteraction?Vd:1;this._originTimeoutId=setTimeout(()=>this._origin=null,a)}})}_onFocus(t,r){let a=this._elementInfo.get(r),i=Ue$1(t);!a||!a.checkChildren&&r!==i||this._originChanged(r,this._getFocusOrigin(i),a)}_onBlur(t,r){let a=this._elementInfo.get(r);!a||a.checkChildren&&t.relatedTarget instanceof Node&&r.contains(t.relatedTarget)||(this._setClasses(r),this._emitOrigin(a,null))}_emitOrigin(t,r){t.subject.observers.length&&this._ngZone.run(()=>t.subject.next(r))}_registerGlobalListeners(t){if(!this._platform.isBrowser)return;let r=t.rootNode,a=this._rootNodeFocusListenerCount.get(r)||0;a||this._ngZone.runOutsideAngular(()=>{r.addEventListener(`focus`,this._rootNodeFocusAndBlurListener,_4),r.addEventListener(`blur`,this._rootNodeFocusAndBlurListener,_4)}),this._rootNodeFocusListenerCount.set(r,a+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener(`focus`,this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Le(this._stopInputModalityDetector)).subscribe(i=>{this._setOrigin(i,!0)}))}_removeGlobalListeners(t){let r=t.rootNode;if(this._rootNodeFocusListenerCount.has(r)){let a=this._rootNodeFocusListenerCount.get(r);a>1?this._rootNodeFocusListenerCount.set(r,a-1):(r.removeEventListener(`focus`,this._rootNodeFocusAndBlurListener,_4),r.removeEventListener(`blur`,this._rootNodeFocusAndBlurListener,_4),this._rootNodeFocusListenerCount.delete(r))}--this._monitoredElementCount||(this._getWindow().removeEventListener(`focus`,this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(t,r,a){this._setClasses(t,r),this._emitOrigin(a,r),this._lastFocusOrigin=r}_getClosestElementsInfo(t){let r=[];return this._elementInfo.forEach((a,i)=>{(i===t||a.checkChildren&&i.contains(t))&&r.push([i,a])}),r}_isLastInteractionFromInputLabel(t){let{_mostRecentTarget:r,mostRecentModality:a}=this._inputModalityDetector;if(a!==`mouse`||!r||r===t||t.nodeName!==`INPUT`&&t.nodeName!==`TEXTAREA`||t.disabled)return!1;let i=t.labels;if(i){for(let o=0;o<i.length;o++)if(i[o].contains(r))return!0}return!1}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var c_=(()=>{class e{_elementRef=p(U);_focusMonitor=p(K1);_monitorSubscription;_focusOrigin=null;cdkFocusChange=new oe$1;get focusOrigin(){return this._focusOrigin}ngAfterViewInit(){let t=this._elementRef.nativeElement;this._monitorSubscription=this._focusMonitor.monitor(t,t.nodeType===1&&t.hasAttribute(`cdkMonitorSubtreeFocus`)).subscribe(r=>{this._focusOrigin=r,this.cdkFocusChange.emit(r)})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._monitorSubscription?.unsubscribe()}static ɵfac=function(r){return new(r||e)};static ɵdir=J$1({type:e,selectors:[[``,`cdkMonitorElementFocus`,``],[``,`cdkMonitorSubtreeFocus`,``]],outputs:{cdkFocusChange:`cdkFocusChange`},exportAs:[`cdkMonitorFocus`]})}return e})();var w4=/* @__PURE__ */ new WeakMap;var pt$1=(()=>{class e{_appRef;_injector=p(j);_environmentInjector=p(De$1);load(t){let r=this._appRef=this._appRef||this._injector.get(zt$1),a=w4.get(r);a||(a={loaders:/* @__PURE__ */ new Set,refs:[]},w4.set(r,a),r.onDestroy(()=>{w4.get(r)?.refs.forEach(i=>i.destroy()),w4.delete(r)})),a.loaders.has(t)||(a.loaders.add(t),a.refs.push(c4(t,{environmentInjector:this._environmentInjector})))}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var L4=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵcmp=Se$1({type:e,selectors:[[`ng-component`]],exportAs:[`cdkVisuallyHidden`],decls:0,vars:0,template:function(r,a){},styles:[`.cdk-visually-hidden {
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
`],encapsulation:2})}return e})();var x4;function l_(){if(x4===void 0&&(x4=null,typeof window<`u`)){let e=window;if(e.trustedTypes!==void 0)try{x4=e.trustedTypes.createPolicy(`angular#components`,{createHTML:n=>n})}catch(n){console.error(n)}}return x4}function f_(e){return l_()?.createHTML(e)||e}function Wd(e,n,t){e.innerHTML=f_(t.sanitize(re.HTML,n)||``)}function X1(e){return Array.isArray(e)?e:[e]}var Gd=/* @__PURE__ */ new Set;var q2;var Q1=(()=>{class e{_platform=p(ce$2);_nonce=p($n$1,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):d_}matchMedia(t){return(this._platform.WEBKIT||this._platform.BLINK)&&u_(t,this._nonce),this._matchMedia(t)}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();function u_(e,n){if(!Gd.has(e))try{q2||(q2=document.createElement(`style`),n&&q2.setAttribute(`nonce`,n),q2.setAttribute(`type`,`text/css`),document.head.appendChild(q2)),q2.sheet&&(q2.sheet.insertRule(`@media ${e.replace(/[{}]/g,``)} {body{ }}`,0),Gd.add(e))}catch(t){console.error(t)}}function d_(e){return{matches:e===`all`||e===``,media:e,addListener:()=>{},removeListener:()=>{}}}var ul=(()=>{class e{_mediaMatcher=p(Q1);_zone=p(A);_queries=/* @__PURE__ */ new Map;_destroySubject=new E;ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(t){return qd(X1(t)).some(a=>this._registerQuery(a).mql.matches)}observe(t){let i=w3(qd(X1(t)).map(o=>this._registerQuery(o).observable));return i=yt$2(i.pipe(jt$1(1)),i.pipe(gr(1),u2(0))),i.pipe(ue$3(o=>{let s={matches:!1,breakpoints:{}};return o.forEach(({matches:c,query:l})=>{s.matches=s.matches||c,s.breakpoints[l]=c}),s}))}_registerQuery(t){if(this._queries.has(t))return this._queries.get(t);let r=this._mediaMatcher.matchMedia(t),i={observable:new I(o=>{let s=c=>this._zone.run(()=>o.next(c));return r.addListener(s),()=>{r.removeListener(s)}}).pipe(ur$1(r),ue$3(({matches:o})=>({query:t,matches:o})),Le(this._destroySubject)),mql:r};return this._queries.set(t,i),i}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();function qd(e){return e.map(n=>n.split(`,`)).reduce((n,t)=>n.concat(t)).map(n=>n.trim())}function m_(e){if(e.type===`characterData`&&e.target instanceof Comment)return!0;if(e.type===`childList`){for(let n=0;n<e.addedNodes.length;n++)if(!(e.addedNodes[n]instanceof Comment))return!1;for(let n=0;n<e.removedNodes.length;n++)if(!(e.removedNodes[n]instanceof Comment))return!1;return!0}return!1}var Yd=(()=>{class e{create(t){return typeof MutationObserver>`u`?null:new MutationObserver(t)}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var Zd=(()=>{class e{_mutationObserverFactory=p(Yd);_observedElements=/* @__PURE__ */ new Map;_ngZone=p(A);ngOnDestroy(){this._observedElements.forEach((t,r)=>this._cleanupObserver(r))}observe(t){let r=mt$1(t);return new I(a=>{let o=this._observeElement(r).pipe(ue$3(s=>s.filter(c=>!m_(c))),Pe(s=>!!s.length)).subscribe(s=>{this._ngZone.run(()=>{a.next(s)})});return()=>{o.unsubscribe(),this._unobserveElement(r)}})}_observeElement(t){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(t))this._observedElements.get(t).count++;else{let r=new E,a=this._mutationObserverFactory.create(i=>r.next(i));a&&a.observe(t,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(t,{observer:a,stream:r,count:1})}return this._observedElements.get(t).stream})}_unobserveElement(t){this._observedElements.has(t)&&(this._observedElements.get(t).count--,this._observedElements.get(t).count||this._cleanupObserver(t))}_cleanupObserver(t){if(this._observedElements.has(t)){let{observer:r,stream:a}=this._observedElements.get(t);r&&r.disconnect(),a.complete(),this._observedElements.delete(t)}}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var PG=(()=>{class e{_contentObserver=p(Zd);_elementRef=p(U);event=new oe$1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(t){this._debounce=G2(t),this._subscribe()}_debounce;_currentSubscription=null;ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let t=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?t.pipe(u2(this.debounce)):t).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static ɵfac=function(r){return new(r||e)};static ɵdir=J$1({type:e,selectors:[[``,`cdkObserveContent`,``]],inputs:{disabled:[2,`cdkObserveContentDisabled`,`disabled`,le$1],debounce:`debounce`},outputs:{event:`cdkObserveContent`},exportAs:[`cdkObserveContent`]})}return e})();var Kd=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=se$1({type:e});static ɵinj=ae({providers:[Yd]})}return e})();var p_=(()=>{class e{_platform=p(ce$2);isDisabled(t){return t.hasAttribute(`disabled`)}isVisible(t){return g_(t)&&getComputedStyle(t).visibility===`visible`}isTabbable(t){if(!this._platform.isBrowser)return!1;let r=h_(w_(t));if(r&&(Xd(r)===-1||!this.isVisible(r)))return!1;let a=t.nodeName.toLowerCase(),i=Xd(t);return t.hasAttribute(`contenteditable`)?i!==-1:a===`iframe`||a===`object`||this._platform.WEBKIT&&this._platform.IOS&&!S_(t)?!1:a===`audio`?t.hasAttribute(`controls`)?i!==-1:!1:a===`video`?i===-1?!1:i!==null?!0:this._platform.FIREFOX||t.hasAttribute(`controls`):t.tabIndex>=0}isFocusable(t,r){return __(t)&&!this.isDisabled(t)&&(r?.ignoreInert||!t.closest?.(`[inert]`))&&(r?.ignoreVisibility||this.isVisible(t))}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();function h_(e){try{return e.frameElement}catch(n){return null}}function g_(e){return!!(e.offsetWidth||e.offsetHeight||typeof e.getClientRects==`function`&&e.getClientRects().length)}function v_(e){let n=e.nodeName.toLowerCase();return n===`input`||n===`select`||n===`button`||n===`textarea`}function b_(e){return M_(e)&&e.type==`hidden`}function y_(e){return C_(e)&&e.hasAttribute(`href`)}function M_(e){return e.nodeName.toLowerCase()==`input`}function C_(e){return e.nodeName.toLowerCase()==`a`}function e9(e){if(!e.hasAttribute(`tabindex`)||e.tabIndex===void 0)return!1;let n=e.getAttribute(`tabindex`);return!!(n&&!isNaN(parseInt(n,10)))}function Xd(e){if(!e9(e))return null;let n=parseInt(e.getAttribute(`tabindex`)||``,10);return isNaN(n)?-1:n}function S_(e){let n=e.nodeName.toLowerCase(),t=n===`input`&&e.type;return t===`text`||t===`password`||n===`select`||n===`textarea`}function __(e){return b_(e)?!1:v_(e)||y_(e)||e.hasAttribute(`contenteditable`)||e9(e)}function w_(e){return e.ownerDocument&&e.ownerDocument.defaultView||window}var ml=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>{!this.focusLastTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};endAnchorListener=()=>{!this.focusFirstTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};get enabled(){return this._enabled}set enabled(n){this._enabled=n,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor))}_enabled=!0;constructor(n,t,r,a,i=!1,o){this._element=n,this._checker=t,this._ngZone=r,this._document=a,this._injector=o,i||this.attachAnchors()}destroy(){let n=this._startAnchor,t=this._endAnchor;n&&(n.removeEventListener(`focus`,this.startAnchorListener),n.remove()),t&&(t.removeEventListener(`focus`,this.endAnchorListener),t.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener(`focus`,this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener(`focus`,this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(n){return new Promise(t=>{this._executeOnStable(()=>t(this.focusInitialElement(n)))})}focusFirstTabbableElementWhenReady(n){return new Promise(t=>{this._executeOnStable(()=>t(this.focusFirstTabbableElement(n)))})}focusLastTabbableElementWhenReady(n){return new Promise(t=>{this._executeOnStable(()=>t(this.focusLastTabbableElement(n)))})}_getRegionBoundary(n){let t=this._element.querySelectorAll(`[cdk-focus-region-${n}], [cdkFocusRegion${n}], [cdk-focus-${n}]`);return n==`start`?t.length?t[0]:this._getFirstTabbableElement(this._element):t.length?t[t.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(n){let t=this._element.querySelector(`[cdk-focus-initial], [cdkFocusInitial]`);if(t){if(!this._checker.isFocusable(t)){let r=this._getFirstTabbableElement(t);return r?.focus(n),!!r}return t.focus(n),!0}return this.focusFirstTabbableElement(n)}focusFirstTabbableElement(n){let t=this._getRegionBoundary(`start`);return t&&t.focus(n),!!t}focusLastTabbableElement(n){let t=this._getRegionBoundary(`end`);return t&&t.focus(n),!!t}hasAttached(){return this._hasAttached}_getFirstTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let t=n.children;for(let r=0;r<t.length;r++){let a=t[r].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(t[r]):null;if(a)return a}return null}_getLastTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let t=n.children;for(let r=t.length-1;r>=0;r--){let a=t[r].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(t[r]):null;if(a)return a}return null}_createAnchor(){let n=this._document.createElement(`div`);return this._toggleAnchorTabIndex(this._enabled,n),n.classList.add(`cdk-visually-hidden`),n.classList.add(`cdk-focus-trap-anchor`),n.setAttribute(`aria-hidden`,`true`),n}_toggleAnchorTabIndex(n,t){n?t.setAttribute(`tabindex`,`0`):t.removeAttribute(`tabindex`)}toggleAnchors(n){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor))}_executeOnStable(n){Kt$2(n,{injector:this._injector})}};var x_=(()=>{class e{_checker=p(p_);_ngZone=p(A);_document=p(k$1);_injector=p(j);constructor(){p(pt$1).load(L4)}create(t,r=!1){return new ml(t,this._checker,this._ngZone,this._document,r,this._injector)}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var t9=new y$1(`liveAnnouncerElement`,{providedIn:`root`,factory:()=>null});var n9=new y$1(`LIVE_ANNOUNCER_DEFAULT_OPTIONS`);var L_=0;var D_=(()=>{class e{_ngZone=p(A);_defaultOptions=p(n9,{optional:!0});_liveElement;_document=p(k$1);_sanitizer=p(ba$2);_previousTimeout;_currentPromise;_currentResolve;constructor(){let t=p(t9,{optional:!0});this._liveElement=t||this._createLiveElement()}announce(t,...r){let a=this._defaultOptions,i,o;return r.length===1&&typeof r[0]==`number`?o=r[0]:[i,o]=r,this.clear(),clearTimeout(this._previousTimeout),i||(i=a&&a.politeness?a.politeness:`polite`),o==null&&a&&(o=a.duration),this._liveElement.setAttribute(`aria-live`,i),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!t||typeof t==`string`?this._liveElement.textContent=t:Wd(this._liveElement,t,this._sanitizer),typeof o==`number`&&(this._previousTimeout=setTimeout(()=>this.clear(),o)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent=``)}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let t=`cdk-live-announcer-element`,r=this._document.getElementsByClassName(t),a=this._document.createElement(`div`);for(let i=0;i<r.length;i++)r[i].remove();return a.classList.add(t),a.classList.add(`cdk-visually-hidden`),a.setAttribute(`aria-atomic`,`true`),a.setAttribute(`aria-live`,`polite`),a.id=`cdk-live-announcer-${L_++}`,this._document.body.appendChild(a),a}_exposeAnnouncerToModals(t){let r=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let a=0;a<r.length;a++){let i=r[a],o=i.getAttribute(`aria-owns`);o?o.indexOf(t)===-1&&i.setAttribute(`aria-owns`,o+` `+t):i.setAttribute(`aria-owns`,t)}}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var Qn$2=(function(e){return e[e.NONE=0]=`NONE`,e[e.BLACK_ON_WHITE=1]=`BLACK_ON_WHITE`,e[e.WHITE_ON_BLACK=2]=`WHITE_ON_BLACK`,e})(Qn$2||{});var Qd=`cdk-high-contrast-black-on-white`;var Jd=`cdk-high-contrast-white-on-black`;var dl=`cdk-high-contrast-active`;var r9=(()=>{class e{_platform=p(ce$2);_hasCheckedHighContrastMode=!1;_document=p(k$1);_breakpointSubscription;constructor(){this._breakpointSubscription=p(ul).observe(`(forced-colors: active)`).subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=!1,this._applyBodyHighContrastModeCssClasses())})}getHighContrastMode(){if(!this._platform.isBrowser)return Qn$2.NONE;let t=this._document.createElement(`div`);t.style.backgroundColor=`rgb(1,2,3)`,t.style.position=`absolute`,this._document.body.appendChild(t);let r=this._document.defaultView||window,a=r&&r.getComputedStyle?r.getComputedStyle(t):null,i=(a&&a.backgroundColor||``).replace(/ /g,``);switch(t.remove(),i){case`rgb(0,0,0)`:case`rgb(45,50,54)`:case`rgb(32,32,32)`:return Qn$2.WHITE_ON_BLACK;case`rgb(255,255,255)`:case`rgb(255,250,239)`:return Qn$2.BLACK_ON_WHITE}return Qn$2.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe()}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let t=this._document.body.classList;t.remove(dl,Qd,Jd),this._hasCheckedHighContrastMode=!0;let r=this.getHighContrastMode();r===Qn$2.BLACK_ON_WHITE?t.add(dl,Qd):r===Qn$2.WHITE_ON_BLACK&&t.add(dl,Jd)}}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var pl=(()=>{class e{constructor(){p(r9)._applyBodyHighContrastModeCssClasses()}static ɵfac=function(r){return new(r||e)};static ɵmod=se$1({type:e});static ɵinj=ae({imports:[Kd]})}return e})();var z_=200;var D4=class{_letterKeyStream=new E;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new E;selectedItem=this._selectedItem;constructor(n,t){let r=typeof t?.debounceInterval==`number`?t.debounceInterval:z_;t?.skipPredicate&&(this._skipPredicateFn=t.skipPredicate),this.setItems(n),this._setupKeyHandler(r)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(n){this._selectedItemIndex=n}setItems(n){this._items=n}handleKey(n){let t=n.keyCode;n.key&&n.key.length===1?this._letterKeyStream.next(n.key.toLocaleUpperCase()):(t>=65&&t<=90||t>=48&&t<=57)&&this._letterKeyStream.next(String.fromCharCode(t))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(n){this._letterKeyStream.pipe(d2(t=>this._pressedLetters.push(t)),u2(n),Pe(()=>this._pressedLetters.length>0),ue$3(()=>this._pressedLetters.join(``).toLocaleUpperCase())).subscribe(t=>{for(let r=1;r<this._items.length+1;r++){let a=(this._selectedItemIndex+r)%this._items.length,i=this._items[a];if(!this._skipPredicateFn?.(i)&&i.getLabel?.().toLocaleUpperCase().trim().indexOf(t)===0){this._selectedItem.next(i);break}}this._pressedLetters=[]})}};function J1(e,...n){return n.length?n.some(t=>e[t]):e.altKey||e.shiftKey||e.ctrlKey||e.metaKey}var er=class{_items;_activeItemIndex=ve$2(-1);_activeItem=ve$2(null);_wrap=!1;_typeaheadSubscription=W.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=n=>n.disabled;constructor(n,t){this._items=n,n instanceof P2?this._itemChangesSubscription=n.changes.subscribe(r=>this._itemsChanged(r.toArray())):k2(n)&&(this._effectRef=dn$1(()=>this._itemsChanged(n()),{injector:t}))}tabOut=new E;change=new E;skipPredicate(n){return this._skipPredicateFn=n,this}withWrap(n=!0){return this._wrap=n,this}withVerticalOrientation(n=!0){return this._vertical=n,this}withHorizontalOrientation(n){return this._horizontal=n,this}withAllowedModifierKeys(n){return this._allowedModifierKeys=n,this}withTypeAhead(n=200){this._typeaheadSubscription.unsubscribe();let t=this._getItemsArray();return this._typeahead=new D4(t,{debounceInterval:typeof n==`number`?n:void 0,skipPredicate:r=>this._skipPredicateFn(r)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(r=>{this.setActiveItem(r)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(n=!0){return this._homeAndEnd=n,this}withPageUpDown(n=!0,t=10){return this._pageUpAndDown={enabled:n,delta:t},this}setActiveItem(n){let t=this._activeItem();this.updateActiveItem(n),this._activeItem()!==t&&this.change.next(this._activeItemIndex())}onKeydown(n){let t=n.keyCode,a=[`altKey`,`ctrlKey`,`metaKey`,`shiftKey`].every(i=>!n[i]||this._allowedModifierKeys.indexOf(i)>-1);switch(t){case 9:this.tabOut.next();return;case 40:if(this._vertical&&a){this.setNextItemActive();break}else return;case 38:if(this._vertical&&a){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&a){this._horizontal===`rtl`?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&a){this._horizontal===`rtl`?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&a){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&a){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&a){let i=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(i>0?i:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&a){let i=this._activeItemIndex()+this._pageUpAndDown.delta,o=this._getItemsArray().length;this._setActiveItemByIndex(i<o?i:o-1,-1);break}else return;default:(a||J1(n,`shiftKey`))&&this._typeahead?.handleKey(n);return}this._typeahead?.reset(),n.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(n){let t=this._getItemsArray(),r=typeof n==`number`?n:t.indexOf(n),a=t[r];this._activeItem.set(a??null),this._activeItemIndex.set(r),this._typeahead?.setCurrentSelectedItemIndex(r)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(n){this._wrap?this._setActiveInWrapMode(n):this._setActiveInDefaultMode(n)}_setActiveInWrapMode(n){let t=this._getItemsArray();for(let r=1;r<=t.length;r++){let a=(this._activeItemIndex()+n*r+t.length)%t.length,i=t[a];if(!this._skipPredicateFn(i)){this.setActiveItem(a);return}}}_setActiveInDefaultMode(n){this._setActiveItemByIndex(this._activeItemIndex()+n,n)}_setActiveItemByIndex(n,t){let r=this._getItemsArray();if(r[n]){for(;this._skipPredicateFn(r[n]);)if(n+=t,!r[n])return;this.setActiveItem(n)}}_getItemsArray(){return k2(this._items)?this._items():this._items instanceof P2?this._items.toArray():this._items}_itemsChanged(n){this._typeahead?.setItems(n);let t=this._activeItem();if(t){let r=n.indexOf(t);r>-1&&r!==this._activeItemIndex()&&(this._activeItemIndex.set(r),this._typeahead?.setCurrentSelectedItemIndex(r))}}};var hl=class extends er{setActiveItem(n){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(n),this.activeItem&&this.activeItem.setActiveStyles()}};var gl=class extends er{_origin=`program`;setFocusOrigin(n){return this._origin=n,this}setActiveItem(n){super.setActiveItem(n),this.activeItem&&this.activeItem.focus(this._origin)}};var a9=/* @__PURE__ */ new Map;var _a$2=class e{_appId=p(un$1);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,t=!1){this._appId!==`ng`&&(n+=this._appId);let r=a9.get(n);return r===void 0?r=0:r++,a9.set(n,r),`${n}${t?e._infix+`-`:``}${r}`}static ɵfac=function(t){return new(t||e)};static ɵprov=R({token:e,factory:e.ɵfac})};var o9=` `;function E_(e,n,t){let r=E4(e,n);t=t.trim(),!r.some(a=>a.trim()===t)&&(r.push(t),e.setAttribute(n,r.join(o9)))}function N_(e,n,t){let r=E4(e,n);t=t.trim();let a=r.filter(i=>i!==t);a.length?e.setAttribute(n,a.join(o9)):e.removeAttribute(n)}function E4(e,n){return e.getAttribute(n)?.match(/\S+/g)??[]}var s9=`cdk-describedby-message`;var z4=`cdk-describedby-host`;var bl=0;var c9=(()=>{class e{_platform=p(ce$2);_document=p(k$1);_messageRegistry=/* @__PURE__ */ new Map;_messagesContainer=null;_id=`${bl++}`;constructor(){p(pt$1).load(L4),this._id=p(un$1)+`-`+bl++}describe(t,r,a){if(!this._canBeDescribed(t,r))return;let i=vl(r,a);typeof r!=`string`?(i9(r,this._id),this._messageRegistry.set(i,{messageElement:r,referenceCount:0})):this._messageRegistry.has(i)||this._createMessageElement(r,a),this._isElementDescribedByMessage(t,i)||this._addMessageReference(t,i)}removeDescription(t,r,a){if(!r||!this._isElementNode(t))return;let i=vl(r,a);if(this._isElementDescribedByMessage(t,i)&&this._removeMessageReference(t,i),typeof r==`string`){let o=this._messageRegistry.get(i);o&&o.referenceCount===0&&this._deleteMessageElement(i)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let t=this._document.querySelectorAll(`[${z4}="${this._id}"]`);for(let r=0;r<t.length;r++)this._removeCdkDescribedByReferenceIds(t[r]),t[r].removeAttribute(z4);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(t,r){let a=this._document.createElement(`div`);i9(a,this._id),a.textContent=t,r&&a.setAttribute(`role`,r),this._createMessagesContainer(),this._messagesContainer.appendChild(a),this._messageRegistry.set(vl(t,r),{messageElement:a,referenceCount:0})}_deleteMessageElement(t){this._messageRegistry.get(t)?.messageElement?.remove(),this._messageRegistry.delete(t)}_createMessagesContainer(){if(this._messagesContainer)return;let t=`cdk-describedby-message-container`,r=this._document.querySelectorAll(`.${t}[platform="server"]`);for(let i=0;i<r.length;i++)r[i].remove();let a=this._document.createElement(`div`);a.style.visibility=`hidden`,a.classList.add(t),a.classList.add(`cdk-visually-hidden`),this._platform.isBrowser||a.setAttribute(`platform`,`server`),this._document.body.appendChild(a),this._messagesContainer=a}_removeCdkDescribedByReferenceIds(t){let r=E4(t,`aria-describedby`).filter(a=>a.indexOf(s9)!=0);t.setAttribute(`aria-describedby`,r.join(` `))}_addMessageReference(t,r){let a=this._messageRegistry.get(r);E_(t,`aria-describedby`,a.messageElement.id),t.setAttribute(z4,this._id),a.referenceCount++}_removeMessageReference(t,r){let a=this._messageRegistry.get(r);a.referenceCount--,N_(t,`aria-describedby`,a.messageElement.id),t.removeAttribute(z4)}_isElementDescribedByMessage(t,r){let a=E4(t,`aria-describedby`),i=this._messageRegistry.get(r),o=i&&i.messageElement.id;return!!o&&a.indexOf(o)!=-1}_canBeDescribed(t,r){if(!this._isElementNode(t))return!1;if(r&&typeof r==`object`)return!0;let a=r==null?``:`${r}`.trim(),i=t.getAttribute(`aria-label`);return a?!i||i.trim()!==a:!1}_isElementNode(t){return t.nodeType===this._document.ELEMENT_NODE}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();function vl(e,n){return typeof e==`string`?`${n||``}/${e}`:e}function i9(e,n){e.id||(e.id=`${s9}-${n}-${bl++}`)}var It=(function(e){return e[e.NORMAL=0]=`NORMAL`,e[e.NEGATED=1]=`NEGATED`,e[e.INVERTED=2]=`INVERTED`,e})(It||{});var N4;var Y2;function I4(){if(Y2==null){if(typeof document!=`object`||!document||typeof Element!=`function`||!Element)return Y2=!1,Y2;if(document.documentElement?.style&&`scrollBehavior`in document.documentElement.style)Y2=!0;else{let e=Element.prototype.scrollTo;e?Y2=!/\{\s*\[native code\]\s*\}/.test(e.toString()):Y2=!1}}return Y2}function tr(){if(typeof document!=`object`||!document)return It.NORMAL;if(N4==null){let e=document.createElement(`div`),n=e.style;e.dir=`rtl`,n.width=`1px`,n.overflow=`auto`,n.visibility=`hidden`,n.pointerEvents=`none`,n.position=`absolute`;let t=document.createElement(`div`),r=t.style;r.width=`2px`,r.height=`1px`,e.appendChild(t),document.body.appendChild(e),N4=It.NORMAL,e.scrollLeft===0&&(e.scrollLeft=1,N4=e.scrollLeft===0?It.NEGATED:It.INVERTED),e.remove()}return N4}function yl(){return typeof __karma__<`u`&&!!__karma__||typeof jasmine<`u`&&!!jasmine||typeof jest<`u`&&!!jest||typeof Mocha<`u`&&!!Mocha}var nr;var l9=[`color`,`button`,`checkbox`,`date`,`datetime-local`,`email`,`file`,`hidden`,`image`,`month`,`number`,`password`,`radio`,`range`,`reset`,`search`,`submit`,`tel`,`text`,`time`,`url`,`week`];function Uq(){if(nr)return nr;if(typeof document!=`object`||!document)return nr=new Set(l9),nr;let e=document.createElement(`input`);return nr=new Set(l9.filter(n=>(e.setAttribute(`type`,n),e.type===n))),nr}var I_=new y$1(`MATERIAL_ANIMATIONS`);var f9=null;function T_(){return p(I_,{optional:!0})?.animationsDisabled||p(Pr,{optional:!0})===`NoopAnimations`?`di-disabled`:(f9??=p(Q1).matchMedia(`(prefers-reduced-motion)`).matches,f9?`reduced-motion`:`enabled`)}function wn$2(){return T_()!==`enabled`}function be$1(e){return e==null?``:typeof e==`string`?e:`${e}px`}function Ml(e){return e!=null&&`${e}`!=`false`}var ht$2=(function(e){return e[e.FADING_IN=0]=`FADING_IN`,e[e.VISIBLE=1]=`VISIBLE`,e[e.FADING_OUT=2]=`FADING_OUT`,e[e.HIDDEN=3]=`HIDDEN`,e})(ht$2||{});var Cl=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=ht$2.HIDDEN;constructor(n,t,r,a=!1){this._renderer=n,this.element=t,this.config=r,this._animationForciblyDisabledThroughCss=a}fadeOut(){this._renderer.fadeOutRipple(this)}};var u9=Z1({passive:!0,capture:!0});var Sl=class{_events=/* @__PURE__ */ new Map;addHandler(n,t,r,a){let i=this._events.get(t);if(i){let o=i.get(r);o?o.add(a):i.set(r,/* @__PURE__ */ new Set([a]))}else this._events.set(t,/* @__PURE__ */ new Map([[r,/* @__PURE__ */ new Set([a])]])),n.runOutsideAngular(()=>{document.addEventListener(t,this._delegateEventHandler,u9)})}removeHandler(n,t,r){let a=this._events.get(n);if(!a)return;let i=a.get(t);i&&(i.delete(r),i.size===0&&a.delete(t),a.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,u9)))}_delegateEventHandler=n=>{let t=Ue$1(n);t&&this._events.get(n.type)?.forEach((r,a)=>{(a===t||a.contains(t))&&r.forEach(i=>i.handleEvent(n))})}};var wa$2={enterDuration:225,exitDuration:150};var k_=800;var d9=Z1({passive:!0,capture:!0});var m9=[`mousedown`,`touchstart`];var p9=[`mouseup`,`mouseleave`,`touchend`,`touchcancel`];var A_=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵcmp=Se$1({type:e,selectors:[[`ng-component`]],hostAttrs:[`mat-ripple-style-loader`,``],decls:0,vars:0,template:function(r,a){},styles:[`.mat-ripple {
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
`],encapsulation:2})}return e})();var xa$2=class e{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=/* @__PURE__ */ new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Sl;constructor(n,t,r,a,i){this._target=n,this._ngZone=t,this._platform=a,a.isBrowser&&(this._containerElement=mt$1(r)),i&&i.get(pt$1).load(A_)}fadeInRipple(n,t,r={}){let a=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),i=L(L({},wa$2),r.animation);r.centered&&(n=a.left+a.width/2,t=a.top+a.height/2);let o=r.radius||R_(n,t,a),s=n-a.left,c=t-a.top,l=i.enterDuration,f=document.createElement(`div`);f.classList.add(`mat-ripple-element`),f.style.left=`${s-o}px`,f.style.top=`${c-o}px`,f.style.height=`${o*2}px`,f.style.width=`${o*2}px`,r.color!=null&&(f.style.backgroundColor=r.color),f.style.transitionDuration=`${l}ms`,this._containerElement.appendChild(f);let u=window.getComputedStyle(f),m=u.transitionProperty,d=u.transitionDuration,h=m===`none`||d===`0s`||d===`0s, 0s`||a.width===0&&a.height===0,g=new Cl(this,f,r,h);f.style.transform=`scale3d(1, 1, 1)`,g.state=ht$2.FADING_IN,r.persistent||(this._mostRecentTransientRipple=g);let b=null;return!h&&(l||i.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let M=()=>{b&&(b.fallbackTimer=null),clearTimeout(fe),this._finishRippleTransition(g)},x=()=>this._destroyRipple(g),fe=setTimeout(x,l+100);f.addEventListener(`transitionend`,M),f.addEventListener(`transitioncancel`,x),b={onTransitionEnd:M,onTransitionCancel:x,fallbackTimer:fe}}),this._activeRipples.set(g,b),(h||!l)&&this._finishRippleTransition(g),g}fadeOutRipple(n){if(n.state===ht$2.FADING_OUT||n.state===ht$2.HIDDEN)return;let t=n.element,r=L(L({},wa$2),n.config.animation);t.style.transitionDuration=`${r.exitDuration}ms`,t.style.opacity=`0`,n.state=ht$2.FADING_OUT,(n._animationForciblyDisabledThroughCss||!r.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let t=mt$1(n);!this._platform.isBrowser||!t||t===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=t,m9.forEach(r=>{e._eventManager.addHandler(this._ngZone,r,t,this)}))}handleEvent(n){n.type===`mousedown`?this._onMousedown(n):n.type===`touchstart`?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{p9.forEach(t=>{this._triggerElement.addEventListener(t,this,d9)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===ht$2.FADING_IN?this._startFadeOutTransition(n):n.state===ht$2.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let t=n===this._mostRecentTransientRipple,{persistent:r}=n.config;n.state=ht$2.VISIBLE,!r&&(!t||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let t=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=ht$2.HIDDEN,t!==null&&(n.element.removeEventListener(`transitionend`,t.onTransitionEnd),n.element.removeEventListener(`transitioncancel`,t.onTransitionCancel),t.fallbackTimer!==null&&clearTimeout(t.fallbackTimer)),n.element.remove()}_onMousedown(n){let t=ya$2(n),r=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+k_;!this._target.rippleDisabled&&!t&&!r&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!Ma$2(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let t=n.changedTouches;if(t)for(let r=0;r<t.length;r++)this.fadeInRipple(t[r].clientX,t[r].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let t=n.state===ht$2.VISIBLE||n.config.terminateOnPointerUp&&n.state===ht$2.FADING_IN;!n.config.persistent&&t&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(m9.forEach(t=>e._eventManager.removeHandler(t,n,this)),this._pointerUpEventsRegistered&&(p9.forEach(t=>n.removeEventListener(t,this,d9)),this._pointerUpEventsRegistered=!1))}};function R_(e,n,t){let r=Math.max(Math.abs(e-t.left),Math.abs(e-t.right)),a=Math.max(Math.abs(n-t.top),Math.abs(n-t.bottom));return Math.sqrt(r*r+a*a)}var _l=new y$1(`mat-ripple-global-options`);var dY=(()=>{class e{_elementRef=p(U);_animationsDisabled=wn$2();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(t){t&&this.fadeOutAllNonPersistent(),this._disabled=t,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(t){this._trigger=t,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let t=p(A),r=p(ce$2),a=p(_l,{optional:!0}),i=p(j);this._globalOptions=a||{},this._rippleRenderer=new xa$2(this,t,this._elementRef,r,i)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:L(L(L({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(t,r=0,a){return typeof t==`number`?this._rippleRenderer.fadeInRipple(t,r,L(L({},this.rippleConfig),a)):this._rippleRenderer.fadeInRipple(0,0,L(L({},this.rippleConfig),t))}static ɵfac=function(r){return new(r||e)};static ɵdir=J$1({type:e,selectors:[[``,`mat-ripple`,``],[``,`matRipple`,``]],hostAttrs:[1,`mat-ripple`],hostVars:2,hostBindings:function(r,a){r&2&&ut$1(`mat-ripple-unbounded`,a.unbounded)},inputs:{color:[0,`matRippleColor`,`color`],unbounded:[0,`matRippleUnbounded`,`unbounded`],centered:[0,`matRippleCentered`,`centered`],radius:[0,`matRippleRadius`,`radius`],animation:[0,`matRippleAnimation`,`animation`],disabled:[0,`matRippleDisabled`,`disabled`],trigger:[0,`matRippleTrigger`,`trigger`]},exportAs:[`matRipple`]})}return e})();var O_={capture:!0};var P_=[`focus`,`mousedown`,`mouseenter`,`touchstart`];var wl=`mat-ripple-loader-uninitialized`;var xl=`mat-ripple-loader-class-name`;var h9=`mat-ripple-loader-centered`;var T4=`mat-ripple-loader-disabled`;var g9=(()=>{class e{_document=p(k$1);_animationsDisabled=wn$2();_globalRippleOptions=p(_l,{optional:!0});_platform=p(ce$2);_ngZone=p(A);_injector=p(j);_eventCleanups;_hosts=/* @__PURE__ */ new Map;constructor(){let t=p(Ee$2).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>P_.map(r=>t.listen(this._document,r,this._onInteraction,O_)))}ngOnDestroy(){let t=this._hosts.keys();for(let r of t)this.destroyRipple(r);this._eventCleanups.forEach(r=>r())}configureRipple(t,r){t.setAttribute(wl,this._globalRippleOptions?.namespace??``),(r.className||!t.hasAttribute(xl))&&t.setAttribute(xl,r.className||``),r.centered&&t.setAttribute(h9,``),r.disabled&&t.setAttribute(T4,``)}setDisabled(t,r){let a=this._hosts.get(t);a?(a.target.rippleDisabled=r,!r&&!a.hasSetUpEvents&&(a.hasSetUpEvents=!0,a.renderer.setupTriggerEvents(t))):r?t.setAttribute(T4,``):t.removeAttribute(T4)}_onInteraction=t=>{let r=Ue$1(t);if(r instanceof HTMLElement){let a=r.closest(`[${wl}="${this._globalRippleOptions?.namespace??``}"]`);a&&this._createRipple(a)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(`.mat-ripple`)?.remove();let r=this._document.createElement(`span`);r.classList.add(`mat-ripple`,t.getAttribute(xl)),t.append(r);let a=this._globalRippleOptions,i=this._animationsDisabled?0:a?.animation?.enterDuration??wa$2.enterDuration,o=this._animationsDisabled?0:a?.animation?.exitDuration??wa$2.exitDuration,s={rippleDisabled:this._animationsDisabled||a?.disabled||t.hasAttribute(T4),rippleConfig:{centered:t.hasAttribute(h9),terminateOnPointerUp:a?.terminateOnPointerUp,animation:{enterDuration:i,exitDuration:o}}},c=new xa$2(s,this._ngZone,r,this._platform,this._injector),l=!s.rippleDisabled;l&&c.setupTriggerEvents(t),this._hosts.set(t,{target:s,renderer:c,hasSetUpEvents:l}),t.removeAttribute(wl)}destroyRipple(t){let r=this._hosts.get(t);r&&(r.renderer._removeTriggerEvents(),this._hosts.delete(t))}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var v9=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵcmp=Se$1({type:e,selectors:[[`structural-styles`]],decls:0,vars:0,template:function(r,a){},styles:[`.mat-focus-indicator {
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
`],encapsulation:2})}return e})();var F_=new y$1(`MAT_BUTTON_CONFIG`);function b9(e){return e==null?void 0:ca$1(e)}var Ll=(()=>{class e{_elementRef=p(U);_ngZone=p(A);_animationsDisabled=wn$2();_config=p(F_,{optional:!0});_focusMonitor=p(K1);_cleanupClick;_renderer=p(qe$1);_rippleLoader=p(g9);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=W2(!1,{transform:le$1});constructor(){p(pt$1).load(v9);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t=`program`,r){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,r):this._elementRef.nativeElement.focus(r)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static ɵfac=function(r){return new(r||e)};static ɵdir=J$1({type:e,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(r,a){r&2&&(U2(`disabled`,a._getDisabledAttribute())(`aria-disabled`,a._getAriaDisabled())(`tabindex`,a._getTabIndex()),$2(a.color?`mat-`+a.color:``),ut$1(`mat-mdc-button-progress-indicator-shown`,a.showProgress())(`mat-mdc-button-disabled`,a.disabled)(`mat-mdc-button-disabled-interactive`,a.disabledInteractive)(`mat-unthemed`,!a.color)(`_mat-animation-noopable`,a._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,le$1],disabled:[2,`disabled`,`disabled`,le$1],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,le$1],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,le$1],tabIndex:[2,`tabIndex`,`tabIndex`,b9],_tabindex:[2,`tabindex`,`_tabindex`,b9],showProgress:[1,`showProgress`]}})}return e})();var B_=(()=>{class e extends Ll{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static ɵfac=function(r){return new(r||e)};static ɵcmp=(function(){let t=[`*`,[[``,`progressIndicator`,``]]],r=[`*`,`[progressIndicator]`];function a(i,o){i&1&&(lt$2(0,`div`,1),ft$2(1,1),Et())}return Se$1({type:e,selectors:[[`button`,`mat-icon-button`,``],[`a`,`mat-icon-button`,``],[`button`,`matIconButton`,``],[`a`,`matIconButton`,``]],hostAttrs:[1,`mdc-icon-button`,`mat-mdc-icon-button`],exportAs:[`matButton`,`matAnchor`],features:[Dt],ngContentSelectors:r,decls:5,vars:1,consts:[[1,`mat-mdc-button-persistent-ripple`,`mdc-icon-button__ripple`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(o,s){o&1&&(Zn$2(t),yn$1(0,`span`,0),ft$2(1),q1(2,a,2,0,`div`,1),yn$1(3,`span`,2)(4,`span`,3)),o&2&&(bn(2),Y1(s.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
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
`],encapsulation:2})})()}return e})();var j_=new y$1(`cdk-dir-doc`,{providedIn:`root`,factory:()=>p(k$1)});var H_=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function y9(e){let n=e?.toLowerCase()||``;return n===`auto`&&typeof navigator<`u`&&navigator?.language?H_.test(navigator.language)?`rtl`:`ltr`:n===`rtl`?`rtl`:`ltr`}var Jn$2=(()=>{class e{get value(){return this.valueSignal()}valueSignal=ve$2(`ltr`);change=new oe$1;constructor(){let t=p(j_,{optional:!0});if(t){let r=t.body?t.body.dir:null,a=t.documentElement?t.documentElement.dir:null;this.valueSignal.set(y9(r||a||`ltr`))}}ngOnDestroy(){this.change.complete()}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var Tt=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=se$1({type:e});static ɵinj=ae({})}return e})();var M9=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=se$1({type:e});static ɵinj=ae({imports:[Tt]})}return e})();var C9=/* @__PURE__ */ new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var UY=(()=>{class e extends Ll{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let t=V_(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let r=this._elementRef.nativeElement.classList,a=this._appearance?C9.get(this._appearance):null,i=C9.get(t);a&&r.remove(...a),r.add(...i),this._appearance=t}static ɵfac=function(r){return new(r||e)};static ɵcmp=(function(){let t=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``],[``,8,`material-symbols-outlined`,3,`iconPositionEnd`,``],[``,8,`material-symbols-rounded`,3,`iconPositionEnd`,``],[``,8,`material-symbols-sharp`,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``],[``,`iconPositionEnd`,``,8,`material-symbols-outlined`],[``,`iconPositionEnd`,``,8,`material-symbols-rounded`],[``,`iconPositionEnd`,``,8,`material-symbols-sharp`]],[[``,`progressIndicator`,``]]],r=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]`,`[progressIndicator]`];function a(i,o){i&1&&(lt$2(0,`div`,2),ft$2(1,3),Et())}return Se$1({type:e,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[Dt],ngContentSelectors:r,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(o,s){o&1&&(Zn$2(t),yn$1(0,`span`,0),ft$2(1),lt$2(2,`span`,1),ft$2(3,1),Et(),ft$2(4,2),q1(5,a,2,0,`div`,2),yn$1(6,`span`,3)(7,`span`,4)),o&2&&(ut$1(`mdc-button__ripple`,!s._isFab)(`mdc-fab__ripple`,s._isFab),bn(5),Y1(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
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
`],encapsulation:2})})()}return e})();function V_(e){return e.hasAttribute(`mat-raised-button`)?`elevated`:e.hasAttribute(`mat-stroked-button`)?`outlined`:e.hasAttribute(`mat-flat-button`)?`filled`:e.hasAttribute(`mat-button`)?`text`:null}var $Y=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=se$1({type:e});static ɵinj=ae({imports:[M9,Tt]})}return e})();function xn$1(e){e||(e=p(Me$3));let n=new I(t=>{if(e.destroyed){t.next();return}return e.onDestroy(t.next.bind(t))});return t=>t.pipe(Le(n))}function S9(e,n){let t={};for(let r of Object.keys(e))r!==n&&(t[r]=e[r]);return t}var U_=class{state=ve$2({});hasAny=Mn$2(()=>Object.keys(this.state()).length>0);isLoading(e){return this.state()[e]!==void 0}get(e){return this.state()[e]}set(e,n){this.state.update(t=>Z$1(L({},t),{[e]:n}))}clear(e){this.state.update(n=>S9(n,e))}clearIfOwner(e,n){this.state.update(t=>t[e]===n?S9(t,e):t)}};var w9=class{};var $_=class R4{handle(t){return t.key}static ɵfac=function(r){return new(r||R4)};static ɵprov=P$1({token:R4,factory:R4.ɵfac})};var El=class{};var W_=class La extends El{compile(t,r){return t}compileTranslations(t,r){return t}static ɵfac=(()=>{let t;return function(a){return(t||(t=Yt$1(La)))(a||La)}})();static ɵprov=P$1({token:La,factory:La.ɵfac})};var Nl=class{};var G_=class Da extends Nl{getTranslation(t){return Ke({})}static ɵfac=(()=>{let t;return function(a){return(t||(t=Yt$1(Da)))(a||Da)}})();static ɵprov=P$1({token:Da,factory:Da.ɵfac})};function O4(e,n){if(e===n)return!0;if(e===null||n===null)return!1;if(e!==e&&n!==n)return!0;if(e instanceof Date||n instanceof Date)return e instanceof Date&&n instanceof Date&&O4(e.getTime(),n.getTime());let t=typeof e,r=typeof n,a;if(t==r&&t==`object`)if(Array.isArray(e)){if(!Array.isArray(n))return!1;if((a=e.length)==n.length){for(let i=0;i<a;i++)if(!O4(e[i],n[i]))return!1;return!0}}else{if(Array.isArray(n))return!1;if(Xt$2(e)&&Xt$2(n)){let i=Object.create(null);for(let o in e){if(!O4(e[o],n[o]))return!1;i[o]=!0}for(let o in n)if(!(o in i)&&typeof n[o]<`u`)return!1;return!0}}return!1}function kt(e){return typeof e<`u`&&e!==null}function Dl(e){return e!==void 0}function Xt$2(e){return Na$2(e)&&!K2(e)&&e!==null}function Na$2(e){return typeof e==`object`&&e!==null}function K2(e){return Array.isArray(e)}function F4(e){return typeof e==`string`}function q_(e){return typeof e==`function`}function B4(e){if(K2(e))return e.map(n=>B4(n));if(Xt$2(e)){let n={};return Object.keys(e).forEach(t=>{n[t]=B4(e[t])}),n}else return e}function Il(e,n){if(!Na$2(e))return B4(n);let t=B4(e);return Na$2(t)&&Na$2(n)&&Object.keys(n).forEach(r=>{Xt$2(n[r])?r in e?t[r]=Il(e[r],n[r]):Object.assign(t,{[r]:n[r]}):Object.assign(t,{[r]:n[r]})}),t}function x9(e,n){let t=e,r=n,a=n.split(`.`);n=``;do{n+=a.shift();let i=!a.length;if(kt(e)){if(Xt$2(e)&&Dl(e[n])&&(Xt$2(e[n])||K2(e[n])||i)){e=e[n],n=``;continue}if(K2(e)){if(n===`length`&&i){e=e.length,n=``;continue}if(/^\d+$/.test(n)){let o=parseInt(n,10);if(Dl(e[o])&&(Xt$2(e[o])||K2(e[o])||i)){e=e[o],n=``;continue}}}}if(i){e=void 0;continue}n+=`.`}while(a.length);return typeof e>`u`&&Xt$2(t)&&Dl(t[r])?t[r]:e}function Y_(e,n,t){return Il(e,Z_(n,t))}function Z_(e,n){return e.split(`.`).reduceRight((t,r)=>({[r]:t}),n)}var Tl=class{};var K_=class za extends Tl{templateMatcher=/{{\s?([^{}\s]*)\s?}}/g;interpolate(t,r,a){if(F4(t))return this.interpolateString(t,r,a);if(q_(t))return this.interpolateFunction(t,r,a)}interpolateFunction(t,r,a){return t(r,a)}interpolateString(t,r,a){return r?t.replace(this.templateMatcher,(i,o)=>{let s=this.getInterpolationReplacement(r,o,a);return s!==void 0?s:i}):t}getInterpolationReplacement(t,r,a){return this.formatValue(x9(t,r),a)}formatValue(t,r){if(F4(t))return t;if(typeof t==`number`||typeof t==`boolean`)return t.toString();if(t===null)return`null`;if(K2(t))return t.join(`, `);if(Na$2(t))return typeof t.toString==`function`&&t.toString!==Object.prototype.toString?t.toString():JSON.stringify(t)}static ɵfac=(()=>{let t;return function(a){return(t||(t=Yt$1(za)))(a||za)}})();static ɵprov=P$1({token:za,factory:za.ɵfac})};var L9=class P4{_translations=ve$2({});translations=this._translations.asReadonly();_languages=ve$2([]);languages=this._languages.asReadonly();_lastTranslationChange=ve$2(null);lastTranslationChange=this._lastTranslationChange.asReadonly();_translationChange$=new E;translationChange$=this._translationChange$.asObservable();constructor(){p(Me$3).onDestroy(()=>{this._translationChange$.complete()})}getTranslations(t){return this.translations()[t]}setTranslations(t,r,a){Ne$1(()=>{this._translations.update(o=>Z$1(L({},o),{[t]:a&&this.hasTranslationFor(t)?Il(o[t],r):r})),this.addLanguages([t]);let i={lang:t,translations:this.getTranslations(t)};this._lastTranslationChange.set(i),this._translationChange$.next(i)})}getLanguages(){return this.languages()}addLanguages(t){this._languages.update(r=>Array.from(/* @__PURE__ */ new Set([...r,...t])))}removeLanguages(t){this._languages.update(r=>r.filter(a=>!t.includes(a)))}hasTranslationFor(t){return typeof this.translations()[t]<`u`}deleteTranslations(t){Ne$1(()=>{if(!this.hasTranslationFor(t))return;this._translations.update(a=>{let s=a,{[t]:i}=s;return u3(s,[x6(t)])});let r={lang:t,translations:{}};this._lastTranslationChange.set(r),this._translationChange$.next(r)})}getTranslationValue(t,r){return x9(this.getTranslations(t),r)}static ɵfac=function(r){return new(r||P4)};static ɵprov=P$1({token:P4,factory:P4.ɵfac})};var D9=new y$1(`TRANSLATE_CONFIG`);var k4=e=>f2(e)?e:Ke(e);var X_=100;var Q_=2**31-1;var zl=class Z2{loadingTranslations=new U_;loadCancellation=/* @__PURE__ */ new Map;languageRequestSequence=0;lastFallbackRequest=0;languageRequestIds=/* @__PURE__ */ new WeakMap;deletedLanguageRequests=/* @__PURE__ */ new Map;lastUseLanguage=null;retry;currentLoader=p(Nl);compiler=p(El);parser=p(Tl);missingTranslationHandler=p(w9);store=p(L9);destroyRef=p(Me$3);parent;get isRoot(){return this.parent===null}_onLangChange=new E;_onFallbackLangChange=new E;_currentLang=ve$2(null);_fallbackLang=ve$2(null);_additionalFallbackLangs=ve$2([]);_fallbackLangs=Mn$2(()=>{let t=this._fallbackLang();return t===null?[]:[t,...this._additionalFallbackLangs()]});_onTranslationRefresh=null;_isLoading=Mn$2(()=>this.loadingTranslations.hasAny()||(this.parent?.isLoading()??!1));getRoot(){let t=this;for(;t.parent;)t=t.parent;return t}getParent(){return this.parent}getActiveRequestedLang(){return this.getRoot().lastUseLanguage}hasTranslationInChain(t){for(let r=this;r;r=r.parent)if(r.store.hasTranslationFor(t))return!0;return!1}chainTranslationChange$(){let t=[];for(let r=this;r;r=r.parent)t.push(r.store.translationChange$);return t.length===1?t[0]:f1(...t)}get onTranslationChange(){return this.store.translationChange$}get onLangChange(){return this.isRoot?this._onLangChange.asObservable():this.parent?this.parent.onLangChange:Bt$1}get onFallbackLangChange(){return this.isRoot?this._onFallbackLangChange.asObservable():this.parent?this.parent.onFallbackLangChange:Bt$1}get onTranslationRefresh(){if(!this._onTranslationRefresh){let t=f1(this.onTranslationChange.pipe(Pe(r=>r.lang===this.getCurrentLang()||this.getFallbackLangs().includes(r.lang))),this.onLangChange,this.onFallbackLangChange).pipe(ue$3(()=>{}));this.isRoot?this._onTranslationRefresh=t:this._onTranslationRefresh=this.parent?f1(t,this.parent.onTranslationRefresh):t}return this._onTranslationRefresh}constructor(){let t=L({isRoot:!0,fallbackLang:null},p(D9,{optional:!0}));if(this.parent=t.isRoot?null:p(Z2,{optional:!0,skipSelf:!0}),typeof t.retry==`object`){let{count:a,delay:i,shouldRetry:o}=t.retry;this.retry={count:a,delay:typeof i==`function`?i.bind(t.retry):i,shouldRetry:o?.bind(t.retry)}}else this.retry=Math.max(0,t.retry??0);let r=p(Me$3);if(this.isRoot)t.langs?.length&&this.addLangs(t.langs),t.lang&&this.use(t.lang),t.fallbackLangs!==void 0?this.setFallbackLangs(t.fallbackLangs):t.fallbackLang&&this.setFallbackLang(t.fallbackLang);else{let a=this.getCurrentLang();a&&this.loadOrExtendLanguage(a)?.pipe(xn$1(r)).subscribe({error:i=>{console.warn(`@ngx-translate/core: child failed to load "${a}". Cause:`,i)}});for(let i of this.getFallbackLangs())i&&i!==a&&this.loadOrExtendLanguage(i)?.pipe(xn$1(r)).subscribe({error:o=>{console.warn(`@ngx-translate/core: child failed to load "${i}". Cause:`,o)}})}this.onLangChange.pipe(xn$1(r)).subscribe(a=>{!this.isRoot&&this.shouldLoadLanguage(a)&&this.loadOrExtendLanguage(a.lang)?.pipe(xn$1(r)).subscribe({error:i=>{console.warn(`@ngx-translate/core: child failed to load "${a.lang}". Cause:`,i)}})}),this.onFallbackLangChange.pipe(xn$1(r)).subscribe(a=>{if(!this.isRoot)for(let i of a.langs??[a.lang])this.shouldLoadLanguage(a,i)&&this.loadOrExtendLanguage(i)?.pipe(xn$1(r)).subscribe({error:o=>{console.warn(`@ngx-translate/core: child failed to load "${i}". Cause:`,o)}})}),r.onDestroy(()=>{this._onLangChange.complete(),this._onFallbackLangChange.complete()})}shouldLoadLanguage(t,r=t.lang){let a=this.deletedLanguageRequests.get(r),i=this.getRoot().languageRequestIds.get(t);return a===void 0||i===void 0||i>a}setFallbackLang(t){return this.isRoot?this.setFallbackLangs([t]).pipe(ue$3(r=>r[0])):this.parent.setFallbackLang(t)}setFallbackLangs(t){return this.isRoot?Ne$1(()=>{let r=[...new Set(t)],a=++this.languageRequestSequence;this.lastFallbackRequest=a,this._fallbackLang()===null&&this.setFallbackLanguageState(r);let i=r.length?pr(r.map(o=>(this.loadOrExtendLanguage(o)??Ke(this.store.getTranslations(o))).pipe(jt$1(1)))):Ke([]);return i.pipe(xn$1(this.destroyRef)).subscribe({next:o=>{if(this.lastFallbackRequest!==a||r.some(c=>(this.deletedLanguageRequests.get(c)??-1)>=a))return;this.setFallbackLanguageState(r);let s=L({lang:r[0]??``,translations:o[0]??{}},r.length!==1&&{langs:this.getFallbackLangs()});this.languageRequestIds.set(s,a),this._onFallbackLangChange.next(s)},error:o=>{console.warn(`@ngx-translate/core: failed to load fallback "${r.join(`, `)}". Cause:`,o)}}),i}):this.parent.setFallbackLangs(t)}setFallbackLanguageState(t){this._additionalFallbackLangs.set(t.slice(1)),this._fallbackLang.set(t[0]??null)}get isLoading(){return this._isLoading}use(t){return this.isRoot?Ne$1(()=>{let r=++this.languageRequestSequence,a=this._currentLang(),i=this.lastUseLanguage;this.lastUseLanguage=t,this._currentLang()||this._currentLang.set(t);let o=this.loadOrExtendLanguage(t);return f2(o)?(o.pipe(jt$1(1)).subscribe({next:()=>{this.changeLang(t,r)},error:s=>{this.lastUseLanguage===t&&(typeof this.retry==`number`||!this.store.hasTranslationFor(t))&&(this._currentLang.set(a),this.lastUseLanguage=i),console.warn(`@ngx-translate/core: failed to load "${t}". currentLang was NOT changed; remains "${a??`null`}". Cause:`,s)}}),o):(this.changeLang(t,r),Ke(this.store.getTranslations(t)))}):this.parent.use(t)}loadOrExtendLanguage(t){return this.store.hasTranslationFor(t)?Ke(this.store.getTranslations(t)):this.loadAndCompileTranslations(t)}getTranslations(t){return this.store.getTranslations(t)}changeLang(t,r){if(t!==this.lastUseLanguage)return;this._currentLang.set(t);let a={lang:t,translations:this.store.getTranslations(t)};r!==void 0&&this.languageRequestIds.set(a,r),this._onLangChange.next(a)}getCurrentLang(){return this.isRoot?this._currentLang():this.parent?.getCurrentLang()??null}loadAndCompileTranslations(t){let r=this.loadingTranslations.get(t);if(r)return r;let a=typeof this.retry==`number`?{count:this.retry}:this.retry,i=this.loadCancellation.get(t);i||(i=new nn$1(1),this.loadCancellation.set(t,i));let o=l1(()=>{let f=this.currentLoader.getTranslation(t);return a.count>0?f.pipe(z3({count:a.count,delay:(u,m)=>{if(a.shouldRetry&&!a.shouldRetry(u))return yi$2(()=>u);let d=a.delay??X_,h=typeof d==`function`?d(u,m):d;if(!Number.isFinite(h)||h<0||h>Q_)throw new RangeError(`@ngx-translate/core: retry delay must be a finite number between 0 and 2147483647 milliseconds.`);return bt$2(h)}})):f}),s=!1,c=o.pipe(ue$3(f=>this.compiler.compileTranslations(f,t)),Pe(()=>this.loadCancellation.get(t)===i),d2({next:f=>{this.store.setTranslations(t,f,!1),this.loadingTranslations.clearIfOwner(t,l)},error:()=>{typeof this.retry!=`number`&&this.loadingTranslations.clearIfOwner(t,l)}}),wi$1(f=>this.loadCancellation.get(t)===i?yi$2(()=>f):Bt$1),d2({complete:()=>{s=this.loadCancellation.get(t)===i}}),Le(i),D3(()=>this.loadingTranslations.clearIfOwner(t,l)),hr({connector:()=>new nn$1(1),resetOnError:typeof this.retry==`number`,resetOnComplete:!1,resetOnRefCountZero:!0})),l=l1(()=>s||this.loadCancellation.get(t)===i?c:Bt$1);return this.loadingTranslations.set(t,l),l.pipe(xn$1(this.destroyRef)).subscribe({error:()=>{}}),l}setTranslation(t,r,a=!1){let i=this.compiler.compileTranslations(r,t);this.store.setTranslations(t,i,a)}setCompiledTranslation(t,r,a=!1){this.store.setTranslations(t,r,a)}getLangs(){return this.store.getLanguages()}addLangs(t){this.store.addLanguages(t)}getParsedResultForKey(t,r,a){let i,o=this.getTextToInterpolate(t,a,c=>{i=c});if(kt(o)){let c=i?.translation===o?i.context:{key:t};return this.runInterpolation(o,r,c)}let s=this.getMissingTranslationHandler().handle(L({key:t,translateService:this},r!==void 0&&{interpolateParams:r}));return s!==void 0?s:t}getMissingTranslationHandler(){return this.missingTranslationHandler}getFallbackLang(){return this.isRoot?this._fallbackLang():this.parent?.getFallbackLang()??null}getFallbackLangs(){return this.fallbackLangs()}getTextToInterpolate(t,r,a){if(r){let c=this.store.getTranslationValue(r,t);return c!==void 0?(a?.({translation:c,context:{key:t,lang:r}}),c):this.parent?.getTextToInterpolate(t,r,a)}let i=this.getCurrentLang(),o,s;i&&(o=this.store.getTranslationValue(i,t),s=i);for(let c of this.getFallbackLangs()){if(kt(o))break;c!==i&&(o=this.store.getTranslationValue(c,t),s=c)}return o!==void 0?(a?.({translation:o,context:s===void 0?{key:t}:{key:t,lang:s}}),o):this.parent?.getTextToInterpolate(t,r,a)}runInterpolation(t,r,a){if(kt(t))return K2(t)?this.runInterpolationOnArray(t,r,a):Xt$2(t)?this.runInterpolationOnDict(t,r,a):this.parser.interpolate(t,r,a)}runInterpolationOnArray(t,r,a){return t.map(i=>this.runInterpolation(i,r,a))}runInterpolationOnDict(t,r,a){let i={};for(let o in t){let s=this.runInterpolation(t[o],r,a);s!==void 0&&(i[o]=s)}return i}getParsedResult(t,r,a){return t instanceof Array?this.getParsedResultForArray(t,r,a):this.getParsedResultForKey(t,r,a)}getParsedResultForArray(t,r,a){let i={},o=!1;for(let c of t)i[c]=this.getParsedResultForKey(c,r,a),o=o||f2(i[c]);if(!o)return i;return pr(t.map(c=>k4(i[c]))).pipe(ue$3(c=>{let l={};return c.forEach((f,u)=>{l[t[u]]=f}),l}))}get(t,r,a){if(!kt(t)||!t.length)return Ke(``);let i=a??this.getActiveRequestedLang()??this.getCurrentLang(),o=/* @__PURE__ */ new Set,s=()=>{let c=/* @__PURE__ */ new Set([...i?[i]:[],...a?[]:this.getFallbackLangs()]),l=[];for(let f=this;f;f=f.parent)for(let u of c){let m=f.loadingTranslations.get(u);m&&!o.has(m)&&(o.add(m),l.push(m.pipe(jt$1(1),L3(void 0))))}return l.length?pr(l).pipe(x3(s)):k4(this.getParsedResult(t,r,a))};return s()}getAsync(t,r,a){return _3(this.get(t,r,a))}getStreamOnTranslationChange(t,r,a){if(!kt(t)||!t.length)throw new Error(`Parameter "key" is required and cannot be empty`);return yt$2(l1(()=>this.get(t,r,a)),this.onTranslationChange.pipe(u1(()=>{return k4(this.getParsedResult(t,r,a))})))}stream(t,r,a){if(!kt(t)||!t.length)throw new Error(`Parameter "key" required`);let i=a?f1(this.onLangChange,this.chainTranslationChange$().pipe(Pe(o=>o.lang===a))):this.onLangChange;return yt$2(l1(()=>this.get(t,r,a)),i.pipe(u1(()=>{return k4(this.getParsedResult(t,r,a))})))}instant(t,r,a){if(!kt(t)||t.length===0)return``;a&&!this.hasTranslationInChain(a)&&this.warnUnloadedInstantLang(a);let i=this.getParsedResult(t,r,a);return f2(i)?this.keyToObject(t):i}warnedUnloadedInstantLangs=/* @__PURE__ */ new Set;warnUnloadedInstantLang(t){let r=this.getRoot();if(r!==this){r.warnUnloadedInstantLang(t);return}this.warnedUnloadedInstantLangs.has(t)||Ne$1(()=>{this.warnedUnloadedInstantLangs.add(t),console.warn(`@ngx-translate/core: instant() called with lang="${t}" but no translations are loaded for that language. Returning the key as fallback. Load with use("${t}") or setTranslation("${t}", ...) first.`)})}hasTranslationKey(t,r){return!kt(t)||t.length===0?!1:kt(this.getTextToInterpolate(t,r))}translate(t,r,a){return Mn$2(()=>{let i=typeof t==`function`?t():t,o=typeof r==`function`?r():r,s=typeof a==`function`?a():a;return this.instant(i,o,s)})}keyToObject(t){return Array.isArray(t)?t.reduce((r,a)=>(r[a]=a,r),{}):t}set(t,r,a){Ne$1(()=>{let i=a??this.getCurrentLang();this.store.setTranslations(i,Y_(this.store.getTranslations(i),t,F4(r)?this.compiler.compile(r,i):this.compiler.compileTranslations(r,i)),!1)})}reloadLang(t){return Ne$1(()=>(this.resetLang(t),this.loadAndCompileTranslations(t)))}resetLang(t){this.loadingTranslations.clear(t),this.store.deleteTranslations(t)}deleteLanguage(t){Ne$1(()=>{this.deletedLanguageRequests.set(t,this.getRoot().languageRequestSequence);let r=this.loadCancellation.get(t);this.loadCancellation.delete(t),this.loadingTranslations.clear(t),this.store.removeLanguages([t]),this.store.deleteTranslations(t),r?.next(),r?.complete()})}static getBrowserLang(){if(typeof window>`u`||!window.navigator)return;let t=this.getBrowserCultureLang();return t?t.split(/[-_]/)[0]:void 0}static getBrowserCultureLang(){if(!(typeof window>`u`||typeof window.navigator>`u`))return window.navigator.languages?window.navigator.languages[0]:window.navigator.language||window.navigator.browserLanguage||window.navigator.userLanguage}getBrowserLang(){return Z2.getBrowserLang()}getBrowserCultureLang(){return Z2.getBrowserCultureLang()}get currentLang(){return this.isRoot?this._currentLang.asReadonly():this.parent.currentLang}get fallbackLang(){return this.isRoot?this._fallbackLang.asReadonly():this.parent.fallbackLang}get fallbackLangs(){return this.isRoot?this._fallbackLangs:this.parent.fallbackLangs}static ɵfac=function(r){return new(r||Z2)};static ɵprov=P$1({token:Z2,factory:Z2.ɵfac})};var fZ=class Ea{translateService=p(zl);cachedSignal=null;lastKey=null;lastParams;transform(t,...r){if(!t||!t.length)return t;let a=this.parseArgs(r);return(t!==this.lastKey||!O4(a,this.lastParams))&&(this.cachedSignal=this.translateService.translate(t,a),this.lastKey=t,this.lastParams=a),this.cachedSignal()}parseArgs(t){if(!(!kt(t[0])||!t.length)){if(F4(t[0])&&t[0].length){let r=t[0].replace(/(')?([a-zA-Z0-9_]+)(')?(\s)?:/g,`"$2":`).replace(/:(\s)?(')(.*?)(')/g,`:"$3"`);try{return JSON.parse(r)}catch(a){throw new SyntaxError(`Wrong parameter in TranslatePipe. Expected a valid Object, received: ${t[0]}`,{cause:a})}}if(Xt$2(t[0]))return t[0]}}static ɵfac=function(r){return new(r||Ea)};static ɵpipe=Yn$2({name:`translate`,type:Ea,pure:!1});static ɵprov=P$1({token:Ea,factory:Ea.ɵfac})};function z9(e){return/^class[{\s]/.test(Function.prototype.toString.call(e))}function _9(e,n){return z9(n)?{provide:e,useClass:n}:{provide:e,useFactory:n}}function uZ(e={}){return J_(Z$1(L({},e),{isRoot:!0}))}function A4(e,n,t,r,a){if(n===void 0)return _9(e,t);if(typeof n==`function`){if(z9(n)){let i=n.name||`YourClass`;console.warn(`@ngx-translate/core: "${r}" received a bare class (${i}); auto-wrapping with ${a}(). For clarity, prefer ${r}: ${a}(${i}).`)}return _9(e,n)}return n}function J_(e){let n=[],t=A4(Nl,e.loader,G_,`loader`,`provideTranslateLoader`),r=A4(El,e.compiler,W_,`compiler`,`provideTranslateCompiler`),a=A4(Tl,e.parser,K_,`parser`,`provideTranslateParser`),i=A4(w9,e.missingTranslationHandler,$_,`missingTranslationHandler`,`provideMissingTranslationHandler`);n.push(t,r,a,i),n.push(L9);let o=Z$1(L({fallbackLang:e.fallbackLang??null},e.fallbackLangs!==void 0&&{fallbackLangs:e.fallbackLangs}),{lang:e.lang,retry:e.retry,langs:e.langs,isRoot:e.isRoot});return n.push({provide:D9,useValue:o}),n.push({provide:zl,useClass:zl}),n}var E9=class{};function MZ(e){return e&&typeof e.connect==`function`&&!(e instanceof dr$1)}var Ia$2=(function(e){return e[e.REPLACED=0]=`REPLACED`,e[e.INSERTED=1]=`INSERTED`,e[e.MOVED=2]=`MOVED`,e[e.REMOVED=3]=`REMOVED`,e})(Ia$2||{});var N9=class{viewCacheSize=20;_viewCache=[];applyChanges(n,t,r,a,i){n.forEachOperation((o,s,c)=>{let l,f;if(o.previousIndex==null){let u=()=>r(o,s,c);l=this._insertView(u,c,t,a(o)),f=l?Ia$2.INSERTED:Ia$2.REPLACED}else c==null?(this._detachAndCacheView(s,t),f=Ia$2.REMOVED):(l=this._moveView(s,c,t,a(o)),f=Ia$2.MOVED);i&&i({context:l?.context,operation:f,record:o})})}detach(){for(let n of this._viewCache)n.destroy();this._viewCache=[]}_insertView(n,t,r,a){let i=this._insertViewFromCache(t,r);if(i){i.context.$implicit=a;return}let o=n();return r.createEmbeddedView(o.templateRef,o.context,o.index)}_detachAndCacheView(n,t){let r=t.detach(n);this._maybeCacheView(r,t)}_moveView(n,t,r,a){let i=r.get(n);return r.move(i,t),i.context.$implicit=a,i}_maybeCacheView(n,t){if(this._viewCache.length<this.viewCacheSize)this._viewCache.push(n);else{let r=t.indexOf(n);r===-1?n.destroy():t.remove(r)}}_insertViewFromCache(n,t){let r=this._viewCache.pop();return r&&t.insert(r,n),r||null}};var ew=20;var X2=(()=>{class e{_ngZone=p(A);_platform=p(ce$2);_renderer=p(Ee$2).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new E;_scrolledCount=0;scrollContainers=/* @__PURE__ */ new Map;register(t){this.scrollContainers.has(t)||this.scrollContainers.set(t,t.elementScrolled().subscribe(()=>this._scrolled.next(t)))}deregister(t){let r=this.scrollContainers.get(t);r&&(r.unsubscribe(),this.scrollContainers.delete(t))}scrolled(t=ew){return this._platform.isBrowser?new I(r=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen(`document`,`scroll`,()=>this._scrolled.next())));let a=t>0?this._scrolled.pipe(_i$2(t)).subscribe(r):this._scrolled.subscribe(r);return this._scrolledCount++,()=>{a.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):Ke()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((t,r)=>this.deregister(r)),this._scrolled.complete()}ancestorScrolled(t,r){let a=this.getAncestorScrollContainers(t);return this.scrolled(r).pipe(Pe(i=>!i||a.indexOf(i)>-1))}getAncestorScrollContainers(t){let r=[];return this.scrollContainers.forEach((a,i)=>{this._targetContainsElement(i,t)&&r.push(i)}),r}_targetContainsElement(t,r){let a=mt$1(r),i=t.getElementRef().nativeElement;do if(a==i)return!0;while(a=a.parentElement);return!1}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var tw=(()=>{class e{elementRef=p(U);scrollDispatcher=p(X2);ngZone=p(A);dir=p(Jn$2,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new E;_renderer=p(qe$1);_cleanupScroll;_elementScrolled=new E;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,`scroll`,t=>this._elementScrolled.next(t))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(t){let r=this.elementRef.nativeElement,a=this.dir&&this.dir.value==`rtl`;t.left??=a?t.end:t.start,t.right??=a?t.start:t.end,t.bottom!=null&&(t.top=r.scrollHeight-r.clientHeight-t.bottom),a&&tr()!=It.NORMAL?(t.left!=null&&(t.right=r.scrollWidth-r.clientWidth-t.left),tr()==It.INVERTED?t.left=t.right:tr()==It.NEGATED&&(t.left=t.right?-t.right:t.right)):t.right!=null&&(t.left=r.scrollWidth-r.clientWidth-t.right),this._applyScrollToOptions(t)}_applyScrollToOptions(t){let r=this.elementRef.nativeElement;I4()?r.scrollTo(t):(t.top!=null&&(r.scrollTop=t.top),t.left!=null&&(r.scrollLeft=t.left))}measureScrollOffset(t){let r=`left`,a=`right`,i=this.elementRef.nativeElement;if(t==`top`)return i.scrollTop;if(t==`bottom`)return i.scrollHeight-i.clientHeight-i.scrollTop;let o=this.dir&&this.dir.value==`rtl`;return t==`start`?t=o?a:r:t==`end`&&(t=o?r:a),o&&tr()==It.INVERTED?t==r?i.scrollWidth-i.clientWidth-i.scrollLeft:i.scrollLeft:o&&tr()==It.NEGATED?t==r?i.scrollLeft+i.scrollWidth-i.clientWidth:-i.scrollLeft:t==r?i.scrollLeft:i.scrollWidth-i.clientWidth-i.scrollLeft}static ɵfac=function(r){return new(r||e)};static ɵdir=J$1({type:e,selectors:[[``,`cdk-scrollable`,``],[``,`cdkScrollable`,``]]})}return e})();var nw=20;var rr=(()=>{class e{_platform=p(ce$2);_listeners;_viewportSize=null;_change=new E;_document=p(k$1);constructor(){let t=p(A),r=p(Ee$2).createRenderer(null,null);t.runOutsideAngular(()=>{if(this._platform.isBrowser){let a=i=>this._change.next(i);this._listeners=[r.listen(`window`,`resize`,a),r.listen(`window`,`orientationchange`,a)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(t=>t()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let t={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),t}getViewportRect(){let t=this.getViewportScrollPosition(),{width:r,height:a}=this.getViewportSize();return{top:t.top,left:t.left,bottom:t.top+a,right:t.left+r,height:a,width:r}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let t=this._document,r=this._getWindow(),a=t.documentElement,i=a.getBoundingClientRect();return{top:-i.top||t.body?.scrollTop||r.scrollY||a.scrollTop||0,left:-i.left||t.body?.scrollLeft||r.scrollX||a.scrollLeft||0}}change(t=nw){return t>0?this._change.pipe(_i$2(t)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let t=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:t.innerWidth,height:t.innerHeight}:{width:0,height:0}}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var BZ=new y$1(`CDK_VIRTUAL_SCROLL_VIEWPORT`);var Ta$2=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=se$1({type:e});static ɵinj=ae({})}return e})();var kl=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=se$1({type:e});static ɵinj=ae({imports:[Tt,Ta$2,Tt,Ta$2]})}return e})();var ka$2=class{_attachedHost=null;attach(n){return this._attachedHost=n,n.attach(this)}detach(){let n=this._attachedHost;n!=null&&(this._attachedHost=null,n.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(n){this._attachedHost=n}};var Aa$2=class extends ka$2{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(n,t,r,a,i,o){super(),this.component=n,this.viewContainerRef=t,this.injector=r,this.projectableNodes=a,this.bindings=i||null,this.directives=o||null}};var ar$1=class extends ka$2{templateRef;viewContainerRef;context;injector;constructor(n,t,r,a){super(),this.templateRef=n,this.viewContainerRef=t,this.context=r,this.injector=a}get origin(){return this.templateRef.elementRef}attach(n,t=this.context){return this.context=t,super.attach(n)}detach(){return this.context=void 0,super.detach()}};var Al=class extends ka$2{element;constructor(n){super(),this.element=n instanceof U?n.nativeElement:n}};var j4=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(n){if(n instanceof Aa$2)return this._attachedPortal=n,this.attachComponentPortal(n);if(n instanceof ar$1)return this._attachedPortal=n,this.attachTemplatePortal(n);if(this.attachDomPortal&&n instanceof Al)return this._attachedPortal=n,this.attachDomPortal(n)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(n){this._disposeFn=n}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var H4=class extends j4{outletElement;_appRef;_defaultInjector;constructor(n,t,r){super(),this.outletElement=n,this._appRef=t,this._defaultInjector=r}attachComponentPortal(n){let t;if(n.viewContainerRef){let r=n.injector||n.viewContainerRef.injector,a=r.get(qn$2,null,{optional:!0})||void 0;t=n.viewContainerRef.createComponent(n.component,{index:n.viewContainerRef.length,injector:r,ngModuleRef:a,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),this.setDisposeFn(()=>t.destroy())}else{let r=this._appRef,a=n.injector||this._defaultInjector||j.NULL,i=a.get(De$1,r.injector);t=c4(n.component,{elementInjector:a,environmentInjector:i,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),r.attachView(t.hostView),this.setDisposeFn(()=>{r.viewCount>0&&r.detachView(t.hostView),t.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(t)),this._attachedPortal=n,t}attachTemplatePortal(n){let t=n.viewContainerRef,r=t.createEmbeddedView(n.templateRef,n.context,{injector:n.injector});return r.rootNodes.forEach(a=>this.outletElement.appendChild(a)),r.detectChanges(),this.setDisposeFn(()=>{let a=t.indexOf(r);a!==-1&&t.remove(a)}),this._attachedPortal=n,r}attachDomPortal=n=>{let t=n.element;t.parentNode;let r=this.outletElement.ownerDocument.createComment(`dom-portal`);t.parentNode.insertBefore(r,t),this.outletElement.appendChild(t),this._attachedPortal=n,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(t,r)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(n){return n.hostView.rootNodes[0]}};var GZ=(()=>{class e extends ar$1{constructor(){let t=p(st$2),r=p(He);super(t,r)}static ɵfac=function(r){return new(r||e)};static ɵdir=J$1({type:e,selectors:[[``,`cdkPortal`,``]],exportAs:[`cdkPortal`],features:[Dt]})}return e})();var qZ=(()=>{class e extends j4{_moduleRef=p(qn$2,{optional:!0});_document=p(k$1);_viewContainerRef=p(He);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(t){this.hasAttached()&&!t&&!this._isInitialized||(this.hasAttached()&&super.detach(),t&&super.attach(t),this._attachedPortal=t||null)}attached=new oe$1;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(t){t.setAttachedHost(this);let r=t.viewContainerRef!=null?t.viewContainerRef:this._viewContainerRef,a=r.createComponent(t.component,{index:r.length,injector:t.injector||r.injector,projectableNodes:t.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0});return r!==this._viewContainerRef&&this._insertContent(a.hostView.rootNodes[0]),super.setDisposeFn(()=>a.destroy()),this._attachedPortal=t,this._attachedRef=a,this.attached.emit(a),a}attachTemplatePortal(t){t.setAttachedHost(this);let r=this._viewContainerRef.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=t,this._attachedRef=r,this.attached.emit(r),r}attachDomPortal=t=>{let r=t.element;r.parentNode;let a=this._document.createComment(`dom-portal`);t.setAttachedHost(this),r.parentNode.insertBefore(a,r),this._insertContent(r),this._attachedPortal=t,super.setDisposeFn(()=>a.parentNode?.replaceChild(r,a))};_insertContent(t){let r=this._viewContainerRef.element.nativeElement;r.nodeType===r.ELEMENT_NODE?r.appendChild(t):r.parentNode?.insertBefore(t,r)}static ɵfac=(()=>{let t;return function(a){return(t||(t=Yt$1(e)))(a||e)}})();static ɵdir=J$1({type:e,selectors:[[``,`cdkPortalOutlet`,``]],inputs:{portal:[0,`cdkPortalOutlet`,`portal`]},outputs:{attached:`attached`},exportAs:[`cdkPortalOutlet`],features:[Dt]})}return e})();var I9=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=se$1({type:e});static ɵinj=ae({})}return e})();var T9=I4();function j9(e){return new V4(e.get(rr),e.get(k$1))}var V4=class{_viewportRuler;_previousHTMLStyles={top:``,left:``};_previousScrollPosition;_isEnabled=!1;_document;constructor(n,t){this._viewportRuler=n,this._document=t}attach(){}enable(){if(this._canBeEnabled()){let n=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=n.style.left||``,this._previousHTMLStyles.top=n.style.top||``,n.style.left=be$1(-this._previousScrollPosition.left),n.style.top=be$1(-this._previousScrollPosition.top),n.classList.add(`cdk-global-scrollblock`),this._isEnabled=!0}}disable(){if(this._isEnabled){let n=this._document.documentElement,t=this._document.body,r=n.style,a=t.style,i=r.scrollBehavior||``,o=a.scrollBehavior||``;this._isEnabled=!1,r.left=this._previousHTMLStyles.left,r.top=this._previousHTMLStyles.top,n.classList.remove(`cdk-global-scrollblock`),T9&&(r.scrollBehavior=a.scrollBehavior=`auto`),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),T9&&(r.scrollBehavior=i,a.scrollBehavior=o)}}_canBeEnabled(){if(this._document.documentElement.classList.contains(`cdk-global-scrollblock`)||this._isEnabled)return!1;let t=this._document.documentElement,r=this._viewportRuler.getViewportSize();return t.scrollHeight>r.height||t.scrollWidth>r.width}};function H9(e,n){return new U4(e.get(X2),e.get(A),e.get(rr),n)}var U4=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(n,t,r,a){this._scrollDispatcher=n,this._ngZone=t,this._viewportRuler=r,this._config=a}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(this._scrollSubscription)return;let n=this._scrollDispatcher.scrolled(0).pipe(Pe(t=>!t||!this._overlayRef.overlayElement.contains(t.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=n.subscribe(()=>{let t=this._viewportRuler.getViewportScrollPosition().top;Math.abs(t-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=n.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var Ra$2=class{enable(){}disable(){}attach(){}};function Ol(e,n){return n.some(t=>{let r=e.bottom<t.top,a=e.top>t.bottom,i=e.right<t.left,o=e.left>t.right;return r||a||i||o})}function k9(e,n){return n.some(t=>{let r=e.top<t.top,a=e.bottom>t.bottom,i=e.left<t.left,o=e.right>t.right;return r||a||i||o})}function Pa$2(e,n){return new $4(e.get(X2),e.get(rr),e.get(A),n)}var $4=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(n,t,r,a){this._scrollDispatcher=n,this._viewportRuler=t,this._ngZone=r,this._config=a}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(!this._scrollSubscription){let n=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(n).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let t=this._overlayRef.overlayElement.getBoundingClientRect(),{width:r,height:a}=this._viewportRuler.getViewportSize();Ol(t,[{width:r,height:a,bottom:a,right:r,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}};var V9=(()=>{class e{_injector=p(j);noop=()=>new Ra$2;close=t=>H9(this._injector,t);block=()=>j9(this._injector);reposition=t=>Pa$2(this._injector,t);static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var Oa$1=class{positionStrategy;scrollStrategy=new Ra$2;panelClass=``;hasBackdrop=!1;backdropClass=`cdk-overlay-dark-backdrop`;disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(n){if(n){let t=Object.keys(n);for(let r of t)n[r]!==void 0&&(this[r]=n[r])}}};var W4=class{connectionPair;scrollableViewProperties;constructor(n,t){this.connectionPair=n,this.scrollableViewProperties=t}};var U9=(()=>{class e{_attachedOverlays=[];_document=p(k$1);_isAttached=!1;ngOnDestroy(){this.detach()}add(t){this.remove(t),this._attachedOverlays.push(t)}remove(t){let r=this._attachedOverlays.indexOf(t);r>-1&&this._attachedOverlays.splice(r,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(t,r,a){return a.observers.length<1?!1:t.eventPredicate?t.eventPredicate(r):!0}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var $9=(()=>{class e extends U9{_ngZone=p(A);_renderer=p(Ee$2).createRenderer(null,null);_cleanupKeydown;add(t){super.add(t),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen(`body`,`keydown`,this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=t=>{let r=this._attachedOverlays;for(let a=r.length-1;a>-1;a--){let i=r[a];if(this.canReceiveEvent(i,t,i._keydownEvents)){this._ngZone.run(()=>i._keydownEvents.next(t));break}}};static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var W9=(()=>{class e extends U9{_platform=p(ce$2);_ngZone=p(A);_renderer=p(Ee$2).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(t){if(super.add(t),!this._isAttached){let r=this._document.body,a={capture:!0},i=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[i.listen(r,`pointerdown`,this._pointerDownListener,a),i.listen(r,`click`,this._clickListener,a),i.listen(r,`auxclick`,this._clickListener,a),i.listen(r,`contextmenu`,this._clickListener,a)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=r.style.cursor,r.style.cursor=`pointer`,this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(t=>t()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=t=>{this._pointerDownEventTarget=Ue$1(t)};_clickListener=t=>{let r=Ue$1(t),a=t.type===`click`&&this._pointerDownEventTarget?this._pointerDownEventTarget:r;this._pointerDownEventTarget=null;let i=this._attachedOverlays.slice();for(let o=i.length-1;o>-1;o--){let s=i[o],c=s._outsidePointerEvents;if(!(!s.hasAttached()||!this.canReceiveEvent(s,t,c))){if(A9(s.overlayElement,r)||A9(s.overlayElement,a))break;this._ngZone?this._ngZone.run(()=>c.next(t)):c.next(t)}}};static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();function A9(e,n){let t=typeof ShadowRoot<`u`&&ShadowRoot,r=n;for(;r;){if(r===e)return!0;r=t&&r instanceof ShadowRoot?r.host:r.parentNode}return!1}var G9=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵcmp=Se$1({type:e,selectors:[[`ng-component`]],hostAttrs:[`cdk-overlay-style-loader`,``],decls:0,vars:0,template:function(r,a){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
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
`],encapsulation:2})}return e})();var q9=(()=>{class e{_platform=p(ce$2);_containerElement;_document=p(k$1);_styleLoader=p(pt$1);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t=`cdk-overlay-container`;if(this._platform.isBrowser||yl()){let a=this._document.querySelectorAll(`.${t}[platform="server"], .${t}[platform="test"]`);for(let i=0;i<a.length;i++)a[i].remove()}let r=this._document.createElement(`div`);r.classList.add(t),yl()?r.setAttribute(`platform`,`test`):this._platform.isBrowser||r.setAttribute(`platform`,`server`),this._document.body.appendChild(r),this._containerElement=r}_loadStyles(){this._styleLoader.load(G9)}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var Pl=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(n,t,r,a){this._renderer=t,this._ngZone=r,this.element=n.createElement(`div`),this.element.classList.add(`cdk-overlay-backdrop`),this._cleanupClick=t.listen(this.element,`click`,a)}detach(){this._ngZone.runOutsideAngular(()=>{let n=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(n,`transitionend`,this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),n.style.pointerEvents=`none`,n.classList.remove(`cdk-overlay-backdrop-showing`)})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Bl(e){return e&&e.nodeType===1}var Rl=ve$2([]);var G4=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new E;_attachments=new E;_detachments=new E;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new E;_outsidePointerEvents=new E;_afterNextRenderRef;constructor(n,t,r,a,i,o,s,c,l,f=!1,u,m){this._portalOutlet=n,this._host=t,this._pane=r,this._config=a,this._ngZone=i,this._keyboardDispatcher=o,this._document=s,this._location=c,this._outsideClickDispatcher=l,this._animationsDisabled=f,this._injector=u,this._renderer=m,a.scrollStrategy&&(this._scrollStrategy=a.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=a.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(n){if(this._disposed)return null;this._attachHost();let t=this._portalOutlet.attach(n);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),Ne$1(()=>{Rl.update(r=>r.includes(this)?r:[...r,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Kt$2(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation===`pop-state`){let r=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>r.unsubscribe()}else this._config.disposeOnNavigation===`url-change`&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof t?.onDestroy==`function`&&t.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),t}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let n=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),Ne$1(()=>{Rl.update(t=>t.filter(r=>r!==this))}),n}dispose(){if(this._disposed)return;let n=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,n&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,Ne$1(()=>{Rl.update(t=>t.filter(r=>r!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(n){n!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=n,this.hasAttached()&&(n.attach(this),this.updatePosition()))}updateSize(n){this._config=L(L({},this._config),n),this._updateElementSize()}setDirection(n){this._config=Z$1(L({},this._config),{direction:n}),this._updateElementDirection()}addPanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!0)}removePanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!1)}getDirection(){let n=this._config.direction;return n?typeof n==`string`?n:n.value:`ltr`}updateScrollStrategy(n){n!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=n,this.hasAttached()&&(n.attach(this),n.enable()))}_updateElementDirection(){this._host.setAttribute(`dir`,this.getDirection())}_updateElementSize(){if(!this._pane)return;let n=this._pane.style;n.width=be$1(this._config.width),n.height=be$1(this._config.height),n.minWidth=be$1(this._config.minWidth),n.minHeight=be$1(this._config.minHeight),n.maxWidth=be$1(this._config.maxWidth),n.maxHeight=be$1(this._config.maxHeight)}_togglePointerEvents(n){this._pane.style.pointerEvents=n?``:`none`}_attachHost(){if(!this._host.parentElement){let n=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Bl(n)?n.after(this._host):n?.type===`parent`?n.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch(n){}}_attachBackdrop(){let n=`cdk-overlay-backdrop-showing`;this._backdropRef?.dispose(),this._backdropRef=new Pl(this._document,this._renderer,this._ngZone,t=>{this._backdropClick.next(t)}),this._animationsDisabled&&this._backdropRef.element.classList.add(`cdk-overlay-backdrop-noop-animation`),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<`u`?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(n))}):this._backdropRef.element.classList.add(n)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(n,t,r){let a=X1(t||[]).filter(i=>!!i);a.length&&(r?n.classList.add(...a):n.classList.remove(...a))}_detachContentWhenEmpty(){let n=!1;try{this._detachContentAfterRenderRef=Kt$2(()=>{n=!0,this._detachContent()},{injector:this._injector})}catch(t){if(n)throw t;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let n=this._scrollStrategy;n?.disable(),n?.detach?.()}};var R9=`cdk-overlay-connected-position-bounding-box`;var rw=/([A-Za-z%]+)$/;function Fa$2(e,n){return new q4(n,e.get(rr),e.get(k$1),e.get(ce$2),e.get(q9))}var q4=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new E;_resizeSubscription=W.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation=`global`;positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(n,t,r,a,i){this._viewportRuler=t,this._document=r,this._platform=a,this._overlayContainer=i,this.setOrigin(n)}attach(n){this._overlayRef&&this._overlayRef,this._validatePositions(),n.hostElement.classList.add(R9),this._overlayRef=n,this._boundingBox=n.hostElement,this._pane=n.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let n=this._originRect,t=this._overlayRect,r=this._viewportRect,a=this._containerRect,i=[],o;for(let s of this._preferredPositions){let c=this._getOriginPoint(n,a,s),l=this._getOverlayPoint(c,t,s),f=this._getOverlayFit(l,t,r,s);if(f.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(s,c);return}if(this._canFitWithFlexibleDimensions(f,l,r)){i.push({position:s,origin:c,overlayRect:t,boundingBoxRect:this._calculateBoundingBoxRect(c,s)});continue}(!o||o.overlayFit.visibleArea<f.visibleArea)&&(o={overlayFit:f,overlayPoint:l,originPoint:c,position:s,overlayRect:t})}if(i.length){let s=null,c=-1;for(let l of i){let f=l.boundingBoxRect.width*l.boundingBoxRect.height*(l.position.weight||1);f>c&&(c=f,s=l)}this._isPushed=!1,this._applyPosition(s.position,s.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(o.position,o.originPoint);return}this._applyPosition(o.position,o.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&Q2(this._boundingBox.style,{top:``,left:``,right:``,bottom:``,height:``,width:``,alignItems:``,justifyContent:``}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(R9),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let n=this._lastPosition;n?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(n,this._getOriginPoint(this._originRect,this._containerRect,n))):this.apply()}withScrollableContainers(n){return this._scrollables=n,this}withPositions(n){return this._preferredPositions=n,n.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(n){return this._viewportMargin=n,this}withFlexibleDimensions(n=!0){return this._hasFlexibleDimensions=n,this}withGrowAfterOpen(n=!0){return this._growAfterOpen=n,this}withPush(n=!0){return this._canPush=n,this}withLockedPosition(n=!0){return this._positionLocked=n,this}setOrigin(n){return this._origin=n,this}withDefaultOffsetX(n){return this._offsetX=n,this}withDefaultOffsetY(n){return this._offsetY=n,this}withTransformOriginOn(n){return this._transformOriginSelector=n,this}withPopoverLocation(n){return this._popoverLocation=n,this}getPopoverInsertionPoint(){return this._popoverLocation===`global`?null:this._popoverLocation!==`inline`?this._popoverLocation:this._origin instanceof U?this._origin.nativeElement:Bl(this._origin)?this._origin:null}_getOriginPoint(n,t,r){let a;if(r.originX==`center`)a=n.left+n.width/2;else{let o=this._isRtl()?n.right:n.left,s=this._isRtl()?n.left:n.right;a=r.originX==`start`?o:s}t.left<0&&(a-=t.left);let i;return r.originY==`center`?i=n.top+n.height/2:i=r.originY==`top`?n.top:n.bottom,t.top<0&&(i-=t.top),{x:a,y:i}}_getOverlayPoint(n,t,r){let a;r.overlayX==`center`?a=-t.width/2:r.overlayX===`start`?a=this._isRtl()?-t.width:0:a=this._isRtl()?0:-t.width;let i;return r.overlayY==`center`?i=-t.height/2:i=r.overlayY==`top`?0:-t.height,{x:n.x+a,y:n.y+i}}_getOverlayFit(n,t,r,a){let i=P9(t),{x:o,y:s}=n,c=this._getOffset(a,`x`),l=this._getOffset(a,`y`);c&&(o+=c),l&&(s+=l);let f=0-o,u=o+i.width-r.width,m=0-s,d=s+i.height-r.height,h=this._subtractOverflows(i.width,f,u),g=this._subtractOverflows(i.height,m,d),b=h*g;return{visibleArea:b,isCompletelyWithinViewport:i.width*i.height===b,fitsInViewportVertically:g===i.height,fitsInViewportHorizontally:h==i.width}}_canFitWithFlexibleDimensions(n,t,r){if(this._hasFlexibleDimensions){let a=r.bottom-t.y,i=r.right-t.x,o=O9(this._overlayRef.getConfig().minHeight),s=O9(this._overlayRef.getConfig().minWidth),c=n.fitsInViewportVertically||o!=null&&o<=a,l=n.fitsInViewportHorizontally||s!=null&&s<=i;return c&&l}return!1}_pushOverlayOnScreen(n,t,r){if(this._previousPushAmount&&this._positionLocked)return{x:n.x+this._previousPushAmount.x,y:n.y+this._previousPushAmount.y};let a=P9(t),i=this._viewportRect,o=Math.max(n.x+a.width-i.width,0),s=Math.max(n.y+a.height-i.height,0),c=Math.max(i.top-r.top-n.y,0),l=Math.max(i.left-r.left-n.x,0),f=0,u=0;return a.width<=i.width?f=l||-o:f=n.x<this._getViewportMarginStart()?i.left-r.left-n.x:0,a.height<=i.height?u=c||-s:u=n.y<this._getViewportMarginTop()?i.top-r.top-n.y:0,this._previousPushAmount={x:f,y:u},{x:n.x+f,y:n.y+u}}_applyPosition(n,t){if(this._setTransformOrigin(n),this._setOverlayElementStyles(t,n),this._setBoundingBoxStyles(t,n),n.panelClass&&this._addPanelClasses(n.panelClass),this._positionChanges.observers.length){let r=this._getScrollVisibility();if(n!==this._lastPosition||!this._lastScrollVisibility||!aw(this._lastScrollVisibility,r)){let a=new W4(n,r);this._positionChanges.next(a)}this._lastScrollVisibility=r}this._lastPosition=n,this._isInitialRender=!1}_setTransformOrigin(n){if(!this._transformOriginSelector)return;let t=this._boundingBox.querySelectorAll(this._transformOriginSelector),r,a=n.overlayY;n.overlayX===`center`?r=`center`:this._isRtl()?r=n.overlayX===`start`?`right`:`left`:r=n.overlayX===`start`?`left`:`right`;for(let i=0;i<t.length;i++)t[i].style.transformOrigin=`${r} ${a}`}_calculateBoundingBoxRect(n,t){let r=this._viewportRect,a=this._isRtl(),i,o,s;if(t.overlayY===`top`)o=n.y,i=r.height-o+this._getViewportMarginBottom();else if(t.overlayY===`bottom`)s=r.height-n.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),i=r.height-s+this._getViewportMarginTop();else{let d=Math.min(r.bottom-n.y+r.top,n.y),h=this._lastBoundingBoxSize.height;i=d*2,o=n.y-d,i>h&&!this._isInitialRender&&!this._growAfterOpen&&(o=n.y-h/2)}let c=t.overlayX===`start`&&!a||t.overlayX===`end`&&a,l=t.overlayX===`end`&&!a||t.overlayX===`start`&&a,f,u,m;if(l)m=r.width-n.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),f=n.x-this._getViewportMarginStart();else if(c)u=n.x,f=r.right-n.x-this._getViewportMarginEnd();else{let d=Math.min(r.right-n.x+r.left,n.x),h=this._lastBoundingBoxSize.width;f=d*2,u=n.x-d,f>h&&!this._isInitialRender&&!this._growAfterOpen&&(u=n.x-h/2)}return{top:o,left:u,bottom:s,right:m,width:f,height:i}}_setBoundingBoxStyles(n,t){let r=this._calculateBoundingBoxRect(n,t);!this._isInitialRender&&!this._growAfterOpen&&(r.height=Math.min(r.height,this._lastBoundingBoxSize.height),r.width=Math.min(r.width,this._lastBoundingBoxSize.width));let a={};if(this._hasExactPosition())a.top=a.left=`0`,a.bottom=a.right=`auto`,a.maxHeight=a.maxWidth=``,a.width=a.height=`100%`;else{let i=this._overlayRef.getConfig().maxHeight,o=this._overlayRef.getConfig().maxWidth;a.width=be$1(r.width),a.height=be$1(r.height),a.top=be$1(r.top)||`auto`,a.bottom=be$1(r.bottom)||`auto`,a.left=be$1(r.left)||`auto`,a.right=be$1(r.right)||`auto`,t.overlayX===`center`?a.alignItems=`center`:a.alignItems=t.overlayX===`end`?`flex-end`:`flex-start`,t.overlayY===`center`?a.justifyContent=`center`:a.justifyContent=t.overlayY===`bottom`?`flex-end`:`flex-start`,i&&(a.maxHeight=be$1(i)),o&&(a.maxWidth=be$1(o))}this._lastBoundingBoxSize=r,Q2(this._boundingBox.style,a)}_resetBoundingBoxStyles(){Q2(this._boundingBox.style,{top:`0`,left:`0`,right:`0`,bottom:`0`,height:``,width:``,alignItems:``,justifyContent:``})}_resetOverlayElementStyles(){Q2(this._pane.style,{top:``,left:``,bottom:``,right:``,position:``,transform:``})}_setOverlayElementStyles(n,t){let r={},a=this._hasExactPosition(),i=this._hasFlexibleDimensions,o=this._overlayRef.getConfig();if(a){let f=this._viewportRuler.getViewportScrollPosition();Q2(r,this._getExactOverlayY(t,n,f)),Q2(r,this._getExactOverlayX(t,n,f))}else r.position=`static`;let s=``,c=this._getOffset(t,`x`),l=this._getOffset(t,`y`);c&&(s+=`translateX(${c}px) `),l&&(s+=`translateY(${l}px)`),r.transform=s.trim(),o.maxHeight&&(a?r.maxHeight=be$1(o.maxHeight):i&&(r.maxHeight=``)),o.maxWidth&&(a?r.maxWidth=be$1(o.maxWidth):i&&(r.maxWidth=``)),Q2(this._pane.style,r)}_getExactOverlayY(n,t,r){let a={top:``,bottom:``},i=this._getOverlayPoint(t,this._overlayRect,n);if(this._isPushed&&(i=this._pushOverlayOnScreen(i,this._overlayRect,r)),n.overlayY===`bottom`)a.bottom=`${this._document.documentElement.clientHeight-(i.y+this._overlayRect.height)}px`;else a.top=be$1(i.y);return a}_getExactOverlayX(n,t,r){let a={left:``,right:``},i=this._getOverlayPoint(t,this._overlayRect,n);this._isPushed&&(i=this._pushOverlayOnScreen(i,this._overlayRect,r));let o;if(this._isRtl()?o=n.overlayX===`end`?`left`:`right`:o=n.overlayX===`end`?`right`:`left`,o===`right`)a.right=`${this._document.documentElement.clientWidth-(i.x+this._overlayRect.width)}px`;else a.left=be$1(i.x);return a}_getScrollVisibility(){let n=this._getOriginRect(),t=this._pane.getBoundingClientRect(),r=this._scrollables.map(a=>a.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:k9(n,r),isOriginOutsideView:Ol(n,r),isOverlayClipped:k9(t,r),isOverlayOutsideView:Ol(t,r)}}_subtractOverflows(n,...t){return t.reduce((r,a)=>r-Math.max(a,0),n)}_getNarrowedViewportRect(){let n=this._document.documentElement.clientWidth,t=this._document.documentElement.clientHeight,r=this._viewportRuler.getViewportScrollPosition();return{top:r.top+this._getViewportMarginTop(),left:r.left+this._getViewportMarginStart(),right:r.left+n-this._getViewportMarginEnd(),bottom:r.top+t-this._getViewportMarginBottom(),width:n-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:t-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()===`rtl`}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(n,t){return t===`x`?n.offsetX==null?this._offsetX:n.offsetX:n.offsetY==null?this._offsetY:n.offsetY}_validatePositions(){}_addPanelClasses(n){this._pane&&X1(n).forEach(t=>{t!==``&&this._appliedPanelClasses.indexOf(t)===-1&&(this._appliedPanelClasses.push(t),this._pane.classList.add(t))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(n=>{this._pane.classList.remove(n)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let n=this._origin;if(n instanceof U)return n.nativeElement.getBoundingClientRect();if(n instanceof Element)return n.getBoundingClientRect();let t=n.width||0,r=n.height||0;return{top:n.y,bottom:n.y+r,left:n.x,right:n.x+t,height:r,width:t}}_getContainerRect(){let n=this._overlayRef.getConfig().usePopover&&this._popoverLocation!==`global`,t=this._overlayContainer.getContainerElement();n&&(t.style.display=`block`);let r=t.getBoundingClientRect();return n&&(t.style.display=``),r}};function Q2(e,n){for(let t in n)Object.hasOwn(n,t)&&(e[t]=n[t]);return e}function O9(e){if(typeof e!=`number`&&e!=null){let[n,t]=e.split(rw);return!t||t===`px`?parseFloat(n):null}return e||null}function P9(e){return{top:Math.floor(e.top),right:Math.floor(e.right),bottom:Math.floor(e.bottom),left:Math.floor(e.left),width:Math.floor(e.width),height:Math.floor(e.height)}}function aw(e,n){return e===n?!0:e.isOriginClipped===n.isOriginClipped&&e.isOriginOutsideView===n.isOriginOutsideView&&e.isOverlayClipped===n.isOverlayClipped&&e.isOverlayOutsideView===n.isOverlayOutsideView}var F9=`cdk-global-overlay-wrapper`;function Y9(e){return new Y4}var Y4=class{_overlayRef;_cssPosition=`static`;_topOffset=``;_bottomOffset=``;_alignItems=``;_xPosition=``;_xOffset=``;_width=``;_height=``;_isDisposed=!1;attach(n){let t=n.getConfig();this._overlayRef=n,this._width&&!t.width&&n.updateSize({width:this._width}),this._height&&!t.height&&n.updateSize({height:this._height}),n.hostElement.classList.add(F9),this._isDisposed=!1}top(n=``){return this._bottomOffset=``,this._topOffset=n,this._alignItems=`flex-start`,this}left(n=``){return this._xOffset=n,this._xPosition=`left`,this}bottom(n=``){return this._topOffset=``,this._bottomOffset=n,this._alignItems=`flex-end`,this}right(n=``){return this._xOffset=n,this._xPosition=`right`,this}start(n=``){return this._xOffset=n,this._xPosition=`start`,this}end(n=``){return this._xOffset=n,this._xPosition=`end`,this}width(n=``){return this._overlayRef?this._overlayRef.updateSize({width:n}):this._width=n,this}height(n=``){return this._overlayRef?this._overlayRef.updateSize({height:n}):this._height=n,this}centerHorizontally(n=``){return this.left(n),this._xPosition=`center`,this}centerVertically(n=``){return this.top(n),this._alignItems=`center`,this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let n=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement.style,{width:a,height:i,maxWidth:o,maxHeight:s}=this._overlayRef.getConfig(),c=(a===`100%`||a===`100vw`)&&(!o||o===`100%`||o===`100vw`),l=(i===`100%`||i===`100vh`)&&(!s||s===`100%`||s===`100vh`),f=this._xPosition,u=this._xOffset,m=this._overlayRef.getConfig().direction===`rtl`,d=``,h=``,g=``;c?g=`flex-start`:f===`center`?(g=`center`,m?h=u:d=u):m?f===`left`||f===`end`?(g=`flex-end`,d=u):(f===`right`||f===`start`)&&(g=`flex-start`,h=u):f===`left`||f===`start`?(g=`flex-start`,d=u):(f===`right`||f===`end`)&&(g=`flex-end`,h=u),n.position=this._cssPosition,n.marginLeft=c?`0`:d,n.marginTop=l?`0`:this._topOffset,n.marginBottom=this._bottomOffset,n.marginRight=c?`0`:h,t.justifyContent=g,t.alignItems=l?`flex-start`:this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let n=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement,r=t.style;t.classList.remove(F9),r.justifyContent=r.alignItems=n.marginTop=n.marginBottom=n.marginLeft=n.marginRight=n.position=``,this._overlayRef=null,this._isDisposed=!0}};var Z9=(()=>{class e{_injector=p(j);global(){return Y9()}flexibleConnectedTo(t){return Fa$2(this._injector,t)}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var jl=new y$1(`OVERLAY_DEFAULT_CONFIG`);function Ba$2(e,n){e.get(pt$1).load(G9);let t=e.get(q9),r=e.get(k$1),a=e.get(_a$2),i=e.get(zt$1),o=e.get(Jn$2),s=e.get(qe$1,null,{optional:!0})||e.get(Ee$2).createRenderer(null,null),c=new Oa$1(n),l=e.get(jl,null,{optional:!0})?.usePopover??!0;c.direction=c.direction||o.value,!r.body||!(`showPopover`in r.body)?c.usePopover=!1:c.usePopover=n?.usePopover??l;let f=r.createElement(`div`),u=r.createElement(`div`);f.id=a.getId(`cdk-overlay-`),f.classList.add(`cdk-overlay-pane`),u.appendChild(f),c.usePopover&&(u.setAttribute(`popover`,`manual`),u.classList.add(`cdk-overlay-popover`));let m=c.usePopover?c.positionStrategy?.getPopoverInsertionPoint?.():null;return Bl(m)?m.after(u):m?.type===`parent`?m.element.appendChild(u):t.getContainerElement().appendChild(u),new G4(new H4(f,i,e),u,f,c,e.get(A),e.get($9),r,e.get(u4),e.get(W9),n?.disableAnimations??e.get(Pr,null,{optional:!0})===`NoopAnimations`,e.get(De$1),s)}var K9=(()=>{class e{scrollStrategies=p(V9);_positionBuilder=p(Z9);_injector=p(j);create(t){return Ba$2(this._injector,t)}position(){return this._positionBuilder}static ɵfac=function(r){return new(r||e)};static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var iw=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`}];var ow=new y$1(`cdk-connected-overlay-scroll-strategy`,{providedIn:`root`,factory:()=>{let e=p(j);return()=>Pa$2(e)}});var Fl=(()=>{class e{elementRef=p(U);static ɵfac=function(r){return new(r||e)};static ɵdir=J$1({type:e,selectors:[[``,`cdk-overlay-origin`,``],[``,`overlay-origin`,``],[``,`cdkOverlayOrigin`,``]],exportAs:[`cdkOverlayOrigin`]})}return e})();var X9=new y$1(`cdk-connected-overlay-default-config`);var sw=(()=>{class e{_dir=p(Jn$2,{optional:!0});_injector=p(j);_overlayRef;_templatePortal;_backdropSubscription=W.EMPTY;_attachSubscription=W.EMPTY;_detachSubscription=W.EMPTY;_positionSubscription=W.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=p(ow);_ngZone=p(A);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(t){this._offsetX=t,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(t){this._offsetY=t,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(t){typeof t!=`string`&&this._assignConfig(t)}backdropClick=new oe$1;positionChange=new oe$1;attach=new oe$1;detach=new oe$1;overlayKeydown=new oe$1;overlayOutsideClick=new oe$1;constructor(){let t=p(st$2),r=p(He),a=p(X9,{optional:!0}),i=p(jl,{optional:!0});this.usePopover=i?.usePopover===!1?null:`global`,this._templatePortal=new ar$1(t,r),this.scrollStrategy=this._scrollStrategyFactory(),a&&this._assignConfig(a)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:`ltr`}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(t){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),t.origin&&this.open&&this._position.apply()),t.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=iw);let t=this._overlayRef=Ba$2(this._injector,this._buildConfig());this._attachSubscription=t.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=t.detachments().subscribe(()=>this.detach.emit()),t.keydownEvents().subscribe(r=>{this.overlayKeydown.next(r),r.keyCode===27&&!this.disableClose&&!J1(r)&&(r.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(r=>{let a=this._getOriginElement(),i=Ue$1(r);(!a||a!==i&&!a.contains(i))&&this.overlayOutsideClick.next(r)})}_buildConfig(){let t=this._position=this.positionStrategy||this._createPositionStrategy(),r=new Oa$1({direction:this._dir||`ltr`,positionStrategy:t,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(r.height=this.height),(this.minWidth||this.minWidth===0)&&(r.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(r.minHeight=this.minHeight),this.backdropClass&&(r.backdropClass=this.backdropClass),this.panelClass&&(r.panelClass=this.panelClass),r}_updatePositionStrategy(t){let r=this.positions.map(a=>({originX:a.originX,originY:a.originY,overlayX:a.overlayX,overlayY:a.overlayY,offsetX:a.offsetX||this.offsetX,offsetY:a.offsetY||this.offsetY,panelClass:a.panelClass||void 0}));return t.setOrigin(this._getOrigin()).withPositions(r).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?`global`:this.usePopover)}_createPositionStrategy(){let t=Fa$2(this._injector,this._getOrigin());return this._updatePositionStrategy(t),t}_getOrigin(){return this.origin instanceof Fl?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof Fl?this.origin.elementRef.nativeElement:this.origin instanceof U?this.origin.nativeElement:typeof Element<`u`&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let t=this._overlayRef;t.getConfig().hasBackdrop=this.hasBackdrop,t.updateSize({width:this._getWidth()}),t.hasAttached()||t.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=t.backdropClick().subscribe(r=>this.backdropClick.emit(r)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(N3(()=>this.positionChange.observers.length>0)).subscribe(r=>{this._ngZone.run(()=>this.positionChange.emit(r)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(t){this.origin=t.origin??this.origin,this.positions=t.positions??this.positions,this.positionStrategy=t.positionStrategy??this.positionStrategy,this.offsetX=t.offsetX??this.offsetX,this.offsetY=t.offsetY??this.offsetY,this.width=t.width??this.width,this.height=t.height??this.height,this.minWidth=t.minWidth??this.minWidth,this.minHeight=t.minHeight??this.minHeight,this.backdropClass=t.backdropClass??this.backdropClass,this.panelClass=t.panelClass??this.panelClass,this.viewportMargin=t.viewportMargin??this.viewportMargin,this.scrollStrategy=t.scrollStrategy??this.scrollStrategy,this.disableClose=t.disableClose??this.disableClose,this.transformOriginSelector=t.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=t.hasBackdrop??this.hasBackdrop,this.lockPosition=t.lockPosition??this.lockPosition,this.flexibleDimensions=t.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=t.growAfterOpen??this.growAfterOpen,this.push=t.push??this.push,this.disposeOnNavigation=t.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=t.usePopover??this.usePopover,this.matchWidth=t.matchWidth??this.matchWidth}static ɵfac=function(r){return new(r||e)};static ɵdir=J$1({type:e,selectors:[[``,`cdk-connected-overlay`,``],[``,`connected-overlay`,``],[``,`cdkConnectedOverlay`,``]],inputs:{origin:[0,`cdkConnectedOverlayOrigin`,`origin`],positions:[0,`cdkConnectedOverlayPositions`,`positions`],positionStrategy:[0,`cdkConnectedOverlayPositionStrategy`,`positionStrategy`],offsetX:[0,`cdkConnectedOverlayOffsetX`,`offsetX`],offsetY:[0,`cdkConnectedOverlayOffsetY`,`offsetY`],width:[0,`cdkConnectedOverlayWidth`,`width`],height:[0,`cdkConnectedOverlayHeight`,`height`],minWidth:[0,`cdkConnectedOverlayMinWidth`,`minWidth`],minHeight:[0,`cdkConnectedOverlayMinHeight`,`minHeight`],backdropClass:[0,`cdkConnectedOverlayBackdropClass`,`backdropClass`],panelClass:[0,`cdkConnectedOverlayPanelClass`,`panelClass`],viewportMargin:[0,`cdkConnectedOverlayViewportMargin`,`viewportMargin`],scrollStrategy:[0,`cdkConnectedOverlayScrollStrategy`,`scrollStrategy`],open:[0,`cdkConnectedOverlayOpen`,`open`],disableClose:[0,`cdkConnectedOverlayDisableClose`,`disableClose`],transformOriginSelector:[0,`cdkConnectedOverlayTransformOriginOn`,`transformOriginSelector`],hasBackdrop:[2,`cdkConnectedOverlayHasBackdrop`,`hasBackdrop`,le$1],lockPosition:[2,`cdkConnectedOverlayLockPosition`,`lockPosition`,le$1],flexibleDimensions:[2,`cdkConnectedOverlayFlexibleDimensions`,`flexibleDimensions`,le$1],growAfterOpen:[2,`cdkConnectedOverlayGrowAfterOpen`,`growAfterOpen`,le$1],push:[2,`cdkConnectedOverlayPush`,`push`,le$1],disposeOnNavigation:[2,`cdkConnectedOverlayDisposeOnNavigation`,`disposeOnNavigation`,t=>t===`url-change`||t===`pop-state`?t:le$1(t)],usePopover:[0,`cdkConnectedOverlayUsePopover`,`usePopover`],matchWidth:[2,`cdkConnectedOverlayMatchWidth`,`matchWidth`,le$1],_config:[0,`cdkConnectedOverlay`,`_config`]},outputs:{backdropClick:`backdropClick`,positionChange:`positionChange`,attach:`attach`,detach:`detach`,overlayKeydown:`overlayKeydown`,overlayOutsideClick:`overlayOutsideClick`},exportAs:[`cdkConnectedOverlay`],features:[hn$1]})}return e})();var Hl=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=se$1({type:e});static ɵinj=ae({providers:[K9],imports:[Tt,I9,kl,kl]})}return e})();var cw=20;var lw=new y$1(`mat-tooltip-scroll-strategy`,{providedIn:`root`,factory:()=>{let e=p(j);return()=>Pa$2(e,{scrollThrottle:cw})}});var fw=new y$1(`mat-tooltip-default-options`,{providedIn:`root`,factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var Q9=`tooltip-panel`;var uw={passive:!0};var dw=8;var mw=8;var pw=24;var hw=200;var gw=(()=>{class e{_elementRef=p(U);_ngZone=p(A);_platform=p(ce$2);_ariaDescriber=p(c9);_focusMonitor=p(K1);_dir=p(Jn$2);_injector=p(j);_viewContainerRef=p(He);_mediaMatcher=p(Q1);_document=p(k$1);_renderer=p(qe$1);_animationsDisabled=wn$2();_defaultOptions=p(fw,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position=`below`;_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=J9;_viewportMargin=8;_currentPosition;_cssClassPrefix=`mat-mdc`;_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(t){t!==this._position&&(this._position=t,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(t){this._positionAtOrigin=Ml(t),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(t){let r=Ml(t);this._disabled!==r&&(this._disabled=r,r?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(t){this._showDelay=G2(t)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(t){this._hideDelay=G2(t),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures=`auto`;get message(){return this._message}set message(t){let r=this._message;this._message=t!=null?String(t).trim():``,!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(r)}_message=``;get tooltipClass(){return this._tooltipClass}set tooltipClass(t){this._tooltipClass=t,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new E;_isDestroyed=!1;constructor(){let t=this._defaultOptions;t&&(this._showDelay=t.showDelay,this._hideDelay=t.hideDelay,t.position&&(this.position=t.position),t.positionAtOrigin&&(this.positionAtOrigin=t.positionAtOrigin),t.touchGestures&&(this.touchGestures=t.touchGestures),t.tooltipClass&&(this.tooltipClass=t.tooltipClass)),this._viewportMargin=dw}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(Le(this._destroyed)).subscribe(t=>{t?t===`keyboard`&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let t=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(r=>r()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(t,this.message,`tooltip`),this._focusMonitor.stopMonitoring(t)}show(t=this.showDelay,r){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let a=this._createOverlay(r);this._detach(),this._portal=this._portal||new Aa$2(this._tooltipComponent,this._viewContainerRef);let i=this._tooltipInstance=a.attach(this._portal).instance;i._triggerElement=this._elementRef.nativeElement,i._mouseLeaveHideDelay=this._hideDelay,i.afterHidden().pipe(Le(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),i.show(t)}hide(t=this.hideDelay){let r=this._tooltipInstance;r&&(r.isVisible()?r.hide(t):(r._cancelPendingAnimations(),this._detach()))}toggle(t){this._isTooltipVisible()?this.hide():this.show(void 0,t)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(t){if(this._overlayRef){let o=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!t)&&o._origin instanceof U)return this._overlayRef;this._detach()}let r=this._injector.get(X2).getAncestorScrollContainers(this._elementRef),a=`${this._cssClassPrefix}-${Q9}`,i=Fa$2(this._injector,this.positionAtOrigin?t||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(r).withPopoverLocation(`global`);return i.positionChanges.pipe(Le(this._destroyed)).subscribe(o=>{this._updateCurrentPositionClass(o.connectionPair),this._tooltipInstance&&o.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=Ba$2(this._injector,{direction:this._dir,positionStrategy:i,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,a]:a,scrollStrategy:this._injector.get(lw)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(Le(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(Le(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(Le(this._destroyed)).subscribe(o=>{o.preventDefault(),o.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(Le(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(t){let r=t.getConfig().positionStrategy,a=this._getOrigin(),i=this._getOverlayPosition();r.withPositions([this._addOffset(L(L({},a.main),i.main)),this._addOffset(L(L({},a.fallback),i.fallback))])}_addOffset(t){let r=mw,a=!this._dir||this._dir.value==`ltr`;return t.originY===`top`?t.offsetY=-r:t.originY===`bottom`?t.offsetY=r:t.originX===`start`?t.offsetX=a?-r:r:t.originX===`end`&&(t.offsetX=a?r:-r),t}_getOrigin(){let t=!this._dir||this._dir.value==`ltr`,r=this.position,a;r==`above`||r==`below`?a={originX:`center`,originY:r==`above`?`top`:`bottom`}:r==`before`||r==`left`&&t||r==`right`&&!t?a={originX:`start`,originY:`center`}:(r==`after`||r==`right`&&t||r==`left`&&!t)&&(a={originX:`end`,originY:`center`});let{x:i,y:o}=this._invertPosition(a.originX,a.originY);return{main:a,fallback:{originX:i,originY:o}}}_getOverlayPosition(){let t=!this._dir||this._dir.value==`ltr`,r=this.position,a;r==`above`?a={overlayX:`center`,overlayY:`bottom`}:r==`below`?a={overlayX:`center`,overlayY:`top`}:r==`before`||r==`left`&&t||r==`right`&&!t?a={overlayX:`end`,overlayY:`center`}:(r==`after`||r==`right`&&t||r==`left`&&!t)&&(a={overlayX:`start`,overlayY:`center`});let{x:i,y:o}=this._invertPosition(a.overlayX,a.overlayY);return{main:a,fallback:{overlayX:i,overlayY:o}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),Kt$2(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(t){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=t instanceof Set?Array.from(t):t,this._tooltipInstance._markForCheck())}_invertPosition(t,r){return this.position===`above`||this.position===`below`?r===`top`?r=`bottom`:r===`bottom`&&(r=`top`):t===`end`?t=`start`:t===`start`&&(t=`end`),{x:t,y:r}}_updateCurrentPositionClass(t){let{overlayY:r,originX:a,originY:i}=t,o;if(r===`center`?this._dir&&this._dir.value===`rtl`?o=a===`end`?`left`:`right`:o=a===`start`?`left`:`right`:o=r===`bottom`&&i===`top`?`above`:`below`,o!==this._currentPosition){let s=this._overlayRef;if(s){let c=`${this._cssClassPrefix}-${Q9}-`;s.removePanelClass(c+this._currentPosition),s.addPanelClass(c+o)}this._currentPosition=o}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!==`off`&&(this._disableNativeGesturesIfNecessary(),this._addListener(`touchstart`,t=>{let r=t.targetTouches?.[0],a=r?{x:r.clientX,y:r.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let i=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,a)},this._defaultOptions?.touchLongPressShowDelay??i)})):this._addListener(`mouseenter`,t=>{this._setupPointerExitEventsIfNeeded();let r;t.x!==void 0&&t.y!==void 0&&(r=t),this.show(void 0,r)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener(`mouseleave`,t=>{let r=t.relatedTarget;(!r||!this._overlayRef?.overlayElement.contains(r))&&this.hide()}),this._addListener(`wheel`,t=>{if(this._isTooltipVisible()){let r=this._document.elementFromPoint(t.clientX,t.clientY),a=this._elementRef.nativeElement;r!==a&&!a.contains(r)&&this.hide()}});else if(this.touchGestures!==`off`){this._disableNativeGesturesIfNecessary();let t=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener(`touchend`,t),this._addListener(`touchcancel`,t)}}}_addListener(t,r){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,t,r,uw))}_isTouchPlatform(){let t=this._defaultOptions?.detectHoverCapability;return typeof t==`function`?!t():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!t&&this._mediaMatcher.matchMedia(`(any-hover: none)`).matches:!1}_disableNativeGesturesIfNecessary(){let t=this.touchGestures;if(t!==`off`){let r=this._elementRef.nativeElement,a=r.style;(t===`on`||r.nodeName!==`INPUT`&&r.nodeName!==`TEXTAREA`)&&(a.userSelect=a.msUserSelect=a.webkitUserSelect=a.MozUserSelect=`none`),(t===`on`||!r.draggable)&&(a.webkitUserDrag=`none`),a.touchAction=`none`,a.webkitTapHighlightColor=`transparent`}}_syncAriaDescription(t){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,t,`tooltip`),this._isDestroyed||Kt$2({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,`tooltip`)}},{injector:this._injector}))}_overlayEventPredicate=t=>t.type===`keydown`?this._isTooltipVisible()&&t.keyCode===27&&!J1(t):!0;static ɵfac=function(r){return new(r||e)};static ɵdir=J$1({type:e,selectors:[[``,`matTooltip`,``]],hostAttrs:[1,`mat-mdc-tooltip-trigger`],hostVars:2,hostBindings:function(r,a){r&2&&ut$1(`mat-mdc-tooltip-disabled`,a.disabled)},inputs:{position:[0,`matTooltipPosition`,`position`],positionAtOrigin:[0,`matTooltipPositionAtOrigin`,`positionAtOrigin`],disabled:[0,`matTooltipDisabled`,`disabled`],showDelay:[0,`matTooltipShowDelay`,`showDelay`],hideDelay:[0,`matTooltipHideDelay`,`hideDelay`],touchGestures:[0,`matTooltipTouchGestures`,`touchGestures`],message:[0,`matTooltip`,`message`],tooltipClass:[0,`matTooltipClass`,`tooltipClass`]},exportAs:[`matTooltip`]})}return e})();var J9=(()=>{class e{_changeDetectorRef=p(Kn$2);_elementRef=p(U);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=wn$2();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new E;_showAnimation=`mat-mdc-tooltip-show`;_hideAnimation=`mat-mdc-tooltip-hide`;show(t){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},t)}hide(t){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},t)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:t}){(!t||!this._triggerElement.contains(t))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let t=this._elementRef.nativeElement.getBoundingClientRect();return t.height>pw&&t.width>=hw}_handleAnimationEnd({animationName:t}){(t===this._showAnimation||t===this._hideAnimation)&&this._finalizeAnimation(t===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(t){t?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(t){let r=this._tooltip.nativeElement,a=this._showAnimation,i=this._hideAnimation;if(r.classList.remove(t?i:a),r.classList.add(t?a:i),this._isVisible!==t&&(this._isVisible=t,this._changeDetectorRef.markForCheck()),t&&!this._animationsDisabled&&typeof getComputedStyle==`function`){let o=getComputedStyle(r);(o.getPropertyValue(`animation-duration`)===`0s`||o.getPropertyValue(`animation-name`)===`none`)&&(this._animationsDisabled=!0)}t&&this._onShow(),this._animationsDisabled&&(r.classList.add(`_mat-animation-noopable`),this._finalizeAnimation(t))}static ɵfac=function(r){return new(r||e)};static ɵcmp=(function(){let t=[`tooltip`];return Se$1({type:e,selectors:[[`mat-tooltip-component`]],viewQuery:function(a,i){if(a&1&&ra$1(t,7),a&2){let o;r4(o=a4())&&(i._tooltip=o.first)}},hostAttrs:[`aria-hidden`,`true`],hostBindings:function(a,i){a&1&&t4(`mouseleave`,function(s){return i._handleMouseLeave(s)})},decls:4,vars:5,consts:[[`tooltip`,``],[1,`mdc-tooltip`,`mat-mdc-tooltip`,3,`animationend`],[1,`mat-mdc-tooltip-surface`,`mdc-tooltip__surface`]],template:function(a,i){a&1&&(lt$2(0,`div`,1,0),n4(`animationend`,function(s){return i._handleAnimationEnd(s)}),lt$2(2,`div`,2),i4(3),Et()()),a&2&&($2(i.tooltipClass),ut$1(`mdc-tooltip--multiline`,i._isMultiline),bn(3),ia$1(i.message))},styles:[`.mat-mdc-tooltip {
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
`],encapsulation:2})})()}return e})();var oX=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=se$1({type:e});static ɵinj=ae({imports:[pl,Hl,Tt,Ta$2]})}return e})();function ql(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}function vw(e){if(Array.isArray(e))return e}function bw(e){if(Array.isArray(e))return ql(e)}function yw(e,n){if(!(e instanceof n))throw new TypeError(`Cannot call a class as a function`)}function em(e,n){for(var t=0;t<n.length;t++){var r=n[t];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,Tm(r.key),r)}}function Mw(e,n,t){return n&&em(e.prototype,n),t&&em(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function J4(e,n){var t=typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(!t){if(Array.isArray(e)||(t=c6(e))||n&&e&&typeof e.length==`number`){t&&(e=t);var r=0,a=function(){};return{s:a,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(c){throw c},f:a}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){t=t.call(e)},n:function(){var c=t.next();return o=c.done,c},e:function(c){s=!0,i=c},f:function(){try{o||t.return==null||t.return()}finally{if(s)throw i}}}}function z(e,n,t){return(n=Tm(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Cw(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e)}function Sw(e,n){var t=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(t!=null){var r,a,i,o,s=[],c=!0,l=!1;try{if(i=(t=t.call(e)).next,n===0){if(Object(t)!==t)return;c=!1}else for(;!(c=(r=i.call(t)).done)&&(s.push(r.value),s.length!==n);c=!0);}catch(f){l=!0,a=f}finally{try{if(!c&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(l)throw a}}return s}}function _w(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ww(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function tm(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),t.push.apply(t,r)}return t}function v(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?tm(Object(t),!0).forEach(function(r){z(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):tm(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function i3(e,n){return vw(e)||Sw(e,n)||c6(e,n)||_w()}function Rt(e){return bw(e)||Cw(e)||c6(e)||ww()}function xw(e,n){if(typeof e!=`object`||!e)return e;var t=e[Symbol.toPrimitive];if(t!==void 0){var r=t.call(e,n||`default`);if(typeof r!=`object`)return r;throw new TypeError(`@@toPrimitive must return a primitive value.`)}return(n===`string`?String:Number)(e)}function Tm(e){var n=xw(e,`string`);return typeof n==`symbol`?n:n+``}function n3(e){"@babel/helpers - typeof";return n3=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(n){return typeof n}:function(n){return n&&typeof Symbol==`function`&&n.constructor===Symbol&&n!==Symbol.prototype?`symbol`:typeof n},n3(e)}function c6(e,n){if(e){if(typeof e==`string`)return ql(e,n);var t={}.toString.call(e).slice(8,-1);return t===`Object`&&e.constructor&&(t=e.constructor.name),t===`Map`||t===`Set`?Array.from(e):t===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?ql(e,n):void 0}}var nm=function(){};var l6={};var km={};var Am=null;var Rm={mark:nm,measure:nm};try{typeof window<`u`&&(l6=window),typeof document<`u`&&(km=document),typeof MutationObserver<`u`&&(Am=MutationObserver),typeof performance<`u`&&(Rm=performance)}catch(e){}var rm=(l6.navigator||{}).userAgent;var am=rm===void 0?``:rm;var t2=l6;var ie=km;var im=Am;var Z4=Rm;t2.document;var zn=!!ie.documentElement&&!!ie.head&&typeof ie.addEventListener==`function`&&typeof ie.createElement==`function`;var Om=~am.indexOf(`MSIE`)||~am.indexOf(`Trident/`);var K4;var Dw=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/;var zw=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i;var Pm={classic:{fa:`solid`,fas:`solid`,"fa-solid":`solid`,far:`regular`,"fa-regular":`regular`,fal:`light`,"fa-light":`light`,fat:`thin`,"fa-thin":`thin`,fab:`brands`,"fa-brands":`brands`},duotone:{fa:`solid`,fad:`solid`,"fa-solid":`solid`,"fa-duotone":`solid`,fadr:`regular`,"fa-regular":`regular`,fadl:`light`,"fa-light":`light`,fadt:`thin`,"fa-thin":`thin`},sharp:{fa:`solid`,fass:`solid`,"fa-solid":`solid`,fasr:`regular`,"fa-regular":`regular`,fasl:`light`,"fa-light":`light`,fast:`thin`,"fa-thin":`thin`},"sharp-duotone":{fa:`solid`,fasds:`solid`,"fa-solid":`solid`,fasdr:`regular`,"fa-regular":`regular`,fasdl:`light`,"fa-light":`light`,fasdt:`thin`,"fa-thin":`thin`},slab:{"fa-regular":`regular`,faslr:`regular`},"slab-press":{"fa-regular":`regular`,faslpr:`regular`},"slab-duo":{"fa-regular":`regular`,fasldr:`regular`},"slab-press-duo":{"fa-regular":`regular`,faslpdr:`regular`},thumbprint:{"fa-light":`light`,fatl:`light`},vellum:{"fa-solid":`solid`,favs:`solid`},pixel:{"fa-regular":`regular`,fapr:`regular`},mosaic:{"fa-solid":`solid`,fams:`solid`},whiteboard:{"fa-semibold":`semibold`,fawsb:`semibold`},notdog:{"fa-solid":`solid`,fans:`solid`},"notdog-duo":{"fa-solid":`solid`,fands:`solid`},etch:{"fa-solid":`solid`,faes:`solid`},graphite:{"fa-thin":`thin`,fagt:`thin`},jelly:{"fa-regular":`regular`,fajr:`regular`},"jelly-fill":{"fa-regular":`regular`,fajfr:`regular`},"jelly-duo":{"fa-regular":`regular`,fajdr:`regular`},chisel:{"fa-regular":`regular`,facr:`regular`},utility:{"fa-semibold":`semibold`,fausb:`semibold`},"utility-duo":{"fa-semibold":`semibold`,faudsb:`semibold`},"utility-fill":{"fa-semibold":`semibold`,faufsb:`semibold`}};var Ew={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var Fm=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];var ke=`classic`;var $a$1=`duotone`;var Bm=`sharp`;var jm=`sharp-duotone`;var Hm=`chisel`;var Vm=`etch`;var Um=`graphite`;var $m=`jelly`;var Wm=`jelly-duo`;var Gm=`jelly-fill`;var qm=`mosaic`;var Ym=`notdog`;var Zm=`notdog-duo`;var Km=`pixel`;var Xm=`slab`;var Qm=`slab-duo`;var Jm=`slab-press`;var ep=`slab-press-duo`;var tp=`thumbprint`;var np=`utility`;var rp=`utility-duo`;var ap=`utility-fill`;var ip=`vellum`;var op=`whiteboard`;var Nw=`Classic`;var Iw=`Duotone`;var Tw=`Sharp`;var kw=`Sharp Duotone`;var Aw=`Chisel`;var Rw=`Etch`;var Ow=`Graphite`;var Pw=`Jelly`;var Fw=`Jelly Duo`;var Bw=`Jelly Fill`;var jw=`Mosaic`;var Hw=`Notdog`;var Vw=`Notdog Duo`;var Uw=`Pixel`;var $w=`Slab`;var Ww=`Slab Duo`;var Gw=`Slab Press`;var qw=`Slab Press Duo`;var Yw=`Thumbprint`;var Zw=`Utility`;var Kw=`Utility Duo`;var Xw=`Utility Fill`;var Qw=`Vellum`;var Jw=`Whiteboard`;var sp=[ke,$a$1,Bm,jm,Hm,Vm,Um,$m,Wm,Gm,qm,Ym,Zm,Km,Xm,Qm,Jm,ep,tp,np,rp,ap,ip,op];K4={},z(z(z(z(z(z(z(z(z(z(K4,ke,Nw),$a$1,Iw),Bm,Tw),jm,kw),Hm,Aw),Vm,Rw),Um,Ow),$m,Pw),Wm,Fw),Gm,Bw),z(z(z(z(z(z(z(z(z(z(K4,qm,jw),Ym,Hw),Zm,Vw),Km,Uw),Xm,$w),Qm,Ww),Jm,Gw),ep,qw),tp,Yw),np,Zw),z(z(z(z(K4,rp,Kw),ap,Xw),ip,Qw),op,Jw);var ex={classic:{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},duotone:{900:`fad`,400:`fadr`,300:`fadl`,100:`fadt`},sharp:{900:`fass`,400:`fasr`,300:`fasl`,100:`fast`},"sharp-duotone":{900:`fasds`,400:`fasdr`,300:`fasdl`,100:`fasdt`},slab:{400:`faslr`},"slab-press":{400:`faslpr`},"slab-duo":{400:`fasldr`},"slab-press-duo":{400:`faslpdr`},vellum:{900:`favs`},mosaic:{900:`fams`},pixel:{400:`fapr`},whiteboard:{600:`fawsb`},thumbprint:{300:`fatl`},notdog:{900:`fans`},"notdog-duo":{900:`fands`},etch:{900:`faes`},graphite:{100:`fagt`},chisel:{400:`facr`},jelly:{400:`fajr`},"jelly-fill":{400:`fajfr`},"jelly-duo":{400:`fajdr`},utility:{600:`fausb`},"utility-duo":{600:`faudsb`},"utility-fill":{600:`faufsb`}};var tx={"Font Awesome 7 Free":{900:`fas`,400:`far`},"Font Awesome 7 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},"Font Awesome 7 Brands":{400:`fab`,normal:`fab`},"Font Awesome 7 Duotone":{900:`fad`,400:`fadr`,normal:`fadr`,300:`fadl`,100:`fadt`},"Font Awesome 7 Sharp":{900:`fass`,400:`fasr`,normal:`fasr`,300:`fasl`,100:`fast`},"Font Awesome 7 Sharp Duotone":{900:`fasds`,400:`fasdr`,normal:`fasdr`,300:`fasdl`,100:`fasdt`},"Font Awesome 7 Jelly":{400:`fajr`,normal:`fajr`},"Font Awesome 7 Jelly Fill":{400:`fajfr`,normal:`fajfr`},"Font Awesome 7 Jelly Duo":{400:`fajdr`,normal:`fajdr`},"Font Awesome 7 Slab":{400:`faslr`,normal:`faslr`},"Font Awesome 7 Slab Press":{400:`faslpr`,normal:`faslpr`},"Font Awesome 7 Slab Duo":{400:`fasldr`,normal:`fasldr`},"Font Awesome 7 Slab Press Duo":{400:`faslpdr`,normal:`faslpdr`},"Font Awesome 7 Pixel":{400:`fapr`,normal:`fapr`},"Font Awesome 7 Mosaic":{900:`fams`,normal:`fams`},"Font Awesome 7 Vellum":{900:`favs`,normal:`favs`},"Font Awesome 7 Thumbprint":{300:`fatl`,normal:`fatl`},"Font Awesome 7 Notdog":{900:`fans`,normal:`fans`},"Font Awesome 7 Notdog Duo":{900:`fands`,normal:`fands`},"Font Awesome 7 Etch":{900:`faes`,normal:`faes`},"Font Awesome 7 Graphite":{100:`fagt`,normal:`fagt`},"Font Awesome 7 Chisel":{400:`facr`,normal:`facr`},"Font Awesome 7 Whiteboard":{600:`fawsb`,normal:`fawsb`},"Font Awesome 7 Utility":{600:`fausb`,normal:`fausb`},"Font Awesome 7 Utility Duo":{600:`faudsb`,normal:`faudsb`},"Font Awesome 7 Utility Fill":{600:`faufsb`,normal:`faufsb`}};var nx=/* @__PURE__ */ new Map([[`classic`,{defaultShortPrefixId:`fas`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`,`brands`],futureStyleIds:[],defaultFontWeight:900}],[`duotone`,{defaultShortPrefixId:`fad`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp`,{defaultShortPrefixId:`fass`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp-duotone`,{defaultShortPrefixId:`fasds`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`chisel`,{defaultShortPrefixId:`facr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`etch`,{defaultShortPrefixId:`faes`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`graphite`,{defaultShortPrefixId:`fagt`,defaultStyleId:`thin`,styleIds:[`thin`],futureStyleIds:[],defaultFontWeight:100}],[`jelly`,{defaultShortPrefixId:`fajr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-duo`,{defaultShortPrefixId:`fajdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-fill`,{defaultShortPrefixId:`fajfr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`mosaic`,{defaultShortPrefixId:`fams`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog`,{defaultShortPrefixId:`fans`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog-duo`,{defaultShortPrefixId:`fands`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`pixel`,{defaultShortPrefixId:`fapr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab`,{defaultShortPrefixId:`faslr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-duo`,{defaultShortPrefixId:`fasldr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press`,{defaultShortPrefixId:`faslpr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press-duo`,{defaultShortPrefixId:`faslpdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`thumbprint`,{defaultShortPrefixId:`fatl`,defaultStyleId:`light`,styleIds:[`light`],futureStyleIds:[],defaultFontWeight:300}],[`utility`,{defaultShortPrefixId:`fausb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-duo`,{defaultShortPrefixId:`faudsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-fill`,{defaultShortPrefixId:`faufsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`vellum`,{defaultShortPrefixId:`favs`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`whiteboard`,{defaultShortPrefixId:`fawsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}]]);var rx={chisel:{regular:`facr`},classic:{brands:`fab`,light:`fal`,regular:`far`,solid:`fas`,thin:`fat`},duotone:{light:`fadl`,regular:`fadr`,solid:`fad`,thin:`fadt`},etch:{solid:`faes`},graphite:{thin:`fagt`},jelly:{regular:`fajr`},"jelly-duo":{regular:`fajdr`},"jelly-fill":{regular:`fajfr`},mosaic:{solid:`fams`},notdog:{solid:`fans`},"notdog-duo":{solid:`fands`},pixel:{regular:`fapr`},sharp:{light:`fasl`,regular:`fasr`,solid:`fass`,thin:`fast`},"sharp-duotone":{light:`fasdl`,regular:`fasdr`,solid:`fasds`,thin:`fasdt`},slab:{regular:`faslr`},"slab-duo":{regular:`fasldr`},"slab-press":{regular:`faslpr`},"slab-press-duo":{regular:`faslpdr`},thumbprint:{light:`fatl`},utility:{semibold:`fausb`},"utility-duo":{semibold:`faudsb`},"utility-fill":{semibold:`faufsb`},vellum:{solid:`favs`},whiteboard:{semibold:`fawsb`}};var cp=[`fak`,`fa-kit`,`fakd`,`fa-kit-duotone`];var om={kit:{fak:`kit`,"fa-kit":`kit`},"kit-duotone":{fakd:`kit-duotone`,"fa-kit-duotone":`kit-duotone`}};var ax=[`kit`];z(z({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var lx={kit:{"fa-kit":`fak`},"kit-duotone":{"fa-kit-duotone":`fakd`}};var fx={"Font Awesome Kit":{400:`fak`,normal:`fak`},"Font Awesome Kit Duotone":{400:`fakd`,normal:`fakd`}};var ux={kit:{fak:`fa-kit`},"kit-duotone":{fakd:`fa-kit-duotone`}};var sm={kit:{kit:`fak`},"kit-duotone":{"kit-duotone":`fakd`}};var X4;var Q4={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var dx=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];X4={},z(z(z(z(z(z(z(z(z(z(X4,`classic`,`Classic`),`duotone`,`Duotone`),`sharp`,`Sharp`),`sharp-duotone`,`Sharp Duotone`),`chisel`,`Chisel`),`etch`,`Etch`),`graphite`,`Graphite`),`jelly`,`Jelly`),`jelly-duo`,`Jelly Duo`),`jelly-fill`,`Jelly Fill`),z(z(z(z(z(z(z(z(z(z(X4,`mosaic`,`Mosaic`),`notdog`,`Notdog`),`notdog-duo`,`Notdog Duo`),`pixel`,`Pixel`),`slab`,`Slab`),`slab-duo`,`Slab Duo`),`slab-press`,`Slab Press`),`slab-press-duo`,`Slab Press Duo`),`thumbprint`,`Thumbprint`),`utility`,`Utility`),z(z(z(z(X4,`utility-duo`,`Utility Duo`),`utility-fill`,`Utility Fill`),`vellum`,`Vellum`),`whiteboard`,`Whiteboard`);z(z({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var uL={classic:{"fa-brands":`fab`,"fa-duotone":`fad`,"fa-light":`fal`,"fa-regular":`far`,"fa-solid":`fas`,"fa-thin":`fat`},duotone:{"fa-regular":`fadr`,"fa-light":`fadl`,"fa-thin":`fadt`},sharp:{"fa-solid":`fass`,"fa-regular":`fasr`,"fa-light":`fasl`,"fa-thin":`fast`},"sharp-duotone":{"fa-solid":`fasds`,"fa-regular":`fasdr`,"fa-light":`fasdl`,"fa-thin":`fasdt`},slab:{"fa-regular":`faslr`},"slab-press":{"fa-regular":`faslpr`},"slab-duo":{"fa-regular":`fasldr`},"slab-press-duo":{"fa-regular":`faslpdr`},pixel:{"fa-regular":`fapr`},mosaic:{"fa-solid":`fams`},vellum:{"fa-solid":`favs`},whiteboard:{"fa-semibold":`fawsb`},thumbprint:{"fa-light":`fatl`},notdog:{"fa-solid":`fans`},"notdog-duo":{"fa-solid":`fands`},etch:{"fa-solid":`faes`},graphite:{"fa-thin":`fagt`},jelly:{"fa-regular":`fajr`},"jelly-fill":{"fa-regular":`fajfr`},"jelly-duo":{"fa-regular":`fajdr`},chisel:{"fa-regular":`facr`},utility:{"fa-semibold":`fausb`},"utility-duo":{"fa-semibold":`faudsb`},"utility-fill":{"fa-semibold":`faufsb`}};var dL={classic:[`fas`,`far`,`fal`,`fat`,`fad`],duotone:[`fadr`,`fadl`,`fadt`],sharp:[`fass`,`fasr`,`fasl`,`fast`],"sharp-duotone":[`fasds`,`fasdr`,`fasdl`,`fasdt`],slab:[`faslr`],"slab-press":[`faslpr`],"slab-duo":[`fasldr`],"slab-press-duo":[`faslpdr`],pixel:[`fapr`],mosaic:[`fams`],vellum:[`favs`],whiteboard:[`fawsb`],thumbprint:[`fatl`],notdog:[`fans`],"notdog-duo":[`fands`],etch:[`faes`],graphite:[`fagt`],jelly:[`fajr`],"jelly-fill":[`fajfr`],"jelly-duo":[`fajdr`],chisel:[`facr`],utility:[`fausb`],"utility-duo":[`faudsb`],"utility-fill":[`faufsb`]};var Yl={classic:{fab:`fa-brands`,fad:`fa-duotone`,fal:`fa-light`,far:`fa-regular`,fas:`fa-solid`,fat:`fa-thin`},duotone:{fadr:`fa-regular`,fadl:`fa-light`,fadt:`fa-thin`},sharp:{fass:`fa-solid`,fasr:`fa-regular`,fasl:`fa-light`,fast:`fa-thin`},"sharp-duotone":{fasds:`fa-solid`,fasdr:`fa-regular`,fasdl:`fa-light`,fasdt:`fa-thin`},slab:{faslr:`fa-regular`},"slab-press":{faslpr:`fa-regular`},"slab-duo":{fasldr:`fa-regular`},"slab-press-duo":{faslpdr:`fa-regular`},pixel:{fapr:`fa-regular`},mosaic:{fams:`fa-solid`},vellum:{favs:`fa-solid`},whiteboard:{fawsb:`fa-semibold`},thumbprint:{fatl:`fa-light`},notdog:{fans:`fa-solid`},"notdog-duo":{fands:`fa-solid`},etch:{faes:`fa-solid`},graphite:{fagt:`fa-thin`},jelly:{fajr:`fa-regular`},"jelly-fill":{fajfr:`fa-regular`},"jelly-duo":{fajdr:`fa-regular`},chisel:{facr:`fa-regular`},utility:{fausb:`fa-semibold`},"utility-duo":{faudsb:`fa-semibold`},"utility-fill":{faufsb:`fa-semibold`}};var lp=[`fa`,`fas`,`far`,`fal`,`fat`,`fad`,`fadr`,`fadl`,`fadt`,`fab`,`fass`,`fasr`,`fasl`,`fast`,`fasds`,`fasdr`,`fasdl`,`fasdt`,`faslr`,`faslpr`,`fasldr`,`faslpdr`,`fapr`,`fams`,`favs`,`fawsb`,`fatl`,`fans`,`fands`,`faes`,`fagt`,`fajr`,`fajfr`,`fajdr`,`facr`,`fausb`,`faudsb`,`faufsb`].concat(dx,[`fa-solid`,`fa-regular`,`fa-light`,`fa-thin`,`fa-duotone`,`fa-brands`,`fa-semibold`]);var pL=[`solid`,`regular`,`light`,`thin`,`duotone`,`brands`,`semibold`];var fp=[1,2,3,4,5,6,7,8,9,10];var hL=fp.concat([11,12,13,14,15,16,17,18,19,20]);var vL=[].concat(Rt(Object.keys(dL)),pL,[`aw`,`fw`,`pull-left`,`pull-right`],[`2xs`,`xs`,`sm`,`lg`,`xl`,`2xl`,`beat`,`beat-fade`,`border`,`bounce`,`buzz`,`canvas-square`,`canvas-roomy`,`fade`,`flip-360`,`flip-both`,`flip-horizontal`,`flip-vertical`,`flip`,`float`,`inverse`,`jello`,`layers`,`layers-bottom-left`,`layers-bottom-right`,`layers-counter`,`layers-text`,`layers-top-left`,`layers-top-right`,`li`,`pull-end`,`pull-start`,`pulse`,`rotate-180`,`rotate-270`,`rotate-90`,`rotate-by`,`shake`,`spin-pulse`,`spin-reverse`,`spin`,`spin-snap`,`spin-snap-4`,`spin-snap-8`,`stack-1x`,`stack-2x`,`stack`,`swing`,`ul`,`wag`,`width-auto`,`width-fixed`,Q4.GROUP,Q4.SWAP_OPACITY,Q4.PRIMARY,Q4.SECONDARY]).concat(fp.map(function(e){return``.concat(e,`x`)})).concat(hL.map(function(e){return`w-`.concat(e)}));var bL={"Font Awesome 5 Free":{900:`fas`,400:`far`},"Font Awesome 5 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`},"Font Awesome 5 Brands":{400:`fab`,normal:`fab`},"Font Awesome 5 Duotone":{900:`fad`}};var Ln=`___FONT_AWESOME___`;var Zl=16;var up=`fa`;var dp=`svg-inline--fa`;var e1=`data-fa-i2svg`;var Kl=`data-fa-pseudo-element`;var yL=`data-fa-pseudo-element-pending`;var f6=`data-prefix`;var u6=`data-icon`;var cm=`fontawesome-i2svg`;var ML=`async`;var CL=[`HTML`,`HEAD`,`STYLE`,`SCRIPT`];var mp=[`::before`,`::after`,`:before`,`:after`];var pp=(function(){try{return!0}catch(e){return!1}})();function Wa$1(e){return new Proxy(e,{get:function(t,r){return r in t?t[r]:t[ke]}})}var hp=v({},Pm);hp[ke]=v(v(v(v({},{"fa-duotone":`duotone`}),Pm[ke]),om.kit),om[`kit-duotone`]);var SL=Wa$1(hp);var Xl=v({},rx);Xl[ke]=v(v(v(v({},{duotone:`fad`}),Xl[ke]),sm.kit),sm[`kit-duotone`]);var lm=Wa$1(Xl);var Ql=v({},Yl);Ql[ke]=v(v({},Ql[ke]),ux.kit);var d6=Wa$1(Ql);var Jl=v({},uL);Jl[ke]=v(v({},Jl[ke]),lx.kit);Wa$1(Jl);var _L=Dw;var gp=`fa-layers-text`;var wL=zw;Wa$1(v({},ex));var LL=[`class`,`data-prefix`,`data-icon`,`data-fa-transform`,`data-fa-mask`];var Vl=Ew;var DL=[].concat(Rt(ax),Rt(vL));var Ha$1=t2.FontAwesomeConfig||{};function zL(e){var n=ie.querySelector(`script[`+e+`]`);if(n)return n.getAttribute(e)}function EL(e){return e===``?!0:e===`false`?!1:e===`true`?!0:e}ie&&typeof ie.querySelector==`function`&&(fm=[[`data-family-prefix`,`familyPrefix`],[`data-css-prefix`,`cssPrefix`],[`data-family-default`,`familyDefault`],[`data-style-default`,`styleDefault`],[`data-replacement-class`,`replacementClass`],[`data-auto-replace-svg`,`autoReplaceSvg`],[`data-auto-add-css`,`autoAddCss`],[`data-search-pseudo-elements`,`searchPseudoElements`],[`data-search-pseudo-elements-warnings`,`searchPseudoElementsWarnings`],[`data-search-pseudo-elements-full-scan`,`searchPseudoElementsFullScan`],[`data-observe-mutations`,`observeMutations`],[`data-mutate-approach`,`mutateApproach`],[`data-keep-original-source`,`keepOriginalSource`],[`data-measure-performance`,`measurePerformance`],[`data-show-missing-icons`,`showMissingIcons`]],fm.forEach(function(e){var n=i3(e,2),t=n[0],r=n[1],a=EL(zL(t));a!=null&&(Ha$1[r]=a)}));var fm;var vp={styleDefault:`solid`,familyDefault:ke,cssPrefix:up,replacementClass:dp,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:`async`,keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};Ha$1.familyPrefix&&(Ha$1.cssPrefix=Ha$1.familyPrefix);var sr=v(v({},vp),Ha$1);sr.autoReplaceSvg||(sr.observeMutations=!1);var D={};Object.keys(vp).forEach(function(e){Object.defineProperty(D,e,{enumerable:!0,set:function(t){sr[e]=t,Va$1.forEach(function(r){return r(D)})},get:function(){return sr[e]}})});Object.defineProperty(D,"familyPrefix",{enumerable:!0,set:function(n){sr.cssPrefix=n,Va$1.forEach(function(t){return t(D)})},get:function(){return sr.cssPrefix}});t2.FontAwesomeConfig=D;var Va$1=[];function NL(e){return Va$1.push(e),function(){Va$1.splice(Va$1.indexOf(e),1)}}var e2=Zl;var Qt$1={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function IL(e){if(!(!e||!zn)){var n=ie.createElement(`style`);n.setAttribute(`type`,`text/css`),n.innerHTML=e;for(var t=ie.head.childNodes,r=null,a=t.length-1;a>-1;a--){var i=t[a],o=(i.tagName||``).toUpperCase();[`STYLE`,`LINK`].indexOf(o)>-1&&(r=i)}return ie.head.insertBefore(n,r),e}}var TL=`0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`;function um(){for(var e=12,n=``;e-->0;)n+=TL[Math.random()*62|0];return n}function cr$1(e){for(var n=[],t=(e||[]).length>>>0;t--;)n[t]=e[t];return n}function m6(e){return e.classList?cr$1(e.classList):(e.getAttribute(`class`)||``).split(` `).filter(function(n){return n})}function bp(e){return``.concat(e).replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function kL(e){return Object.keys(e||{}).reduce(function(n,t){return n+``.concat(t,`="`).concat(bp(e[t]),`" `)},``).trim()}function o3(e){return Object.keys(e||{}).reduce(function(n,t){return n+``.concat(t,`: `).concat(e[t].trim(),`;`)},``)}function p6(e){return e.size!==Qt$1.size||e.x!==Qt$1.x||e.y!==Qt$1.y||e.rotate!==Qt$1.rotate||e.flipX||e.flipY}function AL(e){var n=e.transform,t=e.containerWidth,r=e.iconWidth,a={transform:`translate(`.concat(t/2,` 256)`)},i=`translate(`.concat(n.x*32,`, `).concat(n.y*32,`) `),o=`scale(`.concat(n.size/16*(n.flipX?-1:1),`, `).concat(n.size/16*(n.flipY?-1:1),`) `),s=`rotate(`.concat(n.rotate,` 0 0)`);return{outer:a,inner:{transform:``.concat(i,` `).concat(o,` `).concat(s)},path:{transform:`translate(`.concat(r/2*-1,` -256)`)}}}function RL(e){var n=e.transform,t=e.width,r=t===void 0?Zl:t,a=e.height,i=a===void 0?Zl:a,o=e.startCentered,s=o===void 0?!1:o,c=``;return s&&Om?c+=`translate(`.concat(n.x/e2-r/2,`em, `).concat(n.y/e2-i/2,`em) `):s?c+=`translate(calc(-50% + `.concat(n.x/e2,`em), calc(-50% + `).concat(n.y/e2,`em)) `):c+=`translate(`.concat(n.x/e2,`em, `).concat(n.y/e2,`em) `),c+=`scale(`.concat(n.size/e2*(n.flipX?-1:1),`, `).concat(n.size/e2*(n.flipY?-1:1),`) `),c+=`rotate(`.concat(n.rotate,`deg) `),c}var OL=`:root, :host {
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
}`;function yp(){var e=up,n=dp,t=D.cssPrefix,r=D.replacementClass,a=OL;if(t!==e||r!==n){var i=new RegExp(`\\.`.concat(e,`\\-`),`g`),o=new RegExp(`\\--`.concat(e,`\\-`),`g`),s=new RegExp(`\\.`.concat(n),`g`);a=a.replace(i,`.`.concat(t,`-`)).replace(o,`--`.concat(t,`-`)).replace(s,`.`.concat(r))}return a}var dm=!1;function Ul(){D.autoAddCss&&!dm&&(IL(yp()),dm=!0)}var PL={mixout:function(){return{dom:{css:yp,insertCss:Ul}}},hooks:function(){return{beforeDOMElementCreation:function(){Ul()},beforeI2svg:function(){Ul()}}}};var Dn$2=t2||{};Dn$2[Ln]||(Dn$2[Ln]={});Dn$2[Ln].styles||(Dn$2[Ln].styles={});Dn$2[Ln].hooks||(Dn$2[Ln].hooks={});Dn$2[Ln].shims||(Dn$2[Ln].shims=[]);var At$1=Dn$2[Ln];var Mp=[];var Cp=function(){ie.removeEventListener(`DOMContentLoaded`,Cp),r3=1,Mp.map(function(n){return n()})};var r3=!1;zn&&(r3=(ie.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(ie.readyState),r3||ie.addEventListener(`DOMContentLoaded`,Cp));function FL(e){zn&&(r3?setTimeout(e,0):Mp.push(e))}function Ga(e){var n=e.tag,t=e.attributes,r=t===void 0?{}:t,a=e.children,i=a===void 0?[]:a;return typeof e==`string`?bp(e):`<`.concat(n,` `).concat(kL(r),`>`).concat(i.map(Ga).join(``),`</`).concat(n,`>`)}function mm(e,n,t){if(e&&e[n]&&e[n][t])return{prefix:n,iconName:t,icon:e[n][t]}}var BL=function(n,t){return function(r,a,i,o){return n.call(t,r,a,i,o)}};var $l=function(n,t,r,a){var i=Object.keys(n),o=i.length,s=a!==void 0?BL(t,a):t,c,l,f;for(r===void 0?(c=1,f=n[i[0]]):(c=0,f=r);c<o;c++)l=i[c],f=s(f,n[l],l,n);return f};function Sp(e){return Rt(e).length!==1?null:e.codePointAt(0).toString(16)}function pm(e){return Object.keys(e).reduce(function(n,t){var r=e[t];return!!r.icon?n[r.iconName]=r.icon:n[t]=r,n},{})}function e6(e,n){var r=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).skipHooks,a=r===void 0?!1:r,i=pm(n);typeof At$1.hooks.addPack==`function`&&!a?At$1.hooks.addPack(e,pm(n)):At$1.styles[e]=v(v({},At$1.styles[e]||{}),i),e===`fas`&&e6(`fa`,n)}var Ua$1=At$1.styles;var jL=At$1.shims;var _p=Object.keys(d6);var HL=_p.reduce(function(e,n){return e[n]=Object.keys(d6[n]),e},{});var h6=null;var wp={};var xp={};var Lp={};var Dp={};var zp={};function VL(e){return~DL.indexOf(e)}function UL(e,n){var t=n.split(`-`),r=t[0],a=t.slice(1).join(`-`);return r===e&&a!==``&&!VL(a)?a:null}var Ep=function(){var n=function(i){return $l(Ua$1,function(o,s,c){return o[c]=$l(s,i,{}),o},{})};wp=n(function(a,i,o){if(i[3]&&(a[i[3]]=o),i[2])i[2].filter(function(c){return typeof c==`number`}).forEach(function(c){a[c.toString(16)]=o});return a}),xp=n(function(a,i,o){if(a[o]=o,i[2])i[2].filter(function(c){return typeof c==`string`}).forEach(function(c){a[c]=o});return a}),zp=n(function(a,i,o){var s=i[2];return a[o]=o,s.forEach(function(c){a[c]=o}),a});var t=`far`in Ua$1||D.autoFetchSvg,r=$l(jL,function(a,i){var o=i[0],s=i[1],c=i[2];return s===`far`&&!t&&(s=`fas`),typeof o==`string`&&(a.names[o]={prefix:s,iconName:c}),typeof o==`number`&&(a.unicodes[o.toString(16)]={prefix:s,iconName:c}),a},{names:{},unicodes:{}});Lp=r.names,Dp=r.unicodes,h6=s3(D.styleDefault,{family:D.familyDefault})};NL(function(e){h6=s3(e.styleDefault,{family:D.familyDefault})});Ep();function g6(e,n){return(wp[e]||{})[n]}function $L(e,n){return(xp[e]||{})[n]}function J2(e,n){return(zp[e]||{})[n]}function Np(e){return Lp[e]||{prefix:null,iconName:null}}function WL(e){var n=Dp[e],t=g6(`fas`,e);return n||(t?{prefix:`fas`,iconName:t}:null)||{prefix:null,iconName:null}}function n2(){return h6}var Ip=function(){return{prefix:null,iconName:null,rest:[]}};function GL(e){var n=ke,t=_p.reduce(function(r,a){return r[a]=``.concat(D.cssPrefix,`-`).concat(a),r},{});return sp.forEach(function(r){(e.includes(t[r])||e.some(function(a){return HL[r].includes(a)}))&&(n=r)}),n}function s3(e){var t=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).family,r=t===void 0?ke:t,a=SL[r][e];if(r===$a$1&&!e)return`fad`;var i=lm[r][e]||lm[r][a],o=e in At$1.styles?e:null;return i||o||null}function qL(e){var n=[],t=null;return e.forEach(function(r){var a=UL(D.cssPrefix,r);a?t=a:r&&n.push(r)}),{iconName:t,rest:n}}function hm(e){return e.sort().filter(function(n,t,r){return r.indexOf(n)===t})}var gm=lp.concat(cp);function c3(e){var t=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).skipLookups,r=t===void 0?!1:t,a=null,i=hm(e.filter(function(d){return gm.includes(d)})),o=hm(e.filter(function(d){return!gm.includes(d)})),l=i3(i.filter(function(d){return a=d,!Fm.includes(d)}),1)[0],f=l===void 0?null:l,u=GL(i),m=v(v({},qL(o)),{},{prefix:s3(f,{family:u})});return v(v(v({},m),XL({values:e,family:u,styles:Ua$1,config:D,canonical:m,givenPrefix:a})),YL(r,a,m))}function YL(e,n,t){var r=t.prefix,a=t.iconName;if(e||!r||!a)return{prefix:r,iconName:a};var i=n===`fa`?Np(a):{},o=J2(r,a);return a=i.iconName||o||a,r=i.prefix||r,r===`far`&&!Ua$1.far&&Ua$1.fas&&!D.autoFetchSvg&&(r=`fas`),{prefix:r,iconName:a}}var ZL=sp.filter(function(e){return e!==ke||e!==$a$1});var KL=Object.keys(Yl).filter(function(e){return e!==ke}).map(function(e){return Object.keys(Yl[e])}).flat();function XL(e){var n=e.values,t=e.family,r=e.canonical,a=e.givenPrefix,i=a===void 0?``:a,o=e.styles,s=o===void 0?{}:o,c=e.config,l=c===void 0?{}:c,f=t===$a$1,u=n.includes(`fa-duotone`)||n.includes(`fad`),m=l.familyDefault===`duotone`,d=r.prefix===`fad`||r.prefix===`fa-duotone`;if(!f&&(u||m||d)&&(r.prefix=`fad`),(n.includes(`fa-brands`)||n.includes(`fab`))&&(r.prefix=`fab`),!r.prefix&&ZL.includes(t)){if(Object.keys(s).find(function(b){return KL.includes(b)})||l.autoFetchSvg)r.prefix=nx.get(t).defaultShortPrefixId,r.iconName=J2(r.prefix,r.iconName)||r.iconName}return(r.prefix===`fa`||i===`fa`)&&(r.prefix=n2()||`fas`),r}var QL=(function(){function e(){yw(this,e),this.definitions={}}return Mw(e,[{key:`add`,value:function(){for(var t=this,r=arguments.length,a=new Array(r),i=0;i<r;i++)a[i]=arguments[i];var o=a.reduce(this._pullDefinitions,{});Object.keys(o).forEach(function(s){t.definitions[s]=v(v({},t.definitions[s]||{}),o[s]),e6(s,o[s]);var c=d6[ke][s];c&&e6(c,o[s]),Ep()})}},{key:`reset`,value:function(){this.definitions={}}},{key:`_pullDefinitions`,value:function(t,r){var a=r.prefix&&r.iconName&&r.icon?{0:r}:r;return Object.keys(a).map(function(i){var o=a[i],s=o.prefix,c=o.iconName,l=o.icon,f=l[2];t[s]||(t[s]={}),f.length>0&&f.forEach(function(u){typeof u==`string`&&(t[s][u]=l)}),t[s][c]=l}),t}}])})();var vm=[];var ir={};var or={};var JL=Object.keys(or);function eD(e,n){var t=n.mixoutsTo;return vm=e,ir={},Object.keys(or).forEach(function(r){JL.indexOf(r)===-1&&delete or[r]}),vm.forEach(function(r){var a=r.mixout?r.mixout():{};if(Object.keys(a).forEach(function(o){typeof a[o]==`function`&&(t[o]=a[o]),n3(a[o])===`object`&&Object.keys(a[o]).forEach(function(s){t[o]||(t[o]={}),t[o][s]=a[o][s]})}),r.hooks){var i=r.hooks();Object.keys(i).forEach(function(o){ir[o]||(ir[o]=[]),ir[o].push(i[o])})}r.provides&&r.provides(or)}),t}function t6(e,n){for(var t=arguments.length,r=new Array(t>2?t-2:0),a=2;a<t;a++)r[a-2]=arguments[a];return(ir[e]||[]).forEach(function(o){n=o.apply(null,[n].concat(r))}),n}function t1(e){for(var n=arguments.length,t=new Array(n>1?n-1:0),r=1;r<n;r++)t[r-1]=arguments[r];(ir[e]||[]).forEach(function(i){i.apply(null,t)})}function r2(){var e=arguments[0],n=Array.prototype.slice.call(arguments,1);return or[e]?or[e].apply(null,n):void 0}function n6(e){e.prefix===`fa`&&(e.prefix=`fas`);var n=e.iconName,t=e.prefix||n2();if(n)return n=J2(t,n)||n,mm(Tp.definitions,t,n)||mm(At$1.styles,t,n)}var Tp=new QL;var tD=function(){D.autoReplaceSvg=!1,D.observeMutations=!1,t1(`noAuto`)};var et$1={noAuto:tD,config:D,dom:{i2svg:function(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return zn?(t1(`beforeI2svg`,n),r2(`pseudoElements2svg`,n),r2(`i2svg`,n)):Promise.reject(/* @__PURE__ */ new Error(`Operation requires a DOM of some kind.`))},watch:function(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=n.autoReplaceSvgRoot;D.autoReplaceSvg===!1&&(D.autoReplaceSvg=!0),D.observeMutations=!0,FL(function(){aD({autoReplaceSvgRoot:t}),t1(`watch`,n)})}},parse:{icon:function(n){if(n===null)return null;if(n3(n)===`object`&&n.prefix&&n.iconName)return{prefix:n.prefix,iconName:J2(n.prefix,n.iconName)||n.iconName};if(Array.isArray(n)&&n.length===2){var t=n[1].indexOf(`fa-`)===0?n[1].slice(3):n[1],r=s3(n[0]);return{prefix:r,iconName:J2(r,t)||t}}if(typeof n==`string`&&(n.indexOf(``.concat(D.cssPrefix,`-`))>-1||n.match(_L))){var a=c3(n.split(` `),{skipLookups:!0});return{prefix:a.prefix||n2(),iconName:J2(a.prefix,a.iconName)||a.iconName}}if(typeof n==`string`){var i=n2();return{prefix:i,iconName:J2(i,n)||n}}}},library:Tp,findIconDefinition:n6,toHtml:Ga};var aD=function(){var t=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).autoReplaceSvgRoot,r=t===void 0?ie:t;(Object.keys(At$1.styles).length>0||D.autoFetchSvg)&&zn&&D.autoReplaceSvg&&et$1.dom.i2svg({node:r})};function l3(e,n){return Object.defineProperty(e,"abstract",{get:n}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(function(r){return Ga(r)})}}),Object.defineProperty(e,"node",{get:function(){if(zn){var r=ie.createElement(`div`);return r.innerHTML=e.html,r.children}}}),e}function iD(e){var n=e.children,t=e.main,r=e.mask,a=e.attributes,i=e.styles,o=e.transform;if(p6(o)&&t.found&&!r.found){var l={x:t.width/t.height/2,y:.5};a.style=o3(v(v({},i),{},{"transform-origin":``.concat(l.x+o.x/16,`em `).concat(l.y+o.y/16,`em`)}))}return[{tag:`svg`,attributes:a,children:n}]}function oD(e){var n=e.prefix,t=e.iconName,r=e.children,a=e.attributes,i=e.symbol,o=i===!0?``.concat(n,`-`).concat(D.cssPrefix,`-`).concat(t):i;return[{tag:`svg`,attributes:{style:`display: none;`},children:[{tag:`symbol`,attributes:v(v({},a),{},{id:o}),children:r}]}]}function sD(e){return[`aria-label`,`aria-labelledby`,`title`,`role`].some(function(t){return t in e})}function v6(e){var n=e.icons,t=n.main,r=n.mask,a=e.prefix,i=e.iconName,o=e.transform,s=e.symbol,c=e.maskId,l=e.extra,f=e.watchable,u=f===void 0?!1:f,m=r.found?r:t,d=m.width,h=m.height,g=[D.replacementClass,i?``.concat(D.cssPrefix,`-`).concat(i):``].filter(function(tt){return l.classes.indexOf(tt)===-1}).filter(function(tt){return tt!==``||!!tt}).concat(l.classes).join(` `),b={children:[],attributes:v(v({},l.attributes),{},{"data-prefix":a,"data-icon":i,class:g,role:l.attributes.role||`img`,viewBox:`0 0 `.concat(d,` `).concat(h)})};!sD(l.attributes)&&!l.attributes[`aria-hidden`]&&(b.attributes[`aria-hidden`]=`true`),u&&(b.attributes[e1]=``);var M=v(v({},b),{},{prefix:a,iconName:i,main:t,mask:r,maskId:c,transform:o,symbol:s,styles:v({},l.styles)}),x=r.found&&t.found?r2(`generateAbstractMask`,M)||{children:[],attributes:{}}:r2(`generateAbstractIcon`,M)||{children:[],attributes:{}},fe=x.children,Ot=x.attributes;return M.children=fe,M.attributes=Ot,s?oD(M):iD(M)}function bm(e){var n=e.content,t=e.width,r=e.height,a=e.transform,i=e.extra,o=e.watchable,s=o===void 0?!1:o,c=v(v({},i.attributes),{},{class:i.classes.join(` `)});s&&(c[e1]=``);var l=v({},i.styles);p6(a)&&(l.transform=RL({transform:a,startCentered:!0,width:t,height:r}),l[`-webkit-transform`]=l.transform);var f=o3(l);f.length>0&&(c.style=f);var u=[];return u.push({tag:`span`,attributes:c,children:[n]}),u}function cD(e){var n=e.content,t=e.extra,r=v(v({},t.attributes),{},{class:t.classes.join(` `)}),a=o3(t.styles);a.length>0&&(r.style=a);var i=[];return i.push({tag:`span`,attributes:r,children:[n]}),i}var Wl=At$1.styles;function r6(e){var n=e[0],t=e[1],i=i3(e.slice(4),1)[0],o=null;return Array.isArray(i)?o={tag:`g`,attributes:{class:``.concat(D.cssPrefix,`-`).concat(Vl.GROUP)},children:[{tag:`path`,attributes:{class:``.concat(D.cssPrefix,`-`).concat(Vl.SECONDARY),fill:`currentColor`,d:i[0]}},{tag:`path`,attributes:{class:``.concat(D.cssPrefix,`-`).concat(Vl.PRIMARY),fill:`currentColor`,d:i[1]}}]}:o={tag:`path`,attributes:{fill:`currentColor`,d:i}},{found:!0,width:n,height:t,icon:o}}var lD={found:!1,width:512,height:512};function fD(e,n){!pp&&!D.showMissingIcons&&e&&console.error(`Icon with name "`.concat(e,`" and prefix "`).concat(n,`" is missing.`))}function a6(e,n){var t=n;return n===`fa`&&D.styleDefault!==null&&(n=n2()),new Promise(function(r,a){if(t===`fa`){var i=Np(e)||{};e=i.iconName||e,n=i.prefix||n}if(e&&n&&Wl[n]&&Wl[n][e]){var o=Wl[n][e];return r(r6(o))}fD(e,n),r(v(v({},lD),{},{icon:D.showMissingIcons&&e?r2(`missingIconAbstract`)||{}:{}}))})}var ym=function(){};var i6=D.measurePerformance&&Z4&&Z4.mark&&Z4.measure?Z4:{mark:ym,measure:ym};var ja$1=`FA "7.3.1"`;var uD=function(n){return i6.mark(``.concat(ja$1,` `).concat(n,` begins`)),function(){return kp(n)}};var kp=function(n){i6.mark(``.concat(ja$1,` `).concat(n,` ends`)),i6.measure(``.concat(ja$1,` `).concat(n),``.concat(ja$1,` `).concat(n,` begins`),``.concat(ja$1,` `).concat(n,` ends`))};var b6={begin:uD,end:kp};var e3=function(){};function Mm(e){return typeof(e.getAttribute?e.getAttribute(e1):null)==`string`}function dD(e){var n=e.getAttribute?e.getAttribute(f6):null,t=e.getAttribute?e.getAttribute(u6):null;return n&&t}function mD(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(D.replacementClass)}function pD(){if(D.autoReplaceSvg===!0)return t3.replace;return t3[D.autoReplaceSvg]||t3.replace}function hD(e){return ie.createElementNS(`http://www.w3.org/2000/svg`,e)}function gD(e){return ie.createElement(e)}function Ap(e){var t=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).ceFn,r=t===void 0?e.tag===`svg`?hD:gD:t;if(typeof e==`string`)return ie.createTextNode(e);var a=r(e.tag);Object.keys(e.attributes||[]).forEach(function(o){a.setAttribute(o,e.attributes[o])});return(e.children||[]).forEach(function(o){a.appendChild(Ap(o,{ceFn:r}))}),a}function vD(e){var n=` `.concat(e.outerHTML,` `);return n=``.concat(n,`Font Awesome fontawesome.com `),n}var t3={replace:function(n){var t=n[0];if(t.parentNode)if(n[1].forEach(function(a){t.parentNode.insertBefore(Ap(a),t)}),t.getAttribute(e1)===null&&D.keepOriginalSource){var r=ie.createComment(vD(t));t.parentNode.replaceChild(r,t)}else t.remove()},nest:function(n){var t=n[0],r=n[1];if(~m6(t).indexOf(D.replacementClass))return t3.replace(n);var a=new RegExp(``.concat(D.cssPrefix,`-.*`));if(delete r[0].attributes.id,r[0].attributes.class){var i=r[0].attributes.class.split(` `).reduce(function(s,c){return c===D.replacementClass||c.match(a)?s.toSvg.push(c):s.toNode.push(c),s},{toNode:[],toSvg:[]});r[0].attributes.class=i.toSvg.join(` `),i.toNode.length===0?t.removeAttribute(`class`):t.setAttribute(`class`,i.toNode.join(` `))}var o=r.map(function(s){return Ga(s)}).join(`
`);t.setAttribute(e1,``),t.innerHTML=o}};function Cm(e){e()}function Rp(e,n){var t=typeof n==`function`?n:e3;if(e.length===0)t();else{var r=Cm;D.mutateApproach===ML&&(r=t2.requestAnimationFrame||Cm),r(function(){var a=pD(),i=b6.begin(`mutate`);e.map(a),i(),t()})}}var y6=!1;function Op(){y6=!0}function o6(){y6=!1}var a3=null;function Sm(e){if(im&&D.observeMutations){var n=e.treeCallback,t=n===void 0?e3:n,r=e.nodeCallback,a=r===void 0?e3:r,i=e.pseudoElementsCallback,o=i===void 0?e3:i,s=e.observeMutationsRoot,c=s===void 0?ie:s;a3=new im(function(l){if(!y6){var f=n2();cr$1(l).forEach(function(u){if(u.type===`childList`&&u.addedNodes.length>0&&!Mm(u.addedNodes[0])&&(D.searchPseudoElements&&o(u.target),t(u.target)),u.type===`attributes`&&u.target.parentNode&&D.searchPseudoElements&&o([u.target],!0),u.type===`attributes`&&Mm(u.target)&&~LL.indexOf(u.attributeName))if(u.attributeName===`class`&&dD(u.target)){var m=c3(m6(u.target)),d=m.prefix,h=m.iconName;u.target.setAttribute(f6,d||f),h&&u.target.setAttribute(u6,h)}else mD(u.target)&&a(u.target)})}}),zn&&a3.observe(c,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function bD(){a3&&a3.disconnect()}function yD(e){var n=e.getAttribute(`style`),t=[];return n&&(t=n.split(`;`).reduce(function(r,a){var i=a.split(`:`),o=i[0],s=i.slice(1);return o&&s.length>0&&(r[o]=s.join(`:`).trim()),r},{})),t}function MD(e){var n=e.getAttribute(`data-prefix`),t=e.getAttribute(`data-icon`),r=e.innerText!==void 0?e.innerText.trim():``,a=c3(m6(e));return a.prefix||(a.prefix=n2()),n&&t&&(a.prefix=n,a.iconName=t),a.iconName&&a.prefix||(a.prefix&&r.length>0&&(a.iconName=$L(a.prefix,e.innerText)||g6(a.prefix,Sp(e.innerText))),!a.iconName&&D.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(a.iconName=e.firstChild.data)),a}function CD(e){return cr$1(e.attributes).reduce(function(t,r){return t.name!==`class`&&t.name!==`style`&&(t[r.name]=r.value),t},{})}function SD(){return{iconName:null,prefix:null,transform:Qt$1,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function _m(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},t=MD(e),r=t.iconName,a=t.prefix,i=t.rest,o=CD(e),s=t6(`parseNodeAttributes`,{},e);return v({iconName:r,prefix:a,transform:Qt$1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:i,styles:n.styleParser?yD(e):[],attributes:o}},s)}var _D=At$1.styles;function Pp(e){var n=D.autoReplaceSvg===`nest`?_m(e,{styleParser:!1}):_m(e);return~n.extra.classes.indexOf(gp)?r2(`generateLayersText`,e,n):r2(`generateSvgReplacementMutation`,e,n)}function wD(){return[].concat(Rt(cp),Rt(lp))}function wm(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!zn)return Promise.resolve();var t=ie.documentElement.classList,r=function(u){return t.add(``.concat(cm,`-`).concat(u))},a=function(u){return t.remove(``.concat(cm,`-`).concat(u))},i=D.autoFetchSvg?wD():Fm.concat(Object.keys(_D));i.includes(`fa`)||i.push(`fa`);var o=[`.`.concat(gp,`:not([`).concat(e1,`])`)].concat(i.map(function(f){return`.`.concat(f,`:not([`).concat(e1,`])`)})).join(`, `);if(o.length===0)return Promise.resolve();var s=[];try{s=cr$1(e.querySelectorAll(o))}catch(f){}if(s.length>0)r(`pending`),a(`complete`);else return Promise.resolve();var c=b6.begin(`onTree`),l=s.reduce(function(f,u){try{var m=Pp(u);m&&f.push(m)}catch(d){pp||d.name===`MissingIcon`&&console.error(d)}return f},[]);return new Promise(function(f,u){Promise.all(l).then(function(m){Rp(m,function(){r(`active`),r(`complete`),a(`pending`),typeof n==`function`&&n(),c(),f()})}).catch(function(m){c(),u(m)})})}function xD(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;Pp(e).then(function(t){t&&Rp([t],n)})}function LD(e){return function(n){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=(n||{}).icon?n:n6(n||{}),a=t.mask;return a&&(a=(a||{}).icon?a:n6(a||{})),e(r,v(v({},t),{},{mask:a}))}}var DD=function(n){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=t.transform,a=r===void 0?Qt$1:r,i=t.symbol,o=i===void 0?!1:i,s=t.mask,c=s===void 0?null:s,l=t.maskId,f=l===void 0?null:l,u=t.classes,m=u===void 0?[]:u,d=t.attributes,h=d===void 0?{}:d,g=t.styles,b=g===void 0?{}:g;if(n){var M=n.prefix,x=n.iconName,fe=n.icon;return l3(v({type:`icon`},n),function(){return t1(`beforeDOMElementCreation`,{iconDefinition:n,params:t}),v6({icons:{main:r6(fe),mask:c?r6(c.icon):{found:!1,width:null,height:null,icon:{}}},prefix:M,iconName:x,transform:v(v({},Qt$1),a),symbol:o,maskId:f,extra:{attributes:h,styles:b,classes:m}})})}};var zD={mixout:function(){return{icon:LD(DD)}},hooks:function(){return{mutationObserverCallbacks:function(t){return t.treeCallback=wm,t.nodeCallback=xD,t}}},provides:function(n){n.i2svg=function(t){var r=t.node,a=r===void 0?ie:r,i=t.callback;return wm(a,i===void 0?function(){}:i)},n.generateSvgReplacementMutation=function(t,r){var a=r.iconName,i=r.prefix,o=r.transform,s=r.symbol,c=r.mask,l=r.maskId,f=r.extra;return new Promise(function(u,m){Promise.all([a6(a,i),c.iconName?a6(c.iconName,c.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(d){var h=i3(d,2),g=h[0],b=h[1];u([t,v6({icons:{main:g,mask:b},prefix:i,iconName:a,transform:o,symbol:s,maskId:l,extra:f,watchable:!0})])}).catch(m)})},n.generateAbstractIcon=function(t){var r=t.children,a=t.attributes,i=t.main,o=t.transform,s=t.styles,c=o3(s);c.length>0&&(a.style=c);var l;return p6(o)&&(l=r2(`generateAbstractTransformGrouping`,{main:i,transform:o,containerWidth:i.width,iconWidth:i.width})),r.push(l||i.icon),{children:r,attributes:a}}}};var ED={mixout:function(){return{layer:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=r.classes,i=a===void 0?[]:a;return l3({type:`layer`},function(){t1(`beforeDOMElementCreation`,{assembler:t,params:r});var o=[];return t(function(s){Array.isArray(s)?s.map(function(c){o=o.concat(c.abstract)}):o=o.concat(s.abstract)}),[{tag:`span`,attributes:{class:[``.concat(D.cssPrefix,`-layers`)].concat(Rt(i)).join(` `)},children:o}]})}}}};var ND={mixout:function(){return{counter:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=r.title,i=a===void 0?null:a,o=r.classes,s=o===void 0?[]:o,c=r.attributes,l=c===void 0?{}:c,f=r.styles,u=f===void 0?{}:f;return l3({type:`counter`,content:t},function(){return t1(`beforeDOMElementCreation`,{content:t,params:r}),cD({content:t.toString(),title:i,extra:{attributes:l,styles:u,classes:[``.concat(D.cssPrefix,`-layers-counter`)].concat(Rt(s))}})})}}}};var ID={mixout:function(){return{text:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=r.transform,i=a===void 0?Qt$1:a,o=r.classes,s=o===void 0?[]:o,c=r.attributes,l=c===void 0?{}:c,f=r.styles,u=f===void 0?{}:f;return l3({type:`text`,content:t},function(){return t1(`beforeDOMElementCreation`,{content:t,params:r}),bm({content:t,transform:v(v({},Qt$1),i),extra:{attributes:l,styles:u,classes:[``.concat(D.cssPrefix,`-layers-text`)].concat(Rt(s))}})})}}},provides:function(n){n.generateLayersText=function(t,r){var a=r.transform,i=r.extra,o=null,s=null;if(Om){var c=parseInt(getComputedStyle(t).fontSize,10),l=t.getBoundingClientRect();o=l.width/c,s=l.height/c}return Promise.resolve([t,bm({content:t.innerHTML,width:o,height:s,transform:a,extra:i,watchable:!0})])}}};var Fp=new RegExp(`"`,`ug`);var xm=[1105920,1112319];var Lm=v(v(v(v({},{FontAwesome:{normal:`fas`,400:`fas`}}),tx),bL),fx);var s6=Object.keys(Lm).reduce(function(e,n){return e[n.toLowerCase()]=Lm[n],e},{});var TD=Object.keys(s6).reduce(function(e,n){var t=s6[n];return e[n]=t[900]||Rt(Object.entries(t))[0][1],e},{});function kD(e){return Sp(Rt(e.replace(Fp,``))[0]||``)}function AD(e){var n=e.getPropertyValue(`font-feature-settings`).includes(`ss01`),r=e.getPropertyValue(`content`).replace(Fp,``),a=r.codePointAt(0),i=a>=xm[0]&&a<=xm[1],o=r.length===2?r[0]===r[1]:!1;return i||o||n}function RD(e,n){var t=e.replace(/^['"]|['"]$/g,``).toLowerCase(),r=parseInt(n),a=isNaN(r)?`normal`:r;return(s6[t]||{})[a]||TD[t]}function Dm(e,n){var t=``.concat(yL).concat(n.replace(`:`,`-`));return new Promise(function(r,a){if(e.getAttribute(t)!==null)return r();var o=cr$1(e.children).filter(function(Jt){return Jt.getAttribute(Kl)===n})[0],s=t2.getComputedStyle(e,n),c=s.getPropertyValue(`font-family`),l=c.match(wL),f=s.getPropertyValue(`font-weight`),u=s.getPropertyValue(`content`);if(o&&!l)return e.removeChild(o),r();if(l&&u!==`none`&&u!==``){var m=s.getPropertyValue(`content`),d=RD(c,f),h=kD(m),g=l[0].startsWith(`FontAwesome`),b=AD(s),M=g6(d,h),x=M;if(g){var fe=WL(h);fe.iconName&&fe.prefix&&(M=fe.iconName,d=fe.prefix)}if(M&&!b&&(!o||o.getAttribute(f6)!==d||o.getAttribute(u6)!==x)){e.setAttribute(t,x),o&&e.removeChild(o);var Ot=SD(),tt=Ot.extra;tt.attributes[Kl]=n,a6(M,d).then(function(Jt){var Wp=v6(v(v({},Ot),{},{icons:{main:Jt,mask:Ip()},prefix:d,iconName:x,extra:tt,watchable:!0})),f3=ie.createElementNS(`http://www.w3.org/2000/svg`,`svg`);n===`::before`?e.insertBefore(f3,e.firstChild):e.appendChild(f3),f3.outerHTML=Wp.map(function(Gp){return Ga(Gp)}).join(`
`),e.removeAttribute(t),r()}).catch(a)}else r()}else r()})}function OD(e){return Promise.all([Dm(e,`::before`),Dm(e,`::after`)])}function PD(e){return e.parentNode!==document.head&&!~CL.indexOf(e.tagName.toUpperCase())&&!e.getAttribute(Kl)&&(!e.parentNode||e.parentNode.tagName!==`svg`)}var FD=function(n){return!!n&&mp.some(function(t){return n.includes(t)})};var BD=function(n){if(!n)return[];var t=/* @__PURE__ */ new Set,r=n.split(/,(?![^()]*\))/).map(function(c){return c.trim()});r=r.flatMap(function(c){return c.includes(`(`)?c:c.split(`,`).map(function(l){return l.trim()})});var a=J4(r),i;try{for(a.s();!(i=a.n()).done;){var o=i.value;if(FD(o)){var s=mp.reduce(function(c,l){return c.replace(l,``)},o);s!==``&&s!==`*`&&t.add(s)}}}catch(c){a.e(c)}finally{a.f()}return t};function zm(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(zn){var t;if(n)t=e;else if(D.searchPseudoElementsFullScan)t=e.querySelectorAll(`*`);else{var r=/* @__PURE__ */ new Set,a=J4(document.styleSheets),i;try{for(a.s();!(i=a.n()).done;){var o=i.value;try{var s=J4(o.cssRules),c;try{for(s.s();!(c=s.n()).done;){var l=c.value,u=J4(BD(l.selectorText)),m;try{for(u.s();!(m=u.n()).done;){var d=m.value;r.add(d)}}catch(g){u.e(g)}finally{u.f()}}}catch(g){s.e(g)}finally{s.f()}}catch(g){D.searchPseudoElementsWarnings&&console.warn(`Font Awesome: cannot parse stylesheet: `.concat(o.href,` (`).concat(g.message,`)
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`))}}}catch(g){a.e(g)}finally{a.f()}if(!r.size)return;var h=Array.from(r).join(`, `);try{t=e.querySelectorAll(h)}catch(g){}}return new Promise(function(g,b){var M=cr$1(t).filter(PD).map(OD),x=b6.begin(`searchPseudoElements`);Op(),Promise.all(M).then(function(){x(),o6(),g()}).catch(function(){x(),o6(),b()})})}}var jD={hooks:function(){return{mutationObserverCallbacks:function(t){return t.pseudoElementsCallback=zm,t}}},provides:function(n){n.pseudoElements2svg=function(t){var r=t.node,a=r===void 0?ie:r;D.searchPseudoElements&&zm(a)}}};var Em=!1;var HD={mixout:function(){return{dom:{unwatch:function(){Op(),Em=!0}}}},hooks:function(){return{bootstrap:function(){Sm(t6(`mutationObserverCallbacks`,{}))},noAuto:function(){bD()},watch:function(t){var r=t.observeMutationsRoot;Em?o6():Sm(t6(`mutationObserverCallbacks`,{observeMutationsRoot:r}))}}}};var Nm=function(n){return n.toLowerCase().split(` `).reduce(function(r,a){var i=a.toLowerCase().split(`-`),o=i[0],s=i.slice(1).join(`-`);if(o&&s===`h`)return r.flipX=!0,r;if(o&&s===`v`)return r.flipY=!0,r;if(s=parseFloat(s),isNaN(s))return r;switch(o){case`grow`:r.size=r.size+s;break;case`shrink`:r.size=r.size-s;break;case`left`:r.x=r.x-s;break;case`right`:r.x=r.x+s;break;case`up`:r.y=r.y-s;break;case`down`:r.y=r.y+s;break;case`rotate`:r.rotate=r.rotate+s}return r},{size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0})};var VD={mixout:function(){return{parse:{transform:function(t){return Nm(t)}}}},hooks:function(){return{parseNodeAttributes:function(t,r){var a=r.getAttribute(`data-fa-transform`);return a&&(t.transform=Nm(a)),t}}},provides:function(n){n.generateAbstractTransformGrouping=function(t){var r=t.main,a=t.transform,i=t.containerWidth,o=t.iconWidth,s={transform:`translate(`.concat(i/2,` 256)`)},c=`translate(`.concat(a.x*32,`, `).concat(a.y*32,`) `),l=`scale(`.concat(a.size/16*(a.flipX?-1:1),`, `).concat(a.size/16*(a.flipY?-1:1),`) `),f=`rotate(`.concat(a.rotate,` 0 0)`),d={outer:s,inner:{transform:``.concat(c,` `).concat(l,` `).concat(f)},path:{transform:`translate(`.concat(o/2*-1,` -256)`)}};return{tag:`g`,attributes:v({},d.outer),children:[{tag:`g`,attributes:v({},d.inner),children:[{tag:r.icon.tag,children:r.icon.children,attributes:v(v({},r.icon.attributes),d.path)}]}]}}}};var Gl={x:0,y:0,width:`100%`,height:`100%`};function Im(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||n)&&(e.attributes.fill=`black`),e}function UD(e){return e.tag===`g`?e.children:[e]}eD([PL,zD,ED,ND,ID,jD,HD,VD,{hooks:function(){return{parseNodeAttributes:function(t,r){var a=r.getAttribute(`data-fa-mask`),i=a?c3(a.split(` `).map(function(o){return o.trim()})):Ip();return i.prefix||(i.prefix=n2()),t.mask=i,t.maskId=r.getAttribute(`data-fa-mask-id`),t}}},provides:function(n){n.generateAbstractMask=function(t){var r=t.children,a=t.attributes,i=t.main,o=t.mask,s=t.maskId,c=t.transform,l=i.width,f=i.icon,u=o.width,m=o.icon,d=AL({transform:c,containerWidth:u,iconWidth:l}),h={tag:`rect`,attributes:v(v({},Gl),{},{fill:`white`})},g=f.children?{children:f.children.map(Im)}:{},b={tag:`g`,attributes:v({},d.inner),children:[Im(v({tag:f.tag,attributes:v(v({},f.attributes),d.path)},g))]},M={tag:`g`,attributes:v({},d.outer),children:[b]},x=`mask-`.concat(s||um()),fe=`clip-`.concat(s||um()),Ot={tag:`mask`,attributes:v(v({},Gl),{},{id:x,maskUnits:`userSpaceOnUse`,maskContentUnits:`userSpaceOnUse`}),children:[h,M]},tt={tag:`defs`,children:[{tag:`clipPath`,attributes:{id:fe},children:UD(m)},Ot]};return r.push(tt,{tag:`rect`,attributes:v({fill:`currentColor`,"clip-path":`url(#`.concat(fe,`)`),mask:`url(#`.concat(x,`)`)},Gl)}),{children:r,attributes:a}}}},{provides:function(n){var t=!1;t2.matchMedia&&(t=t2.matchMedia(`(prefers-reduced-motion: reduce)`).matches),n.missingIconAbstract=function(){var r=[],a={fill:`currentColor`},i={attributeType:`XML`,repeatCount:`indefinite`,dur:`2s`};r.push({tag:`path`,attributes:v(v({},a),{},{d:`M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z`})});var o=v(v({},i),{},{attributeName:`opacity`}),s={tag:`circle`,attributes:v(v({},a),{},{cx:`256`,cy:`364`,r:`28`}),children:[]};return t||s.children.push({tag:`animate`,attributes:v(v({},i),{},{attributeName:`r`,values:`28;14;28;28;14;28;`})},{tag:`animate`,attributes:v(v({},o),{},{values:`1;0;1;1;0;1;`})}),r.push(s),r.push({tag:`path`,attributes:v(v({},a),{},{opacity:`1`,d:`M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z`}),children:t?[]:[{tag:`animate`,attributes:v(v({},o),{},{values:`1;0;0;0;0;1;`})}]}),t||r.push({tag:`path`,attributes:v(v({},a),{},{opacity:`0`,d:`M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z`}),children:[{tag:`animate`,attributes:v(v({},o),{},{values:`0;0;1;1;0;0;`})}]}),{tag:`g`,attributes:{class:`missing`},children:r}}}},{hooks:function(){return{parseNodeAttributes:function(t,r){var a=r.getAttribute(`data-fa-symbol`);return t.symbol=a===null?!1:a===``?!0:a,t}}}}],{mixoutsTo:et$1});et$1.noAuto;var Bp=et$1.config;et$1.library;var jp=et$1.dom;var Hp=et$1.parse;et$1.findIconDefinition;et$1.toHtml;var Vp=et$1.icon;et$1.layer;et$1.text;et$1.counter;var KD=(()=>{class e{defaultPrefix=`fas`;fallbackIcon=null;fixedWidth;set autoAddCss(t){Bp.autoAddCss=t,this._autoAddCss=t}get autoAddCss(){return this._autoAddCss}_autoAddCss=!0;static ɵfac=function(r){return new(r||e)};static ɵprov=P$1({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var XD=(()=>{class e{definitions={};addIcons(...t){for(let r of t){r.prefix in this.definitions||(this.definitions[r.prefix]={}),this.definitions[r.prefix][r.iconName]=r;for(let a of r.icon[2])typeof a==`string`&&(this.definitions[r.prefix][a]=r)}}addIconPacks(...t){for(let r of t){let a=Object.keys(r).map(i=>r[i]);this.addIcons(...a)}}getIconDefinition(t,r){return t in this.definitions&&r in this.definitions[t]?this.definitions[t][r]:null}static ɵfac=function(r){return new(r||e)};static ɵprov=P$1({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var QD=e=>{throw new Error(`Could not find icon with iconName=${e.iconName} and prefix=${e.prefix} in the icon library.`)};var JD=()=>{throw new Error("Property `icon` is required for `fa-icon`/`fa-duotone-icon` components.")};var $p=e=>e!=null&&(e===90||e===180||e===270||e===`90`||e===`180`||e===`270`);var ez=e=>{let n=$p(e.rotate),t={[`fa-${e.animation}`]:e.animation!=null&&!e.animation.startsWith(`spin`),"fa-spin":e.animation===`spin`||e.animation===`spin-reverse`,"fa-spin-pulse":e.animation===`spin-pulse`||e.animation===`spin-pulse-reverse`,"fa-spin-reverse":e.animation===`spin-reverse`||e.animation===`spin-pulse-reverse`,"fa-pulse":e.animation===`spin-pulse`||e.animation===`spin-pulse-reverse`,"fa-fw":e.fixedWidth,"fa-border":e.border,"fa-inverse":e.inverse,"fa-layers-counter":e.counter,"fa-flip-horizontal":e.flip===`horizontal`||e.flip===`both`,"fa-flip-vertical":e.flip===`vertical`||e.flip===`both`,[`fa-${e.size}`]:e.size!=null,[`fa-rotate-${e.rotate}`]:n,"fa-rotate-by":e.rotate!=null&&!n,[`fa-pull-${e.pull}`]:e.pull!=null,[`fa-stack-${e.stackItemSize}`]:e.stackItemSize!=null};return Object.keys(t).map(r=>t[r]?r:null).filter(r=>r!=null)};var M6=/* @__PURE__ */ new WeakSet;var Up=`fa-auto-css`;function tz(e,n,t){if(!n.autoAddCss||M6.has(e))return;if(e.getElementById(Up)!=null){n.autoAddCss=!1,M6.add(e);return}let r=e.createElement(`style`);r.setAttribute(`type`,`text/css`),r.setAttribute(`id`,Up),t&&r.setAttribute(`nonce`,t),r.innerHTML=jp.css();let a=e.head.childNodes,i=null;for(let o=a.length-1;o>-1;o--){let s=a[o],c=s.nodeName.toUpperCase();[`STYLE`,`LINK`].indexOf(c)>-1&&(i=s)}e.head.insertBefore(r,i),n.autoAddCss=!1,M6.add(e)}var nz=e=>e.prefix!==void 0&&e.iconName!==void 0;var rz=(e,n)=>nz(e)?e:Array.isArray(e)&&e.length===2?{prefix:e[0],iconName:e[1]}:{prefix:n,iconName:e};var az=(()=>{class e{stackItemSize=W2(`1x`);size=W2();_effect=dn$1(()=>{if(this.size())throw new Error(`fa-icon is not allowed to customize size when used inside fa-stack. Set size on the enclosing fa-stack instead: <fa-stack size="4x">...</fa-stack>.`)});static ɵfac=function(r){return new(r||e)};static ɵdir=J$1({type:e,selectors:[[`fa-icon`,`stackItemSize`,``],[`fa-duotone-icon`,`stackItemSize`,``]],inputs:{stackItemSize:[1,`stackItemSize`],size:[1,`size`]}})}return e})();var iz=(()=>{class e{size=W2();classes=Mn$2(()=>{let t=this.size();return Z$1(L({},t?{[`fa-${t}`]:!0}:{}),{"fa-stack":!0})});static ɵfac=function(r){return new(r||e)};static ɵcmp=(function(){return Se$1({type:e,selectors:[[`fa-stack`]],hostVars:2,hostBindings:function(a,i){a&2&&$2(i.classes())},inputs:{size:[1,`size`]},ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,i){a&1&&(Zn$2(),ft$2(0))},encapsulation:2})})()}return e})();var EX=(()=>{class e{icon=Ve();title=Ve();animation=Ve();mask=Ve();flip=Ve();size=Ve();pull=Ve();border=Ve();inverse=Ve();symbol=Ve();rotate=Ve();fixedWidth=Ve();transform=Ve();a11yRole=Ve();renderedIconHTML=Mn$2(()=>{let t=this.icon()??this.config.fallbackIcon;if(!t)return JD(),``;let r=this.findIconDefinition(t);if(!r)return``;let a=this.buildParams();tz(this.document,this.config,this.cspNonce);let i=Vp(r,a);return this.sanitizer.bypassSecurityTrustHtml(i.html.join(`
`))});cspNonce=p($n$1);document=p(k$1);sanitizer=p(ba$2);config=p(KD);iconLibrary=p(XD);stackItem=p(az,{optional:!0});stack=p(iz,{optional:!0});constructor(){this.stack!=null&&this.stackItem==null&&console.error(`FontAwesome: fa-icon and fa-duotone-icon elements must specify stackItemSize attribute when wrapped into fa-stack. Example: <fa-icon stackItemSize="2x" />.`)}findIconDefinition(t){let r=rz(t,this.config.defaultPrefix);if(`icon`in r)return r;return this.iconLibrary.getIconDefinition(r.prefix,r.iconName)??(QD(r),null)}buildParams(){let t=this.fixedWidth(),r={flip:this.flip(),animation:this.animation(),border:this.border(),inverse:this.inverse(),size:this.size(),pull:this.pull(),rotate:this.rotate(),fixedWidth:typeof t==`boolean`?t:this.config.fixedWidth,stackItemSize:this.stackItem!=null?this.stackItem.stackItemSize():void 0},a=this.transform(),i=typeof a==`string`?Hp.transform(a):a,o=this.mask(),s=o!=null?this.findIconDefinition(o):null,c={},l=this.a11yRole();l!=null&&(c.role=l);let f={};return r.rotate!=null&&!$p(r.rotate)&&(f[`--fa-rotate-angle`]=`${r.rotate}`),{title:this.title(),transform:i,classes:ez(r),mask:s??void 0,symbol:this.symbol(),attributes:c,styles:f}}static ɵfac=function(r){return new(r||e)};static ɵcmp=Se$1({type:e,selectors:[[`fa-icon`]],hostAttrs:[1,`ng-fa-icon`],hostVars:2,hostBindings:function(r,a){r&2&&(e4(`innerHTML`,a.renderedIconHTML(),Y0),U2(`title`,a.title()??void 0))},inputs:{icon:[1,`icon`],title:[1,`title`],animation:[1,`animation`],mask:[1,`mask`],flip:[1,`flip`],size:[1,`size`],pull:[1,`pull`],border:[1,`border`],inverse:[1,`inverse`],symbol:[1,`symbol`],rotate:[1,`rotate`],fixedWidth:[1,`fixedWidth`],transform:[1,`transform`],a11yRole:[1,`a11yRole`]},outputs:{icon:`iconChange`,title:`titleChange`,animation:`animationChange`,mask:`maskChange`,flip:`flipChange`,size:`sizeChange`,pull:`pullChange`,border:`borderChange`,inverse:`inverseChange`,symbol:`symbolChange`,rotate:`rotateChange`,fixedWidth:`fixedWidthChange`,transform:`transformChange`,a11yRole:`a11yRoleChange`},decls:0,vars:0,template:function(r,a){},encapsulation:2})}return e})();var NX=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=se$1({type:e});static ɵinj=ae({})}return e})();var kX={prefix:`fas`,iconName:`ellipsis-vertical`,icon:[128,512,[`ellipsis-v`],`f142`,`M64 144a56 56 0 1 1 0-112 56 56 0 1 1 0 112zm0 224c30.9 0 56 25.1 56 56s-25.1 56-56 56-56-25.1-56-56 25.1-56 56-56zm56-112c0 30.9-25.1 56-56 56s-56-25.1-56-56 25.1-56 56-56 56 25.1 56 56z`]};var AX={prefix:`fas`,iconName:`address-card`,icon:[576,512,[62140,`contact-card`,`vcard`],`f2bb`,`M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l448 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm80 256l64 0c44.2 0 80 35.8 80 80 0 8.8-7.2 16-16 16L80 384c-8.8 0-16-7.2-16-16 0-44.2 35.8-80 80-80zm-24-96a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm240-48l112 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-112 0c-13.3 0-24-10.7-24-24s10.7-24 24-24zm0 96l112 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-112 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z`]};var RX={prefix:`fas`,iconName:`arrow-up`,icon:[384,512,[8593],`f062`,`M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z`]};var OX={prefix:`fas`,iconName:`check`,icon:[448,512,[10003,10004],`f00c`,`M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z`]};var PX={prefix:`fas`,iconName:`skull-crossbones`,icon:[448,512,[128369,9760],`f714`,`M384 144C384 64.5 312.4 0 224 0S64 64.5 64 144c0 47.1 25.1 88.9 64 115.2l0 28.8c0 17.7 14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-28.8c38.9-26.3 64-68.1 64-115.2zM160 128a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm96 32a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zM445.5 339.7c-6.8-16.3-25.5-24-41.8-17.2L224 397.3 44.3 322.5c-16.3-6.8-35 .9-41.8 17.2s.9 35 17.2 41.8L140.8 432 19.7 482.5C3.4 489.3-4.3 508 2.5 524.3s25.5 24 41.8 17.2L224 466.7 403.7 541.5c16.3 6.8 35-.9 41.8-17.2s-.9-35-17.2-41.8L307.2 432 428.3 381.5c16.3-6.8 24-25.5 17.2-41.8z`]};var FX={prefix:`fas`,iconName:`copy`,icon:[448,512,[],`f0c5`,`M192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-200.6c0-17.4-7.1-34.1-19.7-46.2L370.6 17.8C358.7 6.4 342.8 0 326.3 0L192 0zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-64 0 0 16-192 0 0-256 16 0 0-64-16 0z`]};var Qt=(()=>{class n{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,i){this._renderer=e,this._elementRef=i}setProperty(e,i){this._renderer.setProperty(this._elementRef.nativeElement,e,i)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty(`disabled`,e)}static ɵfac=function(i){return new(i||n)(Lt$1(qe$1),Lt$1(U))};static ɵdir=J$1({type:n})}return n})();var Hn=(()=>{class n extends Qt{static ɵfac=(()=>{let e;return function(r){return(e||(e=Yt$1(n)))(r||n)}})();static ɵdir=J$1({type:n,features:[Dt]})}return n})();var Zt=new y$1(``);var Un$1={provide:Zt,useExisting:b1(()=>Jt),multi:!0};function qn$1(){let n=Cn$2()?Cn$2().getUserAgent():``;return/android (\d+)/.test(n.toLowerCase())}var $n=new y$1(``);var Jt=(()=>{class n extends Qt{_compositionMode;_composing=!1;constructor(e,i,r){super(e,i),this._compositionMode=r,this._compositionMode??=!qn$1()}writeValue(e){let i=e??``;this.setProperty(`value`,i)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static ɵfac=function(i){return new(i||n)(Lt$1(qe$1),Lt$1(U),Lt$1($n,8))};static ɵdir=J$1({type:n,selectors:[[`input`,`formControlName`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`formControl`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControl`,``,3,`ngNoCva`,``],[`input`,`ngModel`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`ngModel`,``,3,`ngNoCva`,``],[``,`ngDefaultControl`,``]],hostBindings:function(i,r){i&1&&t4(`input`,function(l){return r._handleInput(l.target.value)})(`blur`,function(){return r.onTouched()})(`compositionstart`,function(){return r._compositionStart()})(`compositionend`,function(l){return r._compositionEnd(l.target.value)})},standalone:!1,features:[Rc([Un$1]),Dt]})}return n})();function ot$1(n){return n==null||at(n)===0}function at(n){return n==null?null:Array.isArray(n)||typeof n==`string`?n.length:n instanceof Set?n.size:null}var Ie$1=new y$1(``);var lt$1=new y$1(``);var Wn$1=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;var et=class{static min(t){return Kn$1(t)}static max(t){return Yn$1(t)}static required(t){return en(t)}static requiredTrue(t){return Xn$1(t)}static email(t){return Qn$1(t)}static minLength(t){return Zn$1(t)}static maxLength(t){return Jn$1(t)}static pattern(t){return ei(t)}static nullValidator(t){return Ce()}static compose(t){return ln(t)}static composeAsync(t){return sn(t)}};function Kn$1(n){return t=>{if(t.value==null||n==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e<n?{min:{min:n,actual:t.value}}:null}}function Yn$1(n){return t=>{if(t.value==null||n==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e>n?{max:{max:n,actual:t.value}}:null}}function en(n){return ot$1(n.value)?{required:!0}:null}function Xn$1(n){return n.value===!0?null:{required:!0}}function Qn$1(n){return ot$1(n.value)||Wn$1.test(n.value)?null:{email:!0}}function Zn$1(n){return t=>{let e=t.value?.length??at(t.value);return e===null||e===0?null:e<n?{minlength:{requiredLength:n,actualLength:e}}:null}}function Jn$1(n){return t=>{let e=t.value?.length??at(t.value);return e!==null&&e>n?{maxlength:{requiredLength:n,actualLength:e}}:null}}function ei(n){if(!n)return Ce;let t,e;return typeof n==`string`?(e=``,n.charAt(0)!==`^`&&(e+=`^`),e+=n,n.charAt(n.length-1)!==`$`&&(e+=`$`),t=new RegExp(e)):(e=n.toString(),t=n),i=>{if(ot$1(i.value))return null;let r=i.value;return t.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function Ce(n){return null}function tn(n){return n!=null}function nn(n){return na$1(n)?Ft(n):n}function rn(n){let t={};return n.forEach(e=>{t=e!=null?L(L({},t),e):t}),Object.keys(t).length===0?null:t}function on(n,t){return t.map(e=>e(n))}function ti(n){return!n.validate}function an(n){return n.map(t=>ti(t)?t:e=>t.validate(e))}function ln(n){if(!n)return null;let t=n.filter(tn);return t.length==0?null:function(e){return rn(on(e,t))}}function st$1(n){return n!=null?ln(an(n)):null}function sn(n){if(!n)return null;let t=n.filter(tn);return t.length==0?null:function(e){let i=on(e,t).map(nn);return pr(i).pipe(ue$3(rn))}}function dt(n){return n!=null?sn(an(n)):null}function Ut$1(n,t){return n===null?[t]:Array.isArray(n)?[...n,t]:[n,t]}function dn(n){return n._rawValidators}function cn(n){return n._rawAsyncValidators}function tt(n){return n?Array.isArray(n)?n:[n]:[]}function Se(n,t){return Array.isArray(n)?n.includes(t):n===t}function qt$1(n,t){let e=tt(t);return tt(n).forEach(r=>{Se(e,r)||e.push(r)}),e}function $t$1(n,t){return tt(t).filter(e=>!Se(n,e))}var Ne=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(t){this._rawValidators=t||[],this._composedValidatorFn=st$1(this._rawValidators)}_setAsyncValidators(t){this._rawAsyncValidators=t||[],this._composedAsyncValidatorFn=dt(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(t){this._onDestroyCallbacks.push(t)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(t=>t()),this._onDestroyCallbacks=[]}reset(t=void 0){this.control?.reset(t)}hasError(t,e){return this.control?this.control.hasError(t,e):!1}getError(t,e){return this.control?this.control.getError(t,e):null}};var P=class extends Ne{name;get formDirective(){return null}get path(){return null}};var le=`VALID`;var _e$1=`INVALID`;var X=`PENDING`;var se=`DISABLED`;var k=class{};var Me$2=class extends k{value;source;constructor(t,e){super(),this.value=t,this.source=e}};var ce$1=class extends k{pristine;source;constructor(t,e){super(),this.pristine=t,this.source=e}};var ue$2=class extends k{touched;source;constructor(t,e){super(),this.touched=t,this.source=e}};var Q=class extends k{status;source;constructor(t,e){super(),this.status=t,this.source=e}};var we=class extends k{source;constructor(t){super(),this.source=t}};var H=class extends k{source;constructor(t){super(),this.source=t}};function ct(n){return(Re(n)?n.validators:n)||null}function ni(n){return Array.isArray(n)?st$1(n):n||null}function ut(n,t){return(Re(t)?t.asyncValidators:n)||null}function ii(n){return Array.isArray(n)?dt(n):n||null}function Re(n){return n!=null&&!Array.isArray(n)&&typeof n==`object`}function un(n,t,e){let i=n.controls;if(!(t?Object.keys(i):i).length)throw new S(1e3,``);if(!mn(i,e))throw new S(1001,``)}function fn(n,t,e){n._forEachChild((i,r)=>{if(e[r]===void 0)throw new S(-1002,``)})}var ri$1=Symbol();var Z=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=ve$2(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(t,e){this[ri$1]=!0,this._assignValidators(t),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(t){this._rawValidators=this._composedValidatorFn=t,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(t){this._rawAsyncValidators=this._composedAsyncValidatorFn=t}get parent(){return this._parent}get status(){return Ne$1(this.statusReactive)}set status(t){Ne$1(()=>this.statusReactive.set(t))}_status=Mn$2(()=>this.statusReactive());statusReactive=ve$2(void 0);get valid(){return this.status===le}get invalid(){return this.status===_e$1}get pending(){return this.status===X}get disabled(){return this.status===se}get enabled(){return this.status!==se}get errors(){return Ne$1(this.errorsReactive)}set errors(t){Ne$1(()=>this.errorsReactive.set(t))}_errors=Mn$2(()=>this.errorsReactive());errorsReactive=ve$2(null);get pristine(){return Ne$1(this.pristineReactive)}set pristine(t){Ne$1(()=>this.pristineReactive.set(t))}_pristine=Mn$2(()=>this.pristineReactive());pristineReactive=ve$2(!0);get dirty(){return!this.pristine}get touched(){return Ne$1(this.touchedReactive)}set touched(t){Ne$1(()=>this.touchedReactive.set(t))}_touched=Mn$2(()=>this.touchedReactive());touchedReactive=ve$2(!1);get untouched(){return!this.touched}_events=new E;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:`change`}setValidators(t){this._assignValidators(t)}setAsyncValidators(t){this._assignAsyncValidators(t)}addValidators(t){this.setValidators(qt$1(t,this._rawValidators))}addAsyncValidators(t){this.setAsyncValidators(qt$1(t,this._rawAsyncValidators))}removeValidators(t){this.setValidators($t$1(t,this._rawValidators))}removeAsyncValidators(t){this.setAsyncValidators($t$1(t,this._rawAsyncValidators))}hasValidator(t){return Se(this._rawValidators,t)}hasAsyncValidator(t){return Se(this._rawAsyncValidators,t)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(t={}){let e=this.touched===!1;this.touched=!0;let i=t.sourceControl??this;t.onlySelf||this._parent?.markAsTouched(Z$1(L({},t),{sourceControl:i})),e&&t.emitEvent!==!1&&this._events.next(new ue$2(!0,i))}markAllAsDirty(t={}){this.markAsDirty({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(t))}markAllAsTouched(t={}){this.markAsTouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(t))}markAsUntouched(t={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let i=t.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:i})}),t.onlySelf||this._parent?._updateTouched(t,i),e&&t.emitEvent!==!1&&this._events.next(new ue$2(!1,i))}markAsDirty(t={}){let e=this.pristine===!0;this.pristine=!1;let i=t.sourceControl??this;t.onlySelf||this._parent?.markAsDirty(Z$1(L({},t),{sourceControl:i})),e&&t.emitEvent!==!1&&this._events.next(new ce$1(!1,i))}markAsPristine(t={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let i=t.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:t.emitEvent})}),t.onlySelf||this._parent?._updatePristine(t,i),e&&t.emitEvent!==!1&&this._events.next(new ce$1(!0,i))}markAsPending(t={}){this.status=X;let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Q(this.status,e)),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.markAsPending(Z$1(L({},t),{sourceControl:e}))}disable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=se,this.errors=null,this._forEachChild(r=>{r.disable(Z$1(L({},t),{onlySelf:!0}))}),this._updateValue();let i=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Me$2(this.value,i)),this._events.next(new Q(this.status,i)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(Z$1(L({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=le,this._forEachChild(i=>{i.enable(Z$1(L({},t),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent}),this._updateAncestors(Z$1(L({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!1))}_updateAncestors(t,e){t.onlySelf||(this._parent?.updateValueAndValidity(t),t.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(t){this._parent=t}getRawValue(){return this.value}updateValueAndValidity(t={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let i=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===le||this.status===X)&&this._runAsyncValidator(i,t.emitEvent)}let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Me$2(this.value,e)),this._events.next(new Q(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.updateValueAndValidity(Z$1(L({},t),{sourceControl:e}))}_updateTreeValidity(t={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(t)),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?se:le}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(t,e){if(this.asyncValidator){this.status=X,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:t!==!1};let i=nn(this.asyncValidator(this));this._asyncValidationSubscription=i.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:t})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let t=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,t}return!1}setErrors(t,e={}){this.errors=t,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(t){let e=t;return e==null||(Array.isArray(e)||(e=e.split(`.`)),e.length===0)?null:e.reduce((i,r)=>i&&i._find(r),this)}getError(t,e){let i=e?this.get(e):this;return i?.errors?i.errors[t]:null}hasError(t,e){return!!this.getError(t,e)}get root(){let t=this;for(;t._parent;)t=t._parent;return t}_updateControlsErrors(t,e,i){this.status=this._calculateStatus(),t&&this.statusChanges.emit(this.status),(t||i)&&this._events.next(new Q(this.status,e)),this._parent&&this._parent._updateControlsErrors(t,e,i)}_initObservables(){this.valueChanges=new oe$1,this.statusChanges=new oe$1}_calculateStatus(){return this._allControlsDisabled()?se:this.errors?_e$1:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(X)?X:this._anyControlsHaveStatus(_e$1)?_e$1:le}_anyControlsHaveStatus(t){return this._anyControls(e=>e.status===t)}_anyControlsDirty(){return this._anyControls(t=>t.dirty)}_anyControlsTouched(){return this._anyControls(t=>t.touched)}_updatePristine(t,e){let i=!this._anyControlsDirty(),r=this.pristine!==i;this.pristine=i,t.onlySelf||this._parent?._updatePristine(t,e),r&&this._events.next(new ce$1(this.pristine,e))}_updateTouched(t={},e){this.touched=this._anyControlsTouched(),this._events.next(new ue$2(this.touched,e)),t.onlySelf||this._parent?._updateTouched(t,e)}_onDisabledChange=[];_registerOnCollectionChange(t){this._onCollectionChange=t}_setUpdateStrategy(t){Re(t)&&t.updateOn!=null&&(this._updateOn=t.updateOn)}_parentMarkedDirty(t){return!t&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(t){return null}_assignValidators(t){this._rawValidators=Array.isArray(t)?t.slice():t,this._composedValidatorFn=ni(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(t){this._rawAsyncValidators=Array.isArray(t)?t.slice():t,this._composedAsyncValidatorFn=ii(this._rawAsyncValidators)}_updateHasRequiredValidator(){Ne$1(()=>this._hasRequired.set(this.hasValidator(et.required)))}};function mn(n,t){return Object.hasOwn(n,t)}function oi$1(n){return n.tagName===`INPUT`||n.tagName===`SELECT`||n.tagName===`TEXTAREA`}function ai(n,t,e,i){switch(e){case`name`:n.setAttribute(t,e,i);break;case`disabled`:case`readonly`:case`required`:i?n.setAttribute(t,e,``):n.removeAttribute(t,e);break;case`max`:case`min`:case`minLength`:case`maxLength`:i!==void 0?n.setAttribute(t,e,i.toString()):n.removeAttribute(t,e)}}var nt=class{kind;context;control;message;constructor({kind:t,context:e,control:i}){this.kind=t,this.context=e,this.control=i}};var li=new y$1(``);var ft$1=new y$1(``,{factory:()=>mt});var mt=`always`;function si$1(n,t){return[...t.path,n]}function di$1(n,t,e=mt){Oe$1(n,t),t.valueAccessor.writeValue(n.value),(n.disabled||e===`always`)&&t.valueAccessor.setDisabledState?.(n.disabled),ui$1(n,t),mi(n,t),fi$1(n,t),ci$1(n,t)}function Wt$2(n,t,e=!0){let i=()=>{};t?.valueAccessor?.registerOnChange(i),t?.valueAccessor?.registerOnTouched(i),Ee$1(n,t),n&&(t._invokeOnDestroyCallbacks(),n._registerOnCollectionChange(()=>{}))}function De(n,t){n.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(t)})}function ci$1(n,t){if(t.valueAccessor.setDisabledState){let e=i=>{t.valueAccessor.setDisabledState(i)};n.registerOnDisabledChange(e),t._registerOnDestroy(()=>{n._unregisterOnDisabledChange(e)})}}function Oe$1(n,t){let e=dn(n);t.validator!==null?n.setValidators(Ut$1(e,t.validator)):typeof e==`function`&&n.setValidators([e]);let i=cn(n);t.asyncValidator!==null?n.setAsyncValidators(Ut$1(i,t.asyncValidator)):typeof i==`function`&&n.setAsyncValidators([i]);let r=()=>n.updateValueAndValidity();De(t._rawValidators,r),De(t._rawAsyncValidators,r)}function Ee$1(n,t){let e=!1;if(n!==null){if(t.validator!==null){let r=dn(n);if(Array.isArray(r)&&r.length>0){let a=r.filter(l=>l!==t.validator);a.length!==r.length&&(e=!0,n.setValidators(a))}}if(t.asyncValidator!==null){let r=cn(n);if(Array.isArray(r)&&r.length>0){let a=r.filter(l=>l!==t.asyncValidator);a.length!==r.length&&(e=!0,n.setAsyncValidators(a))}}}let i=()=>{};return De(t._rawValidators,i),De(t._rawAsyncValidators,i),e}function ui$1(n,t){t.valueAccessor.registerOnChange(e=>{n._pendingValue=e,n._pendingChange=!0,n._pendingDirty=!0,n.updateOn===`change`&&hn(n,t)})}function fi$1(n,t){t.valueAccessor.registerOnTouched(()=>{n._pendingTouched=!0,n.updateOn===`blur`&&n._pendingChange&&hn(n,t),n.updateOn!==`submit`&&n.markAsTouched()})}function hn(n,t){n._pendingDirty&&n.markAsDirty(),n.setValue(n._pendingValue,{emitModelToViewChange:!1}),t.viewToModelUpdate(n._pendingValue),n._pendingChange=!1}function mi(n,t){let e=(i,r)=>{t.valueAccessor.writeValue(i),r&&t.viewToModelUpdate(i)};n.registerOnChange(e),t._registerOnDestroy(()=>{n._unregisterOnChange(e)})}function pn(n,t){Oe$1(n,t)}function hi(n,t){return Ee$1(n,t)}function pi(n,t){if(!Object.hasOwn(n,`model`))return!1;let e=n.model;return e.isFirstChange()?!0:!Object.is(t,e.currentValue)}function gi$1(n){return Object.getPrototypeOf(n.constructor)===Hn}function gn(n,t){n._syncPendingControls(),t.forEach(e=>{let i=e.control;i.updateOn===`submit`&&i._pendingChange&&(e.viewToModelUpdate(i._pendingValue),i._pendingChange=!1)})}function vi$1(n,t){if(!t)return null;let e,i,r;return t.forEach(a=>{a.constructor===Jt?e=a:gi$1(a)?i=a:r=a}),r||i||e||null}function yi$1(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}var bi=(()=>{class n{_validator=Ce;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=ve$2(void 0);ngOnChanges(e){if(this.inputName in e){let i=this.normalizeInput(e[this.inputName].currentValue),r=this.enabled(i);this.enabledReactive.set(r),this._validator=r?this.createValidator(i):Ce,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static ɵfac=function(i){return new(i||n)};static ɵdir=J$1({type:n,features:[hn$1]})}return n})();var _i$1={provide:Ie$1,useExisting:b1(()=>vn$1),multi:!0};var vn$1=(()=>{class n extends bi{required;inputName=`required`;normalizeInput=le$1;createValidator=e=>en;enabled(e){return e}static ɵfac=(()=>{let e;return function(r){return(e||(e=Yt$1(n)))(r||n)}})();static ɵdir=J$1({type:n,selectors:[[``,`required`,``,`formControlName`,``,3,`type`,`checkbox`],[``,`required`,``,`formControl`,``,3,`type`,`checkbox`],[``,`required`,``,`ngModel`,``,3,`type`,`checkbox`]],hostVars:1,hostBindings:function(i,r){i&2&&U2(`required`,r._enabled?``:null)},inputs:{required:`required`},standalone:!1,features:[Rc([_i$1]),Dt]})}return n})();var xi={provide:li,useFactory:()=>{let n=p(J,{self:!0});return{setParseErrors:t=>{n.setParseErrorSource(t)},set onReset(t){n.onReset=t}}}};var J=class extends Ne{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(t){this.userOnReset=t,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof H&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=vi$1(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(t,e,i){super(),this.injector=t,this.renderer=e,this.rawValueAccessors=i,this.injector?.get(Me$3)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let t=this.control,e=this.injector?.get(Kn$2);if(!t||!e)return;Oe$1(t,this);let i=e.markForCheck.bind(e);if(this.subscription=new W,this.subscription.add(()=>this.discardPendingCustomValue(t)),typeof t.registerOnChange==`function`){let r=(a,l)=>{this.discardPendingCustomValue(t),l&&this.viewToModelUpdate(a),i()};t.registerOnChange(r),this.subscription.add(()=>t._unregisterOnChange(r))}this.subscription.add(t.valueChanges.subscribe(i)),this.subscription.add(t.statusChanges.subscribe(i)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=t.events.subscribe(r=>{r instanceof H&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&t.addValidators(this.parseErrorsValidator)}ngControlCreate(t){!t.nativeElement.hasAttribute?.(`ngNoCva`)&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!t.customControl||(this.isCustomControlBased=!0,t.listenToCustomControlModel(r=>{let a=this.control;a&&(a._pendingValue=r,a._pendingChange=!0,a._pendingDirty=!0,this.pendingCustomValue=r,this.hasPendingCustomValue=!0,a.updateOn===`change`&&this.updateControlFromCustom(a))}),t.listenToCustomControlOutput(`touch`,()=>{let r=this.control;r&&(r._pendingTouched=!0,r.updateOn===`blur`&&r._pendingChange&&this.updateControlFromCustom(r),r.updateOn!==`submit`&&r.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=oi$1(t.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof vn$1))}updateControlFromCustom(t){let e=t._pendingValue;t._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=e),t._pendingDirty&&t.markAsDirty(),t.setValue(e,{emitModelToViewChange:!1}),this.viewToModelUpdate(t.value)}discardPendingCustomValue(t){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),t._pendingValue=t.value,t._pendingChange=!1,t._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(t){if(!this.isCustomControlBased)return;let e=this.control,i=this.customControlBindings;if(!e||!i)return;this.hasPendingCustomValue&&!e._pendingChange&&(i.value=this.pendingCustomValue,this.clearPendingCustomValue()),e._status(),e._errors(),Object.is(i.value,e.value)||(this.discardPendingCustomValue(e),i.value=e.value,t.setCustomControlModelInput(e.value)),this.bindControlProperty(t,i,`touched`,e.touched),this.bindControlProperty(t,i,`dirty`,e.dirty),this.bindControlProperty(t,i,`valid`,e.valid),this.bindControlProperty(t,i,`invalid`,e.invalid),this.bindControlProperty(t,i,`pending`,e.pending),this.bindControlProperty(t,i,`disabled`,e.disabled);let r=this.requiredValidatorViaDi;if(r){let l=this.isRequired;t.setInputOnDirectives(`required`,l,(h,I)=>I!==r&&h!==l)}else this.bindControlProperty(t,i,`required`,this.isRequired);let a=e.errors;if(i.errors!==a){i.errors=a;let l=this._convertErrors(a);t.setInputOnDirectives(`errors`,l)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(t,e,i,r){if(e[i]===r)return;e[i]=r;let a=t.setInputOnDirectives(i,r);this.isNativeFormElement&&!a&&(i===`disabled`||i===`required`)&&this.renderer&&ai(this.renderer,t.nativeElement,i,r)}_convertErrors(t){if(t===null)return[];let e=this.control;return Object.entries(t).map(([i,r])=>new nt({context:r,kind:i,control:e}))}setParseErrorSource(t){if(t===void 0)return;let e=null,i=Mn$2(()=>{let r=t();return r.length===0?null:r.reduce((a,l)=>(a[l.kind]=l,a),{})});this.parseErrorsValidator=()=>(e=Ne$1(i),e),dn$1(()=>{let r=i();r!==e&&(e=r,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(Kn$2)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(t){this.parseErrorsValidator&&(t?.removeValidators(this.parseErrorsValidator),t?.updateValueAndValidity({emitEvent:!1}))}};var Fe$1=class{_cd;constructor(t){this._cd=t}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var ar=(()=>{class n extends Fe$1{constructor(e){super(e)}static ɵfac=function(i){return new(i||n)(Lt$1(J,2))};static ɵdir=J$1({type:n,selectors:[[``,`formControlName`,``],[``,`ngModel`,``],[``,`formControl`,``]],hostVars:14,hostBindings:function(i,r){i&2&&ut$1(`ng-untouched`,r.isUntouched)(`ng-touched`,r.isTouched)(`ng-pristine`,r.isPristine)(`ng-dirty`,r.isDirty)(`ng-valid`,r.isValid)(`ng-invalid`,r.isInvalid)(`ng-pending`,r.isPending)},standalone:!1,features:[Dt]})}return n})();var lr=(()=>{class n extends Fe$1{constructor(e){super(e)}static ɵfac=function(i){return new(i||n)(Lt$1(P,10))};static ɵdir=J$1({type:n,selectors:[[``,`formGroupName`,``],[``,`formArrayName`,``],[``,`ngModelGroup`,``],[``,`formGroup`,``],[``,`formArray`,``],[`form`,3,`ngNoForm`,``],[``,`ngForm`,``]],hostVars:16,hostBindings:function(i,r){i&2&&ut$1(`ng-untouched`,r.isUntouched)(`ng-touched`,r.isTouched)(`ng-pristine`,r.isPristine)(`ng-dirty`,r.isDirty)(`ng-valid`,r.isValid)(`ng-invalid`,r.isInvalid)(`ng-pending`,r.isPending)(`ng-submitted`,r.isSubmitted)},standalone:!1,features:[Dt]})}return n})();var ee=class extends Z{constructor(t,e,i){super(ct(e),ut(i,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(t,e){return this._find(t)||(this.controls[t]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(t,e,i={}){this.registerControl(t,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}removeControl(t,e={}){let i=this._find(t);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[t],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(t,e,i={}){let r=this._find(t);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[t],e&&this.registerControl(t,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}contains(t){return this._find(t)?.enabled===!0}setValue(t,e={}){Ne$1(()=>{fn(this,!0,t),Object.keys(t).forEach(i=>{un(this,!0,i),this.controls[i].setValue(t[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(t,e={}){t!=null&&(Object.keys(t).forEach(i=>{let r=this._find(i);r&&r.patchValue(t[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t={},e={}){this._forEachChild((i,r)=>{i.reset(t?t[r]:null,Z$1(L({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new H(this))}getRawValue(){return this._reduceChildren({},(t,e,i)=>(t[i]=e.getRawValue(),t))}_syncPendingControls(){let t=this._reduceChildren(!1,(e,i)=>i._syncPendingControls()?!0:e);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){Object.keys(this.controls).forEach(e=>{let i=this.controls[e];i&&t(i,e)})}_setUpControls(){this._forEachChild(t=>{t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(t){for(let[e,i]of Object.entries(this.controls))if(this.contains(e)&&t(i))return!0;return!1}_reduceValue(){return this._reduceChildren({},(e,i,r)=>((i.enabled||this.disabled)&&(e[r]=i.value),e))}_reduceChildren(t,e){let i=t;return this._forEachChild((r,a)=>{i=e(i,r,a)}),i}_allControlsDisabled(){for(let t of Object.keys(this.controls))if(this.controls[t].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(t){return mn(this.controls,t)?this.controls[t]:null}};var it$1=class extends ee{};var Ci={provide:P,useExisting:b1(()=>Si)};var de=Promise.resolve();var Si=(()=>{class n extends P{callSetDisabledState;get submitted(){return Ne$1(this.submittedReactive)}_submitted=Mn$2(()=>this.submittedReactive());submittedReactive=ve$2(!1);_directives=/* @__PURE__ */ new Set;form;ngSubmit=new oe$1;options;constructor(e,i,r){super(),this.callSetDisabledState=r,this.form=new ee({},st$1(e),dt(i))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){de.then(()=>{e.control=this._findContainer(e.path).registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){de.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){de.then(()=>{let i=this._findContainer(e.path),r=new ee({});pn(r,e),i.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){de.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,i){de.then(()=>{this.form.get(e.path).setValue(i)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),gn(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new we(this.control)),e?.target?.method===`dialog`}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static ɵfac=function(i){return new(i||n)(Lt$1(Ie$1,10),Lt$1(lt$1,10),Lt$1(ft$1,8))};static ɵdir=J$1({type:n,selectors:[[`form`,3,`ngNoForm`,``,3,`formGroup`,``,3,`formArray`,``],[`ng-form`],[``,`ngForm`,``]],hostBindings:function(i,r){i&1&&t4(`submit`,function(l){return r.onSubmit(l)})(`reset`,function(){return r.onReset()})},inputs:{options:[0,`ngFormOptions`,`options`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[Rc([Ci]),Dt]})}return n})();function Kt$1(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}function Yt(n){return typeof n==`object`&&n!==null&&Object.keys(n).length===2&&`value`in n&&`disabled`in n}var xe=class extends Z{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(t=null,e,i){super(ct(e),ut(i,e)),this._applyFormState(t),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),Re(e)&&(e.nonNullable||e.initialValueIsDefault)&&(Yt(t)?this.defaultValue=t.value:this.defaultValue=t)}setValue(t,e={}){Ne$1(()=>{this.value=this._pendingValue=t,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(i=>i(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(t,e={}){this.setValue(t,e)}reset(t=this.defaultValue,e={}){this._applyFormState(t),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new H(this))}_updateValue(){}_anyControls(t){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(t){this._onChange.push(t)}_unregisterOnChange(t){Kt$1(this._onChange,t)}registerOnDisabledChange(t){this._onDisabledChange.push(t)}_unregisterOnDisabledChange(t){Kt$1(this._onDisabledChange,t)}_forEachChild(t){}_syncPendingControls(){return this.updateOn===`submit`&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(t){Yt(t)?(this.value=this._pendingValue=t.value,t.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=t}};var Ni=n=>n instanceof xe;var Mi=(()=>{class n extends P{callSetDisabledState;get submitted(){return Ne$1(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=Mn$2(()=>this._submittedReactive());_submittedReactive=ve$2(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,i,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(i)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new S(1052,!1);Object.hasOwn(e,`form`)&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Ee$1(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let i=this.form.get(e.path);if(!i)throw new S(-1055,!1);return e._setupWithForm(i,this.callSetDisabledState),i.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),i}getControl(e){return this.form.get(e.path)}removeControl(e){Wt$2(e.control||null,e,!1),yi$1(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,i){this.form.get(e.path).setValue(i)}onReset(){this.resetForm()}resetForm(e=void 0,i={}){this.form.reset(e,i),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,gn(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new we(this.control)),e?.target?.method===`dialog`}_updateDomValue(){this.directives.forEach(e=>{let i=e.control,r=this.form.get(e.path);i!==r&&(Wt$2(i||null,e),Ni(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let i=this.form.get(e.path);pn(i,e),i.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let i=this.form?.get(e.path);i&&hi(i,e)&&i.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Oe$1(this.form,this),this._oldForm&&Ee$1(this._oldForm,this)}static ɵfac=function(i){return new(i||n)(Lt$1(Ie$1,10),Lt$1(lt$1,10),Lt$1(ft$1,8))};static ɵdir=J$1({type:n,features:[Dt,hn$1]})}return n})();var wi={provide:P,useExisting:b1(()=>Di)};var Di=(()=>{class n extends Mi{form=null;ngSubmit=new oe$1;get control(){return this.form}static ɵfac=(()=>{let e;return function(r){return(e||(e=Yt$1(n)))(r||n)}})();static ɵdir=J$1({type:n,selectors:[[``,`formGroup`,``]],hostBindings:function(i,r){i&1&&t4(`submit`,function(l){return r.onSubmit(l)})(`reset`,function(){return r.onReset()})},inputs:{form:[0,`formGroup`,`form`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[Rc([wi]),Dt]})}return n})();var dr=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵdir=J$1({type:n,selectors:[[`form`,3,`ngNoForm`,``,3,`ngNativeValidate`,``]],hostAttrs:[`novalidate`,``],standalone:!1})}return n})();var rt$1=class extends Z{constructor(t,e,i){super(ct(e),ut(i,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;at(t){return this.controls[this._adjustIndex(t)]}push(t,e={}){Array.isArray(t)?t.forEach(i=>{this.controls.push(i),this._registerControl(i)}):(this.controls.push(t),this._registerControl(t)),this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}insert(t,e,i={}){this.controls.splice(t,0,e),this._registerControl(e),this.updateValueAndValidity({emitEvent:i.emitEvent})}removeAt(t,e={}){let i=this._adjustIndex(t);i<0&&(i=0),this.controls[i]&&this.controls[i]._registerOnCollectionChange(()=>{}),this.controls.splice(i,1),this.updateValueAndValidity({emitEvent:e.emitEvent})}setControl(t,e,i={}){let r=this._adjustIndex(t);r<0&&(r=0),this.controls[r]&&this.controls[r]._registerOnCollectionChange(()=>{}),this.controls.splice(r,1),e&&(this.controls.splice(r,0,e),this._registerControl(e)),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}get length(){return this.controls.length}setValue(t,e={}){Ne$1(()=>{fn(this,!1,t),t.forEach((i,r)=>{un(this,!1,r),this.at(r).setValue(i,{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(t,e={}){t!=null&&(t.forEach((i,r)=>{this.at(r)&&this.at(r).patchValue(i,{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t=[],e={}){this._forEachChild((i,r)=>{i.reset(t[r],Z$1(L({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new H(this))}getRawValue(){return this.controls.map(t=>t.getRawValue())}clear(t={}){this.controls.length<1||(this._forEachChild(e=>e._registerOnCollectionChange(()=>{})),this.controls.splice(0),this.updateValueAndValidity({emitEvent:t.emitEvent}))}_adjustIndex(t){return t<0?t+this.length:t}_syncPendingControls(){let t=this.controls.reduce((e,i)=>i._syncPendingControls()?!0:e,!1);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){this.controls.forEach((e,i)=>{t(e,i)})}_updateValue(){this.value=this.controls.filter(t=>t.enabled||this.disabled).map(t=>t.value)}_anyControls(t){return this.controls.some(e=>e.enabled&&t(e))}_setUpControls(){this._forEachChild(t=>this._registerControl(t))}_allControlsDisabled(){for(let t of this.controls)if(t.enabled)return!1;return this.controls.length>0||this.disabled}_registerControl(t){t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)}_find(t){return this.at(t)??null}};var yn=new y$1(``);var Ei={provide:J,useExisting:b1(()=>Fi)};var Fi=(()=>{class n extends J{_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(e){}model;update=new oe$1;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,i,r,a,l,h,I){super(I,h,a),this._ngModelWarningConfig=l,this._parent=e,this._setValidators(i),this._setAsyncValidators(r)}_setupWithForm(e,i){this.control=e,this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,di$1(e,this,i))}ngOnChanges(e){this._added||this._setUpControl(),pi(e,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}get path(){return si$1(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}ɵngControlCreate(e){super.ngControlCreate(e)}ɵngControlUpdate(e){if(this.isCustomControlBased){if(!this.control){let i=this.formDirective?.getControl(this);if(!i)return;this.control=i}super.ngControlUpdate(e)}}static ɵfac=function(i){return new(i||n)(Lt$1(P,13),Lt$1(Ie$1,10),Lt$1(lt$1,10),Lt$1(Zt,10),Lt$1(yn,8),Lt$1(qe$1,8),Lt$1(j,8))};static ɵdir=J$1({type:n,selectors:[[``,`formControlName`,``]],inputs:{name:[0,`formControlName`,`name`],isDisabled:[0,`disabled`,`isDisabled`],model:[0,`ngModel`,`model`]},outputs:{update:`ngModelChange`},standalone:!1,features:[Rc([Ei,xi]),Dt,hn$1,Hy(null)]})}return n})();var Ai=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=se$1({type:n});static ɵinj=ae({})}return n})();function Xt$1(n){return!!n&&(n.asyncValidators!==void 0||n.validators!==void 0||n.updateOn!==void 0)}var cr=(()=>{class n{useNonNullable=!1;get nonNullable(){let e=new n;return e.useNonNullable=!0,e}group(e,i=null){let r=this._reduceControls(e),a={};return Xt$1(i)?a=i:i!==null&&(a.validators=i.validator,a.asyncValidators=i.asyncValidator),new ee(r,a)}record(e,i=null){return new it$1(this._reduceControls(e),i)}control(e,i,r){let a={};return this.useNonNullable?(Xt$1(i)?a=i:(a.validators=i,a.asyncValidators=r),new xe(e,Z$1(L({},a),{nonNullable:!0}))):new xe(e,i,r)}array(e,i,r){return new rt$1(e.map(l=>this._createControl(l)),i,r)}_reduceControls(e){let i={};return Object.keys(e).forEach(r=>{i[r]=this._createControl(e[r])}),i}_createControl(e){if(e instanceof xe)return e;if(e instanceof Z)return e;if(Array.isArray(e)){let i=e[0],r=e.length>1?e[1]:null,a=e.length>2?e[2]:null;return this.control(i,r,a)}else return this.control(e)}static ɵfac=function(i){return new(i||n)};static ɵprov=R({token:n,factory:n.ɵfac})}return n})();var ur=(()=>{class n{static withConfig(e){return{ngModule:n,providers:[{provide:yn,useValue:e.warnOnNgModelWithFormControl??`always`},{provide:ft$1,useValue:e.callSetDisabledState??mt}]}}static ɵfac=function(i){return new(i||n)};static ɵmod=se$1({type:n});static ɵinj=ae({imports:[Ai]})}return n})();var _n=Symbol(`FIELD_TREE`);function fe$2(n){return typeof n==`function`&&n[_n]===!0}var Zr=new y$1(``);var ht$1=class{_box;_destroyed=new E;_resizeSubject=new E;_resizeObserver;_elementObservables=/* @__PURE__ */ new Map;constructor(t){this._box=t,typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(t){return this._elementObservables.has(t)||this._elementObservables.set(t,new I(e=>{let i=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(t,{box:this._box}),()=>{this._resizeObserver?.unobserve(t),i.unsubscribe(),this._elementObservables.delete(t)}}).pipe(ue$3(e=>e.filter(i=>i.target===t)),Pe(e=>e.length>0),s8({bufferSize:1,refCount:!0}),Le(this._destroyed))),this._elementObservables.get(t)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}};var Cn$1=(()=>{class n{_cleanupErrorListener;_observers=/* @__PURE__ */ new Map;_ngZone=p(A);constructor(){}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,i){let r=i?.box||`content-box`;return this._observers.has(r)||this._observers.set(r,new ht$1(r)),this._observers.get(r).observe(e)}static ɵfac=function(i){return new(i||n)};static ɵprov=R({token:n,factory:n.ɵfac})}return n})();var pt=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵdir=J$1({type:n,selectors:[[`mat-label`]]})}return n})();var Ii=new y$1(`MatError`);var gt$1=(()=>{class n{align=`start`;id=p(_a$2).getId(`mat-mdc-hint-`);static ɵfac=function(i){return new(i||n)};static ɵdir=J$1({type:n,selectors:[[`mat-hint`]],hostAttrs:[1,`mat-mdc-form-field-hint`,`mat-mdc-form-field-bottom-align`],hostVars:4,hostBindings:function(i,r){i&2&&(e4(`id`,r.id),U2(`align`,null),ut$1(`mat-mdc-form-field-hint-end`,r.align===`end`))},inputs:{align:`align`,id:`id`}})}return n})();var Ri=new y$1(`MatPrefix`);var Oi=new y$1(`MatSuffix`);var Fn$2=new y$1(`FloatingLabelParent`);var Sn$1=(()=>{class n{_elementRef=p(U);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=p(Cn$1);_ngZone=p(A);_parent=p(Fn$2);_resizeSubscription=new W;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return Ti(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:`border-box`}).subscribe(()=>this._handleResize())})}static ɵfac=function(i){return new(i||n)};static ɵdir=J$1({type:n,selectors:[[`label`,`matFormFieldFloatingLabel`,``]],hostAttrs:[1,`mdc-floating-label`,`mat-mdc-floating-label`],hostVars:2,hostBindings:function(i,r){i&2&&ut$1(`mdc-floating-label--float-above`,r.floating)},inputs:{floating:`floating`,monitorResize:`monitorResize`}})}return n})();function Ti(n){let t=n;if(t.offsetParent!==null)return t.scrollWidth;let e=t.cloneNode(!0);e.style.setProperty(`position`,`absolute`),e.style.setProperty(`transform`,`translate(-9999px, -9999px)`),document.documentElement.appendChild(e);let i=e.scrollWidth;return e.remove(),i}var Nn$1=`mdc-line-ripple--active`;var Te=`mdc-line-ripple--deactivating`;var Mn$1=(()=>{class n{_elementRef=p(U);_cleanupTransitionEnd;constructor(){let e=p(A),i=p(qe$1);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=i.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(Te),e.add(Nn$1)}deactivate(){this._elementRef.nativeElement.classList.add(Te)}_handleTransitionEnd=e=>{let i=this._elementRef.nativeElement.classList,r=i.contains(Te);e.propertyName===`opacity`&&r&&i.remove(Nn$1,Te)};ngOnDestroy(){this._cleanupTransitionEnd()}static ɵfac=function(i){return new(i||n)};static ɵdir=J$1({type:n,selectors:[[`div`,`matFormFieldLineRipple`,``]],hostAttrs:[1,`mdc-line-ripple`]})}return n})();var wn$1=(()=>{class n{_elementRef=p(U);_ngZone=p(A);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,i=e.querySelector(`.mdc-floating-label`);i?(e.classList.add(`mdc-notched-outline--upgraded`),typeof requestAnimationFrame==`function`&&(i.style.transitionDuration=`0s`,this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>i.style.transitionDuration=``)}))):e.classList.add(`mdc-notched-outline--no-label`)}_setNotchWidth(e){let i=this._notch.nativeElement;!this.open||!e?i.style.width=``:i.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty(`--mat-form-field-notch-max-width`,`calc(100% - ${e}px)`)}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let e=[`notch`];return Se$1({type:n,selectors:[[`div`,`matFormFieldNotchedOutline`,``]],viewQuery:function(a,l){if(a&1&&ra$1(e,5),a&2){let h;r4(h=a4())&&(l._notch=h.first)}},hostAttrs:[1,`mdc-notched-outline`],hostVars:2,hostBindings:function(a,l){a&2&&ut$1(`mdc-notched-outline--notched`,l.open)},inputs:{open:[0,`matFormFieldNotchedOutlineOpen`,`open`]},ngContentSelectors:[`*`],decls:5,vars:0,consts:[[`notch`,``],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__leading`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__notch`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__trailing`]],template:function(a,l){a&1&&(Zn$2(),yn$1(0,`div`,1),lt$2(1,`div`,2,0),ft$2(3),Et(),yn$1(4,`div`,3))},encapsulation:2})})()}return n})();var Pi=(()=>{class n{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static ɵfac=function(i){return new(i||n)};static ɵdir=J$1({type:n})}return n})();var ki=new y$1(`MatFormField`);var Li=new y$1(`MAT_FORM_FIELD_DEFAULT_OPTIONS`);var Dn$1=`fill`;var ji=`auto`;var En$1=`fixed`;var zi=`translateY(-50%)`;var An$1=(()=>{class n{_elementRef=p(U);_changeDetectorRef=p(Kn$2);_platform=p(ce$2);_idGenerator=p(_a$2);_ngZone=p(A);_defaults=p(Li,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return k2(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=bU(`iconPrefixContainer`);_textPrefixContainerSignal=bU(`textPrefixContainer`);_iconSuffixContainerSignal=bU(`iconSuffixContainer`);_textSuffixContainerSignal=bU(`textSuffixContainer`);_prefixSuffixContainers=Mn$2(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=yU(pt);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=Ml(e)}_hideRequiredMarker=!1;color=`primary`;get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||ji}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let i=e||this._defaults?.appearance||Dn$1;this._appearanceSignal.set(i)}_appearanceSignal=ve$2(Dn$1);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||En$1}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||En$1}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel=``;_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId(`mat-mdc-form-field-label-`);_hintLabelId=this._idGenerator.getId(`mat-mdc-hint-`);_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new E;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=wn$2();constructor(){let e=this._defaults,i=p(Jn$2);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),dn$1(()=>this._currentDirection=i.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-form-field-animations-enabled`)},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=fe$2(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!fe$2(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=Mn$2(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel=`always`)}_initializeControl(e){let i=this._control,r=`mat-mdc-form-field-type-`;e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),i.controlType&&this._elementRef.nativeElement.classList.add(r+i.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=i.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=i.stateChanges?.pipe(ur$1([void 0,void 0]),ue$3(()=>[this._unwrapMaybeSignal(i.errorState),i.userAriaDescribedBy]),o8(),Pe(([[a,l],[h,I]])=>a!==h||l!==I)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),i.ngControl&&i.ngControl.valueChanges&&!fe$2(i.ngField)&&(this._valueChanges=i.ngControl.valueChanges.pipe(Le(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),f1(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle(`mat-focused`,e),this._textField?.nativeElement.classList.toggle(`mdc-text-field--focused`,e)}_syncOutlineLabelOffset(){CU({earlyRead:()=>{if(this._appearanceSignal()!==`outline`)return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:`border-box`})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel===`always`}_hasOutline(){return this.appearance===`outline`}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=Mn$2(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let i=this._control?.ngField||this._control?.ngControl;if(!i)return!1;if(fe$2(i)){let r=i();return e===`valid`?r.valid():e===`dirty`?r.dirty():e===`touched`?r.touched():e===`pending`?r.pending():e===`untouched`?!r.touched():e===`pristine`?!r.dirty():e===`invalid`?!r.valid():!1}else{let r=i;return e===`valid`?r.valid:e===`dirty`?r.dirty:e===`touched`?r.touched:e===`pending`?r.pending:e===`untouched`?r.untouched:e===`pristine`?r.pristine:e===`invalid`?r.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?`error`:`hint`}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy==`string`&&e.push(...this._control.userAriaDescribedBy.split(` `)),this._getSubscriptMessageType()===`hint`){let a=this._hintChildren?this._hintChildren.find(h=>h.align===`start`):null,l=this._hintChildren?this._hintChildren.find(h=>h.align===`end`):null;a?e.push(a.id):this._hintLabel&&e.push(this._hintLabelId),l&&e.push(l.id)}else this._errorChildren&&e.push(...this._errorChildren.map(a=>a.id));let i=this._control.describedByIds,r;if(i){let a=this._describedByIds||e;r=e.concat(i.filter(l=>l&&!a.includes(l)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return[``,null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,i=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,a=this._textSuffixContainer?.nativeElement,l=e?.getBoundingClientRect().width??0,h=i?.getBoundingClientRect().width??0,I=r?.getBoundingClientRect().width??0,Pe=a?.getBoundingClientRect().width??0;return[`var(--mat-mdc-form-field-label-transform, ${zi} translateX(${`calc(${this._currentDirection===`rtl`?`-1`:`1`} * (${`${l+h}px`} + var(--mat-mdc-form-field-label-offset-x, 0px)))`}))`,l+h+I+Pe]}_writeOutlinedLabelStyles(e){if(e!==null){let[i,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=i),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let i=e.getRootNode();return i&&i!==e}return document.documentElement.contains(e)}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let e=[`iconPrefixContainer`],i=[`textPrefixContainer`],r=[`iconSuffixContainer`],a=[`textSuffixContainer`],l=[`textField`],h=[`*`,[[`mat-label`]],[[``,`matPrefix`,``],[``,`matIconPrefix`,``]],[[``,`matTextPrefix`,``]],[[``,`matTextSuffix`,``]],[[``,`matSuffix`,``],[``,`matIconSuffix`,``]],[[`mat-error`],[``,`matError`,``]],[[`mat-hint`,3,`align`,`end`]],[[`mat-hint`,`align`,`end`]]],I=[`*`,`mat-label`,`[matPrefix], [matIconPrefix]`,`[matTextPrefix]`,`[matTextSuffix]`,`[matSuffix], [matIconSuffix]`,`mat-error, [matError]`,`mat-hint:not([align='end'])`,`mat-hint[align='end']`];function Pe(s,d){s&1&&Su(0,`span`,21)}function ke(s,d){if(s&1&&(Po(0,`label`,20),ft$2(1,1),q1(2,Pe,1,0,`span`,21),Ic()),s&2){let o=wu(2);Nc(`floating`,o._shouldLabelFloat())(`monitorResize`,o._hasOutline())(`id`,o._labelId),U2(`for`,o._control.disableAutomaticLabeling?null:o._control.id),bn(2),Y1(!o.hideRequiredMarker&&o._unwrapMaybeSignal(o._control.required)?2:-1)}}function Le(s,d){if(s&1&&q1(0,ke,3,5,`label`,20),s&2){let o=wu();Y1(o._hasFloatingLabel()?0:-1)}}function vt(s,d){s&1&&Su(0,`div`,7)}function je(s,d){}function ze(s,d){if(s&1&&lu(0,je,0,0,`ng-template`,13),s&2){wu(2);let o=VM(1);Nc(`ngTemplateOutlet`,o)}}function Be(s,d){if(s&1&&(Po(0,`div`,9),q1(1,ze,1,1,null,13),Ic()),s&2){let o=wu();Nc(`matFormFieldNotchedOutlineOpen`,o._shouldLabelFloat()),bn(),Y1(o._forceDisplayInfixLabel()?-1:1)}}function In(s,d){s&1&&(Po(0,`div`,10,2),ft$2(2,2),Ic())}function Rn(s,d){s&1&&(Po(0,`div`,11,3),ft$2(2,3),Ic())}function On(s,d){}function Tn(s,d){if(s&1&&lu(0,On,0,0,`ng-template`,13),s&2){wu();let o=VM(1);Nc(`ngTemplateOutlet`,o)}}function Pn(s,d){s&1&&(Po(0,`div`,14,4),ft$2(2,4),Ic())}function kn(s,d){s&1&&(Po(0,`div`,15,5),ft$2(2,5),Ic())}function Ln(s,d){s&1&&Su(0,`div`,16)}function jn(s,d){s&1&&(Po(0,`div`,18),ft$2(1,6),Ic())}function zn(s,d){if(s&1&&(Po(0,`mat-hint`,22),i4(1),Ic()),s&2){let o=wu(2);Nc(`id`,o._hintLabelId),bn(),ia$1(o.hintLabel)}}function Bn(s,d){if(s&1&&(Po(0,`div`,19),q1(1,zn,2,2,`mat-hint`,22),ft$2(2,7),Su(3,`div`,23),ft$2(4,8),Ic()),s&2){let o=wu();bn(),Y1(o.hintLabel?1:-1)}}return Se$1({type:n,selectors:[[`mat-form-field`]],contentQueries:function(d,o,c){if(d&1&&(kc(c,o._labelChild,pt,5),xu(c,Pi,5)(c,Ri,5)(c,Oi,5)(c,Ii,5)(c,gt$1,5)),d&2){Du();let b;r4(b=a4())&&(o._formFieldControl=b.first),r4(b=a4())&&(o._prefixChildren=b),r4(b=a4())&&(o._suffixChildren=b),r4(b=a4())&&(o._errorChildren=b),r4(b=a4())&&(o._hintChildren=b)}},viewQuery:function(d,o){if(d&1&&(Lu(o._iconPrefixContainerSignal,e,5)(o._textPrefixContainerSignal,i,5)(o._iconSuffixContainerSignal,r,5)(o._textSuffixContainerSignal,a,5),ra$1(l,5)(e,5)(i,5)(r,5)(a,5)(Sn$1,5)(wn$1,5)(Mn$1,5)),d&2){Du(4);let c;r4(c=a4())&&(o._textField=c.first),r4(c=a4())&&(o._iconPrefixContainer=c.first),r4(c=a4())&&(o._textPrefixContainer=c.first),r4(c=a4())&&(o._iconSuffixContainer=c.first),r4(c=a4())&&(o._textSuffixContainer=c.first),r4(c=a4())&&(o._floatingLabel=c.first),r4(c=a4())&&(o._notchedOutline=c.first),r4(c=a4())&&(o._lineRipple=c.first)}},hostAttrs:[1,`mat-mdc-form-field`],hostVars:38,hostBindings:function(d,o){d&2&&ut$1(`mat-mdc-form-field-label-always-float`,o._shouldAlwaysFloat())(`mat-mdc-form-field-has-icon-prefix`,o._hasIconPrefix)(`mat-mdc-form-field-has-icon-suffix`,o._hasIconSuffix)(`mat-form-field-invalid`,o._unwrapMaybeSignal(o._control.errorState))(`mat-form-field-disabled`,o._unwrapMaybeSignal(o._control.disabled))(`mat-form-field-autofilled`,o._unwrapMaybeSignal(o._control.autofilled))(`mat-form-field-appearance-fill`,o.appearance==`fill`)(`mat-form-field-appearance-outline`,o.appearance==`outline`)(`mat-form-field-hide-placeholder`,o._hasFloatingLabel()&&!o._shouldLabelFloat())(`mat-primary`,o.color!==`accent`&&o.color!==`warn`)(`mat-accent`,o.color===`accent`)(`mat-warn`,o.color===`warn`)(`ng-untouched`,o._shouldForward(`untouched`))(`ng-touched`,o._shouldForward(`touched`))(`ng-pristine`,o._shouldForward(`pristine`))(`ng-dirty`,o._shouldForward(`dirty`))(`ng-valid`,o._shouldForward(`valid`))(`ng-invalid`,o._shouldForward(`invalid`))(`ng-pending`,o._shouldForward(`pending`))},inputs:{hideRequiredMarker:`hideRequiredMarker`,color:`color`,floatLabel:`floatLabel`,appearance:`appearance`,subscriptSizing:`subscriptSizing`,hintLabel:`hintLabel`},exportAs:[`matFormField`],features:[Rc([{provide:ki,useExisting:n},{provide:Fn$2,useExisting:n}])],ngContentSelectors:I,decls:18,vars:21,consts:[[`labelTemplate`,``],[`textField`,``],[`iconPrefixContainer`,``],[`textPrefixContainer`,``],[`textSuffixContainer`,``],[`iconSuffixContainer`,``],[1,`mat-mdc-text-field-wrapper`,`mdc-text-field`,3,`click`],[1,`mat-mdc-form-field-focus-overlay`],[1,`mat-mdc-form-field-flex`],[`matFormFieldNotchedOutline`,``,3,`matFormFieldNotchedOutlineOpen`],[1,`mat-mdc-form-field-icon-prefix`],[1,`mat-mdc-form-field-text-prefix`],[1,`mat-mdc-form-field-infix`],[3,`ngTemplateOutlet`],[1,`mat-mdc-form-field-text-suffix`],[1,`mat-mdc-form-field-icon-suffix`],[`matFormFieldLineRipple`,``],[`aria-atomic`,`true`,`aria-live`,`polite`,1,`mat-mdc-form-field-subscript-wrapper`,`mat-mdc-form-field-bottom-align`],[1,`mat-mdc-form-field-error-wrapper`],[1,`mat-mdc-form-field-hint-wrapper`],[`matFormFieldFloatingLabel`,``,3,`floating`,`monitorResize`,`id`],[`aria-hidden`,`true`,1,`mat-mdc-form-field-required-marker`,`mdc-floating-label--required`],[3,`id`],[1,`mat-mdc-form-field-hint-spacer`]],template:function(d,o){if(d&1&&(Zn$2(h),lu(0,Le,1,1,`ng-template`,null,0,xC),Po(2,`div`,6,1),t4(`click`,function(b){return o._control.onContainerClick(b)}),q1(4,vt,1,0,`div`,7),Po(5,`div`,8),q1(6,Be,2,2,`div`,9),q1(7,In,3,0,`div`,10),q1(8,Rn,3,0,`div`,11),Po(9,`div`,12),q1(10,Tn,1,1,null,13),ft$2(11),Ic(),q1(12,Pn,3,0,`div`,14),q1(13,kn,3,0,`div`,15),Ic(),q1(14,Ln,1,0,`div`,16),Ic(),Po(15,`div`,17),q1(16,jn,2,0,`div`,18)(17,Bn,5,1,`div`,19),Ic()),d&2){let c,b=o._unwrapMaybeSignal(o._control.disabled);bn(2),ut$1(`mdc-text-field--filled`,!o._hasOutline())(`mdc-text-field--outlined`,o._hasOutline())(`mdc-text-field--no-label`,!o._hasFloatingLabel())(`mdc-text-field--disabled`,b)(`mdc-text-field--invalid`,o._unwrapMaybeSignal(o._control.errorState)),bn(2),Y1(!o._hasOutline()&&!b?4:-1),bn(2),Y1(o._hasOutline()?6:-1),bn(),Y1(o._hasIconPrefix?7:-1),bn(),Y1(o._hasTextPrefix?8:-1),bn(2),Y1(!o._hasOutline()||o._forceDisplayInfixLabel()?10:-1),bn(2),Y1(o._hasTextSuffix?12:-1),bn(),Y1(o._hasIconSuffix?13:-1),bn(),Y1(o._hasOutline()?-1:14),bn(),ut$1(`mat-mdc-form-field-subscript-dynamic-size`,o.subscriptSizing===`dynamic`);let Gn=o._getSubscriptMessageType();bn(),Y1((c=Gn)===`error`?16:c===`hint`?17:-1)}},dependencies:[Sn$1,wn$1,CS,Mn$1,gt$1],styles:[`.mdc-text-field {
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
`],encapsulation:2})})()}return n})();var To=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=se$1({type:n});static ɵinj=ae({imports:[Kd,An$1,Tt]})}return n})();var ko=(()=>{class n{isErrorState(e,i){return!!(e&&e.invalid&&(e.touched||i&&i.submitted))}isSignalErrorState(e){if(!e)return!1;let i=e().invalid(),r=e().touched();return i&&r}static ɵfac=function(i){return new(i||n)};static ɵprov=R({token:n,factory:n.ɵfac})}return n})();var Vn$2=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(t,e,i,r,a){this._defaultMatcher=t,this._parentFormGroup=i,this._parentForm=r,this._stateChanges=a,e?k2(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let t=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==t&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(t){if(this.formField&&t?.isSignalErrorState)return t.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,i=this.ngControl?this.ngControl.control:null;return t?.isErrorState(i,e)??!1}};function yt$1(o,n){return Object.entries(o).filter(([e])=>isNaN(Number(e))).find(([,e])=>e===n)?.[0]}function vt$1(o,n){return Object.entries(o).filter(([e])=>isNaN(Number(e))).map(([e,t])=>({labelTranslateKey:`${n}.${e.toLowerCase()}`,value:t}))}function xt(o){return o!=null}var it=(()=>{class o{_animationsDisabled=wn$2();state=`unchecked`;disabled=!1;appearance=`full`;static ɵfac=function(t){return new(t||o)};static ɵcmp=Se$1({type:o,selectors:[[`mat-pseudo-checkbox`]],hostAttrs:[1,`mat-pseudo-checkbox`],hostVars:12,hostBindings:function(t,i){t&2&&ut$1(`mat-pseudo-checkbox-indeterminate`,i.state===`indeterminate`)(`mat-pseudo-checkbox-checked`,i.state===`checked`)(`mat-pseudo-checkbox-disabled`,i.disabled)(`mat-pseudo-checkbox-minimal`,i.appearance===`minimal`)(`mat-pseudo-checkbox-full`,i.appearance===`full`)(`_mat-animation-noopable`,i._animationsDisabled)},inputs:{state:`state`,disabled:`disabled`,appearance:`appearance`},decls:0,vars:0,template:function(t,i){},styles:[`.mat-pseudo-checkbox {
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
`],encapsulation:2})}return o})();var he$1=new y$1(`MAT_OPTION_PARENT_COMPONENT`);var ue$1=new y$1(`MatOptgroup`);var pe$1=class{source;isUserInput;constructor(n,e=!1){this.source=n,this.isUserInput=e}};var ne=(()=>{class o{_element=p(U);_changeDetectorRef=p(Kn$2);_parent=p(he$1,{optional:!0});group=p(ue$1,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=p(_a$2).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=ve$2(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new oe$1;_text;_stateChanges=new E;constructor(){let e=p(pt$1);e.load(v9),e.load(L4),this._signalDisableRipple=!!this._parent&&k2(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let i=this._getHostElement();typeof i.focus==`function`&&i.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!J1(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new pe$1(this,e))}static ɵfac=function(t){return new(t||o)};static ɵcmp=(function(){let e=[`text`],t=[[[`mat-icon`]],`*`],i=[`mat-icon`,`*`];function l(c,h){if(c&1&&Su(0,`mat-pseudo-checkbox`,1),c&2){let r=wu();Nc(`disabled`,r.disabled)(`state`,r.selected?`checked`:`unchecked`)}}function m(c,h){if(c&1&&Su(0,`mat-pseudo-checkbox`,3),c&2){let r=wu();Nc(`disabled`,r.disabled)}}function f(c,h){if(c&1&&(Po(0,`span`,4),i4(1),Ic()),c&2){let r=wu();bn(),Ac(`(`,r.group.label,`)`)}}return Se$1({type:o,selectors:[[`mat-option`]],viewQuery:function(h,r){if(h&1&&ra$1(e,7),h&2){let s;r4(s=a4())&&(r._text=s.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(h,r){h&1&&t4(`click`,function(){return r._selectViaInteraction()})(`keydown`,function(u){return r._handleKeydown(u)}),h&2&&(e4(`id`,r.id),U2(`aria-selected`,r.selected)(`aria-disabled`,r.disabled.toString()),ut$1(`mdc-list-item--selected`,r.selected)(`mat-mdc-option-multiple`,r.multiple)(`mat-mdc-option-active`,r.active)(`mdc-list-item--disabled`,r.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,le$1]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:i,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(h,r){h&1&&(Zn$2(t),q1(0,l,1,2,`mat-pseudo-checkbox`,1),ft$2(1),Po(2,`span`,2,0),ft$2(4,1),Ic(),q1(5,m,1,1,`mat-pseudo-checkbox`,3),q1(6,f,2,1,`span`,4),Su(7,`div`,5)),h&2&&(Y1(r.multiple?0:-1),bn(5),Y1(!r.multiple&&r.selected&&!r.hideSingleSelectionIndicator?5:-1),bn(),Y1(r.group&&r.group._inert?6:-1),bn(),Nc(`matRippleTrigger`,r._getHostElement())(`matRippleDisabled`,r.disabled||r.disableRipple))},dependencies:[it,dY],styles:[`.mat-mdc-option {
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
`],encapsulation:2})})()}return o})();function ot(o,n,e){if(e.length){let t=n.toArray(),i=e.toArray(),l=0;for(let m=0;m<o+1;m++)t[m].group&&t[m].group===i[l]&&l++;return l}return 0}function rt(o,n,e,t){return o<e?o:o+n>e+t?Math.max(0,o-t+n):e}var lt=(()=>{class o{static ɵfac=function(t){return new(t||o)};static ɵmod=se$1({type:o});static ɵinj=ae({imports:[Tt]})}return o})();var fe$1=(()=>{class o{static ɵfac=function(t){return new(t||o)};static ɵmod=se$1({type:o});static ɵinj=ae({imports:[M9,lt,ne,Tt]})}return o})();var K=class{_multiple;_emitChanges;compareWith;_selection=/* @__PURE__ */ new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new E;bulk={select:n=>this._select(n),deselect:n=>this._deselect(n),setSelection:n=>this._setSelection(n)};constructor(n=!1,e,t=!0,i){this._multiple=n,this._emitChanges=t,this.compareWith=i,e&&e.length&&(n?e.forEach(l=>this._markSelected(l)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...n){return this._select(n)}deselect(...n){return this._deselect(n)}setSelection(...n){return this._setSelection(n)}toggle(n){return this.isSelected(n)?this.deselect(n):this.select(n)}clear(n=!0){this._unmarkAll();let e=this._hasQueuedChanges();return n&&this._emitChangeEvent(),e}isSelected(n){return this._selection.has(this._getConcreteValue(n))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(n){this._multiple&&this.selected&&this._selected.sort(n)}isMultipleSelection(){return this._multiple}_select(n){this._verifyValueAssignment(n),n.forEach(t=>this._markSelected(t));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(n){this._verifyValueAssignment(n),n.forEach(t=>this._unmarkSelected(t));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(n){this._verifyValueAssignment(n);let e=this.selected,t=new Set(n.map(l=>this._getConcreteValue(l)));n.forEach(l=>this._markSelected(l)),e.filter(l=>!t.has(this._getConcreteValue(l,t))).forEach(l=>this._unmarkSelected(l));let i=this._hasQueuedChanges();return this._emitChangeEvent(),i}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(n){n=this._getConcreteValue(n),this.isSelected(n)||(this._multiple||this._unmarkAll(),this.isSelected(n)||this._selection.add(n),this._emitChanges&&this._selectedToEmit.push(n))}_unmarkSelected(n){n=this._getConcreteValue(n),this.isSelected(n)&&(this._selection.delete(n),this._emitChanges&&this._deselectedToEmit.push(n))}_unmarkAll(){this.isEmpty()||this._selection.forEach(n=>this._unmarkSelected(n))}_verifyValueAssignment(n){n.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(n,e){if(this.compareWith){e=e??this._selection;for(let t of e)if(this.compareWith(n,t))return t;return n}else return n}};var st=class{applyChanges(n,e,t,i,l){n.forEachOperation((m,f,c)=>{let h,r;if(m.previousIndex==null){let s=t(m,f,c);h=e.createEmbeddedView(s.templateRef,s.context,s.index),r=Ia$2.INSERTED}else c==null?(e.remove(f),r=Ia$2.REMOVED):(h=e.get(f),e.move(h,c),r=Ia$2.MOVED);l&&l({context:h?.context,operation:r,record:m})})}detach(){}};var gt=new y$1(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let o=p(j);return()=>Pa$2(o)}});var bt$1=new y$1(`MAT_SELECT_CONFIG`);var _t$1=new y$1(`MatSelectTrigger`);var ge$1=class{source;value;constructor(n,e){this.source=n,this.value=e}};var Vn$1=(()=>{class o{_viewportRuler=p(rr);_changeDetectorRef=p(Kn$2);_elementRef=p(U);_dir=p(Jn$2,{optional:!0});_idGenerator=p(_a$2);_renderer=p(qe$1);_parentFormField=p(ki,{optional:!0});ngControl=p(J,{self:!0,optional:!0});_liveAnnouncer=p(D_);_defaultOptions=p(bt$1,{optional:!0});_animationsDisabled=wn$2();_popoverLocation;_initialized=new E;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let i=this.panel.nativeElement,l=ot(e,this.options,this.optionGroups),m=t._getHostElement();e===0&&l===1?i.scrollTop=0:i.scrollTop=rt(m.offsetTop,m.offsetHeight,i.scrollTop,i.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new ge$1(this,e)}_scrollStrategyFactory=p(gt);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new E;_errorStateTracker;stateChanges=new E;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=ve$2(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(et.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=l1(()=>{let e=this.options;return e?e.changes.pipe(ur$1(e),u1(()=>f1(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(u1(()=>this.optionSelectionChanges))});openedChange=new oe$1;_openedStream=this.openedChange.pipe(Pe(e=>e),ue$3(()=>{}));_closedStream=this.openedChange.pipe(Pe(e=>!e),ue$3(()=>{}));selectionChange=new oe$1;valueChange=new oe$1;constructor(){let e=p(ko),t=p(Si,{optional:!0}),i=p(Di,{optional:!0}),l=p(new Yu(`tabindex`),{optional:!0}),m=p(jl,{optional:!0}),f=p(Zr,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Vn$2(e,f||this.ngControl,i,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=l==null?0:parseInt(l)||0,this._popoverLocation=m?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new K(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Le(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Le(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(ur$1(null),Le(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let i=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?i.setAttribute(`aria-labelledby`,e):i.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(jt$1(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(i),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,l=>{l.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),i=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,i=t===40||t===38||t===37||t===39,l=t===13||t===32,m=this._keyManager;if(!m.isTyping()&&l&&!J1(e)||(this.multiple||e.altKey)&&i)e.preventDefault(),this.open();else if(!this.multiple){let f=this.selected;m.onKeydown(e);let c=this.selected;c&&f!==c&&this._liveAnnouncer.announce(c.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,i=e.keyCode,l=i===40||i===38,m=t.isTyping();if(l&&e.altKey)e.preventDefault(),this.close();else if(!m&&(i===13||i===32)&&t.activeItem&&!J1(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!m&&this._multiple&&i===65&&e.ctrlKey){e.preventDefault();let f=this.options.some(c=>!c.disabled&&!c.selected);this.options.forEach(c=>{c.disabled||(f?c.select():c.deselect())})}else{let f=t.activeItemIndex;t.onKeydown(e),this._multiple&&l&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==f&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!J1(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(i=>{if(this._selectionModel.isSelected(i))return!1;try{return(i.value!=null||this.canSelectNullableOptions)&&this._compareWith(i.value,e)}catch(l){return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof Fl?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new hl(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=f1(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Le(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),f1(...this.options.map(t=>t._stateChanges)).pipe(Le(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let i=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(i!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),i!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,i)=>this.sortComparator?this.sortComparator(t,i,e):e.indexOf(t)-e.indexOf(i)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(i=>i.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=Ue$1(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||o)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],i=[[[`mat-select-trigger`]],`*`],l=[`mat-select-trigger`,`*`];function m(s,u){if(s&1&&(Po(0,`span`,4),i4(1),Ic()),s&2){let a=wu();bn(),ia$1(a.placeholder)}}function f(s,u){s&1&&ft$2(0)}function c(s,u){if(s&1&&(Po(0,`span`,11),i4(1),Ic()),s&2){let a=wu(2);bn(),ia$1(a.triggerValue)}}function h(s,u){if(s&1&&(Po(0,`span`,5),q1(1,f,1,0)(2,c,2,1,`span`,11),Ic()),s&2){let a=wu();bn(),Y1(a.customTrigger?1:2)}}function r(s,u){if(s&1){let a=FM();Po(0,`div`,12,1),t4(`keydown`,function(g){$8(a);let mt=wu();return W8(mt._handleKeydown(g))}),ft$2(2,1),Ic()}if(s&2){let a=wu();$2(a.panelClass),ut$1(`mat-select-panel-animations-enabled`,!a._animationsDisabled)(`mat-primary`,a._parentFormField?.color===`primary`)(`mat-accent`,a._parentFormField?.color===`accent`)(`mat-warn`,a._parentFormField?.color===`warn`)(`mat-undefined`,!a._parentFormField?.color),U2(`id`,a.id+`-panel`)(`aria-multiselectable`,a.multiple)(`aria-label`,a.ariaLabel||null)(`aria-labelledby`,a._getPanelAriaLabelledby())}}return Se$1({type:o,selectors:[[`mat-select`]],contentQueries:function(u,a,p){if(u&1&&xu(p,_t$1,5)(p,ne,5)(p,ue$1,5),u&2){let g;r4(g=a4())&&(a.customTrigger=g.first),r4(g=a4())&&(a.options=g),r4(g=a4())&&(a.optionGroups=g)}},viewQuery:function(u,a){if(u&1&&ra$1(e,5)(t,5)(sw,5),u&2){let p;r4(p=a4())&&(a.trigger=p.first),r4(p=a4())&&(a.panel=p.first),r4(p=a4())&&(a._overlayDir=p.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(u,a){u&1&&t4(`keydown`,function(g){return a._handleKeydown(g)})(`focus`,function(){return a._onFocus()})(`blur`,function(){return a._onBlur()}),u&2&&(U2(`id`,a.id)(`tabindex`,a.disabled?-1:a.tabIndex)(`aria-controls`,a.panelOpen?a.id+`-panel`:null)(`aria-expanded`,a.panelOpen)(`aria-label`,a.ariaLabel||null)(`aria-required`,a.required.toString())(`aria-disabled`,a.disabled.toString())(`aria-invalid`,a.errorState)(`aria-activedescendant`,a._getAriaActiveDescendant()),ut$1(`mat-mdc-select-disabled`,a.disabled)(`mat-mdc-select-invalid`,a.errorState)(`mat-mdc-select-required`,a.required)(`mat-mdc-select-empty`,a.empty)(`mat-mdc-select-multiple`,a.multiple)(`mat-select-open`,a.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,le$1],disableRipple:[2,`disableRipple`,`disableRipple`,le$1],tabIndex:[2,`tabIndex`,`tabIndex`,s=>s==null?0:ca$1(s)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,le$1],placeholder:`placeholder`,required:[2,`required`,`required`,le$1],multiple:[2,`multiple`,`multiple`,le$1],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,le$1],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,ca$1],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,le$1]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[Rc([{provide:Pi,useExisting:o},{provide:he$1,useExisting:o}]),hn$1],ngContentSelectors:l,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(u,a){if(u&1&&(Zn$2(i),Po(0,`div`,2,0),t4(`click`,function(){return a.open()}),Po(3,`div`,3),q1(4,m,2,1,`span`,4)(5,h,3,1,`span`,5),Ic(),Po(6,`div`,6)(7,`div`,7),a5(),Po(8,`svg`,8),Su(9,`path`,9),Ic()()()(),lu(10,r,3,16,`ng-template`,10),t4(`detach`,function(){return a.close()})(`backdropClick`,function(){return a.close()})(`overlayKeydown`,function(g){return a._handleOverlayKeydown(g)})),u&2){let p=VM(1);bn(3),U2(`id`,a._valueId),bn(),Y1(a.empty?4:5),bn(6),Nc(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,a._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,a._scrollStrategy)(`cdkConnectedOverlayOrigin`,a._preferredOverlayOrigin||p)(`cdkConnectedOverlayPositions`,a._positions)(`cdkConnectedOverlayWidth`,a._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,a._popoverLocation)}},dependencies:[Fl,sw],styles:[`@keyframes _mat-select-enter {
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
`],encapsulation:2})})()}return o})();var Fn$1=(()=>{class o{static ɵfac=function(t){return new(t||o)};static ɵmod=se$1({type:o});static ɵinj=ae({imports:[Hl,fe$1,Tt,Ta$2,To,fe$1]})}return o})();var zt=new y$1(`MAT_MENU_PANEL`);var Xe=(()=>{class a{_isAnchor;_elementRef=p(U);_document=p(k$1);_focusMonitor=p(K1);_parentMenu=p(zt,{optional:!0});_changeDetectorRef=p(Kn$2);role=`menuitem`;disabled=!1;disabledInteractive=!1;disableRipple=!1;_hovered=new E;_focused=new E;_highlighted=!1;_triggersSubmenu=!1;constructor(){p(pt$1).load(v9),this._parentMenu?.addItem?.(this),this._isAnchor=this._elementRef.nativeElement.tagName===`A`}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled&&!this.disabledInteractive?`-1`:`0`}_getAriaDisabled(){return this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabled(){return this.disabledInteractive||!this.disabled?null:!0}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll(`mat-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp`);for(let n=0;n<t.length;n++)t[n].remove();return e.textContent?.trim()||``}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[[[`mat-icon`],[``,`matMenuItemIcon`,``]],`*`],t=[`mat-icon, [matMenuItemIcon]`,`*`];function n(i,r){i&1&&(a5(),Po(0,`svg`,2),Su(1,`polygon`,3),Ic())}return Se$1({type:a,selectors:[[``,`mat-menu-item`,``]],hostAttrs:[1,`mat-mdc-menu-item`,`mat-focus-indicator`],hostVars:12,hostBindings:function(r,o){r&1&&t4(`click`,function(m){return o._checkDisabled(m)})(`mouseenter`,function(){return o._handleMouseEnter()}),r&2&&(U2(`role`,o.role)(`tabindex`,o._getTabIndex())(`aria-disabled`,o._getAriaDisabled())(`disabled`,o._getDisabled()),ut$1(`mat-mdc-menu-item-highlighted`,o._highlighted)(`mat-mdc-menu-item-submenu-trigger`,o._triggersSubmenu)(`mat-mdc-menu-item-disabled`,o.disabled)(`mat-mdc-menu-item-disabled-interactive`,o.disabledInteractive))},inputs:{role:`role`,disabled:[2,`disabled`,`disabled`,le$1],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,le$1],disableRipple:[2,`disableRipple`,`disableRipple`,le$1]},exportAs:[`matMenuItem`],ngContentSelectors:t,decls:5,vars:3,consts:[[1,`mat-mdc-menu-item-text`],[`matRipple`,``,1,`mat-mdc-menu-ripple`,3,`matRippleDisabled`,`matRippleTrigger`],[`viewBox`,`0 0 5 10`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-menu-submenu-icon`],[`points`,`0,0 5,5 0,10`]],template:function(r,o){r&1&&(Zn$2(e),ft$2(0),Po(1,`span`,0),ft$2(2,1),Ic(),Su(3,`div`,1),q1(4,n,2,0,`svg`,2)),r&2&&(bn(3),Nc(`matRippleDisabled`,o.disableRipple||o.disabled)(`matRippleTrigger`,o._getHostElement()),bn(),Y1(o._triggersSubmenu?4:-1))},dependencies:[dY],encapsulation:2})})()}return a})();var _a$1=new y$1(`MatMenuContent`);var ba$1=(()=>{class a{_template=p(st$2);_appRef=p(zt$1);_injector=p(j);_viewContainerRef=p(He);_document=p(k$1);_changeDetectorRef=p(Kn$2);_portal;_outlet;_attached=new E;attach(e={}){this._portal||(this._portal=new ar$1(this._template,this._viewContainerRef)),this.detach(),this._outlet||(this._outlet=new H4(this._document.createElement(`div`),this._appRef,this._injector));let t=this._template.elementRef.nativeElement;t.parentNode.insertBefore(this._outlet.outletElement,t),this._changeDetectorRef.markForCheck(),this._portal.attach(this._outlet,e),this._attached.next()}detach(){this._portal?.isAttached&&this._portal.detach()}ngOnDestroy(){this.detach(),this._outlet?.dispose()}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[`ng-template`,`matMenuContent`,``]],features:[Rc([{provide:_a$1,useExisting:a}])]})}return a})();var ri=new y$1(`mat-menu-default-options`,{providedIn:`root`,factory:()=>({overlapTrigger:!1,xPosition:`after`,yPosition:`below`,backdropClass:`cdk-overlay-transparent-backdrop`})});var At=`_mat-menu-enter`;var ft=`_mat-menu-exit`;var Ee=(()=>{class a{_elementRef=p(U);_changeDetectorRef=p(Kn$2);_injector=p(j);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=wn$2();_allItems;_directDescendantItems=new P2;_classList={};_panelAnimationState=`void`;_animationDone=new E;_isAnimating=ve$2(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;get panelClass(){return this._previousPanelClass}set panelClass(e){let t=this._previousPanelClass,n=L({},this._classList);t&&t.length&&t.split(` `).forEach(i=>{n[i]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(` `).forEach(i=>{n[i]=!0}),this._elementRef.nativeElement.className=``),this._classList=n}_previousPanelClass=``;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new oe$1;close=this.closed;panelId=p(_a$2).getId(`mat-menu-panel-`);constructor(){let e=p(ri);this.overlayPanelClass=e.overlayPanelClass||``,this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new gl(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd().skipPredicate(e=>e.disabled&&!e.disabledInteractive),this._keyManager.tabOut.subscribe(()=>this.closed.emit(`tab`)),this._directDescendantItems.changes.pipe(ur$1(this._directDescendantItems),u1(e=>f1(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState===`enter`&&t.activeItem?._hasFocus()){let n=e.toArray(),i=Math.max(0,Math.min(n.length-1,t.activeItemIndex||0));n[i]&&!n[i].disabled?t.setActiveItem(i):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(ur$1(this._directDescendantItems),u1(t=>f1(...t.map(n=>n._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,n=this._keyManager;switch(t){case 27:J1(e)||(e.preventDefault(),this.closed.emit(`keydown`));break;case 37:this.parentMenu&&this.direction===`ltr`&&this.closed.emit(`keydown`);break;case 39:this.parentMenu&&this.direction===`rtl`&&this.closed.emit(`keydown`);break;default:(t===38||t===40)&&n.setFocusOrigin(`keyboard`),n.onKeydown(e);return}}focusFirstItem(e=`program`){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=Kt$2(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let n=this._keyManager;n.setFocusOrigin(e).setFirstItemActive(),!n.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=Z$1(L({},this._classList),{"mat-menu-before":e===`before`,"mat-menu-after":e===`after`,"mat-menu-above":t===`above`,"mat-menu-below":t===`below`}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===ft;(t||e===At)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?`void`:`enter`),this._isAnimating.set(!1))}_onAnimationStart(e){(e===At||e===ft)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?`enter`:`void`,e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(ft),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?At:ft)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(ur$1(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest(`[role="menu"]`)),e}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[`*`];function t(n,i){if(n&1){let r=FM();lt$2(0,`div`,0),n4(`click`,function(){$8(r);let s=wu();return W8(s.closed.emit(`click`))})(`animationstart`,function(s){$8(r);let m=wu();return W8(m._onAnimationStart(s.animationName))})(`animationend`,function(s){$8(r);let m=wu();return W8(m._onAnimationDone(s.animationName))})(`animationcancel`,function(s){$8(r);let m=wu();return W8(m._onAnimationDone(s.animationName))}),lt$2(1,`div`,1),ft$2(2),Et()()}if(n&2){let r=wu();$2(r._classList),ut$1(`mat-menu-panel-animations-disabled`,r._animationsDisabled)(`mat-menu-panel-exit-animation`,r._panelAnimationState===`void`)(`mat-menu-panel-animating`,r._isAnimating()),e4(`id`,r.panelId),U2(`aria-label`,r.ariaLabel||null)(`aria-labelledby`,r.ariaLabelledby||null)(`aria-describedby`,r.ariaDescribedby||null)}}return Se$1({type:a,selectors:[[`mat-menu`]],contentQueries:function(i,r,o){if(i&1&&xu(o,_a$1,5)(o,Xe,5)(o,Xe,4),i&2){let s;r4(s=a4())&&(r.lazyContent=s.first),r4(s=a4())&&(r._allItems=s),r4(s=a4())&&(r.items=s)}},viewQuery:function(i,r){if(i&1&&ra$1(st$2,5),i&2){let o;r4(o=a4())&&(r.templateRef=o.first)}},hostVars:3,hostBindings:function(i,r){i&2&&U2(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null)},inputs:{backdropClass:`backdropClass`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],xPosition:`xPosition`,yPosition:`yPosition`,overlapTrigger:[2,`overlapTrigger`,`overlapTrigger`,le$1],hasBackdrop:[2,`hasBackdrop`,`hasBackdrop`,n=>n==null?null:le$1(n)],panelClass:[0,`class`,`panelClass`],classList:`classList`},outputs:{closed:`closed`,close:`close`},exportAs:[`matMenu`],features:[Rc([{provide:zt,useExisting:a}])],ngContentSelectors:e,decls:1,vars:0,consts:[[`tabindex`,`-1`,`role`,`menu`,1,`mat-mdc-menu-panel`,3,`click`,`animationstart`,`animationend`,`animationcancel`,`id`],[1,`mat-mdc-menu-content`]],template:function(i,r){i&1&&(Zn$2(),fu(0,t,3,12,`ng-template`))},styles:[`mat-menu {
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
`],encapsulation:2})})()}return a})();var oi=new y$1(`mat-menu-scroll-strategy`,{providedIn:`root`,factory:()=>{let a=p(j);return()=>Pa$2(a)}});var Oe=/* @__PURE__ */ new WeakMap;var si=(()=>{class a{_canHaveBackdrop;_element=p(U);_viewContainerRef=p(He);_menuItemInstance=p(Xe,{optional:!0,self:!0});_dir=p(Jn$2,{optional:!0});_focusMonitor=p(K1);_ngZone=p(A);_injector=p(j);_scrollStrategy=p(oi);_changeDetectorRef=p(Kn$2);_animationsDisabled=wn$2();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=W.EMPTY;_menuCloseSubscription=W.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e?(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t===`click`||t===`tab`)&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})):this._destroyMenu(),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=p(zt,{optional:!0});this._parentMaterialMenu=t instanceof Ee?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&Oe.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let n=Oe.get(t);Oe.set(t,this),n&&n!==this&&n._closeMenu();let i=this._createOverlay(t),r=i.getConfig(),o=r.positionStrategy;this._setPosition(t,o),this._canHaveBackdrop?r.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:r.hasBackdrop=t.hasBackdrop??!1,i.hasAttached()||(i.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||`program`),this._setIsMenuOpen(!0),t instanceof Ee&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(Le(t.close)).subscribe(()=>{o.withLockedPosition(!1).reapplyLastPosition(),o.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,n=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),n instanceof Ee&&this._ownsMenu(n)?(this._pendingRemoval=n._animationDone.pipe(jt$1(1)).subscribe(()=>{t.detach(),Oe.has(n)||n.lazyContent?.detach()}),n._setIsOpen(!1)):(t.detach(),n?.lazyContent?.detach()),n&&this._ownsMenu(n)&&Oe.delete(n),this.restoreFocus&&(e===`keydown`||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=Ba$2(this._injector,t),this._overlayRef.keydownEvents().subscribe(n=>{this._menu instanceof Ee&&this._menu._handleKeydown(n)})}return this._overlayRef}_getOverlayConfig(e){return new Oa$1({positionStrategy:Fa$2(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(`.mat-menu-panel, .mat-mdc-menu-panel`),backdropClass:e.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||`ltr`,disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(n=>{this._ngZone.run(()=>{let i=n.connectionPair.overlayX===`start`?`after`:`before`,r=n.connectionPair.overlayY===`top`?`below`:`above`;e.setPositionClasses(i,r)})})}_setPosition(e,t){let[n,i]=e.xPosition===`before`?[`end`,`start`]:[`start`,`end`],[r,o]=e.yPosition===`above`?[`bottom`,`top`]:[`top`,`bottom`],[s,m]=[r,o],[c,_]=[n,i],y=0;if(this._triggersSubmenu()){if(_=n=e.xPosition===`before`?`start`:`end`,i=c=n===`end`?`start`:`end`,this._parentMaterialMenu){if(this._parentInnerPadding==null){let R=this._parentMaterialMenu.items.first;this._parentInnerPadding=R?R._getHostElement().offsetTop:0}y=r===`bottom`?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(s=r===`top`?`bottom`:`top`,m=o===`top`?`bottom`:`top`);t.withPositions([{originX:n,originY:s,overlayX:c,overlayY:r,offsetY:y},{originX:i,originY:s,overlayX:_,overlayY:r,offsetY:y},{originX:n,originY:m,overlayX:c,overlayY:o,offsetY:-y},{originX:i,originY:m,overlayX:_,overlayY:o,offsetY:-y}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),n=this._parentMaterialMenu?this._parentMaterialMenu.closed:Ke(),i=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(Pe(r=>this._menuOpen&&r!==this._menuItemInstance)):Ke();return f1(e,n,i,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new ar$1(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return Oe.get(e)===this}_triggerIsAriaDisabled(){return le$1(this._element.nativeElement.getAttribute(`aria-disabled`))}static ɵfac=function(t){Qb()};static ɵdir=J$1({type:a})}return a})();var ya$1=(()=>{class a extends si{_cleanupTouchstart;_hoverSubscription=W.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new oe$1;onMenuOpen=this.menuOpened;menuClosed=new oe$1;onMenuClose=this.menuClosed;constructor(){super(!0);let e=p(qe$1);this._cleanupTouchstart=e.listen(this._element.nativeElement,`touchstart`,t=>{Ma$2(t)||(this._openedBy=`touch`)},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){ya$2(e)||(this._openedBy=e.button===0?`mouse`:void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy=`keyboard`),this.triggersSubmenu()&&(t===39&&this.dir===`ltr`||t===37&&this.dir===`rtl`)&&(this._openedBy=`keyboard`,this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!==`void`&&(this._openedBy=`mouse`,this._openMenu(!1))}))}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[``,`mat-menu-trigger-for`,``],[``,`matMenuTriggerFor`,``]],hostAttrs:[1,`mat-mdc-menu-trigger`],hostVars:3,hostBindings:function(t,n){t&1&&t4(`click`,function(r){return n._handleClick(r)})(`mousedown`,function(r){return n._handleMousedown(r)})(`keydown`,function(r){return n._handleKeydown(r)}),t&2&&U2(`aria-haspopup`,n.menu?`menu`:null)(`aria-expanded`,n.menuOpen)(`aria-controls`,n.menuOpen?n.menu?.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,`mat-menu-trigger-for`,`_deprecatedMatMenuTriggerFor`],menu:[0,`matMenuTriggerFor`,`menu`],menuData:[0,`matMenuTriggerData`,`menuData`],restoreFocus:[0,`matMenuTriggerRestoreFocus`,`restoreFocus`]},outputs:{menuOpened:`menuOpened`,onMenuOpen:`onMenuOpen`,menuClosed:`menuClosed`,onMenuClose:`onMenuClose`},exportAs:[`matMenuTrigger`],features:[Dt]})}return a})();var va$1=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=se$1({type:a});static ɵinj=ae({imports:[M9,Hl,Tt,Ta$2]})}return a})();var Bt=(()=>{class a{changes=new E;itemsPerPageLabel=`Items per page:`;nextPageLabel=`Next page`;previousPageLabel=`Previous page`;firstPageLabel=`First page`;lastPageLabel=`Last page`;getRangeLabel=(e,t,n)=>{if(n==0||t==0)return`0 of ${n}`;n=Math.max(n,0);let i=e*t,r=i<n?Math.min(i+t,n):i+t;return`${i+1} \u2013 ${r} of ${n}`};static ɵfac=function(t){return new(t||a)};static ɵprov=R({token:a,factory:a.ɵfac})}return a})();var ci=50;var di=new y$1(`MAT_PAGINATOR_DEFAULT_OPTIONS`);var Fe=(()=>{class a{_intl=p(Bt);_changeDetectorRef=p(Kn$2);_formFieldAppearance;_pageSizeLabelId=p(_a$2).getId(`mat-paginator-page-size-label-`);_intlChanges;_isInitialized=!1;_initializedStream=new nn$1(1);color;get pageIndex(){return this._pageIndex}set pageIndex(e){this._pageIndex=Math.max(e||0,0),this._changeDetectorRef.markForCheck()}_pageIndex=0;get length(){return this._length}set length(e){this._length=e||0,this._changeDetectorRef.markForCheck()}_length=0;get pageSize(){return this._pageSize}set pageSize(e){this._pageSize=Math.max(e||0,0),this._updateDisplayedPageSizeOptions()}_pageSize;get pageSizeOptions(){return this._pageSizeOptions}set pageSizeOptions(e){this._pageSizeOptions=(e||[]).map(t=>ca$1(t,0)),this._updateDisplayedPageSizeOptions()}_pageSizeOptions=[];hidePageSize=!1;showFirstLastButtons=!1;selectConfig={};disabled=!1;page=new oe$1;_displayedPageSizeOptions;initialized=this._initializedStream;constructor(){let e=this._intl,t=p(di,{optional:!0});if(this._intlChanges=e.changes.subscribe(()=>this._changeDetectorRef.markForCheck()),t){let{pageSize:n,pageSizeOptions:i,hidePageSize:r,showFirstLastButtons:o}=t;n!=null&&(this._pageSize=n),i!=null&&(this._pageSizeOptions=i),r!=null&&(this.hidePageSize=r),o!=null&&(this.showFirstLastButtons=o)}this._formFieldAppearance=t?.formFieldAppearance||`outline`}ngOnInit(){this._isInitialized=!0,this._updateDisplayedPageSizeOptions(),this._initializedStream.next()}ngOnDestroy(){this._initializedStream.complete(),this._intlChanges.unsubscribe()}nextPage(){this.hasNextPage()&&this._navigate(this.pageIndex+1)}previousPage(){this.hasPreviousPage()&&this._navigate(this.pageIndex-1)}firstPage(){this.hasPreviousPage()&&this._navigate(0)}lastPage(){this.hasNextPage()&&this._navigate(this.getNumberOfPages()-1)}hasPreviousPage(){return this.pageIndex>=1&&this.pageSize!=0}hasNextPage(){let e=this.getNumberOfPages()-1;return this.pageIndex<e&&this.pageSize!=0}getNumberOfPages(){return this.pageSize?Math.ceil(this.length/this.pageSize):0}_changePageSize(e){let t=this.pageIndex*this.pageSize,n=this.pageIndex;this.pageIndex=Math.floor(t/e)||0,this.pageSize=e,this._emitPageEvent(n)}_nextButtonsDisabled(){return this.disabled||!this.hasNextPage()}_previousButtonsDisabled(){return this.disabled||!this.hasPreviousPage()}_updateDisplayedPageSizeOptions(){this._isInitialized&&(this.pageSize||(this._pageSize=this.pageSizeOptions.length!=0?this.pageSizeOptions[0]:ci),this._displayedPageSizeOptions=this.pageSizeOptions.slice(),this._displayedPageSizeOptions.indexOf(this.pageSize)===-1&&this._displayedPageSizeOptions.push(this.pageSize),this._displayedPageSizeOptions.sort((e,t)=>e-t),this._changeDetectorRef.markForCheck())}_emitPageEvent(e){this.page.emit({previousPageIndex:e,pageIndex:this.pageIndex,pageSize:this.pageSize,length:this.length})}_navigate(e){let t=this.pageIndex;e!==t&&(this.pageIndex=e,this._emitPageEvent(t))}_buttonClicked(e,t){t||this._navigate(e)}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){function e(s,m){if(s&1&&(Po(0,`mat-option`,17),i4(1),Ic()),s&2){let c=m.$implicit;Nc(`value`,c),bn(),Ac(` `,c,` `)}}function t(s,m){if(s&1){let c=FM();Po(0,`mat-form-field`,14)(1,`mat-select`,16,0),t4(`selectionChange`,function(y){$8(c);let R=wu(2);return W8(R._changePageSize(y.value))}),Mu(3,e,2,2,`mat-option`,17,TM),Ic(),Po(5,`div`,18),t4(`click`,function(){$8(c);let y=VM(2);return W8(y.open())}),Ic()()}if(s&2){let c=wu(2);Nc(`appearance`,c._formFieldAppearance)(`color`,c.color),bn(),Nc(`value`,c.pageSize)(`disabled`,c.disabled),yu(`aria-labelledby`,c._pageSizeLabelId),Nc(`panelClass`,c.selectConfig.panelClass||``)(`disableOptionCentering`,c.selectConfig.disableOptionCentering),bn(2),Cu(c._displayedPageSizeOptions)}}function n(s,m){if(s&1&&(Po(0,`div`,15),i4(1),Ic()),s&2){let c=wu(2);bn(),ia$1(c.pageSize)}}function i(s,m){if(s&1&&(Po(0,`div`,3)(1,`div`,13),i4(2),Ic(),q1(3,t,6,7,`mat-form-field`,14),q1(4,n,2,1,`div`,15),Ic()),s&2){let c=wu();bn(),U2(`id`,c._pageSizeLabelId),bn(),Ac(` `,c._intl.itemsPerPageLabel,` `),bn(),Y1(c._displayedPageSizeOptions.length>1?3:-1),bn(),Y1(c._displayedPageSizeOptions.length<=1?4:-1)}}function r(s,m){if(s&1){let c=FM();Po(0,`button`,19),t4(`click`,function(){$8(c);let y=wu();return W8(y._buttonClicked(0,y._previousButtonsDisabled()))}),a5(),Po(1,`svg`,8),Su(2,`path`,20),Ic()()}if(s&2){let c=wu();Nc(`matTooltip`,c._intl.firstPageLabel)(`matTooltipDisabled`,c._previousButtonsDisabled())(`disabled`,c._previousButtonsDisabled())(`tabindex`,c._previousButtonsDisabled()?-1:null),U2(`aria-label`,c._intl.firstPageLabel)}}function o(s,m){if(s&1){let c=FM();Po(0,`button`,21),t4(`click`,function(){$8(c);let y=wu();return W8(y._buttonClicked(y.getNumberOfPages()-1,y._nextButtonsDisabled()))}),a5(),Po(1,`svg`,8),Su(2,`path`,22),Ic()()}if(s&2){let c=wu();Nc(`matTooltip`,c._intl.lastPageLabel)(`matTooltipDisabled`,c._nextButtonsDisabled())(`disabled`,c._nextButtonsDisabled())(`tabindex`,c._nextButtonsDisabled()?-1:null),U2(`aria-label`,c._intl.lastPageLabel)}}return Se$1({type:a,selectors:[[`mat-paginator`]],hostAttrs:[`role`,`group`,1,`mat-mdc-paginator`],inputs:{color:`color`,pageIndex:[2,`pageIndex`,`pageIndex`,ca$1],length:[2,`length`,`length`,ca$1],pageSize:[2,`pageSize`,`pageSize`,ca$1],pageSizeOptions:`pageSizeOptions`,hidePageSize:[2,`hidePageSize`,`hidePageSize`,le$1],showFirstLastButtons:[2,`showFirstLastButtons`,`showFirstLastButtons`,le$1],selectConfig:`selectConfig`,disabled:[2,`disabled`,`disabled`,le$1]},outputs:{page:`page`},exportAs:[`matPaginator`],decls:14,vars:14,consts:[[`selectRef`,``],[1,`mat-mdc-paginator-outer-container`],[1,`mat-mdc-paginator-container`],[1,`mat-mdc-paginator-page-size`],[1,`mat-mdc-paginator-range-actions`],[`aria-atomic`,`true`,`aria-live`,`polite`,`role`,`status`,1,`mat-mdc-paginator-range-label`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-first`,3,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-previous`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`viewBox`,`0 0 24 24`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-paginator-icon`],[`d`,`M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-next`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`d`,`M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-last`,3,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`aria-hidden`,`true`,1,`mat-mdc-paginator-page-size-label`],[1,`mat-mdc-paginator-page-size-select`,3,`appearance`,`color`],[1,`mat-mdc-paginator-page-size-value`],[`hideSingleSelectionIndicator`,``,3,`selectionChange`,`value`,`disabled`,`aria-labelledby`,`panelClass`,`disableOptionCentering`],[3,`value`],[1,`mat-mdc-paginator-touch-target`,3,`click`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-first`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`d`,`M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-last`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`d`,`M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z`]],template:function(m,c){m&1&&(Po(0,`div`,1)(1,`div`,2),q1(2,i,5,4,`div`,3),Po(3,`div`,4)(4,`div`,5),i4(5),Ic(),q1(6,r,3,5,`button`,6),Po(7,`button`,7),t4(`click`,function(){return c._buttonClicked(c.pageIndex-1,c._previousButtonsDisabled())}),a5(),Po(8,`svg`,8),Su(9,`path`,9),Ic()(),i5(),Po(10,`button`,10),t4(`click`,function(){return c._buttonClicked(c.pageIndex+1,c._nextButtonsDisabled())}),a5(),Po(11,`svg`,8),Su(12,`path`,11),Ic()(),q1(13,o,3,5,`button`,12),Ic()()()),m&2&&(bn(2),Y1(c.hidePageSize?-1:2),bn(3),Ac(` `,c._intl.getRangeLabel(c.pageIndex,c.pageSize,c.length),` `),bn(),Y1(c.showFirstLastButtons?6:-1),bn(),Nc(`matTooltip`,c._intl.previousPageLabel)(`matTooltipDisabled`,c._previousButtonsDisabled())(`disabled`,c._previousButtonsDisabled())(`tabindex`,c._previousButtonsDisabled()?-1:null),U2(`aria-label`,c._intl.previousPageLabel),bn(3),Nc(`matTooltip`,c._intl.nextPageLabel)(`matTooltipDisabled`,c._nextButtonsDisabled())(`disabled`,c._nextButtonsDisabled())(`tabindex`,c._nextButtonsDisabled()?-1:null),U2(`aria-label`,c._intl.nextPageLabel),bn(3),Y1(c.showFirstLastButtons?13:-1))},dependencies:[An$1,Vn$1,ne,B_,gw],styles:[`.mat-mdc-paginator {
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
`],encapsulation:2})})()}return a})();var wa$1=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=se$1({type:a});static ɵinj=ae({imports:[$Y,Fn$1,oX,Fe]})}return a})();var ui=new y$1(`MAT_PROGRESS_BAR_DEFAULT_OPTIONS`);var Da$1=(()=>{class a{_elementRef=p(U);_ngZone=p(A);_changeDetectorRef=p(Kn$2);_renderer=p(qe$1);_cleanupTransitionEnd;constructor(){let e=T_(),t=p(ui,{optional:!0});this._isNoopAnimation=e===`di-disabled`,e===`reduced-motion`&&this._elementRef.nativeElement.classList.add(`mat-progress-bar-reduced-motion`),t&&(t.color&&(this.color=this._defaultColor=t.color),this.mode=t.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor=`primary`;get value(){return this._value}set value(e){this._value=Ca$1(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=Ca$1(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new oe$1;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode=`determinate`;ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode===`buffer`?this.bufferValue:100}%`}_isIndeterminate(){return this.mode===`indeterminate`||this.mode===`query`}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains(`mdc-linear-progress__primary-bar`)||(this.mode===`determinate`||this.mode===`buffer`)&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){function e(t,n){t&1&&yn$1(0,`div`,2)}return Se$1({type:a,selectors:[[`mat-progress-bar`]],hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,`tabindex`,`-1`,1,`mat-mdc-progress-bar`,`mdc-linear-progress`],hostVars:10,hostBindings:function(n,i){n&2&&(U2(`aria-valuenow`,i._isIndeterminate()?null:i.value)(`mode`,i.mode),$2(`mat-`+i.color),ut$1(`_mat-animation-noopable`,i._isNoopAnimation)(`mdc-linear-progress--animation-ready`,!i._isNoopAnimation)(`mdc-linear-progress--indeterminate`,i._isIndeterminate()))},inputs:{color:`color`,value:[2,`value`,`value`,ca$1],bufferValue:[2,`bufferValue`,`bufferValue`,ca$1],mode:`mode`},outputs:{animationEnd:`animationEnd`},exportAs:[`matProgressBar`],decls:7,vars:5,consts:[[`aria-hidden`,`true`,1,`mdc-linear-progress__buffer`],[1,`mdc-linear-progress__buffer-bar`],[1,`mdc-linear-progress__buffer-dots`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__primary-bar`],[1,`mdc-linear-progress__bar-inner`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__secondary-bar`]],template:function(n,i){n&1&&(lt$2(0,`div`,0),yn$1(1,`div`,1),q1(2,e,1,0,`div`,2),Et(),lt$2(3,`div`,3),yn$1(4,`span`,4),Et(),lt$2(5,`div`,5),yn$1(6,`span`,4),Et()),n&2&&(bn(),aa$1(`flex-basis`,i._getBufferBarFlexBasis()),bn(),Y1(i.mode===`buffer`?2:-1),bn(),aa$1(`transform`,i._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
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
`],encapsulation:2})})()}return a})();function Ca$1(a,l=0,e=100){return Math.max(l,Math.min(e,a))}var Sa$1=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=se$1({type:a});static ɵinj=ae({imports:[Tt]})}return a})();var ce=new y$1(`CDK_TABLE`);var bt=(()=>{class a{template=p(st$2);static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[``,`cdkCellDef`,``]]})}return a})();var yt=(()=>{class a{template=p(st$2);static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[``,`cdkHeaderCellDef`,``]]})}return a})();var Ra$1=(()=>{class a{template=p(st$2);static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[``,`cdkFooterCellDef`,``]]})}return a})();var ve$1=(()=>{class a{_table=p(ce,{optional:!0});_hasStickyChanged=!1;get name(){return this._name}set name(e){this._setNameInput(e)}_name;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;get stickyEnd(){return this._stickyEnd}set stickyEnd(e){e!==this._stickyEnd&&(this._stickyEnd=e,this._hasStickyChanged=!0)}_stickyEnd=!1;cell;headerCell;footerCell;cssClassFriendlyName;_columnCssClassName;hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}_updateColumnCssClassName(){this._columnCssClassName=[`cdk-column-${this.cssClassFriendlyName}`]}_setNameInput(e){e&&(this._name=e,this.cssClassFriendlyName=e.replace(/[^a-z0-9_-]/gi,`-`),this._updateColumnCssClassName())}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[``,`cdkColumnDef`,``]],contentQueries:function(t,n,i){if(t&1&&xu(i,bt,5)(i,yt,5)(i,Ra$1,5),t&2){let r;r4(r=a4())&&(n.cell=r.first),r4(r=a4())&&(n.headerCell=r.first),r4(r=a4())&&(n.footerCell=r.first)}},inputs:{name:[0,`cdkColumnDef`,`name`],sticky:[2,`sticky`,`sticky`,le$1],stickyEnd:[2,`stickyEnd`,`stickyEnd`,le$1]}})}return a})();var _t=class{constructor(l,e){e.nativeElement.classList.add(...l._columnCssClassName)}};var Ta$1=(()=>{class a extends _t{constructor(){super(p(ve$1),p(U))}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[`cdk-header-cell`],[`th`,`cdk-header-cell`,``]],hostAttrs:[`role`,`columnheader`,1,`cdk-header-cell`],features:[Dt]})}return a})();var Ia$1=(()=>{class a extends _t{constructor(){let e=p(ve$1),t=p(U);super(e,t);let n=e._table?._getCellRole();n&&t.nativeElement.setAttribute(`role`,n)}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[`cdk-cell`],[`td`,`cdk-cell`,``]],hostAttrs:[1,`cdk-cell`],features:[Dt]})}return a})();var Ht=(()=>{class a{template=p(st$2);_differs=p($c);columns;_columnsDiffer;ngOnChanges(e){if(!this._columnsDiffer){let t=e.columns&&e.columns.currentValue||[];this._columnsDiffer=this._differs.find(t).create(),this._columnsDiffer.diff(t)}}getColumnsDiff(){return this._columnsDiffer.diff(this.columns)}extractCellTemplate(e){return this instanceof Ue?e.headerCell.template:this instanceof Vt$1?e.footerCell.template:e.cell.template}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,features:[hn$1]})}return a})();var Ue=(()=>{class a extends Ht{_table=p(ce,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵdir=J$1({type:a,selectors:[[``,`cdkHeaderRowDef`,``]],inputs:{columns:[0,`cdkHeaderRowDef`,`columns`],sticky:[2,`cdkHeaderRowDefSticky`,`sticky`,le$1]},features:[Dt,hn$1]})}return a})();var Vt$1=(()=>{class a extends Ht{_table=p(ce,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵdir=J$1({type:a,selectors:[[``,`cdkFooterRowDef`,``]],inputs:{columns:[0,`cdkFooterRowDef`,`columns`],sticky:[2,`cdkFooterRowDefSticky`,`sticky`,le$1]},features:[Dt,hn$1]})}return a})();var vt=(()=>{class a extends Ht{_table=p(ce,{optional:!0});when;static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵdir=J$1({type:a,selectors:[[``,`cdkRowDef`,``]],inputs:{columns:[0,`cdkRowDefColumns`,`columns`],when:[0,`cdkRowDefWhen`,`when`]},features:[Dt]})}return a})();var Me$1=(()=>{class a{_viewContainer=p(He);cells;context;static mostRecentCellOutlet=null;constructor(){a.mostRecentCellOutlet=this}ngOnDestroy(){a.mostRecentCellOutlet===this&&(a.mostRecentCellOutlet=null)}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[``,`cdkCellOutlet`,``]]})}return a})();var jt=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵcmp=Se$1({type:a,selectors:[[`cdk-header-row`],[`tr`,`cdk-header-row`,``]],hostAttrs:[`role`,`row`,1,`cdk-header-row`],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Tc(0,0)},dependencies:[Me$1],encapsulation:2,changeDetection:1})}return a})();var Xt=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵcmp=Se$1({type:a,selectors:[[`cdk-row`],[`tr`,`cdk-row`,``]],hostAttrs:[`role`,`row`,1,`cdk-row`],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Tc(0,0)},dependencies:[Me$1],encapsulation:2,changeDetection:1})}return a})();var wt=(()=>{class a{templateRef=p(st$2);_contentClassNames=[`cdk-no-data-row`,`cdk-row`];_cellClassNames=[`cdk-cell`,`cdk-no-data-cell`];_cellSelector=`td, cdk-cell, [cdk-cell], .cdk-cell`;static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[`ng-template`,`cdkNoDataRow`,``]]})}return a})();var xa$1=[`top`,`bottom`,`left`,`right`];var Lt=class{_isNativeHtmlTable;_stickCellCss;_isBrowser;_needsPositionStickyOnElement;direction;_positionListener;_tableInjector;_elemSizeCache=/* @__PURE__ */ new WeakMap;_resizeObserver=globalThis?.ResizeObserver?new globalThis.ResizeObserver(l=>this._updateCachedSizes(l)):null;_updatedStickyColumnsParamsToReplay=[];_stickyColumnsReplayTimeout=null;_cachedCellWidths=[];_borderCellCss;_destroyed=!1;constructor(l,e,t=!0,n=!0,i,r,o){this._isNativeHtmlTable=l,this._stickCellCss=e,this._isBrowser=t,this._needsPositionStickyOnElement=n,this.direction=i,this._positionListener=r,this._tableInjector=o,this._borderCellCss={top:`${e}-border-elem-top`,bottom:`${e}-border-elem-bottom`,left:`${e}-border-elem-left`,right:`${e}-border-elem-right`}}clearStickyPositioning(l,e){(e.includes(`left`)||e.includes(`right`))&&this._removeFromStickyColumnReplayQueue(l);let t=[];for(let n of l)n.nodeType===n.ELEMENT_NODE&&t.push(n,...Array.from(n.children));Kt$2({write:()=>{for(let n of t)this._removeStickyStyle(n,e)}},{injector:this._tableInjector})}updateStickyColumns(l,e,t,n=!0,i=!0){if(!l.length||!this._isBrowser||!(e.some(W=>W)||t.some(W=>W))){this._positionListener?.stickyColumnsUpdated({sizes:[]}),this._positionListener?.stickyEndColumnsUpdated({sizes:[]});return}let r=l[0],o=r.children.length,s=this.direction===`rtl`,m=s?`right`:`left`,c=s?`left`:`right`,_=e.lastIndexOf(!0),y=t.indexOf(!0),R,Ye,Qe;i&&this._updateStickyColumnReplayQueue({rows:[...l],stickyStartStates:[...e],stickyEndStates:[...t]}),Kt$2({earlyRead:()=>{R=this._getCellWidths(r,n),Ye=this._getStickyStartColumnPositions(R,e),Qe=this._getStickyEndColumnPositions(R,t)},write:()=>{for(let W of l)for(let j=0;j<o;j++){let Ge=W.children[j];e[j]&&this._addStickyStyle(Ge,m,Ye[j],j===_),t[j]&&this._addStickyStyle(Ge,c,Qe[j],j===y)}this._positionListener&&R.some(W=>!!W)&&(this._positionListener.stickyColumnsUpdated({sizes:_===-1?[]:R.slice(0,_+1).map((W,j)=>e[j]?W:null)}),this._positionListener.stickyEndColumnsUpdated({sizes:y===-1?[]:R.slice(y).map((W,j)=>t[j+y]?W:null).reverse()}))}},{injector:this._tableInjector})}stickRows(l,e,t){if(!this._isBrowser)return;let n=t===`bottom`?l.slice().reverse():l,i=t===`bottom`?e.slice().reverse():e,r=[],o=[],s=[];Kt$2({earlyRead:()=>{for(let m=0,c=0;m<n.length;m++){if(!i[m])continue;r[m]=c;let _=n[m];s[m]=this._isNativeHtmlTable?Array.from(_.children):[_];let y=this._retrieveElementSize(_).height;c+=y,o[m]=y}},write:()=>{let m=i.lastIndexOf(!0);for(let c=0;c<n.length;c++){if(!i[c])continue;let _=r[c],y=c===m;for(let R of s[c])this._addStickyStyle(R,t,_,y)}t===`top`?this._positionListener?.stickyHeaderRowsUpdated({sizes:o,offsets:r,elements:s}):this._positionListener?.stickyFooterRowsUpdated({sizes:o,offsets:r,elements:s})}},{injector:this._tableInjector})}updateStickyFooterContainer(l,e){this._isNativeHtmlTable&&Kt$2({write:()=>{let t=l.querySelector(`tfoot`);t&&(e.some(n=>!n)?this._removeStickyStyle(t,[`bottom`]):this._addStickyStyle(t,`bottom`,0,!1))}},{injector:this._tableInjector})}destroy(){this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._resizeObserver?.disconnect(),this._destroyed=!0}_removeStickyStyle(l,e){if(!l.classList.contains(this._stickCellCss))return;for(let n of e)l.style[n]=``,l.classList.remove(this._borderCellCss[n]);xa$1.some(n=>e.indexOf(n)===-1&&l.style[n])?l.style.zIndex=this._getCalculatedZIndex(l):(l.style.zIndex=``,this._needsPositionStickyOnElement&&(l.style.position=``),l.classList.remove(this._stickCellCss))}_addStickyStyle(l,e,t,n){l.classList.add(this._stickCellCss),n&&l.classList.add(this._borderCellCss[e]),l.style[e]=`${t}px`,l.style.zIndex=this._getCalculatedZIndex(l),this._needsPositionStickyOnElement&&(l.style.cssText+=`position: -webkit-sticky; position: sticky; `)}_getCalculatedZIndex(l){let e={top:100,bottom:10,left:1,right:1},t=0;for(let n of xa$1)l.style[n]&&(t+=e[n]);return t?`${t}`:``}_getCellWidths(l,e=!0){if(!e&&this._cachedCellWidths.length)return this._cachedCellWidths;let t=[],n=l.children;for(let i=0;i<n.length;i++){let r=n[i];t.push(this._retrieveElementSize(r).width)}return this._cachedCellWidths=t,t}_getStickyStartColumnPositions(l,e){let t=[],n=0;for(let i=0;i<l.length;i++)e[i]&&(t[i]=n,n+=l[i]);return t}_getStickyEndColumnPositions(l,e){let t=[],n=0;for(let i=l.length;i>0;i--)e[i]&&(t[i]=n,n+=l[i]);return t}_retrieveElementSize(l){let e=this._elemSizeCache.get(l);if(e)return e;let t=l.getBoundingClientRect(),n={width:t.width,height:t.height};return this._resizeObserver&&(this._elemSizeCache.set(l,n),this._resizeObserver.observe(l,{box:`border-box`})),n}_updateStickyColumnReplayQueue(l){this._removeFromStickyColumnReplayQueue(l.rows),this._stickyColumnsReplayTimeout||this._updatedStickyColumnsParamsToReplay.push(l)}_removeFromStickyColumnReplayQueue(l){let e=new Set(l);for(let t of this._updatedStickyColumnsParamsToReplay)t.rows=t.rows.filter(n=>!e.has(n));this._updatedStickyColumnsParamsToReplay=this._updatedStickyColumnsParamsToReplay.filter(t=>!!t.rows.length)}_updateCachedSizes(l){let e=!1;for(let t of l){let n=t.borderBoxSize?.length?{width:t.borderBoxSize[0].inlineSize,height:t.borderBoxSize[0].blockSize}:{width:t.contentRect.width,height:t.contentRect.height};n.width!==this._elemSizeCache.get(t.target)?.width&&gi(t.target)&&(e=!0),this._elemSizeCache.set(t.target,n)}e&&this._updatedStickyColumnsParamsToReplay.length&&(this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._stickyColumnsReplayTimeout=setTimeout(()=>{if(!this._destroyed){for(let t of this._updatedStickyColumnsParamsToReplay)this.updateStickyColumns(t.rows,t.stickyStartStates,t.stickyEndStates,!0,!1);this._updatedStickyColumnsParamsToReplay=[],this._stickyColumnsReplayTimeout=null}},0))}};function gi(a){return[`cdk-cell`,`cdk-header-cell`,`cdk-footer-cell`].some(l=>a.classList.contains(l))}function Ma$1(a){return Error(`Could not find column with id "${a}".`)}var qe=new y$1(`STICKY_POSITIONING_LISTENER`);var qt=(()=>{class a{viewContainer=p(He);elementRef=p(U);constructor(){let e=p(ce);e._rowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[``,`rowOutlet`,``]]})}return a})();var Ut=(()=>{class a{viewContainer=p(He);elementRef=p(U);constructor(){let e=p(ce);e._headerRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[``,`headerRowOutlet`,``]]})}return a})();var $t=(()=>{class a{viewContainer=p(He);elementRef=p(U);constructor(){let e=p(ce);e._footerRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[``,`footerRowOutlet`,``]]})}return a})();var Kt=(()=>{class a{viewContainer=p(He);elementRef=p(U);constructor(){let e=p(ce);e._noDataRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[``,`noDataRowOutlet`,``]]})}return a})();var Wt$1=(()=>{class a{_differs=p($c);_changeDetectorRef=p(Kn$2);_elementRef=p(U);_dir=p(Jn$2,{optional:!0});_platform=p(ce$2);_viewRepeater;_viewportRuler=p(rr);_injector=p(j);_virtualScrollViewport=p(BZ,{optional:!0,host:!0});_positionListener=p(qe,{optional:!0})||p(qe,{optional:!0,skipSelf:!0});_document=p(k$1);_data;_renderedRange;_onDestroy=new E;_renderRows;_renderChangeSubscription=null;_columnDefsByName=/* @__PURE__ */ new Map;_rowDefs;_headerRowDefs;_footerRowDefs;_dataDiffer;_defaultRowDef=null;_customColumnDefs=/* @__PURE__ */ new Set;_customRowDefs=/* @__PURE__ */ new Set;_customHeaderRowDefs=/* @__PURE__ */ new Set;_customFooterRowDefs=/* @__PURE__ */ new Set;_customNoDataRow=null;_headerRowDefChanged=!0;_footerRowDefChanged=!0;_stickyColumnStylesNeedReset=!0;_forceRecalculateCellWidths=!0;_cachedRenderRowsMap=/* @__PURE__ */ new Map;_rowDefsByView=/* @__PURE__ */ new WeakMap;_isNativeHtmlTable;_stickyStyler;stickyCssClass=`cdk-table-sticky`;needsPositionStickyOnElement=!0;_isServer;_isShowingNoDataRow=!1;_hasAllOutlets=!1;_hasInitialized=!1;_headerRowStickyUpdates=new E;_footerRowStickyUpdates=new E;_disableVirtualScrolling=!1;_getCellRole(){if(this._cellRoleInternal===void 0){let e=this._elementRef.nativeElement.getAttribute(`role`);return e===`grid`||e===`treegrid`?`gridcell`:`cell`}return this._cellRoleInternal}_cellRoleInternal=void 0;get trackBy(){return this._trackByFn}set trackBy(e){this._trackByFn=e}_trackByFn;get dataSource(){return this._dataSource}set dataSource(e){this._dataSource!==e&&(this._switchDataSource(e),this._changeDetectorRef.markForCheck())}_dataSource;_dataSourceChanges=new E;_dataStream=new E;get multiTemplateDataRows(){return this._multiTemplateDataRows}set multiTemplateDataRows(e){this._multiTemplateDataRows=e,this._rowOutlet&&this._rowOutlet.viewContainer.length&&(this._forceRenderDataRows(),this.updateStickyColumnStyles())}_multiTemplateDataRows=!1;get fixedLayout(){return this._virtualScrollEnabled()?!0:this._fixedLayout}set fixedLayout(e){this._fixedLayout=e,this._forceRecalculateCellWidths=!0,this._stickyColumnStylesNeedReset=!0}_fixedLayout=!1;recycleRows=!1;contentChanged=new oe$1;viewChange=new l2({start:0,end:Number.MAX_VALUE});_rowOutlet;_headerRowOutlet;_footerRowOutlet;_noDataRowOutlet;_contentColumnDefs;_contentRowDefs;_contentHeaderRowDefs;_contentFooterRowDefs;_noDataRow;get renderedRows(){return this._renderRows}constructor(){p(new Yu(`role`),{optional:!0})||this._elementRef.nativeElement.setAttribute(`role`,`table`),this._isServer=!this._platform.isBrowser,this._isNativeHtmlTable=this._elementRef.nativeElement.nodeName===`TABLE`,this._dataDiffer=this._differs.find([]).create((t,n)=>this.trackBy?this.trackBy(n.dataIndex,n.data):n)}ngOnInit(){this._setupStickyStyler(),this._viewportRuler.change().pipe(Le(this._onDestroy)).subscribe(()=>{this._forceRecalculateCellWidths=!0})}ngAfterContentInit(){this._viewRepeater=this.recycleRows||this._virtualScrollEnabled()?new N9:new st,this._virtualScrollEnabled()&&this._setupVirtualScrolling(this._virtualScrollViewport),this._hasInitialized=!0}ngAfterContentChecked(){this._canRender()&&this._render()}ngOnDestroy(){this._stickyStyler?.destroy(),[this._rowOutlet?.viewContainer,this._headerRowOutlet?.viewContainer,this._footerRowOutlet?.viewContainer,this._cachedRenderRowsMap,this._customColumnDefs,this._customRowDefs,this._customHeaderRowDefs,this._customFooterRowDefs,this._columnDefsByName].forEach(e=>{e?.clear()}),this._headerRowDefs=[],this._footerRowDefs=[],this._defaultRowDef=null,this._headerRowStickyUpdates.complete(),this._footerRowStickyUpdates.complete(),this._onDestroy.next(),this._onDestroy.complete(),MZ(this.dataSource)&&this.dataSource.disconnect(this)}renderRows(){this._renderRows=this._getAllRenderRows();let e=this._dataDiffer.diff(this._renderRows);if(!e){this._updateNoDataRow(),this.contentChanged.next();return}let t=this._rowOutlet.viewContainer;this._viewRepeater.applyChanges(e,t,(n,i,r)=>this._getEmbeddedViewArgs(n.item,r),n=>n.item.data,n=>{if(n.operation===Ia$2.INSERTED&&n.context){this._renderCellTemplateForItem(n.record.item.rowDef,n.context);let i=t.get(n.record.currentIndex);this._rowDefsByView.set(i,n.record.item.rowDef)}}),e.forEachIdentityChange(n=>{let i=n.currentIndex,r=t.get(i);if(this._rowDefsByView.get(r)!==n.item.rowDef){t.remove(i);let o=this._renderRow(this._rowOutlet,n.item.rowDef,i,{$implicit:n.item.data});this._rowDefsByView.set(o,n.item.rowDef)}else r.context.$implicit=n.item.data}),this._updateRowIndexContext(),this._updateNoDataRow(),this.contentChanged.next(),this.updateStickyColumnStyles()}addColumnDef(e){this._customColumnDefs.add(e)}removeColumnDef(e){this._customColumnDefs.delete(e)}addRowDef(e){this._customRowDefs.add(e)}removeRowDef(e){this._customRowDefs.delete(e)}addHeaderRowDef(e){this._customHeaderRowDefs.add(e),this._headerRowDefChanged=!0}removeHeaderRowDef(e){this._customHeaderRowDefs.delete(e),this._headerRowDefChanged=!0}addFooterRowDef(e){this._customFooterRowDefs.add(e),this._footerRowDefChanged=!0}removeFooterRowDef(e){this._customFooterRowDefs.delete(e),this._footerRowDefChanged=!0}setNoDataRow(e){this._customNoDataRow=e}updateStickyHeaderRowStyles(){let e=this._getRenderedRows(this._headerRowOutlet);if(this._isNativeHtmlTable){let n=ka$1(this._headerRowOutlet,`thead`);n&&(n.style.display=e.length?``:`none`)}let t=this._headerRowDefs.map(n=>n.sticky);this._stickyStyler.clearStickyPositioning(e,[`top`]),this._stickyStyler.stickRows(e,t,`top`),this._headerRowDefs.forEach(n=>n.resetStickyChanged())}updateStickyFooterRowStyles(){let e=this._getRenderedRows(this._footerRowOutlet);if(this._isNativeHtmlTable){let n=ka$1(this._footerRowOutlet,`tfoot`);n&&(n.style.display=e.length?``:`none`)}let t=this._footerRowDefs.map(n=>n.sticky);this._stickyStyler.clearStickyPositioning(e,[`bottom`]),this._stickyStyler.stickRows(e,t,`bottom`),this._stickyStyler.updateStickyFooterContainer(this._elementRef.nativeElement,t),this._footerRowDefs.forEach(n=>n.resetStickyChanged())}updateStickyColumnStyles(){let e=this._getRenderedRows(this._headerRowOutlet),t=this._getRenderedRows(this._rowOutlet),n=this._getRenderedRows(this._footerRowOutlet);(this._isNativeHtmlTable&&!this.fixedLayout||this._stickyColumnStylesNeedReset)&&(this._stickyStyler.clearStickyPositioning([...e,...t,...n],[`left`,`right`]),this._stickyColumnStylesNeedReset=!1),e.forEach((i,r)=>{this._addStickyColumnStyles([i],this._headerRowDefs[r])}),this._rowDefs.forEach(i=>{let r=[];for(let o=0;o<t.length;o++)this._renderRows[o].rowDef===i&&r.push(t[o]);this._addStickyColumnStyles(r,i)}),n.forEach((i,r)=>{this._addStickyColumnStyles([i],this._footerRowDefs[r])}),Array.from(this._columnDefsByName.values()).forEach(i=>i.resetStickyChanged())}stickyColumnsUpdated(e){this._positionListener?.stickyColumnsUpdated(e)}stickyEndColumnsUpdated(e){this._positionListener?.stickyEndColumnsUpdated(e)}stickyHeaderRowsUpdated(e){this._headerRowStickyUpdates.next(e),this._positionListener?.stickyHeaderRowsUpdated(e)}stickyFooterRowsUpdated(e){this._footerRowStickyUpdates.next(e),this._positionListener?.stickyFooterRowsUpdated(e)}_outletAssigned(){!this._hasAllOutlets&&this._rowOutlet&&this._headerRowOutlet&&this._footerRowOutlet&&this._noDataRowOutlet&&(this._hasAllOutlets=!0,this._canRender()&&this._render())}_canRender(){return this._hasAllOutlets&&this._hasInitialized}_render(){this._cacheRowDefs(),this._cacheColumnDefs(),!this._headerRowDefs.length&&!this._footerRowDefs.length&&this._rowDefs.length;let t=this._renderUpdatedColumns()||this._headerRowDefChanged||this._footerRowDefChanged;this._stickyColumnStylesNeedReset=this._stickyColumnStylesNeedReset||t,this._forceRecalculateCellWidths=t,this._headerRowDefChanged&&(this._forceRenderHeaderRows(),this._headerRowDefChanged=!1),this._footerRowDefChanged&&(this._forceRenderFooterRows(),this._footerRowDefChanged=!1),this.dataSource&&this._rowDefs.length>0&&!this._renderChangeSubscription?this._observeRenderChanges():this._stickyColumnStylesNeedReset&&this.updateStickyColumnStyles(),this._checkStickyStates()}_getAllRenderRows(){if(!Array.isArray(this._data)||!this._renderedRange)return[];let e=[],t=Math.min(this._data.length,this._renderedRange.end),n=this._cachedRenderRowsMap;this._cachedRenderRowsMap=/* @__PURE__ */ new Map;for(let i=this._renderedRange.start;i<t;i++){let r=this._data[i],o=this._getRenderRowsForData(r,i,n.get(r));this._cachedRenderRowsMap.has(r)||this._cachedRenderRowsMap.set(r,/* @__PURE__ */ new WeakMap);for(let s=0;s<o.length;s++){let m=o[s],c=this._cachedRenderRowsMap.get(m.data);c.has(m.rowDef)?c.get(m.rowDef).push(m):c.set(m.rowDef,[m]),e.push(m)}}return e}_getRenderRowsForData(e,t,n){return this._getRowDefs(e,t).map(r=>{let o=n&&n.has(r)?n.get(r):[];if(o.length){let s=o.shift();return s.dataIndex=t,s}else return{data:e,rowDef:r,dataIndex:t}})}_cacheColumnDefs(){this._columnDefsByName.clear(),ht(this._getOwnDefs(this._contentColumnDefs),this._customColumnDefs).forEach(t=>{this._columnDefsByName.has(t.name),this._columnDefsByName.set(t.name,t)})}_cacheRowDefs(){this._headerRowDefs=ht(this._getOwnDefs(this._contentHeaderRowDefs),this._customHeaderRowDefs),this._footerRowDefs=ht(this._getOwnDefs(this._contentFooterRowDefs),this._customFooterRowDefs),this._rowDefs=ht(this._getOwnDefs(this._contentRowDefs),this._customRowDefs);let e=this._rowDefs.filter(t=>!t.when);this._defaultRowDef=e[0]}_renderUpdatedColumns(){let e=(r,o)=>{let s=!!o.getColumnsDiff();return r||s},t=this._rowDefs.reduce(e,!1);t&&this._forceRenderDataRows();let n=this._headerRowDefs.reduce(e,!1);n&&this._forceRenderHeaderRows();let i=this._footerRowDefs.reduce(e,!1);return i&&this._forceRenderFooterRows(),t||n||i}_switchDataSource(e){this._data=[],MZ(this.dataSource)&&this.dataSource.disconnect(this),this._renderChangeSubscription&&(this._renderChangeSubscription.unsubscribe(),this._renderChangeSubscription=null),e||(this._dataDiffer&&this._dataDiffer.diff([]),this._rowOutlet&&this._rowOutlet.viewContainer.clear()),this._dataSource=e}_observeRenderChanges(){if(!this.dataSource)return;let e;MZ(this.dataSource)?e=this.dataSource.connect(this):f2(this.dataSource)?e=this.dataSource:Array.isArray(this.dataSource)&&(e=Ke(this.dataSource)),this._renderChangeSubscription=w3([e,this.viewChange]).pipe(Le(this._onDestroy)).subscribe(([t,n])=>{this._data=t||[],this._renderedRange=n,this._dataStream.next(t),this.renderRows()})}_forceRenderHeaderRows(){this._headerRowOutlet.viewContainer.length>0&&this._headerRowOutlet.viewContainer.clear(),this._headerRowDefs.forEach((e,t)=>this._renderRow(this._headerRowOutlet,e,t)),this.updateStickyHeaderRowStyles()}_forceRenderFooterRows(){this._footerRowOutlet.viewContainer.length>0&&this._footerRowOutlet.viewContainer.clear(),this._footerRowDefs.forEach((e,t)=>this._renderRow(this._footerRowOutlet,e,t)),this.updateStickyFooterRowStyles()}_addStickyColumnStyles(e,t){let n=Array.from(t?.columns||[]).map(o=>{let s=this._columnDefsByName.get(o);if(!s)throw Ma$1(o);return s}),i=n.map(o=>o.sticky),r=n.map(o=>o.stickyEnd);this._stickyStyler.updateStickyColumns(e,i,r,!this.fixedLayout||this._forceRecalculateCellWidths)}_getRenderedRows(e){let t=[];for(let n=0;n<e.viewContainer.length;n++){let i=e.viewContainer.get(n);t.push(i.rootNodes[0])}return t}_getRowDefs(e,t){if(this._rowDefs.length===1)return[this._rowDefs[0]];let n=[];if(this.multiTemplateDataRows)n=this._rowDefs.filter(i=>!i.when||i.when(t,e));else{let i=this._rowDefs.find(r=>r.when&&r.when(t,e))||this._defaultRowDef;i&&n.push(i)}return n.length,n}_getEmbeddedViewArgs(e,t){let n=e.rowDef,i={$implicit:e.data};return{templateRef:n.template,context:i,index:t}}_renderRow(e,t,n,i={}){let r=e.viewContainer.createEmbeddedView(t.template,i,n);return this._renderCellTemplateForItem(t,i),r}_renderCellTemplateForItem(e,t){for(let n of this._getCellTemplates(e))Me$1.mostRecentCellOutlet&&Me$1.mostRecentCellOutlet._viewContainer.createEmbeddedView(n,t);this._changeDetectorRef.markForCheck()}_updateRowIndexContext(){let e=this._rowOutlet.viewContainer;for(let t=0,n=e.length;t<n;t++){let r=e.get(t).context;r.count=n,r.first=t===0,r.last=t===n-1,r.even=t%2===0,r.odd=!r.even,this.multiTemplateDataRows?(r.dataIndex=this._renderRows[t].dataIndex,r.renderIndex=t):r.index=this._renderRows[t].dataIndex}}_getCellTemplates(e){return!e||!e.columns?[]:Array.from(e.columns,t=>{let n=this._columnDefsByName.get(t);if(!n)throw Ma$1(t);return e.extractCellTemplate(n)})}_forceRenderDataRows(){this._dataDiffer.diff([]),this._rowOutlet.viewContainer.clear(),this.renderRows()}_checkStickyStates(){let e=(t,n)=>t||n.hasStickyChanged();this._headerRowDefs.reduce(e,!1)&&this.updateStickyHeaderRowStyles(),this._footerRowDefs.reduce(e,!1)&&this.updateStickyFooterRowStyles(),Array.from(this._columnDefsByName.values()).reduce(e,!1)&&(this._stickyColumnStylesNeedReset=!0,this.updateStickyColumnStyles())}_setupStickyStyler(){let e=this._dir?this._dir.value:`ltr`,t=this._injector;this._stickyStyler=new Lt(this._isNativeHtmlTable,this.stickyCssClass,this._platform.isBrowser,this.needsPositionStickyOnElement,e,this,t),(this._dir?this._dir.change:Ke()).pipe(Le(this._onDestroy)).subscribe(n=>{this._stickyStyler.direction=n,this.updateStickyColumnStyles()})}_setupVirtualScrolling(e){let t=typeof requestAnimationFrame<`u`?n8:t8;this.viewChange.next({start:0,end:0}),e.renderedRangeStream.pipe(_i$2(0,t),Le(this._onDestroy)).subscribe(this.viewChange),e.attach({dataStream:this._dataStream,measureRangeSize:(n,i)=>this._measureRangeSize(n,i)}),w3([e.renderedContentOffset,this._headerRowStickyUpdates]).pipe(Le(this._onDestroy)).subscribe(([n,i])=>{if(!(!i.sizes||!i.offsets||!i.elements))for(let r=0;r<i.elements.length;r++){let o=i.elements[r];if(o){let s=i.offsets[r],m=n!==0?Math.max(n-s,s):-s;for(let c of o)c.style.top=`${-m}px`}}}),w3([e.renderedContentOffset,this._footerRowStickyUpdates]).pipe(Le(this._onDestroy)).subscribe(([n,i])=>{if(!(!i.sizes||!i.offsets||!i.elements))for(let r=0;r<i.elements.length;r++){let o=i.elements[r];if(o)for(let s of o)s.style.bottom=`${n+i.offsets[r]}px`}})}_getOwnDefs(e){return e.filter(t=>!t._table||t._table===this)}_updateNoDataRow(){let e=this._customNoDataRow||this._noDataRow;if(!e)return;let t=this._rowOutlet.viewContainer.length===0;if(t===this._isShowingNoDataRow)return;let n=this._noDataRowOutlet.viewContainer;if(t){let i=n.createEmbeddedView(e.templateRef),r=i.rootNodes[0];if(i.rootNodes.length===1&&r?.nodeType===this._document.ELEMENT_NODE){r.setAttribute(`role`,`row`),r.classList.add(...e._contentClassNames);let o=r.querySelectorAll(e._cellSelector);for(let s=0;s<o.length;s++)o[s].classList.add(...e._cellClassNames)}}else n.clear();this._isShowingNoDataRow=t,this._changeDetectorRef.markForCheck()}_measureRangeSize(e,t){if(e.start>=e.end||t!==`vertical`)return 0;let n=this.viewChange.value,i=this._rowOutlet.viewContainer;e.start<n.start||(e.end,n.end);let r=e.start-n.start,o=e.end-e.start,s,m;for(let y=0;y<o;y++){let R=i.get(y+r);if(R&&R.rootNodes.length){s=m=R.rootNodes[0];break}}for(let y=o-1;y>-1;y--){let R=i.get(y+r);if(R&&R.rootNodes.length){m=R.rootNodes[R.rootNodes.length-1];break}}let c=s?.getBoundingClientRect?.(),_=m?.getBoundingClientRect?.();return c&&_?_.bottom-c.top:0}_virtualScrollEnabled(){return!this._disableVirtualScrolling&&this._virtualScrollViewport!=null}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[[[`caption`]],[[`colgroup`],[`col`]],`*`],t=[`caption`,`colgroup, col`,`*`];function n(o,s){o&1&&ft$2(0,2)}function i(o,s){o&1&&(Po(0,`thead`,0),Tc(1,1),Ic(),Po(2,`tbody`,0),Tc(3,2)(4,3),Ic(),Po(5,`tfoot`,0),Tc(6,4),Ic())}function r(o,s){o&1&&Tc(0,1)(1,2)(2,3)(3,4)}return Se$1({type:a,selectors:[[`cdk-table`],[`table`,`cdk-table`,``]],contentQueries:function(s,m,c){if(s&1&&xu(c,wt,5)(c,ve$1,5)(c,vt,5)(c,Ue,5)(c,Vt$1,5),s&2){let _;r4(_=a4())&&(m._noDataRow=_.first),r4(_=a4())&&(m._contentColumnDefs=_),r4(_=a4())&&(m._contentRowDefs=_),r4(_=a4())&&(m._contentHeaderRowDefs=_),r4(_=a4())&&(m._contentFooterRowDefs=_)}},hostAttrs:[1,`cdk-table`],hostVars:2,hostBindings:function(s,m){s&2&&ut$1(`cdk-table-fixed-layout`,m.fixedLayout)},inputs:{trackBy:`trackBy`,dataSource:`dataSource`,multiTemplateDataRows:[2,`multiTemplateDataRows`,`multiTemplateDataRows`,le$1],fixedLayout:[2,`fixedLayout`,`fixedLayout`,le$1],recycleRows:[2,`recycleRows`,`recycleRows`,le$1]},outputs:{contentChanged:`contentChanged`},exportAs:[`cdkTable`],features:[Rc([{provide:ce,useExisting:a},{provide:qe,useValue:null}])],ngContentSelectors:t,decls:5,vars:2,consts:[[`role`,`rowgroup`],[`headerRowOutlet`,``],[`rowOutlet`,``],[`noDataRowOutlet`,``],[`footerRowOutlet`,``]],template:function(s,m){s&1&&(Zn$2(e),ft$2(0),ft$2(1,1),q1(2,n,1,0),q1(3,i,7,0)(4,r,4,0)),s&2&&(bn(2),Y1(m._isServer?2:-1),bn(),Y1(m._isNativeHtmlTable?3:4))},dependencies:[Ut,qt,Kt,$t],styles:[`.cdk-table-fixed-layout {
  table-layout: fixed;
}
`],encapsulation:2,changeDetection:1})})()}return a})();function ht(a,l){return a.concat(Array.from(l))}function ka$1(a,l){let e=l.toUpperCase(),t=a.viewContainer.element.nativeElement;for(;t;){let n=t.nodeType===1?t.nodeName:null;if(n===e)return t;if(n===`TABLE`)break;t=t.parentNode}return null}var Oa=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=se$1({type:a});static ɵinj=ae({imports:[kl]})}return a})();var Ea$1=new y$1(`MAT_SORT_DEFAULT_OPTIONS`);var Ae=(()=>{class a{_defaultOptions;_initializedStream=new nn$1(1);sortables=/* @__PURE__ */ new Map;_stateChanges=new E;active;start=`asc`;get direction(){return this._direction}set direction(e){this._direction=e}_direction=``;disableClear;disabled=!1;sortChange=new oe$1;initialized=this._initializedStream;constructor(e){this._defaultOptions=e}register(e){this.sortables.set(e.id,e)}deregister(e){this.sortables.delete(e.id)}sort(e){this.active!=e.id?(this.active=e.id,this.direction=e.start?e.start:this.start):this.direction=this.getNextSortDirection(e),this.sortChange.emit({active:this.active,direction:this.direction})}getNextSortDirection(e){if(!e)return``;let t=e?.disableClear??this.disableClear??!!this._defaultOptions?.disableClear,n=fi(e.start||this.start,t),i=n.indexOf(this.direction)+1;return i>=n.length&&(i=0),n[i]}ngOnInit(){this._initializedStream.next()}ngOnChanges(){this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete(),this._initializedStream.complete()}static ɵfac=function(t){return new(t||a)(Lt$1(Ea$1,8))};static ɵdir=J$1({type:a,selectors:[[``,`matSort`,``]],hostAttrs:[1,`mat-sort`],inputs:{active:[0,`matSortActive`,`active`],start:[0,`matSortStart`,`start`],direction:[0,`matSortDirection`,`direction`],disableClear:[2,`matSortDisableClear`,`disableClear`,le$1],disabled:[2,`matSortDisabled`,`disabled`,le$1]},outputs:{sortChange:`matSortChange`},exportAs:[`matSort`],features:[hn$1]})}return a})();function fi(a,l){let e=[`asc`,`desc`];return a==`desc`&&e.reverse(),l||e.push(``),e}var Na$1=(()=>{class a{_sort=p(Ae,{optional:!0});_columnDef=p(ve$1,{optional:!0});_changeDetectorRef=p(Kn$2);_focusMonitor=p(K1);_elementRef=p(U);_ariaDescriber=p(c9,{optional:!0});_renderChanges;_animationsDisabled=wn$2();_recentlyCleared=ve$2(null);_sortButton;id;arrowPosition=`after`;start;disabled=!1;get sortActionDescription(){return this._sortActionDescription}set sortActionDescription(e){this._updateSortActionDescription(e)}_sortActionDescription=`Sort`;disableClear;constructor(){p(pt$1).load(v9);let e=p(Ea$1,{optional:!0});this._sort,e?.arrowPosition&&(this.arrowPosition=e?.arrowPosition)}ngOnInit(){!this.id&&this._columnDef&&(this.id=this._columnDef.name),this._sort.register(this),this._renderChanges=f1(this._sort._stateChanges,this._sort.sortChange).subscribe(()=>this._changeDetectorRef.markForCheck()),this._sortButton=this._elementRef.nativeElement.querySelector(`.mat-sort-header-container`),this._updateSortActionDescription(this._sortActionDescription)}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(()=>{Promise.resolve().then(()=>this._recentlyCleared.set(null))})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._sort.deregister(this),this._renderChanges?.unsubscribe(),this._sortButton&&this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription)}_toggleOnInteraction(){if(!this._isDisabled()){let e=this._isSorted(),t=this._sort.direction;this._sort.sort(this),this._recentlyCleared.set(e&&!this._isSorted()?t:null)}}_handleKeydown(e){(e.keyCode===32||e.keyCode===13)&&(e.preventDefault(),this._toggleOnInteraction())}_isSorted(){return this._sort.active==this.id&&(this._sort.direction===`asc`||this._sort.direction===`desc`)}_isDisabled(){return this._sort.disabled||this.disabled}_getAriaSortAttribute(){return this._isSorted()?this._sort.direction==`asc`?`ascending`:`descending`:`none`}_renderArrow(){return!this._isDisabled()||this._isSorted()}_updateSortActionDescription(e){this._sortButton&&(this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription),this._ariaDescriber?.describe(this._sortButton,e)),this._sortActionDescription=e}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[`*`,[[``,`matSortHeaderIcon`,``]]],t=[`*`,`[matSortHeaderIcon]`];function n(r,o){r&1&&(a5(),lt$2(0,`svg`,3),yn$1(1,`path`,4),Et())}function i(r,o){r&1&&(lt$2(0,`div`,2),ft$2(1,1,null,n,2,0),Et())}return Se$1({type:a,selectors:[[``,`mat-sort-header`,``]],hostAttrs:[1,`mat-sort-header`],hostVars:3,hostBindings:function(o,s){o&1&&t4(`click`,function(){return s._toggleOnInteraction()})(`keydown`,function(c){return s._handleKeydown(c)})(`mouseleave`,function(){return s._recentlyCleared.set(null)}),o&2&&(U2(`aria-sort`,s._getAriaSortAttribute()),ut$1(`mat-sort-header-disabled`,s._isDisabled()))},inputs:{id:[0,`mat-sort-header`,`id`],arrowPosition:`arrowPosition`,start:`start`,disabled:[2,`disabled`,`disabled`,le$1],sortActionDescription:`sortActionDescription`,disableClear:[2,`disableClear`,`disableClear`,le$1]},exportAs:[`matSortHeader`],ngContentSelectors:t,decls:4,vars:17,consts:[[1,`mat-sort-header-container`,`mat-focus-indicator`],[1,`mat-sort-header-content`],[1,`mat-sort-header-arrow`],[`viewBox`,`0 -960 960 960`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M440-240v-368L296-464l-56-56 240-240 240 240-56 56-144-144v368h-80Z`]],template:function(o,s){o&1&&(Zn$2(e),lt$2(0,`div`,0)(1,`div`,1),ft$2(2),Et(),q1(3,i,3,0,`div`,2),Et()),o&2&&(ut$1(`mat-sort-header-sorted`,s._isSorted())(`mat-sort-header-position-before`,s.arrowPosition===`before`)(`mat-sort-header-descending`,s._sort.direction===`desc`)(`mat-sort-header-ascending`,s._sort.direction===`asc`)(`mat-sort-header-recently-cleared-ascending`,s._recentlyCleared()===`asc`)(`mat-sort-header-recently-cleared-descending`,s._recentlyCleared()===`desc`)(`mat-sort-header-animations-disabled`,s._animationsDisabled),U2(`tabindex`,s._isDisabled()?null:0)(`role`,s._isDisabled()?null:`button`),bn(3),Y1(s._renderArrow()?3:-1))},styles:[`.mat-sort-header {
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
`],encapsulation:2})})()}return a})();var Pa$1=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=se$1({type:a});static ɵinj=ae({imports:[Tt]})}return a})();var Fa$1=(()=>{class a extends Wt$1{stickyCssClass=`mat-mdc-table-sticky`;needsPositionStickyOnElement=!1;static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵcmp=(function(){let e=[[[`caption`]],[[`colgroup`],[`col`]],`*`],t=[`caption`,`colgroup, col`,`*`];function n(o,s){o&1&&ft$2(0,2)}function i(o,s){o&1&&(Po(0,`thead`,0),Tc(1,1),Ic(),Po(2,`tbody`,2),Tc(3,3)(4,4),Ic(),Po(5,`tfoot`,0),Tc(6,5),Ic())}function r(o,s){o&1&&Tc(0,1)(1,3)(2,4)(3,5)}return Se$1({type:a,selectors:[[`mat-table`],[`table`,`mat-table`,``]],hostAttrs:[1,`mat-mdc-table`,`mdc-data-table__table`],hostVars:2,hostBindings:function(s,m){s&2&&ut$1(`mat-table-fixed-layout`,m.fixedLayout)},exportAs:[`matTable`],features:[Rc([{provide:Wt$1,useExisting:a},{provide:ce,useExisting:a},{provide:qe,useValue:null}]),Dt],ngContentSelectors:t,decls:5,vars:2,consts:[[`role`,`rowgroup`],[`headerRowOutlet`,``],[`role`,`rowgroup`,1,`mdc-data-table__content`],[`rowOutlet`,``],[`noDataRowOutlet`,``],[`footerRowOutlet`,``]],template:function(s,m){s&1&&(Zn$2(e),ft$2(0),ft$2(1,1),q1(2,n,1,0),q1(3,i,7,0)(4,r,4,0)),s&2&&(bn(2),Y1(m._isServer?2:-1),bn(),Y1(m._isNativeHtmlTable?3:4))},dependencies:[Ut,qt,Kt,$t],styles:[`.mat-mdc-table-sticky {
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
`],encapsulation:2,changeDetection:1})})()}return a})();var Aa$1=(()=>{class a extends bt{static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵdir=J$1({type:a,selectors:[[``,`matCellDef`,``]],features:[Rc([{provide:bt,useExisting:a}]),Dt]})}return a})();var za$1=(()=>{class a extends yt{static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵdir=J$1({type:a,selectors:[[``,`matHeaderCellDef`,``]],features:[Rc([{provide:yt,useExisting:a}]),Dt]})}return a})();var Ba$1=(()=>{class a extends ve$1{get name(){return this._name}set name(e){this._setNameInput(e)}_updateColumnCssClassName(){super._updateColumnCssClassName(),this._columnCssClassName.push(`mat-column-${this.cssClassFriendlyName}`)}static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵdir=J$1({type:a,selectors:[[``,`matColumnDef`,``]],inputs:{name:[0,`matColumnDef`,`name`]},features:[Rc([{provide:ve$1,useExisting:a}]),Dt]})}return a})();var La$1=(()=>{class a extends Ta$1{static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵdir=J$1({type:a,selectors:[[`mat-header-cell`],[`th`,`mat-header-cell`,``]],hostAttrs:[`role`,`columnheader`,1,`mat-mdc-header-cell`,`mdc-data-table__header-cell`],features:[Dt]})}return a})();var Ha=(()=>{class a extends Ia$1{static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵdir=J$1({type:a,selectors:[[`mat-cell`],[`td`,`mat-cell`,``]],hostAttrs:[1,`mat-mdc-cell`,`mdc-data-table__cell`],features:[Dt]})}return a})();var Va=(()=>{class a extends Ue{static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵdir=J$1({type:a,selectors:[[``,`matHeaderRowDef`,``]],inputs:{columns:[0,`matHeaderRowDef`,`columns`],sticky:[2,`matHeaderRowDefSticky`,`sticky`,le$1]},features:[Rc([{provide:Ue,useExisting:a}]),Dt]})}return a})();var ja=(()=>{class a extends vt{static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵdir=J$1({type:a,selectors:[[``,`matRowDef`,``]],inputs:{columns:[0,`matRowDefColumns`,`columns`],when:[0,`matRowDefWhen`,`when`]},features:[Rc([{provide:vt,useExisting:a}]),Dt]})}return a})();var Xa=(()=>{class a extends jt{static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵcmp=Se$1({type:a,selectors:[[`mat-header-row`],[`tr`,`mat-header-row`,``]],hostAttrs:[`role`,`row`,1,`mat-mdc-header-row`,`mdc-data-table__header-row`],exportAs:[`matHeaderRow`],features:[Rc([{provide:jt,useExisting:a}]),Dt],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Tc(0,0)},dependencies:[Me$1],encapsulation:2,changeDetection:1})}return a})();var qa=(()=>{class a extends Xt{static ɵfac=(()=>{let e;return function(n){return(e||(e=Yt$1(a)))(n||a)}})();static ɵcmp=Se$1({type:a,selectors:[[`mat-row`],[`tr`,`mat-row`,``]],hostAttrs:[`role`,`row`,1,`mat-mdc-row`,`mdc-data-table__row`],exportAs:[`matRow`],features:[Rc([{provide:Xt,useExisting:a}]),Dt],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Tc(0,0)},dependencies:[Me$1],encapsulation:2,changeDetection:1})}return a})();var Ua=(()=>{class a extends wt{_cellSelector=`td, mat-cell, [mat-cell], .mat-cell`;constructor(){super(),this._contentClassNames.push(`mat-mdc-no-data-row`,`mat-mdc-row`,`mdc-data-table__row`),this._cellClassNames.push(`mat-mdc-cell`,`mdc-data-table__cell`,`mat-no-data-cell`)}static ɵfac=function(t){return new(t||a)};static ɵdir=J$1({type:a,selectors:[[`ng-template`,`matNoDataRow`,``]],features:[Rc([{provide:wt,useExisting:a}]),Dt]})}return a})();var $a=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=se$1({type:a});static ɵinj=ae({imports:[Oa,Tt]})}return a})();var _i=9007199254740991;var $e=class extends E9{_data;_renderData=new l2([]);_filter=new l2(``);_internalPageChanges=new E;_renderChangesSubscription=null;filteredData;get data(){return this._data.value}set data(l){l=Array.isArray(l)?l:[],this._data.next(l),this._renderChangesSubscription||this._filterData(l)}get filter(){return this._filter.value}set filter(l){this._filter.next(l),this._renderChangesSubscription||this._filterData(this.data)}get sort(){return this._sort}set sort(l){this._sort=l,this._updateChangeSubscription()}_sort;get paginator(){return this._paginator}set paginator(l){this._paginator=l,this._updateChangeSubscription()}_paginator;sortingDataAccessor=(l,e)=>{let t=l[e];if(Bd(t)){let n=Number(t);return n<_i?n:t}return t};sortData=(l,e)=>{let t=e.active,n=e.direction;return!t||n==``?l:l.sort((i,r)=>{let o=this.sortingDataAccessor(i,t),s=this.sortingDataAccessor(r,t),m=typeof o,c=typeof s;m!==c&&(m===`number`&&(o+=``),c===`number`&&(s+=``));let _=0;return o!=null&&s!=null?o>s?_=1:o<s&&(_=-1):o!=null?_=1:s!=null&&(_=-1),_*(n==`asc`?1:-1)})};filterPredicate=(l,e)=>{let t=e.trim().toLowerCase();return Object.values(l).some(n=>`${n}`.toLowerCase().includes(t))};constructor(l=[]){super(),this._data=new l2(l),this._updateChangeSubscription()}_updateChangeSubscription(){let l=this._sort?f1(this._sort.sortChange,this._sort.initialized):Ke(null),e=this._paginator?f1(this._paginator.page,this._internalPageChanges,this._paginator.initialized):Ke(null),t=this._data,n=w3([t,this._filter]).pipe(ue$3(([o])=>this._filterData(o))),i=w3([n,l]).pipe(ue$3(([o])=>this._orderData(o))),r=w3([i,e]).pipe(ue$3(([o])=>this._pageData(o)));this._renderChangesSubscription?.unsubscribe(),this._renderChangesSubscription=r.subscribe(o=>this._renderData.next(o))}_filterData(l){return this.filteredData=this.filter==null||this.filter===``?l:l.filter(e=>this.filterPredicate(e,this.filter)),this.paginator&&this._updatePaginator(this.filteredData.length),this.filteredData}_orderData(l){return this.sort?this.sortData(l.slice(),this.sort):l}_pageData(l){if(!this.paginator)return l;let e=this.paginator.pageIndex*this.paginator.pageSize;return l.slice(e,e+this.paginator.pageSize)}_updatePaginator(l){Promise.resolve().then(()=>{let e=this.paginator;if(e&&(e.length=l,e.pageIndex>0)){let t=Math.ceil(e.length/e.pageSize)-1||0,n=Math.min(e.pageIndex,t);n!==e.pageIndex&&(e.pageIndex=n,this._internalPageChanges.next())}})}connect(){return this._renderChangesSubscription||this._updateChangeSubscription(),this._renderData}disconnect(){this._renderChangesSubscription?.unsubscribe(),this._renderChangesSubscription=null}};var Ka=class Yt{constructor(){this.column=W2.required({alias:`bpaCell`}),this.template=p(st$2)}static{this.ɵfac=function(t){return new(t||Yt)}}static{this.ɵdir=J$1({type:Yt,selectors:[[`ng-template`,`bpaCell`,``]],inputs:{column:[1,`bpaCell`,`column`]}})}};var Wa=class Ke{constructor(){this.localeId=p(ta),this.datePipe=new zS(this.localeId,null,p(xd,{optional:!0}))}transform(e,t,n){if(t&&!this.localeId.startsWith(t))try{return this.datePipe.transform(e,n,void 0,t)}catch(i){}return this.datePipe.transform(e,n)}static{this.ɵfac=function(t){return new(t||Ke)}}static{this.ɵpipe=Yn$2({name:`localizedDate`,type:Ke,pure:!0})}static{this.ɵprov=P$1({token:Ke,factory:Ke.ɵfac})}};var We=(function(a){return a[a.Unknown=-1]=`Unknown`,a[a.Date=0]=`Date`,a[a.Enum=1]=`Enum`,a[a.Number=2]=`Number`,a})(We||{});var yi=class Qt{constructor(){this.columns=W2.required(),this.dataset=W2([]),this.translateKey=W2(`core.components.table.`),this.sortable=W2(!0),this.paging=W2(!0),this.displayedColumns=W2([]),this.columnConfig=W2(),this.deleteIcon=W2(`skull-crossbones`),this.editIcon=W2(`address-card`),this.edit=W2(!1),this.delete=W2(!1),this.rowClickedObserved=W2(!1),this.progress=W2(!1),this.loading=W2(!0),this.pageSizeOptions=W2([10,20,50]),this.rowActions=W2([]),this.cellTemplates=W2({}),this.defaultSort=W2(),this.filter=W2(``),this.deleteEvent=vU(),this.editEvent=vU(),this.rowClicked=vU(),this.paginator=bU(Fe),this.sort=bU(Ae),this.translate=p(zl),this.datePipe=p(Wa),this.dataSource=new $e,p(XD).addIcons(AX,PX,kX),f1(this.translate.onLangChange,this.translate.onTranslationChange,this.translate.onFallbackLangChange).pipe(xn$1()).subscribe(()=>this.dataSource.filter=this.getFilter())}ngOnChanges(){this.dataSource=new $e(this.dataset());let e=this.sort();e&&(this.dataSource.sort=e),this.dataSource.sortData=(n,i)=>this.sortData(n,i),this.dataSource.filterPredicate=(n,i)=>this.columns().some(r=>this.getText(n,r).toLowerCase().includes(i)),this.dataSource.filter=this.getFilter();let t=this.paginator();t&&(this.dataSource.paginator=t)}ngAfterViewInit(){let e=this.sort();e&&(this.dataSource.sort=e);let t=this.paginator();t&&(this.dataSource.paginator=t)}deleteAction(e){this.deleteEvent.emit(e)}editAction(e){this.editEvent.emit(e)}getFilter(){return this.filter().trim().toLowerCase()}getRowActions(e){return this.rowActions().filter(t=>t.visible?.(e)??!0)}getText(e,t){let n=this.columnConfig()?.[t],i=this.getValue(e,t);if(i==null)return``;switch(n?.type){case We.Date:return this.datePipe.transform(i,this.translate.currentLang(),n.format)??``;case We.Enum:{let r=yt$1(n.args??{},i)??``;return this.translate.instant(`${this.translateKey()}${t}.${r}`.toLowerCase())}}return String(i)}getValue(e,t){let n=this.columnConfig()?.[t]?.getter;return n?n(e):e[t]}sortData(e,{active:t,direction:n}){if(!t||!n)return e;let i=this.getCollator(),r=(s,m)=>s===null||m===null?+(s!==null)-+(m!==null):typeof s==`number`&&typeof m==`number`?s-m:i.compare(String(s),String(m)),o=n===`asc`?1:-1;return e.sort((s,m)=>o*r(this.getSortValue(s,t),this.getSortValue(m,t)))}getCollator(){try{return new Intl.Collator(this.translate.currentLang()??void 0,{numeric:!0})}catch(e){return new Intl.Collator(void 0,{numeric:!0})}}getSortValue(e,t){let n=this.columnConfig()?.[t],i=this.getValue(e,t);if(i==null)return null;switch(n?.type){case We.Number:return Number(i);case We.Date:return new Date(i).getTime()}return i instanceof Date?i.getTime():typeof i==`number`?i:String(i)}static{this.ɵfac=function(t){return new(t||Qt)}}static{this.ɵcmp=(function(){let e=()=>[`loading`],t=u=>({$implicit:u}),n=u=>({element:u}),i=(u,C)=>C.name;function r(u,C){if(u&1&&(Po(0,`th`,17),i4(1),CC(2,`lowercase`),CC(3,`translate`),Ic()),u&2){let p=wu().$implicit,M=wu();$2(M.columnConfig()?.[p]?.cssClass),bn(),ia$1(_C(3,5,_C(2,3,M.translateKey()+p)))}}function o(u,C){if(u&1&&Tc(0,19),u&2){let p=wu().$implicit;Nc(`ngTemplateOutlet`,C)(`ngTemplateOutletContext`,yC(2,t,p))}}function s(u,C){if(u&1&&i4(0),u&2){let p=wu().$implicit,M=wu().$implicit,z=wu();Ac(` `,z.getText(p,M),` `)}}function m(u,C){if(u&1&&(Po(0,`td`,18),q1(1,o,1,4,`ng-container`,19)(2,s,1,1),Ic()),u&2){let p,M=wu().$implicit,z=wu();$2(z.columnConfig()?.[M]?.cssClass),bn(),Y1((p=z.cellTemplates()[M])?1:2,p)}}function c(u,C){if(u&1&&(Qo(0,2),lu(1,r,4,7,`th`,15)(2,m,3,3,`td`,16),Jo()),u&2){let p=C.$implicit;Nc(`matColumnDef`,p)}}function _(u,C){if(u&1&&(Po(0,`th`,20),i4(1),CC(2,`lowercase`),CC(3,`translate`),Ic()),u&2){let p=wu();bn(),Ac(` `,_C(3,3,_C(2,1,p.translateKey()+`actions`)),` `)}}function y(u,C){if(u&1&&(Po(0,`button`,23),CC(1,`lowercase`),CC(2,`translate`),t4(`click`,function(M){return M.stopPropagation()}),Su(3,`fa-icon`,24),Ic()),u&2){let p=wu().$implicit,M=wu(),z=VM(15);Nc(`matMenuTriggerData`,yC(7,n,p))(`matMenuTriggerFor`,z),U2(`aria-label`,_C(2,5,_C(1,3,M.translateKey()+`actions`)))}}function R(u,C){if(u&1&&(Po(0,`td`,21),q1(1,y,4,9,`button`,22),Ic()),u&2){let p=C.$implicit,M=wu();bn(),Y1(M.edit()||M.delete()||M.getRowActions(p).length?1:-1)}}function Ye(u,C){if(u&1&&(Su(0,`mat-progress-bar`,26),CC(1,`translate`)),u&2){let p=wu(2);Nc(`mode`,p.loading()?`indeterminate`:`determinate`),U2(`aria-label`,_C(1,2,`bpa.components.table.loading`))}}function Qe(u,C){if(u&1&&(Po(0,`th`,25),q1(1,Ye,2,4,`mat-progress-bar`,26),Ic()),u&2){let p=wu();Nc(`colSpan`,p.displayedColumns().length+1),bn(),Y1(p.progress()?1:-1)}}function W(u,C){u&1&&Su(0,`tr`,27)}function j(u,C){u&1&&Su(0,`tr`,28)}function Ge(u,C){if(u&1){let p=FM();Po(0,`tr`,29),t4(`click`,function(){let z=$8(p).$implicit,de=wu();return W8(de.rowClickedObserved()&&de.rowClicked.emit(z))})(`keydown.enter`,function(z){let de=$8(p).$implicit,Zt=wu();return W8(Zt.rowClickedObserved()&&z.target===z.currentTarget&&Zt.rowClicked.emit(de))}),Ic()}if(u&2){let p=wu();tC(p.rowClickedObserved()?`cursor: pointer`:``),U2(`tabindex`,p.rowClickedObserved()?0:null)}}function Ya(u,C){u&1&&(i4(0),CC(1,`translate`)),u&2&&Ac(` `,_C(1,1,`bpa.components.table.empty`),` `)}function Qa(u,C){if(u&1&&(Po(0,`tr`,30)(1,`td`,31),q1(2,Ya,2,3),Ic()()),u&2){let p=wu();bn(),Nc(`colSpan`,p.displayedColumns().length),bn(),Y1(p.loading()?-1:2)}}function Ga(u,C){if(u&1&&Su(0,`mat-paginator`,13),u&2){let p=wu();Nc(`showFirstLastButtons`,!0)(`pageSizeOptions`,p.pageSizeOptions())}}function Za(u,C){if(u&1){let p=FM();Po(0,`button`,33),t4(`click`,function(){$8(p);let z=wu().element,de=wu();return W8(de.editAction(z))}),Su(1,`fa-icon`,34),Po(2,`span`),i4(3),CC(4,`translate`),Ic()()}if(u&2){let p=wu(2);bn(),Nc(`icon`,p.editIcon()),bn(2),Ac(`\xA0\xA0`,_C(4,2,p.translateKey()+`action.edit`))}}function Ja(u,C){if(u&1){let p=FM();Po(0,`button`,33),t4(`click`,function(){let z=$8(p).$implicit,de=wu().element;return W8(z.action(de))}),Su(1,`fa-icon`,34),Po(2,`span`),i4(3),CC(4,`translate`),Ic()()}if(u&2){let p=C.$implicit,M=wu(2);bn(),Nc(`icon`,p.icon),bn(2),Ac(`\xA0\xA0`,_C(4,2,M.translateKey()+`action.`+p.name))}}function ei(u,C){if(u&1){let p=FM();Po(0,`button`,33),t4(`click`,function(){$8(p);let z=wu().element,de=wu();return W8(de.deleteAction(z))}),Su(1,`fa-icon`,34),Po(2,`span`),i4(3),CC(4,`translate`),Ic()()}if(u&2){let p=wu(2);bn(),Nc(`icon`,p.deleteIcon()),bn(2),Ac(`\xA0\xA0`,_C(4,2,p.translateKey()+`action.delete`))}}function ti(u,C){if(u&1&&(q1(0,Za,5,4,`button`,32),Mu(1,Ja,5,4,`button`,32,i),q1(3,ei,5,4,`button`,32)),u&2){let p=C.element,M=wu();Y1(M.edit()?0:-1),bn(),Cu(M.getRowActions(p)),bn(2),Y1(M.delete()?3:-1)}}return Se$1({type:Qt,selectors:[[`bpa-inner-table`]],viewQuery:function(C,p){C&1&&Lu(p.paginator,Fe,5)(p.sort,Ae,5),C&2&&Du(2)},inputs:{columns:[1,`columns`],dataset:[1,`dataset`],translateKey:[1,`translateKey`],sortable:[1,`sortable`],paging:[1,`paging`],displayedColumns:[1,`displayedColumns`],columnConfig:[1,`columnConfig`],deleteIcon:[1,`deleteIcon`],editIcon:[1,`editIcon`],edit:[1,`edit`],delete:[1,`delete`],rowClickedObserved:[1,`rowClickedObserved`],progress:[1,`progress`],loading:[1,`loading`],pageSizeOptions:[1,`pageSizeOptions`],rowActions:[1,`rowActions`],cellTemplates:[1,`cellTemplates`],defaultSort:[1,`defaultSort`],filter:[1,`filter`]},outputs:{deleteEvent:`deleteEvent`,editEvent:`editEvent`,rowClicked:`rowClicked`},features:[Rc([Wa]),hn$1],decls:17,vars:11,consts:[[`menu`,`matMenu`],[`mat-table`,``,`matSort`,``,1,`mat-elevation-z8`,3,`dataSource`,`matSortActive`,`matSortDirection`,`matSortDisabled`],[3,`matColumnDef`],[`matColumnDef`,`actions`],[`mat-header-cell`,``,`style`,`text-align: center; width: 1px`,4,`matHeaderCellDef`],[`mat-cell`,``,`style`,`text-align: center`,4,`matCellDef`],[`matColumnDef`,`loading`],[`style`,`padding: 0`,3,`colSpan`,4,`matHeaderCellDef`],[`mat-header-row`,``,4,`matHeaderRowDef`,`matHeaderRowDefSticky`],[`mat-header-row`,``,`style`,`height: auto`,4,`matHeaderRowDef`,`matHeaderRowDefSticky`],[`mat-row`,``,3,`style`,`click`,`keydown.enter`,4,`matRowDef`,`matRowDefColumns`],[`class`,`mat-mdc-row`,4,`matNoDataRow`],[1,`spacer`],[3,`showFirstLastButtons`,`pageSizeOptions`],[`matMenuContent`,``],[`mat-header-cell`,``,`mat-sort-header`,``,3,`class`,4,`matHeaderCellDef`],[`mat-cell`,``,3,`class`,4,`matCellDef`],[`mat-header-cell`,``,`mat-sort-header`,``],[`mat-cell`,``],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`mat-header-cell`,``,2,`text-align`,`center`,`width`,`1px`],[`mat-cell`,``,2,`text-align`,`center`],[`mat-icon-button`,``,3,`matMenuTriggerData`,`matMenuTriggerFor`],[`mat-icon-button`,``,3,`click`,`matMenuTriggerData`,`matMenuTriggerFor`],[`icon`,`ellipsis-vertical`],[2,`padding`,`0`,3,`colSpan`],[3,`mode`],[`mat-header-row`,``],[`mat-header-row`,``,2,`height`,`auto`],[`mat-row`,``,3,`click`,`keydown.enter`],[1,`mat-mdc-row`],[1,`mat-mdc-cell`,`empty`,3,`colSpan`],[`mat-menu-item`,``],[`mat-menu-item`,``,3,`click`],[3,`icon`]],template:function(C,p){C&1&&(Po(0,`table`,1),Mu(1,c,3,1,`ng-container`,2,TM),Qo(3,3),lu(4,_,4,5,`th`,4)(5,R,2,1,`td`,5),Jo(),Qo(6,6),lu(7,Qe,2,2,`th`,7),Jo(),lu(8,W,1,0,`tr`,8)(9,j,1,0,`tr`,9)(10,Ge,1,3,`tr`,10)(11,Qa,3,2,`tr`,11),Ic(),Su(12,`div`,12),q1(13,Ga,1,2,`mat-paginator`,13),Po(14,`mat-menu`,null,0),lu(16,ti,4,2,`ng-template`,14),Ic()),C&2&&(Nc(`dataSource`,p.dataSource)(`matSortActive`,p.defaultSort()?.active??``)(`matSortDirection`,p.defaultSort()?.direction??``)(`matSortDisabled`,!p.sortable()),bn(),Cu(p.columns()),bn(7),Nc(`matHeaderRowDef`,p.displayedColumns())(`matHeaderRowDefSticky`,!0),bn(),Nc(`matHeaderRowDef`,bC(10,e))(`matHeaderRowDefSticky`,!0),bn(),Nc(`matRowDefColumns`,p.displayedColumns()),bn(3),Y1(p.paging()&&p.dataset()?13:-1))},dependencies:[NX,EX,$Y,B_,va$1,Ee,Xe,ba$1,ya$1,wa$1,Fe,Sa$1,Da$1,Pa$1,Ae,Na$1,$a,Fa$1,za$1,Va,Ba$1,Aa$1,ja,La$1,Ha,Xa,qa,Ua,CS,xS,fZ],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;flex:1}table[_ngcontent-%COMP%]{width:100%}.spacer[_ngcontent-%COMP%]{flex:1}mat-paginator[_ngcontent-%COMP%]{position:sticky;bottom:0}.empty[_ngcontent-%COMP%]{padding:16px;text-align:center}`]})})()}};var Xo=class Gt{constructor(){this.columns=W2.required(),this.dataset=W2([]),this.translateKey=W2(`core.components.table.`),this.columnConfig=W2(),this.progressBar=W2(`always`),this.sortable=W2(!0),this.paging=W2(!0),this.deleteIcon=W2(`skull-crossbones`),this.editIcon=W2(`address-card`),this.pageSizeOptions=W2([10,20,50]),this.actions=W2({delete:!1,edit:!1,rowClicked:!1}),this.rowActions=W2([]),this.defaultSort=W2(),this.filter=W2(``),this.cells=UC(Ka),this.cellTemplates=Mn$2(()=>Object.fromEntries(this.cells().map(e=>[e.column(),e.template]))),this.rowClicked=vU(),this.deleteEvent=vU(),this.editEvent=vU(),this.loading=!0,this.innerData=[]}get progress(){let e=this.progressBar();return e===`always`||e===`auto`&&this.loading}ngOnChanges(){this.displayedColumns=[...this.columns()],(this.actions().delete||this.actions().edit||this.rowActions().length)&&this.displayedColumns.push(`actions`),this.loading=!this.dataset(),this.loading||(this.innerData=this.dataset())}deleteAction(e){this.deleteEvent.emit(e)}editAction(e){this.editEvent.emit(e)}static{this.ɵfac=function(t){return new(t||Gt)}}static{this.ɵcmp=(function(){let e=[`*`];function t(n,i){if(n&1){let r=FM();Po(0,`bpa-inner-table`,1),t4(`deleteEvent`,function(s){$8(r);let m=wu();return W8(m.deleteAction(s))})(`editEvent`,function(s){$8(r);let m=wu();return W8(m.editAction(s))})(`rowClicked`,function(s){$8(r);let m=wu();return W8(m.rowClicked.emit(s))}),ft$2(1),Ic()}if(n&2){let r=wu();Nc(`columnConfig`,r.columnConfig())(`columns`,r.columns())(`sortable`,r.sortable())(`paging`,r.paging())(`edit`,r.actions().edit)(`delete`,r.actions().delete)(`editIcon`,r.editIcon())(`deleteIcon`,r.deleteIcon())(`rowClickedObserved`,r.actions().rowClicked)(`translateKey`,r.translateKey())(`dataset`,r.innerData)(`displayedColumns`,r.displayedColumns)(`progress`,r.progress)(`loading`,r.loading)(`pageSizeOptions`,r.pageSizeOptions())(`rowActions`,r.rowActions())(`cellTemplates`,r.cellTemplates())(`defaultSort`,r.defaultSort())(`filter`,r.filter())}}return Se$1({type:Gt,selectors:[[`bpa-table`]],contentQueries:function(i,r,o){i&1&&kc(o,r.cells,Ka,4),i&2&&Du()},inputs:{columns:[1,`columns`],dataset:[1,`dataset`],translateKey:[1,`translateKey`],columnConfig:[1,`columnConfig`],progressBar:[1,`progressBar`],sortable:[1,`sortable`],paging:[1,`paging`],deleteIcon:[1,`deleteIcon`],editIcon:[1,`editIcon`],pageSizeOptions:[1,`pageSizeOptions`],actions:[1,`actions`],rowActions:[1,`rowActions`],defaultSort:[1,`defaultSort`],filter:[1,`filter`]},outputs:{rowClicked:`rowClicked`,deleteEvent:`deleteEvent`,editEvent:`editEvent`},features:[hn$1],ngContentSelectors:e,decls:1,vars:1,consts:[[3,`columnConfig`,`columns`,`sortable`,`paging`,`edit`,`delete`,`editIcon`,`deleteIcon`,`rowClickedObserved`,`translateKey`,`dataset`,`displayedColumns`,`progress`,`loading`,`pageSizeOptions`,`rowActions`,`cellTemplates`,`defaultSort`,`filter`],[3,`deleteEvent`,`editEvent`,`rowClicked`,`columnConfig`,`columns`,`sortable`,`paging`,`edit`,`delete`,`editIcon`,`deleteIcon`,`rowClickedObserved`,`translateKey`,`dataset`,`displayedColumns`,`progress`,`loading`,`pageSizeOptions`,`rowActions`,`cellTemplates`,`defaultSort`,`filter`]],template:function(i,r){i&1&&(Zn$2(),q1(0,t,2,19,`bpa-inner-table`,0)),i&2&&Y1(r.innerData&&r.displayedColumns?0:-1)},dependencies:[yi],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;flex:1}`]})})()}};var vi=class Ct{constructor(){this.translate=p(zl),this.changes=new E,f1(this.translate.onLangChange,this.translate.onTranslationChange,this.translate.onFallbackLangChange).pipe(xn$1()).subscribe(()=>this.changes.next())}get itemsPerPageLabel(){return this.translate.instant(`bpa.components.table.items-per-page`)}get firstPageLabel(){return this.translate.instant(`bpa.components.table.first-page`)}get lastPageLabel(){return this.translate.instant(`bpa.components.table.last-page`)}get nextPageLabel(){return this.translate.instant(`bpa.components.table.next-page`)}get previousPageLabel(){return this.translate.instant(`bpa.components.table.previous-page`)}getRangeLabel(e,t,n){if(n===0)return``;let i=Math.ceil(n/t);return this.translate.instant(`bpa.components.table.page`,{page:e+1,amountPages:i})}static{this.ɵfac=function(t){return new(t||Ct)}}static{this.ɵprov=P$1({token:Ct,factory:Ct.ɵfac})}};function qo(){return qi([{provide:Bt,useClass:vi}])}var y=class{_document;_textarea;constructor(n,i){this._document=i;let e=this._textarea=this._document.createElement(`textarea`),t=e.style;t.position=`fixed`,t.top=t.opacity=`0`,t.left=`-999em`,e.setAttribute(`aria-hidden`,`true`),e.value=n,e.readOnly=!0,(this._document.fullscreenElement||this._document.body).appendChild(e)}copy(){let n=this._textarea,i=!1;try{if(n){let e=this._document.activeElement;n.select(),n.setSelectionRange(0,n.value.length),i=this._document.execCommand(`copy`),e&&e.focus()}}catch(e){}return i}destroy(){let n=this._textarea;n&&(n.remove(),this._textarea=void 0)}};var B=(()=>{class o{_document=p(k$1);copy(i){let e=this.beginCopy(i),t=e.copy();return e.destroy(),t}beginCopy(i){return new y(i,this._document)}static ɵfac=function(e){return new(e||o)};static ɵprov=R({token:o,factory:o.ɵfac})}return o})();var oe=(()=>{class o{constructor(){this.code=W2.required(),this.language=W2(``),this.copied=ve$2(!1),this.faCopy=FX,this.faCheck=OX,this.clipboard=p(B)}copy(){this.clipboard.copy(this.code())&&(this.copied.set(!0),clearTimeout(this.timeout),this.timeout=setTimeout(()=>this.copied.set(!1),2e3))}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=Se$1({type:o,selectors:[[`app-code-block`]],inputs:{code:[1,`code`],language:[1,`language`]},decls:13,vars:14,consts:[[1,`header`],[1,`language`],[`mat-icon-button`,``,`type`,`button`,1,`copy`,3,`click`,`matTooltip`],[3,`icon`],[`aria-live`,`polite`,1,`sr-only`]],template:function(e,t){e&1&&(Po(0,`div`,0)(1,`span`,1),i4(2),Ic(),Po(3,`button`,2),CC(4,`translate`),CC(5,`translate`),t4(`click`,function(){return t.copy()}),Su(6,`fa-icon`,3),Ic()(),Po(7,`pre`)(8,`code`),i4(9),Ic()(),Po(10,`span`,4),i4(11),CC(12,`translate`),Ic()),e&2&&(bn(2),ia$1(t.language()),bn(),ut$1(`copied`,t.copied()),Nc(`matTooltip`,_C(4,8,t.copied()?`content.code.copied`:`content.code.copy`)),U2(`aria-label`,_C(5,10,`content.code.copy`)),bn(3),Nc(`icon`,t.copied()?t.faCheck:t.faCopy),bn(3),ia$1(t.code()),bn(2),ia$1(t.copied()?_C(12,12,`content.code.copied`):``))},dependencies:[B_,gw,EX,fZ],styles:[`[_nghost-%COMP%]{display:block;margin:12px 0 24px;border-radius:10px;overflow:hidden;background:#1e1e2e;color:#cdd6f4;box-shadow:0 4px 14px #0000001f}.header[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;height:40px;padding:0 4px 0 16px;background:#181825;border-bottom:1px solid #313244}.language[_ngcontent-%COMP%]{font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:#a6adc8}.copy[_ngcontent-%COMP%]{--%NS%mat-icon-button-state-layer-size: 36px;width:36px;height:36px;padding:0;font-size:14px;color:#a6adc8}.copy[_ngcontent-%COMP%]:hover{color:#cdd6f4}.copy.copied[_ngcontent-%COMP%]{color:#a6e3a1}pre[_ngcontent-%COMP%]{margin:0;padding:16px;overflow-x:auto;font-family:JetBrains Mono,Fira Code,Consolas,monospace;font-size:13px;line-height:1.6}.sr-only[_ngcontent-%COMP%]{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}`]})}}return o})();function Fn(n){let t=Math.floor(Math.abs(n)),e=n.toString().replace(/^[^.]*\.?/,``).length;return t===1&&e===0?1:5}var vn=[`de`,[[`AM`,`PM`]],void 0,[[`S`,`M`,`D`,`M`,`D`,`F`,`S`],[`So.`,`Mo.`,`Di.`,`Mi.`,`Do.`,`Fr.`,`Sa.`],[`Sonntag`,`Montag`,`Dienstag`,`Mittwoch`,`Donnerstag`,`Freitag`,`Samstag`],[`So.`,`Mo.`,`Di.`,`Mi.`,`Do.`,`Fr.`,`Sa.`]],[[`S`,`M`,`D`,`M`,`D`,`F`,`S`],[`So`,`Mo`,`Di`,`Mi`,`Do`,`Fr`,`Sa`],[`Sonntag`,`Montag`,`Dienstag`,`Mittwoch`,`Donnerstag`,`Freitag`,`Samstag`],[`So.`,`Mo.`,`Di.`,`Mi.`,`Do.`,`Fr.`,`Sa.`]],[[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],[`Jan.`,`Feb.`,`März`,`Apr.`,`Mai`,`Juni`,`Juli`,`Aug.`,`Sept.`,`Okt.`,`Nov.`,`Dez.`],[`Januar`,`Februar`,`März`,`April`,`Mai`,`Juni`,`Juli`,`August`,`September`,`Oktober`,`November`,`Dezember`]],[[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],[`Jan`,`Feb`,`Mär`,`Apr`,`Mai`,`Jun`,`Jul`,`Aug`,`Sep`,`Okt`,`Nov`,`Dez`],[`Januar`,`Februar`,`März`,`April`,`Mai`,`Juni`,`Juli`,`August`,`September`,`Oktober`,`November`,`Dezember`]],[[`v. Chr.`,`n. Chr.`]],1,[6,0],[`dd.MM.yy`,`dd.MM.y`,`d. MMMM y`,`EEEE, d. MMMM y`],[`HH:mm`,`HH:mm:ss`,`HH:mm:ss z`,`HH:mm:ss zzzz`],[`{1}, {0}`,void 0,void 0,void 0],[`,`,`.`,`;`,`%`,`+`,`-`,`E`,`·`,`‰`,`∞`,`NaN`,`:`],[`#,##0.###`,`#,##0\xA0%`,`#,##0.00\xA0¤`,`#E0`],`EUR`,`€`,`Euro`,{ATS:[`öS`],AUD:[`AU$`,`$`],BGM:[`BGK`],BGO:[`BGJ`],BYN:[void 0,`р.`],CUC:[void 0,`Cub$`],DEM:[`DM`],FKP:[void 0,`Fl£`],GHS:[void 0,`₵`],GNF:[void 0,`F.G.`],KMF:[void 0,`FC`],PHP:[void 0,`₱`],RON:[void 0,`L`],RUR:[void 0,`р.`],RWF:[void 0,`F.Rw`],SYP:[void 0,`SYP`],THB:[`฿`],TWD:[`NT$`],XXX:[],ZMW:[void 0,`K`]},`ltr`,Fn];var xn=new y$1(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var kn=new y$1(`MatButtonToggleGroup`);var Vn={provide:Zt,useExisting:b1(()=>me),multi:!0};var Gt=class{source;value;constructor(x,t){this.source=x,this.value=t}};var me=(()=>{class n{_changeDetector=p(Kn$2);_dir=p(Jn$2,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(t){this._name=t,this._markButtonsForCheck()}_name=p(_a$2).getId(`mat-button-toggle-group-`);vertical=!1;get value(){let t=this._selectionModel?this._selectionModel.selected:[];return this.multiple?t.map(e=>e.value):t[0]?t[0].value:void 0}set value(t){this._setSelectionByValue(t),this.valueChange.emit(this.value)}valueChange=new oe$1;get selected(){let t=this._selectionModel?this._selectionModel.selected:[];return this.multiple?t:t[0]||null}get multiple(){return this._multiple}set multiple(t){this._multiple=t,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}change=new oe$1;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(t){this._hideMultipleSelectionIndicator=t,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let t=p(xn,{optional:!0});this.appearance=t&&t.appearance?t.appearance:`standard`,this._hideSingleSelectionIndicator=t?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=t?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new K(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(t=>t.checked)),this.multiple||this._initializeTabIndex()}writeValue(t){this.value=t,this._changeDetector.markForCheck()}registerOnChange(t){this._controlValueAccessorChangeFn=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t}_keydown(t){if(this.multiple||this.disabled||J1(t))return;let a=t.target.id,i=this._buttonToggles.toArray().findIndex(o=>o.buttonId===a),r=null;switch(t.keyCode){case 32:case 13:r=this._buttonToggles.get(i)||null;break;case 38:r=this._getNextButton(i,-1);break;case 37:r=this._getNextButton(i,this.dir===`ltr`?-1:1);break;case 40:r=this._getNextButton(i,1);break;case 39:r=this._getNextButton(i,this.dir===`ltr`?1:-1);break;default:return}r&&(t.preventDefault(),r._onButtonClick(),r.focus())}_emitChangeEvent(t){let e=new Gt(t,this.value);this._rawValue=e.value,this._controlValueAccessorChangeFn(e.value),this.change.emit(e)}_syncButtonToggle(t,e,a=!1,i=!1){!this.multiple&&this.selected&&!t.checked&&(this.selected.checked=!1),this._selectionModel?e?this._selectionModel.select(t):this._selectionModel.deselect(t):i=!0,i?Promise.resolve().then(()=>this._updateModelValue(t,a)):this._updateModelValue(t,a)}_isSelected(t){return this._selectionModel&&this._selectionModel.isSelected(t)}_isPrechecked(t){return typeof this._rawValue>`u`?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(e=>t.value!=null&&e===t.value):t.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(t=>{t.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let t=0;t<this._buttonToggles.length;t++){let e=this._buttonToggles.get(t);if(!e.disabled){e.tabIndex=0;break}}}_getNextButton(t,e){let a=this._buttonToggles;for(let i=1;i<=a.length;i++){let r=(t+e*i+a.length)%a.length,o=a.get(r);if(o&&!o.disabled)return o}return null}_setSelectionByValue(t){if(this._rawValue=t,!this._buttonToggles)return;let e=this._buttonToggles.toArray();if(this.multiple&&t?(this._clearSelection(),t.forEach(a=>this._selectValue(a,e))):(this._clearSelection(),this._selectValue(t,e)),!this.multiple&&e.every(a=>a.tabIndex===-1)){for(let a of e)if(!a.disabled){a.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(t=>{t.checked=!1,this.multiple||(t.tabIndex=-1)})}_selectValue(t,e){for(let a of e)if(a.value===t){a.checked=!0,this._selectionModel.select(a),this.multiple||(a.tabIndex=0);break}}_updateModelValue(t,e){e&&this._emitChangeEvent(t),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(t=>t._markForCheck())}static ɵfac=function(e){return new(e||n)};static ɵdir=J$1({type:n,selectors:[[`mat-button-toggle-group`]],contentQueries:function(e,a,i){if(e&1&&xu(i,Vt,5),e&2){let r;r4(r=a4())&&(a._buttonToggles=r)}},hostAttrs:[1,`mat-button-toggle-group`],hostVars:6,hostBindings:function(e,a){e&1&&t4(`keydown`,function(r){return a._keydown(r)}),e&2&&(U2(`role`,a.multiple?`group`:`radiogroup`)(`aria-disabled`,a.disabled),ut$1(`mat-button-toggle-vertical`,a.vertical)(`mat-button-toggle-group-appearance-standard`,a.appearance===`standard`))},inputs:{appearance:`appearance`,name:`name`,vertical:[2,`vertical`,`vertical`,le$1],value:`value`,multiple:[2,`multiple`,`multiple`,le$1],disabled:[2,`disabled`,`disabled`,le$1],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,le$1],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,le$1],hideMultipleSelectionIndicator:[2,`hideMultipleSelectionIndicator`,`hideMultipleSelectionIndicator`,le$1]},outputs:{valueChange:`valueChange`,change:`change`},exportAs:[`matButtonToggleGroup`],features:[Rc([Vn,{provide:kn,useExisting:n}])]})}return n})();var Vt=(()=>{class n{_changeDetectorRef=p(Kn$2);_elementRef=p(U);_focusMonitor=p(K1);_idGenerator=p(_a$2);_animationDisabled=wn$2();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(t){this._tabIndex.set(t)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(t){this._appearance=t}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(t){t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(t){this._disabled=t}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t}_disabledInteractive;change=new oe$1;constructor(){p(pt$1).load(v9);let t=p(kn,{optional:!0}),e=p(new Yu(`tabindex`),{optional:!0})||``,a=p(xn,{optional:!0});this._tabIndex=ve$2(parseInt(e)||0),this.buttonToggleGroup=t,this._appearance=a&&a.appearance?a.appearance:`standard`,this._disabledInteractive=a?.disabledInteractive??!1}ngOnInit(){let t=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),t&&(t._isPrechecked(this)?this.checked=!0:t._isSelected(this)!==this._checked&&t._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let t=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),t&&t._isSelected(this)&&t._syncButtonToggle(this,!1,!1,!0)}focus(t){this._buttonElement.nativeElement.focus(t)}_onButtonClick(){if(this.disabled)return;let t=this.isSingleSelector()?!0:!this._checked;if(t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let e=this.buttonToggleGroup._buttonToggles.find(a=>a.tabIndex===0);e&&(e.tabIndex=-1),this.tabIndex=0}this.change.emit(new Gt(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`button`],e=[`*`];function a(i,r){if(i&1&&(Po(0,`div`,2),Su(1,`mat-pseudo-checkbox`,6),Ic()),i&2){let o=wu();bn(),Nc(`disabled`,o.disabled)}}return Se$1({type:n,selectors:[[`mat-button-toggle`]],viewQuery:function(r,o){if(r&1&&ra$1(t,5),r&2){let T;r4(T=a4())&&(o._buttonElement=T.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(r,o){r&1&&t4(`focus`,function(){return o.focus()}),r&2&&(U2(`aria-label`,null)(`aria-labelledby`,null)(`id`,o.id)(`name`,null),ut$1(`mat-button-toggle-standalone`,!o.buttonToggleGroup)(`mat-button-toggle-checked`,o.checked)(`mat-button-toggle-disabled`,o.disabled)(`mat-button-toggle-disabled-interactive`,o.disabledInteractive)(`mat-button-toggle-appearance-standard`,o.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,le$1],appearance:`appearance`,checked:[2,`checked`,`checked`,le$1],disabled:[2,`disabled`,`disabled`,le$1],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,le$1]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:e,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(r,o){if(r&1&&(Zn$2(),Po(0,`button`,1,0),t4(`click`,function(){return o._onButtonClick()}),q1(2,a,2,1,`div`,2),Po(3,`span`,3),ft$2(4),Ic()(),Su(5,`span`,4)(6,`span`,5)),r&2){let T=VM(1);Nc(`id`,o.buttonId)(`disabled`,o.disabled&&!o.disabledInteractive||null),U2(`role`,o.isSingleSelector()?`radio`:`button`)(`tabindex`,o.disabled&&!o.disabledInteractive?-1:o.tabIndex)(`aria-pressed`,o.isSingleSelector()?null:o.checked)(`aria-checked`,o.isSingleSelector()?o.checked:null)(`name`,o._getButtonName())(`aria-label`,o.ariaLabel)(`aria-labelledby`,o.ariaLabelledby)(`aria-disabled`,o.disabled&&o.disabledInteractive?`true`:null),bn(2),Y1(o.buttonToggleGroup&&(!o.buttonToggleGroup.multiple&&!o.buttonToggleGroup.hideSingleSelectionIndicator||o.buttonToggleGroup.multiple&&!o.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),bn(4),Nc(`matRippleTrigger`,T)(`matRippleDisabled`,o.disableRipple||o.disabled)}},dependencies:[dY,it],styles:[`.mat-button-toggle-standalone,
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
`],encapsulation:2})})()}return n})();var Cn=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=se$1({type:n});static ɵinj=ae({imports:[M9,Vt,Tt]})}return n})();var qn=new y$1(`MatTabContent`);var fe=(()=>{class n{template=p(st$2);static ɵfac=function(e){return new(e||n)};static ɵdir=J$1({type:n,selectors:[[``,`matTabContent`,``]],features:[Rc([{provide:qn,useExisting:n}])]})}return n})();var Wn=new y$1(`MatTabLabel`);var In=new y$1(`MAT_TAB`);var Qn=(()=>{class n extends GZ{_closestTab=p(In,{optional:!0});static ɵfac=(()=>{let t;return function(a){return(t||(t=Yt$1(n)))(a||n)}})();static ɵdir=J$1({type:n,selectors:[[``,`mat-tab-label`,``],[``,`matTabLabel`,``]],features:[Rc([{provide:Wn,useExisting:n}]),Dt]})}return n})();var Mn=new y$1(`MAT_TAB_GROUP`);var _e=(()=>{class n{_viewContainerRef=p(He);_closestTabGroup=p(Mn,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(t){this._setTemplateLabelInput(t)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel=``;ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new E;position=null;origin=null;isActive=!1;constructor(){p(pt$1).load(v9)}ngOnChanges(t){(Object.hasOwn(t,`textLabel`)||Object.hasOwn(t,`disabled`))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new ar$1(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(t){t&&t._closestTab===this&&(this._templateLabel=t)}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`*`];function e(a,i){a&1&&ft$2(0)}return Se$1({type:n,selectors:[[`mat-tab`]],contentQueries:function(i,r,o){if(i&1&&xu(o,Qn,5)(o,fe,7,st$2),i&2){let T;r4(T=a4())&&(r.templateLabel=T.first),r4(T=a4())&&(r._explicitContent=T.first)}},viewQuery:function(i,r){if(i&1&&ra$1(st$2,7),i&2){let o;r4(o=a4())&&(r._implicitContent=o.first)}},hostAttrs:[`hidden`,``],hostVars:1,hostBindings:function(i,r){i&2&&U2(`id`,null)},inputs:{disabled:[2,`disabled`,`disabled`,le$1],textLabel:[0,`label`,`textLabel`],ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],labelClass:`labelClass`,bodyClass:`bodyClass`,id:`id`},exportAs:[`matTab`],features:[Rc([{provide:In,useExisting:n}]),hn$1],ngContentSelectors:t,decls:1,vars:0,template:function(i,r){i&1&&(Zn$2(),fu(0,e,1,0,`ng-template`))},encapsulation:2,changeDetection:1})})()}return n})();var be=`mdc-tab-indicator--active`;var Tn=`mdc-tab-indicator--no-transition`;var ue=class{_items;_currentItem;constructor(x){this._items=x}hide(){this._items.forEach(x=>x.deactivateInkBar()),this._currentItem=void 0}alignToElement(x){let t=this._items.find(a=>a.elementRef.nativeElement===x),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let a=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(a),this._currentItem=t}}};var Kn=(()=>{class n{_elementRef=p(U);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(be);return}let a=e.getBoundingClientRect(),i=t.width/a.width,r=t.left-a.left;e.classList.add(Tn),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${r}px) scaleX(${i})`),e.getBoundingClientRect(),e.classList.remove(Tn),e.classList.add(be),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(be)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement(`span`),a=this._inkBarContentElement=t.createElement(`span`);e.className=`mdc-tab-indicator`,a.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(e){return new(e||n)};static ɵdir=J$1({type:n,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,le$1]}})}return n})();var Dn=(()=>{class n extends Kn{elementRef=p(U);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static ɵfac=(()=>{let t;return function(a){return(t||(t=Yt$1(n)))(a||n)}})();static ɵdir=J$1({type:n,selectors:[[``,`matTabLabelWrapper`,``]],hostVars:3,hostBindings:function(e,a){e&2&&(U2(`aria-disabled`,!!a.disabled),ut$1(`mat-mdc-tab-disabled`,a.disabled))},inputs:{disabled:[2,`disabled`,`disabled`,le$1]},features:[Dt]})}return n})();var Sn={passive:!0};var Un=650;var Zn=100;function pe(n){let x=n+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(x)?`${n}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(x)?x:``}var Jn=(()=>{class n{_elementRef=p(U);_changeDetectorRef=p(Kn$2);_viewportRuler=p(rr);_dir=p(Jn$2,{optional:!0});_ngZone=p(A);_platform=p(ce$2);_sharedResizeObserver=p(Cn$1);_injector=p(j);_renderer=p(qe$1);_animationsDisabled=wn$2();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new E;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new E;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new oe$1;indexFocused=new oe$1;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),Sn),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),Sn))}ngAfterContentInit(){let t=this._dir?this._dir.change:Ke(`ltr`),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(u2(32),Le(this._destroyed)),a=this._viewportRuler.change(150).pipe(Le(this._destroyed)),i=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new gl(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),Kt$2(i,{injector:this._injector}),f1(t,a,e,this._items.changes,this._itemsResized()).pipe(Le(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),i()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(r=>{this.indexFocused.emit(r),this._setTabFocus(r)})}_itemsResized(){return typeof ResizeObserver!=`function`?Bt$1:this._items.changes.pipe(ur$1(this._items),u1(t=>new I(e=>this._ngZone.runOutsideAngular(()=>{let a=new ResizeObserver(i=>e.next(i));return t.forEach(i=>a.observe(i.elementRef.nativeElement)),()=>{a.disconnect()}}))),gr(1),Pe(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!J1(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()===`ltr`?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,a=(t==`before`?-1:1)*e/3;return this._scrollTo(this._scrollDistance+a)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let a=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:i,offsetWidth:r}=e.elementRef.nativeElement,o,T;this._getLayoutDirection()==`ltr`?(o=i,T=o+r):(T=this._tabListInner.nativeElement.offsetWidth-i,o=T-r);let M=this.scrollDistance,m=this.scrollDistance+a;o<M?this.scrollDistance-=M-o:T>m&&(this.scrollDistance+=Math.min(T-m,o-M))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let a=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;a||(this.scrollDistance=0),a!==this._showPaginationControls&&(this._showPaginationControls=a,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),bt$2(Un,Zn).pipe(Le(f1(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:a,distance:i}=this._scrollHeader(t);(i===0||i>=a)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static ɵfac=function(e){return new(e||n)};static ɵdir=J$1({type:n,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,le$1],selectedIndex:[2,`selectedIndex`,`selectedIndex`,ca$1]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return n})();var Yn=(()=>{class n extends Jn{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new ue(this._items),super.ngAfterContentInit()}_itemSelected(t){t.preventDefault()}static ɵfac=(()=>{let t;return function(a){return(t||(t=Yt$1(n)))(a||n)}})();static ɵcmp=(function(){let t=[`tabListContainer`],e=[`tabList`],a=[`tabListInner`],i=[`nextPaginator`],r=[`previousPaginator`];return Se$1({type:n,selectors:[[`mat-tab-header`]],contentQueries:function(M,m,u){if(M&1&&xu(u,Dn,4),M&2){let f;r4(f=a4())&&(m._items=f)}},viewQuery:function(M,m){if(M&1&&ra$1(t,7)(e,7)(a,7)(i,5)(r,5),M&2){let u;r4(u=a4())&&(m._tabListContainer=u.first),r4(u=a4())&&(m._tabList=u.first),r4(u=a4())&&(m._tabListInner=u.first),r4(u=a4())&&(m._nextPaginator=u.first),r4(u=a4())&&(m._previousPaginator=u.first)}},hostAttrs:[1,`mat-mdc-tab-header`],hostVars:4,hostBindings:function(M,m){M&2&&ut$1(`mat-mdc-tab-header-pagination-controls-enabled`,m._showPaginationControls)(`mat-mdc-tab-header-rtl`,m._getLayoutDirection()==`rtl`)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],disableRipple:[2,`disableRipple`,`disableRipple`,le$1]},features:[Dt],ngContentSelectors:[`*`],decls:13,vars:10,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-label-container`,3,`keydown`],[`role`,`tablist`,1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-labels`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(M,m){M&1&&(Zn$2(),Po(0,`div`,5,0),t4(`click`,function(){return m._handlePaginatorClick(`before`)})(`mousedown`,function(f){return m._handlePaginatorPress(`before`,f)})(`touchend`,function(){return m._stopInterval()}),Su(2,`div`,6),Ic(),Po(3,`div`,7,1),t4(`keydown`,function(f){return m._handleKeydown(f)}),Po(5,`div`,8,2),t4(`cdkObserveContent`,function(){return m._onContentChanges()}),Po(7,`div`,9,3),ft$2(9),Ic()()(),Po(10,`div`,10,4),t4(`mousedown`,function(f){return m._handlePaginatorPress(`after`,f)})(`click`,function(){return m._handlePaginatorClick(`after`)})(`touchend`,function(){return m._stopInterval()}),Su(12,`div`,6),Ic()),M&2&&(ut$1(`mat-mdc-tab-header-pagination-disabled`,m._disableScrollBefore),Nc(`matRippleDisabled`,m._disableScrollBefore||m.disableRipple),bn(3),ut$1(`_mat-animation-noopable`,m._animationsDisabled),bn(2),U2(`aria-label`,m.ariaLabel||null)(`aria-labelledby`,m.ariaLabelledby||null),bn(5),ut$1(`mat-mdc-tab-header-pagination-disabled`,m._disableScrollAfter),Nc(`matRippleDisabled`,m._disableScrollAfter||m.disableRipple))},dependencies:[dY,PG],styles:[`.mat-mdc-tab-header {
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
`],encapsulation:2,changeDetection:1})})()}return n})();var Xn=new y$1(`MAT_TABS_CONFIG`);var wn=(()=>{class n extends qZ{_host=p(ge);_ngZone=p(A);_centeringSub=W.EMPTY;_leavingSub=W.EMPTY;ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(ur$1(this._host._isCenterPosition())).subscribe(t=>{this._host._content&&t&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static ɵfac=(()=>{let t;return function(a){return(t||(t=Yt$1(n)))(a||n)}})();static ɵdir=J$1({type:n,selectors:[[``,`matTabBodyHost`,``]],features:[Dt]})}return n})();var ge=(()=>{class n{_elementRef=p(U);_dir=p(Jn$2,{optional:!0});_ngZone=p(A);_injector=p(j);_renderer=p(qe$1);_diAnimationsDisabled=wn$2();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=W.EMPTY;_position;_previousPosition;_onCentering=new oe$1;_beforeCentering=new oe$1;_afterLeavingCenter=new oe$1;_onCentered=new oe$1(!0);_portalHost;_contentElement;_content;animationDuration=`500ms`;preserveContent=!1;set position(t){this._positionIndex=t,this._computePositionAnimationState()}constructor(){if(this._dir){let t=p(Kn$2);this._dirChangeSubscription=this._dir.change.subscribe(e=>{this._computePositionAnimationState(e),t.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position===`center`&&(this._setActiveClass(!0),Kt$2(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(t=>t()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let t=this._elementRef.nativeElement,e=a=>{a.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove(`mat-tab-body-animating`),a.type===`transitionend`&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(t,`transitionstart`,a=>{a.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add(`mat-tab-body-animating`),this._transitionStarted())}),this._renderer.listen(t,`transitionend`,e),this._renderer.listen(t,`transitioncancel`,e)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let t=this._position===`center`;this._beforeCentering.emit(t),t&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position===`center`?this._onCentered.emit():this._previousPosition===`center`&&this._afterLeavingCenter.emit()}_setActiveClass(t){this._elementRef.nativeElement.classList.toggle(`mat-mdc-tab-body-active`,t)}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(t=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=t==`ltr`?`left`:`right`:this._positionIndex>0?this._position=t==`ltr`?`right`:`left`:this._position=`center`,this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position===`center`||this._previousPosition===`center`)&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),Kt$2(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration===`0ms`||this.animationDuration===`0s`}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`content`];function e(a,i){}return Se$1({type:n,selectors:[[`mat-tab-body`]],viewQuery:function(i,r){if(i&1&&ra$1(wn,5)(t,5),i&2){let o;r4(o=a4())&&(r._portalHost=o.first),r4(o=a4())&&(r._contentElement=o.first)}},hostAttrs:[1,`mat-mdc-tab-body`],hostVars:1,hostBindings:function(i,r){i&2&&U2(`inert`,r._position===`center`?null:``)},inputs:{_content:[0,`content`,`_content`],animationDuration:`animationDuration`,preserveContent:`preserveContent`,position:`position`},outputs:{_onCentering:`_onCentering`,_beforeCentering:`_beforeCentering`,_onCentered:`_onCentered`},decls:3,vars:6,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-mdc-tab-body-content`],[`matTabBodyHost`,``]],template:function(i,r){i&1&&(Po(0,`div`,1,0),lu(2,e,0,0,`ng-template`,2),Ic()),i&2&&ut$1(`mat-tab-body-content-left`,r._position===`left`)(`mat-tab-body-content-right`,r._position===`right`)(`mat-tab-body-content-can-animate`,r._position===`center`||r._previousPosition===`center`)},dependencies:[wn,tw],styles:[`.mat-mdc-tab-body {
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
`],encapsulation:2,changeDetection:1})})()}return n})();var Nn=(()=>{class n{_elementRef=p(U);_changeDetectorRef=p(Kn$2);_ngZone=p(A);_tabsSubscription=W.EMPTY;_tabLabelSubscription=W.EMPTY;_tabBodySubscription=W.EMPTY;_diAnimationsDisabled=wn$2();_bodyAnimationDuration;_headerAnimationDuration;_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new P2;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(t){this._fitInkBarToContent=t,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){this._indexToSelect=isNaN(t)?null:t}_selectedIndex=null;headerPosition=`above`;get animationDuration(){return this._animationDuration}set animationDuration(t){this._animationDuration=t,t&&typeof t==`object`?(this._bodyAnimationDuration=pe(t.body),this._headerAnimationDuration=pe(t.header)):this._headerAnimationDuration=this._bodyAnimationDuration=pe(t)}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(t){this._contentTabIndex=isNaN(t)?null:t}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),t&&e.add(`mat-tabs-with-background`,`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new oe$1;focusChange=new oe$1;animationDone=new oe$1;selectedTabChange=new oe$1(!0);_groupId;_isServer=!p(ce$2).isBrowser;constructor(){let t=p(Xn,{optional:!0});this._groupId=p(_a$2).getId(`mat-tab-group-`),this.animationDuration=t&&t.animationDuration?t.animationDuration:`500ms`,this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.dynamicHeight=t&&t.dynamicHeight!=null?t.dynamicHeight:!1,t?.contentTabIndex!=null&&(this.contentTabIndex=t.contentTabIndex),this.preserveContent=!!t?.preserveContent,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0,this.alignTabs=t&&t.alignTabs!=null?t.alignTabs:null}ngAfterContentChecked(){let t=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=t){let e=this._selectedIndex==null;if(!e){this.selectedTabChange.emit(this._createChangeEvent(t));let a=this._tabBodyWrapper.nativeElement;a.style.minHeight=a.clientHeight+`px`}Promise.resolve().then(()=>{this._tabs.forEach((a,i)=>a.isActive=i===t),e||(this.selectedIndexChange.emit(t),this._tabBodyWrapper.nativeElement.style.minHeight=``)})}this._tabs.forEach((e,a)=>{e.position=a-t,this._selectedIndex!=null&&e.position==0&&!e.origin&&(e.origin=t-this._selectedIndex)}),this._selectedIndex!==t&&(this._selectedIndex=t,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let t=this._clampTabIndex(this._indexToSelect);if(t===this._selectedIndex){let e=this._tabs.toArray(),a;for(let i=0;i<e.length;i++)if(e[i].isActive){this._indexToSelect=this._selectedIndex=i,this._lastFocusedTabIndex=null,a=e[i];break}!a&&e[t]&&Promise.resolve().then(()=>{e[t].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(t))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(ur$1(this._allTabs)).subscribe(t=>{this._tabs.reset(t.filter(e=>e._closestTabGroup===this||!e._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(t){let e=this._tabHeader;e&&(e.focusIndex=t)}_focusChanged(t){this._lastFocusedTabIndex=t,this.focusChange.emit(this._createChangeEvent(t))}_createChangeEvent(t){let e=new he;return e.index=t,this._tabs&&this._tabs.length&&(e.tab=this._tabs.toArray()[t]),e}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=f1(...this._tabs.map(t=>t._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(t){return Math.min(this._tabs.length-1,Math.max(t||0,0))}_getTabLabelId(t,e){return t.id||`${this._groupId}-label-${e}`}_getTabContentId(t){return`${this._groupId}-content-${t}`}_setTabBodyWrapperHeight(t){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=t;return}let e=this._tabBodyWrapper.nativeElement;e.style.height=this._tabBodyWrapperHeight+`px`,this._tabBodyWrapper.nativeElement.offsetHeight&&(e.style.height=t+`px`)}_removeTabBodyWrapperHeight(){let t=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=t.clientHeight,t.style.height=``,this._ngZone.run(()=>this.animationDone.emit())}_handleClick(t,e,a){e.focusIndex=a,t.disabled||(this.selectedIndex=a)}_getTabIndex(t){return t===(this._lastFocusedTabIndex??this.selectedIndex)?0:-1}_tabFocusChanged(t,e){t&&t!==`mouse`&&t!==`touch`&&(this._tabHeader.focusIndex=e)}_bodyCentered(t){t&&this._tabBodies?.forEach((e,a)=>e._setActiveClass(a===this._selectedIndex))}_bodyAnimationsDisabled(){return this._diAnimationsDisabled||this._bodyAnimationDuration===`0`||this._bodyAnimationDuration===`0ms`}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`tabBodyWrapper`],e=[`tabHeader`],a=[`*`];function i(u,f){}function r(u,f){if(u&1&&lu(0,i,0,0,`ng-template`,12),u&2){let l=wu().$implicit;Nc(`cdkPortalOutlet`,l.templateLabel)}}function o(u,f){if(u&1&&i4(0),u&2){let l=wu().$implicit;ia$1(l.textLabel)}}function T(u,f){if(u&1){let l=FM();Po(0,`div`,7,2),t4(`click`,function(){let k=$8(l),E=k.$implicit,ht=k.$index,Qt=wu(),Kt=VM(1);return W8(Qt._handleClick(E,Kt,ht))})(`cdkFocusChange`,function(k){let E=$8(l).$index,ht=wu();return W8(ht._tabFocusChanged(k,E))}),Su(2,`span`,8)(3,`div`,9),Po(4,`span`,10)(5,`span`,11),q1(6,r,1,1,null,12)(7,o,1,1),Ic()()()}if(u&2){let l=f.$implicit,C=f.$index,k=VM(1),E=wu();$2(l.labelClass),ut$1(`mdc-tab--active`,E.selectedIndex===C),Nc(`id`,E._getTabLabelId(l,C))(`disabled`,l.disabled)(`fitInkBarToContent`,E.fitInkBarToContent),U2(`tabIndex`,E._getTabIndex(C))(`aria-posinset`,C+1)(`aria-setsize`,E._tabs.length)(`aria-controls`,E._getTabContentId(C))(`aria-selected`,E.selectedIndex===C)(`aria-label`,l.ariaLabel||null)(`aria-labelledby`,!l.ariaLabel&&l.ariaLabelledby?l.ariaLabelledby:null),bn(3),Nc(`matRippleTrigger`,k)(`matRippleDisabled`,l.disabled||E.disableRipple),bn(3),Y1(l.templateLabel?6:7)}}function M(u,f){u&1&&ft$2(0)}function m(u,f){if(u&1){let l=FM();Po(0,`mat-tab-body`,13),t4(`_onCentered`,function(){$8(l);let k=wu();return W8(k._removeTabBodyWrapperHeight())})(`_onCentering`,function(k){$8(l);let E=wu();return W8(E._setTabBodyWrapperHeight(k))})(`_beforeCentering`,function(k){$8(l);let E=wu();return W8(E._bodyCentered(k))}),Ic()}if(u&2){let l=f.$implicit,C=f.$index,k=wu();$2(l.bodyClass),Nc(`id`,k._getTabContentId(C))(`content`,l.content)(`position`,l.position)(`animationDuration`,k._bodyAnimationDuration)(`preserveContent`,k.preserveContent),U2(`tabindex`,k.contentTabIndex!=null&&k.selectedIndex===C?k.contentTabIndex:null)(`aria-labelledby`,k._getTabLabelId(l,C))(`aria-hidden`,k.selectedIndex!==C)}}return Se$1({type:n,selectors:[[`mat-tab-group`]],contentQueries:function(f,l,C){if(f&1&&xu(C,_e,5),f&2){let k;r4(k=a4())&&(l._allTabs=k)}},viewQuery:function(f,l){if(f&1&&ra$1(t,5)(e,5)(ge,5),f&2){let C;r4(C=a4())&&(l._tabBodyWrapper=C.first),r4(C=a4())&&(l._tabHeader=C.first),r4(C=a4())&&(l._tabBodies=C)}},hostAttrs:[1,`mat-mdc-tab-group`],hostVars:13,hostBindings:function(f,l){f&2&&(U2(`mat-align-tabs`,l.alignTabs),$2(`mat-`+(l.color||`primary`)),aa$1(`--%NS%mat-tab-body-animation-duration`,l._bodyAnimationDuration)(`--%NS%mat-tab-header-animation-duration`,l._headerAnimationDuration),ut$1(`mat-mdc-tab-group-dynamic-height`,l.dynamicHeight)(`mat-mdc-tab-group-inverted-header`,l.headerPosition===`below`)(`mat-mdc-tab-group-stretch-tabs`,l.stretchTabs))},inputs:{color:`color`,fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,le$1],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,le$1],alignTabs:[0,`mat-align-tabs`,`alignTabs`],dynamicHeight:[2,`dynamicHeight`,`dynamicHeight`,le$1],selectedIndex:[2,`selectedIndex`,`selectedIndex`,ca$1],headerPosition:`headerPosition`,animationDuration:`animationDuration`,contentTabIndex:[2,`contentTabIndex`,`contentTabIndex`,ca$1],disablePagination:[2,`disablePagination`,`disablePagination`,le$1],disableRipple:[2,`disableRipple`,`disableRipple`,le$1],preserveContent:[2,`preserveContent`,`preserveContent`,le$1],backgroundColor:`backgroundColor`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`]},outputs:{selectedIndexChange:`selectedIndexChange`,focusChange:`focusChange`,animationDone:`animationDone`,selectedTabChange:`selectedTabChange`},exportAs:[`matTabGroup`],features:[Rc([{provide:Mn,useExisting:n}])],ngContentSelectors:a,decls:9,vars:8,consts:[[`tabHeader`,``],[`tabBodyWrapper`,``],[`tabNode`,``],[3,`indexFocused`,`selectFocusedIndex`,`selectedIndex`,`disableRipple`,`disablePagination`,`aria-label`,`aria-labelledby`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`id`,`mdc-tab--active`,`class`,`disabled`,`fitInkBarToContent`],[1,`mat-mdc-tab-body-wrapper`],[`role`,`tabpanel`,3,`id`,`class`,`content`,`position`,`animationDuration`,`preserveContent`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`click`,`cdkFocusChange`,`id`,`disabled`,`fitInkBarToContent`],[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`],[3,`cdkPortalOutlet`],[`role`,`tabpanel`,3,`_onCentered`,`_onCentering`,`_beforeCentering`,`id`,`content`,`position`,`animationDuration`,`preserveContent`]],template:function(f,l){f&1&&(Zn$2(),Po(0,`mat-tab-header`,3,0),t4(`indexFocused`,function(k){return l._focusChanged(k)})(`selectFocusedIndex`,function(k){return l.selectedIndex=k}),Mu(2,T,8,17,`div`,4,TM),Ic(),q1(4,M,1,0),Po(5,`div`,5,1),Mu(7,m,1,10,`mat-tab-body`,6,TM),Ic()),f&2&&(Nc(`selectedIndex`,l.selectedIndex||0)(`disableRipple`,l.disableRipple)(`disablePagination`,l.disablePagination),yu(`aria-label`,l.ariaLabel)(`aria-labelledby`,l.ariaLabelledby),bn(2),Cu(l._tabs),bn(2),Y1(l._isServer?4:-1),bn(),ut$1(`_mat-animation-noopable`,l._bodyAnimationsDisabled()),bn(2),Cu(l._tabs))},dependencies:[Yn,Dn,c_,dY,qZ,ge],styles:[`.mdc-tab {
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
`],encapsulation:2,changeDetection:1})})()}return n})();var he=class{index;tab};var Rn=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=se$1({type:n});static ɵinj=ae({imports:[Tt]})}return n})();var ve=new y$1(`bpa strapi templates`);var Wt=class ye{constructor(){this.type=W2.required({alias:`bpaStrapiBlock`}),this.template=p(st$2)}static{this.ɵfac=function(e){return new(e||ye)}}static{this.ɵdir=J$1({type:ye,selectors:[[`ng-template`,`bpaStrapiBlock`,``]],inputs:{type:[1,`bpaStrapiBlock`,`type`]}})}};var ea=class xe{constructor(){this.language=W2()}static{this.ɵfac=function(e){return new(e||xe)}}static{this.ɵcmp=(function(){return Se$1({type:xe,selectors:[[`bpa-code-renderer`]],inputs:{language:[1,`language`]},ngContentSelectors:[`*`],decls:3,vars:2,template:function(a,i){a&1&&(Zn$2(),lt$2(0,`pre`)(1,`code`),ft$2(2),Et()()),a&2&&(bn(),$2(i.language()?`language-`+i.language():``))},styles:[`pre[_ngcontent-%COMP%]{padding:1rem;background-color:#e1e1e1;overflow-x:auto}`],changeDetection:1})})()}};var na=class ke{constructor(){this.content=W2.required()}static{this.ɵfac=function(e){return new(e||ke)}}static{this.ɵcmp=(function(){let t=[`*`];function e(m,u){if(m&1&&(Po(0,`h1`),Tc(1,1),Ic()),m&2){wu();let f=VM(7);bn(),Nc(`ngTemplateOutlet`,f)}}function a(m,u){if(m&1&&(Po(0,`h2`),Tc(1,1),Ic()),m&2){wu();let f=VM(7);bn(),Nc(`ngTemplateOutlet`,f)}}function i(m,u){if(m&1&&(Po(0,`h3`),Tc(1,1),Ic()),m&2){wu();let f=VM(7);bn(),Nc(`ngTemplateOutlet`,f)}}function r(m,u){if(m&1&&(Po(0,`h4`),Tc(1,1),Ic()),m&2){wu();let f=VM(7);bn(),Nc(`ngTemplateOutlet`,f)}}function o(m,u){if(m&1&&(Po(0,`h5`),Tc(1,1),Ic()),m&2){wu();let f=VM(7);bn(),Nc(`ngTemplateOutlet`,f)}}function T(m,u){if(m&1&&(Po(0,`h6`),Tc(1,1),Ic()),m&2){wu();let f=VM(7);bn(),Nc(`ngTemplateOutlet`,f)}}function M(m,u){m&1&&ft$2(0)}return Se$1({type:ke,selectors:[[`bpa-heading-renderer`]],inputs:{content:[1,`content`]},ngContentSelectors:t,decls:8,vars:1,consts:[[`ngContent`,``],[3,`ngTemplateOutlet`]],template:function(u,f){if(u&1&&(Zn$2(),q1(0,e,2,1,`h1`)(1,a,2,1,`h2`)(2,i,2,1,`h3`)(3,r,2,1,`h4`)(4,o,2,1,`h5`)(5,T,2,1,`h6`),lu(6,M,1,0,`ng-template`,null,0,xC)),u&2){let l;Y1((l=f.content().level)===1?0:l===2?1:l===3?2:l===4?3:l===5?4:l===6?5:-1)}},dependencies:[CS],encapsulation:2,changeDetection:1})})()}};var aa=class Ce{constructor(){this.content=W2.required(),this.priority=W2(!1)}static{this.ɵfac=function(e){return new(e||Ce)}}static{this.ɵcmp=Se$1({type:Ce,selectors:[[`bpa-image-renderer`]],inputs:{content:[1,`content`],priority:[1,`priority`]},decls:1,vars:5,consts:[[3,`ngSrc`,`width`,`height`,`alt`,`priority`]],template:function(e,a){e&1&&Su(0,`img`,0),e&2&&Nc(`ngSrc`,a.content().image.url)(`width`,a.content().image.width)(`height`,a.content().image.height)(`alt`,a.content().image.alternativeText??a.content().image.caption??``)(`priority`,a.priority())},dependencies:[G$],encapsulation:2,changeDetection:1})}};var ia=class Te{constructor(){this.content=W2.required()}static{this.ɵfac=function(e){return new(e||Te)}}static{this.ɵcmp=(function(){return Se$1({type:Te,selectors:[[`bpa-link-renderer`]],inputs:{content:[1,`content`]},ngContentSelectors:[`*`],decls:2,vars:1,consts:[[3,`href`]],template:function(a,i){a&1&&(Zn$2(),lt$2(0,`a`,0),ft$2(1),Et()),a&2&&e4(`href`,i.content().url,Sv)},encapsulation:2,changeDetection:1})})()}};var oa=class Se{static{this.ɵfac=function(e){return new(e||Se)}}static{this.ɵcmp=(function(){return Se$1({type:Se,selectors:[[`bpa-quote-renderer`]],ngContentSelectors:[`*`],decls:2,vars:0,template:function(a,i){a&1&&(Zn$2(),lt$2(0,`blockquote`),ft$2(1),Et())},styles:[`blockquote[_ngcontent-%COMP%]{display:inline-block;position:relative;font-weight:100;font-size:1.2rem;line-height:1.4;margin:0;padding:1.5rem}blockquote[_ngcontent-%COMP%]:before, blockquote[_ngcontent-%COMP%]:after{position:absolute;color:#f1efe6;font-size:4rem}blockquote[_ngcontent-%COMP%]:before{content:"\\201c";left:0;top:0}blockquote[_ngcontent-%COMP%]:after{content:"\\201d";right:0;bottom:-2rem}`],changeDetection:1})})()}};var ra=class we{constructor(){this.content=W2.required(),this.textStyle=Mn$2(()=>{let t=this.content(),e=[t.underline?`underline`:void 0,t.strikethrough?`line-through`:void 0].filter(xt).join(` `);return[t.bold?`font-weight: bold`:void 0,t.italic?`font-style: italic`:void 0,e?`text-decoration: ${e}`:void 0].filter(xt).join(`; `)})}static{this.ɵfac=function(e){return new(e||we)}}static{this.ɵcmp=(function(){function t(i,r){if(i&1&&(lt$2(0,`code`),i4(1),Et()),i&2){let o=wu();tC(o.textStyle()),bn(),ia$1(o.content().text)}}function e(i,r){if(i&1&&(lt$2(0,`span`),i4(1),Et()),i&2){let o=wu();tC(o.textStyle()),bn(),ia$1(o.content().text)}}function a(i,r){if(i&1&&i4(0),i&2){let o=wu();ia$1(o.content().text)}}return Se$1({type:we,selectors:[[`bpa-text-renderer`]],inputs:{content:[1,`content`]},decls:3,vars:1,consts:[[3,`style`]],template:function(r,o){r&1&&q1(0,t,2,3,`code`,0)(1,e,2,3,`span`,0)(2,a,1,1),r&2&&Y1(o.content().code?0:o.textStyle().length?1:2)},encapsulation:2,changeDetection:1})})()}};var la=class $t{constructor(){this.content=W2.required(),this.debug=W2.required(),this.prioritizeFirstImage=W2(!1),this.templates=p(ve),this.firstImageIndex=Mn$2(()=>this.content().findIndex(t=>t.type===`image`)),this.isParagraph=t=>t.type===`paragraph`,this.isEmptyParagraph=t=>t.type===`paragraph`&&t.children.length===1&&t.children[0].type===`text`&&t.children[0].text===``,this.isText=t=>t.type===`text`,this.isLink=t=>t.type===`link`,this.isHeading=t=>t.type===`heading`,this.isCode=t=>t.type===`code`,this.isQuote=t=>t.type===`quote`,this.isList=t=>t.type===`list`,this.isImage=t=>t.type===`image`}groupItems(t){let e=[];for(let a of t.children)a.type===`list-item`?e.push({item:a,lists:[]}):e.length?e[e.length-1].lists.push(a):e.push({lists:[a]});return e}static{this.ɵfac=function(e){return new(e||$t)}}static{this.ɵcmp=(function(){let t=d=>({$implicit:d});function e(d,S){if(d&1&&Tc(0,2),d&2){let _=wu().$implicit;Nc(`ngTemplateOutlet`,S)(`ngTemplateOutletContext`,yC(2,t,_))}}function a(d,S){d&1&&Su(0,`br`)}function i(d,S){if(d&1&&(Po(0,`p`),Su(1,`bpa-inner-strapi-renderer`,6),Ic()),d&2){let _=wu().$implicit,v=wu();bn(),Nc(`content`,_.children)(`debug`,v.debug())}}function r(d,S){if(d&1&&Su(0,`bpa-text-renderer`,3),d&2){let _=wu().$implicit;Nc(`content`,_)}}function o(d,S){if(d&1&&(Po(0,`bpa-link-renderer`,3),Su(1,`bpa-inner-strapi-renderer`,6),Ic()),d&2){let _=wu().$implicit,v=wu();Nc(`content`,_),bn(),Nc(`content`,_.children)(`debug`,v.debug())}}function T(d,S){if(d&1&&(Po(0,`bpa-quote-renderer`),Su(1,`bpa-inner-strapi-renderer`,6),Ic()),d&2){let _=wu().$implicit,v=wu();bn(),Nc(`content`,_.children)(`debug`,v.debug())}}function M(d,S){if(d&1&&(Po(0,`bpa-code-renderer`,4),Su(1,`bpa-inner-strapi-renderer`,6),Ic()),d&2){let _=wu().$implicit,v=wu();Nc(`language`,_.language),bn(),Nc(`content`,_.children)(`debug`,v.debug())}}function m(d,S){if(d&1&&(Po(0,`bpa-heading-renderer`,3),Su(1,`bpa-inner-strapi-renderer`,6),Ic()),d&2){let _=wu().$implicit,v=wu();Nc(`content`,_),bn(),Nc(`content`,_.children)(`debug`,v.debug())}}function u(d,S){if(d&1&&Tc(0,2),d&2){let _=wu().$implicit;wu();let v=VM(3);Nc(`ngTemplateOutlet`,v)(`ngTemplateOutletContext`,yC(2,t,_))}}function f(d,S){if(d&1&&Su(0,`bpa-image-renderer`,5),d&2){let _=wu(),v=_.$implicit,O=_.$index,De=wu();Nc(`content`,v)(`priority`,De.prioritizeFirstImage()&&O===De.firstImageIndex())}}function l(d,S){if(d&1&&(Po(0,`p`),i4(1),CC(2,`json`),Ic()),d&2){let _=wu().$implicit;bn(),Ac(` Not supported type: `,_C(2,1,_),` `)}}function C(d,S){if(d&1&&q1(0,e,1,4,`ng-container`,2)(1,a,1,0,`br`)(2,i,2,2,`p`)(3,r,1,1,`bpa-text-renderer`,3)(4,o,2,3,`bpa-link-renderer`,3)(5,T,2,2,`bpa-quote-renderer`)(6,M,2,3,`bpa-code-renderer`,4)(7,m,2,3,`bpa-heading-renderer`,3)(8,u,1,4,`ng-container`,2)(9,f,1,2,`bpa-image-renderer`,5)(10,l,3,3,`p`),d&2){let _,v=S.$implicit,O=wu();Y1((_=O.templates()[v.type])?0:O.isEmptyParagraph(v)?1:O.isParagraph(v)?2:O.isText(v)?3:O.isLink(v)?4:O.isQuote(v)?5:O.isCode(v)?6:O.isHeading(v)?7:O.isList(v)?8:O.isImage(v)?9:O.debug()?10:-1,_)}}function k(d,S){if(d&1&&(Po(0,`ol`),Tc(1,2),Ic()),d&2){let _=wu().$implicit;wu();let v=VM(5);bn(),Nc(`ngTemplateOutlet`,v)(`ngTemplateOutletContext`,yC(2,t,_))}}function E(d,S){if(d&1&&(Po(0,`ul`),Tc(1,2),Ic()),d&2){let _=wu().$implicit;wu();let v=VM(5);bn(),Nc(`ngTemplateOutlet`,v)(`ngTemplateOutletContext`,yC(2,t,_))}}function ht(d,S){if(d&1&&q1(0,k,2,4,`ol`)(1,E,2,4,`ul`),d&2){let _=S.$implicit;Y1(_.format===`ordered`?0:1)}}function Qt(d,S){if(d&1&&Su(0,`bpa-inner-strapi-renderer`,6),d&2){let _=wu().$implicit,v=wu(2);Nc(`content`,_.item.children)(`debug`,v.debug())}}function Kt(d,S){if(d&1&&Tc(0,2),d&2){let _=S.$implicit;wu(3);let v=VM(3);Nc(`ngTemplateOutlet`,v)(`ngTemplateOutletContext`,yC(2,t,_))}}function Ln(d,S){if(d&1&&(Po(0,`li`),q1(1,Qt,1,2,`bpa-inner-strapi-renderer`,6),Mu(2,Kt,1,4,`ng-container`,2,IM),Ic()),d&2){let _=S.$implicit;bn(),Y1(_.item?1:-1),bn(),Cu(_.lists)}}function zn(d,S){if(d&1&&Mu(0,Ln,4,1,`li`,null,IM),d&2){let _=S.$implicit,v=wu();Cu(v.groupItems(_))}}return Se$1({type:$t,selectors:[[`bpa-inner-strapi-renderer`]],inputs:{content:[1,`content`],debug:[1,`debug`],prioritizeFirstImage:[1,`prioritizeFirstImage`]},decls:6,vars:0,consts:[[`list`,``],[`items`,``],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`content`],[3,`language`],[3,`content`,`priority`],[3,`content`,`debug`]],template:function(S,_){S&1&&(Mu(0,C,11,1,null,null,IM),lu(2,ht,2,1,`ng-template`,null,0,xC)(4,zn,2,0,`ng-template`,null,1,xC)),S&2&&Cu(_.content())},dependencies:[$t,ra,ia,na,ea,oa,aa,CS,ES],encapsulation:2,changeDetection:1})})()}};var En=class qt{constructor(){this.content=W2.required(),this.debug=W2(!1),this.prioritizeFirstImage=W2(!1),this.blocks=UC(Wt),this.parentTemplates=p(ve,{optional:!0,skipSelf:!0}),this.templates=Mn$2(()=>L(L({},this.parentTemplates?.()),Object.fromEntries(this.blocks().map(t=>[t.type(),t.template]))))}static{this.ɵfac=function(e){return new(e||qt)}}static{this.ɵcmp=Se$1({type:qt,selectors:[[`bpa-strapi-renderer`]],contentQueries:function(e,a,i){e&1&&kc(i,a.blocks,Wt,4),e&2&&Du()},inputs:{content:[1,`content`],debug:[1,`debug`],prioritizeFirstImage:[1,`prioritizeFirstImage`]},features:[Rc([{provide:ve,useFactory:()=>p(qt).templates}])],decls:1,vars:3,consts:[[3,`content`,`debug`,`prioritizeFirstImage`]],template:function(e,a){e&1&&Su(0,`bpa-inner-strapi-renderer`,0),e&2&&Nc(`content`,a.content())(`debug`,a.debug())(`prioritizeFirstImage`,a.prioritizeFirstImage())},dependencies:[la],styles:[`[_nghost-%COMP%]{white-space:pre-line}`],changeDetection:1})}};var sa=(n,x)=>x.key;function da(n,x){if(n&1&&(Po(0,`li`,1)(1,`span`,2),i4(2),Ic(),Po(3,`div`,3)(4,`h3`),i4(5),CC(6,`translate`),Ic(),Po(7,`p`),i4(8),CC(9,`translate`),Ic(),Su(10,`app-code-block`,4),Ic()()),n&2){let t=x.$implicit,e=x.$index;bn(2),ia$1(e+1),bn(3),ia$1(_C(6,5,`content.headline.`+t.key)),bn(3),ia$1(_C(9,7,`content.text.`+t.key)),bn(2),Nc(`code`,t.code)(`language`,t.language)}}var Bn=(()=>{class n{constructor(){this.install=`npm install @bolzplatzarena/components @angular/material @fortawesome/angular-fontawesome @fortawesome/free-solid-svg-icons @ngx-translate/core`,this.providers=`import { bootstrapApplication } from '@angular/platform-browser';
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
}`,this.steps=[{key:`install`,language:`bash`,code:this.install},{key:`providers`,language:`typescript`,code:this.providers},{key:`entry_points`,language:`typescript`,code:this.entryPoints},{key:`translations`,language:`json`,code:this.translations}]}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Se$1({type:n,selectors:[[`app-getting-started`]],decls:6,vars:3,consts:[[1,`steps`],[1,`step`],[`aria-hidden`,`true`,1,`number`],[1,`body`],[3,`code`,`language`]],template:function(e,a){e&1&&(Po(0,`h2`),i4(1),CC(2,`translate`),Ic(),Po(3,`ol`,0),Mu(4,da,11,9,`li`,1,sa),Ic()),e&2&&(bn(),ia$1(_C(2,1,`content.headline.getting_started`)),bn(3),Cu(a.steps))},dependencies:[oe,fZ],styles:[`[_nghost-%COMP%]{display:block;max-width:960px;padding-bottom:32px}.steps[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0}.step[_ngcontent-%COMP%]{display:flex;gap:16px;position:relative}.step[_ngcontent-%COMP%]:not(:last-child):before{content:"";position:absolute;top:40px;bottom:0;left:15px;width:2px;background:#e0e0e0}.number[_ngcontent-%COMP%]{flex:none;display:grid;place-items:center;width:32px;height:32px;margin-top:16px;border-radius:50%;background:#3f51b5;color:#fff;font-weight:600}.body[_ngcontent-%COMP%]{flex:1;min-width:0}.body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#555;line-height:1.6}`]})}}return n})();var Ie={};oz(Ie,{bpa:()=>ma,content:()=>ca,default:()=>ua,dialog:()=>pa,hero:()=>ba});var ca={code:{copy:`Code kopieren`,copied:`Kopiert!`},text:{"1":`Dies ist eine Sammlungen von Komponenten welche auf Basis von Angular Material gebaut wurden. Zudem finden sich hier noch diverse Helferlein, welche euch das Arbeiten möglichst vereinfachen sollen.`,examples:`Hier findet man viele praktische Beispiele.`,table:`Einfache Implementierung der Tabelle, welche viele Sachen abnimmt und es daher einfach machen die Material Table zu nutzen.`,column:`Erweiterte Spaltenkonfiguration (columnConfig) ist verfügbar für:`,options:`Inputs von bpa-table:`,enum:`Enums sind toll, Enums sind wichtig. Aber manchmal sind sie schwer zu nutzen, vor allem in Tempülates.<br>Hier findet ihr Tools die euch unterstützen.`,enum_options:`Dies ist eine Methode um aus einem Enum eine Datenquelle für ein Dropdown zu machen und dabei die Werte auch noch zu übersetzen.`,pipe:`Die Pipe gibt euch die Möglichkeit den Enum-Schlüssel in einer View zu nutzen. Dies ist vor allem dann wichtig, wenn das Enum nicht auf einem String basiert.`,dialogs:`Diese Bibliothek gibt einige Möglichkeiten, einfach Dialoge zu erstellen und vorgefertigte Dialoge zu nutzen.`,strapi:`Der Strapi-Renderer stellt Rich-Text-Blöcke aus Strapi (Absätze, Überschriften, Listen, Zitate, Code, Bilder und Links) dar. Mit debug = true werden nicht unterstützte Knoten als JSON ausgegeben. Bilder werden lazy geladen; steht oben ein Bild im sichtbaren Bereich, lädt prioritizeFirstImage = true das erste Bild sofort mit hoher Priorität (dazu ein preconnect zum Bildserver in index.html eintragen).`,strapi_custom:`Mit ng-template bpaStrapiBlock ersetzt man die Darstellung eines Blocktyps, hier die der Zitate:`,loading_button:`Unterschiedliche Varianten des Loading-Buttons. Der Button ruft die übergebene Funktion auf, zeigt einen Spinner und bleibt deaktiviert, bis das zurückgegebene Promise abgeschlossen ist (auch im Fehlerfall).`,install:`Installiere die Bibliothek zusammen mit ihren Peer Dependencies.`,providers:`Ein Modul ist nicht nötig: Komponenten, Pipes und der DialogService werden direkt importiert bzw. injiziert, die Tabelle registriert ihre Icons selbst. Stelle ngx-translate bereit und optional providePaginatorTexts(), damit der Paginator der Tabelle übersetzt wird. Wer eigene Texte möchte, stellt stattdessen einen eigenen MatPaginatorIntl bereit.`,entry_points:`Jede Funktion hat einen eigenen Entry Point (table, dialog, button, strapi), damit nur gebündelt wird, was auch genutzt wird. Der Haupteinstieg enthält nur die Enum-Helfer und kommt ohne Angular Material aus.`,translations:`Alle Texte der Komponenten werden über ngx-translate übersetzt. Diese Schlüssel müssen in den Übersetzungsdateien vorhanden sein (oder man stellt einen eigenen MatPaginatorIntl bereit).`,outputs:`Outputs von bpa-table:`,actions_example:`Dieses Beispiel aktiviert über den Input actions das Aktionsmenü und den Klick auf eine Zeile.`,custom_example:`Die Tabelle ist nach Level sortiert, der Name ist eine eigene Zelle und Befördern gibt es nur unter Level 100.`,search:`Suchen`,columns_doc:{date:`type: ColumnType.Date - der Wert (Date, ISO-String oder Zeitstempel) wird mit der Date-Pipe formatiert und chronologisch sortiert`,enum:`type: ColumnType.Enum, args: MyEnum - der Enum-Schlüssel wird über translateKey + Spalte + '.' + Schlüssel übersetzt`,number:`type: ColumnType.Number - die Spalte wird numerisch sortiert`,getter:`getter: (item) => Wert - eigener Wert zum Anzeigen und Sortieren`,css:`cssClass - CSS-Klasse für alle Zellen der Spalte, z. B. für Breite oder Ausrichtung`,format:`format - Format für Datumsspalten wie bei der Date-Pipe, z. B. 'short' oder 'dd.MM.yyyy'`,cell:`ng-template bpaCell="spalte" - eigener Inhalt für die Zellen einer Spalte, let-item liefert die Zeile`},options_doc:{columns:`columns (Pflicht) - die anzuzeigenden Eigenschaften in dieser Reihenfolge`,dataset:`dataset - die Daten; null oder undefined zeigt den Ladezustand`,translate_key:`translateKey (Standard: 'core.components.table.') - Präfix der Übersetzungsschlüssel für Spaltenköpfe, Enum-Werte und Aktionen`,column_config:`columnConfig - Konfiguration pro Spalte, siehe oben`,sortable:`sortable (Standard: true) - auf false setzen, um die Sortierung zu deaktivieren`,paging:`paging (Standard: true) - auf false setzen, um den Paginator auszublenden`,page_size_options:`pageSizeOptions (Standard: [10, 20, 50]) - wählbare Seitengrößen`,progress_bar:`progressBar (Standard: 'always') - 'always', 'never' oder 'auto' (nur während des Ladens)`,actions:`actions (Standard: alles false) - { delete, edit, rowClicked } aktiviert das Aktionsmenü und den Klick auf eine Zeile`,icons:`editIcon / deleteIcon (Standard: 'address-card' / 'skull-crossbones') - Font-Awesome-Icons der Aktionen`,row_actions:`rowActions - weitere Aktionen für das Menü: { name, icon, action, visible? }; der Text kommt aus translateKey + 'action.' + name`,default_sort:`defaultSort - Startsortierung, z. B. { active: 'name', direction: 'asc' }`,filter:`filter - zeigt nur Zeilen, die den Text in einer der sichtbaren Spalten enthalten`},outputs_doc:{row_clicked:`rowClicked - eine Zeile wurde angeklickt (benötigt actions.rowClicked)`,edit:`editEvent - die Aktion Bearbeiten wurde gewählt (benötigt actions.edit)`,delete:`deleteEvent - die Aktion Löschen wurde gewählt (benötigt actions.delete)`},button_doc:{type:`type (Pflicht) - 'raised', 'stroked', 'flat', 'text' oder 'icon'`,function:`function - () => Promise<void> | void, wird beim Klick aufgerufen; als Arrow-Function-Property definieren, wenn this benötigt wird`,color:`color (Standard: 'primary') - 'primary', 'accent' oder 'warn'`,disabled:`disabled (Standard: false) - deaktiviert den Button`,submit:`submit (Standard: false) - schickt das umgebende Formular ab`,aria_label:`ariaLabel - Beschriftung für Screenreader, nötig bei type 'icon'`}},headline:{custom_table:`Filter, eigene Zellen und eigene Aktionen`,first:`Bolzplatzarena Components`,examples:`Beispiele`,table:`Die Tabelle`,options:`Optionen`,enum:`Enum Helferlein`,enum_options:`Select Options mit Enumerationen`,pipe:`Pipe`,static_data:`Verwendung von statischen Daten`,no_paging:`Verwendung ohne Paging`,observables:`Verwendung von Observables`,dialogs:`Verwendung von Dialogen`,strapi:`Strapi Renderer`,getting_started:`Einrichtung`,install:`Installation`,providers:`Provider`,entry_points:`Entry Points`,translations:`Benötigte Übersetzungen`,outputs:`Outputs`,loading_button:`Loading-Button`}};var ma={global:{no:`Abbrechen`,okay:`Okay`},components:{table:{"items-per-page":`Einträge pro Seite`,page:`Seite {{ page }} von {{ amountPages }}`,"next-page":`Nächste Seite`,"last-page":`Letzte Seite`,"first-page":`Erste Seite`,"previous-page":`Vorherige Seite`,loading:`Tabelle wird geladen`,empty:`Keine Einträge`}}};var ba={components:{"hero-list":{name:`Name`,level:`Level`,type:`Type`,"type.hammer":`Hammer`,"type.fighter":`Fighter`,"type.spy":`Spion`,"type.scientist":`Wissenschaftler`,health:`Health`,birthday:`Birthday`,custom:`Custom`,actions:`Actions`,action:{edit:`Mehr Details`,promote:`Befördern`,delete:`Entlassen`}}},types:{fighter:`Fighter`,hammer:`Thor`,scientist:`Wissenschaftler`,spy:`Spion`}};var pa={confirm_delete:{title:`Löschen bestätigen`,content:`Wollen Sie diesen Eintrag wirklich löschen?`,okay:`Löschen`,cancel:`Behalten`},simple_dialog:{title:`Einfacher Dialog`,content:`Dies ist ein einfacher Dialog. Der Inhalt muss komplett selbst gestaltet werden. Allerdings kann man den Dialog bereits mit ESC schließen.`},confirmation:{title:`Bestätigung`,content:`Der Service bietet die Möglichkeit nach eine Bestätigung zu fragen. Dabei kann man das Ergebnis selbst auswerden oder die Methode, welche aufgerufen werden soll gleich mitliefern.`,result:`confirm(translateKey) liefert ein Promise mit true oder false:`,action:`confirm(translateKey, action) ruft die Aktion nur bei Okay auf und wartet auf sie:`,options:`Knopftexte (okayKey, cancelKey) und Optionen des Material-Dialogs wie width gibt man als letzten Parameter mit:`},layout:{title:`Layout gleich mitliefern lassen`,content:`Keine Lust Überschrift und Buttons jedesmal zu schreiben? Dann kann man einfach eine Basis-Componente nutzen, welche die Überschrift und die Headline direkt mitliefern.`,form:`Hier gibt es ein Beispiel mit einem Formular. Dieses Formular wird in einem Dialog angezeigt und kann auch direkt validiert werden.`},keyboard:{title:`Tastatur`,content:`Dialoge, die von DialogComponent erben, schließen mit Escape (registerEscKey, Standard: true). Mit registerEnterKey = true wird mit Enter abgeschickt; ein FormDialogComponent schickt nur ein gültiges Formular ab.`}};var ua={content:ca,bpa:ma,hero:ba,dialog:pa};var Me={};oz(Me,{bpa:()=>ha,content:()=>ga,default:()=>va,dialog:()=>_a,hero:()=>fa});var ga={code:{copy:`Copy code`,copied:`Copied!`},text:{"1":`This is a collection of components build on top of angular material to make it easier to use it. Additionally little helpers could be found.`,examples:`Collection of conmponents and utilities based on the angular material library.`,table:`Easy way to use a table, without the need to implement the headers and columns by your own.`,column:`Custom column configuration (columnConfig) is available for:`,options:`Inputs of bpa-table:`,enum:`Sometimes it is hard to handle enums, but it is important to use an enum instead of just using a number or a string.
    <br>Here you can find some little helpers, which enable you to use enum for material select or in the tempalte as a
    string very easily.`,enum_options:`Easy way to use a typescript enum as source of the material select.`,pipe:`The pipe provides an easy way to get the selected key of an enumeration in the template.`,dialogs:`This library provides a way to use dialogs in your application.`,strapi:`The Strapi renderer displays rich text blocks from Strapi (paragraphs, headings, lists, quotes, code, images and links). With debug = true unsupported nodes are printed as JSON. Images are loaded lazily; if the content starts with an image above the fold, prioritizeFirstImage = true loads the first image eagerly with high priority (add a preconnect to the image host in index.html).`,strapi_custom:`Use ng-template bpaStrapiBlock to replace the output of a block type, here of quotes:`,loading_button:`Different variants of the loading button. The button calls the given function, shows a spinner and stays disabled until the returned promise is settled (also if it fails).`,install:`Install the library together with its peer dependencies.`,providers:`No module is needed: components, pipes and the DialogService are imported or injected directly, and the table registers its own icons. Provide ngx-translate and optionally providePaginatorTexts() to translate the table paginator. For custom texts provide your own MatPaginatorIntl instead.`,entry_points:`Every feature has its own entry point (table, dialog, button, strapi), so you only bundle what you use. The primary entry point only contains the enum helpers and has no Angular Material dependency.`,translations:`All texts of the components are translated with ngx-translate. Add these keys to your translation files (or provide your own MatPaginatorIntl).`,outputs:`Outputs of bpa-table:`,actions_example:`This example enables the actions menu and the row click via the actions input.`,custom_example:`The table is sorted by level, the name is a custom cell, and promote is only available below level 100.`,search:`Search`,columns_doc:{date:`type: ColumnType.Date - the value (Date, ISO string or timestamp) is formatted with the date pipe and sorted chronologically`,enum:`type: ColumnType.Enum, args: MyEnum - the enum key is translated with translateKey + column + '.' + key`,number:`type: ColumnType.Number - the column is sorted numerically`,getter:`getter: (item) => value - custom value to display and to sort by`,css:`cssClass - CSS class for all cells of the column, e.g. for width or alignment`,format:`format - format of date columns as in the date pipe, e.g. 'short' or 'dd.MM.yyyy'`,cell:`ng-template bpaCell="column" - custom content for the cells of a column, let-item provides the row`},options_doc:{columns:`columns (required) - the properties to show, in this order`,dataset:`dataset - the data; null or undefined shows the loading state`,translate_key:`translateKey (default: 'core.components.table.') - prefix of the translation keys for headers, enum values and actions`,column_config:`columnConfig - configuration per column, see above`,sortable:`sortable (default: true) - set to false to disable sorting`,paging:`paging (default: true) - set to false to hide the paginator`,page_size_options:`pageSizeOptions (default: [10, 20, 50]) - selectable page sizes`,progress_bar:`progressBar (default: 'always') - 'always', 'never' or 'auto' (only while loading)`,actions:`actions (default: all false) - { delete, edit, rowClicked } enables the actions menu and the row click`,icons:`editIcon / deleteIcon (default: 'address-card' / 'skull-crossbones') - Font Awesome icons of the actions`,row_actions:`rowActions - more actions for the menu: { name, icon, action, visible? }; the label is translated with translateKey + 'action.' + name`,default_sort:`defaultSort - initial sorting, e.g. { active: 'name', direction: 'asc' }`,filter:`filter - shows only rows that contain the text in one of the visible columns`},outputs_doc:{row_clicked:`rowClicked - a row was clicked (requires actions.rowClicked)`,edit:`editEvent - the edit action was chosen (requires actions.edit)`,delete:`deleteEvent - the delete action was chosen (requires actions.delete)`},button_doc:{type:`type (required) - 'raised', 'stroked', 'flat', 'text' or 'icon'`,function:`function - () => Promise<void> | void, called on click; use an arrow function property if it needs this`,color:`color (default: 'primary') - 'primary', 'accent' or 'warn'`,disabled:`disabled (default: false) - disables the button`,submit:`submit (default: false) - submits the surrounding form`,aria_label:`ariaLabel - label for screen readers, needed for type 'icon'`}},headline:{custom_table:`Filter, custom cells and custom actions`,first:`Bolzplatzarena Components`,examples:`Examples`,table:`The table`,options:`Options`,enum:`Enum Helper`,enum_options:`Select Options with enumeration`,select:`Select options with enumeration`,pipe:`Pipe`,static_data:`Using of static data`,no_paging:`No paging`,observables:`Using of observables`,dialogs:`Usage of dialogs`,strapi:`Strapi renderer`,getting_started:`Getting started`,install:`Installation`,providers:`Providers`,entry_points:`Entry points`,translations:`Required translations`,outputs:`Outputs`,loading_button:`Loading button`}};var ha={global:{no:`Cancel`,okay:`Okay`},components:{table:{"items-per-page":`Items per page`,page:`Page {{ page }} of {{ amountPages }}`,"next-page":`Next page`,"last-page":`Last page`,"first-page":`First page`,"previous-page":`Previous page`,loading:`Loading table`,empty:`No entries`}}};var fa={components:{"hero-list":{name:`Name`,level:`Level`,type:`Type`,"type.hammer":`Hammer`,"type.fighter":`Fighter`,"type.spy":`Spy`,"type.scientist":`Scientist`,health:`Health`,birthday:`Birthday`,custom:``,actions:`Actions`,action:{edit:`More Details`,promote:`Promote`,delete:`Kill`}}},types:{fighter:`Fighter`,hammer:`Thor`,scientist:`Scientist`,spy:`Spy`}};var _a={confirm_delete:{title:`Confirm delete`,content:`Do you really want to delete this item?`,okay:`Delete`,cancel:`Keep`},simple_dialog:{title:`Simple Dialog`,content:`This is a simple dialog without any special features in it. But it brings already the possibility to use esc key to close the dialog.`},confirmation:{title:`Confirmation Dialog`,content:`The service provides several function to handle confirmation. Either you handle the result of the confirmation screen by you own or you give already the function which needs to be called (or not) if the okay button is clicked.`,result:`confirm(translateKey) returns a promise with true or false:`,action:`confirm(translateKey, action) calls the action only if okay is clicked and waits for it:`,options:`Pass button texts (okayKey, cancelKey) and options of the Material dialog such as width as the last parameter:`},layout:{title:`Use layout`,content:`Well, all the dialogs should look like the others. So you can use a simple component which provides the layout with headline, okay and cancel button.`,form:`Here you can find a simple form, it is displayed in the dialog, the form is validated and the submit button is disabled until the form is valid.`},keyboard:{title:`Keyboard`,content:`Dialogs extending DialogComponent close on Escape (registerEscKey, default: true). Set registerEnterKey to true to submit with Enter; a FormDialogComponent only submits a valid form.`}};var va={content:ga,bpa:ha,hero:fa,dialog:_a};var ya=()=>[import(`./chunk-B6iqU5sN.js`).then(n=>n.TableComponent)];var xa=()=>[import(`./chunk-oivAZgCt.js`).then(n=>n.FullTableComponent)];var ka=()=>[import(`./chunk-Bq0Kb8Ji.js`).then(n=>n.DialogsComponent)];var Ca=()=>[import(`./chunk-jix3GDNI.js`).then(n=>n.EnumComponent)];var Ta=()=>[import(`./chunk-zbmMaAJ0.js`).then(n=>n.LoadingComponent)];var Sa=()=>[Wt,En,import(`./chunk-Dimk7bWP.js`).then(n=>n.CodeBlockComponent),fZ];function wa(n,x){n&1&&(Po(0,`section`,0),Su(1,`app-table`),Ic())}function Ia(n,x){n&1&&(fu(0,wa,2,0),DM(1,0,ya),zM())}function Ma(n,x){n&1&&Su(0,`app-full-table`,12)}function Da(n,x){n&1&&(fu(0,Ma,1,0),DM(1,0,xa),zM())}function Na(n,x){n&1&&(Po(0,`section`,0),Su(1,`app-dialogs`),Ic())}function Ra(n,x){n&1&&(fu(0,Na,2,0),DM(1,0,ka),zM())}function Ea(n,x){n&1&&(Po(0,`section`,0),Su(1,`app-enum`),Ic())}function Ba(n,x){n&1&&(fu(0,Ea,2,0),DM(1,0,Ca),zM())}function Aa(n,x){n&1&&(Po(0,`section`,0),Su(1,`app-loading`),Ic())}function Pa(n,x){n&1&&(fu(0,Aa,2,0),DM(1,0,Ta),zM())}function La(n,x){if(n&1&&(Po(0,`strong`),i4(1,`„`),Su(2,`bpa-strapi-renderer`,16),i4(3,`“`),Ic()),n&2){let t=x.$implicit;bn(2),Nc(`content`,t.children)}}function za(n,x){if(n&1&&(Po(0,`section`,0)(1,`h2`),i4(2),CC(3,`translate`),Ic(),Po(4,`p`),i4(5),CC(6,`translate`),Ic(),Po(7,`div`,13),Su(8,`bpa-strapi-renderer`,14),Ic(),Su(9,`app-code-block`,15),Po(10,`p`),i4(11),CC(12,`translate`),Ic(),Po(13,`div`,13)(14,`bpa-strapi-renderer`,16),lu(15,La,4,1,`ng-template`,17),Ic()(),Su(16,`app-code-block`,15),Ic()),n&2){let t=wu(2);bn(2),ia$1(_C(3,8,`content.headline.strapi`)),bn(3),ia$1(_C(6,10,`content.text.strapi`)),bn(3),Nc(`content`,t.strapiContent)(`debug`,!0),bn(),Nc(`code`,t.strapiExample),bn(2),ia$1(_C(12,12,`content.text.strapi_custom`)),bn(3),Nc(`content`,t.strapiQuote),bn(2),Nc(`code`,t.strapiCustomExample)}}function Fa(n,x){n&1&&(fu(0,za,17,14),DM(1,0,Sa),zM())}var An=(()=>{class n{constructor(){this.translate=p(zl),this.strapiExample=`<bpa-strapi-renderer [content]="content" [debug]="true"></bpa-strapi-renderer>

<!-- content starts with an image above the fold -->
<bpa-strapi-renderer [content]="content" [prioritizeFirstImage]="true"></bpa-strapi-renderer>`,this.strapiCustomExample=`<bpa-strapi-renderer [content]="content">
  <ng-template bpaStrapiBlock="quote" let-node>
    <strong>\u201E<bpa-strapi-renderer [content]="node.children"></bpa-strapi-renderer>\u201C</strong>
  </ng-template>
</bpa-strapi-renderer>`,this.strapiQuote=[{type:`quote`,children:[{type:`text`,text:`Mein cooles Zitat`}]}],this.strapiContent=[{type:`image`,image:{name:`0870ac59-5bf8-4a95-b08c-6eed753b9c9d-technical-system-update.jpeg`,alternativeText:`Ein Roboterarm hantiert an einem Chip. Das Bild ist im Comic-Stil.`,url:`https://cms.bolzplatzarena.net/uploads/0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794.jpeg`,caption:`Ein Roboterarm hantiert an einem Chip. Das Bild ist im Comic-Stil.`,width:1024,height:1024,formats:{thumbnail:{name:`thumbnail_0870ac59-5bf8-4a95-b08c-6eed753b9c9d-technical-system-update.jpeg`,hash:`thumbnail_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794`,ext:`.jpeg`,mime:`image/jpeg`,path:null,width:156,height:156,size:9.83,sizeInBytes:9829,url:`/uploads/thumbnail_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794.jpeg`},small:{name:`small_0870ac59-5bf8-4a95-b08c-6eed753b9c9d-technical-system-update.jpeg`,hash:`small_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794`,ext:`.jpeg`,mime:`image/jpeg`,path:null,width:500,height:500,size:81.62,sizeInBytes:81619,url:`/uploads/small_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794.jpeg`},medium:{name:`medium_0870ac59-5bf8-4a95-b08c-6eed753b9c9d-technical-system-update.jpeg`,hash:`medium_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794`,ext:`.jpeg`,mime:`image/jpeg`,path:null,width:750,height:750,size:170.59,sizeInBytes:170594,url:`/uploads/medium_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794.jpeg`},large:{name:`large_0870ac59-5bf8-4a95-b08c-6eed753b9c9d-technical-system-update.jpeg`,hash:`large_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794`,ext:`.jpeg`,mime:`image/jpeg`,path:null,width:1e3,height:1e3,size:283.43,sizeInBytes:283431,url:`/uploads/large_0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794.jpeg`}},hash:`0870ac59_5bf8_4a95_b08c_6eed753b9c9d_technical_system_update_fc62b44794`,ext:`.jpeg`,mime:`image/jpeg`,size:270.14,previewUrl:null,provider:`local`,provider_metadata:null,createdAt:`2024-12-29T10:10:21.272Z`,updatedAt:`2024-12-29T10:15:22.733Z`},children:[{type:`text`,text:``}]},{type:`heading`,children:[{type:`text`,text:`Headline 1`}],level:1},{type:`heading`,children:[{type:`text`,text:`Headline 2`}],level:2},{type:`heading`,children:[{type:`text`,text:`Headline 3`}],level:3},{type:`heading`,children:[{type:`text`,text:`Headline 4`}],level:4},{type:`heading`,children:[{type:`text`,text:`Headline 5`}],level:5},{type:`heading`,children:[{type:`text`,text:`Headline 6`}],level:6},{type:`list`,format:`ordered`,children:[{type:`list-item`,children:[{type:`text`,text:`Test`}]},{type:`list-item`,children:[{type:`text`,text:`Test 2`}]},{type:`list-item`,children:[{type:`text`,text:`Test 3`}]}]},{type:`list`,format:`unordered`,children:[{type:`list-item`,children:[{type:`text`,text:`Bullet 1`}]},{type:`list-item`,children:[{type:`text`,text:`Bullet 2`}]},{type:`list-item`,children:[{type:`text`,text:`Bullet 3`}]}]},{type:`quote`,children:[{type:`text`,text:`Mein cooles Zitat`}]},{type:`code`,children:[{type:`text`,text:`var test = '';`}],language:`plaintext`},{type:`paragraph`,children:[{type:`text`,text:``}]},{type:`paragraph`,children:[{type:`text`,text:``}]},{type:`paragraph`,children:[{type:`text`,text:``}]},{type:`paragraph`,children:[{type:`text`,text:``}]},{type:`paragraph`,children:[{type:`text`,text:`Seit einigen Wochen nutze ich Matomo für die Analyse der Nutzung von Webseiten. Nach dem letzten Update wollte ich die Tutorials zu Ende machen, welche man als Administrator angezeigt bekommt. Man hat das Gefühl, dass man so das System näher kennen lernt. Allerdings kann man im System etwas einstellen, was man nun so nicht erwartet hat. Vor allem wenn man vielleicht eine Sache nicht ganz zu Ende gebracht hat.`}]},{type:`paragraph`,children:[{type:`text`,text:`Wie bemerkt man den "Fehler": Sowohl in der App als auch im Dashboard der Webanwendung fallen die Zahlen im Graph der letzten Besuche auf 0. Dabei bleiben die "`},{type:`text`,text:`alten`,underline:!0},{type:`text`,text:`" Daten erhalten. Die Daten des aktuellen Tages - also das Besucher-Log - war aber weiterhin gefüllt.`}]},{type:`paragraph`,children:[{type:`text`,text:`Matomo schlug vor, die Art der Archivierung von Daten zu ändern. Leichtgläubig bin ich davon ausgegangen, dass es sich um alte Daten handelt, welche ich mir nicht mehr ansehen will, weil diese eben veraltet sind. Aber es handelte sich um die Umwandlung von Daten des aktuellen Tages in die historische Daten. `}]},{type:`paragraph`,children:[{type:`text`,text:`Was ich also eingestellt hatte, war dass diese Umwandlung nicht mehr ständig passiert. Stattdessen sollte man eine Cronjob einrichtigen oder eine Alternativ dazu. Das hatte ich aber schlichtweg vergessen.`}]},{type:`paragraph`,children:[{type:`text`,text:`Was man also tun kann, ist auf folgender Seite beschrieben: `},{type:`link`,url:`https://matomo.org/docs/setup-auto-archiving/#web-cron-when-your-web-host-does-not-support-cron-tasks`,children:[{type:`text`,text:`https://matomo.org/docs/setup-auto-archiving/#web-cron-when-your-web-host-does-not-support-cron-tasks`}]},{text:``,type:`text`}]},{type:`paragraph`,children:[{type:`text`,text:`Wer schneller Unterstützung bzw. eine kleine Lösung benötigt. Ruft die Archivierung unter Nutzung des Auth Tokenes einfach selber auf:`}]},{type:`paragraph`,children:[{type:`text`,text:`https://DOMAIN/PFAD/matomo/misc/cron/archive.php?token_auth=TOKEN`}]},{type:`paragraph`,children:[{type:`text`,text:`Man muss nur `},{type:`text`,text:`DOMAIN`,italic:!0},{type:`text`,text:`, `},{type:`text`,text:`PFAD`,italic:!0},{type:`text`,text:` und `},{type:`text`,text:`TOKEN`,italic:!0},{type:`text`,text:` adäquat ersetzen. `},{type:`text`,text:`DOMAIN`,italic:!0},{type:`text`,text:` und `},{type:`text`,text:`PFAD`,italic:!0},{type:`text`,text:` sollte man kennen und den Token findet man in den Einstellungen.`}]}];let t=this.translate;t.setTranslation(`en`,Me,!0),t.setTranslation(`de`,Ie,!0),t.use(`de`),p(XD).addIcons(RX)}setLanguage(t){this.translate.use(t)}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Se$1({type:n,selectors:[[`app-root`]],decls:28,vars:7,consts:[[1,`tw-px-8`],[3,`click`,`checked`],[3,`click`],[1,`tw-flex-1`,`tw-overflow-hidden`],[`label`,`Getting started`],[`label`,`Table`],[`matTabContent`,``],[`label`,`Full table`],[`label`,`Dialogs`],[`label`,`Enums`],[`label`,`Loading`],[`label`,`Strapi`],[1,`tw-flex`,`tw-flex-col`,`tw-flex-1`],[1,`demo`],[3,`content`,`debug`],[`language`,`html`,3,`code`],[3,`content`],[`bpaStrapiBlock`,`quote`]],template:function(e,a){e&1&&(Po(0,`section`,0)(1,`mat-button-toggle-group`)(2,`mat-button-toggle`,1),t4(`click`,function(){return a.setLanguage(`de`)}),i4(3,`Deutsch`),Ic(),Po(4,`mat-button-toggle`,2),t4(`click`,function(){return a.setLanguage(`en`)}),i4(5,`English`),Ic()(),Po(6,`h1`),i4(7),CC(8,`translate`),Ic(),Po(9,`p`),i4(10),CC(11,`translate`),Ic()(),Po(12,`mat-tab-group`,3)(13,`mat-tab`,4)(14,`section`,0),Su(15,`app-getting-started`),Ic()(),Po(16,`mat-tab`,5),lu(17,Ia,3,0,`ng-template`,6),Ic(),Po(18,`mat-tab`,7),lu(19,Da,3,0,`ng-template`,6),Ic(),Po(20,`mat-tab`,8),lu(21,Ra,3,0,`ng-template`,6),Ic(),Po(22,`mat-tab`,9),lu(23,Ba,3,0,`ng-template`,6),Ic(),Po(24,`mat-tab`,10),lu(25,Pa,3,0,`ng-template`,6),Ic(),Po(26,`mat-tab`,11),lu(27,Fa,3,0,`ng-template`,6),Ic()()),e&2&&(bn(2),Nc(`checked`,!0),bn(5),ia$1(_C(8,3,`content.headline.first`)),bn(3),ia$1(_C(11,5,`content.text.1`)))},dependencies:[Cn,me,Vt,Rn,fe,_e,Nn,Bn,fZ],encapsulation:2})}}return n})();({production:!0}).production;W$(vn);JS(An,{providers:[uZ(),qo()]}).catch(n=>console.error(n));export{Hl as $,xn$1 as $n,ce$2 as $t,$2 as A,q9 as An,Uq as At,Bu as B,tw as Bn,Z$1 as Bt,dr as C,nn$1 as Cn,TM as Ct,lr as D,pl as Dn,U as Dt,ko as E,p_ as En,Tt as Et,Aa$2 as F,s_ as Fn,Y0 as Ft,E as G,ut$1 as Gn,a4 as Gt,CS as H,u3 as Hn,_3 as Ht,Ac as I,se$1 as In,Y1 as It,Et as J,wS as Jn,ae as Jt,EX as K,ve$2 as Kn,a5 as Kt,B_ as L,sh as Ln,Y9 as Lt,$Y as M,qe$1 as Mn,Vy as Mt,$b as N,r4 as Nn,W2 as Nt,pt as O,pt$1 as On,U2 as Ot,A as P,ra$1 as Pn,W8 as Pt,Gb as Q,x_ as Qn,ca$1 as Qt,Ba$2 as R,st$2 as Rn,Yn$2 as Rt,cr as S,n1 as Sn,Su as St,ki as T,p as Tn,Tc as Tt,Cu as U,ue$3 as Un,_C as Ut,CC as V,u1 as Vn,Zn$2 as Vt,Dt as W,ur$1 as Wn,_a$2 as Wt,G2 as X,wu as Xn,bC as Xt,FM as Y,wn$2 as Yn,ar$1 as Yt,G4 as Z,xC as Zn,bn as Zt,Si as _,l1 as _n,Pe as _t,Fn$1 as a,fZ as an,K1 as at,Zr as b,lu as bn,Rc as bt,ne as c,i4 as cn,Kt$2 as ct,An$1 as d,j as dn,Mn$2 as dt,ch as en,y$1 as er,I9 as et,Di as f,j4 as fn,Mu as ft,Pi as g,k2 as gn,P$1 as gt,Jt as h,k$1 as hn,Oa$1 as ht,Xo as i,f1 as in,Jn$2 as it,$8 as j,qZ as jn,VM as jt,ur as k,q1 as kn,UY as kt,vt$1 as l,i5 as ln,L as lt,J as m,jt$1 as mn,Nc as mt,Ka as n,e4 as nn,J$1 as nt,Vn$1 as o,ft$2 as on,Ke as ot,Fi as p,j9 as pn,NX as pt,Ee$2 as q,wC as qn,aa$1 as qt,We as r,en$1 as rn,J1 as rt,fe$1 as s,hn$1 as sn,Kn$2 as st,oe as t,dn$1 as tn,Ic as tt,yt$1 as u,ia$1 as un,Ml as ut,To as v,le$1 as vn,Po as vt,et as w,oe$1 as wn,T_ as wt,ar as x,mt$1 as xn,Se$1 as xt,Vn$2 as y,lt$2 as yn,R as yt,Bt$1 as z,t4 as zn,Yt$1 as zt};