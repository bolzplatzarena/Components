import{$ as Bt,$n as to,$t as V_,A as Lt,An as iy,At as Pe,B as Yn,Bn as or,C as r2,Cn as ge,Ct as Le,D as Be,Dn as hd,Dt as Nr,E as $t,En as gr,F as mn$1,Ft as R$1,G as xt,Gt as UM,H as bt,Hn as pe,Ht as To,I as yn,J as Ae,Kn as se,Ln as nl,Lt as Rv,M as Wt,Mn as j9,Mt as QC,N as _n,Nt as Qf,O as Cn,On as hr,Ot as Ov,P as ie$1,Pn as mf,Pt as Qx,Q as Bs,R as Xe,Rt as SD,S as a1,Sn as ey,T as y2,Tn as go,U as mn,Un as pi$1,V as Ze,Vn as p,Vt as Te,W as se$1,Wn as pr,Wt as U,X as BN,Xn as tN,Xt as V7,Y as B,Yn as tC,Yt as V,Z as BT,Zt as VM,_ as M4,_n as cI,_t as In,ar as xN,at as Di$1,b as V0,bn as eN,bt as K9,cn as _p,cr as ye$1,ct as Ec,d as $2,dn as ac,dt as Fd,en as Vv,er as ty,f as $3,ft as H7,g as J4,gn as ba,hn as bI,in as Z,j as Vn,jn as j$1,jt as Pv,k as E$1,kt as PN,ln as _r,m as F1,nn as Yr,nr as ut,nt as Ct,on as _M,or as xo,ot as Dn,p as D4,pn as ao,q as Ac,qn as st,qt as Uf,rn as Yt$1,rr as vn,rt as D,sn as _e,sr as yI,st as Do,t as oe,tt as Ce,un as _v,ur as yi$1,ut as En,v as R4,vt as JS,w as w4,wn as gf,wt as Ln,x as _2,xn as ec,xt as L,y as S2,z as Xn,zn as oA,zt as TM}from"./main-OO2IAPMK.js";var E=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext;bindings};var ze=(()=>{class n extends $2{_elementRef=p(pe);_focusTrapFactory=p(VM);_config;_interactivityChecker=p(TM);_ngZone=p(V);_focusMonitor=p(Ec);_renderer=p(vn);_changeDetectorRef=p(ac);_injector=p(Z);_platform=p(Ae);_document=p(j$1);_portalOutlet;_focusTrapped=new U;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=p(E,{optional:!0})||new E,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(e){this._ariaLabelledByQueue.push(e),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(e){let t=this._ariaLabelledByQueue.indexOf(e);t>-1&&(this._ariaLabelledByQueue.splice(t,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(e){this._portalOutlet.hasAttached();let t=this._portalOutlet.attachComponentPortal(e);return this._contentAttached(),t}attachTemplatePortal(e){this._portalOutlet.hasAttached();let t=this._portalOutlet.attachTemplatePortal(e);return this._contentAttached(),t}attachDomPortal=e=>{this._portalOutlet.hasAttached();let t=this._portalOutlet.attachDomPortal(e);return this._contentAttached(),t};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(e,t){this._interactivityChecker.isFocusable(e)||(e.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let i=()=>{a(),s(),e.removeAttribute(`tabindex`)},a=this._renderer.listen(e,`blur`,i),s=this._renderer.listen(e,`mousedown`,i)})),e.focus(t)}_focusByCssSelector(e,t){let i=this._elementRef.nativeElement.querySelector(e);i&&this._forceFocus(i,t)}_trapFocus(e){this._isDestroyed||Fd(()=>{let t=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case`dialog`:this._containsFocus()||t.focus(e);break;case!0:case`first-tabbable`:this._focusTrap?.focusInitialElement(e)||this._focusDialogContainer(e);break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`,e);break;default:this._focusByCssSelector(this._config.autoFocus,e)}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let e=this._config.restoreFocus,t=null;if(typeof e==`string`?t=this._document.querySelector(e):typeof e==`boolean`?t=e?this._elementFocusedBeforeDialogWasOpened:null:e&&(t=e),this._config.restoreFocus&&t&&typeof t.focus==`function`){let i=_M(),a=this._elementRef.nativeElement;(!i||i===this._document.body||i===a||a.contains(i))&&(this._focusMonitor?(this._focusMonitor.focusVia(t,this._closeInteractionType),this._closeInteractionType=null):t.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(e){this._elementRef.nativeElement.focus?.(e)}_containsFocus(){let e=this._elementRef.nativeElement,t=_M();return e===t||e.contains(t)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=_M()))}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){function e(t,i){}return Le({type:n,selectors:[[`cdk-dialog-container`]],viewQuery:function(i,a){if(i&1&&Vv(V0,7),i&2){let s;eN(s=tN())&&(a._portalOutlet=s.first)}},hostAttrs:[`tabindex`,`-1`,1,`cdk-dialog-container`],hostVars:6,hostBindings:function(i,a){i&2&&hr(`id`,a._config.id||null)(`role`,a._config.role)(`aria-modal`,a._config.ariaModal)(`aria-labelledby`,a._config.ariaLabel?null:a._ariaLabelledByQueue[0])(`aria-label`,a._config.ariaLabel)(`aria-describedby`,a._config.ariaDescribedBy||null)},features:[pr],decls:1,vars:0,consts:[[`cdkPortalOutlet`,``]],template:function(i,a){i&1&&_v(0,e,0,0,`ng-template`,0)},dependencies:[V0],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var R=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new U;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(r,e){this.overlayRef=r,this.config=e,this.disableClose=e.disableClose,this.backdropClick=r.backdropClick(),this.keydownEvents=r.keydownEvents(),this.outsidePointerEvents=r.outsidePointerEvents(),this.id=e.id,this.keydownEvents.subscribe(t=>{t.keyCode===27&&!this.disableClose&&!SD(t)&&(t.preventDefault(),this.close(void 0,{focusOrigin:`keyboard`}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:`mouse`}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=r.detachments().subscribe(()=>{e.closeOnOverlayDetachments!==!1&&this.close()})}close(r,e){if(this._canClose(r)){let t=this.closed;this.containerInstance._closeInteractionType=e?.focusOrigin||`program`,this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),t.next(r),t.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(r=``,e=``){return this.overlayRef.updateSize({width:r,height:e}),this}addPanelClass(r){return this.overlayRef.addPanelClass(r),this}removePanelClass(r){return this.overlayRef.removePanelClass(r),this}_canClose(r){let e=this.config;return!!this.containerInstance&&(!e.closePredicate||e.closePredicate(r,e,this.componentInstance))}};var gi=new D(`DialogScrollStrategy`,{providedIn:`root`,factory:()=>{let n=p(Z);return()=>w4(n)}});var fi=new D(`DialogData`);var _i=new D(`DefaultDialogConfig`);function yi(n){let r=Bt(n),e=new Ce;return{valueSignal:r,get value(){return r()},change:e,ngOnDestroy(){e.complete()}}}var Ve=(()=>{class n{_injector=p(Z);_defaultOptions=p(_i,{optional:!0});_parentDialog=p(n,{optional:!0,skipSelf:!0});_overlayContainer=p(R4);_idGenerator=p(Qf);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new U;_afterOpenedAtThisLevel=new U;_ariaHiddenElements=/* @__PURE__ */ new Map;_scrollStrategy=p(gi);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=bI(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(ba(void 0)));open(e,t){let i=this._defaultOptions||new E;t=R$1(R$1({},i),t),t.id=t.id||this._idGenerator.getId(`cdk-dialog-`),t.id&&this.getDialogById(t.id);let a=this._getOverlayConfig(t),s=_2(this._injector,a),l=new R(s,t),_=this._attachContainer(s,l,t);if(l.containerInstance=_,!this.openDialogs.length){let k=this._overlayContainer.getContainerElement();_._focusTrapped?_._focusTrapped.pipe(Nr(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(k)}):this._hideNonDialogContentFromAssistiveTechnology(k)}return this._attachDialogContent(e,l,_,t),this.openDialogs.push(l),l.closed.subscribe(()=>this._removeOpenDialog(l,!0)),this.afterOpened.next(l),l}closeAll(){He(this.openDialogs,e=>e.close())}getDialogById(e){return this.openDialogs.find(t=>t.id===e)}ngOnDestroy(){He(this._openDialogsAtThisLevel,e=>{e.config.closeOnDestroy===!1&&this._removeOpenDialog(e,!1)}),He(this._openDialogsAtThisLevel,e=>e.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(e){let t=new y2({positionStrategy:e.positionStrategy||D4().centerHorizontally().centerVertically(),scrollStrategy:e.scrollStrategy||this._scrollStrategy(),panelClass:e.panelClass,hasBackdrop:e.hasBackdrop,direction:e.direction,minWidth:e.minWidth,minHeight:e.minHeight,maxWidth:e.maxWidth,maxHeight:e.maxHeight,width:e.width,height:e.height,disposeOnNavigation:e.closeOnNavigation,disableAnimations:e.disableAnimations});return e.backdropClass&&(t.backdropClass=e.backdropClass),t}_attachContainer(e,t,i){let a=i.injector||i.viewContainerRef?.injector,s=[{provide:E,useValue:i},{provide:R,useValue:t},{provide:a1,useValue:e}],l;i.container?typeof i.container==`function`?l=i.container:(l=i.container.type,s.push(...i.container.providers(i))):l=ze;let _=new S2(l,i.viewContainerRef,Z.create({parent:a||this._injector,providers:s}));return e.attach(_).instance}_attachDialogContent(e,t,i,a){if(e instanceof to){let s=this._createInjector(a,t,i,void 0),l={$implicit:a.data,dialogRef:t};a.templateContext&&(l=R$1(R$1({},l),typeof a.templateContext==`function`?a.templateContext():a.templateContext)),i.attachTemplatePortal(new r2(e,null,l,s))}else{let s=this._createInjector(a,t,i,this._injector),l=i.attachComponentPortal(new S2(e,a.viewContainerRef,s,null,a.bindings));t.componentRef=l,t.componentInstance=l.instance}}_createInjector(e,t,i,a){let s=e.injector||e.viewContainerRef?.injector,l=[{provide:fi,useValue:e.data},{provide:R,useValue:t}];return e.providers&&(typeof e.providers==`function`?l.push(...e.providers(t,e,i)):l.push(...e.providers)),e.direction&&(!s||!s.get(oA,null,{optional:!0}))&&l.push({provide:oA,useValue:yi(e.direction)}),Z.create({parent:s||a,providers:l})}_removeOpenDialog(e,t){let i=this.openDialogs.indexOf(e);i>-1&&(this.openDialogs.splice(i,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((a,s)=>{a?s.setAttribute(`aria-hidden`,a):s.removeAttribute(`aria-hidden`)}),this._ariaHiddenElements.clear(),t&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(e){if(e.parentElement){let t=e.parentElement.children;for(let i=t.length-1;i>-1;i--){let a=t[i];a!==e&&a.nodeName!==`SCRIPT`&&a.nodeName!==`STYLE`&&!a.hasAttribute(`aria-live`)&&!a.hasAttribute(`popover`)&&(this._ariaHiddenElements.set(a,a.getAttribute(`aria-hidden`)),a.setAttribute(`aria-hidden`,`true`))}}}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}static ɵfac=function(t){return new(t||n)};static ɵprov=B({token:n,factory:n.ɵfac})}return n})();function He(n,r){let e=n.length;for(;e--;)r(n[e])}var Qt=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Te({type:n});static ɵinj=_e({providers:[Ve],imports:[F1,M4,UM,M4]})}return n})();var be=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration;bindings};var je=`mdc-dialog--open`;var Yt=`mdc-dialog--opening`;var Jt=`mdc-dialog--closing`;var bi=150;var vi=75;var Ci=(()=>{class n extends ze{_animationStateChanged=new Ce;_animationsEnabled=!Do();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?ei(this._config.enterAnimationDuration)??bi:0;_exitAnimationDuration=this._animationsEnabled?ei(this._config.exitAnimationDuration)??vi:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:`opening`,totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(Xt,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Yt,je)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(je),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){this._animationStateChanged.emit({state:`closing`,totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove(je),this._animationsEnabled?(this._hostElement.style.setProperty(Xt,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Jt)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose())}_updateActionSectionCount(e){this._actionSectionCount+=e,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:`closed`,totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(Yt,Jt)}_waitForAnimationToComplete(e,t){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(t,e)}_requestAnimationFrame(e){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(e):e()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(e){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:`opened`,totalTime:e})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(e){let t=super.attachComponentPortal(e);return t.location.nativeElement.classList.add(`mat-mdc-dialog-component-host`),t}static ɵfac=(()=>{let e;return function(i){return(e||(e=hd(n)))(i||n)}})();static ɵcmp=(function(){function e(t,i){}return Le({type:n,selectors:[[`mat-dialog-container`]],hostAttrs:[`tabindex`,`-1`,1,`mat-mdc-dialog-container`,`mdc-dialog`],hostVars:10,hostBindings:function(i,a){i&2&&(ec(`id`,a._config.id),hr(`aria-modal`,a._config.ariaModal)(`role`,a._config.role)(`aria-labelledby`,a._config.ariaLabel?null:a._ariaLabelledByQueue[0])(`aria-label`,a._config.ariaLabel)(`aria-describedby`,a._config.ariaDescribedBy||null),In(`_mat-animation-noopable`,!a._animationsEnabled)(`mat-mdc-dialog-container-with-actions`,a._actionSectionCount>0))},features:[pr],decls:3,vars:0,consts:[[1,`mat-mdc-dialog-inner-container`,`mdc-dialog__container`],[1,`mat-mdc-dialog-surface`,`mdc-dialog__surface`],[`cdkPortalOutlet`,``]],template:function(i,a){i&1&&(Bs(0,`div`,0)(1,`div`,1),_v(2,e,0,0,`ng-template`,2),mf()())},dependencies:[V0],styles:[`.mat-mdc-dialog-container {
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
`],encapsulation:2,changeDetection:1})})()}return n})();var Xt=`--mat-dialog-transition-duration`;function ei(n){return n==null?null:typeof n==`number`?n:n.endsWith(`ms`)?Uf(n.substring(0,n.length-2)):n.endsWith(`s`)?Uf(n.substring(0,n.length-1))*1e3:n===`0`?0:null}var ye=(function(n){return n[n.OPEN=0]=`OPEN`,n[n.CLOSING=1]=`CLOSING`,n[n.CLOSED=2]=`CLOSED`,n})(ye||{});var j=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new To(1);_beforeClosed=new To(1);_result;_closeFallbackTimeout;_state=ye.OPEN;_closeInteractionType;constructor(r,e,t){this._ref=r,this._config=e,this._containerInstance=t,this.disableClose=e.disableClose,this.id=r.id,r.addPanelClass(`mat-mdc-dialog-panel`),t._animationStateChanged.pipe(Ln(i=>i.state===`opened`),Nr(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),t._animationStateChanged.pipe(Ln(i=>i.state===`closed`),Nr(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),r.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),yI(this.backdropClick(),this.keydownEvents().pipe(Ln(i=>i.keyCode===27&&!this.disableClose&&!SD(i)))).subscribe(i=>{this.disableClose||(i.preventDefault(),Di(this,i.type===`keydown`?`keyboard`:`mouse`))})}close(r){let e=this._config.closePredicate;e&&!e(r,this._config,this.componentInstance)||(this._result=r,this._containerInstance._animationStateChanged.pipe(Ln(t=>t.state===`closing`),Nr(1)).subscribe(t=>{this._beforeClosed.next(r),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),t.totalTime+100)}),this._state=ye.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(r){let e=this._ref.config.positionStrategy;return r&&(r.left||r.right)?r.left?e.left(r.left):e.right(r.right):e.centerHorizontally(),r&&(r.top||r.bottom)?r.top?e.top(r.top):e.bottom(r.bottom):e.centerVertically(),this._ref.updatePosition(),this}updateSize(r=``,e=``){return this._ref.updateSize(r,e),this}addPanelClass(r){return this._ref.addPanelClass(r),this}removePanelClass(r){return this._ref.removePanelClass(r),this}getState(){return this._state}_finishDialogClose(){this._state=ye.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function Di(n,r,e){return n._closeInteractionType=r,n.close(e)}var Ke=new D(`MatMdcDialogData`);var xi=new D(`mat-mdc-dialog-default-options`);var ki=new D(`mat-mdc-dialog-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=p(Z);return()=>w4(n)}});var ve=(()=>{class n{_defaultOptions=p(xi,{optional:!0});_scrollStrategy=p(ki);_parentDialog=p(n,{optional:!0,skipSelf:!0});_idGenerator=p(Qf);_injector=p(Z);_dialog=p(Ve);_animationsDisabled=Do();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new U;_afterOpenedAtThisLevel=new U;dialogConfigClass=be;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=bI(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(ba(void 0)));constructor(){this._dialogRefConstructor=j,this._dialogContainerType=Ci,this._dialogDataToken=Ke}open(e,t){let i;t=R$1(R$1({},this._defaultOptions||new be),t),t.id=t.id||this._idGenerator.getId(`mat-mdc-dialog-`),t.scrollStrategy=t.scrollStrategy||this._scrollStrategy();let a=this._dialog.open(e,se(R$1({},t),{positionStrategy:D4(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||t.enterAnimationDuration?.toLocaleString()===`0`||t.exitAnimationDuration?.toString()===`0`,container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:t},{provide:E,useValue:t}]},templateContext:()=>({dialogRef:i}),providers:(s,l,_)=>(i=new this._dialogRefConstructor(s,t,_),i.updatePosition(t?.position),[{provide:this._dialogContainerType,useValue:_},{provide:this._dialogDataToken,useValue:l.data},{provide:this._dialogRefConstructor,useValue:i},{provide:R,useValue:null}])}));return i.componentRef=a.componentRef,i.componentInstance=a.componentInstance,this.openDialogs.push(i),this.afterOpened.next(i),i.afterClosed().subscribe(()=>{let s=this.openDialogs.indexOf(i);s>-1&&(this.openDialogs.splice(s,1),this.openDialogs.length||this._getAfterAllClosed().next())}),i}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(e){return this.openDialogs.find(t=>t.id===e)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(e){let t=e.length;for(;t--;)e[t].close()}static ɵfac=function(t){return new(t||n)};static ɵprov=B({token:n,factory:n.ɵfac})}return n})();var ti=(()=>{class n{_dialogRef=p(j,{optional:!0});_elementRef=p(pe);_dialog=p(ve);ngOnInit(){this._dialogRef||(this._dialogRef=Si(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static ɵfac=function(t){return new(t||n)};static ɵdir=ye$1({type:n})}return n})();var ii=(()=>{class n extends ti{id=p(Qf).getId(`mat-mdc-dialog-title-`);_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static ɵfac=(()=>{let e;return function(i){return(e||(e=hd(n)))(i||n)}})();static ɵdir=ye$1({type:n,selectors:[[``,`mat-dialog-title`,``],[``,`matDialogTitle`,``]],hostAttrs:[1,`mat-mdc-dialog-title`,`mdc-dialog__title`],hostVars:1,hostBindings:function(t,i){t&2&&ec(`id`,i.id)},inputs:{id:`id`},exportAs:[`matDialogTitle`],features:[pr]})}return n})();var ni=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=ye$1({type:n,selectors:[[``,`mat-dialog-content`,``],[`mat-dialog-content`],[``,`matDialogContent`,``]],hostAttrs:[1,`mat-mdc-dialog-content`,`mdc-dialog__content`],features:[QC([J4])]})}return n})();var ai=(()=>{class n extends ti{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1)}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1)}static ɵfac=(()=>{let e;return function(i){return(e||(e=hd(n)))(i||n)}})();static ɵdir=ye$1({type:n,selectors:[[``,`mat-dialog-actions`,``],[`mat-dialog-actions`],[``,`matDialogActions`,``]],hostAttrs:[1,`mat-mdc-dialog-actions`,`mdc-dialog__actions`],hostVars:6,hostBindings:function(t,i){t&2&&In(`mat-mdc-dialog-actions-align-start`,i.align===`start`)(`mat-mdc-dialog-actions-align-center`,i.align===`center`)(`mat-mdc-dialog-actions-align-end`,i.align===`end`)},inputs:{align:`align`},features:[pr]})}return n})();function Si(n,r){let e=n.nativeElement.parentElement;for(;e&&!e.classList.contains(`mat-mdc-dialog-container`);)e=e.parentElement;return e?r.find(t=>t.id===e.id):null}var oi=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Te({type:n});static ɵinj=_e({providers:[ve],imports:[Qt,F1,M4,Ac]})}return n})();var K=class qe{get submitsOnEnter(){return this.registerEnterKey}constructor(){this.registerEnterKey=!1,this.registerEscKey=!0,this.dialogRef=p(j),this.data=p(Ke);let e=this.dialogRef.keydownEvents().subscribe(t=>{this.registerEscKey&&t.key===`Escape`&&this.close(),this.registerEnterKey&&t.key===`Enter`&&this.submit()});this.dialogRef.afterClosed().subscribe(()=>{e.unsubscribe()})}close(e){this.dialogRef.close(e)}static{this.ɵfac=function(t){return new(t||qe)}}static{this.ɵdir=ye$1({type:qe})}};var ke=class Ce extends K{close(){this.dialogRef.close(void 0)}submit(){if(!this.form.valid){this.form.markAllAsTouched();return}this.dialogRef.close(this.form.getRawValue())}static{this.ɵfac=(()=>{let e;return function(i){return(e||(e=hd(Ce)))(i||Ce)}})()}static{this.ɵdir=ye$1({type:Ce,features:[pr]})}};var ie=class Ge{constructor(){this.dialog=go.required(),this.translateKey=go.required(),this.okayKey=go(`bpa.global.okay`),this.cancelKey=go(`bpa.global.no`)}get enterHint(){let e=this.dialog();return e.submitsOnEnter||!(e instanceof ke)}ngOnInit(){let e=this.dialog();if(e instanceof ke){let t=e.form;this.valid$=t.statusChanges.pipe(ba(t.valid),ge(()=>t.valid))}else this.valid$=nl(!0)}close(){this.dialog().close()}submit(){return this.dialog().submit()}static{this.ɵfac=function(t){return new(t||Ge)}}static{this.ɵcmp=(function(){let e=[`*`];function t(i,a){if(i&1&&(Bs(0,`h2`,0),xN(1),PN(2,`translate`),mf()),i&2){let s=Qx();pi$1(),ey(BN(2,1,s.translateKey()+`.title`))}}return Le({type:Ge,selectors:[[`bpa-dialog-layout`]],inputs:{dialog:[1,`dialog`],translateKey:[1,`translateKey`],okayKey:[1,`okayKey`],cancelKey:[1,`cancelKey`]},ngContentSelectors:e,decls:11,vars:11,consts:[[`mat-dialog-title`,``],[`mat-dialog-content`,``],[`align`,`end`],[`mat-button`,``,3,`click`],[`mat-button`,``,`cdkFocusInitial`,``,3,`click`,`disabled`]],template:function(a,s){a&1&&(gr(),yi$1(0,t,3,3,`h2`,0),Bs(1,`div`,1),ut(2),mf(),Bs(3,`mat-dialog-actions`,2)(4,`button`,3),Pv(`click`,function(){return s.close()}),xN(5),PN(6,`translate`),mf(),Bs(7,`button`,4),PN(8,`async`),Pv(`click`,function(){return s.submit()}),xN(9),PN(10,`translate`),mf()()),a&2&&(Di$1(s.translateKey()?0:-1),pi$1(5),gf(``,BN(6,5,s.cancelKey()),` (Esc)`),pi$1(2),Ov(`disabled`,BN(8,7,s.valid$)!==!0),pi$1(2),ty(``,BN(10,9,s.okayKey()),``,s.enterHint?` (Enter)`:``))},dependencies:[H7,V7,oi,ii,ai,ni,BT,$3],encapsulation:2})})()}};var Ii=class De extends K{close(){super.close(!1)}submit(){this.dialogRef.close(!0)}static{this.ɵfac=(()=>{let e;return function(i){return(e||(e=hd(De)))(i||De)}})()}static{this.ɵcmp=Le({type:De,selectors:[[`ng-component`]],features:[pr],decls:3,vars:7,consts:[[3,`dialog`,`translateKey`,`okayKey`,`cancelKey`]],template:function(t,i){t&1&&(Bs(0,`bpa-dialog-layout`,0),xN(1),PN(2,`translate`),mf()),t&2&&(Ov(`dialog`,i)(`translateKey`,i.data.translateKey)(`okayKey`,i.data.okayKey??`bpa.global.okay`)(`cancelKey`,i.data.cancelKey??`bpa.global.no`),pi$1(),gf(` `,BN(2,5,i.data.translateKey+`.content`),`
`))},dependencies:[ie,$3],encapsulation:2})}};var ri=class xe{constructor(){this.dialog=p(ve)}open(e,t,i){return this.dialog.open(e,se(R$1({disableClose:!0},i),{data:t})).afterClosed()}confirm(e,t,i){let a=typeof t==`function`?t:void 0,k=(typeof t==`function`?i:t)??{},{okayKey:s,cancelKey:l}=k,_=V_(k,[`okayKey`,`cancelKey`]);return cI(this.open(Ii,{translateKey:e,okayKey:s,cancelKey:l},_).pipe(_p(We=>_r(this,null,function*(){return We&&a&&(yield a()),We??!1}))))}static{this.ɵfac=function(t){return new(t||xe)}}static{this.ɵprov=L({token:xe,factory:xe.ɵfac,providedIn:`root`})}};var si=(()=>{class n extends K{close(){alert(`Close button in layout clicked`),super.close(!1)}submit(){alert(`Okay button in layout clicked`),super.close(!0)}static{this.ɵfac=(()=>{let e;return function(i){return(e||(e=hd(n)))(i||n)}})()}static{this.ɵcmp=Le({type:n,selectors:[[`app-common-dialog`]],features:[pr],decls:3,vars:1,consts:[[`translateKey`,`dialog.layout`,3,`dialog`]],template:function(t,i){t&1&&(Bs(0,`bpa-dialog-layout`,0)(1,`p`),xN(2,` Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. `),mf()()),t&2&&Ov(`dialog`,i)},dependencies:[ie],encapsulation:2})}}return n})();var wi=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵcmp=Le({type:n,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(t,i){},styles:[`textarea.cdk-textarea-autosize {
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
`],encapsulation:2})}return n})();var Ei={passive:!0};var li=(()=>{class n{_platform=p(Ae);_ngZone=p(V);_renderer=p(st).createRenderer(null,null);_styleLoader=p(Yt$1);_monitoredElements=/* @__PURE__ */ new Map;monitor(e){if(!this._platform.isBrowser)return xo;this._styleLoader.load(wi);let t=Ct(e),i=this._monitoredElements.get(t);if(i)return i.subject;let a=new U,s=`cdk-text-field-autofilled`,l=k=>{k.animationName===`cdk-text-field-autofill-start`&&!t.classList.contains(s)?(t.classList.add(s),this._ngZone.run(()=>a.next({target:k.target,isAutofilled:!0}))):k.animationName===`cdk-text-field-autofill-end`&&t.classList.contains(s)&&(t.classList.remove(s),this._ngZone.run(()=>a.next({target:k.target,isAutofilled:!1})))},_=this._ngZone.runOutsideAngular(()=>(t.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(t,`animationstart`,l,Ei)));return this._monitoredElements.set(t,{subject:a,unlisten:_}),a}stopMonitoring(e){let t=Ct(e),i=this._monitoredElements.get(t);i&&(i.unlisten(),i.subject.complete(),t.classList.remove(`cdk-text-field-autofill-monitored`),t.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(t))}ngOnDestroy(){this._monitoredElements.forEach((e,t)=>this.stopMonitoring(t))}static ɵfac=function(t){return new(t||n)};static ɵprov=B({token:n,factory:n.ɵfac})}return n})();var di=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Te({type:n});static ɵinj=_e({})}return n})();var ci=new D(`MAT_INPUT_VALUE_ACCESSOR`);var Ti=[`button`,`checkbox`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`];var Fi=new D(`MAT_INPUT_CONFIG`);var mi=(()=>{class n{_elementRef=p(pe);_platform=p(Ae);ngControl=p(E$1,{optional:!0,self:!0});_autofillMonitor=p(li);_ngZone=p(V);_formField=p(xt,{optional:!0});_renderer=p(vn);_uid=p(Qf).getId(`mat-input-`);_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=p(Fi,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new U;controlType=`mat-input`;autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=K9(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(ie$1.required)??!1}set required(e){this._required=K9(e)}_required;get type(){return this._type}set type(e){this._type=e||`text`,this._validateType(),!this._isTextarea&&j9().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type=`text`;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=K9(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=[`date`,`datetime`,`datetime-local`,`month`,`time`,`week`].filter(e=>j9().has(e));constructor(){let e=p(Lt,{optional:!0}),t=p($t,{optional:!0}),i=p(Xn),a=p(ci,{optional:!0,self:!0}),s=p(mn,{optional:!0,self:!0}),l=this._elementRef.nativeElement,_=l.nodeName.toLowerCase();a?or(a.value)?this._signalBasedValueAccessor=a:this._inputValueAccessor=a:this._inputValueAccessor=l,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(l,`keyup`,this._iOSKeyupListener)}),this._errorStateTracker=new Ze(i,s||this.ngControl,t,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=_===`select`,this._isTextarea=_===`textarea`,this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=l.multiple?`mat-native-select-multiple`:`mat-native-select`),this._signalBasedValueAccessor&&Yr(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let t=this._elementRef.nativeElement;t.type===`number`?(t.type=`text`,t.setSelectionRange(0,0),t.type=`number`):t.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let t=this._elementRef.nativeElement;this._previousPlaceholder=e,e?t.setAttribute(`placeholder`,e):t.removeAttribute(`placeholder`)}}_getPlaceholder(){return this.placeholder||null}_validateType(){Ti.indexOf(this._type)}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,t=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&t&&t.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let t=e.target;!t.value&&t.selectionStart===0&&t.selectionEnd===0&&(t.setSelectionRange(1,1),t.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(t){return new(t||n)};static ɵdir=ye$1({type:n,selectors:[[`input`,`matInput`,``],[`textarea`,`matInput`,``],[`select`,`matNativeControl`,``],[`input`,`matNativeControl`,``],[`textarea`,`matNativeControl`,``]],hostAttrs:[1,`mat-mdc-input-element`],hostVars:21,hostBindings:function(t,i){t&1&&Pv(`focus`,function(){return i._focusChanged(!0)})(`blur`,function(){return i._focusChanged(!1)})(`input`,function(){return i._onInput()}),t&2&&(ec(`id`,i.id)(`disabled`,i.disabled&&!i.disabledInteractive)(`required`,i.required),hr(`name`,i.name||null)(`readonly`,i._getReadonlyAttribute())(`aria-disabled`,i.disabled&&i.disabledInteractive?`true`:null)(`aria-invalid`,i.empty&&i.required?null:i.errorState)(`aria-required`,i.required)(`id`,i.id),In(`mat-input-server`,i._isServer)(`mat-mdc-form-field-textarea-control`,i._isInFormField&&i._isTextarea)(`mat-mdc-form-field-input-control`,i._isInFormField)(`mat-mdc-input-disabled-interactive`,i.disabledInteractive)(`mdc-text-field__input`,i._isInFormField)(`mat-mdc-native-select-inline`,i._isInlineSelect()))},inputs:{disabled:`disabled`,id:`id`,placeholder:`placeholder`,name:`name`,required:`required`,type:`type`,errorStateMatcher:`errorStateMatcher`,userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],value:`value`,readonly:`readonly`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Pe]},exportAs:[`matInput`],features:[iy([{provide:bt,useExisting:n}]),ao]})}return n})();var ui=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Te({type:n});static ɵinj=_e({imports:[Yn,Yn,di,Ac]})}return n})();var pi=(()=>{class n extends ke{constructor(){super(...arguments),this.fb=p(Cn),this.form=this.fb.nonNullable.group({email:[``,[ie$1.required]],name:[``,[ie$1.required]]})}submit(){alert(`Form submitted for: `+JSON.stringify(this.data.item)),super.submit()}static{this.ɵfac=(()=>{let e;return function(i){return(e||(e=hd(n)))(i||n)}})()}static{this.ɵcmp=Le({type:n,selectors:[[`app-form-dialog`]],features:[pr],decls:10,vars:2,consts:[[`translateKey`,`dialog.layout`,3,`dialog`],[3,`formGroup`],[`appearance`,`fill`],[`matInput`,``,`formControlName`,`email`],[`matInput`,``,`formControlName`,`name`]],template:function(t,i){t&1&&(Bs(0,`bpa-dialog-layout`,0)(1,`form`,1)(2,`mat-form-field`,2)(3,`mat-label`),xN(4,`Input`),mf(),Bs(5,`input`,3),JS(),mf()(),Bs(6,`mat-form-field`,2)(7,`mat-label`),xN(8,`Input`),mf(),Bs(9,`input`,4),JS(),mf()()()()),t&2&&(Ov(`dialog`,i),pi$1(),Ov(`formGroup`,i.form),pi$1(4),tC(),pi$1(4),tC())},dependencies:[ie,Yn,Xe,se$1,ui,mi,Vn,_n,Be,mn$1,yn,$t,Wt],encapsulation:2})}}return n})();var hi=(()=>{class n extends K{submit(){}static{this.ɵfac=(()=>{let e;return function(i){return(e||(e=hd(n)))(i||n)}})()}static{this.ɵcmp=Le({type:n,selectors:[[`app-simple`]],features:[pr],decls:4,vars:0,template:function(t,i){t&1&&(Dn(0,`h2`),xN(1,`The simple dialog works!`),En(),Dn(2,`p`),xN(3,`You can press ESC to close the dialog`),En())},encapsulation:2})}}return n})();var La=(()=>{class n{constructor(){this.dialog=p(ri),this.simpleExample=`export class SimpleComponent extends DialogComponent<boolean> {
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
  .subscribe(value => console.log(value));`}openDialog(){this.dialog.open(hi)}openConfirmation(){return _r(this,null,function*(){let e=yield this.dialog.confirm(`dialog.confirm_delete`);alert(e)})}openConfirmationWithAction(){return _r(this,null,function*(){yield this.dialog.confirm(`dialog.confirm_delete`,()=>alert(`Item deleted`))})}openConfirmationWithOptions(){return _r(this,null,function*(){yield this.dialog.confirm(`dialog.confirm_delete`,()=>alert(`Item deleted`),{okayKey:`dialog.confirm_delete.okay`,cancelKey:`dialog.confirm_delete.cancel`,width:`480px`})})}openCommon(){this.dialog.open(si).subscribe(e=>{alert(e)})}openForm(){this.dialog.open(pi,{item:{email:`Meine Email`,name:`Mein Name`}}).subscribe(e=>{alert(JSON.stringify(e)+` returned from the dialog`)})}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Le({type:n,selectors:[[`app-dialogs`]],decls:64,vars:46,consts:[[1,`demo`,`demo-row`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[`language`,`typescript`,3,`code`],[`language`,`html`,3,`code`]],template:function(t,i){t&1&&(Bs(0,`h2`),xN(1),PN(2,`translate`),mf(),Bs(3,`p`),xN(4),PN(5,`translate`),mf(),Bs(6,`h3`),xN(7),PN(8,`translate`),mf(),Bs(9,`p`),xN(10),PN(11,`translate`),mf(),Bs(12,`div`,0)(13,`button`,1),Pv(`click`,function(){return i.openDialog()}),xN(14,`Open dialog`),mf()(),Rv(15,`app-code-block`,2),Bs(16,`h3`),xN(17),PN(18,`translate`),mf(),Bs(19,`p`),xN(20),PN(21,`translate`),mf(),Bs(22,`p`),xN(23),PN(24,`translate`),mf(),Bs(25,`div`,0)(26,`button`,1),Pv(`click`,function(){return i.openConfirmation()}),xN(27,`Open dialog`),mf()(),Bs(28,`p`),xN(29),PN(30,`translate`),mf(),Bs(31,`div`,0)(32,`button`,1),Pv(`click`,function(){return i.openConfirmationWithAction()}),xN(33,`Open dialog`),mf()(),Bs(34,`p`),xN(35),PN(36,`translate`),mf(),Bs(37,`div`,0)(38,`button`,1),Pv(`click`,function(){return i.openConfirmationWithOptions()}),xN(39,`Open dialog`),mf()(),Rv(40,`app-code-block`,2),Bs(41,`h3`),xN(42),PN(43,`translate`),mf(),Bs(44,`p`),xN(45),PN(46,`translate`),mf(),Bs(47,`div`,0)(48,`button`,1),Pv(`click`,function(){return i.openCommon()}),xN(49,`Open dialog`),mf()(),Rv(50,`app-code-block`,3),Bs(51,`p`),xN(52),PN(53,`translate`),mf(),Bs(54,`div`,0)(55,`button`,1),Pv(`click`,function(){return i.openForm()}),xN(56,`Open dialog`),mf()(),Rv(57,`app-code-block`,2),Bs(58,`h3`),xN(59),PN(60,`translate`),mf(),Bs(61,`p`),xN(62),PN(63,`translate`),mf()),t&2&&(pi$1(),ey(BN(2,18,`content.headline.dialogs`)),pi$1(3),ey(BN(5,20,`content.text.dialogs`)),pi$1(3),ey(BN(8,22,`dialog.simple_dialog.title`)),pi$1(3),ey(BN(11,24,`dialog.simple_dialog.content`)),pi$1(5),Ov(`code`,i.simpleExample),pi$1(2),ey(BN(18,26,`dialog.confirmation.title`)),pi$1(3),ey(BN(21,28,`dialog.confirmation.content`)),pi$1(3),ey(BN(24,30,`dialog.confirmation.result`)),pi$1(6),ey(BN(30,32,`dialog.confirmation.action`)),pi$1(6),ey(BN(36,34,`dialog.confirmation.options`)),pi$1(5),Ov(`code`,i.confirmExample),pi$1(2),ey(BN(43,36,`dialog.layout.title`)),pi$1(3),ey(BN(46,38,`dialog.layout.content`)),pi$1(5),Ov(`code`,i.layoutExample),pi$1(2),ey(BN(53,40,`dialog.layout.form`)),pi$1(5),Ov(`code`,i.formExample),pi$1(2),ey(BN(60,42,`dialog.keyboard.title`)),pi$1(3),ey(BN(63,44,`dialog.keyboard.content`)))},dependencies:[oe,H7,V7,$3],encapsulation:2})}}return n})();export{La as DialogsComponent};