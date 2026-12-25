import{A as $2,Dt as U,Et as Tt,Gn as ut,Gt as a4,H as CS,I as Ac,In as se,It as Y1,Jt as ae,K as EX,Kn as ve,Kt as a5,L as B_,M as $Y,Nn as r4,Nt as W2,Ot as U2,Pn as ra,Pt as W8,Qt as ca,Sn as n1,St as Su,Tn as p,Tt as Tc,Ut as _C,V as CC,Vt as Zn,Xn as wu,Y as FM,Zn as xC,Zt as bn,an as fZ,bn as lu,cn as i4,dt as Mn,er as y,j as $8,jt as VM,kn as q1,kt as UY,ln as i5,mt as Nc,on as ft,pt as NX,qt as aa,t as oe,tt as Ic,un as ia,vt as Po,wt as T_,xt as Se$1,zn as t4}from"./main-77DQ3PAQ.js";var ye=new y(`mat-progress-spinner-default-options`,{providedIn:`root`,factory:()=>({diameter:_e})});var _e=100;var xe=10;var fe=(()=>{class m{_elementRef=p(U);_noopAnimations;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor=`primary`;_determinateCircle;constructor(){let e=p(ye),s=T_(),n=this._elementRef.nativeElement;this._noopAnimations=s===`di-disabled`&&!!e&&!e._forceAnimations,this.mode=n.nodeName.toLowerCase()===`mat-spinner`?`indeterminate`:`determinate`,!this._noopAnimations&&s===`reduced-motion`&&n.classList.add(`mat-progress-spinner-reduced-motion`),e&&(e.color&&(this.color=this._defaultColor=e.color),e.diameter&&(this.diameter=e.diameter),e.strokeWidth&&(this.strokeWidth=e.strokeWidth))}mode;get value(){return this.mode===`determinate`?this._value:0}set value(e){this._value=Math.max(0,Math.min(100,e||0))}_value=0;get diameter(){return this._diameter}set diameter(e){this._diameter=e||0}_diameter=_e;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(e){this._strokeWidth=e||0}_strokeWidth;_circleRadius(){return(this.diameter-xe)/2}_viewBox(){let e=this._circleRadius()*2+this.strokeWidth;return`0 0 ${e} ${e}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode===`determinate`?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static ɵfac=function(s){return new(s||m)};static ɵcmp=(function(){let e=[`determinateSpinner`];function s(n,d){if(n&1&&(a5(),Po(0,`svg`,11),Su(1,`circle`,12),Ic()),n&2){let i=wu();U2(`viewBox`,i._viewBox()),bn(),aa(`stroke-dasharray`,i._strokeCircumference(),`px`)(`stroke-dashoffset`,i._strokeCircumference()/2,`px`)(`stroke-width`,i._circleStrokeWidth(),`%`),U2(`r`,i._circleRadius())}}return Se$1({type:m,selectors:[[`mat-progress-spinner`],[`mat-spinner`]],viewQuery:function(d,i){if(d&1&&ra(e,5),d&2){let h;r4(h=a4())&&(i._determinateCircle=h.first)}},hostAttrs:[`role`,`progressbar`,`tabindex`,`-1`,1,`mat-mdc-progress-spinner`,`mdc-circular-progress`],hostVars:18,hostBindings:function(d,i){d&2&&(U2(`aria-valuemin`,0)(`aria-valuemax`,100)(`aria-valuenow`,i.mode===`determinate`?i.value:null)(`mode`,i.mode),$2(`mat-`+i.color),aa(`width`,i.diameter,`px`)(`height`,i.diameter,`px`)(`--%NS%mat-progress-spinner-size`,i.diameter+`px`)(`--%NS%mat-progress-spinner-active-indicator-width`,i.diameter+`px`),ut(`_mat-animation-noopable`,i._noopAnimations)(`mdc-circular-progress--indeterminate`,i.mode===`indeterminate`))},inputs:{color:`color`,mode:`mode`,value:[2,`value`,`value`,ca],diameter:[2,`diameter`,`diameter`,ca],strokeWidth:[2,`strokeWidth`,`strokeWidth`,ca]},exportAs:[`matProgressSpinner`],decls:14,vars:11,consts:[[`circle`,``],[`determinateSpinner`,``],[`aria-hidden`,`true`,1,`mdc-circular-progress__determinate-container`],[`xmlns`,`http://www.w3.org/2000/svg`,`focusable`,`false`,1,`mdc-circular-progress__determinate-circle-graphic`],[`cx`,`50%`,`cy`,`50%`,1,`mdc-circular-progress__determinate-circle`],[`aria-hidden`,`true`,1,`mdc-circular-progress__indeterminate-container`],[1,`mdc-circular-progress__spinner-layer`],[1,`mdc-circular-progress__circle-clipper`,`mdc-circular-progress__circle-left`],[3,`ngTemplateOutlet`],[1,`mdc-circular-progress__gap-patch`],[1,`mdc-circular-progress__circle-clipper`,`mdc-circular-progress__circle-right`],[`xmlns`,`http://www.w3.org/2000/svg`,`focusable`,`false`,1,`mdc-circular-progress__indeterminate-circle-graphic`],[`cx`,`50%`,`cy`,`50%`]],template:function(d,i){if(d&1&&(lu(0,s,2,8,`ng-template`,null,0,xC),Po(2,`div`,2,1),a5(),Po(4,`svg`,3),Su(5,`circle`,4),Ic()(),i5(),Po(6,`div`,5)(7,`div`,6)(8,`div`,7),Tc(9,8),Ic(),Po(10,`div`,9),Tc(11,8),Ic(),Po(12,`div`,10),Tc(13,8),Ic()()()),d&2){let h=VM(1);bn(4),U2(`viewBox`,i._viewBox()),bn(),aa(`stroke-dasharray`,i._strokeCircumference(),`px`)(`stroke-dashoffset`,i._strokeDashOffset(),`px`)(`stroke-width`,i._circleStrokeWidth(),`%`),U2(`r`,i._circleRadius()),bn(4),Nc(`ngTemplateOutlet`,h),bn(2),Nc(`ngTemplateOutlet`,h),bn(2),Nc(`ngTemplateOutlet`,h)}},dependencies:[CS],styles:[`.mat-mdc-progress-spinner {
  --%NS%mat-progress-spinner-animation-multiplier: 1;
  display: block;
  overflow: hidden;
  line-height: 0;
  position: relative;
  direction: ltr;
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-progress-spinner circle {
  stroke-width: var(--%NS%mat-progress-spinner-active-indicator-width, 4px);
}
.mat-mdc-progress-spinner._mat-animation-noopable, .mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__determinate-circle {
  transition: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-circle-graphic,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__spinner-layer,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container {
  animation: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container circle {
  stroke-dasharray: 0 !important;
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic,
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle {
    stroke: currentColor;
    stroke: CanvasText;
  }
}

.mat-progress-spinner-reduced-motion {
  --%NS%mat-progress-spinner-animation-multiplier: 1.25;
}

.mdc-circular-progress__determinate-container,
.mdc-circular-progress__indeterminate-circle-graphic,
.mdc-circular-progress__indeterminate-container,
.mdc-circular-progress__spinner-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.mdc-circular-progress__determinate-container {
  transform: rotate(-90deg);
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__determinate-container {
  opacity: 0;
}

.mdc-circular-progress__indeterminate-container {
  font-size: 0;
  letter-spacing: 0;
  white-space: nowrap;
  opacity: 0;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__indeterminate-container {
  opacity: 1;
  animation: mdc-circular-progress-container-rotate calc(1568.2352941176ms * var(--%NS%mat-progress-spinner-animation-multiplier)) linear infinite;
}

.mdc-circular-progress__determinate-circle-graphic,
.mdc-circular-progress__indeterminate-circle-graphic {
  fill: transparent;
}

.mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
.mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
  stroke: var(--%NS%mat-progress-spinner-active-indicator-color, var(--%NS%mat-sys-primary));
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
    stroke: CanvasText;
  }
}

.mdc-circular-progress__determinate-circle {
  transition: stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);
}

.mdc-circular-progress__gap-patch {
  position: absolute;
  top: 0;
  left: 47.5%;
  box-sizing: border-box;
  width: 5%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress__gap-patch .mdc-circular-progress__indeterminate-circle-graphic {
  left: -900%;
  width: 2000%;
  transform: rotate(180deg);
}
.mdc-circular-progress__circle-clipper .mdc-circular-progress__indeterminate-circle-graphic {
  width: 200%;
}
.mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  left: -100%;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-left .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-left-spin calc(1333ms * var(--%NS%mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-right-spin calc(1333ms * var(--%NS%mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

.mdc-circular-progress__circle-clipper {
  display: inline-flex;
  position: relative;
  width: 50%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress--indeterminate .mdc-circular-progress__spinner-layer {
  animation: mdc-circular-progress-spinner-layer-rotate calc(5332ms * var(--%NS%mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

@keyframes mdc-circular-progress-container-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes mdc-circular-progress-spinner-layer-rotate {
  12.5% {
    transform: rotate(135deg);
  }
  25% {
    transform: rotate(270deg);
  }
  37.5% {
    transform: rotate(405deg);
  }
  50% {
    transform: rotate(540deg);
  }
  62.5% {
    transform: rotate(675deg);
  }
  75% {
    transform: rotate(810deg);
  }
  87.5% {
    transform: rotate(945deg);
  }
  100% {
    transform: rotate(1080deg);
  }
}
@keyframes mdc-circular-progress-left-spin {
  from {
    transform: rotate(265deg);
  }
  50% {
    transform: rotate(130deg);
  }
  to {
    transform: rotate(265deg);
  }
}
@keyframes mdc-circular-progress-right-spin {
  from {
    transform: rotate(-265deg);
  }
  50% {
    transform: rotate(-130deg);
  }
  to {
    transform: rotate(-265deg);
  }
}
`],encapsulation:2})})()}return m})();var A=(()=>{class m{static ɵfac=function(s){return new(s||m)};static ɵmod=se({type:m});static ɵinj=ae({imports:[Tt]})}return m})();var Se={raised:`elevated`,stroked:`outlined`,flat:`filled`,text:`text`};var he=class ${constructor(){this.type=W2.required(),this.function=W2(),this.submit=W2(!1),this.ariaLabel=W2(),this.disabled=W2(!1),this.color=W2(`primary`),this.loading=ve(!1),this.appearance=Mn(()=>{let e=this.type();return e===`icon`?`text`:Se[e]})}click(e){return n1(this,null,function*(){if(this.loading()){e.preventDefault();return}this.loading.set(!0);try{yield this.function()?.()}finally{this.loading.set(!1)}})}static{this.ɵfac=function(s){return new(s||$)}}static{this.ɵcmp=(function(){let e=[`*`];function s(l,b){l&1&&Tc(0)}function n(l,b){if(l&1){let o=FM();Po(0,`button`,3),t4(`click`,function(W){$8(o);let L=wu();return W8(L.click(W))}),lu(1,s,1,0,`ng-container`,4),Ic()}if(l&2){let o=wu(),M=VM(3);Nc(`type`,o.submit()?`submit`:`button`)(`disabled`,o.disabled()||o.loading())(`disabledInteractive`,o.loading())(`color`,o.color()),U2(`aria-label`,o.ariaLabel()),bn(),Nc(`ngTemplateOutlet`,M)}}function d(l,b){l&1&&Tc(0)}function i(l,b){if(l&1){let o=FM();Po(0,`button`,5),t4(`click`,function(W){$8(o);let L=wu();return W8(L.click(W))}),lu(1,d,1,0,`ng-container`,4),Ic()}if(l&2){let o=wu(),M=VM(3);Nc(`matButton`,o.appearance())(`type`,o.submit()?`submit`:`button`)(`disabled`,o.disabled()||o.loading())(`disabledInteractive`,o.loading())(`color`,o.color()),U2(`aria-label`,o.ariaLabel()),bn(),Nc(`ngTemplateOutlet`,M)}}function h(l,b){l&1&&Su(0,`mat-spinner`,6),l&2&&Nc(`strokeWidth`,2)(`diameter`,20)}function be(l,b){if(l&1&&(ft(0),q1(1,h,1,2,`mat-spinner`,6)),l&2){let o=wu();bn(),Y1(o.loading()?1:-1)}}return Se$1({type:$,selectors:[[`bpa-button`]],inputs:{type:[1,`type`],function:[1,`function`],submit:[1,`submit`],ariaLabel:[1,`ariaLabel`],disabled:[1,`disabled`],color:[1,`color`]},ngContentSelectors:e,decls:4,vars:1,consts:[[`content`,``],[`matIconButton`,``,3,`type`,`disabled`,`disabledInteractive`,`color`],[3,`matButton`,`type`,`disabled`,`disabledInteractive`,`color`],[`matIconButton`,``,3,`click`,`type`,`disabled`,`disabledInteractive`,`color`],[4,`ngTemplateOutlet`],[3,`click`,`matButton`,`type`,`disabled`,`disabledInteractive`,`color`],[`color`,`primary`,`aria-hidden`,`true`,2,`position`,`absolute`,`left`,`50%`,`top`,`50%`,`margin`,`-10px 0 0 -10px`,3,`strokeWidth`,`diameter`]],template:function(b,o){b&1&&(Zn(),q1(0,n,2,6,`button`,1)(1,i,2,7,`button`,2),lu(2,be,2,1,`ng-template`,null,0,xC)),b&2&&Y1(o.type()===`icon`?0:1)},dependencies:[$Y,UY,B_,A,fe,CS],encapsulation:2,changeDetection:1})})()}};var Ye=(()=>{class m{constructor(){this.text=`Speichern`,this.longText=`Speichern & Save & Other words`,this.example=`<bpa-button type="raised" color="accent" [function]="save">Save</bpa-button>

<!-- submits the form, also with Enter in a field -->
<form [formGroup]="form">
  <bpa-button type="flat" [submit]="true" [function]="save">Save</bpa-button>
</form>

<bpa-button type="icon" ariaLabel="Upload" [function]="upload"><fa-icon icon="arrow-up"></fa-icon></bpa-button>`,this.datasource=ve(!1)}click(){return n1(this,null,function*(){yield new Promise(e=>setTimeout(e,4e3))})}static{this.ɵfac=function(s){return new(s||m)}}static{this.ɵcmp=Se$1({type:m,selectors:[[`app-loading`]],decls:43,vars:42,consts:[[1,`doc-list`],[1,`demo`,`demo-row`],[`type`,`raised`,`color`,`accent`,3,`function`],[`type`,`raised`,`color`,`warn`,3,`function`],[`type`,`stroked`,`color`,`accent`,3,`function`],[`type`,`raised`,`color`,`primary`,3,`function`],[`type`,`flat`,3,`function`],[`type`,`text`,3,`function`],[`type`,`icon`,3,`ariaLabel`,`function`],[`icon`,`arrow-up`],[`type`,`raised`,`color`,`primary`,3,`disabled`,`function`],[`language`,`html`,3,`code`]],template:function(s,n){s&1&&(Po(0,`h2`),i4(1),CC(2,`translate`),Ic(),Po(3,`p`),i4(4),CC(5,`translate`),Ic(),Po(6,`ul`,0)(7,`li`),i4(8),CC(9,`translate`),Ic(),Po(10,`li`),i4(11),CC(12,`translate`),Ic(),Po(13,`li`),i4(14),CC(15,`translate`),Ic(),Po(16,`li`),i4(17),CC(18,`translate`),Ic(),Po(19,`li`),i4(20),CC(21,`translate`),Ic(),Po(22,`li`),i4(23),CC(24,`translate`),Ic()(),Po(25,`div`,1)(26,`bpa-button`,2),i4(27),Ic(),Po(28,`bpa-button`,3),i4(29),Ic(),Po(30,`bpa-button`,4),i4(31),Ic(),Po(32,`bpa-button`,5),i4(33),Ic(),Po(34,`bpa-button`,6),i4(35),Ic(),Po(36,`bpa-button`,7),i4(37),Ic(),Po(38,`bpa-button`,8),Su(39,`fa-icon`,9),Ic(),Po(40,`bpa-button`,10),i4(41),Ic()(),Su(42,`app-code-block`,11)),s&2&&(bn(),ia(_C(2,26,`content.headline.loading_button`)),bn(3),ia(_C(5,28,`content.text.loading_button`)),bn(4),ia(_C(9,30,`content.text.button_doc.type`)),bn(3),ia(_C(12,32,`content.text.button_doc.function`)),bn(3),ia(_C(15,34,`content.text.button_doc.color`)),bn(3),ia(_C(18,36,`content.text.button_doc.disabled`)),bn(3),ia(_C(21,38,`content.text.button_doc.submit`)),bn(3),ia(_C(24,40,`content.text.button_doc.aria_label`)),bn(3),Nc(`function`,n.click),bn(),Ac(` `,n.text,` `),bn(),Nc(`function`,n.click),bn(),Ac(` `,n.longText,` `),bn(),Nc(`function`,n.click),bn(),Ac(` `,n.text,` `),bn(),Nc(`function`,n.click),bn(),Ac(` `,n.longText,` `),bn(),Nc(`function`,n.click),bn(),Ac(` `,n.text,` `),bn(),Nc(`function`,n.click),bn(),Ac(` `,n.text,` `),bn(),Nc(`ariaLabel`,n.text)(`function`,n.click),bn(2),Nc(`disabled`,!0)(`function`,n.click),bn(),Ac(` `,n.longText,` `),bn(),Nc(`code`,n.example))},dependencies:[he,oe,NX,EX,$Y,A,fZ],encapsulation:2,changeDetection:1})}}return m})();export{Ye as LoadingComponent};