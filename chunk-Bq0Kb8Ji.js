import{$ as Hl,$t as ce,An as q9,At as Uq,B as Bu,Bn as tw,Bt as Z,C as dr,Cn as nn,D as lr,Dn as pl,Dt as U,E as ko,En as p_,Et as Tt,F as Aa,Fn as s_,G as E,Gn as ut,Gt as a4,Hn as u3,Ht as _3,I as Ac,In as se,It as Y1,J as Et,Jn as wS,Jt as ae,Kn as ve$1,Lt as Y9,M as $Y,Mn as qe,Mt as Vy,N as $b,Nn as r4,Nt as W2,O as pt$1,On as pt,Ot as U2,P as A,Pn as ra,Q as Gb,Qn as x_,R as Ba,Rn as st,S as cr,Sn as n1,St as Su,T as ki$1,Tn as p,Un as ue,Ut as _C,V as CC,Vn as u1,Vt as Zn,W as Dt,Wn as ur,Wt as _a,X as G2,Xn as wu,Yn as wn,Yt as ar,Z as G4,Zt as bn,_ as Si$1,_n as l1,_t as Pe,an as fZ,at as K1,b as Zr,bn as lu,bt as Rc,cn as i4,ct as Kt,d as An,dn as j$1,er as y,et as I9,f as Di$1,fn as j4,g as Pi,gn as k2,gt as P,h as Jt$1,hn as k,ht as Oa,in as f1,it as Jn,jn as qZ,k as ur$1,kn as q1,kt as UY,lt as L,m as J$1,mn as jt,mt as Nc,nn as e4,nt as J,on as ft,ot as Ke$1,p as Fi$1,pn as j9,q as Ee,rt as J1,sn as hn,st as Kn,t as oe$1,tn as dn,tt as Ic,un as ia,ut as Ml,v as To,vn as le,vt as Po,w as et,wn as oe,x as ar$1,xn as mt,xt as Se,y as Vn,yn as lt,yt as R$1,z as Bt,zn as t4,zt as Yt$1}from"./main-77DQ3PAQ.js";var w=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext;bindings};var ze=(()=>{class n extends j4{_elementRef=p(U);_focusTrapFactory=p(x_);_config;_interactivityChecker=p(p_);_ngZone=p(A);_focusMonitor=p(K1);_renderer=p(qe);_changeDetectorRef=p(Kn);_injector=p(j$1);_platform=p(ce);_document=p(k);_portalOutlet;_focusTrapped=new E;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=p(w,{optional:!0})||new w,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(e){this._ariaLabelledByQueue.push(e),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(e){let t=this._ariaLabelledByQueue.indexOf(e);t>-1&&(this._ariaLabelledByQueue.splice(t,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(e){this._portalOutlet.hasAttached();let t=this._portalOutlet.attachComponentPortal(e);return this._contentAttached(),t}attachTemplatePortal(e){this._portalOutlet.hasAttached();let t=this._portalOutlet.attachTemplatePortal(e);return this._contentAttached(),t}attachDomPortal=e=>{this._portalOutlet.hasAttached();let t=this._portalOutlet.attachDomPortal(e);return this._contentAttached(),t};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(e,t){this._interactivityChecker.isFocusable(e)||(e.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let i=()=>{a(),s(),e.removeAttribute(`tabindex`)},a=this._renderer.listen(e,`blur`,i),s=this._renderer.listen(e,`mousedown`,i)})),e.focus(t)}_focusByCssSelector(e,t){let i=this._elementRef.nativeElement.querySelector(e);i&&this._forceFocus(i,t)}_trapFocus(e){this._isDestroyed||Kt(()=>{let t=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case`dialog`:this._containsFocus()||t.focus(e);break;case!0:case`first-tabbable`:this._focusTrap?.focusInitialElement(e)||this._focusDialogContainer(e);break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`,e);break;default:this._focusByCssSelector(this._config.autoFocus,e)}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let e=this._config.restoreFocus,t=null;if(typeof e==`string`?t=this._document.querySelector(e):typeof e==`boolean`?t=e?this._elementFocusedBeforeDialogWasOpened:null:e&&(t=e),this._config.restoreFocus&&t&&typeof t.focus==`function`){let i=s_(),a=this._elementRef.nativeElement;(!i||i===this._document.body||i===a||a.contains(i))&&(this._focusMonitor?(this._focusMonitor.focusVia(t,this._closeInteractionType),this._closeInteractionType=null):t.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(e){this._elementRef.nativeElement.focus?.(e)}_containsFocus(){let e=this._elementRef.nativeElement,t=s_();return e===t||e.contains(t)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=s_()))}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){function e(t,i){}return Se({type:n,selectors:[[`cdk-dialog-container`]],viewQuery:function(i,a){if(i&1&&ra(qZ,7),i&2){let s;r4(s=a4())&&(a._portalOutlet=s.first)}},hostAttrs:[`tabindex`,`-1`,1,`cdk-dialog-container`],hostVars:6,hostBindings:function(i,a){i&2&&U2(`id`,a._config.id||null)(`role`,a._config.role)(`aria-modal`,a._config.ariaModal)(`aria-labelledby`,a._config.ariaLabel?null:a._ariaLabelledByQueue[0])(`aria-label`,a._config.ariaLabel)(`aria-describedby`,a._config.ariaDescribedBy||null)},features:[Dt],decls:1,vars:0,consts:[[`cdkPortalOutlet`,``]],template:function(i,a){i&1&&lu(0,e,0,0,`ng-template`,0)},dependencies:[qZ],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var R=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new E;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(r,e){this.overlayRef=r,this.config=e,this.disableClose=e.disableClose,this.backdropClick=r.backdropClick(),this.keydownEvents=r.keydownEvents(),this.outsidePointerEvents=r.outsidePointerEvents(),this.id=e.id,this.keydownEvents.subscribe(t=>{t.keyCode===27&&!this.disableClose&&!J1(t)&&(t.preventDefault(),this.close(void 0,{focusOrigin:`keyboard`}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:`mouse`}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=r.detachments().subscribe(()=>{e.closeOnOverlayDetachments!==!1&&this.close()})}close(r,e){if(this._canClose(r)){let t=this.closed;this.containerInstance._closeInteractionType=e?.focusOrigin||`program`,this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),t.next(r),t.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(r=``,e=``){return this.overlayRef.updateSize({width:r,height:e}),this}addPanelClass(r){return this.overlayRef.addPanelClass(r),this}removePanelClass(r){return this.overlayRef.removePanelClass(r),this}_canClose(r){let e=this.config;return!!this.containerInstance&&(!e.closePredicate||e.closePredicate(r,e,this.componentInstance))}};var gi=new y(`DialogScrollStrategy`,{providedIn:`root`,factory:()=>{let n=p(j$1);return()=>j9(n)}});var fi=new y(`DialogData`);var _i=new y(`DefaultDialogConfig`);function yi(n){let r=ve$1(n),e=new oe;return{valueSignal:r,get value(){return r()},change:e,ngOnDestroy(){e.complete()}}}var Ve=(()=>{class n{_injector=p(j$1);_defaultOptions=p(_i,{optional:!0});_parentDialog=p(n,{optional:!0,skipSelf:!0});_overlayContainer=p(q9);_idGenerator=p(_a);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new E;_afterOpenedAtThisLevel=new E;_ariaHiddenElements=/* @__PURE__ */ new Map;_scrollStrategy=p(gi);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=l1(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(ur(void 0)));open(e,t){let i=this._defaultOptions||new w;t=L(L({},i),t),t.id=t.id||this._idGenerator.getId(`cdk-dialog-`),t.id&&this.getDialogById(t.id);let a=this._getOverlayConfig(t),s=Ba(this._injector,a),l=new R(s,t),_=this._attachContainer(s,l,t);if(l.containerInstance=_,!this.openDialogs.length){let k=this._overlayContainer.getContainerElement();_._focusTrapped?_._focusTrapped.pipe(jt(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(k)}):this._hideNonDialogContentFromAssistiveTechnology(k)}return this._attachDialogContent(e,l,_,t),this.openDialogs.push(l),l.closed.subscribe(()=>this._removeOpenDialog(l,!0)),this.afterOpened.next(l),l}closeAll(){He(this.openDialogs,e=>e.close())}getDialogById(e){return this.openDialogs.find(t=>t.id===e)}ngOnDestroy(){He(this._openDialogsAtThisLevel,e=>{e.config.closeOnDestroy===!1&&this._removeOpenDialog(e,!1)}),He(this._openDialogsAtThisLevel,e=>e.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(e){let t=new Oa({positionStrategy:e.positionStrategy||Y9().centerHorizontally().centerVertically(),scrollStrategy:e.scrollStrategy||this._scrollStrategy(),panelClass:e.panelClass,hasBackdrop:e.hasBackdrop,direction:e.direction,minWidth:e.minWidth,minHeight:e.minHeight,maxWidth:e.maxWidth,maxHeight:e.maxHeight,width:e.width,height:e.height,disposeOnNavigation:e.closeOnNavigation,disableAnimations:e.disableAnimations});return e.backdropClass&&(t.backdropClass=e.backdropClass),t}_attachContainer(e,t,i){let a=i.injector||i.viewContainerRef?.injector,s=[{provide:w,useValue:i},{provide:R,useValue:t},{provide:G4,useValue:e}],l;i.container?typeof i.container==`function`?l=i.container:(l=i.container.type,s.push(...i.container.providers(i))):l=ze;let _=new Aa(l,i.viewContainerRef,j$1.create({parent:a||this._injector,providers:s}));return e.attach(_).instance}_attachDialogContent(e,t,i,a){if(e instanceof st){let s=this._createInjector(a,t,i,void 0),l={$implicit:a.data,dialogRef:t};a.templateContext&&(l=L(L({},l),typeof a.templateContext==`function`?a.templateContext():a.templateContext)),i.attachTemplatePortal(new ar(e,null,l,s))}else{let s=this._createInjector(a,t,i,this._injector),l=i.attachComponentPortal(new Aa(e,a.viewContainerRef,s,null,a.bindings));t.componentRef=l,t.componentInstance=l.instance}}_createInjector(e,t,i,a){let s=e.injector||e.viewContainerRef?.injector,l=[{provide:fi,useValue:e.data},{provide:R,useValue:t}];return e.providers&&(typeof e.providers==`function`?l.push(...e.providers(t,e,i)):l.push(...e.providers)),e.direction&&(!s||!s.get(Jn,null,{optional:!0}))&&l.push({provide:Jn,useValue:yi(e.direction)}),j$1.create({parent:s||a,providers:l})}_removeOpenDialog(e,t){let i=this.openDialogs.indexOf(e);i>-1&&(this.openDialogs.splice(i,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((a,s)=>{a?s.setAttribute(`aria-hidden`,a):s.removeAttribute(`aria-hidden`)}),this._ariaHiddenElements.clear(),t&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(e){if(e.parentElement){let t=e.parentElement.children;for(let i=t.length-1;i>-1;i--){let a=t[i];a!==e&&a.nodeName!==`SCRIPT`&&a.nodeName!==`STYLE`&&!a.hasAttribute(`aria-live`)&&!a.hasAttribute(`popover`)&&(this._ariaHiddenElements.set(a,a.getAttribute(`aria-hidden`)),a.setAttribute(`aria-hidden`,`true`))}}}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}static ɵfac=function(t){return new(t||n)};static ɵprov=R$1({token:n,factory:n.ɵfac})}return n})();function He(n,r){let e=n.length;for(;e--;)r(n[e])}var Qt=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=se({type:n});static ɵinj=ae({providers:[Ve],imports:[Hl,I9,pl,I9]})}return n})();var be=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration;bindings};var je=`mdc-dialog--open`;var Yt=`mdc-dialog--opening`;var Jt=`mdc-dialog--closing`;var bi=150;var vi=75;var Ci=(()=>{class n extends ze{_animationStateChanged=new oe;_animationsEnabled=!wn();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?ei(this._config.enterAnimationDuration)??bi:0;_exitAnimationDuration=this._animationsEnabled?ei(this._config.exitAnimationDuration)??vi:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:`opening`,totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(Xt,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Yt,je)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(je),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){this._animationStateChanged.emit({state:`closing`,totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove(je),this._animationsEnabled?(this._hostElement.style.setProperty(Xt,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Jt)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose())}_updateActionSectionCount(e){this._actionSectionCount+=e,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:`closed`,totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(Yt,Jt)}_waitForAnimationToComplete(e,t){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(t,e)}_requestAnimationFrame(e){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(e):e()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(e){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:`opened`,totalTime:e})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(e){let t=super.attachComponentPortal(e);return t.location.nativeElement.classList.add(`mat-mdc-dialog-component-host`),t}static ɵfac=(()=>{let e;return function(i){return(e||(e=Yt$1(n)))(i||n)}})();static ɵcmp=(function(){function e(t,i){}return Se({type:n,selectors:[[`mat-dialog-container`]],hostAttrs:[`tabindex`,`-1`,1,`mat-mdc-dialog-container`,`mdc-dialog`],hostVars:10,hostBindings:function(i,a){i&2&&(e4(`id`,a._config.id),U2(`aria-modal`,a._config.ariaModal)(`role`,a._config.role)(`aria-labelledby`,a._config.ariaLabel?null:a._ariaLabelledByQueue[0])(`aria-label`,a._config.ariaLabel)(`aria-describedby`,a._config.ariaDescribedBy||null),ut(`_mat-animation-noopable`,!a._animationsEnabled)(`mat-mdc-dialog-container-with-actions`,a._actionSectionCount>0))},features:[Dt],decls:3,vars:0,consts:[[1,`mat-mdc-dialog-inner-container`,`mdc-dialog__container`],[1,`mat-mdc-dialog-surface`,`mdc-dialog__surface`],[`cdkPortalOutlet`,``]],template:function(i,a){i&1&&(Po(0,`div`,0)(1,`div`,1),lu(2,e,0,0,`ng-template`,2),Ic()())},dependencies:[qZ],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--%NS%mat-dialog-container-max-width, 560px);
  min-width: var(--%NS%mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--%NS%mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--%NS%mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--%NS%mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--%NS%mat-dialog-container-elevation-shadow, none);
  border-radius: var(--%NS%mat-dialog-container-shape, var(--%NS%mat-sys-corner-extra-large, 4px));
  background-color: var(--%NS%mat-dialog-container-color, var(--%NS%mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--%NS%mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--%NS%mat-dialog-subhead-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-dialog-subhead-font, var(--%NS%mat-sys-headline-small-font, inherit));
  line-height: var(--%NS%mat-dialog-subhead-line-height, var(--%NS%mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-subhead-size, var(--%NS%mat-sys-headline-small-size, 1rem));
  font-weight: var(--%NS%mat-dialog-subhead-weight, var(--%NS%mat-sys-headline-small-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-subhead-tracking, var(--%NS%mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--%NS%mat-dialog-supporting-text-color, var(--%NS%mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--%NS%mat-dialog-supporting-text-font, var(--%NS%mat-sys-body-medium-font, inherit));
  line-height: var(--%NS%mat-dialog-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 1rem));
  font-weight: var(--%NS%mat-dialog-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--%NS%mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--%NS%mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var Xt=`--mat-dialog-transition-duration`;function ei(n){return n==null?null:typeof n==`number`?n:n.endsWith(`ms`)?G2(n.substring(0,n.length-2)):n.endsWith(`s`)?G2(n.substring(0,n.length-1))*1e3:n===`0`?0:null}var ye=(function(n){return n[n.OPEN=0]=`OPEN`,n[n.CLOSING=1]=`CLOSING`,n[n.CLOSED=2]=`CLOSED`,n})(ye||{});var j=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new nn(1);_beforeClosed=new nn(1);_result;_closeFallbackTimeout;_state=ye.OPEN;_closeInteractionType;constructor(r,e,t){this._ref=r,this._config=e,this._containerInstance=t,this.disableClose=e.disableClose,this.id=r.id,r.addPanelClass(`mat-mdc-dialog-panel`),t._animationStateChanged.pipe(Pe(i=>i.state===`opened`),jt(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),t._animationStateChanged.pipe(Pe(i=>i.state===`closed`),jt(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),r.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),f1(this.backdropClick(),this.keydownEvents().pipe(Pe(i=>i.keyCode===27&&!this.disableClose&&!J1(i)))).subscribe(i=>{this.disableClose||(i.preventDefault(),Di(this,i.type===`keydown`?`keyboard`:`mouse`))})}close(r){let e=this._config.closePredicate;e&&!e(r,this._config,this.componentInstance)||(this._result=r,this._containerInstance._animationStateChanged.pipe(Pe(t=>t.state===`closing`),jt(1)).subscribe(t=>{this._beforeClosed.next(r),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),t.totalTime+100)}),this._state=ye.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(r){let e=this._ref.config.positionStrategy;return r&&(r.left||r.right)?r.left?e.left(r.left):e.right(r.right):e.centerHorizontally(),r&&(r.top||r.bottom)?r.top?e.top(r.top):e.bottom(r.bottom):e.centerVertically(),this._ref.updatePosition(),this}updateSize(r=``,e=``){return this._ref.updateSize(r,e),this}addPanelClass(r){return this._ref.addPanelClass(r),this}removePanelClass(r){return this._ref.removePanelClass(r),this}getState(){return this._state}_finishDialogClose(){this._state=ye.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function Di(n,r,e){return n._closeInteractionType=r,n.close(e)}var Ke=new y(`MatMdcDialogData`);var xi=new y(`mat-mdc-dialog-default-options`);var ki=new y(`mat-mdc-dialog-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=p(j$1);return()=>j9(n)}});var ve=(()=>{class n{_defaultOptions=p(xi,{optional:!0});_scrollStrategy=p(ki);_parentDialog=p(n,{optional:!0,skipSelf:!0});_idGenerator=p(_a);_injector=p(j$1);_dialog=p(Ve);_animationsDisabled=wn();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new E;_afterOpenedAtThisLevel=new E;dialogConfigClass=be;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=l1(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(ur(void 0)));constructor(){this._dialogRefConstructor=j,this._dialogContainerType=Ci,this._dialogDataToken=Ke}open(e,t){let i;t=L(L({},this._defaultOptions||new be),t),t.id=t.id||this._idGenerator.getId(`mat-mdc-dialog-`),t.scrollStrategy=t.scrollStrategy||this._scrollStrategy();let a=this._dialog.open(e,Z(L({},t),{positionStrategy:Y9(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||t.enterAnimationDuration?.toLocaleString()===`0`||t.exitAnimationDuration?.toString()===`0`,container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:t},{provide:w,useValue:t}]},templateContext:()=>({dialogRef:i}),providers:(s,l,_)=>(i=new this._dialogRefConstructor(s,t,_),i.updatePosition(t?.position),[{provide:this._dialogContainerType,useValue:_},{provide:this._dialogDataToken,useValue:l.data},{provide:this._dialogRefConstructor,useValue:i},{provide:R,useValue:null}])}));return i.componentRef=a.componentRef,i.componentInstance=a.componentInstance,this.openDialogs.push(i),this.afterOpened.next(i),i.afterClosed().subscribe(()=>{let s=this.openDialogs.indexOf(i);s>-1&&(this.openDialogs.splice(s,1),this.openDialogs.length||this._getAfterAllClosed().next())}),i}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(e){return this.openDialogs.find(t=>t.id===e)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(e){let t=e.length;for(;t--;)e[t].close()}static ɵfac=function(t){return new(t||n)};static ɵprov=R$1({token:n,factory:n.ɵfac})}return n})();var ti=(()=>{class n{_dialogRef=p(j,{optional:!0});_elementRef=p(U);_dialog=p(ve);ngOnInit(){this._dialogRef||(this._dialogRef=Si(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static ɵfac=function(t){return new(t||n)};static ɵdir=J({type:n})}return n})();var ii=(()=>{class n extends ti{id=p(_a).getId(`mat-mdc-dialog-title-`);_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static ɵfac=(()=>{let e;return function(i){return(e||(e=Yt$1(n)))(i||n)}})();static ɵdir=J({type:n,selectors:[[``,`mat-dialog-title`,``],[``,`matDialogTitle`,``]],hostAttrs:[1,`mat-mdc-dialog-title`,`mdc-dialog__title`],hostVars:1,hostBindings:function(t,i){t&2&&e4(`id`,i.id)},inputs:{id:`id`},exportAs:[`matDialogTitle`],features:[Dt]})}return n})();var ni=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=J({type:n,selectors:[[``,`mat-dialog-content`,``],[`mat-dialog-content`],[``,`matDialogContent`,``]],hostAttrs:[1,`mat-mdc-dialog-content`,`mdc-dialog__content`],features:[Vy([tw])]})}return n})();var ai=(()=>{class n extends ti{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1)}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1)}static ɵfac=(()=>{let e;return function(i){return(e||(e=Yt$1(n)))(i||n)}})();static ɵdir=J({type:n,selectors:[[``,`mat-dialog-actions`,``],[`mat-dialog-actions`],[``,`matDialogActions`,``]],hostAttrs:[1,`mat-mdc-dialog-actions`,`mdc-dialog__actions`],hostVars:6,hostBindings:function(t,i){t&2&&ut(`mat-mdc-dialog-actions-align-start`,i.align===`start`)(`mat-mdc-dialog-actions-align-center`,i.align===`center`)(`mat-mdc-dialog-actions-align-end`,i.align===`end`)},inputs:{align:`align`},features:[Dt]})}return n})();function Si(n,r){let e=n.nativeElement.parentElement;for(;e&&!e.classList.contains(`mat-mdc-dialog-container`);)e=e.parentElement;return e?r.find(t=>t.id===e.id):null}var oi=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=se({type:n});static ɵinj=ae({providers:[ve],imports:[Qt,Hl,I9,Tt]})}return n})();var K=class qe{get submitsOnEnter(){return this.registerEnterKey}get closesOnEsc(){return this.registerEscKey}constructor(){this.registerEnterKey=!1,this.registerEscKey=!0,this.dialogRef=p(j),this.data=p(Ke);let e=this.dialogRef.keydownEvents().subscribe(t=>{this.registerEscKey&&t.key===`Escape`&&this.close(),this.registerEnterKey&&t.key===`Enter`&&this.submit()});this.dialogRef.afterClosed().subscribe(()=>{e.unsubscribe()})}close(e){this.dialogRef.close(e)}static{this.ɵfac=function(t){return new(t||qe)}}static{this.ɵdir=J({type:qe})}};var ke=class Ce extends K{close(){this.dialogRef.close(void 0)}submit(){if(!this.form.valid){this.form.markAllAsTouched();return}this.dialogRef.close(this.form.getRawValue())}static{this.ɵfac=(()=>{let e;return function(i){return(e||(e=Yt$1(Ce)))(i||Ce)}})()}static{this.ɵdir=J({type:Ce,features:[Dt]})}};var ie=class Ge{constructor(){this.dialog=W2.required(),this.translateKey=W2.required(),this.okayKey=W2(`bpa.global.okay`),this.cancelKey=W2(`bpa.global.no`)}get enterHint(){let e=this.dialog();return e.submitsOnEnter||!(e instanceof ke)}ngOnInit(){let e=this.dialog();if(e instanceof ke){let t=e.form;this.valid$=t.statusChanges.pipe(ur(t.valid),ue(()=>t.valid))}else this.valid$=Ke$1(!0)}close(){this.dialog().close()}submit(){return this.dialog().submit()}static{this.ɵfac=function(t){return new(t||Ge)}}static{this.ɵcmp=(function(){let e=[`*`];function t(i,a){if(i&1&&(Po(0,`h2`,0),i4(1),CC(2,`translate`),Ic()),i&2){let s=wu();bn(),ia(_C(2,1,s.translateKey()+`.title`))}}return Se({type:Ge,selectors:[[`bpa-dialog-layout`]],inputs:{dialog:[1,`dialog`],translateKey:[1,`translateKey`],okayKey:[1,`okayKey`],cancelKey:[1,`cancelKey`]},ngContentSelectors:e,decls:11,vars:12,consts:[[`mat-dialog-title`,``],[`mat-dialog-content`,``],[`align`,`end`],[`mat-button`,``,3,`click`],[`mat-button`,``,`cdkFocusInitial`,``,3,`click`,`disabled`]],template:function(a,s){a&1&&(Zn(),q1(0,t,3,3,`h2`,0),Po(1,`div`,1),ft(2),Ic(),Po(3,`mat-dialog-actions`,2)(4,`button`,3),t4(`click`,function(){return s.close()}),i4(5),CC(6,`translate`),Ic(),Po(7,`button`,4),CC(8,`async`),t4(`click`,function(){return s.submit()}),i4(9),CC(10,`translate`),Ic()()),a&2&&(Y1(s.translateKey()?0:-1),bn(5),Bu(``,_C(6,6,s.cancelKey()),``,s.dialog().closesOnEsc?` (Esc)`:``),bn(2),Nc(`disabled`,_C(8,8,s.valid$)!==!0),bn(2),Bu(``,_C(10,10,s.okayKey()),``,s.enterHint?` (Enter)`:``))},dependencies:[$Y,UY,oi,ii,ai,ni,wS,fZ],encapsulation:2})})()}};var Ii=class De extends K{close(){super.close(!1)}submit(){this.dialogRef.close(!0)}static{this.ɵfac=(()=>{let e;return function(i){return(e||(e=Yt$1(De)))(i||De)}})()}static{this.ɵcmp=Se({type:De,selectors:[[`ng-component`]],features:[Dt],decls:3,vars:7,consts:[[3,`dialog`,`translateKey`,`okayKey`,`cancelKey`]],template:function(t,i){t&1&&(Po(0,`bpa-dialog-layout`,0),i4(1),CC(2,`translate`),Ic()),t&2&&(Nc(`dialog`,i)(`translateKey`,i.data.translateKey)(`okayKey`,i.data.okayKey??`bpa.global.okay`)(`cancelKey`,i.data.cancelKey??`bpa.global.no`),bn(),Ac(` `,_C(2,5,i.data.translateKey+`.content`),`
`))},dependencies:[ie,fZ],encapsulation:2})}};var ri=class xe{constructor(){this.dialog=p(ve)}open(e,t,i){return this.dialog.open(e,Z(L({disableClose:!0},i),{data:t})).afterClosed()}confirm(e,t,i){let a=typeof t==`function`?t:void 0,k=(typeof t==`function`?i:t)??{},{okayKey:s,cancelKey:l}=k,_=u3(k,[`okayKey`,`cancelKey`]);return _3(this.open(Ii,{translateKey:e,okayKey:s,cancelKey:l},_).pipe(u1(We=>n1(this,null,function*(){return We&&a&&(yield a()),We??!1}))))}static{this.ɵfac=function(t){return new(t||xe)}}static{this.ɵprov=P({token:xe,factory:xe.ɵfac,providedIn:`root`})}};var si=(()=>{class n extends K{close(){alert(`Close button in layout clicked`),super.close(!1)}submit(){alert(`Okay button in layout clicked`),super.close(!0)}static{this.ɵfac=(()=>{let e;return function(i){return(e||(e=Yt$1(n)))(i||n)}})()}static{this.ɵcmp=Se({type:n,selectors:[[`app-common-dialog`]],features:[Dt],decls:3,vars:1,consts:[[`translateKey`,`dialog.layout`,3,`dialog`]],template:function(t,i){t&1&&(Po(0,`bpa-dialog-layout`,0)(1,`p`),i4(2,` Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. `),Ic()()),t&2&&Nc(`dialog`,i)},dependencies:[ie],encapsulation:2})}}return n})();var Ei=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵcmp=Se({type:n,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(t,i){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return n})();var wi={passive:!0};var li=(()=>{class n{_platform=p(ce);_ngZone=p(A);_renderer=p(Ee).createRenderer(null,null);_styleLoader=p(pt);_monitoredElements=/* @__PURE__ */ new Map;monitor(e){if(!this._platform.isBrowser)return Bt;this._styleLoader.load(Ei);let t=mt(e),i=this._monitoredElements.get(t);if(i)return i.subject;let a=new E,s=`cdk-text-field-autofilled`,l=k=>{k.animationName===`cdk-text-field-autofill-start`&&!t.classList.contains(s)?(t.classList.add(s),this._ngZone.run(()=>a.next({target:k.target,isAutofilled:!0}))):k.animationName===`cdk-text-field-autofill-end`&&t.classList.contains(s)&&(t.classList.remove(s),this._ngZone.run(()=>a.next({target:k.target,isAutofilled:!1})))},_=this._ngZone.runOutsideAngular(()=>(t.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(t,`animationstart`,l,wi)));return this._monitoredElements.set(t,{subject:a,unlisten:_}),a}stopMonitoring(e){let t=mt(e),i=this._monitoredElements.get(t);i&&(i.unlisten(),i.subject.complete(),t.classList.remove(`cdk-text-field-autofill-monitored`),t.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(t))}ngOnDestroy(){this._monitoredElements.forEach((e,t)=>this.stopMonitoring(t))}static ɵfac=function(t){return new(t||n)};static ɵprov=R$1({token:n,factory:n.ɵfac})}return n})();var di=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=se({type:n});static ɵinj=ae({})}return n})();var ci=new y(`MAT_INPUT_VALUE_ACCESSOR`);var Ti=[`button`,`checkbox`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`];var Fi=new y(`MAT_INPUT_CONFIG`);var mi=(()=>{class n{_elementRef=p(U);_platform=p(ce);ngControl=p(J$1,{optional:!0,self:!0});_autofillMonitor=p(li);_ngZone=p(A);_formField=p(ki$1,{optional:!0});_renderer=p(qe);_uid=p(_a).getId(`mat-input-`);_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=p(Fi,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new E;controlType=`mat-input`;autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=Ml(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(et.required)??!1}set required(e){this._required=Ml(e)}_required;get type(){return this._type}set type(e){this._type=e||`text`,this._validateType(),!this._isTextarea&&Uq().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type=`text`;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=Ml(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=[`date`,`datetime`,`datetime-local`,`month`,`time`,`week`].filter(e=>Uq().has(e));constructor(){let e=p(Si$1,{optional:!0}),t=p(Di$1,{optional:!0}),i=p(ko),a=p(ci,{optional:!0,self:!0}),s=p(Zr,{optional:!0,self:!0}),l=this._elementRef.nativeElement,_=l.nodeName.toLowerCase();a?k2(a.value)?this._signalBasedValueAccessor=a:this._inputValueAccessor=a:this._inputValueAccessor=l,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(l,`keyup`,this._iOSKeyupListener)}),this._errorStateTracker=new Vn(i,s||this.ngControl,t,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=_===`select`,this._isTextarea=_===`textarea`,this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=l.multiple?`mat-native-select-multiple`:`mat-native-select`),this._signalBasedValueAccessor&&dn(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let t=this._elementRef.nativeElement;t.type===`number`?(t.type=`text`,t.setSelectionRange(0,0),t.type=`number`):t.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let t=this._elementRef.nativeElement;this._previousPlaceholder=e,e?t.setAttribute(`placeholder`,e):t.removeAttribute(`placeholder`)}}_getPlaceholder(){return this.placeholder||null}_validateType(){Ti.indexOf(this._type)}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,t=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&t&&t.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let t=e.target;!t.value&&t.selectionStart===0&&t.selectionEnd===0&&(t.setSelectionRange(1,1),t.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(t){return new(t||n)};static ɵdir=J({type:n,selectors:[[`input`,`matInput`,``],[`textarea`,`matInput`,``],[`select`,`matNativeControl`,``],[`input`,`matNativeControl`,``],[`textarea`,`matNativeControl`,``]],hostAttrs:[1,`mat-mdc-input-element`],hostVars:21,hostBindings:function(t,i){t&1&&t4(`focus`,function(){return i._focusChanged(!0)})(`blur`,function(){return i._focusChanged(!1)})(`input`,function(){return i._onInput()}),t&2&&(e4(`id`,i.id)(`disabled`,i.disabled&&!i.disabledInteractive)(`required`,i.required),U2(`name`,i.name||null)(`readonly`,i._getReadonlyAttribute())(`aria-disabled`,i.disabled&&i.disabledInteractive?`true`:null)(`aria-invalid`,i.empty&&i.required?null:i.errorState)(`aria-required`,i.required)(`id`,i.id),ut(`mat-input-server`,i._isServer)(`mat-mdc-form-field-textarea-control`,i._isInFormField&&i._isTextarea)(`mat-mdc-form-field-input-control`,i._isInFormField)(`mat-mdc-input-disabled-interactive`,i.disabledInteractive)(`mdc-text-field__input`,i._isInFormField)(`mat-mdc-native-select-inline`,i._isInlineSelect()))},inputs:{disabled:`disabled`,id:`id`,placeholder:`placeholder`,name:`name`,required:`required`,type:`type`,errorStateMatcher:`errorStateMatcher`,userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],value:`value`,readonly:`readonly`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,le]},exportAs:[`matInput`],features:[Rc([{provide:Pi,useExisting:n}]),hn]})}return n})();var ui=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=se({type:n});static ɵinj=ae({imports:[To,To,di,Tt]})}return n})();var pi=(()=>{class n extends ke{constructor(){super(...arguments),this.fb=p(cr),this.form=this.fb.nonNullable.group({email:[``,[et.required]],name:[``,[et.required]]})}submit(){alert(`Form submitted for: `+JSON.stringify(this.data.item)),super.submit()}static{this.ɵfac=(()=>{let e;return function(i){return(e||(e=Yt$1(n)))(i||n)}})()}static{this.ɵcmp=Se({type:n,selectors:[[`app-form-dialog`]],features:[Dt],decls:10,vars:2,consts:[[`translateKey`,`dialog.layout`,3,`dialog`],[3,`formGroup`],[`appearance`,`fill`],[`matInput`,``,`formControlName`,`email`],[`matInput`,``,`formControlName`,`name`]],template:function(t,i){t&1&&(Po(0,`bpa-dialog-layout`,0)(1,`form`,1)(2,`mat-form-field`,2)(3,`mat-label`),i4(4,`Input`),Ic(),Po(5,`input`,3),$b(),Ic()(),Po(6,`mat-form-field`,2)(7,`mat-label`),i4(8,`Input`),Ic(),Po(9,`input`,4),$b(),Ic()()()()),t&2&&(Nc(`dialog`,i),bn(),Nc(`formGroup`,i.form),bn(4),Gb(),bn(4),Gb())},dependencies:[ie,To,An,pt$1,ui,mi,ur$1,dr,Jt$1,ar$1,lr,Di$1,Fi$1],encapsulation:2})}}return n})();var hi=(()=>{class n extends K{submit(){}static{this.ɵfac=(()=>{let e;return function(i){return(e||(e=Yt$1(n)))(i||n)}})()}static{this.ɵcmp=Se({type:n,selectors:[[`app-simple`]],features:[Dt],decls:4,vars:0,template:function(t,i){t&1&&(lt(0,`h2`),i4(1,`The simple dialog works!`),Et(),lt(2,`p`),i4(3,`You can press ESC to close the dialog`),Et())},encapsulation:2})}}return n})();var La=(()=>{class n{constructor(){this.dialog=p(ri),this.simpleExample=`export class SimpleComponent extends DialogComponent<boolean> {
  submit(): void {}
}

this.dialog.open(SimpleComponent);`,this.confirmExample=`// resolves to true or false
const confirmed = await this.dialog.confirm('dialog.confirm_delete');

// runs the action only when confirmed
await this.dialog.confirm('dialog.confirm_delete', () => this.delete(item));

// own button texts and options of the Material dialog
await this.dialog.confirm('dialog.confirm_delete', () => this.delete(item), {
  okayKey: 'dialog.confirm_delete.okay',
  cancelKey: 'dialog.confirm_delete.cancel',
  width: '480px',
});`,this.layoutExample=`<bpa-dialog-layout [dialog]="this" translateKey="dialog.layout">
  <p>Dialog content</p>
</bpa-dialog-layout>`,this.formExample=`export class SimpleFormDialogComponent extends FormDialogComponent<FormData, ItemData> {
  readonly form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required]],
    name: ['', [Validators.required]],
  });
}

