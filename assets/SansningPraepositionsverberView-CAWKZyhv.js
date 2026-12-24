import{s as y}from"./SansningIntegration-DlaGcCzC.js";import"./index-DuJGEV1B.js";import"./translations-bundle-YTSO-kTR.js";function Q(B,R,I={}){B.innerHTML="";const i=document.createElement("div");i.className="sansning-station-view",i.style.maxWidth="960px",i.style.margin="0 auto",i.style.padding="1rem 1rem 3rem";const M=document.createElement("style");M.textContent=`
        .sppv-topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-bottom: 1.1rem;
        }
        .sppv-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.25rem 1.35rem;
            margin-bottom: 1.15rem;
        }
        .sppv-title {
            margin: 0 0 0.3rem;
            font-size: 1.45rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .sppv-sub {
            margin: 0;
            font-size: 0.94rem;
            color: #94a3b8;
            line-height: 1.5;
        }
        .sppv-tabs {
            display: flex;
            gap: 0.45rem;
            flex-wrap: wrap;
            margin-bottom: 1.1rem;
        }
        .sppv-tab {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #94a3b8;
            border-radius: 999px;
            padding: 0.48rem 0.95rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .sppv-tab:hover { color: #f1f5f9; border-color: rgba(203, 213, 225, 0.35); }
        .sppv-tab.active { background: #e2e8f0; border-color: #e2e8f0; color: #0f172a; }

        .sppv-scene-row {
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
            margin-bottom: 0.85rem;
        }
        .sppv-scene-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #94a3b8;
            border-radius: 999px;
            padding: 0.42rem 0.9rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
        }
        .sppv-scene-btn:hover { color: #f1f5f9; border-color: rgba(203, 213, 225, 0.38); }
        .sppv-scene-btn.active {
            background: rgba(43, 110, 120, 0.28);
            border-color: #5eead4;
            color: #f8fafc;
        }

        .sppv-mode-row {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 0.55rem;
            margin-bottom: 0.85rem;
        }
        .sppv-mode-btn {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.18);
            color: #cbd5e1;
            border-radius: 12px;
            padding: 0.7rem 1rem;
            font-size: 0.94rem;
            font-weight: 800;
            cursor: pointer;
            text-align: center;
            transition: border-color 0.15s ease, background 0.15s ease;
        }
        .sppv-mode-btn:hover { border-color: rgba(203, 213, 225, 0.42); color: #f8fafc; }
        .sppv-mode-btn.active-a {
            background: rgba(56, 189, 248, 0.18);
            border-color: #38bdf8;
            color: #f8fafc;
        }
        .sppv-mode-btn.active-b {
            background: rgba(251, 191, 36, 0.16);
            border-color: #fbbf24;
            color: #fef3c7;
        }

        .sppv-stage {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1rem 1.1rem;
            margin-bottom: 0.95rem;
        }
        .sppv-banner {
            display: inline-block;
            font-size: 0.75rem;
            font-weight: 800;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            padding: 0.28rem 0.68rem;
            border-radius: 999px;
            margin-bottom: 0.75rem;
        }
        .sppv-banner.a {
            background: rgba(56, 189, 248, 0.16);
            border: 1px solid rgba(56, 189, 248, 0.4);
            color: #7dd3fc;
        }
        .sppv-banner.b {
            background: rgba(251, 191, 36, 0.14);
            border: 1px solid rgba(251, 191, 36, 0.4);
            color: #fde68a;
        }
        .sppv-sent-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.6rem;
            background: rgba(21, 26, 33, 0.95);
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.7rem 0.95rem;
            margin-top: 0.75rem;
        }
        .sppv-sent-text {
            font-size: 1.04rem;
            font-weight: 700;
            color: #f8fafc;
        }
        .sppv-bridge-box {
            background: rgba(43, 110, 120, 0.12);
            border: 1px solid rgba(76, 155, 166, 0.34);
            border-radius: 13px;
            padding: 0.9rem 1.05rem;
            margin-bottom: 0.95rem;
        }
        .sppv-bridge-title {
            font-size: 0.76rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #7ec4ce;
            margin: 0 0 0.55rem;
        }
        .sppv-bridge-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 0.5rem;
        }
        .sppv-bridge-item {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 10px;
            padding: 0.55rem 0.75rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.45rem;
            cursor: pointer;
            text-align: left;
            color: #e2e8f0;
            font-size: 0.86rem;
        }
        .sppv-bridge-item:hover {
            border-color: rgba(94, 234, 212, 0.45);
        }
        .sppv-bridge-item strong { color: #fde68a; }
        .sppv-bridge-item small { display: block; color: #94a3b8; font-size: 0.75rem; margin-top: 0.1rem; }

        .sppv-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.38rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #e2e8f0;
            border-radius: 999px;
            padding: 0.42rem 0.85rem;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
        }
        .sppv-btn:hover { border-color: rgba(203, 213, 225, 0.42); color: #ffffff; }
        .sppv-btn.primary { background: #2b6e78; border-color: #3d8b96; color: #ffffff; }
        .sppv-btn.primary:hover { background: #35838f; }

        .sppv-q-box {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 14px;
            padding: 1.05rem 1.15rem;
        }
        .sppv-q-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
            font-size: 0.78rem;
            font-weight: 800;
            color: #94a3b8;
        }
        .sppv-q-kicker { color: #fbbf24; text-transform: uppercase; letter-spacing: 0.05em; }
        .sppv-q-prompt { font-size: 1.04rem; font-weight: 700; color: #f8fafc; margin-bottom: 0.8rem; line-height: 1.45; }
        .sppv-opts { display: flex; flex-wrap: wrap; gap: 0.55rem; }
        .sppv-opts.col { flex-direction: column; }
        .sppv-opt-btn {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.22);
            color: #f8fafc;
            border-radius: 11px;
            padding: 0.58rem 1.05rem;
            font-size: 0.94rem;
            font-weight: 800;
            cursor: pointer;
            text-align: left;
        }
        .sppv-opt-btn:hover:not(:disabled) { border-color: rgba(203, 213, 225, 0.5); }
        .sppv-opt-btn.correct { background: rgba(22, 163, 74, 0.22); border-color: #4ade80; color: #bbf7d0; }
        .sppv-opt-btn.wrong { background: rgba(220, 38, 38, 0.2); border-color: #f87171; color: #fecaca; }
        .sppv-fb {
            margin-top: 0.75rem;
            padding: 0.68rem 0.9rem;
            border-radius: 10px;
            font-size: 0.9rem;
            line-height: 1.45;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.6rem;
        }
        .sppv-fb.ok { background: rgba(22, 163, 74, 0.14); border: 1px solid rgba(74, 222, 128, 0.35); color: #bbf7d0; }
        .sppv-fb.no { background: rgba(251, 191, 36, 0.12); border: 1px solid rgba(251, 191, 36, 0.35); color: #fde68a; }
    `,i.appendChild(M);const D='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',E=[{id:"bygge",label:"Bygge",icon:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>',a:{sentenceHtml:'De byggede <strong style="color:#7dd3fc;">huset</strong>. <span style="color:#94a3b8; font-size:0.86rem; font-weight:500;">(Resultat: Huset er færdigt.)</span>',speak:"De byggede huset.",rule:"Uden præposition (<em>byggede huset</em>) griber verbet direkte om hele objektet som ét samlet, færdigt resultat.",svg:`
                    <svg viewBox="0 0 420 148" width="100%" style="max-width:460px; display:block; margin:0 auto;">
                        <rect x="20" y="14" width="380" height="118" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.5"/>
                        <!-- Hel, lukket ramme omkring hele det færdige hus -->
                        <rect x="135" y="26" width="150" height="84" rx="14" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.5"/>
                        <polygon points="210,36 168,66 252,66" fill="#1e293b" stroke="#7dd3fc" stroke-width="2.2"/>
                        <rect x="176" y="66" width="68" height="34" fill="#1e293b" stroke="#7dd3fc" stroke-width="2.2"/>
                        <rect x="202" y="78" width="16" height="22" fill="#38bdf8" opacity="0.5"/>
                        <text x="210" y="124" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">Lukket ramme - hele huset står færdigt</text>
                    </svg>
                `},b:{sentenceHtml:'De byggede <strong style="color:#fbbf24;">på huset</strong>. <span style="color:#94a3b8; font-size:0.86rem; font-weight:500;">(Proces: De arbejder stadig på det.)</span>',speak:"De byggede på huset.",rule:"Med <strong>på</strong> (<em>byggede på huset</em>) peger fokus ind på selve arbejdsprocessen - huset er endnu ikke færdigt.",svg:`
                    <svg viewBox="0 0 420 148" width="100%" style="max-width:460px; display:block; margin:0 auto;">
                        <rect x="20" y="14" width="380" height="118" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.5"/>
                        <circle cx="88" cy="70" r="16" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
                        <text x="88" y="74" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="800">DE</text>
                        <!-- Lyskegle / stiplet pil mod overfladen -->
                        <polygon points="108,68 232,42 232,96" fill="rgba(251,191,36,0.14)"/>
                        <line x1="110" y1="70" x2="224" y2="70" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="6 4"/>
                        <polyline points="216,63 226,70 216,77" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <!-- Ufærdigt hus (stiplet tag) -->
                        <polyline points="240,64 282,36 324,64" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 4"/>
                        <rect x="248" y="64" width="68" height="36" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
                        <text x="210" y="124" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="800">Stiplet pil på overfladen - arbejdet er i gang</text>
                    </svg>
                `}},{id:"se",label:"Se",icon:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',a:{sentenceHtml:'Vi så <strong style="color:#7dd3fc;">filmen</strong>. <span style="color:#94a3b8; font-size:0.86rem; font-weight:500;">(Vi oplevede hele filmen.)</span>',speak:"Vi så filmen.",rule:"Uden præposition (<em>så filmen</em>) omslutter oplevelsen hele filmen fra start til slut.",svg:`
                    <svg viewBox="0 0 420 148" width="100%" style="max-width:460px; display:block; margin:0 auto;">
                        <rect x="20" y="14" width="380" height="118" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.5"/>
                        <rect x="135" y="28" width="150" height="80" rx="12" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.5"/>
                        <polygon points="198,54 198,82 226,68" fill="#7dd3fc"/>
                        <text x="210" y="124" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">Helhed - vi oplevede hele filmen</text>
                    </svg>
                `},b:{sentenceHtml:'Vi så <strong style="color:#fbbf24;">på billedet</strong>. <span style="color:#94a3b8; font-size:0.86rem; font-weight:500;">(Blikket hviler på detaljerne.)</span>',speak:"Vi så på billedet.",rule:"Med <strong>på</strong> (<em>så på billedet</em>) retter du bevidst blikket som en lyskegle mod detaljerne på overfladen.",svg:`
                    <svg viewBox="0 0 420 148" width="100%" style="max-width:460px; display:block; margin:0 auto;">
                        <rect x="20" y="14" width="380" height="118" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.5"/>
                        <circle cx="88" cy="70" r="16" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
                        <circle cx="88" cy="70" r="5" fill="#fbbf24"/>
                        <polygon points="108,68 242,38 242,100" fill="rgba(251,191,36,0.15)"/>
                        <line x1="110" y1="70" x2="236" y2="70" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="6 4"/>
                        <rect x="246" y="40" width="76" height="58" rx="6" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
                        <circle cx="272" cy="60" r="7" fill="#38bdf8" opacity="0.6"/>
                        <path d="M254 90 L274 72 L292 84 L306 70 L316 90 Z" fill="#5eead4" opacity="0.45"/>
                        <text x="210" y="124" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="800">Lyskegle - aktivt blik rettet mod billedet</text>
                    </svg>
                `}},{id:"hoere",label:"Høre",icon:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/></svg>',a:{sentenceHtml:'Hun hørte <strong style="color:#7dd3fc;">et brag</strong>. <span style="color:#94a3b8; font-size:0.86rem; font-weight:500;">(Lyden ramte hende direkte.)</span>',speak:"Hun hørte et brag.",rule:"Uden præposition (<em>hørte et brag</em>) rammer lyden dig direkte som én hel hændelse - uden at du aktivt lyttede efter den.",svg:`
                    <svg viewBox="0 0 420 148" width="100%" style="max-width:460px; display:block; margin:0 auto;">
                        <rect x="20" y="14" width="380" height="118" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.5"/>
                        <rect x="135" y="28" width="150" height="80" rx="14" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.5"/>
                        <circle cx="210" cy="68" r="14" fill="#38bdf8" opacity="0.35"/>
                        <circle cx="210" cy="68" r="24" fill="none" stroke="#7dd3fc" stroke-width="2"/>
                        <circle cx="210" cy="68" r="34" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 4"/>
                        <text x="210" y="124" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">Direkte indtryk - lyden ramte hende</text>
                    </svg>
                `},b:{sentenceHtml:'Hun hørte <strong style="color:#fbbf24;">på foredraget</strong>. <span style="color:#94a3b8; font-size:0.86rem; font-weight:500;">(Aktiv opmærksomhed.)</span>',speak:"Hun hørte på foredraget.",rule:"Med <strong>på</strong> eller <strong>til</strong> (<em>hørte på foredraget / lyttede til musik</em>) retter du aktivt øret og opmærksomheden mod lyden.",svg:`
                    <svg viewBox="0 0 420 148" width="100%" style="max-width:460px; display:block; margin:0 auto;">
                        <rect x="20" y="14" width="380" height="118" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.5"/>
                        <circle cx="88" cy="70" r="16" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
                        <text x="88" y="74" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="800">HUN</text>
                        <polygon points="108,68 242,40 242,98" fill="rgba(251,191,36,0.14)"/>
                        <line x1="110" y1="70" x2="236" y2="70" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="6 4"/>
                        <rect x="246" y="44" width="80" height="50" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
                        <line x1="260" y1="62" x2="312" y2="62" stroke="#99f6e4" stroke-width="2.5" stroke-linecap="round"/>
                        <line x1="260" y1="74" x2="298" y2="74" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
                        <text x="210" y="124" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="800">Rettet fokus - aktiv opmærksomhed på foredraget</text>
                    </svg>
                `}}],P=[{phrase:"Tænke <strong>PÅ</strong> en ven",note:"tanken lander hos vennen",speak:"Jeg tænker på en ven."},{phrase:"Vente <strong>PÅ</strong> bussen",note:"opmærksomheden holder fast i bussen",speak:"Jeg venter på bussen."},{phrase:"Tro <strong>PÅ</strong> dig",note:"tilliden hviler på dig",speak:"Jeg tror på dig."},{phrase:"Lytte <strong>TIL</strong> musik",note:"øret retter sig mod lyden",speak:"Jeg lytter til musik."}],u=[{prompt:"De byggede ___ hele sommeren, men taget mangler stadig.",options:["huset","på huset"],correct:1,fullSentence:"De byggede på huset hele sommeren, men taget mangler stadig.",feedback:"»på huset« viser, at arbejdet er i gang som en proces – huset står endnu ikke færdigt."},{prompt:"Hvilken sætning betyder, at bogen nu er helt skrevet færdig?",options:["A) Hun skrev bogen på et år.","B) Hun skrev på bogen i et år."],correct:0,col:!0,fullSentence:"Hun skrev bogen på et år.",feedback:"Uden præposition (skrev bogen) griber verbet om hele resultatet. Med »på« ligger fokus på selve arbejdsprocessen."},{prompt:"Vi stod stille på museet og så ___ det gamle maleri i ti minutter.",options:["på","(ingen præposition)"],correct:0,fullSentence:"Vi stod stille på museet og så på det gamle maleri i ti minutter.",feedback:"»se på« viser, at du aktivt retter blikket mod maleriet og undersøger det."},{prompt:"Pludselig hørte jeg ___ uden for vinduet.",options:["en høj lyd","på en høj lyd"],correct:0,fullSentence:"Pludselig hørte jeg en høj lyd uden for vinduet.",feedback:"Lyden ramte dig direkte, uden at du aktivt lyttede efter den – derfor bruges ingen præposition."}],v=[{prompt:"Jeg står ved stoppestedet og venter ___ bus 5C.",options:["på","til","(ingen præposition)"],correct:0,fullSentence:"Jeg står ved stoppestedet og venter på bus 5C.",feedback:"»vente på« holder din opmærksomhed rettet mod bussen, indtil den ankommer."},{prompt:"Når jeg cykler på arbejde, lytter jeg ofte ___ en podcast.",options:["på","til","i"],correct:1,fullSentence:"Når jeg cykler på arbejde, lytter jeg ofte til en podcast.",feedback:"»lytte til« retter øret og opmærksomheden i retning af lyden."},{prompt:"Jeg tænker tit ___ min familie i udlandet.",options:["til","på","om"],correct:1,fullSentence:"Jeg tænker tit på min familie i udlandet.",feedback:"»tænke på« skaber mental kontakt – tanken lander hos familien."},{prompt:"Hun er en dygtig kollega, og jeg stoler helt ___ hende.",options:["til","på","i"],correct:1,fullSentence:"Hun er en dygtig kollega, og jeg stoler helt på hende.",feedback:"»stole på« bruger grundbilledet af en fast flade – din tillid hviler trygt på hende."}];let s="diagram",x=0,l="a",w=!1,d=0,c=null,C=0,L=!1,g=0,b=null,A=0,N=!1;const S=document.createElement("div");S.className="sppv-topbar";const $=document.createElement("button");$.className="ss-back-btn",$.textContent="← Tilbage til 3. Rum, Tid & relationer",$.onclick=()=>R(I.from==="overview"?"grammatik_sansning":"sansning_flade3");const T=document.createElement("span");T.className="ss-station-badge",T.textContent="Station 3.2 • Fokus & kontakt (Præpositionsverber)",S.appendChild($),S.appendChild(T),i.appendChild(S);const t=document.createElement("div");i.appendChild(t);function r(){const a=E[x][l];t.innerHTML=`
            <div class="sppv-card" style="padding-bottom:1rem;">
                <h1 class="sppv-title">Griber du hele tingen – eller retter du fokus?</h1>
                <p class="sppv-sub">Sammenlign direkte greb om hele objektet (<em>bygge huset</em>) med rettet fokus og kontakt (<em>bygge på huset, vente på bussen</em>).</p>
            </div>

            <div class="sppv-tabs">
                <button type="button" class="sppv-tab ${s==="diagram"?"active":""}" data-tab="diagram">1. Greb vs. Fokus</button>
                <button type="button" class="sppv-tab ${s==="del1"?"active":""}" data-tab="del1">2. Helhed vs. proces (${u.length})</button>
                <button type="button" class="sppv-tab ${s==="del2"?"active":""}" data-tab="del2">3. Faste præpositionsverber (${v.length})</button>
            </div>

            ${s==="diagram"?`
                <div class="sppv-card">
                    <div class="sppv-scene-row">
                        ${E.map((e,_)=>`
                            <button type="button" class="sppv-scene-btn ${_===x?"active":""}" data-scene="${_}">
                                ${e.icon} <span>${e.label}</span>
                            </button>
                        `).join("")}
                    </div>

                    <div class="sppv-mode-row">
                        <button type="button" class="sppv-mode-btn ${l==="a"?"active-a":""}" data-mode="a">
                            Direkte greb (Helhed)
                        </button>
                        <button type="button" class="sppv-mode-btn ${l==="b"?"active-b":""}" data-mode="b">
                            + PÅ / TIL (Proces &amp; fokus)
                        </button>
                    </div>

                    <div class="sppv-stage">
                        <div class="sppv-banner ${l}">
                            ${l==="a"?"HELHED & RESULTAT - Verbet griber direkte om tingen":"KONTAKT & PROCES - Præpositionen retter din opmærksomhed"}
                        </div>
                        ${a.svg}
                        <div class="sppv-sent-bar">
                            <div class="sppv-sent-text">${a.sentenceHtml}</div>
                            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                                <button type="button" class="sppv-btn" id="sppv-speak-scene">${D} <span>Lyt</span></button>
                                <button type="button" class="sppv-btn" id="sppv-toggle-rule" style="border-color:rgba(251,191,36,0.45); color:#fde68a;">
                                    ${w?"Skjul regel":"? Hvorfor?"}
                                </button>
                            </div>
                        </div>
                        ${w?`
                            <div style="margin-top:0.65rem; padding:0.65rem 0.9rem; border-left:3px solid ${l==="a"?"#38bdf8":"#fbbf24"}; background:rgba(21,26,33,0.85); border-radius:8px; font-size:0.89rem; color:#cbd5e1; line-height:1.5;">
                                ${a.rule}
                            </div>
                        `:""}
                    </div>

                    <div class="sppv-bridge-box">
                        <div class="sppv-bridge-title">Når tanken bygger bro (faste præpositionsverber)</div>
                        <div class="sppv-bridge-grid">
                            ${P.map((e,_)=>`
                                <button type="button" class="sppv-bridge-item" data-b-speak="${_}">
                                    <div>
                                        <div>${e.phrase}</div>
                                        <small>${e.note}</small>
                                    </div>
                                    <span style="color:#7ec4ce; flex-shrink:0;">${D}</span>
                                </button>
                            `).join("")}
                        </div>
                    </div>

                    <div style="display:flex; justify-content:flex-end;">
                        <button type="button" class="sppv-btn primary" id="sppv-go-del1">Gå til øvelse: Helhed vs. proces →</button>
                    </div>
                </div>
            `:""}

            ${s==="del1"?V(u,d,c,C,L,"p1","Del 1 · Direkte greb eller rettet fokus?"):""}
            ${s==="del2"?V(v,g,b,A,N,"p2","Del 2 · Når tanken bygger bro"):""}
        `,t.querySelectorAll("[data-tab]").forEach(e=>{e.onclick=()=>{s=e.getAttribute("data-tab"),r()}}),t.querySelectorAll("[data-scene]").forEach(e=>{e.onclick=()=>{x=parseInt(e.getAttribute("data-scene"),10),r()}}),t.querySelectorAll("[data-mode]").forEach(e=>{e.onclick=()=>{l=e.getAttribute("data-mode"),r(),y(E[x][l].speak)}});const p=t.querySelector("#sppv-speak-scene");p&&(p.onclick=()=>y(a.speak));const j=t.querySelector("#sppv-toggle-rule");j&&(j.onclick=()=>{w=!w,r()}),t.querySelectorAll("[data-b-speak]").forEach(e=>{e.onclick=()=>y(P[parseInt(e.getAttribute("data-b-speak"),10)].speak)});const z=t.querySelector("#sppv-go-del1");z&&(z.onclick=()=>{s="del1",r()}),t.querySelectorAll("[data-p1-opt]").forEach(e=>{e.onclick=()=>{c===null&&(c=parseInt(e.getAttribute("data-p1-opt"),10),c===u[d].correct&&C++,r())}});const o=t.querySelector("#sppv-p1-speak");o&&(o.onclick=()=>y(u[d].fullSentence));const H=t.querySelector("#sppv-p1-next");H&&(H.onclick=()=>{d<u.length-1?(d++,c=null):L=!0,r()});const n=t.querySelector("#sppv-p1-retry");n&&(n.onclick=()=>{d=0,c=null,C=0,L=!1,r()});const h=t.querySelector("#sppv-p1-to-del2");h&&(h.onclick=()=>{s="del2",r()}),t.querySelectorAll("[data-p2-opt]").forEach(e=>{e.onclick=()=>{b===null&&(b=parseInt(e.getAttribute("data-p2-opt"),10),b===v[g].correct&&A++,r())}});const q=t.querySelector("#sppv-p2-speak");q&&(q.onclick=()=>y(v[g].fullSentence));const f=t.querySelector("#sppv-p2-next");f&&(f.onclick=()=>{g<v.length-1?(g++,b=null):N=!0,r()});const m=t.querySelector("#sppv-p2-retry");m&&(m.onclick=()=>{g=0,b=null,A=0,N=!1,r()})}function V(k,a,p,j,z,o,H){if(z)return`
                <div class="sppv-card">
                    <div class="sppv-q-meta">
                        <span class="sppv-q-kicker">${o==="p1"?"Del 1 gennemført":"Del 2 gennemført"}</span>
                        <span>${j} / ${k.length} rigtige</span>
                    </div>
                    <p style="margin:0 0 1rem; color:#e2e8f0; font-size:0.96rem;">
                        ${o==="p1"?"Godt gået! Nu er du klar til de faste præpositionsverber i Del 2.":"Du har nu styr på både direkte greb, rettet fokus og de faste præpositionsverber."}
                    </p>
                    <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
                        <button type="button" class="sppv-btn" id="sppv-${o}-retry">Prøv igen ↻</button>
                        ${o==="p1"?'<button type="button" class="sppv-btn primary" id="sppv-p1-to-del2">Videre til Del 2 →</button>':""}
                    </div>
                </div>
            `;const n=k[a],h=p===n.correct;return`
            <div class="sppv-card">
                <div class="sppv-q-box">
                    <div class="sppv-q-meta">
                        <span class="sppv-q-kicker">${H}</span>
                        <span>${a+1} / ${k.length}</span>
                    </div>
                    <div class="sppv-q-prompt">${n.prompt}</div>
                    <div class="sppv-opts ${n.col?"col":""}">
                        ${n.options.map((q,f)=>{let m="sppv-opt-btn";return p!==null&&(f===n.correct?m+=" correct":f===p&&(m+=" wrong")),`<button type="button" class="${m}" data-${o}-opt="${f}" ${p!==null?"disabled":""}>${q}</button>`}).join("")}
                    </div>
                    ${p!==null?`
                        <div class="sppv-fb ${h?"ok":"no"}">
                            <span>${h?"✓ ":""}${n.feedback}</span>
                            <div style="display:flex; gap:0.45rem; align-items:center;">
                                <button type="button" class="sppv-btn" id="sppv-${o}-speak">${D} <span>Lyt</span></button>
                                <button type="button" class="sppv-btn primary" id="sppv-${o}-next">
                                    ${a<k.length-1?"Næste →":"Se resultat →"}
                                </button>
                            </div>
                        </div>
                    `:""}
                </div>
            </div>
        `}r(),B.appendChild(i)}export{Q as renderSansningPraepositionsverberView};
