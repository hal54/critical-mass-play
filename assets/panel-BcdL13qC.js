import{D as be,a as $e,p as xe,g as ye,S as L,c as we,b as Ce,d as O,e as A,h as ne,s as X,n as V,f as v,i as _e,F as Ee,j as T,k as he,_ as Se,l as ke,E as ae,r as Ae}from"./index-CqN_Vx0Y.js";class D{constructor(e,t,i,a,o="div"){this.parent=e,this.object=t,this.property=i,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(o),this.domElement.classList.add("lil-controller"),this.domElement.classList.add(a),this.$name=document.createElement("div"),this.$name.classList.add("lil-name"),D.nextNameID=D.nextNameID||0,this.$name.id=`lil-gui-name-${++D.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("lil-widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",l=>l.stopPropagation()),this.domElement.addEventListener("keyup",l=>l.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(i)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("lil-disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class Fe extends D{constructor(e,t,i){super(e,t,i,"lil-boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function le(n){let e,t;return(e=n.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=n.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=n.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}const Me={isPrimitive:!0,match:n=>typeof n=="string",fromHexString:le,toHexString:le},J={isPrimitive:!0,match:n=>typeof n=="number",fromHexString:n=>parseInt(n.substring(1),16),toHexString:n=>"#"+n.toString(16).padStart(6,0)},Le={isPrimitive:!1,match:n=>Array.isArray(n)||ArrayBuffer.isView(n),fromHexString(n,e,t=1){const i=J.fromHexString(n);e[0]=(i>>16&255)/255*t,e[1]=(i>>8&255)/255*t,e[2]=(i&255)/255*t},toHexString([n,e,t],i=1){i=255/i;const a=n*i<<16^e*i<<8^t*i<<0;return J.toHexString(a)}},Re={isPrimitive:!1,match:n=>Object(n)===n,fromHexString(n,e,t=1){const i=J.fromHexString(n);e.r=(i>>16&255)/255*t,e.g=(i>>8&255)/255*t,e.b=(i&255)/255*t},toHexString({r:n,g:e,b:t},i=1){i=255/i;const a=n*i<<16^e*i<<8^t*i<<0;return J.toHexString(a)}},De=[Me,J,Le,Re];function Oe(n){return De.find(e=>e.match(n))}class Te extends D{constructor(e,t,i,a){super(e,t,i,"lil-color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=Oe(this.initialValue),this._rgbScale=a,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const o=le(this.$text.value);o&&this._setValueFromHexString(o)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class se extends D{constructor(e,t,i){super(e,t,i,"lil-function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",a=>{a.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class Pe extends D{constructor(e,t,i,a,o,l){super(e,t,i,"lil-number"),this._initInput(),this.min(a),this.max(o);const s=l!==void 0;this.step(s?l:this._getImplicitStep(),s),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const t=()=>{let h=parseFloat(this.$input.value);isNaN(h)||(this._stepExplicit&&(h=this._snap(h)),this.setValue(this._clamp(h)))},i=h=>{const c=parseFloat(this.$input.value);isNaN(c)||(this._snapClampSetValue(c+h),this.$input.value=this.getValue())},a=h=>{h.key==="Enter"&&this.$input.blur(),h.code==="ArrowUp"&&(h.preventDefault(),i(this._step*this._arrowKeyMultiplier(h))),h.code==="ArrowDown"&&(h.preventDefault(),i(this._step*this._arrowKeyMultiplier(h)*-1))},o=h=>{this._inputFocused&&(h.preventDefault(),i(this._step*this._normalizeMouseWheel(h)))};let l=!1,s,y,$,f,p;const u=5,_=h=>{s=h.clientX,y=$=h.clientY,l=!0,f=this.getValue(),p=0,window.addEventListener("mousemove",g),window.addEventListener("mouseup",b)},g=h=>{if(l){const c=h.clientX-s,E=h.clientY-y;Math.abs(E)>u?(h.preventDefault(),this.$input.blur(),l=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(c)>u&&b()}if(!l){const c=h.clientY-$;p-=c*this._step*this._arrowKeyMultiplier(h),f+p>this._max?p=this._max-f:f+p<this._min&&(p=this._min-f),this._snapClampSetValue(f+p)}$=h.clientY},b=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",g),window.removeEventListener("mouseup",b)},m=()=>{this._inputFocused=!0},d=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",a),this.$input.addEventListener("wheel",o,{passive:!1}),this.$input.addEventListener("mousedown",_),this.$input.addEventListener("focus",m),this.$input.addEventListener("blur",d)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("lil-slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("lil-fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("lil-has-slider");const e=(d,h,c,E,S)=>(d-h)/(c-h)*(S-E)+E,t=d=>{const h=this.$slider.getBoundingClientRect();let c=e(d,h.left,h.right,this._min,this._max);this._snapClampSetValue(c)},i=d=>{this._setDraggingStyle(!0),t(d.clientX),window.addEventListener("mousemove",a),window.addEventListener("mouseup",o)},a=d=>{t(d.clientX)},o=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",a),window.removeEventListener("mouseup",o)};let l=!1,s,y;const $=d=>{d.preventDefault(),this._setDraggingStyle(!0),t(d.touches[0].clientX),l=!1},f=d=>{d.touches.length>1||(this._hasScrollBar?(s=d.touches[0].clientX,y=d.touches[0].clientY,l=!0):$(d),window.addEventListener("touchmove",p,{passive:!1}),window.addEventListener("touchend",u))},p=d=>{if(l){const h=d.touches[0].clientX-s,c=d.touches[0].clientY-y;Math.abs(h)>Math.abs(c)?$(d):(window.removeEventListener("touchmove",p),window.removeEventListener("touchend",u))}else d.preventDefault(),t(d.touches[0].clientX)},u=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",p),window.removeEventListener("touchend",u)},_=this._callOnFinishChange.bind(this),g=400;let b;const m=d=>{if(Math.abs(d.deltaX)<Math.abs(d.deltaY)&&this._hasScrollBar)return;d.preventDefault();const c=this._normalizeMouseWheel(d)*this._step;this._snapClampSetValue(this.getValue()+c),this.$input.value=this.getValue(),clearTimeout(b),b=setTimeout(_,g)};this.$slider.addEventListener("mousedown",i),this.$slider.addEventListener("touchstart",f,{passive:!1}),this.$slider.addEventListener("wheel",m,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("lil-active",e),document.body.classList.toggle("lil-dragging",e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:i}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,i=-e.wheelDelta/120,i*=this._stepExplicit?1:10),t+-i}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class Ve extends D{constructor(e,t,i,a){super(e,t,i,"lil-option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("lil-focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("lil-focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(a)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{const i=document.createElement("option");i.textContent=t,this.$select.appendChild(i)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}}class Ie extends D{constructor(e,t,i){super(e,t,i,"lil-string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",a=>{a.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var ze=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function He(n){const e=document.createElement("style");e.innerHTML=n;const t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}let ce=!1;class de{constructor({parent:e,autoPlace:t=e===void 0,container:i,width:a,title:o="Controls",closeFolders:l=!1,injectStyles:s=!0,touchStyles:y=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("lil-title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("lil-children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(o),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("lil-root"),y&&this.domElement.classList.add("lil-allow-touch-styles"),!ce&&s&&(He(ze),ce=!0),i?i.appendChild(this.domElement):t&&(this.domElement.classList.add("lil-auto-place","autoPlace"),document.body.appendChild(this.domElement)),a&&this.domElement.style.setProperty("--width",a+"px"),this._closeFolders=l}add(e,t,i,a,o){if(Object(i)===i)return new Ve(this,e,t,i);const l=e[t];switch(typeof l){case"number":return new Pe(this,e,t,i,a,o);case"boolean":return new Fe(this,e,t);case"string":return new Ie(this,e,t);case"function":return new se(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,l)}addColor(e,t,i=1){return new Te(this,e,t,i)}addFolder(e){const t=new de({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(i=>{i instanceof se||i._name in e.controllers&&i.load(e.controllers[i._name])}),t&&e.folders&&this.folders.forEach(i=>{i._title in e.folders&&i.load(e.folders[i._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(i=>{if(!(i instanceof se)){if(i._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${i._name}"`);t.controllers[i._name]=i.save()}}),e&&this.folders.forEach(i=>{if(i._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${i._title}"`);t.folders[i._title]=i.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("lil-closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("lil-transition");const i=o=>{o.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("lil-transition"),this.$children.removeEventListener("transitionend",i))};this.$children.addEventListener("transitionend",i);const a=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("lil-closed",!e),requestAnimationFrame(()=>{this.$children.style.height=a+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(i=>i.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}function K(n,e){if(n.length===0)return 0;const t=(n.length-1)*e,i=Math.floor(t),a=Math.ceil(t);return n[i]+(n[a]-n[i])*(t-i)}function te(n){if(n.length===0)return{mean:0,min:0,p10:0,p25:0,p50:0,p75:0,p90:0,max:0};const e=[...n].sort((i,a)=>i-a);return{mean:e.reduce((i,a)=>i+a,0)/e.length,min:e[0],p10:K(e,.1),p25:K(e,.25),p50:K(e,.5),p75:K(e,.75),p90:K(e,.9),max:e[e.length-1]}}function Be(n){return n<=1?0:n<=4?1:n<=9?2:n<=19?3:4}function re(n){const e=n.filter(s=>s.cleared),t=n.filter(s=>!s.cleared),i=n.flatMap(s=>s.chains),a=[0,0,0,0,0];for(const s of i)a[Be(s)]++;const o=[0,0,0,0];for(const s of n)o[s.stars]++;const l=n.length;return{games:l,passRate:l?e.length/l:0,movesLeft:te(e.map(s=>s.movesLeft)),completion:te(n.map(s=>s.completion)),failedCompletion:t.length?te(t.map(s=>s.completion)):null,meanChain:i.length?i.reduce((s,y)=>s+y,0)/i.length:0,meanMaxChain:l?n.reduce((s,y)=>s+y.maxChain,0)/l:0,chainBins:a,score:te(e.map(s=>s.score)),stars:o,threeStarRate:l?o[3]/l:0}}const ge={trivial:{severity:"high",title:"Trivial",meaning:"Random tapping wins too often; no decisions matter."},"unwinnable-for-bots":{severity:"high",title:"Unwinnable for bots",meaning:"Even the advanced bot fails; the move budget may be unfairly tight."},"too-hard-for-intermediate":{severity:"medium",title:"Too hard for intermediate",meaning:"Intermediate pass rate is below the band for this difficulty."},"no-skill-gap":{severity:"medium",title:"No skill gap",meaning:"Intermediate scores nearly as well as advanced; planning is not rewarded."},"free-three-star":{severity:"medium",title:"Free 3 stars",meaning:"Intermediate earns 3 stars too often."},"unreachable-three-star":{severity:"low",title:"3 stars unreachable",meaning:"The advanced bot never reaches the 3-star threshold."},"one-tap-board":{severity:"low",title:"One-tap board",meaning:"A single first tap clears half the board or more."}},Ue={trivialRandomPass:.5,skillGapScoreRatio:.9,freeThreeStarRate:.5,oneTapShare:.5,targets:{easy:{intermediatePass:[.85,1],randomPassMax:.5},normal:{intermediatePass:[.5,.85],randomPassMax:.15},hard:{intermediatePass:[.2,.6],randomPassMax:.05}}},je={difficulties:["easy","normal","hard"],levelsPerDifficulty:200,seedPrefix:"sim",runs:{random:5,intermediate:3,advanced:2},strategy:$e,scoring:be,thresholds:Ue};function Ne(n){const e=n.length,t=n.filter(o=>o.cleared),i=n.flatMap(o=>o.chains),a=o=>o.length?o.reduce((l,s)=>l+s,0)/o.length:0;return{games:e,passRate:e?t.length/e:0,meanScore:a(t.map(o=>o.score)),meanMovesLeft:a(t.map(o=>o.movesLeft)),meanCompletion:a(n.map(o=>o.completion)),meanChain:a(i),maxChain:i.length?Math.max(...i):0,threeStarRate:e?n.filter(o=>o.stars===3).length/e:0}}function Ge(n,e,t){const i=[],a=n.difficulty==="custom"?"normal":n.difficulty;return e.random.passRate>=t.trivialRandomPass&&i.push("trivial"),e.advanced.games>0&&e.advanced.passRate===0&&i.push("unwinnable-for-bots"),e.intermediate.passRate<t.targets[a].intermediatePass[0]&&i.push("too-hard-for-intermediate"),e.intermediate.passRate>=.8&&e.advanced.meanScore>0&&e.intermediate.meanScore>=t.skillGapScoreRatio*e.advanced.meanScore&&i.push("no-skill-gap"),e.intermediate.threeStarRate>=t.freeThreeStarRate&&i.push("free-three-star"),e.advanced.games>0&&e.advanced.passRate>0&&e.advanced.threeStarRate===0&&i.push("unreachable-three-star"),n.firstTapShare>=t.oneTapShare&&i.push("one-tap-board"),i}const We=()=>new Promise(n=>setTimeout(n,0));async function Ye(n,e={}){const t=Date.now(),i=n.difficulties.length*n.levelsPerDifficulty;let a=0,o=0;const l=[];for(const s of n.difficulties){const y={...xe(s),...n.genOverrides??{}},$=[],f={random:[],intermediate:[],advanced:[]};let p=0;for(let b=0;b<n.levelsPerDifficulty&&!e.shouldCancel?.();b++){const m=`${n.seedPrefix}-${s}-${String(b).padStart(4,"0")}`;let d;try{d=ye(m,y,n.scoring,s)}catch{p++,a++;continue}const h={};for(const c of L){const E=[];for(let S=0;S<n.runs[c];S++){const x=we(`${m}/${c}/${S}`);E.push(Ce(d,c,n.scoring,n.strategy,x))}f[c].push(...E),o+=E.length,h[c]=Ne(E)}$.push({seed:m,difficulty:s,cells:d.presentCount,par:d.par,moveLimit:d.moveLimit,greedyGap:d.greedyMoves-d.par,firstTapShare:d.firstTapShare,bestKnownScore:d.bestKnownScore,starScores:d.starScores,byStrategy:h,flags:Ge(d,h,n.thresholds)}),a++,e.onProgress?.(a,i,s),e.yieldEvery&&a%e.yieldEvery===0&&await We()}const u={random:re(f.random),intermediate:re(f.intermediate),advanced:re(f.advanced)},_={};for(const b of $)for(const m of b.flags)_[m]=(_[m]??0)+1;const g=n.thresholds.targets[s];l.push({difficulty:s,levels:$,aggregate:u,flagCounts:_,targetCheck:{intermediatePass:u.intermediate.passRate,inBand:u.intermediate.passRate>=g.intermediatePass[0]&&u.intermediate.passRate<=g.intermediatePass[1],randomPass:u.random.passRate,randomOk:u.random.passRate<=g.randomPassMax},generationFailures:p})}return{version:1,startedAt:new Date(t).toISOString(),durationMs:Date.now()-t,totalGames:o,config:n,difficulties:l}}const R=n=>n.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),C=(n,e=0)=>`${(n*100).toFixed(e)}%`,F=(n,e=0)=>n.toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e}),U=n=>n[0].toUpperCase()+n.slice(1),B={random:"var(--series-1)",intermediate:"var(--series-2)",advanced:"var(--series-3)"},me=["var(--ord-1)","var(--ord-2)","var(--ord-3)","var(--ord-4)"],Xe=["var(--ink-on-light)","#ffffff","#ffffff","#ffffff"];function oe(){return`<div class="legend">${L.map(n=>`<span class="key"><i style="background:${B[n]}"></i>${O[n].label}</span>`).join("")}</div>`}function Ke(n){const i={l:44,r:12,t:16,b:36},a=640-i.l-i.r,o=260-i.t-i.b,l=n.difficulties,s=a/l.length,y=10,$=Math.min(24,(s-40)/3-y),f=u=>i.t+o*(1-u);let p="";for(const u of[0,.25,.5,.75,1])p+=`<line class="grid" x1="${i.l}" x2="${640-i.r}" y1="${f(u)}" y2="${f(u)}"/>`,p+=`<text class="tick" x="${i.l-8}" y="${f(u)+4}" text-anchor="end">${C(u)}</text>`;return l.forEach((u,_)=>{const g=i.l+s*_+s/2,b=g-(3*$+2*y)/2;L.forEach((m,d)=>{const h=u.aggregate[m].passRate,c=b+d*($+y),E=f(h),S=Math.max(0,f(0)-E),x=Math.min(4,S/2,$/2);p+=`<path fill="${B[m]}" d="M${c} ${f(0)}V${E+x}Q${c} ${E} ${c+x} ${E}H${c+$-x}Q${c+$} ${E} ${c+$} ${E+x}V${f(0)}Z"><title>${U(u.difficulty)} · ${O[m].label}: ${C(h,1)} pass (${F(u.aggregate[m].games)} games)</title></path>`,p+=`<text class="val" x="${c+$/2}" y="${E-5}" text-anchor="middle">${C(h)}</text>`}),p+=`<text class="axis-label" x="${g}" y="248" text-anchor="middle">${U(u.difficulty)}</text>`}),p+=`<line class="base" x1="${i.l}" x2="${640-i.r}" y1="${f(0)}" y2="${f(0)}"/>`,`<svg viewBox="0 0 640 260" role="img" aria-label="Pass rate by difficulty and bot">${p}</svg>`}function Je(n,e){const t=n/e,i=Math.pow(10,Math.floor(Math.log10(t))),a=t/i;return(a<=1?1:a<=2?2:a<=2.5?2.5:a<=5?5:10)*i}function pe(n,e,t,i,a){const s={l:104,r:24,t:10,b:30},y=s.t+s.b+34*L.length,$=L.map(m=>e(n.aggregate[m])),f=a??Math.max(1,...$.map(m=>m?.max??0)),p=a?a/4:Je(f,4),u=Math.ceil(f/p-1e-9),_=p*u,g=m=>s.l+(640-s.l-s.r)*(m/_);let b="";for(let m=0;m<=u;m++){const d=p*m;b+=`<line class="grid" x1="${g(d)}" x2="${g(d)}" y1="${s.t}" y2="${y-s.b}"/><text class="tick" x="${g(d)}" y="${y-s.b+16}" text-anchor="middle">${t(d)}</text>`}return L.forEach((m,d)=>{const h=s.t+34*d+17;b+=`<text class="row-label" x="${s.l-10}" y="${h+4}" text-anchor="end">${O[m].label}</text>`;const c=$[d];if(!c||n.aggregate[m].games===0){b+=`<text class="tick" x="${s.l+4}" y="${h+4}">no data</text>`;return}const E=`${O[m].label} ${i}: p10 ${t(c.p10)} · p25 ${t(c.p25)} · median ${t(c.p50)} · p75 ${t(c.p75)} · p90 ${t(c.p90)} · mean ${t(c.mean)}`;b+=`<g><title>${R(E)}</title>`,b+=`<line stroke="${B[m]}" stroke-width="2" stroke-linecap="round" x1="${g(c.p10)}" x2="${g(c.p90)}" y1="${h}" y2="${h}"/>`,b+=`<rect fill="${B[m]}" opacity="0.28" x="${g(c.p25)}" width="${Math.max(2,g(c.p75)-g(c.p25))}" y="${h-8}" height="16" rx="4"/>`,b+=`<circle fill="${B[m]}" stroke="var(--surface-1)" stroke-width="2" cx="${g(c.p50)}" cy="${h}" r="5"/>`,b+=`<rect fill="transparent" x="${s.l}" width="${640-s.l-s.r}" y="${h-34/2}" height="34"/></g>`}),`<svg viewBox="0 0 640 ${y}" role="img" aria-label="${R(i)} distribution by bot">${b}</svg>`}function qe(n){const t={l:104,r:24},i=40,a=i*L.length+8,o=640-t.l-t.r;let l="";return L.forEach((s,y)=>{const $=n.aggregate[s],f=4+i*y;l+=`<text class="row-label" x="${t.l-10}" y="${f+18}" text-anchor="end">${O[s].label}</text>`;let p=t.l;$.stars.forEach((u,_)=>{if(!u||!$.games)return;const g=u/$.games,b=Math.max(0,o*g-2);l+=`<g><title>${O[s].label}: ${_} star${_===1?"":"s"} in ${C(g,1)} of games (${u})</title><rect x="${p}" y="${f}" width="${b}" height="28" rx="4" fill="${me[_]}"/>`,b>44&&(l+=`<text class="seg" x="${p+8}" y="${f+18}" fill="${Xe[_]}">${C(g)}</text>`),l+="</g>",p+=o*g})}),`<svg viewBox="0 0 640 ${a}" role="img" aria-label="Star distribution by bot">${l}</svg>`}function Ze(){return`<div class="legend">${["0 stars (failed)","1 star","2 stars","3 stars"].map((n,e)=>`<span class="key"><i style="background:${me[e]}"></i>${n}</span>`).join("")}</div>`}function Qe(n){return`<div class="table-wrap"><table><thead><tr><th>Bot</th><th>Games</th><th>Pass rate</th><th>Moves left (cleared)</th><th>Completion</th><th>Completion (losses)</th><th>Mean chain</th><th>Mean best chain</th><th>Score p10 / p50 / p90</th><th>3-star rate</th></tr></thead><tbody>${L.map(t=>{const i=n.aggregate[t];return`<tr><th scope="row"><i class="sw" style="background:${B[t]}"></i>${O[t].label}</th>
      <td>${F(i.games)}</td><td>${C(i.passRate,1)}</td><td>${F(i.movesLeft.mean,1)}</td>
      <td>${C(i.completion.mean,1)}</td><td>${i.failedCompletion?C(i.failedCompletion.mean,1):"–"}</td>
      <td>${F(i.meanChain,1)}</td><td>${F(i.meanMaxChain,1)}</td>
      <td>${F(i.score.p10)} / ${F(i.score.p50)} / ${F(i.score.p90)}</td><td>${C(i.threeStarRate,1)}</td></tr>`}).join("")}</tbody></table></div>`}const et={high:0,medium:1,low:2},tt={high:"▲",medium:"◆",low:"●"};function fe(n){const e=ge[n];return`<span class="chip ${e.severity}" title="${R(e.meaning)}">${tt[e.severity]} ${R(e.title)}</span>`}function it(n,e=60){const t=n.difficulties.flatMap(l=>l.levels.filter(s=>s.flags.length>0)),i=l=>Math.min(...l.flags.map(s=>et[ge[s].severity]));if(t.sort((l,s)=>i(l)-i(s)||s.flags.length-l.flags.length),t.length===0)return"<p>No levels were flagged.</p>";const a=t.slice(0,e).map(l=>{const s=l.byStrategy;return`<tr><td class="mono">${R(l.seed)}</td><td>${U(l.difficulty)}</td><td>${l.flags.map(fe).join(" ")}</td>
      <td>${l.cells}</td><td>${l.par} / ${l.moveLimit}</td><td>${C(s.random.passRate)}</td><td>${C(s.intermediate.passRate)}</td><td>${C(s.advanced.passRate)}</td>
      <td>${F(s.intermediate.meanScore)} / ${F(s.advanced.meanScore)}</td><td>${F(l.starScores[1])}</td><td>${C(l.firstTapShare)}</td></tr>`}).join(""),o=t.length>e?`<p class="note">Showing ${e} of ${t.length} flagged levels; the JSON file has all of them.</p>`:"";return`<div class="table-wrap"><table><thead><tr><th>Seed</th><th>Difficulty</th><th>Flags</th><th>Cells</th><th>Par / limit</th><th>Random pass</th><th>Int. pass</th><th>Adv. pass</th><th>Int. / adv. mean score</th><th>3-star at</th><th>Best first tap</th></tr></thead><tbody>${a}</tbody></table></div>${o}`}function nt(n){return n.difficulties.map(e=>{const t=n.config.thresholds.targets[e.difficulty].intermediatePass,i=e.targetCheck.inBand&&e.targetCheck.randomOk,a=e.levels.filter(l=>l.flags.length>0).length,o=[`intermediate passes ${C(e.targetCheck.intermediatePass)} (target ${C(t[0])}–${C(t[1])})`,`random ${C(e.targetCheck.randomPass)}`,`${a} of ${e.levels.length} levels flagged`];return`<li><span class="chip ${i?"ok":"high"}">${i?"✓ In band":"▲ Out of band"}</span> <strong>${U(e.difficulty)}</strong>: ${o.join("; ")}.</li>`}).join("")}function at(n){const e=Object.entries(n.flagCounts);return e.length===0?'<p class="note">No flags.</p>':(e.sort((t,i)=>i[1]-t[1]),`<p class="note">Flags: ${e.map(([t,i])=>`${fe(t)} ${i}`).join(" &nbsp; ")}</p>`)}function st(n){const e=n.difficulties.reduce((a,o)=>a+o.levels.length,0),t=n.config,i=n.difficulties.map(a=>`
  <section>
    <h2>${U(a.difficulty)}</h2>
    ${Qe(a)}
    ${at(a)}
    <div class="charts">
      <figure><figcaption>Score of cleared games</figcaption>${oe()}${pe(a,o=>o.games&&o.passRate>0?o.score:null,o=>F(o),"score")}</figure>
      <figure><figcaption>Objective completion (share of cells vented)</figcaption>${oe()}${pe(a,o=>o.completion,o=>C(o),"completion",1)}</figure>
      <figure><figcaption>Stars earned</figcaption>${Ze()}${qe(a)}</figure>
    </div>
    ${a.generationFailures?`<p class="note">${a.generationFailures} seeds failed to generate a valid board.</p>`:""}
  </section>`).join("");return`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Critical Mass — balance simulation ${R(n.startedAt.slice(0,10))}</title>
<style>
.viz-root{color-scheme:light;--surface-1:#ffffff;--page:#f9f9f9;--text-primary:#191919;--text-secondary:#666666;--grid:#e7e7e7;--base:#c2c2c2;--border:rgba(11,11,11,.10);
--series-1:#257de0;--series-2:#f47230;--series-3:#00b894;--ord-1:#84b9f3;--ord-2:#519ced;--ord-3:#257de0;--ord-4:#1757ac;--ink-on-light:#0b0b0b;
--critical:#dc3c3d;--serious:#f18a59;--warning:#fbb315;--good:#0aac23;--band:rgba(244,114,48,.10)}
@media (prefers-color-scheme:dark){:root:where(:not([data-theme="light"])) .viz-root{color-scheme:dark;--surface-1:#191919;--page:#0b0b0b;--text-primary:#efefef;--text-secondary:#9c9c9c;--grid:#303030;--base:#474747;--border:rgba(255,255,255,.10);
--series-1:#338ced;--series-2:#e76624;--series-3:#00a888;--band:rgba(231,102,36,.16)}}
:root[data-theme="dark"] .viz-root{color-scheme:dark;--surface-1:#191919;--page:#0b0b0b;--text-primary:#efefef;--text-secondary:#9c9c9c;--grid:#303030;--base:#474747;--border:rgba(255,255,255,.10);--series-1:#338ced;--series-2:#e76624;--series-3:#00a888;--band:rgba(231,102,36,.16)}
body{margin:0}
.viz-root{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:var(--page);color:var(--text-primary);padding:24px;line-height:1.45;min-height:100vh;box-sizing:border-box}
main{max-width:980px;margin:0 auto}
h1{font-size:22px;margin:0 0 4px}h2{font-size:18px;margin:32px 0 10px}
.meta,.note{color:var(--text-secondary);font-size:13px}
section,.card{background:var(--surface-1);border:1px solid var(--border);border-radius:12px;padding:16px 18px;margin:16px 0}
section h2{margin-top:0}
ul.head{padding-left:0;list-style:none;margin:8px 0}ul.head li{margin:6px 0}
.charts{display:grid;grid-template-columns:1fr;gap:12px}
figure{margin:8px 0}figcaption{font-weight:600;font-size:14px;margin-bottom:4px}
svg{width:100%;height:auto;display:block}
.grid{stroke:var(--grid);stroke-width:1}.base{stroke:var(--base);stroke-width:1}.band{fill:var(--band)}
.tick{fill:var(--text-secondary);font-size:11px;font-variant-numeric:tabular-nums}.axis-label,.row-label{fill:var(--text-primary);font-size:12px}
.val{fill:var(--text-primary);font-size:11px}.seg{font-size:11px;font-weight:600}
.legend{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:var(--text-secondary);margin:2px 0 6px}
.key i,.sw{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.table-wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:12.5px;font-variant-numeric:tabular-nums}
th,td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--grid);white-space:nowrap}thead th{color:var(--text-secondary);font-weight:600;white-space:normal;vertical-align:bottom;font-size:11.5px}
.mono{font-family:ui-monospace,Menlo,monospace}
.chip{display:inline-block;font-size:11.5px;padding:1px 7px;border-radius:999px;border:1px solid var(--border);white-space:nowrap}
.chip.high{color:var(--text-primary);box-shadow:inset 3px 0 0 var(--critical)}.chip.medium{box-shadow:inset 3px 0 0 var(--serious)}.chip.low{box-shadow:inset 3px 0 0 var(--warning)}.chip.ok{box-shadow:inset 3px 0 0 var(--good)}
code{font-size:12px}
</style></head>
<body><div class="viz-root"><main>
<h1>Balance simulation</h1>
<p class="meta">${R(n.startedAt.replace("T"," ").slice(0,16))} UTC · ${F(n.totalGames)} games on ${F(e)} seeded levels · ${(n.durationMs/1e3).toFixed(1)} s · seed prefix <code>${R(t.seedPrefix)}</code></p>
<div class="card"><ul class="head">${nt(n)}</ul></div>
<section><h2>Pass rate by difficulty</h2>${oe()}${Ke(n)}<p class="note">Target bands for the intermediate bot: ${n.difficulties.map(a=>`${U(a.difficulty)} ${C(n.config.thresholds.targets[a.difficulty].intermediatePass[0])}–${C(n.config.thresholds.targets[a.difficulty].intermediatePass[1])}`).join(" · ")}.</p></section>
${i}
<section><h2>Flagged levels</h2>${it(n)}</section>
<section><h2>Method</h2>
<ul class="note">
${L.map(a=>`<li><strong>${O[a].label}</strong> (${t.runs[a]} runs per level): ${R(O[a].model)}</li>`).join("")}
<li>Bot settings: intermediate noise ${C(t.strategy.intermediateNoise)}, advanced rollouts ${t.strategy.advancedRollouts}. Star thresholds come from a stronger calibration search at generation time, so 3 stars means near-best play.</li>
<li>Flag thresholds: trivial when random passes ≥ ${C(t.thresholds.trivialRandomPass)}; no skill gap when intermediate passes ≥ 80% and scores ≥ ${C(t.thresholds.skillGapScoreRatio)} of advanced; free 3 stars when intermediate earns them ≥ ${C(t.thresholds.freeThreeStarRate)} of the time.</li>
<li>Rerun: <code>npm run sim -- --levels ${t.levelsPerDifficulty} --seed ${R(t.seedPrefix)}</code>. Same seed prefix and settings reproduce these numbers exactly.</li>
</ul></section>
</main></div></body></html>`}const rt=["none","motes","sparks","detonation","embers","implode","fizzle","confetti"],ot=["none","tick","untick","click","buzz","chirp","ignite","windup","boom","zip","fizzle","stab","resolve","blip","heartbeat","riser","fanfare","fail","chime","boot","swell"],ue=["tier","none","selection","light","medium","heavy","success","warning","error","crescendo"];function ht(){const n=new de({title:"Critical Mass · Tune",width:310});window.innerWidth<900&&n.domElement.classList.add("cm-hidden"),A.togglePanel=()=>n.domElement.classList.toggle("cm-hidden");const t=()=>V("feel"),i=()=>V("game"),a={fps:0,particles:0,bolts:0,voices:0,haptic:"none",recent:""},o=n.addFolder("Monitor");o.add(a,"fps").listen().disable(),o.add(a,"particles").name("live particles").listen().disable(),o.add(a,"bolts").name("energy bolts").listen().disable(),o.add(a,"voices").name("audio voices").listen().disable(),o.add(a,"haptic").name("last haptic").listen().disable(),o.add(a,"recent").name("recent events").listen().disable(),setInterval(()=>{const r=A.target?.stats();r&&(Object.assign(a,r),a.haptic=ne.supported?ne.last:`${ne.last} (no vibration API)`)},250);const l=n.addFolder("Player settings");l.add(X,"reducedMotion").name("reduced motion").onChange(()=>V("settings")),l.add(X,"audio").onChange(()=>V("settings")),l.add(X,"volume",0,1,.05).onChange(()=>V("settings")),l.add(X,"haptics").onChange(()=>V("settings")),l.add(X,"showHits").name("show hits number").onChange(()=>V("settings")),l.close();const s=n.addFolder("Game"),y={difficulty:v.difficulty},$=[];s.add(y,"difficulty",["easy","normal","hard","custom"]).onChange(r=>{_e(r),$.forEach(w=>w.updateDisplay()),A.target?.regenerate()}),s.add(v,"seedPrefix").name("seed prefix").onFinishChange(i),s.add(v,"seedIndex",1,99999,1).name("seed #").onFinishChange(i),s.add(v,"previewDepth",{none:0,"first wave":1,"full chain":2}).name("preview depth").onChange(i),s.add({go:()=>(i(),A.target?.regenerate())},"go").name("▶ Load seed"),s.add({go:()=>A.target?.restart()},"go").name("↺ Restart board");const f={bot:"advanced"};s.add(f,"bot",["random","intermediate","advanced"]).name("autoplay bot"),s.add({go:()=>A.target?.autoplay(f.bot)},"go").name("▶ Watch bot play this board"),s.add({go:()=>(v.seedIndex=1+Math.floor(Math.random()*99999),i(),s.controllers.forEach(r=>r.updateDisplay()),A.target?.regenerate())},"go").name("🎲 Random seed");const p=s.addFolder("Generator (sets difficulty to custom)"),u=()=>{v.difficulty="custom",y.difficulty="custom",s.controllers.forEach(r=>r.updateDisplay()),i()};$.push(p.add(v.gen,"radius",2,5,1).name("grid radius").onFinishChange(u),p.add(v.gen,"holes",0,.3,.01).onFinishChange(u),p.add(v.gen.capWeights,"0",0,6,.5).name("cap 1 weight").onFinishChange(u),p.add(v.gen.capWeights,"1",0,6,.5).name("cap 2 weight").onFinishChange(u),p.add(v.gen.capWeights,"2",0,6,.5).name("cap 3 weight").onFinishChange(u),p.add(v.gen.capWeights,"3",0,6,.5).name("cap 4 weight").onFinishChange(u),p.add(v.gen,"emptiness",.3,1.6,.05).name("emptiness (<1 emptier)").onFinishChange(u),p.add(v.gen,"moveSlack",0,8,1).name("move slack (limit = par + slack)").onFinishChange(u),p.add(v.gen,"maxFirstTap",.1,1,.05).name("max first-tap share").onFinishChange(u),p.add(v.gen,"minGreedyGap",0,4,1).name("min greedy gap").onFinishChange(u),p.add(v.gen,"searchWidth",8,96,8).name("par search width").onFinishChange(u),p.add(v.gen,"calibrationRollouts",200,6e3,100).name("star calibration rollouts").onFinishChange(u)),p.add({go:()=>A.target?.regenerate()},"go").name("▶ Apply and regenerate"),p.close();const _=s.addFolder("Scoring");_.add(v.scoring,"base",1,100,1).name("points per detonation").onFinishChange(i),_.add(v.scoring,"moveBonus",0,500,10).name("bonus per unused move").onFinishChange(i),v.scoring.comboMultipliers.forEach((r,w)=>_.add(v.scoring.comboMultipliers,String(w),1,20,1).name(`multiplier from #${v.scoring.comboStarts[w]}`).onFinishChange(i)),_.add(v.scoring.starShares,"0",.3,1,.01).name("2★ share of best").onFinishChange(i),_.add(v.scoring.starShares,"1",.3,1.2,.01).name("3★ share of best").onFinishChange(i),_.close();const g=n.addFolder("Feedback events"),b=r=>`${T.recipes[r].group} · ${T.recipes[r].label}`,m=Object.fromEntries(Ee.map(r=>[b(r),r])),d={event:"detonate",tier:"auto",status:"A: none saved"};g.add(d,"event",m).name("event").onChange(()=>c()),g.add(d,"tier",{auto:"auto","T1 Tick":1,"T2 Pop":2,"T3 Burst":3,"T4 Surge":4,"T5 Critical Mass":5}).name("preview tier"),g.add({go:()=>A.target?.previewEvent(d.event,{tier:d.tier==="auto"?void 0:d.tier,caption:T.recipes[d.event].label})},"go").name("▶ Preview"),g.add({go:()=>A.target?.compareTiers(d.event)},"go").name("▶ Compare T1→T5 (Feel Lab)"),g.add({go:()=>(he.saveA(),d.status=`A saved ${new Date().toLocaleTimeString()}`)},"go").name("Save current as A"),g.add({go:()=>{const r=he.readA();if(!r)return void(d.status="A: none saved");A.target?.previewEvent(d.event,{config:r,tier:d.tier==="auto"?void 0:d.tier,caption:"A (saved)"})}},"go").name("▶ Play A"),g.add({go:()=>A.target?.previewEvent(d.event,{tier:d.tier==="auto"?void 0:d.tier,caption:"B (current)"})},"go").name("▶ Play B (current)"),g.add(d,"status").name("A/B").listen().disable(),g.add({go:async()=>{const{DEFAULT_RECIPES:r}=await Se(async()=>{const{DEFAULT_RECIPES:w}=await import("./index-CqN_Vx0Y.js").then(k=>k.m);return{DEFAULT_RECIPES:w}},[],import.meta.url);T.recipes[d.event]=structuredClone(r[d.event]),t(),c()}},"go").name("Reset this event");let h=null;const c=()=>{h?.destroy();const r=T.recipes[d.event],w=g.addFolder(`Recipe · ${r.label}`);h=w;const k=document.createElement("div");k.style.cssText="padding:6px 8px;font-size:11px;line-height:1.4;color:#9aa;white-space:normal";const N=ke(r);k.textContent=`When: ${r.when}. Intent: ${r.intent}. Tier: ${N.tier}.`,w.$children.prepend(k);const Z=w.addFolder("Anticipation");Z.add(r.anticipation,"ms",0,400,5).onChange(t),Z.add(r.anticipation,"amount",-.5,.5,.01).name("scale delta").onChange(t),Z.add(r.anticipation,"ease",[...ae]).onChange(t);const Q=w.addFolder("Primary");Q.add(r.primary,"ms",0,800,5).onChange(t),Q.add(r.primary,"amount",-1,1,.01).name("scale delta").onChange(t),Q.add(r.primary,"ease",[...ae]).onChange(t),Q.add(r.primary,"glow",0,1,.05).onChange(t);const G=w.addFolder("Impact (× tier)");G.add(r.impact,"shake",0,2,.05).onChange(t),G.add(r.impact,"hitStop",0,2,.05).name("hit-stop").onChange(t),G.add(r.impact,"flash",0,2,.05).onChange(t),G.add(r.impact,"zoom",0,2,.05).onChange(t),G.add(r.impact,"ring",0,5,.1).name("shock ring").onChange(t);const ee=w.addFolder("Secondary motion");ee.add(r.secondary,"ms",0,1e3,10).onChange(t),ee.add(r.secondary,"wobble",0,.3,.01).onChange(t),ee.add(r.secondary,"mode",["scale","shakeX"]).onChange(t);const W=w.addFolder("Particles");W.add(r.particles,"preset",rt).onChange(t),W.add(r.particles,"count",0,80,1).onChange(t),W.add(r.particles,"speed",.2,3,.05).onChange(t),W.add(r.particles,"life",.2,3,.05).onChange(t);const Y=w.addFolder("Sound");Y.add(r.sound,"preset",ot).onChange(t),Y.add(r.sound,"gain",0,1.5,.01).onChange(t),Y.add(r.sound,"pitch",.25,4,.01).onChange(t),Y.add(r.sound,"pitchStep",0,4,.5).name("scale degrees per step").onChange(t);const H=w.addFolder("Haptic, recovery, throttle");H.add(r,"haptic",ue).onChange(t),H.add(r.recovery,"ms",0,1200,10).name("recovery ms").onChange(t),H.add(r.recovery,"ease",[...ae]).name("recovery ease").onChange(t),H.add(r,"throttleMs",0,300,5).name("audio/haptic throttle ms").onChange(t),H.add(r,"color",["charge","critical","combo","warning","success","neutral"]).onChange(t),[Z,ee,W,Y,H].forEach(ve=>ve.close())};c();const E=n.addFolder("Tiers (intensity)");T.tiers.forEach((r,w)=>{const k=E.addFolder(`T${w+1} ${r.name}`);k.add(r,"motion",0,3,.05).onChange(t),k.add(r,"particles",0,5,.1).onChange(t),k.add(r,"shake",0,1,.01).name("shake trauma").onChange(t),k.add(r,"hitStopMs",0,300,5).name("hit-stop ms").onChange(t),k.add(r,"flash",0,1,.01).onChange(t),k.add(r,"zoom",0,.2,.005).onChange(t),k.add(r,"gain",0,1.5,.05).onChange(t),k.add(r,"layers",1,5,1).name("audio layers").onChange(t),k.add(r,"haptic",ue.filter(N=>N!=="tier")).onChange(t),k.close()}),E.close();const S=n.addFolder("Feel · global"),x=T.globals;S.add(x,"intensity",0,2,.05).name("master intensity").onChange(t),S.add(x,"animSpeed",.25,3,.05).name("animation speed").onChange(t),S.add(x,"particles",0,3,.05).name("particle intensity").onChange(t),S.add(x,"shake",0,3,.05).name("screen shake").onChange(t),S.add(x,"hitStop",0,3,.05).name("hit-stop").onChange(t),S.add(x,"flash",0,3,.05).onChange(t),S.add(x,"zoom",0,3,.05).onChange(t),S.add(x,"motion",0,3,.05).onChange(t),S.add(x,"volume",0,1.5,.05).name("sfx volume").onChange(t);const M=S.addFolder("Limits and chain pacing");M.add(x,"maxParticles",50,2e3,10).name("max live particles").onChange(t),M.add(x,"flashCap",0,1,.01).name("flash cap").onChange(t),M.add(x,"hitStopCapMs",0,400,5).name("hit-stop cap ms").onChange(t),M.add(x,"hitStopGapMs",0,600,10).name("hit-stop min gap ms").onChange(t),M.add(x,"shakeMaxPx",0,60,1).name("shake max px").onChange(t),M.add(x,"shakeDecayPerSec",.2,6,.1).name("shake decay /s").onChange(t),M.add(x,"waveIntervalMs",20,400,5).name("wave interval ms").onChange(t),M.add(x,"waveMinMs",10,200,5).name("wave min ms").onChange(t),M.add(x,"waveAccel",.5,1.2,.01).name("wave acceleration").onChange(t),M.add(x,"maxChainMs",500,8e3,100).name("max chain ms").onChange(t),M.add(x,"settleMs",0,800,10).name("settle ms").onChange(t),M.close(),S.close();const ie=n.addFolder("Feel Lab");ie.add({go:()=>A.target?.setLab(A.target.mode!=="lab")},"go").name("Open / close Feel Lab");for(const r of[1,5,8,14,24,37])ie.add({go:()=>A.target?.chainDemo(r)},"go").name(r===37?"▶ Full-board chain (37)":`▶ Chain of ${r}`);ie.add({go:()=>A.target?.chainDemo(61)},"go").name("▶ Full-board chain (61)");const I=n.addFolder("Balance simulation"),P={levels:20,scope:"current difficulty",running:!1},z=document.createElement("pre");z.style.cssText="margin:0;padding:6px 8px;font-size:10.5px;line-height:1.35;white-space:pre-wrap;color:#cde",z.textContent="Runs random, intermediate and advanced bots on seeded boards with the current settings.";let q=null;I.add(P,"levels",5,200,5).name("levels per difficulty"),I.add(P,"scope",["current difficulty","easy + normal + hard"]),I.add({go:async()=>{if(P.running)return;P.running=!0;const r=v.difficulty==="custom",w={...structuredClone(je),levelsPerDifficulty:P.levels,seedPrefix:`${v.seedPrefix}-sim`,scoring:structuredClone(v.scoring),difficulties:P.scope==="current difficulty"?[r?"normal":v.difficulty]:["easy","normal","hard"],genOverrides:r?structuredClone(v.gen):void 0};z.textContent="Running…",q=await Ye(w,{yieldEvery:1,onProgress:(k,N)=>z.textContent=`Running… ${k}/${N} levels`}),z.textContent=lt(q,r),P.running=!1}},"go").name("▶ Run simulation"),I.add({go:()=>{if(!q)return;const r=new Blob([st(q)],{type:"text/html"}),w=document.createElement("a");w.href=URL.createObjectURL(r),w.download=`critical-mass-sim-${Date.now()}.html`,w.click()}},"go").name("⬇ Download HTML report"),I.$children.append(z),I.close();const j=n.addFolder("Data");j.add({go:()=>{navigator.clipboard?.writeText(JSON.stringify(T,null,2))}},"go").name("Copy feel config JSON"),j.add({go:()=>{navigator.clipboard?.writeText(JSON.stringify(v,null,2))}},"go").name("Copy game config JSON"),j.add({go:()=>{Ae(),window.location.reload()}},"go").name("Reset all feel tuning"),j.add({go:()=>{localStorage.clear(),window.location.reload()}},"go").name("Reset everything (reload)"),j.close(),[s].forEach(r=>r.close())}function lt(n,e){const t=[`${n.totalGames} games in ${(n.durationMs/1e3).toFixed(1)} s${e?" (custom generator)":""}`];for(const i of n.difficulties){t.push(`
${i.difficulty.toUpperCase()}  ${i.targetCheck.inBand?"in band":"OUT OF BAND"}`);for(const o of L){const l=i.aggregate[o];t.push(`${o.padEnd(12)} pass ${(l.passRate*100).toFixed(0).padStart(3)}%  3★ ${(l.threeStarRate*100).toFixed(0).padStart(3)}%  chain ${l.meanChain.toFixed(1)}  p50 ${l.score.p50.toFixed(0)}`)}const a=i.levels.filter(o=>o.flags.length).length;t.push(`flagged ${a}/${i.levels.length} ${JSON.stringify(i.flagCounts)}`)}return t.join(`
`)}export{ht as createPanel};