this.dialog
  .open(SimpleFormDialogComponent, { item: { email: 'mail@example.com', name: 'Name' } })
  .subscribe(value => console.log(value));`}openDialog(){this.dialog.open(hi)}openConfirmation(){return n1(this,null,function*(){let e=yield this.dialog.confirm(`dialog.confirm_delete`);alert(e)})}openConfirmationWithAction(){return n1(this,null,function*(){yield this.dialog.confirm(`dialog.confirm_delete`,()=>alert(`Item deleted`))})}openConfirmationWithOptions(){return n1(this,null,function*(){yield this.dialog.confirm(`dialog.confirm_delete`,()=>alert(`Item deleted`),{okayKey:`dialog.confirm_delete.okay`,cancelKey:`dialog.confirm_delete.cancel`,width:`480px`})})}openCommon(){this.dialog.open(si).subscribe(e=>{alert(e)})}openForm(){this.dialog.open(pi,{item:{email:`Meine Email`,name:`Mein Name`}}).subscribe(e=>{alert(JSON.stringify(e)+` returned from the dialog`)})}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Se({type:n,selectors:[[`app-dialogs`]],decls:64,vars:46,consts:[[1,`demo`,`demo-row`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[`language`,`typescript`,3,`code`],[`language`,`html`,3,`code`]],template:function(t,i){t&1&&(Po(0,`h2`),i4(1),CC(2,`translate`),Ic(),Po(3,`p`),i4(4),CC(5,`translate`),Ic(),Po(6,`h3`),i4(7),CC(8,`translate`),Ic(),Po(9,`p`),i4(10),CC(11,`translate`),Ic(),Po(12,`div`,0)(13,`button`,1),t4(`click`,function(){return i.openDialog()}),i4(14,`Open dialog`),Ic()(),Su(15,`app-code-block`,2),Po(16,`h3`),i4(17),CC(18,`translate`),Ic(),Po(19,`p`),i4(20),CC(21,`translate`),Ic(),Po(22,`p`),i4(23),CC(24,`translate`),Ic(),Po(25,`div`,0)(26,`button`,1),t4(`click`,function(){return i.openConfirmation()}),i4(27,`Open dialog`),Ic()(),Po(28,`p`),i4(29),CC(30,`translate`),Ic(),Po(31,`div`,0)(32,`button`,1),t4(`click`,function(){return i.openConfirmationWithAction()}),i4(33,`Open dialog`),Ic()(),Po(34,`p`),i4(35),CC(36,`translate`),Ic(),Po(37,`div`,0)(38,`button`,1),t4(`click`,function(){return i.openConfirmationWithOptions()}),i4(39,`Open dialog`),Ic()(),Su(40,`app-code-block`,2),Po(41,`h3`),i4(42),CC(43,`translate`),Ic(),Po(44,`p`),i4(45),CC(46,`translate`),Ic(),Po(47,`div`,0)(48,`button`,1),t4(`click`,function(){return i.openCommon()}),i4(49,`Open dialog`),Ic()(),Su(50,`app-code-block`,3),Po(51,`p`),i4(52),CC(53,`translate`),Ic(),Po(54,`div`,0)(55,`button`,1),t4(`click`,function(){return i.openForm()}),i4(56,`Open dialog`),Ic()(),Su(57,`app-code-block`,2),Po(58,`h3`),i4(59),CC(60,`translate`),Ic(),Po(61,`p`),i4(62),CC(63,`translate`),Ic()),t&2&&(bn(),ia(_C(2,18,`content.headline.dialogs`)),bn(3),ia(_C(5,20,`content.text.dialogs`)),bn(3),ia(_C(8,22,`dialog.simple_dialog.title`)),bn(3),ia(_C(11,24,`dialog.simple_dialog.content`)),bn(5),Nc(`code`,i.simpleExample),bn(2),ia(_C(18,26,`dialog.confirmation.title`)),bn(3),ia(_C(21,28,`dialog.confirmation.content`)),bn(3),ia(_C(24,30,`dialog.confirmation.result`)),bn(6),ia(_C(30,32,`dialog.confirmation.action`)),bn(6),ia(_C(36,34,`dialog.confirmation.options`)),bn(5),Nc(`code`,i.confirmExample),bn(2),ia(_C(43,36,`dialog.layout.title`)),bn(3),ia(_C(46,38,`dialog.layout.content`)),bn(5),Nc(`code`,i.layoutExample),bn(2),ia(_C(53,40,`dialog.layout.form`)),bn(5),Nc(`code`,i.formExample),bn(2),ia(_C(60,42,`dialog.keyboard.title`)),bn(3),ia(_C(63,44,`dialog.keyboard.content`)))},dependencies:[oe$1,$Y,UY,fZ],encapsulation:2})}}return n})();export{La as DialogsComponent};