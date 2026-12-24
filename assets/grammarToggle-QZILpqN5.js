import{h as r}from"./translations-bundle-fVTytiEd.js";import{r as l}from"./designSystemIcons-BbycS5p3.js";const g="ordstilling_show_grammar";function m(){return localStorage.getItem(g)==="true"}function c(a){localStorage.setItem(g,a?"true":"false")}function u(a,n=null){const o=document.createElement("div");o.className="grammar-toggle-bar";let t=m();const e=document.createElement("button");e.type="button",e.className=`grammar-toggle-pill ${t?"active":""}`;function s(){e.className=`grammar-toggle-pill ${t?"active":""}`,e.innerHTML=`
            <span class="toggle-icon">${l("graduationCap","🎓",{size:18})}</span>
            <span class="toggle-text">${r("grammar_terms_toggle")||"Grammatiske fagudtryk:"}</span>
            <span class="toggle-badge ${t?"on":"off"}">${t?r("toggle_on")||"TIL":r("toggle_off")||"FRA"}</span>
        `,a&&a.classList.toggle("grammar-mode-active",t),typeof n=="function"&&n(t)}return e.onclick=()=>{t=!t,c(t),s()},s(),o.appendChild(e),o}export{u as c};
