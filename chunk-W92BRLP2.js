import{$ as Bt,Ct as Le,En as gr,Gn as rN,Hn as pe,In as nc,Jn as tA,Lt as Rv,On as hr,Ot as Ov,Pn as mf,Pt as Qx,Q as Bs,Sn as ey,St as LT,Tn as go,Tt as Lv,Un as pi,Vn as p,Vt as Te,X as BN,Xn as tN,Xt as V7,Zn as tc,_t as In,an as Zx,ar as xN,at as Di,bn as eN,en as Vv,f as $3,fn as ah,ft as H7,ir as wi,it as Dh,jt as Pv,kn as ih,kt as PN,ln as _r,lr as yh,lt as Ei,mt as HN,nr as ut,q as Ac,rt as D,sn as _e$1,t as oe,tn as YM,tr as uq,un as _v,ur as yi,vn as dq,wn as gf}from"./main-OO2IAPMK.js";var ve=new D(`mat-progress-spinner-default-options`,{providedIn:`root`,factory:()=>({diameter:ge})});var ge=100;var ye=10;var _e=(()=>{class m{_elementRef=p(pe);_noopAnimations;get color(){return this._color||this._defaultColor}set color(t){this._color=t}_color;_defaultColor=`primary`;_determinateCircle;constructor(){let t=p(ve),s=YM(),r=this._elementRef.nativeElement;this._noopAnimations=s===`di-disabled`&&!!t&&!t._forceAnimations,this.mode=r.nodeName.toLowerCase()===`mat-spinner`?`indeterminate`:`determinate`,!this._noopAnimations&&s===`reduced-motion`&&r.classList.add(`mat-progress-spinner-reduced-motion`),t&&(t.color&&(this.color=this._defaultColor=t.color),t.diameter&&(this.diameter=t.diameter),t.strokeWidth&&(this.strokeWidth=t.strokeWidth))}mode;get value(){return this.mode===`determinate`?this._value:0}set value(t){this._value=Math.max(0,Math.min(100,t||0))}_value=0;get diameter(){return this._diameter}set diameter(t){this._diameter=t||0}_diameter=ge;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(t){this._strokeWidth=t||0}_strokeWidth;_circleRadius(){return(this.diameter-ye)/2}_viewBox(){let t=this._circleRadius()*2+this.strokeWidth;return`0 0 ${t} ${t}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode===`determinate`?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static ɵfac=function(s){return new(s||m)};static ɵcmp=(function(){let t=[`determinateSpinner`];function s(r,d){if(r&1&&(yh(),Bs(0,`svg`,11),Rv(1,`circle`,12),mf()),r&2){let i=Qx();hr(`viewBox`,i._viewBox()),pi(),tc(`stroke-dasharray`,i._strokeCircumference(),`px`)(`stroke-dashoffset`,i._strokeCircumference()/2,`px`)(`stroke-width`,i._circleStrokeWidth(),`%`),hr(`r`,i._circleRadius())}}return Le({type:m,selectors:[[`mat-progress-spinner`],[`mat-spinner`]],viewQuery:function(d,i){if(d&1&&Vv(t,5),d&2){let h;eN(h=tN())&&(i._determinateCircle=h.first)}},hostAttrs:[`role`,`progressbar`,`tabindex`,`-1`,1,`mat-mdc-progress-spinner`,`mdc-circular-progress`],hostVars:18,hostBindings:function(d,i){d&2&&(hr(`aria-valuemin`,0)(`aria-valuemax`,100)(`aria-valuenow`,i.mode===`determinate`?i.value:null)(`mode`,i.mode),Ei(`mat-`+i.color),tc(`width`,i.diameter,`px`)(`height`,i.diameter,`px`)(`--%NS%mat-progress-spinner-size`,i.diameter+`px`)(`--%NS%mat-progress-spinner-active-indicator-width`,i.diameter+`px`),In(`_mat-animation-noopable`,i._noopAnimations)(`mdc-circular-progress--indeterminate`,i.mode===`indeterminate`))},inputs:{color:`color`,mode:`mode`,value:[2,`value`,`value`,wi],diameter:[2,`diameter`,`diameter`,wi],strokeWidth:[2,`strokeWidth`,`strokeWidth`,wi]},exportAs:[`matProgressSpinner`],decls:14,vars:11,consts:[[`circle`,``],[`determinateSpinner`,``],[`aria-hidden`,`true`,1,`mdc-circular-progress__determinate-container`],[`xmlns`,`http://www.w3.org/2000/svg`,`focusable`,`false`,1,`mdc-circular-progress__determinate-circle-graphic`],[`cx`,`50%`,`cy`,`50%`,1,`mdc-circular-progress__determinate-circle`],[`aria-hidden`,`true`,1,`mdc-circular-progress__indeterminate-container`],[1,`mdc-circular-progress__spinner-layer`],[1,`mdc-circular-progress__circle-clipper`,`mdc-circular-progress__circle-left`],[3,`ngTemplateOutlet`],[1,`mdc-circular-progress__gap-patch`],[1,`mdc-circular-progress__circle-clipper`,`mdc-circular-progress__circle-right`],[`xmlns`,`http://www.w3.org/2000/svg`,`focusable`,`false`,1,`mdc-circular-progress__indeterminate-circle-graphic`],[`cx`,`50%`,`cy`,`50%`]],template:function(d,i){if(d&1&&(_v(0,s,2,8,`ng-template`,null,0,HN),Bs(2,`div`,2,1),yh(),Bs(4,`svg`,3),Rv(5,`circle`,4),mf()(),Dh(),Bs(6,`div`,5)(7,`div`,6)(8,`div`,7),Lv(9,8),mf(),Bs(10,`div`,9),Lv(11,8),mf(),Bs(12,`div`,10),Lv(13,8),mf()()()),d&2){let h=rN(1);pi(4),hr(`viewBox`,i._viewBox()),pi(),tc(`stroke-dasharray`,i._strokeCircumference(),`px`)(`stroke-dashoffset`,i._strokeDashOffset(),`px`)(`stroke-width`,i._circleStrokeWidth(),`%`),hr(`r`,i._circleRadius()),pi(4),Ov(`ngTemplateOutlet`,h),pi(2),Ov(`ngTemplateOutlet`,h),pi(2),Ov(`ngTemplateOutlet`,h)}},dependencies:[LT],styles:[`.mat-mdc-progress-spinner {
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
`],encapsulation:2})})()}return m})();var A=(()=>{class m{static ɵfac=function(s){return new(s||m)};static ɵmod=Te({type:m});static ɵinj=_e$1({imports:[Ac]})}return m})();var ke={raised:`elevated`,stroked:`outlined`,flat:`filled`,text:`text`};var fe=class Q{constructor(){this.type=go.required(),this.function=go(),this.submit=go(!1),this.ariaLabel=go(),this.disabled=go(!1),this.color=go(`primary`),this.loading=Bt(!1),this.appearance=nc(()=>{let t=this.type();return t===`icon`?`text`:ke[t]})}click(){return _r(this,null,function*(){this.loading.set(!0);try{yield this.function()?.()}finally{this.loading.set(!1)}})}static{this.ɵfac=function(s){return new(s||Q)}}static{this.ɵcmp=(function(){let t=[`*`];function s(l,b){l&1&&Lv(0)}function r(l,b){if(l&1){let o=Zx();Bs(0,`button`,3),Pv(`click`,function(){ih(o);let W=Qx();return ah(W.click())}),_v(1,s,1,0,`ng-container`,4),mf()}if(l&2){let o=Qx(),M=rN(3);Ov(`type`,o.submit()?`submit`:`button`)(`disabled`,o.disabled()||o.loading())(`color`,o.color()),hr(`aria-label`,o.ariaLabel()),pi(),Ov(`ngTemplateOutlet`,M)}}function d(l,b){l&1&&Lv(0)}function i(l,b){if(l&1){let o=Zx();Bs(0,`button`,5),Pv(`click`,function(){ih(o);let W=Qx();return ah(W.click())}),_v(1,d,1,0,`ng-container`,4),mf()}if(l&2){let o=Qx(),M=rN(3);Ov(`matButton`,o.appearance())(`type`,o.submit()?`submit`:`button`)(`disabled`,o.disabled()||o.loading())(`color`,o.color()),hr(`aria-label`,o.ariaLabel()),pi(),Ov(`ngTemplateOutlet`,M)}}function h(l,b){l&1&&Rv(0,`mat-spinner`,6),l&2&&Ov(`strokeWidth`,2)(`diameter`,20)}function he(l,b){if(l&1&&(ut(0),yi(1,h,1,2,`mat-spinner`,6)),l&2){let o=Qx();pi(),Di(o.loading()?1:-1)}}return Le({type:Q,selectors:[[`bpa-button`]],inputs:{type:[1,`type`],function:[1,`function`],submit:[1,`submit`],ariaLabel:[1,`ariaLabel`],disabled:[1,`disabled`],color:[1,`color`]},ngContentSelectors:t,decls:4,vars:1,consts:[[`content`,``],[`matIconButton`,``,3,`type`,`disabled`,`color`],[3,`matButton`,`type`,`disabled`,`color`],[`matIconButton`,``,3,`click`,`type`,`disabled`,`color`],[4,`ngTemplateOutlet`],[3,`click`,`matButton`,`type`,`disabled`,`color`],[`color`,`primary`,`aria-hidden`,`true`,2,`position`,`absolute`,`left`,`50%`,`top`,`50%`,`margin`,`-10px 0 0 -10px`,3,`strokeWidth`,`diameter`]],template:function(b,o){b&1&&(gr(),yi(0,r,2,5,`button`,1)(1,i,2,6,`button`,2),_v(2,he,2,1,`ng-template`,null,0,HN)),b&2&&Di(o.type()===`icon`?0:1)},dependencies:[H7,V7,tA,A,_e,LT],encapsulation:2,changeDetection:1})})()}};var Xe=(()=>{class m{constructor(){this.text=`Speichern`,this.longText=`Speichern & Save & Other words`,this.example=`<bpa-button type="raised" color="accent" [function]="save">Save</bpa-button>

<!-- submits the form, also with Enter in a field -->
<form [formGroup]="form">
  <bpa-button type="flat" [submit]="true" [function]="save">Save</bpa-button>
</form>

<bpa-button type="icon" ariaLabel="Upload" [function]="upload"><fa-icon icon="arrow-up"></fa-icon></bpa-button>`,this.datasource=Bt(!1)}click(){return _r(this,null,function*(){yield new Promise(t=>setTimeout(t,4e3))})}static{this.ɵfac=function(s){return new(s||m)}}static{this.ɵcmp=Le({type:m,selectors:[[`app-loading`]],decls:43,vars:42,consts:[[1,`doc-list`],[1,`demo`,`demo-row`],[`type`,`raised`,`color`,`accent`,3,`function`],[`type`,`raised`,`color`,`warn`,3,`function`],[`type`,`stroked`,`color`,`accent`,3,`function`],[`type`,`raised`,`color`,`primary`,3,`function`],[`type`,`flat`,3,`function`],[`type`,`text`,3,`function`],[`type`,`icon`,3,`ariaLabel`,`function`],[`icon`,`arrow-up`],[`type`,`raised`,`color`,`primary`,3,`disabled`,`function`],[`language`,`html`,3,`code`]],template:function(s,r){s&1&&(Bs(0,`h2`),xN(1),PN(2,`translate`),mf(),Bs(3,`p`),xN(4),PN(5,`translate`),mf(),Bs(6,`ul`,0)(7,`li`),xN(8),PN(9,`translate`),mf(),Bs(10,`li`),xN(11),PN(12,`translate`),mf(),Bs(13,`li`),xN(14),PN(15,`translate`),mf(),Bs(16,`li`),xN(17),PN(18,`translate`),mf(),Bs(19,`li`),xN(20),PN(21,`translate`),mf(),Bs(22,`li`),xN(23),PN(24,`translate`),mf()(),Bs(25,`div`,1)(26,`bpa-button`,2),xN(27),mf(),Bs(28,`bpa-button`,3),xN(29),mf(),Bs(30,`bpa-button`,4),xN(31),mf(),Bs(32,`bpa-button`,5),xN(33),mf(),Bs(34,`bpa-button`,6),xN(35),mf(),Bs(36,`bpa-button`,7),xN(37),mf(),Bs(38,`bpa-button`,8),Rv(39,`fa-icon`,9),mf(),Bs(40,`bpa-button`,10),xN(41),mf()(),Rv(42,`app-code-block`,11)),s&2&&(pi(),ey(BN(2,26,`content.headline.loading_button`)),pi(3),ey(BN(5,28,`content.text.loading_button`)),pi(4),ey(BN(9,30,`content.text.button_doc.type`)),pi(3),ey(BN(12,32,`content.text.button_doc.function`)),pi(3),ey(BN(15,34,`content.text.button_doc.color`)),pi(3),ey(BN(18,36,`content.text.button_doc.disabled`)),pi(3),ey(BN(21,38,`content.text.button_doc.submit`)),pi(3),ey(BN(24,40,`content.text.button_doc.aria_label`)),pi(3),Ov(`function`,r.click),pi(),gf(` `,r.text,` `),pi(),Ov(`function`,r.click),pi(),gf(` `,r.longText,` `),pi(),Ov(`function`,r.click),pi(),gf(` `,r.text,` `),pi(),Ov(`function`,r.click),pi(),gf(` `,r.longText,` `),pi(),Ov(`function`,r.click),pi(),gf(` `,r.text,` `),pi(),Ov(`function`,r.click),pi(),gf(` `,r.text,` `),pi(),Ov(`ariaLabel`,r.text)(`function`,r.click),pi(2),Ov(`disabled`,!0)(`function`,r.click),pi(),gf(` `,r.longText,` `),pi(),Ov(`code`,r.example))},dependencies:[fe,oe,dq,uq,H7,A,$3],encapsulation:2,changeDetection:1})}}return m})();export{Xe as LoadingComponent};