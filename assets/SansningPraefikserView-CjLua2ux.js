import{r as J,c as W,s as k}from"./SansningIntegration-FqHezUPq.js";import"./index-CcpUiu8l.js";import"./translations-bundle-YTSO-kTR.js";function X(q,y,C={}){q.innerHTML="";const o=document.createElement("div");o.className="sansning-station-view",o.dataset.siEnhanced="true",o.style.maxWidth="960px",o.style.margin="0 auto",o.style.padding="1rem 1rem 3rem";const B=document.createElement("style");B.textContent=`
        .spfx-topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin: 0.9rem 0 1.05rem;
        }
        .spfx-back-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #e2e8f0;
            border-radius: 999px;
            padding: 0.44rem 0.92rem;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
        }
        .spfx-back-btn:hover {
            border-color: rgba(203, 213, 225, 0.42);
            color: #ffffff;
            background: #222b38;
        }
        .spfx-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: rgba(43, 110, 120, 0.22);
            border: 1px solid rgba(94, 234, 212, 0.28);
            color: #99f6e4;
            border-radius: 999px;
            padding: 0.34rem 0.82rem;
            font-size: 0.78rem;
            font-weight: 800;
            letter-spacing: 0.02em;
        }
        .spfx-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.25rem 1.35rem;
            margin-bottom: 1.1rem;
        }
        .spfx-hero-head {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.75rem;
        }
        .spfx-title {
            margin: 0.45rem 0 0.35rem;
            font-size: 1.45rem;
            font-weight: 800;
            color: #f8fafc;
            line-height: 1.25;
        }
        .spfx-sub {
            margin: 0;
            font-size: 0.94rem;
            color: #94a3b8;
            line-height: 1.55;
            max-width: 72ch;
        }
        .spfx-why-box {
            margin-top: 0.85rem;
            padding: 0.8rem 1rem;
            border-left: 3px solid #fbbf24;
            background: rgba(15, 20, 27, 0.9);
            border-radius: 10px;
            font-size: 0.9rem;
            color: #cbd5e1;
            line-height: 1.55;
        }
        .spfx-why-box strong {
            color: #fde68a;
        }
        .spfx-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #e2e8f0;
            border-radius: 999px;
            padding: 0.42rem 0.88rem;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
            transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
        }
        .spfx-btn:hover {
            border-color: rgba(203, 213, 225, 0.44);
            color: #ffffff;
        }
        .spfx-btn.primary {
            background: #2b6e78;
            border-color: #3d8b96;
            color: #ffffff;
        }
        .spfx-btn.primary:hover {
            background: #35838f;
        }
        .spfx-btn.amber {
            border-color: rgba(251, 191, 36, 0.45);
            color: #fde68a;
        }
        .spfx-lab-kicker {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.85rem;
        }
        .spfx-kicker-label {
            font-size: 0.76rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #fbbf24;
        }
        .spfx-pair-pills {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(195px, 1fr));
            gap: 0.55rem;
            margin-bottom: 0.85rem;
        }
        .spfx-pair-pill {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.16);
            color: #cbd5e1;
            border-radius: 12px;
            padding: 0.62rem 0.85rem;
            text-align: left;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            gap: 0.15rem;
            transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
        }
        .spfx-pair-pill:hover {
            border-color: rgba(203, 213, 225, 0.4);
            color: #f8fafc;
        }
        .spfx-pair-pill.active {
            background: rgba(43, 110, 120, 0.26);
            border-color: #38bdf8;
            color: #f8fafc;
        }
        .spfx-pair-pill strong {
            font-size: 0.9rem;
            font-weight: 800;
        }
        .spfx-pair-pill small {
            font-size: 0.76rem;
            color: #94a3b8;
        }
        .spfx-pair-pill.active small {
            color: #bae6fd;
        }
        .spfx-mode-switch {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.55rem;
            margin-bottom: 0.9rem;
        }
        .spfx-mode-btn {
            background: #0f141b;
            border: 1.5px solid rgba(203, 213, 225, 0.18);
            color: #94a3b8;
            border-radius: 12px;
            padding: 0.62rem 0.9rem;
            font-size: 0.88rem;
            font-weight: 800;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.45rem;
            transition: all 0.15s ease;
        }
        .spfx-mode-btn:hover {
            color: #f1f5f9;
            border-color: rgba(203, 213, 225, 0.38);
        }
        .spfx-mode-btn.active-cool {
            background: rgba(56, 189, 248, 0.14);
            border-color: #38bdf8;
            color: #e0f2fe;
        }
        .spfx-mode-btn.active-warm {
            background: rgba(251, 191, 36, 0.16);
            border-color: #fbbf24;
            color: #fef3c7;
        }
        .spfx-stage {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 0.95rem 1.05rem;
        }
        .spfx-sent-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.65rem;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.72rem 0.95rem;
            margin-top: 0.75rem;
        }
        .spfx-sent-text {
            font-size: 1.05rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.4;
        }
        .spfx-hl-warm {
            color: #fbbf24;
            font-weight: 900;
        }
        .spfx-hl-cool {
            color: #38bdf8;
            font-weight: 900;
        }
        .spfx-sent-note {
            margin: 0.6rem 0 0;
            font-size: 0.87rem;
            color: #94a3b8;
            line-height: 1.48;
        }
        .spfx-tabs {
            display: flex;
            gap: 0.45rem;
            flex-wrap: wrap;
            margin-bottom: 1rem;
        }
        .spfx-tab {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #94a3b8;
            border-radius: 999px;
            padding: 0.5rem 0.98rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .spfx-tab:hover {
            color: #f1f5f9;
            border-color: rgba(203, 213, 225, 0.36);
        }
        .spfx-tab.active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .spfx-core-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(265px, 1fr));
            gap: 0.85rem;
        }
        .spfx-core-card {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1rem 1.05rem;
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
        }
        .spfx-core-head {
            display: flex;
            align-items: center;
            gap: 0.65rem;
        }
        .spfx-core-icon {
            width: 40px;
            height: 40px;
            border-radius: 10px;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .spfx-core-title {
            margin: 0;
            font-size: 1rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .spfx-core-tags {
            font-size: 0.78rem;
            font-weight: 700;
            color: #fbbf24;
            margin-top: 0.1rem;
        }
        .spfx-core-desc {
            margin: 0;
            font-size: 0.85rem;
            color: #94a3b8;
            line-height: 1.45;
        }
        .spfx-ex-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .spfx-ex-chip {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #e2e8f0;
            border-radius: 9px;
            padding: 0.34rem 0.62rem;
            font-size: 0.81rem;
            font-weight: 700;
            cursor: pointer;
            transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
        }
        .spfx-ex-chip:hover {
            border-color: rgba(203, 213, 225, 0.42);
            color: #ffffff;
        }
        .spfx-ex-chip.active {
            background: rgba(43, 110, 120, 0.32);
            border-color: #fbbf24;
            color: #fef3c7;
        }
        .spfx-ex-detail {
            margin-top: 0.15rem;
            padding: 0.7rem 0.82rem;
            background: #151a21;
            border: 1px solid rgba(251, 191, 36, 0.3);
            border-radius: 10px;
            font-size: 0.84rem;
            color: #cbd5e1;
            line-height: 1.48;
        }
        .spfx-ex-detail-sent {
            color: #f8fafc;
            font-weight: 700;
            margin-bottom: 0.28rem;
        }
        .spfx-steps-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
            gap: 0.55rem;
            margin-bottom: 0.9rem;
        }
        .spfx-step-btn {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.16);
            border-radius: 12px;
            padding: 0.7rem 0.82rem;
            text-align: left;
            cursor: pointer;
            color: #cbd5e1;
            display: flex;
            flex-direction: column;
            gap: 0.2rem;
            transition: border-color 0.15s ease, background 0.15s ease;
        }
        .spfx-step-btn:hover {
            border-color: rgba(203, 213, 225, 0.4);
        }
        .spfx-step-btn.active {
            background: rgba(43, 110, 120, 0.28);
            border-color: #fbbf24;
            color: #f8fafc;
        }
        .spfx-step-num {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #fbbf24;
        }
        .spfx-step-title {
            font-size: 0.88rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .spfx-step-sub {
            font-size: 0.77rem;
            color: #94a3b8;
        }
        .spfx-q-box {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 14px;
            padding: 1.05rem 1.15rem;
        }
        .spfx-q-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.6rem;
            font-size: 0.79rem;
            font-weight: 800;
            color: #94a3b8;
        }
        .spfx-q-visual {
            display: flex;
            align-items: center;
            gap: 0.9rem;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 0.75rem 0.95rem;
            margin-bottom: 0.8rem;
            flex-wrap: wrap;
        }
        .spfx-q-prompt {
            font-size: 1.03rem;
            font-weight: 700;
            color: #f8fafc;
            margin-bottom: 0.8rem;
            line-height: 1.48;
        }
        .spfx-opts {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
        }
        .spfx-opts.col {
            flex-direction: column;
        }
        .spfx-opt-btn {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.22);
            color: #f8fafc;
            border-radius: 11px;
            padding: 0.6rem 1.02rem;
            font-size: 0.94rem;
            font-weight: 800;
            cursor: pointer;
            text-align: left;
            transition: border-color 0.15s ease, background 0.15s ease;
        }
        .spfx-opt-btn:hover:not(:disabled) {
            border-color: rgba(203, 213, 225, 0.5);
        }
        .spfx-opt-btn.correct {
            background: rgba(22, 163, 74, 0.22);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .spfx-opt-btn.wrong {
            background: rgba(220, 38, 38, 0.2);
            border-color: #f87171;
            color: #fecaca;
        }
        .spfx-fb {
            margin-top: 0.8rem;
            padding: 0.72rem 0.92rem;
            border-radius: 10px;
            font-size: 0.9rem;
            line-height: 1.48;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.65rem;
        }
        .spfx-fb.ok {
            background: rgba(22, 163, 74, 0.14);
            border: 1px solid rgba(74, 222, 128, 0.35);
            color: #bbf7d0;
        }
        .spfx-fb.no {
            background: rgba(251, 191, 36, 0.12);
            border: 1px solid rgba(251, 191, 36, 0.35);
            color: #fde68a;
        }
        @media (max-width: 600px) {
            .spfx-mode-switch {
                grid-template-columns: 1fr;
            }
        }
    `,o.appendChild(B);const w='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',_='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',L='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',u=[{id:"fokus_skifte",label:"be- (Fokus-skifte)",sub:"røve fra ham → berøve ham",prefix:"be-",baseVerb:"røvede",prefVerb:"berøvede",bufferWord:"fra",distantObj:"pengene",directTarget:"ham",afstand:{sentenceHtml:'Han røvede <span class="spfx-hl-cool">pengene</span> <span class="spfx-hl-cool">fra</span> ham.',speak:"Han røvede pengene fra ham.",note:'Uden præfiks rammer handlingen pengene først - og småordet "fra" skaber afstand til personen.'},direkte:{sentenceHtml:'Han <span class="spfx-hl-warm">be</span>røvede <span class="spfx-hl-warm">ham</span> pengene.',speak:"Han berøvede ham pengene.",note:'Med fast snude (be-) svinger projektøren direkte over på personen ("ham") som den ramte.'}},{id:"direkte_greb",label:"be- (Direkte greb)",sub:"arbejde på → bearbejde",prefix:"be-",baseVerb:"arbejder",prefVerb:"bearbejder",bufferWord:"på",distantObj:"teksten (del)",directTarget:"hele teksten",afstand:{sentenceHtml:'Hun arbejder <span class="spfx-hl-cool">på</span> teksten.',speak:"Hun arbejder på teksten.",note:'Småordet "på" virker som en buffer: hun er i gang ved overfladen af teksten.'},direkte:{sentenceHtml:'Hun <span class="spfx-hl-warm">be</span>arbejder <span class="spfx-hl-warm">teksten</span>.',speak:"Hun bearbejder teksten.",note:"Bufferen forsvinder: med be- griber hun direkte fat om hele teksten og former den helt igennem."}},{id:"retning_fast",label:"på- / over- (Retning & fastgørelse)",sub:"minde om / tale med → påminde / overtale",prefix:"på- / over-",baseVerb:"mindede / talte",prefVerb:"påmindede / overtalte",bufferWord:"om / med",distantObj:"mødet",directTarget:"mig / ham",afstand:{sentenceHtml:'Han mindede mig <span class="spfx-hl-cool">om</span> mødet · De talte <span class="spfx-hl-cool">med</span> ham.',speak:"Han mindede mig om mødet. De talte med ham.",note:'Småordene "om" og "med" holder en løs afstand mellem taleren, personen og emnet.'},direkte:{sentenceHtml:'Han <span class="spfx-hl-warm">på</span>mindede mig · De <span class="spfx-hl-warm">over</span>talte <span class="spfx-hl-warm">ham</span>.',speak:"Han påmindede mig. De overtalte ham.",note:"Retningsknappen foran låser grebet: på- sætter beskeden direkte på modtageren, og over- flytter ham hen over grænsen."}}];function R(e,n){return n==="direkte"?`
            <svg viewBox="0 0 460 148" width="100%" style="max-width:520px; display:block; margin:0 auto;" role="img" aria-label="Projektør med præfiks rammer målet direkte">
                <rect x="6" y="8" width="448" height="132" rx="14" fill="#151a21" stroke="rgba(251,191,36,0.45)" stroke-width="1.6"/>

                <!-- Fast snude (præfiks) + verbum -->
                <rect x="20" y="44" width="64" height="44" rx="10" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="2.2"/>
                <text x="52" y="70" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="900">${e.prefix}</text>
                <rect x="86" y="44" width="82" height="44" rx="10" fill="#1a212b" stroke="#38bdf8" stroke-width="1.6"/>
                <text x="127" y="70" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">${e.prefVerb}</text>
                <text x="94" y="126" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">Fast snude foran</text>

                <!-- Kraftig projektør-kegle direkte på målet -->
                <polygon points="168,54 316,22 316,110 168,78" fill="rgba(251,191,36,0.18)"/>
                <polygon points="168,60 316,38 316,94 168,72" fill="rgba(56,189,248,0.14)"/>
                <line x1="170" y1="66" x2="304" y2="66" stroke="#fbbf24" stroke-width="2.6"/>
                <polygon points="314,66 300,59 300,73" fill="#fbbf24"/>

                <!-- Direkte oplyst mål -->
                <circle cx="378" cy="66" r="44" fill="rgba(251,191,36,0.12)" stroke="rgba(251,191,36,0.45)" stroke-width="1.5"/>
                <rect x="322" y="42" width="112" height="48" rx="12" fill="rgba(43,110,120,0.38)" stroke="#fbbf24" stroke-width="2.2"/>
                <text x="378" y="61" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="800">DIREKTE TRÆFFER</text>
                <text x="378" y="78" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="900">${e.directTarget}</text>
                <text x="378" y="126" text-anchor="middle" fill="#99f6e4" font-size="10.5" font-weight="800">Ingen buffer - fuldt lys</text>
            </svg>
        `:`
                <svg viewBox="0 0 460 148" width="100%" style="max-width:520px; display:block; margin:0 auto;" role="img" aria-label="Projektør med afstand og buffer">
                    <rect x="6" y="8" width="448" height="132" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.4"/>
                    <!-- Verb-lampe uden præfiks -->
                    <rect x="22" y="44" width="108" height="44" rx="10" fill="#1a212b" stroke="#38bdf8" stroke-width="1.8"/>
                    <text x="76" y="63" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="700">VERBUM</text>
                    <text x="76" y="79" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">${e.baseVerb}</text>

                    <!-- Svag, kort lyskegle der rammer bufferen -->
                    <polygon points="130,58 214,34 214,98 130,74" fill="rgba(56,189,248,0.14)"/>
                    <line x1="130" y1="66" x2="206" y2="66" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4"/>
                    <polygon points="212,66 202,60 202,72" fill="#38bdf8"/>

                    <!-- Stiplet buffer / småord -->
                    <line x1="224" y1="26" x2="224" y2="112" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 4"/>
                    <rect x="192" y="49" width="64" height="32" rx="8" fill="#0f141b" stroke="#38bdf8" stroke-width="1.6"/>
                    <text x="224" y="69" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="800">${e.bufferWord}</text>
                    <text x="224" y="126" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-weight="700">Buffer / afstand</text>

                    <!-- Fjernere mål i skygge -->
                    <line x1="262" y1="66" x2="314" y2="66" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 4"/>
                    <rect x="320" y="42" width="116" height="48" rx="12" fill="#1a212b" stroke="#475569" stroke-width="1.5" stroke-dasharray="5 4"/>
                    <text x="378" y="62" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">PÅ AFSTAND</text>
                    <text x="378" y="79" text-anchor="middle" fill="#cbd5e1" font-size="12" font-weight="800">${e.distantObj}</text>
                    <text x="378" y="126" text-anchor="middle" fill="#64748b" font-size="10.5" font-weight="700">Lyset dæmpes undervejs</text>
                </svg>
            `}const V=[{id:"fokus",title:"Fokusknappen",tags:"be- · for- · er-",desc:"Svinger projektøren tæt ind på målet, så handlingen griber hele tingen, personen eller indsigten direkte.",iconSvg:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',examples:[{label:"røve → berøve",sent:"De berøvede ham hans sidste håb.",explain:"Uden be- fokuserer vi på det stjålne; med be- rammer projektøren direkte personen."},{label:"arbejde → bearbejde",sent:"Hun bearbejder materialet grundigt.",explain:"At arbejde på noget er at røre ved det; at bearbejde er at gennemforme hele tingen."},{label:"røre → berøre",sent:"Talens ord berørte hele salen.",explain:"Berøre samler kontakten og gør modtageren til direkte mål for virkningen."},{label:"skrive → beskrive",sent:"Han beskriver huset i detaljer.",explain:"At skrive om holder afstand; at beskrive griber hele huset med ordene."},{label:"klar → forklare",sent:"Læreren forklarer opgaven roligt.",explain:"For- gør noget til en ny tilstand: at gøre noget uklart helt klart for lytteren."},{label:"fordele → forfordele",sent:"Ingen må forfordeles i fordelingen.",explain:"For- kan også skubbe noget skævt: at give nogen en mindre del end de andre."},{label:"hindre → forhindre",sent:"Regnen forhindrede festen i haven.",explain:"For- lukker vejen helt af, så begivenheden ikke kan ske."},{label:"kende → erkende",sent:"Han erkendte sin fejl med det samme.",explain:"Er- trækker en dyb indsigt frem i lyset: man ser og accepterer sandheden."},{label:"fare → erfare",sent:"Hun erfarede hurtigt, hvordan systemet virker.",explain:"Fra at rejse gennem noget til at stå tilbage med levet viden i kroppen."}]},{id:"retning",title:"Retningsknappen",tags:"på- · over- · af- · ud-/ind-/op-/ned-/til-/fra-",desc:"Sætter en fysisk retning fast foran på verbet: hen på en flade, hen over en grænse, væk fra eller ind i en ramme.",iconSvg:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="12" x2="17" y2="12"/><polygon points="21,12 15,8 15,16" fill="#38bdf8" stroke="none"/><path d="M5 18 Q12 6 19 6" fill="none" stroke="#fbbf24" stroke-width="1.8"/></svg>',examples:[{label:"påstå",sent:"Han påstår, at toget var forsinket.",explain:"På- presser en påstand fast ned på bordet som noget man står fast på."},{label:"påminde",sent:"Jeg påmindede kollegaen om fristen.",explain:"På- sætter en besked direkte på modtageren i stedet for blot at nævne emnet."},{label:"pålægge",sent:"Reglerne pålægger os at melde afbud.",explain:"På- lægger en konkret byrde eller pligt oven på nogen."},{label:"overblik",sent:"Hun har et roligt overblik over projektet.",explain:"Over- løfter blikket op over hele landskabet på én gang."},{label:"overbevise",sent:"Eksemplet overbeviste hele gruppen.",explain:"Over- flytter den anden hen over tvivlens grænse til sikkerhed."},{label:"overraske",sent:"Besøget overraskede hende fuldstændigt.",explain:"Over- kommer pludseligt ind over én, før man når at forberede sig."},{label:"aflevere",sent:"Han afleverer nøglen i receptionen.",explain:"Af- løsriver tingen fra din hånd og giver den videre."},{label:"afslå",sent:"Hun afslog tilbuddet venligt.",explain:"Af- skubber noget væk fra sig, så forbindelsen brydes."},{label:"indsende",sent:"Vi indsender ansøgningen i dag.",explain:"Ind- styrer bevægelsen ind i en modtagende ramme eller kasse."},{label:"udtale",sent:"Hun udtaler alle vokaler tydeligt.",explain:"Ud- sender lyden ud fra munden og ud i rummet."},{label:"optage",sent:"Han optager en kort besked på telefonen.",explain:"Op- samler noget op og gemmer det i en beholder eller på et hold."},{label:"tilbyde",sent:"De tilbyder kaffe til alle gæster.",explain:"Til- rækker noget frem i retning mod en modtager."}]},{id:"modsaetning",title:"Modsætning & gentagelse",tags:"u- · mis- · gen- · sam-",desc:"Vender fortegnet om, viser et skævt greb, drejer hjulet én omgang til eller samler to kræfter i ét fælles spor.",iconSvg:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.2-5.1"/><polygon points="20,4 19,10 14,7" fill="#4ade80" stroke="none"/></svg>',examples:[{label:"mulig → umulig",sent:"Det føles umuligt uden en plan.",explain:"U- vender hele billedet til det modsatte: vejen er lukket."},{label:"forklarlig → uforklarlig",sent:"Lyden var helt uforklarlig.",explain:"U- ophæver det, man ellers kan gribe og forklare."},{label:"forstå → misforstå",sent:"Jeg misforstod tidspunktet for mødet.",explain:"Mis- betyder at ramme ved siden af målet: man greb skævt."},{label:"bruge → misbruge",sent:"Man må ikke misbruge andres tillid.",explain:"Mis- viser, at brugen går i en skadelig eller forkert retning."},{label:"anvende → genanvende",sent:"Vi genanvender flasker og papir.",explain:"Gen- drejer tingen tilbage i kredsløbet til endnu en runde."},{label:"kende → genkende",sent:"Hun genkendte straks stemmen i telefonen.",explain:"Gen- kobler nuet sammen med et billede, man allerede har mødt før."},{label:"arbejde → samarbejde",sent:"Holdet samarbejder om løsningen.",explain:"Sam- trækker flere hænder ind mod det samme fælles punkt."}]}],x=[{num:"Trin 1",title:"Afstand via småord",short:"Kun en del berøres",sentenceHtml:'De spiste <span class="spfx-hl-cool">af</span> bøffen &nbsp;·&nbsp; Hun læste <span class="spfx-hl-cool">i</span> bogen.',speak:"De spiste af bøffen. Hun læste i bogen.",explain:"Småordet (af / i) holder en lille afstand. Handlingen rører kun ved en del af tingen - resten er stadig tilbage."},{num:"Trin 2",title:"Direkte træffer",short:"Helheden rammes",sentenceHtml:'De spiste <span class="spfx-hl-warm">bøffen</span> &nbsp;·&nbsp; Hun <span class="spfx-hl-warm">be</span>arbejdede <span class="spfx-hl-warm">teksten</span>.',speak:"De spiste bøffen. Hun bearbejdede teksten.",explain:"Småordet er væk (ofte med be- foran verbet). Nu rammer projektøren hele tingen fra kant til kant."},{num:"Trin 3",title:"Modtager helt frem til verbet",short:"Lyset flytter til personen",sentenceHtml:'De sendte pengene <span class="spfx-hl-cool">til</span> Marie &nbsp;→&nbsp; De sendte <span class="spfx-hl-warm">Marie</span> pengene.',speak:"De sendte pengene til Marie. De sendte Marie pengene.",explain:'Når "til" forsvinder, rykker personen (Marie) helt ind ved siden af verbet. Projektøren flytter fra rejsen til modtageren.'},{num:"Trin 4",title:"Hovedrolle (få-passiv)",short:"Modtageren overtager scenen",sentenceHtml:'Forældrene forærede hende pengene &nbsp;→&nbsp; <span class="spfx-hl-warm">Hun fik</span> foræret pengene.',speak:"Forældrene forærede hende pengene. Hun fik foræret pengene.",explain:'På sidste trin træder modtageren helt frem på plads 1 som hovedrolle med "fik". Giveren træder ud i kulissen.'}];function N(e){const n=[{x1:72,x2:145,label:"Delvis berøring (af / i)",color:"#38bdf8",targetCx:365},{x1:72,x2:245,label:"Direkte greb om helheden",color:"#fbbf24",targetCx:315},{x1:72,x2:200,label:"Personen rykker helt ind",color:"#fbbf24",targetCx:215},{x1:72,x2:120,label:"Modtageren på plads 1",color:"#4ade80",targetCx:105}],r=n[e]||n[0];return`
            <svg viewBox="0 0 460 148" width="100%" style="max-width:520px; display:block; margin:0 auto;" role="img" aria-label="Projektøren på scenen trin ${e+1}">
                <rect x="6" y="8" width="448" height="132" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.4"/>
                <!-- Scenegulv -->
                <line x1="28" y1="108" x2="432" y2="108" stroke="#334155" stroke-width="1.5"/>

                <!-- Projektør-lampe øverst til venstre -->
                <polygon points="34,24 62,18 68,38 40,44" fill="#1e293b" stroke="${r.color}" stroke-width="1.8"/>
                <polygon points="65,24 ${r.targetCx+42},106 ${r.targetCx-42},106 58,40" fill="${e===0?"rgba(56,189,248,0.12)":e===3?"rgba(74,222,128,0.16)":"rgba(251,191,36,0.16)"}"/>

                ${e===0?`
                    <!-- Trin 1: Verbum -> buffer -> kun en del -->
                    <rect x="44" y="64" width="90" height="36" rx="9" fill="#1a212b" stroke="#475569" stroke-width="1.5"/>
                    <text x="89" y="86" text-anchor="middle" fill="#cbd5e1" font-size="11.5" font-weight="800">spiste / læste</text>
                    <rect x="172" y="68" width="58" height="28" rx="7" fill="#0f141b" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3"/>
                    <text x="201" y="86" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">af / i</text>
                    <rect x="310" y="56" width="110" height="44" rx="10" fill="#1a212b" stroke="#475569" stroke-width="1.5"/>
                    <rect x="310" y="56" width="38" height="44" rx="10" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="1.6"/>
                    <text x="365" y="82" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="800">del af tingen</text>
                `:""}

                ${e===1?`
                    <!-- Trin 2: Præfiks/verbum -> hele objektet lyser -->
                    <rect x="44" y="62" width="118" height="38" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.8"/>
                    <text x="103" y="85" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="800">be-arbejdede</text>
                    <line x1="166" y1="81" x2="246" y2="81" stroke="#fbbf24" stroke-width="2.4"/>
                    <polygon points="254,81 242,75 242,87" fill="#fbbf24"/>
                    <rect x="260" y="56" width="128" height="44" rx="10" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="324" y="82" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">HELE TEKSTEN</text>
                `:""}

                ${e===2?`
                    <!-- Trin 3: Verbum + Modtager helt tæt på -->
                    <rect x="40" y="62" width="84" height="38" rx="9" fill="#1a212b" stroke="#38bdf8" stroke-width="1.6"/>
                    <text x="82" y="85" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="800">sendte</text>
                    <rect x="148" y="54" width="122" height="46" rx="11" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="209" y="74" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800">MODTAGER TÆT PÅ</text>
                    <text x="209" y="90" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="900">MARIE</text>
                    <rect x="292" y="64" width="116" height="36" rx="9" fill="#1a212b" stroke="#475569" stroke-width="1.4"/>
                    <text x="350" y="86" text-anchor="middle" fill="#94a3b8" font-size="11.5" font-weight="700">pengene</text>
                `:""}

                ${e===3?`
                    <!-- Trin 4: Modtager på plads 1 som hovedrolle -->
                    <rect x="44" y="52" width="126" height="48" rx="12" fill="rgba(74,222,128,0.2)" stroke="#4ade80" stroke-width="2.3"/>
                    <text x="107" y="72" text-anchor="middle" fill="#86efac" font-size="9.5" font-weight="800">HOVEDROLLE (PLADS 1)</text>
                    <text x="107" y="89" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900">HUN FIK</text>
                    <rect x="190" y="62" width="114" height="38" rx="9" fill="#1a212b" stroke="#38bdf8" stroke-width="1.5"/>
                    <text x="247" y="85" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="800">foræret pengene</text>
                    <rect x="324" y="66" width="98" height="32" rx="8" fill="#0f141b" stroke="#334155" stroke-width="1.2" stroke-dasharray="4 3"/>
                    <text x="373" y="86" text-anchor="middle" fill="#64748b" font-size="10.5" font-weight="700">(giver i kulisse)</text>
                `:""}

                <text x="230" y="128" text-anchor="middle" fill="${r.color}" font-size="11" font-weight="800">${r.label}</text>
            </svg>
        `}const F={be:`
            <svg viewBox="0 0 120 84" width="108" height="76" aria-hidden="true">
                <rect x="2" y="2" width="116" height="80" rx="10" fill="#0f141b" stroke="#334155" stroke-width="1.3"/>
                <polygon points="16,32 34,26 34,56 16,50" fill="#1e293b" stroke="#fbbf24" stroke-width="1.8"/>
                <polygon points="34,30 92,14 92,68 34,52" fill="rgba(251,191,36,0.2)"/>
                <circle cx="92" cy="41" r="16" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="2.2"/>
                <circle cx="92" cy="41" r="5" fill="#fde68a"/>
            </svg>
        `,over:`
            <svg viewBox="0 0 120 84" width="108" height="76" aria-hidden="true">
                <rect x="2" y="2" width="116" height="80" rx="10" fill="#0f141b" stroke="#334155" stroke-width="1.3"/>
                <rect x="52" y="42" width="16" height="28" rx="3" fill="#334155" stroke="#64748b" stroke-width="1.4"/>
                <path d="M22 60 Q60 10 92 46" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
                <polygon points="98,53 85,48 94,39" fill="#38bdf8"/>
            </svg>
        `,af:`
            <svg viewBox="0 0 120 84" width="108" height="76" aria-hidden="true">
                <rect x="2" y="2" width="116" height="80" rx="10" fill="#0f141b" stroke="#334155" stroke-width="1.3"/>
                <rect x="18" y="26" width="28" height="32" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.6"/>
                <line x1="54" y1="42" x2="90" y2="42" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
                <polygon points="100,42 88,35 88,49" fill="#fbbf24"/>
                <line x1="50" y1="22" x2="50" y2="62" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 3"/>
            </svg>
        `,mis:`
            <svg viewBox="0 0 120 84" width="108" height="76" aria-hidden="true">
                <rect x="2" y="2" width="116" height="80" rx="10" fill="#0f141b" stroke="#334155" stroke-width="1.3"/>
                <circle cx="88" cy="42" r="15" fill="none" stroke="#475569" stroke-width="1.8" stroke-dasharray="4 3"/>
                <line x1="20" y1="54" x2="64" y2="24" stroke="#f87171" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="56" y1="18" x2="72" y2="34" stroke="#f87171" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="72" y1="18" x2="56" y2="34" stroke="#f87171" stroke-width="2.6" stroke-linecap="round"/>
            </svg>
        `,gen:`
            <svg viewBox="0 0 120 84" width="108" height="76" aria-hidden="true">
                <rect x="2" y="2" width="116" height="80" rx="10" fill="#0f141b" stroke="#334155" stroke-width="1.3"/>
                <path d="M84 42 A24 24 0 1 1 74 22" fill="none" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
                <polygon points="82,28 76,14 66,24" fill="#4ade80"/>
            </svg>
        `},g=[{type:"situation",kicker:"Situation 1 · Direkte greb eller i gang?",prompt:"Redaktøren skal gennemgå hele manuskriptet fra start til slut, så det er klar til tryk. Hvilken formulering viser det direkte helhedsgreb?",options:["Hun arbejder på materialet.","Hun bearbejder materialet."],correct:1,speak:"Hun bearbejder materialet.",feedback:'Med be- fjerner du bufferen "på" og sætter projektøren direkte på hele materialet.'},{type:"situation",kicker:"Situation 2 · Hvem rammes direkte?",prompt:"Du vil sætte hele projektøren på personen, der mistede sine penge - ikke kun på selve pengene. Hvad vælger du?",options:["De berøvede ham pengene.","De røvede pengene fra ham."],correct:0,speak:"De berøvede ham pengene.",feedback:'Berøve fjerner "fra" og sætter personen ("ham") direkte ind foran projektøren.'},{type:"situation",kicker:"Situation 3 · Fast besked på modtageren",prompt:"Du sender en kort, direkte besked til din kollega, så fristen ikke bliver glemt. Hvilken sætning rammer kollegaen direkte med retningsknap?",options:["Jeg mindede om mødet i morges.","Jeg påmindede kollegaen om fristen."],correct:1,speak:"Jeg påmindede kollegaen om fristen.",feedback:"På- sætter påmindelsen direkte fast på kollegaen som modtager."},{type:"situation",kicker:"Situation 4 · Hen over grænsen til et ja",prompt:"Han ville først ikke med, men vennerne fik ham til at skifte mening. Hvad skete der?",options:["De talte til ham i en time.","De overtalte ham til at tage med."],correct:1,speak:"De overtalte ham til at tage med.",feedback:"Over- viser bevægelsen hen over modstandens grænse: de flyttede ham til et ja."},{type:"situation",kicker:"Situation 5 · Gribe hele tingen med ord",prompt:"Ejendomsmægleren giver et samlet billede af hele huset i annoncen. Hvilken sætning giver det mest direkte greb om huset?",options:["Hun beskriver huset grundigt.","Hun skriver om huset i sin notesbog."],correct:0,speak:"Hun beskriver huset grundigt.",feedback:'Be- fjerner "om" og gør hele huset til det direkte mål for beskrivelsen.'},{type:"visual",kicker:"Billed-opgave 6 · Hvilket præfiks passer til billedet?",visualKey:"be",visualCaption:"Projektør direkte på målet",prompt:"Hun ___ teksten grundigt, før den bliver sendt ud.",options:["be- (bearbejder)","af- (afarbejder)","u- (uarbejder)"],correct:0,speak:"Hun bearbejder teksten grundigt, før den bliver sendt ud.",feedback:"Projektøren er be-: den griber direkte om hele teksten uden buffer."},{type:"visual",kicker:"Billed-opgave 7 · Hvilket præfiks passer til billedet?",visualKey:"over",visualCaption:"Pil hen over en grænse",prompt:"Han ___ hende til at prøve den nye cykelrute.",options:["af- (aftalte)","over- (overtalte)","gen- (gentalte)"],correct:1,speak:"Han overtalte hende til at prøve den nye cykelrute.",feedback:"Over- viser bevægelsen op og hen over en grænse - fra tøven til handling."},{type:"visual",kicker:"Billed-opgave 8 · Hvilket præfiks passer til billedet?",visualKey:"af",visualCaption:"Løsrivelse - væk fra hånden",prompt:"Hun ___ pakken i receptionen før frokost.",options:["gen- (genleverede)","mis- (misleverede)","af- (afleverede)"],correct:2,speak:"Hun afleverede pakken i receptionen før frokost.",feedback:"Af- viser løsrivelsen: pakken forlader hendes hånd og er afleveret."},{type:"visual",kicker:"Billed-opgave 9 · Hvilket præfiks passer til billedet?",visualKey:"mis",visualCaption:"Skævt greb - ved siden af målet",prompt:"Jeg ___ din besked og mødte op en time for tidligt.",options:["mis- (misforstod)","sam- (samforstod)","på- (påforstod)"],correct:0,speak:"Jeg misforstod din besked og mødte op en time for tidligt.",feedback:"Mis- viser, at man ramte skævt ved siden af den rigtige betydning."},{type:"visual",kicker:"Billed-opgave 10 · Hvilket præfiks passer til billedet?",visualKey:"gen",visualCaption:"Gentagelse - én runde mere",prompt:"Vi ___ glassene i stedet for at smide dem ud.",options:["u- (uanvender)","af- (afanvender)","gen- (genanvender)"],correct:2,speak:"Vi genanvender glassene i stedet for at smide dem ud.",feedback:"Gen- drejer hjulet én omgang til, så tingene bruges igen."}];let j=!1,h=0,c="direkte",l="kerne";const T={fokus:0,retning:0,modsaetning:0};let a=0,m=0,p=null,$=0,S=!1;o.appendChild(J("flade2",y,"sansning_praefikser"));const H=document.createElement("div");H.className="spfx-topbar";const v=document.createElement("button");v.type="button",v.className="spfx-back-btn",v.innerHTML=`${_} <span>Tilbage til 2. Tilstand &amp; bevægelse</span>`,v.onclick=()=>y(C.from==="overview"?"grammatik_sansning":"sansning_flade2");const z=document.createElement("span");z.className="spfx-badge",z.textContent="Station 2.7 · Præfikser & projektøren",H.appendChild(v),H.appendChild(z),o.appendChild(H);const s=document.createElement("div");o.appendChild(s),o.appendChild(W("flade2",y,"sansning_praefikser"));function i(){const e=u[h],n=c==="direkte"?e.direkte:e.afstand;s.innerHTML=`
            <!-- 2. HERO CARD -->
            <div class="spfx-card">
                <div class="spfx-hero-head">
                    <div>
                        <span class="spfx-badge">Station 2.7 · Præfikser &amp; projektøren</span>
                        <h1 class="spfx-title">Præfikser &amp; projektøren (Hvem rammes direkte?)</h1>
                    </div>
                    <button type="button" class="spfx-btn amber" id="spfx-why-toggle">
                        ${j?"Skjul forklaring":"? Hvorfor?"}
                    </button>
                </div>
                <p class="spfx-sub">
                    I station 2.5 så du partikelverber med en <strong>løs hale bagefter</strong> (<em>lukke 'op · stå 'af</em>).
                    Nu sætter vi en <strong>fast snude foran</strong> på verbet - en projektør og retningsknap, der fjerner afstanden og rammer målet direkte.
                </p>
                ${j?`
                    <div class="spfx-why-box">
                        <strong>Løs hale bagefter vs. fast snude foran:</strong>
                        Når et småord står frit efter verbet (<em>arbejde <u>på</u> teksten · røve pengene <u>fra</u> ham</em>), fungerer det som en lille buffer eller afstand.
                        Når du klikker et præfiks fast foran verbet (<em><strong>be</strong>arbejde teksten · <strong>be</strong>røve ham pengene · <strong>på</strong>minde · <strong>over</strong>tale</em>),
                        forsvinder bufferen - og projektøren svinger direkte hen på den person eller helhed, der rammes.
                    </div>
                `:""}
            </div>

            <!-- 3. TAKTILT PROJEKTØR-LAB (ALTID SYNLIGT OVER FANERNE) -->
            <div class="spfx-card">
                <div class="spfx-lab-kicker">
                    <span class="spfx-kicker-label">Taktilt Lab · Projektør-vælger</span>
                    <span style="font-size:0.8rem; color:#94a3b8; font-weight:700;">Klik på et par og skift mellem afstand og direkte træffer</span>
                </div>

                <div class="spfx-pair-pills">
                    ${u.map((r,d)=>`
                        <button type="button" class="spfx-pair-pill ${d===h?"active":""}" data-lab-pair="${d}">
                            <strong>${r.label}</strong>
                            <small>${r.sub}</small>
                        </button>
                    `).join("")}
                </div>

                <div class="spfx-mode-switch">
                    <button type="button" class="spfx-mode-btn ${c==="afstand"?"active-cool":""}" data-lab-mode="afstand">
                        Afstand (uden præfiks)
                    </button>
                    <button type="button" class="spfx-mode-btn ${c==="direkte"?"active-warm":""}" data-lab-mode="direkte">
                        Direkte træffer (med præfiks)
                    </button>
                </div>

                <div class="spfx-stage">
                    ${R(e,c)}
                    <div class="spfx-sent-bar">
                        <div class="spfx-sent-text">${n.sentenceHtml}</div>
                        <button type="button" class="spfx-btn" id="spfx-lab-speak">${w} <span>Lyt</span></button>
                    </div>
                    <p class="spfx-sent-note">${n.note}</p>
                </div>
            </div>

            <!-- 4. 3-TAB BAR -->
            <div class="spfx-tabs" role="tablist" aria-label="Faner i Præfikser og projektøren">
                <button type="button" role="tab" aria-selected="${l==="kerne"}" class="spfx-tab ${l==="kerne"?"active":""}" data-tab="kerne">
                    1. De 3 kognitive kerne-præfikser
                </button>
                <button type="button" role="tab" aria-selected="${l==="scenen"}" class="spfx-tab ${l==="scenen"?"active":""}" data-tab="scenen">
                    2. Projektøren på scenen (4 trin)
                </button>
                <button type="button" role="tab" aria-selected="${l==="quiz"}" class="spfx-tab ${l==="quiz"?"active":""}" data-tab="quiz">
                    3. Afprøvning (${g.length})
                </button>
            </div>

            ${l==="kerne"?O():""}
            ${l==="scenen"?K():""}
            ${l==="quiz"?I():""}
        `,G()}function O(){return`
            <div class="spfx-card">
                <div style="margin-bottom:0.85rem;">
                    <div class="spfx-kicker-label">Klik på et ordpar for at mærke skiftet</div>
                    <p class="spfx-sub" style="margin-top:0.2rem;">Hvert præfiks virker som en fysisk knap foran på verbet: enten skærper det lyset, styrer retningen eller vender forløbet.</p>
                </div>
                <div class="spfx-core-grid">
                    ${V.map(e=>{const n=T[e.id]??0,r=e.examples[n]||e.examples[0];return`
                            <div class="spfx-core-card">
                                <div class="spfx-core-head">
                                    <div class="spfx-core-icon">${e.iconSvg}</div>
                                    <div>
                                        <h2 class="spfx-core-title">${e.title}</h2>
                                        <div class="spfx-core-tags">${e.tags}</div>
                                    </div>
                                </div>
                                <p class="spfx-core-desc">${e.desc}</p>
                                <div class="spfx-ex-list">
                                    ${e.examples.map((d,b)=>`
                                        <button type="button" class="spfx-ex-chip ${b===n?"active":""}" data-core-group="${e.id}" data-core-idx="${b}">
                                            ${d.label}
                                        </button>
                                    `).join("")}
                                </div>
                                <div class="spfx-ex-detail">
                                    <div class="spfx-ex-detail-sent">${r.sent}</div>
                                    <div>${r.explain}</div>
                                    <div style="margin-top:0.5rem;">
                                        <button type="button" class="spfx-btn" data-speak-text="${r.sent.replace(/"/g,"&quot;")}">${w} <span>Lyt</span></button>
                                    </div>
                                </div>
                            </div>
                        `}).join("")}
                </div>
            </div>
        `}function K(){const e=x[a];return`
            <div class="spfx-card">
                <div style="margin-bottom:0.85rem;">
                    <div class="spfx-kicker-label">Projektøren på scenen · 4 trin fra afstand til hovedrolle</div>
                    <p class="spfx-sub" style="margin-top:0.2rem;">Følg hvordan lyset bevæger sig tættere og tættere på målet - fra en delvis berøring helt frem til hovedrollen på plads 1.</p>
                </div>

                <div class="spfx-steps-grid">
                    ${x.map((n,r)=>`
                        <button type="button" class="spfx-step-btn ${r===a?"active":""}" data-stage-step="${r}">
                            <span class="spfx-step-num">${n.num}</span>
                            <span class="spfx-step-title">${n.title}</span>
                            <span class="spfx-step-sub">${n.short}</span>
                        </button>
                    `).join("")}
                </div>

                <div class="spfx-stage">
                    ${N(a)}
                    <div class="spfx-sent-bar">
                        <div class="spfx-sent-text">${e.sentenceHtml}</div>
                        <button type="button" class="spfx-btn" id="spfx-stage-speak">${w} <span>Lyt</span></button>
                    </div>
                    <p class="spfx-sent-note">${e.explain}</p>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.85rem; flex-wrap:wrap; gap:0.5rem;">
                    <button type="button" class="spfx-btn" id="spfx-stage-prev" ${a===0?'disabled style="opacity:0.45; cursor:default;"':""}>
                        ← Forrige trin
                    </button>
                    ${a<x.length-1?'<button type="button" class="spfx-btn primary" id="spfx-stage-next">Næste trin →</button>':'<button type="button" class="spfx-btn primary" id="spfx-stage-to-quiz">Prøv de 10 opgaver →</button>'}
                </div>
            </div>
        `}function I(){if(S)return`
                <div class="spfx-card">
                    <div class="spfx-q-meta">
                        <span class="spfx-kicker-label">Afprøvning gennemført</span>
                        <span>${$} / ${g.length} rigtige</span>
                    </div>
                    <p style="margin:0.35rem 0 1rem; color:#e2e8f0; font-size:0.98rem; line-height:1.5;">
                        Godt gået! Du har nu afprøvet både hvordan præfikser svinger projektøren direkte mod målet, og hvordan de 5 fysiske kerne-præfikser (<em>be-, over-, af-, mis-, gen-</em>) styrer betydningen.
                    </p>
                    <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
                        <button type="button" class="spfx-btn" id="spfx-q-retry">Prøv igen</button>
                        <button type="button" class="spfx-btn primary" id="spfx-q-to-flade3">Videre til 3. Rum, Tid &amp; relationer →</button>
                    </div>
                </div>
            `;const e=g[m],n=p===e.correct;return`
            <div class="spfx-card">
                <div class="spfx-q-box">
                    <div class="spfx-q-meta">
                        <span class="spfx-kicker-label">${e.kicker}</span>
                        <span>${m+1} / ${g.length} &nbsp;·&nbsp; Point: ${$}</span>
                    </div>

                    ${e.type==="visual"?`
                        <div class="spfx-q-visual">
                            ${F[e.visualKey]||""}
                            <div>
                                <div style="font-size:0.76rem; font-weight:800; color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">Fysisk billede</div>
                                <div style="font-size:0.94rem; font-weight:700; color:#e2e8f0; margin-top:0.15rem;">${e.visualCaption}</div>
                            </div>
                        </div>
                    `:""}

                    <div class="spfx-q-prompt">${e.prompt}</div>

                    <div class="spfx-opts ${e.type==="situation"?"col":""}">
                        ${e.options.map((r,d)=>{let b="spfx-opt-btn";return p!==null&&(d===e.correct?b+=" correct":d===p&&(b+=" wrong")),`<button type="button" class="${b}" data-q-opt="${d}" ${p!==null?"disabled":""}>${r}</button>`}).join("")}
                    </div>

                    ${p!==null?`
                        <div class="spfx-fb ${n?"ok":"no"}">
                            <span style="display:inline-flex; align-items:center; gap:0.4rem;">
                                ${n?L:""}
                                <span>${e.feedback}</span>
                            </span>
                            <div style="display:flex; gap:0.45rem; align-items:center; flex-wrap:wrap;">
                                <button type="button" class="spfx-btn" id="spfx-q-speak">${w} <span>Lyt</span></button>
                                <button type="button" class="spfx-btn primary" id="spfx-q-next">
                                    ${m<g.length-1?"Næste →":"Se resultat →"}
                                </button>
                            </div>
                        </div>
                    `:""}
                </div>
            </div>
        `}function G(){const e=s.querySelector("#spfx-why-toggle");e&&(e.onclick=()=>{j=!j,i()}),s.querySelectorAll("[data-lab-pair]").forEach(t=>{t.onclick=()=>{h=parseInt(t.getAttribute("data-lab-pair"),10),i();const f=u[h];k(c==="direkte"?f.direkte.speak:f.afstand.speak)}}),s.querySelectorAll("[data-lab-mode]").forEach(t=>{t.onclick=()=>{c=t.getAttribute("data-lab-mode"),i();const f=u[h];k(c==="direkte"?f.direkte.speak:f.afstand.speak)}});const n=s.querySelector("#spfx-lab-speak");n&&(n.onclick=()=>{const t=u[h];k(c==="direkte"?t.direkte.speak:t.afstand.speak)}),s.querySelectorAll("[data-tab]").forEach(t=>{t.onclick=()=>{l=t.getAttribute("data-tab"),i()}}),s.querySelectorAll("[data-core-group]").forEach(t=>{t.onclick=()=>{const f=t.getAttribute("data-core-group"),U=parseInt(t.getAttribute("data-core-idx"),10);T[f]=U,i()}}),s.querySelectorAll("[data-speak-text]").forEach(t=>{t.onclick=()=>{k(t.getAttribute("data-speak-text"))}}),s.querySelectorAll("[data-stage-step]").forEach(t=>{t.onclick=()=>{a=parseInt(t.getAttribute("data-stage-step"),10),i(),k(x[a].speak)}});const r=s.querySelector("#spfx-stage-speak");r&&(r.onclick=()=>k(x[a].speak));const d=s.querySelector("#spfx-stage-prev");d&&a>0&&(d.onclick=()=>{a--,i()});const b=s.querySelector("#spfx-stage-next");b&&(b.onclick=()=>{a=Math.min(x.length-1,a+1),i()});const D=s.querySelector("#spfx-stage-to-quiz");D&&(D.onclick=()=>{l="quiz",i()}),s.querySelectorAll("[data-q-opt]").forEach(t=>{t.onclick=()=>{if(p!==null)return;const f=parseInt(t.getAttribute("data-q-opt"),10);p=f,f===g[m].correct&&$++,i()}});const A=s.querySelector("#spfx-q-speak");A&&(A.onclick=()=>k(g[m].speak));const E=s.querySelector("#spfx-q-next");E&&(E.onclick=()=>{m<g.length-1?(m++,p=null):S=!0,i()});const P=s.querySelector("#spfx-q-retry");P&&(P.onclick=()=>{m=0,p=null,$=0,S=!1,i()});const M=s.querySelector("#spfx-q-to-flade3");M&&(M.onclick=()=>y("sansning_flade3"))}i(),q.appendChild(o)}export{X as renderSansningPraefikserView};
