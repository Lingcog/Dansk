const o={noun:{key:"noun",dot:"#22c55e",text:"#4ade80",bg:"rgba(34, 197, 94, 0.13)",border:"rgba(34, 197, 94, 0.48)",label:"Substantiv / Pronomen"},verb:{key:"verb",dot:"#ef4444",text:"#f87171",bg:"rgba(239, 68, 68, 0.13)",border:"rgba(239, 68, 68, 0.5)",label:"Verbum (Plads 2)"},adj:{key:"adj",dot:"#f97316",text:"#fb923c",bg:"rgba(249, 115, 22, 0.13)",border:"rgba(249, 115, 22, 0.48)",label:"Adjektiv"},sted:{key:"sted",dot:"#0284c7",text:"#60a5fa",bg:"rgba(2, 132, 199, 0.15)",border:"rgba(56, 189, 248, 0.48)",label:"Sted"},tid:{key:"tid",dot:"#8b5cf6",text:"#c084fc",bg:"rgba(139, 92, 246, 0.15)",border:"rgba(167, 139, 250, 0.48)",label:"Tid"}},u="lingcog_skrive_farvekoder_v1";function k(){try{const e=localStorage.getItem(u);return e===null?!0:e==="1"}catch{return!0}}function h(e){try{localStorage.setItem(u,e?"1":"0")}catch{}}function v(e){return e==="person"||e==="kan_lide"||e==="to_verber"?o.noun:e==="tid"||e==="baggrund"||e==="droem_ramme"?o.tid:e==="sted"?o.sted:null}function y(e,n,t){return!t||!e?"":n?`border-color:${e.dot}; background:${e.bg}; color:#ffffff; box-shadow:0 0 0 1px ${e.dot};`:`border-color:${e.border};`}function g(e){const n=(e||"").trim().toLowerCase();return n?/^(for\s+\w+\s+år\s+siden|her\s+i\s+\w+\s+år|mandag|fredag|næste\s+uge|hver\s+uge|om\s+)/i.test(n)?o.tid:/^(i\s|på\s|ved\s|tæt\s+på\s|til\s+leje|sammen\s+med\s|alene\s+i\s)/i.test(n)?o.sted:/^(stor\s|grønt\s|søde|rigtig\s|meget\s|lys\s|rolig|stille|75\s+kvadratmeter)/i.test(n)?o.adj:o.noun:o.noun}function p(e){return(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function x(e,n,t){const i=p(e);return!t||!n?i:`<span class="ord-col-tok" style="background:${n.bg}; border-bottom:2px solid ${n.dot}; color:#f8fafc;">${i}</span>`}function C({mode:e,startCategory:n,draft:t,enabled:i}){const s=[],r=(l,f)=>{const b=(l||"").trim();b&&s.push({text:b,color:f})},c={dot:"#38bdf8",bg:"rgba(56, 189, 248, 0.14)"};if(e==="greeting")r(t.start,o.noun);else if(e==="at_clause")r(t.start,null),r(t.atSubj,o.noun),t.midAdv&&r(t.midAdv,c),r(t.atVerb,o.verb),r(t.object,g(t.object));else if(e==="kan_lide")r(t.start,o.noun),r(t.kanModal||"kan",o.verb),r(t.kanAdv,c),r(t.kanInf,o.verb),r(t.object,g(t.object));else if(e==="two_verbs"){const l=!!t.twoVerbInv;r(t.start,l?o.tid:o.noun),r(t.twoVerb1||"vil",o.verb),l&&r(t.invSubj,o.noun),t.midAdv&&r(t.midAdv,c),r(t.twoVerb2,o.verb),r(t.object,g(t.object))}else r(t.start,v(n)),r(t.verb,o.verb),e==="inversion"&&r(t.invSubj,o.noun),t.midAdv&&r(t.midAdv,c),e==="normal"&&t.skipStep3||r(t.object,g(t.object));if(s.length===0)return"";s[0].text=s[0].text.charAt(0).toUpperCase()+s[0].text.slice(1);let a=s.map(l=>x(l.text,l.color,i)).join(" ");if(e==="greeting")return/[,!.?]$/.test(s[0].text)||(a+=","),a;const d=(t.ext||"").trim();if(d){const l=d.startsWith(",")||d.startsWith(".")?"":" ";a+=`${l}<span style="color:#cbd5e1;">${p(d)}</span>`}const m=d||s[s.length-1].text;return/[.!?]$/.test(m)||(a+="."),a}function $(e,n=null){const t=n||{},i=e?t.toggleOn||"Farvekoder: Til":t.toggleOff||"Farvekoder: Fra";return`
        <div class="ord-col-bar">
            <div class="ord-col-legend ${e?"":"muted"}">
                ${Object.values(o).map(s=>`
                    <span class="ord-col-item">
                        <span class="ord-col-dot" style="background:${s.dot};"></span>
                        <span style="color:${e?s.text:"#64748b"};">${t[s.key]||s.label}</span>
                    </span>
                `).join("")}
            </div>
            <button type="button" class="ord-col-toggle ${e?"on":""}" data-toggle-color-codes="1">
                <span>${i}</span>
            </button>
        </div>
    `}function w(){if(document.getElementById("ordstilling-color-codes-styles"))return;const e=document.createElement("style");e.id="ordstilling-color-codes-styles",e.textContent=`
        .ord-col-bar {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 0.55rem;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 11px;
            padding: 0.5rem 0.8rem;
            margin-bottom: 0.85rem;
        }
        .ord-col-legend {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.45rem 0.9rem;
            font-size: 0.75rem;
            font-weight: 700;
            transition: opacity 0.16s ease;
        }
        .ord-col-legend.muted { opacity: 0.45; }
        .ord-col-item {
            display: inline-flex;
            align-items: center;
            gap: 0.32rem;
        }
        .ord-col-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            display: inline-block;
            flex-shrink: 0;
        }
        .ord-col-toggle {
            background: transparent;
            border: 1px solid rgba(203, 213, 225, 0.22);
            color: #94a3b8;
            padding: 0.26rem 0.65rem;
            border-radius: 999px;
            font-size: 0.74rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s ease;
            flex-shrink: 0;
        }
        .ord-col-toggle:hover { border-color: #4c9ba6; color: #f1f5f9; }
        .ord-col-toggle.on {
            background: rgba(43, 110, 120, 0.28);
            border-color: #4c9ba6;
            color: #e2f5f7;
        }
        .ord-col-tok {
            display: inline-block;
            padding: 0.04rem 0.34rem;
            border-radius: 5px;
            margin: 0.08rem 0.04rem;
            line-height: 1.45;
        }
    `,document.head.appendChild(e)}export{o as O,g as a,C as b,y as c,v as d,w as e,k as g,$ as r,h as s};
