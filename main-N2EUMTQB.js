import{$ as ot,A as N,Aa as Bi,B as Ni,Ba as mt,C as E,Ca as Vi,D as Yt,Da as ji,E as y,Ea as Wi,F as Oi,Fa as Hi,G as $,Ga as Qi,H as St,Ha as Gi,I as u,Ia as Ui,J as Xt,Ja as qi,K,Ka as dt,L as v,La as Zi,M as O,Ma as ht,N as w,Na as Mt,O as zi,Oa as z,P as R,Pa as Yi,Q as j,Qa as Xi,R as J,Ra as $i,S as tt,Sa as Ki,Ta as Nt,Ua as H,V as Di,Va as Ji,W as Pi,Wa as te,X as W,Xa as ie,Y as h,Ya as ee,Z as g,Za as ne,_ as rt,_a as ae,a as Qt,aa as A,ab as re,b as xi,ba as G,bb as oe,c as S,ca as C,cb as le,d as yi,da as b,db as se,e as ft,ea as q,eb as ce,f as yt,fa as lt,fb as me,g as X,ga as _,h as Gt,ha as f,i as ki,ia as Ct,j as Ut,ja as st,k as qt,ka as k,l as Si,la as $t,m as kt,ma as x,n as I,na as Kt,o as Ci,oa as Jt,p as M,pa as F,q as Q,qa as Ti,r as l,ra as ti,s as et,sa as Li,t as nt,ta as ct,u as at,ua as Ii,v as U,va as Ei,w as Zt,wa as Ri,x as vt,xa as Ai,y as P,ya as B,z as Mi,za as Fi}from"./chunk-SEON5YZE.js";var de=(()=>{class i{static \u0275fac=function(e){return new(e||i)};static \u0275mod=O({type:i});static \u0275inj=M({imports:[H]})}return i})();var he=(()=>{class i{static \u0275fac=function(e){return new(e||i)};static \u0275mod=O({type:i});static \u0275inj=M({imports:[H]})}return i})();var Ke=new Q("ListOption"),ei=(()=>{class i{_elementRef=l(y);static \u0275fac=function(e){return new(e||i)};static \u0275dir=w({type:i,selectors:[["","matListItemTitle",""]],hostAttrs:[1,"mat-mdc-list-item-title","mdc-list-item__primary-text"]})}return i})(),Je=(()=>{class i{_elementRef=l(y);static \u0275fac=function(e){return new(e||i)};static \u0275dir=w({type:i,selectors:[["","matListItemLine",""]],hostAttrs:[1,"mat-mdc-list-item-line","mdc-list-item__secondary-text"]})}return i})(),tn=(()=>{class i{static \u0275fac=function(e){return new(e||i)};static \u0275dir=w({type:i,selectors:[["","matListItemMeta",""]],hostAttrs:[1,"mat-mdc-list-item-meta","mdc-list-item__end"]})}return i})(),pe=(()=>{class i{_listOption=l(Ke,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()==="after"}static \u0275fac=function(e){return new(e||i)};static \u0275dir=w({type:i,hostVars:4,hostBindings:function(e,n){e&2&&k("mdc-list-item__start",n._isAlignedAtStart())("mdc-list-item__end",!n._isAlignedAtStart())}})}return i})(),en=(()=>{class i extends pe{static \u0275fac=(()=>{let t;return function(n){return(t||(t=E(i)))(n||i)}})();static \u0275dir=w({type:i,selectors:[["","matListItemAvatar",""]],hostAttrs:[1,"mat-mdc-list-item-avatar"],features:[R]})}return i})(),ni=(()=>{class i extends pe{static \u0275fac=(()=>{let t;return function(n){return(t||(t=E(i)))(n||i)}})();static \u0275dir=w({type:i,selectors:[["","matListItemIcon",""]],hostAttrs:[1,"mat-mdc-list-item-icon"],features:[R]})}return i})(),nn=new Q("MAT_LIST_CONFIG"),ii=(()=>{class i{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=z(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(z(t))}_disabled=N(!1);_defaultOptions=l(nn,{optional:!0});static \u0275fac=function(e){return new(e||i)};static \u0275dir=w({type:i,hostVars:1,hostBindings:function(e,n){e&2&&j("aria-disabled",n.disabled)},inputs:{disableRipple:"disableRipple",disabled:"disabled"}})}return i})(),an=(()=>{class i{_elementRef=l(y);_ngZone=l(P);_listBase=l(ii,{optional:!0});_platform=l(B);_hostElement;_isButtonElement;_noopAnimations=Mt();_avatars;_icons;set lines(t){this._explicitLines=mt(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=z(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(z(t))}_disabled=N(!1);_subscriptions=new Qt;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){l(Wi).load($i);let t=l(Xi,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()==="button",this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute("type")&&this._hostElement.setAttribute("type","button")}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add("mat-mdc-list-item-interactive"),this._rippleRenderer=new Yi(this,this._ngZone,this._hostElement,this._platform,l(at)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(yt(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let e=this._explicitLines??this._inferLinesFromContent(),n=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle("mat-mdc-list-item-single-line",e<=1),this._hostElement.classList.toggle("mdc-list-item--with-one-line",e<=1),this._hostElement.classList.toggle("mdc-list-item--with-two-lines",e===2),this._hostElement.classList.toggle("mdc-list-item--with-three-lines",e===3),this._hasUnscopedTextContent){let a=this._titles.length===0&&e===1;n.classList.toggle("mdc-list-item__primary-text",a),n.classList.toggle("mdc-list-item__secondary-text",!a)}else n.classList.remove("mdc-list-item__primary-text"),n.classList.remove("mdc-list-item__secondary-text")}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static \u0275fac=function(e){return new(e||i)};static \u0275dir=w({type:i,contentQueries:function(e,n,a){if(e&1&&q(a,en,4)(a,ni,4),e&2){let o;_(o=f())&&(n._avatars=o),_(o=f())&&(n._icons=o)}},hostVars:4,hostBindings:function(e,n){e&2&&(j("aria-disabled",n.disabled)("disabled",n._isButtonElement&&n.disabled||null),k("mdc-list-item--disabled",n.disabled))},inputs:{lines:"lines",disableRipple:"disableRipple",disabled:"disabled"}})}return i})();var ge=(()=>{class i extends an{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=z(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName==="A"&&this._activated?"page":null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static \u0275fac=(()=>{let t;return function(n){return(t||(t=E(i)))(n||i)}})();static \u0275cmp=(function(){let t=["unscopedContent"],e=["text"],n=[[["","matListItemAvatar",""],["","matListItemIcon",""]],[["","matListItemTitle",""]],[["","matListItemLine",""]],"*",[["","matListItemMeta",""]],[["mat-divider"]]];return v({type:i,selectors:[["mat-list-item"],["a","mat-list-item",""],["button","mat-list-item",""]],contentQueries:function(c,s,p){if(c&1&&q(p,Je,5)(p,ei,5)(p,tn,5),c&2){let m;_(m=f())&&(s._lines=m),_(m=f())&&(s._titles=m),_(m=f())&&(s._meta=m)}},viewQuery:function(c,s){if(c&1&&lt(t,5)(e,5),c&2){let p;_(p=f())&&(s._unscopedContent=p.first),_(p=f())&&(s._itemText=p.first)}},hostAttrs:[1,"mat-mdc-list-item","mdc-list-item"],hostVars:13,hostBindings:function(c,s){c&2&&(j("aria-current",s._getAriaCurrent()),k("mdc-list-item--activated",s.activated)("mdc-list-item--with-leading-avatar",s._avatars.length!==0)("mdc-list-item--with-leading-icon",s._icons.length!==0)("mdc-list-item--with-trailing-meta",s._meta.length!==0)("mat-mdc-list-item-both-leading-and-trailing",s._hasBothLeadingAndTrailing())("_mat-animation-noopable",s._noopAnimations))},inputs:{activated:"activated"},exportAs:["matListItem"],features:[R],ngContentSelectors:["[matListItemAvatar],[matListItemIcon]","[matListItemTitle]","[matListItemLine]","*","[matListItemMeta]","mat-divider"],decls:10,vars:0,consts:[["unscopedContent",""],[1,"mdc-list-item__content"],[1,"mat-mdc-list-item-unscoped-content",3,"cdkObserveContent"],[1,"mat-focus-indicator"]],template:function(c,s){c&1&&(C(n),b(0),h(1,"span",1),b(2,1),b(3,2),h(4,"span",2,0),A("cdkObserveContent",function(){return s._updateItemLines(!0)}),b(6,3),g()(),b(7,4),b(8,5),rt(9,"div",3))},dependencies:[Hi],encapsulation:2})})()}return i})();var be=(()=>{class i extends ii{_isNonInteractive=!1;static \u0275fac=(()=>{let t;return function(n){return(t||(t=E(i)))(n||i)}})();static \u0275cmp=(function(){let t=["*"];return v({type:i,selectors:[["mat-nav-list"]],hostAttrs:["role","navigation",1,"mat-mdc-nav-list","mat-mdc-list-base","mdc-list"],exportAs:["matNavList"],features:[F([{provide:ii,useExisting:i}]),R],ngContentSelectors:t,decls:1,vars:0,template:function(n,a){n&1&&(C(),b(0))},styles:[`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--%NS%mat-list-list-item-container-color, transparent);
  border-radius: var(--%NS%mat-list-list-item-container-shape, var(--%NS%mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--%NS%mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--%NS%mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--%NS%mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--%NS%mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--%NS%selected::before, .mdc-list-item.mdc-list-item--%NS%selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--%NS%with-leading-icon:hover .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  height: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--%NS%mat-list-list-item-trailing-supporting-text-font, var(--%NS%mat-sys-label-small-font));
  line-height: var(--%NS%mat-list-list-item-trailing-supporting-text-line-height, var(--%NS%mat-sys-label-small-line-height));
  font-size: var(--%NS%mat-list-list-item-trailing-supporting-text-size, var(--%NS%mat-sys-label-small-size));
  font-weight: var(--%NS%mat-list-list-item-trailing-supporting-text-weight, var(--%NS%mat-sys-label-small-weight));
  letter-spacing: var(--%NS%mat-list-list-item-trailing-supporting-text-tracking, var(--%NS%mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--%NS%with-trailing-icon:hover .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-selected-trailing-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--%NS%mat-list-list-item-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-list-list-item-label-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-list-list-item-label-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-list-list-item-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-list-list-item-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-list-list-item-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--%NS%mat-list-list-item-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-list-list-item-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-list-list-item-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-list-list-item-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-list-list-item-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-list-list-item-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-disabled-leading-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--%NS%mat-list-list-item-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--%NS%disabled::before {
  background-color: var(--%NS%mat-list-list-item-disabled-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--%NS%mat-list-list-item-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--%NS%mat-list-list-item-leading-avatar-shape, var(--%NS%mat-sys-corner-full));
  background-color: var(--%NS%mat-list-list-item-leading-avatar-color, var(--%NS%mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--%NS%activated::after {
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
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--%NS%mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--%NS%mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--%NS%mat-list-active-indicator-color, var(--%NS%mat-sys-secondary-container));
}
`],encapsulation:2})})()}return i})();var ue=(()=>{class i{static \u0275fac=function(e){return new(e||i)};static \u0275mod=O({type:i});static \u0275inj=M({imports:[Qi,Ji,he,H,de]})}return i})();var cn=20,mn=(()=>{class i{_ngZone=l(P);_platform=l(B);_renderer=l(Xt).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new S;_scrolledCount=0;scrollContainers=new Map;register(t){this.scrollContainers.has(t)||this.scrollContainers.set(t,t.elementScrolled().subscribe(()=>this._scrolled.next(t)))}deregister(t){let e=this.scrollContainers.get(t);e&&(e.unsubscribe(),this.scrollContainers.delete(t))}scrolled(t=cn){return this._platform.isBrowser?new xi(e=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let n=t>0?this._scrolled.pipe(Gt(t)).subscribe(e):this._scrolled.subscribe(e);return this._scrolledCount++,()=>{n.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):yi()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((t,e)=>this.deregister(e)),this._scrolled.complete()}ancestorScrolled(t,e){let n=this.getAncestorScrollContainers(t);return this.scrolled(e).pipe(X(a=>!a||n.indexOf(a)>-1))}getAncestorScrollContainers(t){let e=[];return this.scrollContainers.forEach((n,a)=>{this._targetContainsElement(a,t)&&e.push(a)}),e}_targetContainsElement(t,e){let n=Vi(e),a=t.getElementRef().nativeElement;do if(n==a)return!0;while(n=n.parentElement);return!1}static \u0275fac=function(e){return new(e||i)};static \u0275prov=Yt({token:i,factory:i.\u0275fac})}return i})(),pt=(()=>{class i{elementRef=l(y);scrollDispatcher=l(mn);ngZone=l(P);dir=l(Nt,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new S;_renderer=l(K);_cleanupScroll;_elementScrolled=new S;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,"scroll",t=>this._elementScrolled.next(t))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(t){let e=this.elementRef.nativeElement,n=this.dir&&this.dir.value=="rtl";t.left==null&&(t.left=n?t.end:t.start),t.right==null&&(t.right=n?t.start:t.end),t.bottom!=null&&(t.top=e.scrollHeight-e.clientHeight-t.bottom),n&&ht()!=dt.NORMAL?(t.left!=null&&(t.right=e.scrollWidth-e.clientWidth-t.left),ht()==dt.INVERTED?t.left=t.right:ht()==dt.NEGATED&&(t.left=t.right?-t.right:t.right)):t.right!=null&&(t.left=e.scrollWidth-e.clientWidth-t.right),this._applyScrollToOptions(t)}_applyScrollToOptions(t){let e=this.elementRef.nativeElement;Zi()?e.scrollTo(t):(t.top!=null&&(e.scrollTop=t.top),t.left!=null&&(e.scrollLeft=t.left))}measureScrollOffset(t){let e="left",n="right",a=this.elementRef.nativeElement;if(t=="top")return a.scrollTop;if(t=="bottom")return a.scrollHeight-a.clientHeight-a.scrollTop;let o=this.dir&&this.dir.value=="rtl";return t=="start"?t=o?n:e:t=="end"&&(t=o?e:n),o&&ht()==dt.INVERTED?t==e?a.scrollWidth-a.clientWidth-a.scrollLeft:a.scrollLeft:o&&ht()==dt.NEGATED?t==e?a.scrollLeft+a.scrollWidth-a.clientWidth:-a.scrollLeft:t==e?a.scrollLeft:a.scrollWidth-a.clientWidth-a.scrollLeft}static \u0275fac=function(e){return new(e||i)};static \u0275dir=w({type:i,selectors:[["","cdk-scrollable",""],["","cdkScrollable",""]]})}return i})(),dn=20,_e=(()=>{class i{_platform=l(B);_listeners;_viewportSize=null;_change=new S;_document=l(U);constructor(){let t=l(P),e=l(Xt).createRenderer(null,null);t.runOutsideAngular(()=>{if(this._platform.isBrowser){let n=a=>this._change.next(a);this._listeners=[e.listen("window","resize",n),e.listen("window","orientationchange",n)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(t=>t()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let t={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),t}getViewportRect(){let t=this.getViewportScrollPosition(),{width:e,height:n}=this.getViewportSize();return{top:t.top,left:t.left,bottom:t.top+n,right:t.left+e,height:n,width:e}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let t=this._document,e=this._getWindow(),n=t.documentElement,a=n.getBoundingClientRect(),o=-a.top||t.body?.scrollTop||e.scrollY||n.scrollTop||0,c=-a.left||t.body?.scrollLeft||e.scrollX||n.scrollLeft||0;return{top:o,left:c}}change(t=dn){return t>0?this._change.pipe(Gt(t)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let t=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:t.innerWidth,height:t.innerHeight}:{width:0,height:0}}static \u0275fac=function(e){return new(e||i)};static \u0275prov=Yt({token:i,factory:i.\u0275fac})}return i})();var ai=(()=>{class i{static \u0275fac=function(e){return new(e||i)};static \u0275mod=O({type:i});static \u0275inj=M({})}return i})();var pn=new Q("MAT_DRAWER_DEFAULT_AUTOSIZE",{providedIn:"root",factory:()=>!1}),li=new Q("MAT_DRAWER_CONTAINER"),wt=(()=>{class i extends pt{_platform=l(B);_changeDetectorRef=l(ct);_element=l(y);_ngZone=l(P);_isInert=!1;_container=l(oi);ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>this._changeDetectorRef.markForCheck())}_drawerToggled(t){t.opened?this._ngZone.runOutsideAngular(()=>{t._animationEnd.pipe(Si(50),Ut(1)).subscribe(()=>this._updateInert())}):this._updateInert()}_drawerModeChanged(){this._updateInert()}_updateInert(){let t=this._container._isShowingBackdrop();if(t!==this._isInert){let e=this._element.nativeElement;this._isInert=t,t?e.setAttribute("inert","true"):e.removeAttribute("inert")}}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:t,end:e}=this._container;return t!=null&&t.mode!=="over"&&t.opened||e!=null&&e.mode!=="over"&&e.opened}static \u0275fac=(()=>{let t;return function(n){return(t||(t=E(i)))(n||i)}})();static \u0275cmp=(function(){let t=["*"];return v({type:i,selectors:[["mat-drawer-content"]],hostAttrs:[1,"mat-drawer-content"],hostVars:6,hostBindings:function(n,a){n&2&&(st("margin-left",a._container._contentMargins.left,"px")("margin-right",a._container._contentMargins.right,"px"),k("mat-drawer-content-hidden",a._shouldBeHidden()))},features:[F([{provide:pt,useExisting:i}]),R],ngContentSelectors:t,decls:1,vars:0,template:function(n,a){n&1&&(C(),b(0))},encapsulation:2})})()}return i})(),ri=(()=>{class i{_elementRef=l(y);_focusTrapFactory=l(Ui);_focusMonitor=l(ji);_platform=l(B);_ngZone=l(P);_renderer=l(K);_interactivityChecker=l(Gi);_doc=l(U);_isAnimating=!1;_container=l(li,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(t){t=t==="end"?"end":"start",t!==this._position&&(this._isAttached&&this._updatePositionInParent(t),this._position=t,this.onPositionChanged.emit())}_position="start";get mode(){return this._mode}set mode(t){this._mode=t,this._updateFocusTrapState(),this._modeChanged.next(),this._getContent()?._drawerModeChanged()}_mode="over";get disableClose(){return this._disableClose}set disableClose(t){this._disableClose=z(t)}_disableClose=!1;get autoFocus(){let t=this._autoFocus;return t??(this.mode==="side"?"dialog":"first-tabbable")}set autoFocus(t){(t==="true"||t==="false"||t==null)&&(t=z(t)),this._autoFocus=t}_autoFocus;get opened(){return this._opened()}set opened(t){this.toggle(z(t))}_opened=N(!1);_openedVia=null;_animationStarted=new S;_animationEnd=new S;openedChange=new vt(!0);_openedStream=this.openedChange.pipe(X(t=>t),ft(()=>{}));openedStart=this._animationStarted.pipe(X(()=>this.opened),qt(void 0));_closedStream=this.openedChange.pipe(X(t=>!t),ft(()=>{}));closedStart=this._animationStarted.pipe(X(()=>!this.opened),qt(void 0));_destroyed=new S;onPositionChanged=new vt;_content;_modeChanged=new S;_injector=l(at);_changeDetectorRef=l(ct);constructor(){this.openedChange.pipe(I(this._destroyed)).subscribe(t=>{t?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||"program")}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let t=this._renderer,e=this._elementRef.nativeElement;return[t.listen(e,"keydown",n=>{n.keyCode===27&&!this.disableClose&&!qi(n)&&this._ngZone.run(()=>{this.close(),n.stopPropagation(),n.preventDefault()})}),t.listen(e,"transitionend",this._handleTransitionEvent),t.listen(e,"transitioncancel",this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_focusByCssSelector(t,e){let n=this._elementRef.nativeElement.querySelector(t);n&&(this._interactivityChecker.isFocusable(n)||(n.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let a=()=>{o(),c(),n.removeAttribute("tabindex")},o=this._renderer.listen(n,"blur",a),c=this._renderer.listen(n,"mousedown",a)})),n.focus(e))}_takeFocus(){if(!this._focusTrap)return;let t=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case"dialog":return;case!0:case"first-tabbable":St(()=>{let e=this._isAnimating?{preventScroll:!0}:void 0;!this._focusTrap.focusInitialElement(e)&&typeof t.focus=="function"&&t.focus(e)},{injector:this._injector});break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]');break;default:this._focusByCssSelector(this.autoFocus);break}}_restoreFocus(t){this.autoFocus!=="dialog"&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,t):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let t=this._doc.activeElement;return!!t&&this._elementRef.nativeElement.contains(t)}ngAfterViewInit(){this._isAttached=!0,this._position==="end"&&this._updatePositionInParent("end"),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(t){return this.toggle(!0,t)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,"mouse")}toggle(t=!this.opened,e){t&&e&&(this._openedVia=e);let n=this._setOpen(t,!t&&this._isFocusWithinDrawer(),this._openedVia||"program");return t||(this._openedVia=null),n}_setOpen(t,e,n){return t===this.opened?Promise.resolve(t?"open":"close"):(this._opened.set(t),this._getContent()?._drawerToggled(this),this._container?._transitionsEnabled?this._isAnimating?(this._setIsAnimating(!1),this._simulateAnimation()):(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):this._simulateAnimation(),this._elementRef.nativeElement.classList.toggle("mat-drawer-opened",t),!t&&e&&this._restoreFocus(n),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(a=>{this.openedChange.pipe(Ut(1)).subscribe(o=>a(o?"open":"close"))}))}_getContent(){return this._container?._content||this._container?._userContent}_setIsAnimating(t){t!==this._isAnimating&&(this._isAnimating=t,this._elementRef.nativeElement.classList.toggle("mat-drawer-animating",t))}_simulateAnimation(){setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()})}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(t){if(!this._platform.isBrowser)return;let e=this._elementRef.nativeElement,n=e.parentNode;t==="end"?(this._anchor||(this._anchor=this._doc.createComment("mat-drawer-anchor"),n.insertBefore(this._anchor,e)),n.appendChild(e)):this._anchor&&this._anchor.parentNode.insertBefore(e,this._anchor)}_handleTransitionEvent=t=>{let e=this._elementRef.nativeElement;t.target===e&&this._ngZone.run(()=>{t.type==="transitionend"&&this._setIsAnimating(!1),this._animationEnd.next(t)})};static \u0275fac=function(e){return new(e||i)};static \u0275cmp=(function(){let t=["content"];return v({type:i,selectors:[["mat-drawer"]],viewQuery:function(a,o){if(a&1&&lt(t,5),a&2){let c;_(c=f())&&(o._content=c.first)}},hostAttrs:[1,"mat-drawer"],hostVars:12,hostBindings:function(a,o){a&2&&(j("align",null)("tabIndex",o.mode!=="side"?"-1":null),st("visibility",!o._container&&!o.opened?"hidden":null),k("mat-drawer-end",o.position==="end")("mat-drawer-over",o.mode==="over")("mat-drawer-push",o.mode==="push")("mat-drawer-side",o.mode==="side"))},inputs:{position:"position",mode:"mode",disableClose:"disableClose",autoFocus:"autoFocus",opened:"opened"},outputs:{openedChange:"openedChange",_openedStream:"opened",openedStart:"openedStart",_closedStream:"closed",closedStart:"closedStart",onPositionChanged:"positionChanged"},exportAs:["matDrawer"],ngContentSelectors:["*"],decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(a,o){a&1&&(C(),h(0,"div",1,0),b(2),g())},dependencies:[pt],encapsulation:2})})()}return i})(),oi=(()=>{class i{_dir=l(Nt,{optional:!0});_element=l(y);_ngZone=l(P);_changeDetectorRef=l(ct);_animationDisabled=Mt();_transitionsEnabled=!1;_allDrawers;_drawers=new Oi;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(t){this._autosize=z(t)}_autosize=l(pn);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(t){this._backdropOverride=t==null?null:z(t)}_backdropOverride=null;backdropClick=new vt;_start=null;_end=null;_left=null;_right=null;_destroyed=new S;_doCheckSubject=new S;_contentMargins={left:null,right:null};_contentMarginChanges=new S;get scrollable(){return this._userContent||this._content}_injector=l(at);constructor(){let t=l(B),e=l(_e);this._dir?.change.pipe(I(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),e.change().pipe(I(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&t.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add("mat-drawer-transition"),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(kt(this._allDrawers),I(this._destroyed)).subscribe(t=>{this._drawers.reset(t.filter(e=>!e._container||e._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(kt(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(t=>{this._watchDrawerToggle(t),this._watchDrawerPosition(t),this._watchDrawerMode(t)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(ki(10),I(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(t=>t.open())}close(){this._drawers.forEach(t=>t.close())}updateContentMargins(){let t=0,e=0;if(this._left&&this._left.opened){if(this._left.mode=="side")t+=this._left._getWidth();else if(this._left.mode=="push"){let n=this._left._getWidth();t+=n,e-=n}}if(this._right&&this._right.opened){if(this._right.mode=="side")e+=this._right._getWidth();else if(this._right.mode=="push"){let n=this._right._getWidth();e+=n,t-=n}}t=t||null,e=e||null,(t!==this._contentMargins.left||e!==this._contentMargins.right)&&(this._contentMargins={left:t,right:e},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(t){t._animationStarted.pipe(I(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),t.mode!=="side"&&t.openedChange.pipe(I(this._drawers.changes)).subscribe(()=>this._setContainerClass(t.opened))}_watchDrawerPosition(t){t.onPositionChanged.pipe(I(this._drawers.changes)).subscribe(()=>{St({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(t){t._modeChanged.pipe(I(yt(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(t){let e=this._element.nativeElement.classList,n="mat-drawer-container-has-open";t?e.add(n):e.remove(n)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(t=>{t.position=="end"?(this._end!=null,this._end=t):(this._start!=null,this._start=t)}),this._right=this._left=null,this._dir&&this._dir.value==="rtl"?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!="over"||this._isDrawerOpen(this._end)&&this._end.mode!="over"}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(t=>t&&!t.disableClose&&this._drawerHasBackdrop(t)).forEach(t=>t._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(t){return t!=null&&t.opened}_drawerHasBackdrop(t){return this._backdropOverride==null?!!t&&t.mode!=="side":this._backdropOverride}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=(function(){let t=[[["mat-drawer"],["mat-sidenav"]],[["mat-drawer-content"],["mat-sidenav-content"]],"*"],e=["mat-drawer, mat-sidenav","mat-drawer-content, mat-sidenav-content","*"];function n(o,c){if(o&1){let s=ot();h(0,"div",1),A("click",function(){et(s);let m=G();return nt(m._onBackdropClicked())}),g()}if(o&2){let s=G();k("mat-drawer-shown",s._isShowingBackdrop())}}function a(o,c){o&1&&(h(0,"mat-drawer-content"),b(1,2),g())}return v({type:i,selectors:[["mat-drawer-container"]],contentQueries:function(c,s,p){if(c&1&&q(p,wt,5)(p,ri,5),c&2){let m;_(m=f())&&(s._content=m.first),_(m=f())&&(s._allDrawers=m)}},viewQuery:function(c,s){if(c&1&&lt(wt,5),c&2){let p;_(p=f())&&(s._userContent=p.first)}},hostAttrs:[1,"mat-drawer-container"],hostVars:2,hostBindings:function(c,s){c&2&&k("mat-drawer-container-explicit-backdrop",s._backdropOverride)},inputs:{autosize:"autosize",hasBackdrop:"hasBackdrop"},outputs:{backdropClick:"backdropClick"},exportAs:["matDrawerContainer"],features:[F([{provide:li,useExisting:i}])],ngContentSelectors:e,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(c,s){c&1&&(C(t),J(0,n,1,2,"div",0),b(1),b(2,1),J(3,a,2,0,"mat-drawer-content")),c&2&&(tt(s.hasBackdrop?0:-1),u(3),tt(s._content?-1:3))},dependencies:[wt],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})})()}return i})(),Ot=(()=>{class i extends wt{static \u0275fac=(()=>{let t;return function(n){return(t||(t=E(i)))(n||i)}})();static \u0275cmp=(function(){let t=["*"];return v({type:i,selectors:[["mat-sidenav-content"]],hostAttrs:[1,"mat-drawer-content","mat-sidenav-content"],features:[F([{provide:pt,useExisting:i},{provide:wt,useExisting:i}]),R],ngContentSelectors:t,decls:1,vars:0,template:function(n,a){n&1&&(C(),b(0))},encapsulation:2})})()}return i})(),si=(()=>{class i extends ri{get fixedInViewport(){return this._fixedInViewport}set fixedInViewport(t){this._fixedInViewport=z(t)}_fixedInViewport=!1;get fixedTopGap(){return this._fixedTopGap}set fixedTopGap(t){this._fixedTopGap=mt(t)}_fixedTopGap=0;get fixedBottomGap(){return this._fixedBottomGap}set fixedBottomGap(t){this._fixedBottomGap=mt(t)}_fixedBottomGap=0;static \u0275fac=(()=>{let t;return function(n){return(t||(t=E(i)))(n||i)}})();static \u0275cmp=(function(){let t=["*"];return v({type:i,selectors:[["mat-sidenav"]],hostAttrs:[1,"mat-drawer","mat-sidenav"],hostVars:16,hostBindings:function(n,a){n&2&&(j("tabIndex",a.mode!=="side"?"-1":null)("align",null),st("top",a.fixedInViewport?a.fixedTopGap:null,"px")("bottom",a.fixedInViewport?a.fixedBottomGap:null,"px"),k("mat-drawer-end",a.position==="end")("mat-drawer-over",a.mode==="over")("mat-drawer-push",a.mode==="push")("mat-drawer-side",a.mode==="side")("mat-sidenav-fixed",a.fixedInViewport))},inputs:{fixedInViewport:"fixedInViewport",fixedTopGap:"fixedTopGap",fixedBottomGap:"fixedBottomGap"},exportAs:["matSidenav"],features:[F([{provide:ri,useExisting:i}]),R],ngContentSelectors:t,decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(n,a){n&1&&(C(),h(0,"div",1,0),b(2),g())},dependencies:[pt],encapsulation:2})})()}return i})(),fe=(()=>{class i extends oi{_allDrawers=void 0;_content=void 0;static \u0275fac=(()=>{let t;return function(n){return(t||(t=E(i)))(n||i)}})();static \u0275cmp=(function(){let t=[[["mat-drawer"],["mat-sidenav"]],[["mat-drawer-content"],["mat-sidenav-content"]],"*"],e=["mat-drawer, mat-sidenav","mat-drawer-content, mat-sidenav-content","*"];function n(o,c){if(o&1){let s=ot();h(0,"div",1),A("click",function(){et(s);let m=G();return nt(m._onBackdropClicked())}),g()}if(o&2){let s=G();k("mat-drawer-shown",s._isShowingBackdrop())}}function a(o,c){o&1&&(h(0,"mat-sidenav-content"),b(1,2),g())}return v({type:i,selectors:[["mat-sidenav-container"]],contentQueries:function(c,s,p){if(c&1&&q(p,Ot,5)(p,si,5),c&2){let m;_(m=f())&&(s._content=m.first),_(m=f())&&(s._allDrawers=m)}},hostAttrs:[1,"mat-drawer-container","mat-sidenav-container"],hostVars:2,hostBindings:function(c,s){c&2&&k("mat-drawer-container-explicit-backdrop",s._backdropOverride)},exportAs:["matSidenavContainer"],features:[F([{provide:li,useExisting:i},{provide:oi,useExisting:i}]),R],ngContentSelectors:e,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(c,s){c&1&&(C(t),J(0,n,1,2,"div",0),b(1),b(2,1),J(3,a,2,0,"mat-sidenav-content")),c&2&&(tt(s.hasBackdrop?0:-1),u(3),tt(s._content?-1:3))},dependencies:[Ot],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})})()}return i})(),ve=(()=>{class i{static \u0275fac=function(e){return new(e||i)};static \u0275mod=O({type:i});static \u0275inj=M({imports:[ai,H,ai]})}return i})();var bn=(()=>{class i{static \u0275fac=function(e){return new(e||i)};static \u0275dir=w({type:i,selectors:[["mat-toolbar-row"]],hostAttrs:[1,"mat-toolbar-row"],exportAs:["matToolbarRow"]})}return i})(),we=(()=>{class i{_elementRef=l(y);_platform=l(B);_document=l(U);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=(function(){let t=["*",[["mat-toolbar-row"]]];return v({type:i,selectors:[["mat-toolbar"]],contentQueries:function(a,o,c){if(a&1&&q(c,bn,5),a&2){let s;_(s=f())&&(o._toolbarRows=s)}},hostAttrs:[1,"mat-toolbar"],hostVars:6,hostBindings:function(a,o){a&2&&($t(o.color?"mat-"+o.color:""),k("mat-toolbar-multiple-rows",o._toolbarRows.length>0)("mat-toolbar-single-row",o._toolbarRows.length===0))},inputs:{color:"color"},exportAs:["matToolbar"],ngContentSelectors:["*","mat-toolbar-row"],decls:2,vars:0,template:function(a,o){a&1&&(C(t),b(0),b(1,1))},styles:[`.mat-toolbar {
  background: var(--%NS%mat-toolbar-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--%NS%mat-toolbar-title-text-font, var(--%NS%mat-sys-title-large-font));
  font-size: var(--%NS%mat-toolbar-title-text-size, var(--%NS%mat-sys-title-large-size));
  line-height: var(--%NS%mat-toolbar-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-weight: var(--%NS%mat-toolbar-title-text-weight, var(--%NS%mat-sys-title-large-weight));
  letter-spacing: var(--%NS%mat-toolbar-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
  --%NS%mat-button-outlined-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2})})()}return i})();var xe=(()=>{class i{static \u0275fac=function(e){return new(e||i)};static \u0275mod=O({type:i});static \u0275inj=M({imports:[H]})}return i})();var zt=i=>i===void 0||i==="auto"||i==="instant"||i==="smooth";function ye(i,r){this.scrollLeft=i,this.scrollTop=r}var ci=(i,r,t="cannot convert to dictionary.")=>`Failed to execute '${i}' on '${r}': ${t}`,Dt=(i,r,t)=>ci(i,r,`The provided value '${t}' is not a valid enum value of type ScrollBehavior.`),Y=(i,r,t)=>{var e;let n=`__SEAMLESS.BACKUP$${r}`;return!i[n]&&i[r]&&!(!((e=i[r])===null||e===void 0)&&e.__isPolyfill)&&(i[n]=i[r]),i[n]||t},Pt=i=>{let r=typeof i;return i!==null&&(r==="object"||r==="function")},gt=i=>"scrollBehavior"in window.document.documentElement.style&&i?.forcePolyfill!==!0,mi=i=>{Object.defineProperty(i,"__isPolyfill",{value:!0})},bt=(i,r)=>{mi(r),[HTMLElement.prototype,SVGElement.prototype,Element.prototype].forEach(t=>{Y(t,i),t[i]=r})},xt=i=>i.ownerDocument.scrollingElement||i.ownerDocument.documentElement;function ke(i){if(typeof Event=="function")return new Event("scrollend",{bubbles:i,cancelable:!1});let r=document.createEvent("Event");return r.initEvent("scrollend",i,!1),r}var _n=i=>.5*(1-Math.cos(Math.PI*i));function Tt(){var i;let r;return!((i=window.performance)===null||i===void 0)&&i.now?r=()=>window.performance.now():r=()=>window.Date.now(),Tt=r,r()}var fn=500,di=i=>{let t=(Tt()-i.timeStamp)/(i.duration||fn);if(t>1){i.method(i.targetX,i.targetY),i.callback();return}let e=(i.timingFunc||_n)(t),n=i.startX+(i.targetX-i.startX)*e,a=i.startY+(i.targetY-i.startY)*e;i.method(n,a),i.rafId=window.requestAnimationFrame(()=>{di(i)})};var Lt=i=>isFinite(i)?Number(i):0,vn=i=>{var r;return(r=i.isConnected)!==null&&r!==void 0?r:!i.ownerDocument||!(i.ownerDocument.compareDocumentPosition(i)&1)},wn=(i,r,t)=>{var e,n;if(!vn(i))return;let a=i.scrollLeft,o=i.scrollTop,c=Lt((e=r.left)!==null&&e!==void 0?e:a),s=Lt((n=r.top)!==null&&n!==void 0?n:o);if(c===a&&s===o)return;let p=Y(HTMLElement.prototype,"scroll",ye),m=Y(Object.getPrototypeOf(i),"scroll",p).bind(i);if(r.behavior!=="smooth"){m(c,s);return}let D=()=>{window.removeEventListener("wheel",d),window.removeEventListener("touchmove",d)},V=()=>{D();let _t=i.nodeType===9;i.dispatchEvent(ke(_t))},L=Object.assign(Object.assign({},t),{timeStamp:Tt(),startX:a,startY:o,targetX:c,targetY:s,rafId:0,method:m,callback:V}),d=()=>{window.cancelAnimationFrame(L.rafId),D()};window.addEventListener("wheel",d,{passive:!0,once:!0}),window.addEventListener("touchmove",d,{passive:!0,once:!0}),di(L)},xn=i=>i.window===i,hi=i=>(r,t,e)=>{let[n,a]=xn(r)?[xt(r.document.documentElement),"Window"]:[r,"Element"],o=t??{};if(!Pt(o))throw new TypeError(ci(i,a));if(!zt(o.behavior))throw new TypeError(Dt(i,a,o.behavior));i==="scrollBy"&&(o.left=Lt(o.left)+n.scrollLeft,o.top=Lt(o.top)+n.scrollTop),wn(n,o,e)},pi=hi("scroll"),Se=hi("scrollTo"),Ce=hi("scrollBy"),Me=pi;var De=i=>{switch(i){case"horizontal-tb":case"lr":case"lr-tb":case"rl":case"rl-tb":return 0;case"vertical-rl":case"tb":case"tb-rl":return 1;case"vertical-lr":case"tb-lr":return 2;case"sideways-rl":return 3;case"sideways-lr":return 4}return 0},Pe=(i,r,t,e)=>{let n=0;switch(r||(n^=2),i){case 0:n=n>>1|(n&1)<<1,[t,e]=[e,t];break;case 1:case 3:n^=1;break;case 4:n^=2;break}return[n,t,e]},yn=i=>(Pe(De(i.writingMode),i.direction!=="rtl",void 0,void 0)[0]&1)===1,kn=(i,r,t)=>{let[e,n,a]=Pe(r,t,i.block||"start",i.inline||"nearest");return[n,a].map((o,c)=>{switch(o){case"center":return 1;case"nearest":return 0;default:{let s=e>>c&1;return o==="start"==!s?2:3}}})},Ne=(i,r,t,e,n,a,o)=>i!==0?i:n<r&&a>t||n>r&&a<t?null:n<=r&&o<=e||a>=t&&o>=e?2:a>t&&o<e||n<r&&o>e?3:null,Oe=i=>i!=="visible"&&i!=="clip",Sn=i=>{var r;try{return((r=i.ownerDocument.defaultView)===null||r===void 0?void 0:r.frameElement)||null}catch{return null}},Cn=(i,r)=>i.clientHeight<i.scrollHeight||i.clientWidth<i.scrollWidth?Oe(r.overflowY)||Oe(r.overflowX)||i===xt(i):!1,ze=i=>{let r=i.parentNode,t=i.parentElement;if(t===null&&r!==null){if(r.nodeType===11)return r.host;if(r.nodeType===9)return Sn(i)}return t},gi=(i,r,t)=>i<r?r:i>t?t:i,Mn=i=>["scroll-margin","scroll-snap-margin"].filter(r=>r in i.documentElement.style)[0],Nn=(i,r,t)=>{let{top:e,right:n,bottom:a,left:o}=r,c=Mn(i.ownerDocument);if(!c)return[e,n,a,o];let s=p=>{let m=t.getPropertyValue(`${c}-${p}`);return parseInt(m,10)||0};return[e-s("top"),n+s("right"),a+s("bottom"),o-s("left")]},It=(i,r,t)=>{switch(i){case 1:return(r+t)/2;case 3:return t;case 2:case 0:return r}},On=(i,r)=>{var t,e,n;let a=(t=i.ownerDocument.defaultView)===null||t===void 0?void 0:t.visualViewport,[o,c,s,p]=i===xt(i)?[0,0,(e=a?.width)!==null&&e!==void 0?e:i.clientWidth,(n=a?.height)!==null&&n!==void 0?n:i.clientHeight]:[r.left,r.top,i.clientWidth,i.clientHeight],m=o+i.clientLeft,D=c+i.clientTop,V=m+s,L=D+p;return[D,V,L,m]},zn=(i,r)=>{let t=[],e=i.ownerDocument,n=e.defaultView;if(!n)return t;let a=window.getComputedStyle(i),o=a.direction!=="rtl",c=De(a.writingMode||a.getPropertyValue("-webkit-writing-mode")||a.getPropertyValue("-ms-writing-mode")),[s,p]=kn(r,c,o),[m,D,V,L]=Nn(i,i.getBoundingClientRect(),a);for(let d=ze(i);d!==null;d=ze(d)){if(e!==d.ownerDocument){if(e=d.ownerDocument,n=e.defaultView,!n)break;let{left:vi,top:wi}=d.getBoundingClientRect();m+=wi,D+=vi,V+=wi,L+=vi}let _t=n.getComputedStyle(d);if(_t.position==="fixed")break;if(!Cn(d,_t))continue;let qe=d.getBoundingClientRect(),[Rt,At,Ft,Bt]=On(d,qe),Vt=Ne(s,Bt,At,d.clientWidth,L,D,D-L),jt=Ne(p,Rt,Ft,d.clientHeight,m,V,V-m),fi=Vt===null?0:It(Vt,L,D)-It(Vt,Bt,At),Ze=jt===null?0:It(jt,m,V)-It(jt,Rt,Ft),Wt=yn(_t)?gi(fi,-d.scrollWidth+d.clientWidth-d.scrollLeft,-d.scrollLeft):gi(fi,-d.scrollLeft,d.scrollWidth-d.clientWidth-d.scrollLeft),Ht=gi(Ze,-d.scrollTop,d.scrollHeight-d.clientHeight-d.scrollTop);t.push([d,{left:d.scrollLeft+Wt,top:d.scrollTop+Ht,behavior:r.behavior}]),m=Math.max(m-Ht,Rt),D=Math.min(D-Wt,At),V=Math.min(V-Ht,Ft),L=Math.max(L-Wt,Bt)}return t},Dn=(i,r,t)=>{let e=r||{};if(!zt(e.behavior))throw new TypeError(Dt("scrollIntoView","Element",e.behavior));zn(i,e).forEach(([a,o])=>{Me(a,o,t)})},bi=Dn;var ut=(i,r)=>t=>{if(gt(t))return;let e={scroll:pi,scrollTo:Se,scrollBy:Ce}[i];r(i,function(){let n=arguments;if(arguments.length===1){e(this,n[0],t);return}let a=n[0],o=n[1];e(this,{left:a,top:o})})},Te=ut("scroll",bt),Le=ut("scrollTo",bt),Ie=ut("scrollBy",bt),ui=(i,r)=>{mi(r),Y(window,i),window[i]=r},Ee=ut("scroll",ui),Re=ut("scrollTo",ui),Ae=ut("scrollBy",ui);function Pn(i){bi(this,{block:i??!0?"start":"end",inline:"nearest"})}var Fe=i=>{if(gt(i))return;let r=Y(window.HTMLElement.prototype,"scrollIntoView",Pn);bt("scrollIntoView",function(){let e=arguments,n=e[0];if(e.length===1&&Pt(n)){bi(this,n,i);return}r.apply(this,e)})};var Be=i=>{gt(i)||(Te(i),Le(i),Ie(i),Fe(i),Ee(i),Re(i),Ae(i))};var Ve=(()=>{class i{scrolledFromTop=N(!1);scrollOffset=N(0);isBrowser=typeof window<"u";alreadyActivated=N(!1);document=l(U);onWindowScroll(t){let e=this.document.documentElement?.scrollTop||this.document.scrollingElement?.scrollTop;switch(t){case"classic":return this.classicMode(e);case"smart":return this.smartMode(e)}}classicMode(t){return!!(this.isBrowser&&t&&t>window.innerHeight)}smartMode(t){let e=!1;return t===0&&(e=!1,this.scrolledFromTop.set(!1)),this.scrolledFromTop()&&t&&this.scrollOffset()>t&&(e=!0),this.isBrowser&&t&&t>window.innerHeight*2&&(this.scrolledFromTop.set(!0),this.scrollOffset.set(t)),e}scrollToTop(){this.isBrowser&&(this.alreadyActivated()||(Be(),this.alreadyActivated.set(!0)),window.scroll({top:0,left:0,behavior:"smooth"}))}static \u0275fac=function(e){return new(e||i)};static \u0275prov=Ci({token:i,factory:i.\u0275fac})}return i})();var je=(()=>{class i{mode=Li("classic",{alias:"ngxScrollTopMode"});show=N(!1);el=l(y);core=l(Ve);constructor(){this.hideElement();let t=l(P),e=l(Zt);Ii(l(Ni))&&t.runOutsideAngular(()=>{let n=!1,a=()=>{n||(n=!0,requestAnimationFrame(()=>{this.onWindowScroll(),n=!1}))};window.addEventListener("scroll",a,{passive:!0}),e.onDestroy(()=>window.removeEventListener("scroll",a))})}onClick(){this.core.scrollToTop()}onWindowScroll(){let t=this.core.onWindowScroll(this.mode());this.show()!==t&&(t?this.showElement():this.hideElement(),this.show.set(t))}hideElement(){this.el.nativeElement.style.display="none"}showElement(){this.el.nativeElement.style.display=""}static \u0275fac=function(e){return new(e||i)};static \u0275dir=w({type:i,selectors:[["","ngxScrollTop",""]],hostBindings:function(e,n){e&1&&A("click",function(){return n.onClick()})},inputs:{mode:[1,"ngxScrollTopMode","mode"]},features:[F([Ve])]})}return i})();var We=new Q("[ngxAppVersion] Options"),He=i=>({provide:We,useValue:{version:i.version}}),Qe=class _i{options=l(We);element=l(y);renderer=l(K);ngOnInit(){this.renderer.setAttribute(this.element.nativeElement,"app-version",this.options.version)}static \u0275fac=function(e){return new(e||_i)};static \u0275dir=w({type:_i,selectors:[["","ngxAppVersion",""]]})};var Ln=()=>({exact:!0}),In=(i,r)=>r.path;function En(i,r){if(i&1){let t=ot();h(0,"a",21,0),A("click",function(){et(t);let n=G();return nt(n.closeNavigation())}),h(2,"mat-icon",22),x(3),g(),h(4,"span",23),x(5),g()()}if(i&2){let t=r.$implicit,e=Ct(1);W("activated",e.isActive)("routerLink","/"+t.path)("routerLinkActiveOptions",Ti(5,Ln)),u(3),Kt(t.icon),u(2),Kt(t.label)}}var Et=class i{breakpoint=l(Fi);site=me;links=[{path:"",label:"Overview",icon:"home"},{path:"installation",label:"Installation",icon:"download"},{path:"searching",label:"Searching & filters",icon:"search"},{path:"databases-and-settings",label:"Databases & settings",icon:"settings"},{path:"players",label:"Players",icon:"groups"},{path:"teams-and-leagues",label:"Teams & leagues",icon:"shield"},{path:"referees-and-stadiums",label:"Referees & stadiums",icon:"sports"},{path:"supported-data",label:"Supported FIFA data",icon:"dataset"},{path:"development",label:"Development",icon:"code"},{path:"database",label:"Database generation",icon:"storage"},{path:"licensing",label:"Licensing",icon:"policy"},{path:"releases",label:"Releases",icon:"new_releases"}];compactNavigation=Bi(this.breakpoint.observe("(max-width: 900px)").pipe(ft(r=>r.matches)),{initialValue:!1});mobileNavigationOpen=N(!1);navigationMode=ti(()=>this.compactNavigation()?"over":"side");navigationOpened=ti(()=>!this.compactNavigation()||this.mobileNavigationOpen());toggleNavigation(){this.mobileNavigationOpen.update(r=>!r)}closeNavigation(){this.compactNavigation()&&this.mobileNavigationOpen.set(!1)}navigationChanged(r){this.compactNavigation()&&!r&&this.mobileNavigationOpen.set(!1)}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=v({type:i,selectors:[["app-root"]],features:[zi([Qe])],decls:47,vars:11,consts:[["activePage","routerLinkActive"],["href","#main-content",1,"fixed","top-2","left-2","z-100","-translate-y-3/2","rounded-md","bg-primary","px-4","py-skip","font-bold","text-white","no-underline","focus:translate-y-0"],[1,"sticky","top-0","z-20","shrink-0"],["type","button","mat-icon-button","","aria-label","Open documentation navigation","aria-controls","documentation-navigation",1,"mr-1","hidden!","max-nav:inline-flex!",3,"click"],["routerLink","/","aria-label","QDB Finder documentation home",1,"inline-flex","min-w-0","items-center","gap-brand-gap","text-base","font-bold","text-inherit","no-underline"],["ngSrc","qdb-finder.png","width","28","height","28","alt","","priority","",1,"rounded-md"],[1,"font-normal","text-docs-label","max-mobile:hidden"],[1,"flex-1"],["mat-button","",3,"href"],["id","documentation-navigation","aria-label","Documentation navigation",3,"openedChange","mode","opened"],[1,"mx-4","mt-6","mb-2","text-xs","font-bold","tracking-section","text-docs-navigation","uppercase"],["aria-label","Documentation pages"],["mat-list-item","","routerLinkActive","active","ariaCurrentWhenActive","page",3,"activated","routerLink","routerLinkActiveOptions"],[1,"flex","min-h-content-screen","flex-col"],["id","main-content","tabindex","-1"],[1,"m-auto","flex","w-full","max-w-275","items-center","justify-between","gap-4","px-footer-inline","py-4","max-mobile:flex-col","max-mobile:items-start"],[1,"text-sm","leading-6"],[3,"href"],["aria-label","Project links",1,"flex","flex-wrap","justify-end","gap-1","text-sm","max-mobile:justify-start"],["type","button","mat-mini-fab","","ngxScrollTop","","aria-label","Scroll to top",1,"fixed","right-5","bottom-5","z-30"],["aria-hidden","true"],["mat-list-item","","routerLinkActive","active","ariaCurrentWhenActive","page",3,"click","activated","routerLink","routerLinkActiveOptions"],["matListItemIcon",""],["matListItemTitle",""]],template:function(t,e){t&1&&(h(0,"a",1),x(1,"Skip to content"),g(),h(2,"header",2)(3,"mat-toolbar")(4,"button",3),A("click",function(){return e.toggleNavigation()}),h(5,"mat-icon"),x(6,"menu"),g()(),h(7,"a",4),rt(8,"img",5),h(9,"span"),x(10,"QDB Finder"),g(),h(11,"span",6),x(12,"Documentation"),g()(),rt(13,"span",7),h(14,"a",8)(15,"mat-icon"),x(16,"code"),g(),x(17," GitHub "),g()()(),h(18,"mat-sidenav-container")(19,"mat-sidenav",9),A("openedChange",function(a){return e.navigationChanged(a)}),h(20,"p",10),x(21," Documentation "),g(),h(22,"mat-nav-list",11),Di(23,En,6,6,"a",12,In),g()(),h(25,"mat-sidenav-content")(26,"div",13)(27,"main",14),rt(28,"router-outlet"),g(),h(29,"footer")(30,"div",15)(31,"p",16),x(32),h(33,"a",17),x(34),g()(),h(35,"nav",18)(36,"a",8),x(37,"Latest download"),g(),h(38,"a",8),x(39,"Source"),g(),h(40,"a",8),x(41,"Changelog"),g(),h(42,"a",8),x(43,"MIT License"),g()()()()()()(),h(44,"button",19)(45,"mat-icon",20),x(46,"keyboard_arrow_up"),g()()),t&2&&(u(4),j("aria-expanded",e.navigationOpened()),u(10),W("href",e.site.links.repository,$),u(5),W("mode",e.navigationMode())("opened",e.navigationOpened()),u(4),Pi(e.links),u(9),Jt(" \xA9 ",e.site.copyrightYear," Dominik Hlad\xEDk \xB7 "),u(),W("href",e.site.links.version,$),u(),Jt("QDB Finder ",e.site.versionLabel),u(2),W("href",e.site.links.latestRelease,$),u(2),W("href",e.site.links.repository,$),u(2),W("href",e.site.links.changelog,$),u(2),W("href",e.site.links.license,$))},dependencies:[Ei,ee,te,ie,Ki,ae,ne,ue,be,ge,ni,ei,ve,si,fe,Ot,xe,we,je,oe,le,re],styles:['[_nghost-%COMP%]{display:flex;min-height:100vh;flex-direction:column;background:#f7f8fc}mat-toolbar[_ngcontent-%COMP%]{height:56px;border-bottom:1px solid #dfe3ed;background:#fff;color:var(--%NS%mat-sys-on-surface, #1a1b20)}mat-toolbar[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] + span[_ngcontent-%COMP%]:before{content:"\\b7";margin-right:.65rem}mat-sidenav-container[_ngcontent-%COMP%]{min-height:calc(100vh - 56px);flex:1 0 auto;background:radial-gradient(circle at top right,rgb(35 86 168 / 10%),transparent 35rem),#f7f8fc}mat-sidenav[_ngcontent-%COMP%]{--%NS%mat-sidenav-container-shape: 0;width:280px;border-right:1px solid #dfe3ed;background:var(--%NS%mat-sys-surface, #fff)}mat-nav-list[_ngcontent-%COMP%]{padding:0 .5rem}mat-nav-list[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{margin-bottom:.15rem;border-radius:7px}mat-nav-list[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%]{background:#e8efff;color:var(--%NS%qdb-brand)}main[_ngcontent-%COMP%]{width:min(920px,100%);min-width:0;flex:1;margin:0 auto;padding:clamp(2rem,5vw,4.5rem)}main[_ngcontent-%COMP%]:focus{outline:none}footer[_ngcontent-%COMP%]{flex:0 0 auto;border-top:1px solid #dfe3ed;background:var(--%NS%mat-sys-surface, #fff);color:#565d6b}footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0}footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:var(--%NS%qdb-brand);text-underline-offset:.2em}a[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%qdb-brand);outline-offset:2px}@media(width<=620px){main[_ngcontent-%COMP%]{padding:1.75rem 1rem 2.5rem}}']})};var T=(i,r)=>({path:i==="overview"?"":i,loadComponent:()=>import("./chunk-EF7YENNI.js").then(t=>t.Home),data:{slug:i},title:`${r} \xB7 QDB Finder`}),Ge=[T("overview","Documentation"),T("installation","Installation"),T("searching","Searching and filters"),T("databases-and-settings","Databases and settings"),T("players","Players"),T("teams-and-leagues","Teams and leagues"),T("referees-and-stadiums","Referees and stadiums"),T("supported-data","Supported FIFA data"),T("development","Development"),T("database","Database generation"),T("licensing","Licensing"),T("releases","Releases"),{path:"**",redirectTo:""}];var Ue={providers:[Mi(),se(Ge),Ai(),He({version:ce.version})]};Ri(Et,Ue).catch(i=>console.error(i));
