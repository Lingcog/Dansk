import{h as o,g as W,b as Le,C as Ve,D as Oe,E as Ye,F as Ue}from"./translations-bundle-YTSO-kTR.js";import{s as ve}from"./shuffle-X2-kEKJo.js";import{r as m}from"./designSystemIcons-BbycS5p3.js";import{g as Z,r as ee,a as Xe}from"./puzzle_slot_hints-BscDLGg9.js";function $(G){return G?G.replace(/^[\p{Extended_Pictographic}\s\uFE0F]+/u,"").trim():""}function tt(G,je,te={}){G.innerHTML="";const N=document.createElement("div");N.className="view-container koekken-vrimmel-view";const xe=document.createElement("div");xe.className="top-bar";const re=document.createElement("button");re.className="back-btn",re.innerHTML=`← ${o("back")}`,re.onclick=()=>je("word_learning"),xe.appendChild(re),N.appendChild(xe);function y(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}function Fe(e,t){if(!e||!t)return!1;if(e===t)return!0;if(e.length>=3&&t.length>=3){if(e.includes(t)||t.includes(e))return!0;if(Math.abs(e.length-t.length)<=1&&e.length>=4){let a=0;const r=Math.min(e.length,t.length);for(let s=0;s<r;s++)e[s]!==t[s]&&a++;if(a<=1)return!0}}return!1}function Me(e,t){const a=b=>b.toLowerCase().replace(/[.,!?:;\-–"']/g,"").trim(),r=e.trim().split(/\s+/),s=r.map(a),i=t.trim().split(/\s+/).map(a).filter(Boolean);let l=0,p=0;const d=[];return s.forEach((b,g)=>{let c=!1;for(let u=p;u<Math.min(p+4,i.length);u++){const f=i[u];if(f===b||Fe(f,b)){c=!0,p=u+1;break}}c?(l++,d.push({word:r[g],correct:!0})):d.push({word:r[g],correct:!1})}),{isSuccess:s.length>0&&(l/s.length>=.7||l===s.length),matchCount:l,totalCount:s.length,wordResults:d,spoken:t}}function ke(e,t,a,r=null,s=null){const i=window.SpeechRecognition||window.webkitSpeechRecognition;if(!i){e.onclick=()=>{t.className="speech-feedback-box incorrect",t.textContent=o("vrimmel_mic_unsupported")||"Tale-genkendelse understøttes i Chrome, Safari og Edge."};return}let l=null,p=!1;const d=e.innerHTML;e.onclick=()=>{if(p&&l){l.stop();return}const n=typeof a=="function"?a():a;if(n)try{l=new i,l.lang="da-DK",l.interimResults=!1,l.maxAlternatives=1,l.onstart=()=>{p=!0,e.classList.add("listening"),e.innerHTML=`<span>🔴</span> ${o("vrimmel_mic_listening")||"Lytter..."}`,t.className="speech-feedback-box listening",t.textContent=`Sig: "${n}"`},l.onresult=b=>{const g=b.results[0][0].transcript.trim(),c=Me(n,g);s&&s(c),c.isSuccess?(t.className="speech-feedback-box correct",t.innerHTML=`🎉 Flot udtalt! "<strong>${g}</strong>" ✓`,r&&r(c)):(t.className="speech-feedback-box incorrect",t.innerHTML=`Prøv igen. Maskinen hørte: "<em>${g}</em>"`)},l.onerror=b=>{p=!1,e.classList.remove("listening"),e.innerHTML=d,b.error!=="no-speech"&&(t.className="speech-feedback-box incorrect",t.textContent=`Mikrofon: ${b.error}`)},l.onend=()=>{p=!1,e.classList.remove("listening"),e.innerHTML=d},l.start()}catch{t.className="speech-feedback-box incorrect",t.textContent="Kunne ikke starte mikrofonen.",e.classList.remove("listening"),e.innerHTML=d}}}const $e=document.createElement("style");$e.textContent=`
        .koekken-vrimmel-view {
            --by-bg: #4A040B;
            --by-surface: #073518;
            --by-surface-hover: #0c4f24;
            --by-surface-input: #02220e;
            --by-border: #136832;
            --by-border-light: #1b793c;
            --by-primary: #22c55e;
            --by-text: #FFFFFF;
            --by-text-muted: #a7f3d0;
            --by-text-subtle: #86efac;

            max-width: 1200px;
            margin: 0 auto;
            padding: 1rem 1.5rem 4rem;
            color: #f8fafc;
        }
        .koekken-vrimmel-view .ds-icon-emoji {
            display: none !important;
        }
        .koekken-vrimmel-view .ds-icon-svg {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            vertical-align: -0.15em;
            color: currentColor;
        }
        .koekken-vrimmel-view .ds-icon-svg svg {
            display: inline-block;
            vertical-align: middle;
            stroke: currentColor;
        }

        .kv-hero-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        .kv-hero-header h1 {
            font-size: 2.2rem;
            font-weight: 800;
            margin-bottom: 0.5rem;
            color: #FFFFFF !important;
            background: none !important;
            -webkit-background-clip: unset !important;
            -webkit-text-fill-color: #FFFFFF !important;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.6rem;
        }
        .kv-hero-header p {
            color: #FFFFFF !important;
            font-size: 1.1rem;
            max-width: 780px;
            margin: 0 auto;
            line-height: 1.5;
            opacity: 0.95;
        }

        /* Tabs Navigation */
        .kv-tabs {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-bottom: 2rem;
            background: var(--by-surface-input, #02220e);
            padding: 0.5rem;
            border-radius: 16px;
            border: 1.5px solid var(--by-border, #136832);
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
        }
        .kv-tab-btn {
            background: transparent;
            color: var(--by-text-muted, #a7f3d0);
            border: none;
            padding: 0.7rem 1.2rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .kv-tab-btn:hover {
            color: #ffffff;
            background: var(--by-surface-hover, #0c4f24);
        }
        .kv-tab-btn.active {
            background: var(--by-primary, #22c55e);
            color: #02220e;
            font-weight: 800;
            box-shadow: 0 4px 14px rgba(34, 197, 94, 0.45);
        }

        /* Panel Container */
        .kv-panel {
            display: none;
            animation: fadeIn 0.3s ease;
        }
        .kv-panel.active {
            display: block;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* =========================================
           TAB 1: VRIMLEBILLEDE & FARVE-RADAR
           ========================================= */
        .vrimmel-card {
            background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832);
            border-radius: 20px;
            padding: 1.5rem;
            margin-bottom: 2rem;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
        }
        .radar-control-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
            margin-bottom: 1.2rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--by-border, #136832);
        }
        .radar-toggle-wrapper {
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        .radar-toggle-btn {
            background: #1e293b;
            color: #f1f5f9;
            border: 2px solid #64748b;
            padding: 0.6rem 1.3rem;
            border-radius: 25px;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .radar-toggle-btn.active {
            background: linear-gradient(135deg, #0284c7, #ea580c);
            border-color: #38bdf8;
            box-shadow: 0 0 20px rgba(56, 189, 248, 0.5);
            color: white;
        }
        .pure-image-toggle-btn {
            background: var(--by-surface-input, #02220e);
            color: #f1f5f9;
            border: 1.5px solid var(--by-border, #136832);
            padding: 0.6rem 1.3rem;
            border-radius: 25px;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .pure-image-toggle-btn:hover {
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
        }
        .pure-image-toggle-btn.active {
            background: var(--by-primary, #22c55e);
            color: #02220e;
            border-color: #86efac;
            box-shadow: 0 0 18px rgba(34, 197, 94, 0.5);
        }
        .vrimmel-stage.pure-mode .vrimmel-hotspot {
            display: none !important;
        }
        .radar-legend {
            display: flex;
            align-items: center;
            gap: 1.2rem;
            font-size: 0.9rem;
        }
        .legend-item {
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .legend-dot-en {
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #38bdf8;
            box-shadow: 0 0 8px #38bdf8;
        }
        .legend-dot-et {
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #f97316;
            box-shadow: 0 0 8px #f97316;
        }

        /* Image with Hotspots */
        .vrimmel-stage {
            position: relative;
            width: 100%;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            line-height: 0;
            background: var(--by-surface-input, #02220e);
        }
        .vrimmel-img {
            width: 100%;
            height: auto;
            display: block;
            user-select: none;
        }
        .vrimmel-hotspot {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 32px;
            height: 32px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 0.8rem;
            border: 2px solid white;
            transition: all 0.25s ease;
            z-index: 10;
            background: rgba(2, 34, 14, 0.85);
            color: #f8fafc;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
        }
        .vrimmel-hotspot:hover {
            transform: translate(-50%, -50%) scale(1.3);
            z-index: 20;
            background: var(--by-primary, #22c55e);
            color: #02220e;
        }

        /* When Radar is Active */
        .radar-active .vrimmel-hotspot.hotspot-en {
            background: rgba(2, 132, 199, 0.92);
            color: white;
            border-color: #7dd3fc;
            box-shadow: 0 0 14px rgba(56, 189, 248, 0.9);
            animation: pulseBlue 1.6s infinite;
        }
        .radar-active .vrimmel-hotspot.hotspot-et {
            background: rgba(234, 88, 12, 0.92);
            color: white;
            border-color: #fdba74;
            box-shadow: 0 0 14px rgba(249, 115, 22, 0.9);
            animation: pulseOrange 1.6s infinite;
        }
        @keyframes pulseBlue {
            0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 10px #38bdf8; }
            50% { transform: translate(-50%, -50%) scale(1.22); box-shadow: 0 0 22px #38bdf8, 0 0 35px rgba(56, 189, 248, 0.6); }
        }
        @keyframes pulseOrange {
            0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 10px #f97316; }
            50% { transform: translate(-50%, -50%) scale(1.22); box-shadow: 0 0 22px #f97316, 0 0 35px rgba(249, 115, 22, 0.6); }
        }

        /* Hotspot popup card */
        .hotspot-detail-card {
            background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832);
            border-radius: 16px;
            padding: 1.5rem;
            margin-top: 1.5rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1.5rem;
            flex-wrap: wrap;
            box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }
        .detail-word-badge {
            display: inline-block;
            padding: 0.35rem 0.8rem;
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 700;
            text-transform: uppercase;
            margin-bottom: 0.5rem;
        }
        .badge-substantiv {
            background: rgba(34, 197, 94, 0.2);
            color: #4ade80;
            border: 1px solid #22c55e;
            padding: 0.35rem 0.8rem;
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 700;
            text-transform: uppercase;
            display: inline-block;
            margin-bottom: 0.5rem;
            margin-right: 0.4rem;
        }
        .badge-en { background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid #0284c7; }
        .badge-et { background: rgba(249, 115, 22, 0.2); color: #fb923c; border: 1px solid #ea580c; }
        .detail-main-word {
            font-size: 1.6rem;
            font-weight: 800;
            color: white;
            margin-bottom: 0.3rem;
        }
        .detail-forms {
            font-size: 0.95rem;
            color: var(--by-text-muted, #a7f3d0);
            margin-bottom: 0.5rem;
        }
        .detail-sentence {
            font-size: 1.05rem;
            color: #FFFFFF;
            font-style: italic;
        }
        .detail-sentence .udtale-word {
            display: inline-block;
            transition: all 0.25s ease;
            padding: 0 2px;
            border-radius: 4px;
        }
        .detail-sentence .udtale-word.correct {
            color: #4ade80 !important;
            font-weight: 700;
        }
        .detail-sentence .udtale-word.incorrect {
            color: #f87171 !important;
            text-decoration: underline wavy #ef4444;
        }
        .listen-word-btn {
            background: var(--by-surface-hover, #0c4f24);
            color: white;
            border: 1.5px solid var(--by-border-light, #1b793c);
            padding: 0.8rem 1.4rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .listen-word-btn:hover {
            background: var(--by-primary, #22c55e);
            color: #02220e;
            transform: scale(1.05);
        }
        .mic-speak-btn {
            background: var(--by-surface-input, #02220e);
            color: #f8fafc;
            border: 1.5px solid var(--by-border, #136832);
            padding: 0.8rem 1.4rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .mic-speak-btn:hover {
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
        }
        .mic-speak-btn.listening {
            border-color: #ef4444;
            background: rgba(239, 68, 68, 0.2);
            color: #fca5a5;
            animation: micGlow 1.2s infinite ease-in-out;
        }
        @keyframes micGlow {
            0%, 100% { box-shadow: 0 0 5px rgba(239, 68, 68, 0.4); transform: scale(1); }
            50% { box-shadow: 0 0 20px rgba(239, 68, 68, 0.8); transform: scale(1.05); }
        }
        .speech-feedback-box {
            width: 100%;
            margin-top: 0.6rem;
            font-size: 0.95rem;
            font-weight: 600;
            padding: 0.5rem 0.8rem;
            border-radius: 8px;
            display: none;
        }
        .speech-feedback-box.correct {
            display: block;
            background: rgba(34, 197, 94, 0.15);
            color: #4ade80;
            border: 1px solid #22c55e;
        }
        .speech-feedback-box.incorrect {
            display: block;
            background: rgba(249, 115, 22, 0.15);
            color: #fb923c;
            border: 1px solid #ea580c;
        }
        .speech-feedback-box.listening {
            display: block;
            background: rgba(56, 189, 248, 0.15);
            color: #38bdf8;
            border: 1px solid #0284c7;
        }
        @keyframes shakeBin {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-6px); }
            40%, 80% { transform: translateX(6px); }
        }
        .bin-shake {
            animation: shakeBin 0.4s ease;
            border-color: #ef4444 !important;
        }

        /* En/Et Sorting Game */
        .sorting-game-box {
            background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832);
            border-radius: 18px;
            padding: 1.5rem;
            margin-top: 2rem;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
        }
        .sorting-header-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
            margin-bottom: 1.2rem;
        }
        .sorting-header-row h3 {
            font-size: 1.3rem;
            margin: 0;
            color: #FFFFFF;
        }
        .sort-progress-badge {
            background: rgba(34, 197, 94, 0.2);
            color: #86efac;
            border: 1px solid var(--by-border, #136832);
            padding: 0.4rem 1rem;
            border-radius: 20px;
            font-weight: 800;
            font-size: 0.9rem;
        }
        .bins-container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.2rem;
            margin-bottom: 1.5rem;
        }
        .sort-bin {
            border-radius: 16px;
            padding: 1.2rem;
            min-height: 180px;
            transition: all 0.2s ease;
            cursor: pointer;
        }
        .bin-en {
            background: rgba(2, 132, 199, 0.12);
            border: 2px dashed #0284c7;
        }
        .bin-en:hover {
            background: rgba(2, 132, 199, 0.22);
        }
        .bin-et {
            background: rgba(234, 88, 12, 0.12);
            border: 2px dashed #ea580c;
        }
        .bin-et:hover {
            background: rgba(234, 88, 12, 0.22);
        }
        .bin-title {
            font-size: 1.15rem;
            font-weight: 800;
            margin-bottom: 0.8rem;
            text-align: center;
        }
        .bin-title-en { color: #38bdf8; }
        .bin-title-et { color: #fb923c; }
        .bin-items-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .chip-in-bin {
            background: var(--by-surface-input, #02220e);
            padding: 0.4rem 0.8rem;
            border-radius: 8px;
            font-size: 0.9rem;
            font-weight: 600;
            color: white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            border: 1px solid var(--by-border, #136832);
        }
        .words-bank-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            justify-content: center;
            background: var(--by-surface-input, #02220e);
            padding: 1.2rem;
            border-radius: 14px;
            border: 1px solid var(--by-border, #136832);
        }
        .sort-word-chip {
            background: var(--by-surface-hover, #0c4f24);
            color: white;
            border: 1.5px solid var(--by-border, #136832);
            padding: 0.55rem 1.1rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sort-word-chip:hover {
            border-color: var(--by-primary, #22c55e);
            background: #15803d;
            transform: translateY(-2px);
        }
        .sort-word-chip.selected {
            border-color: #86efac;
            box-shadow: 0 0 14px rgba(34, 197, 94, 0.6);
            background: var(--by-primary, #22c55e);
            color: #02220e;
        }
        .sort-word-chip.placed {
            opacity: 0.35;
            pointer-events: none;
            background: #02220e;
            text-decoration: line-through;
        }
        .sort-actions-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 1.2rem;
            flex-wrap: wrap;
            gap: 1rem;
        }
        .reset-sort-btn {
            background: var(--by-surface-input, #02220e);
            color: white;
            border: 1px solid var(--by-border, #136832);
            padding: 0.6rem 1.2rem;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .reset-sort-btn:hover {
            background: var(--by-surface-hover, #0c4f24);
        }

        /* =========================================
           TAB 2: DETEKTIV-MISSIONEN
           ========================================= */
        .mission-card {
            background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832);
            border-radius: 20px;
            padding: 2rem;
            max-width: 800px;
            margin: 0 auto;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
        }
        .mission-header {
            text-align: center;
            margin-bottom: 1.8rem;
        }
        .mission-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #f59e0b;
            color: #000;
            font-weight: 800;
            font-size: 0.85rem;
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            text-transform: uppercase;
            margin-bottom: 0.6rem;
        }
        .mission-title {
            font-size: 1.6rem;
            font-weight: 800;
            color: white;
            margin-bottom: 0.4rem;
        }
        .mission-counter {
            font-size: 0.95rem;
            color: var(--by-text-muted, #a7f3d0);
        }
        .clues-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
            margin-bottom: 2rem;
        }
        .clue-btn {
            background: var(--by-surface-input, #02220e);
            border: 1.5px solid var(--by-border, #136832);
            color: white;
            padding: 1.2rem;
            border-radius: 14px;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.25s ease;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.4rem;
        }
        .clue-btn:hover {
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
            transform: translateY(-3px);
        }
        .clue-btn.selected-correct {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            border-color: #86efac !important;
            color: #ffffff !important;
            font-weight: 800 !important;
        }
        .clue-btn.selected-wrong {
            background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
            border-color: #fca5a5 !important;
            color: #ffffff !important;
            font-weight: 800 !important;
        }
        .mission-feedback {
            text-align: center;
            min-height: 50px;
            margin-top: 1rem;
        }
        .mission-next-btn {
            background: var(--by-primary, #22c55e);
            color: #02220e;
            font-weight: 800;
            border: none;
            padding: 0.8rem 1.6rem;
            border-radius: 12px;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s ease;
            margin-top: 1rem;
        }
        .mission-next-btn:hover {
            background: #4ade80;
            transform: scale(1.05);
        }

        /* =========================================
           TAB 3: EN LILLE HISTORIE
           ========================================= */
        .story-container {
            max-width: 800px;
            margin: 0 auto;
            background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832);
            border-radius: 20px;
            padding: 2rem;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
        }
        .story-nav-pills {
            display: flex; gap: 0.6rem; justify-content: center; flex-wrap: wrap; margin-bottom: 1.8rem;
        }
        .story-nav-btn {
            background: var(--by-surface-input, #02220e); color: var(--by-text-muted, #a7f3d0); border: 1.5px solid var(--by-border, #136832); padding: 0.6rem 1.2rem;
            border-radius: 12px; font-weight: 700; font-size: 0.95rem; cursor: pointer; transition: all 0.2s ease;
        }
        .story-nav-btn:hover { border-color: var(--by-primary, #22c55e); color: white; transform: translateY(-2px); }
        .story-nav-btn.active {
            background: var(--by-primary, #22c55e); color: #02220e; border-color: #86efac; box-shadow: 0 4px 12px rgba(34, 197, 94, 0.35); font-weight: 800;
        }
        .story-step-card {
            background: var(--by-surface-input, #02220e);
            border: 1px solid var(--by-border, #136832);
            border-radius: 16px;
            padding: 1.5rem;
            margin-bottom: 1.5rem;
            border-left: 5px solid var(--by-primary, #22c55e);
            transition: all 0.3s ease;
        }
        .story-step-card.active-step {
            border-left-color: #f59e0b;
            box-shadow: 0 4px 20px rgba(245, 158, 11, 0.2);
        }
        .story-step-card h4 {
            font-size: 1.15rem;
            margin-bottom: 0.6rem;
            color: #f1f5f9;
        }
        .story-options-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-top: 0.8rem;
        }
        .story-opt-btn {
            background: var(--by-surface, #073518);
            color: white;
            border: 1px solid var(--by-border, #136832);
            padding: 0.6rem 1.2rem;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .story-opt-btn:hover {
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
        }
        .story-opt-btn.correct {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            border-color: #86efac !important;
            color: #ffffff !important;
            font-weight: 800 !important;
        }
        .story-opt-btn.wrong {
            background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
            border-color: #fca5a5 !important;
            color: #ffffff !important;
            font-weight: 800 !important;
        }
        .story-explanation-box {
            background: rgba(34, 197, 94, 0.15);
            border: 1px solid #22c55e;
            border-radius: 14px;
            padding: 1.2rem;
            margin-top: 1.5rem;
            font-size: 1rem;
            color: #4ade80;
            text-align: center;
        }

        /* =========================================
           TAB 4: OVEREMNE OG UNDEREMNE
           ========================================= */
        .category-card {
            max-width: 800px;
            margin: 0 auto;
            background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832);
            border-radius: 20px;
            padding: 2rem;
            text-align: center;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
        }
        .category-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #8b5cf6;
            color: white;
            font-weight: 800;
            font-size: 0.85rem;
            padding: 0.35rem 0.9rem;
            border-radius: 20px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 0.8rem;
        }
        .category-subwords-row {
            display: flex;
            justify-content: center;
            gap: 0.8rem;
            flex-wrap: wrap;
            margin: 1.2rem 0 1.6rem;
        }
        .category-word-chip {
            background: var(--by-surface-input, #02220e);
            border: 1.5px solid var(--by-border, #136832);
            color: #f8fafc;
            padding: 0.6rem 1.2rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1.1rem;
        }
        .category-options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
            margin-top: 1.2rem;
        }
        .category-opt-btn {
            background: var(--by-surface-input, #02220e);
            border: 1.5px solid var(--by-border, #136832);
            color: white;
            padding: 1.1rem;
            border-radius: 14px;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
        }
        .category-opt-btn:hover {
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
            transform: translateY(-2px);
        }
        .category-opt-btn.selected-correct {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            border-color: #86efac !important;
            color: #ffffff !important;
            font-weight: 800 !important;
        }
        .category-opt-btn.selected-wrong {
            background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
            border-color: #fca5a5 !important;
            color: #ffffff !important;
            font-weight: 800 !important;
        }

        /* =========================================
           TAB 5: SÆTNINGSBYGGER (UDFORSK & OPGAVER)
           ========================================= */
        .sentence-builder-card {
            max-width: 960px;
            margin: 0 auto;
            background: rgba(30, 41, 59, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        /* =========================================
           TAB 5: SÆTNINGSBYGGER (UDFORSK & OPGAVER)
           ========================================= */
        .sentence-builder-card {
            max-width: 960px;
            margin: 0 auto;
            background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832);
            border-radius: 20px;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
        }

        /* Sub-navigation for Tab 5 */
        .sb-sub-nav {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 2rem;
            border-bottom: 1px solid var(--by-border, #136832);
            padding-bottom: 1rem;
            flex-wrap: wrap;
        }
        .sb-sub-btn {
            background: var(--by-surface-input, #02220e);
            color: var(--by-text-muted, #a7f3d0);
            border: 1.5px solid var(--by-border, #136832);
            padding: 0.75rem 1.4rem;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-sub-btn:hover {
            color: white;
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
        }
        .sb-sub-btn.active {
            background: var(--by-primary, #22c55e);
            color: #02220e;
            border-color: #86efac;
            font-weight: 800;
            box-shadow: 0 4px 15px rgba(34, 197, 94, 0.45);
        }

        /* Grammar Legend */
        .grammar-legend-bar {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 1.2rem;
            margin-bottom: 1.5rem;
            padding: 0.6rem 1rem;
            background: var(--by-surface-input, #02220e);
            border-radius: 12px;
            border: 1px solid var(--by-border, #136832);
            font-size: 0.85rem;
        }
        .grammar-legend-item { display: flex; align-items: center; gap: 0.4rem; }
        .legend-chip { width: 12px; height: 12px; border-radius: 3px; display: inline-block; }
        .chip-substantiv { background: #22c55e; box-shadow: 0 0 6px rgba(34, 197, 94, 0.6); }
        .chip-verbum { background: #ef4444; box-shadow: 0 0 6px rgba(239, 68, 68, 0.6); }
        .chip-adjektiv { background: #f97316; box-shadow: 0 0 6px rgba(249, 115, 22, 0.6); }
        .chip-sted { background: #0284c7; box-shadow: 0 0 6px rgba(2, 132, 199, 0.6); }
        .chip-tid { background: #8b5cf6; box-shadow: 0 0 6px rgba(139, 92, 246, 0.6); }

        /* Free Builder Styles */
        .sb-category-row {
            margin-bottom: 1.3rem;
            background: var(--by-surface-input, #02220e);
            border-radius: 14px;
            padding: 1rem 1.2rem;
            border: 1px solid var(--by-border, #136832);
            border-left: 4px solid #64748b;
        }
        .sb-cat-subjekt { border-left-color: #22c55e; }
        .sb-cat-verbum { border-left-color: #ef4444; }
        .sb-cat-objekt { border-left-color: #22c55e; }
        .sb-cat-sted { border-left-color: #0284c7; }

        .sb-category-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.7rem;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .sb-category-title {
            font-size: 0.95rem;
            font-weight: 700;
            color: #ffffff;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-category-badge {
            font-size: 0.75rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.2rem 0.5rem;
            border-radius: 6px;
        }
        .badge-cat-subjekt { background: rgba(34, 197, 94, 0.2); color: #86efac; border: 1px solid rgba(34, 197, 94, 0.4); }
        .badge-cat-verbum { background: rgba(239, 68, 68, 0.2); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.4); }
        .badge-cat-objekt { background: rgba(34, 197, 94, 0.2); color: #86efac; border: 1px solid rgba(34, 197, 94, 0.4); }
        .badge-cat-sted { background: rgba(2, 132, 199, 0.2); color: #93c5fd; border: 1px solid rgba(2, 132, 199, 0.4); }

        .sb-chips-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .sb-chip-btn {
            background: rgba(255, 255, 255, 0.08);
            color: #f8fafc;
            border: 1.5px solid rgba(255, 255, 255, 0.18);
            padding: 0.55rem 1rem;
            border-radius: 10px;
            font-size: 0.95rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sb-chip-btn:hover {
            color: white;
            background: rgba(255, 255, 255, 0.16);
            border-color: rgba(255, 255, 255, 0.35);
            transform: translateY(-2px);
        }
        .sb-chip-btn.selected {
            font-weight: 800;
            transform: translateY(-2px);
        }

        /* LØSNING 1: SOLIDE BRIKKER */
        .sb-cat-subjekt .sb-chip-btn.selected,
        .sb-cat-objekt .sb-chip-btn.selected {
            background: linear-gradient(135deg, #16a34a 0%, #15803d 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #86efac !important;
            box-shadow: 0 4px 16px rgba(34, 197, 94, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }
        .sb-cat-verbum .sb-chip-btn.selected {
            background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #fca5a5 !important;
            box-shadow: 0 4px 16px rgba(239, 68, 68, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }
        .sb-cat-sted .sb-chip-btn.selected {
            background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #93c5fd !important;
            box-shadow: 0 4px 16px rgba(2, 132, 199, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }

        /* Live Result Box */
        .sb-live-box {
            background: var(--by-surface-input, #02220e);
            border: 2px solid var(--by-border, #136832);
            border-radius: 16px;
            padding: 1.4rem;
            margin-top: 1.5rem;
            text-align: center;
        }
        .sb-live-label {
            font-size: 0.8rem;
            color: #94a3b8;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 0.6rem;
            font-weight: 700;
        }
        .sb-live-sentence {
            font-size: 1.35rem;
            font-weight: 800;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .grammar-word { font-weight: 800; }
        .word-substantiv { color: #4ade80; }
        .word-verbum { color: #f87171; }
        .word-adjektiv { color: #fb923c; }
        .word-sted { color: #60a5fa; }
        .word-tid { color: #c084fc; }

        .sb-listen-btn {
            background: var(--by-surface, #073518);
            color: #f8fafc;
            border: 1.5px solid var(--by-primary, #22c55e);
            padding: 0.65rem 1.4rem;
            border-radius: 25px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-listen-btn:hover {
            background: var(--by-surface-hover, #0c4f24);
            box-shadow: 0 0 15px rgba(34, 197, 94, 0.35);
            transform: scale(1.03);
        }
        .sb-mic-btn {
            background: rgba(239, 68, 68, 0.15) !important;
            border-color: #ef4444 !important;
            color: #fca5a5 !important;
        }
        .sb-mic-btn:hover {
            background: rgba(239, 68, 68, 0.3) !important;
            box-shadow: 0 0 15px rgba(239, 68, 68, 0.5) !important;
            transform: scale(1.03);
        }
        .sb-mic-btn.listening {
            background: #ef4444 !important;
            color: #ffffff !important;
            border-color: #f87171 !important;
            animation: micGlow 1.2s infinite ease-in-out;
        }

        /* Challenge / Task Mode */
        .sb-task-container {
            animation: fadeIn 0.3s ease;
        }
        .sb-task-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            flex-wrap: wrap;
            gap: 0.8rem;
        }
        .sb-task-pills {
            display: flex;
            gap: 0.35rem;
            flex-wrap: wrap;
        }
        .sb-task-pill {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: var(--by-surface-input, #02220e);
            color: var(--by-text-muted, #a7f3d0);
            border: 1px solid var(--by-border, #136832);
            font-size: 0.8rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }
        .sb-task-pill.active {
            border-color: var(--by-primary, #22c55e);
            color: #02220e;
            background: var(--by-primary, #22c55e);
            font-weight: 800;
        }
        .sb-task-pill.done {
            background: #16a34a;
            color: #ffffff;
            border-color: #22c55e;
        }

        /* Step 1: Semantic Match */
        .sb-context-card {
            background: var(--by-surface-input, #02220e);
            border: 1px solid var(--by-border, #136832);
            border-radius: 14px;
            padding: 1.2rem;
            margin-bottom: 1.5rem;
        }
        .sb-context-title {
            font-size: 1.05rem;
            color: var(--by-text-muted, #a7f3d0);
            margin-bottom: 0.8rem;
        }
        .sb-context-elements {
            display: flex;
            gap: 0.8rem;
            flex-wrap: wrap;
            margin-bottom: 0.8rem;
        }
        .sb-context-chip {
            padding: 0.6rem 1rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 1.05rem;
            display: flex;
            flex-direction: column;
            gap: 0.2rem;
        }
        .sb-context-chip.subjekt { background: rgba(34, 197, 94, 0.2); color: #86efac; border: 1px solid rgba(34, 197, 94, 0.4); }
        .sb-context-chip.verbum { background: rgba(239, 68, 68, 0.2); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.4); }
        .sb-context-chip.sted { background: rgba(2, 132, 199, 0.2); color: #93c5fd; border: 1px solid rgba(2, 132, 199, 0.4); }
        .sb-chip-role {
            font-size: 0.82rem;
            text-transform: uppercase;
            font-weight: 800;
            letter-spacing: 0.5px;
            opacity: 0.95;
        }

        .sb-question-box {
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(34, 197, 94, 0.3);
            border-radius: 12px;
            padding: 1rem 1.3rem;
            margin-bottom: 1.5rem;
            text-align: center;
        }
        .sb-question-text {
            font-size: 1.25rem;
            font-weight: 800;
            color: white;
        }
        .sb-options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 0.8rem;
            margin-bottom: 1.5rem;
        }
        .sb-option-btn {
            background: var(--by-surface-input, #02220e);
            color: white;
            border: 1.5px solid var(--by-border, #136832);
            padding: 1rem 1.2rem;
            border-radius: 14px;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
        }
        .sb-option-btn:hover {
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
            transform: translateY(-2px);
        }
        .sb-option-btn.correct {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            border-color: #86efac !important;
            color: #ffffff !important;
            font-weight: 800 !important;
            box-shadow: 0 0 15px rgba(34, 197, 94, 0.5) !important;
        }
        .sb-option-btn.incorrect {
            background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
            border-color: #fca5a5 !important;
            color: #ffffff !important;
            font-weight: 800 !important;
            animation: shakeBin 0.4s ease;
        }

        /* Step 2: Puzzle */
        .sb-puzzle-section {
            background: var(--by-surface-input, #02220e);
            border: 1px solid var(--by-border, #136832);
            border-radius: 16px;
            padding: 1.5rem;
            margin-top: 1.5rem;
            animation: fadeIn 0.35s ease;
        }
        .sb-puzzle-title {
            font-size: 1.15rem;
            font-weight: 800;
            color: #f8fafc;
            margin-bottom: 0.4rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-puzzle-desc {
            font-size: 0.9rem;
            color: var(--by-text-muted, #a7f3d0);
            margin-bottom: 1.2rem;
        }
        .sb-puzzle-slots {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .sb-puzzle-slot {
            background: #041d0b;
            border: 2px dashed var(--by-border, #136832);
            border-radius: 14px;
            padding: 1rem 0.8rem;
            min-height: 104px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            transition: all 0.25s ease;
            text-align: center;
            position: relative;
            box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.35);
        }
        .sb-puzzle-slot.slot-0 {
            border-color: rgba(34, 197, 94, 0.55);
            background: linear-gradient(180deg, rgba(34, 197, 94, 0.12) 0%, rgba(4, 29, 11, 0.95) 100%);
        }
        .sb-puzzle-slot.slot-1 {
            border-color: rgba(239, 68, 68, 0.55);
            background: linear-gradient(180deg, rgba(239, 68, 68, 0.12) 0%, rgba(4, 29, 11, 0.95) 100%);
        }
        .sb-puzzle-slot.slot-2 {
            border-color: rgba(34, 197, 94, 0.55);
            background: linear-gradient(180deg, rgba(34, 197, 94, 0.12) 0%, rgba(4, 29, 11, 0.95) 100%);
        }
        .sb-puzzle-slot.slot-3 {
            border-color: rgba(56, 189, 248, 0.55);
            background: linear-gradient(180deg, rgba(56, 189, 248, 0.12) 0%, rgba(4, 29, 11, 0.95) 100%);
        }

        .sb-puzzle-slot .slot-hint {
            font-size: 1.15rem;
            color: #ffffff;
            font-weight: 800;
            line-height: 1.25;
            letter-spacing: -0.2px;
            text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
        }
        .sb-puzzle-slot .slot-trans {
            font-size: 0.92rem;
            font-weight: 600;
            line-height: 1.25;
            margin-top: 0.2rem;
            letter-spacing: 0.2px;
        }
        .sb-puzzle-slot.slot-0 .slot-trans { color: #86efac; }
        .sb-puzzle-slot.slot-1 .slot-trans { color: #fca5a5; }
        .sb-puzzle-slot.slot-2 .slot-trans { color: #86efac; }
        .sb-puzzle-slot.slot-3 .slot-trans { color: #7dd3fc; }

        .sb-puzzle-slot .slot-role {
            font-size: 0.78rem;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            margin-top: 0.35rem;
            font-weight: 800;
            opacity: 0.9;
        }
        .sb-puzzle-slot.slot-0 .slot-role { color: #4ade80; }
        .sb-puzzle-slot.slot-1 .slot-role { color: #f87171; }
        .sb-puzzle-slot.slot-2 .slot-role { color: #4ade80; }
        .sb-puzzle-slot.slot-3 .slot-role { color: #38bdf8; }

        .sb-puzzle-slot.filled {
            border-style: solid;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
        }
        .sb-puzzle-slot.filled.slot-0 {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            border-color: #86efac !important;
        }
        .sb-puzzle-slot.filled.slot-1 {
            background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
            border-color: #fca5a5 !important;
        }
        .sb-puzzle-slot.filled.slot-2 {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            border-color: #86efac !important;
        }
        .sb-puzzle-slot.filled.slot-3 {
            background: linear-gradient(135deg, #0284c7, #0369a1) !important;
            border-color: #93c5fd !important;
        }
        .sb-puzzle-slot.filled .slot-filled-word {
            font-weight: 800;
            font-size: 1.25rem;
            line-height: 1.2;
            color: #ffffff;
            margin-bottom: 0.15rem;
        }
        .sb-puzzle-slot.filled .slot-remove {
            position: absolute;
            top: 6px;
            right: 8px;
            font-size: 0.85rem;
            color: #ffffff;
            opacity: 0.8;
            transition: all 0.2s;
        }
        .sb-puzzle-slot.filled:hover .slot-remove {
            opacity: 1;
            transform: scale(1.1);
        }

        @media (max-width: 640px) {
            .sb-puzzle-slots {
                grid-template-columns: repeat(2, 1fr);
                gap: 0.6rem;
            }
            .sb-puzzle-slot {
                min-height: 96px;
                padding: 0.8rem 0.5rem;
            }
            .sb-puzzle-slot .slot-hint {
                font-size: 1.05rem;
            }
            .sb-puzzle-slot .slot-trans {
                font-size: 0.85rem;
            }
            .sb-puzzle-slot .slot-role {
                font-size: 0.72rem;
            }
        }

        .sb-puzzle-bank {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            justify-content: center;
            margin-bottom: 1.2rem;
            padding: 1rem;
            background: rgba(0, 0, 0, 0.35);
            border: 1px solid var(--by-border, #136832);
            border-radius: 12px;
            min-height: 60px;
        }
        .sb-puzzle-chip {
            background: var(--by-surface, #073518);
            color: white;
            border: 1.5px solid var(--by-border, #136832);
            padding: 0.65rem 1.2rem;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sb-puzzle-chip:hover {
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
            transform: translateY(-2px);
        }
        .sb-puzzle-chip.placed {
            opacity: 0.25;
            pointer-events: none;
            text-decoration: line-through;
        }

        /* Feedback box */
        .sb-feedback-box {
            text-align: center;
            margin-top: 1rem;
        }
        .sb-feedback-msg {
            font-size: 1.15rem;
            font-weight: 700;
            margin-bottom: 0.8rem;
            padding: 0.8rem 1.2rem;
            border-radius: 12px;
            display: inline-block;
        }
        .sb-feedback-msg.success {
            background: rgba(34, 197, 94, 0.15);
            color: #4ade80;
            border: 1px solid #22c55e;
        }
        .sb-feedback-msg.error {
            background: rgba(239, 68, 68, 0.15);
            color: #f87171;
            border: 1px solid #ef4444;
        }
        .sb-action-row {
            display: flex;
            justify-content: center;
            gap: 0.8rem;
            flex-wrap: wrap;
            margin-top: 0.6rem;
        }
        .sb-action-btn {
            background: var(--by-primary, #22c55e);
            color: #02220e;
            border: none;
            padding: 0.7rem 1.4rem;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .sb-action-btn:hover {
            background: #4ade80;
            transform: translateY(-2px);
        }
    `,N.appendChild($e);const he=document.createElement("div");he.className="kv-hero-header";const qe=$(o("koekken_hero_title"))||"Køkkenet og hjemmet";he.innerHTML=`
        <h1><span class="kv-hero-icon">${m("coffee","",{size:30})}</span> <span>${qe}</span></h1>
        <p>${o("koekken_hero_desc")}</p>
    `,N.appendChild(he);const ne=document.createElement("div");ne.className="kv-tabs";const Be=[{id:"tab_vrimmel",label:o("tab_label_vrimmel"),icon:m("search","",{size:16})},{id:"tab_detektiv",label:o("tab_label_detektiv"),icon:m("eye","",{size:16})},{id:"tab_historie",label:o("tab_label_historie"),icon:m("thought","",{size:16})},{id:"tab_kontekst",label:o("tab_label_kontekst"),icon:m("layers","",{size:16})},{id:"tab_saetning",label:o("tab_label_saetning"),icon:m("edit","",{size:16})}];let _e="tab_vrimmel";Be.forEach(e=>{const t=document.createElement("button");t.className=`kv-tab-btn ${e.id===_e?"active":""}`,t.dataset.tab=e.id,t.innerHTML=`<span class="kv-tab-icon">${e.icon}</span> <span>${e.label}</span>`,t.onclick=()=>ye(e.id),ne.appendChild(t)}),N.appendChild(ne);const S=document.createElement("div");N.appendChild(S);function ye(e){_e=e;const t=W();history.pushState(null,"","#/"+t+"/koekken_hjemmet/"+e),ne.querySelectorAll(".kv-tab-btn").forEach(a=>{a.classList.toggle("active",a.dataset.tab===e)}),S.querySelectorAll(".kv-panel").forEach(a=>{a.classList.toggle("active",a.dataset.panel===e)})}const Pe=[{word:"en sol",clean:"sol",gender:"en",bestemt:"solen",flertal:"sole",x:8.8,y:18,iconName:"lightbulb",sentence:"Solen skinner ind ad vinduet."},{word:"et vindue",clean:"vindue",gender:"et",bestemt:"vinduet",flertal:"vinduer",x:15,y:11,iconName:"home",sentence:"Hun åbner et vindue."},{word:"et træ",clean:"træ",gender:"et",bestemt:"træet",flertal:"træer",x:19.5,y:23,iconName:"mapPin",sentence:"Der står et træ i haven."},{word:"en hund",clean:"hund",gender:"en",bestemt:"hunden",flertal:"hunde",x:11.5,y:70,iconName:"user",sentence:"Hunden spiser mad."},{word:"en kat",clean:"kat",gender:"en",bestemt:"katten",flertal:"katte",x:18.5,y:67,iconName:"eye",sentence:"Katten kigger på madskålen."},{word:"et barn",clean:"barn",gender:"et",bestemt:"barnet",flertal:"børn",x:28.5,y:55,iconName:"user",sentence:"Barnet spiser mad."},{word:"en mor",clean:"mor",gender:"en",bestemt:"moren",flertal:"mødre",x:34,y:44,iconName:"user",sentence:"Moren laver mad."},{word:"en far",clean:"far",gender:"en",bestemt:"faren",flertal:"fædre",x:49,y:46,iconName:"user",sentence:"Faren taler ved bordet."},{word:"en seng",clean:"seng",gender:"en",bestemt:"sengen",flertal:"senge",x:60,y:38,iconName:"home",sentence:"Sengen står inde i soveværelset."},{word:"et stykke tøj",clean:"stykke tøj",gender:"et",bestemt:"tøjet",flertal:"tøj",x:71,y:32,iconName:"tag",sentence:"Tøjet hænger på en knage."},{word:"en sko",clean:"sko",gender:"en",bestemt:"skoen",flertal:"sko",x:71,y:53,iconName:"tag",sentence:"Skoene står på gulvet."},{word:"en stol",clean:"stol",gender:"en",bestemt:"stolen",flertal:"stole",x:29,y:83,iconName:"home",sentence:"Drengen sidder på en stol."},{word:"en mad",clean:"mad",gender:"en",bestemt:"maden",flertal:"madder",x:38,y:64,iconName:"coffee",sentence:"De spiser mad sammen."},{word:"en kop",clean:"kop",gender:"en",bestemt:"koppen",flertal:"kopper",x:42,y:58,iconName:"coffee",sentence:"Hun drikker en kop kaffe."},{word:"et stykke kød",clean:"stykke kød",gender:"et",bestemt:"kødet",flertal:"kød",x:44.5,y:68,iconName:"coffee",sentence:"De spiser kød til aften."},{word:"en fisk",clean:"fisk",gender:"en",bestemt:"fisken",flertal:"fisk",x:47.5,y:70,iconName:"coffee",sentence:"De spiser fisk til frokost."},{word:"et glas",clean:"glas",gender:"et",bestemt:"glasset",flertal:"glas",x:54.5,y:64,iconName:"coffee",sentence:"Hun drikker et glas vand."},{word:"et bord",clean:"bord",gender:"et",bestemt:"bordet",flertal:"borde",x:57,y:68,iconName:"home",sentence:"Familien sidder ved bordet."},{word:"en kaffe",clean:"kaffe",gender:"en",bestemt:"kaffen",flertal:"kaffe",x:90.5,y:49,iconName:"coffee",sentence:"Faren drikker varm kaffe."},{word:"et problem",clean:"problem",gender:"et",bestemt:"problemet",flertal:"problemer",x:93,y:79,iconName:"alertTriangle",sentence:"Kaffen vælter – det er et problem."}],V=document.createElement("div");V.className="kv-panel active",V.dataset.panel="tab_vrimmel";const O=document.createElement("div");O.className="vrimmel-card";const we=document.createElement("div");we.className="radar-control-bar";const q=document.createElement("button");q.className="pure-image-toggle-btn",q.innerHTML=`<span>${m("image","",{size:16})}</span> <span>${o("vrimmel_pure_btn")}</span> <strong id="pure-mode-status">${o("vrimmel_status_off")}</strong>`;let Y=!1;q.onclick=()=>{Y=!Y,U.classList.toggle("pure-mode",Y),q.classList.toggle("active",Y),q.querySelector("#pure-mode-status").textContent=Y?o("vrimmel_status_on"):o("vrimmel_status_off")},we.appendChild(q),O.appendChild(we);const U=document.createElement("div");U.className="vrimmel-stage";const oe=document.createElement("img");oe.src="assets/koekken_vrimmel.jpg",oe.alt="Køkkenet og hjemmet vrimlebillede",oe.className="vrimmel-img",U.appendChild(oe);const z=document.createElement("div");z.className="hotspot-detail-card",z.innerHTML=`
        <div>
            <div class="detail-word-badge badge-en">${o("koekken_default_badge")}</div>
            <div class="detail-main-word">${o("koekken_default_title")}</div>
            <div class="detail-forms">${o("koekken_default_desc")}</div>
        </div>
    `,Pe.forEach(e=>{const t=document.createElement("div");t.className=`vrimmel-hotspot hotspot-${e.gender}`,t.style.left=`${e.x}%`,t.style.top=`${e.y}%`,t.textContent="?",t.title=e.word,t.onclick=()=>{const a=W(),r=Le[e.word]?.[a]||(a!=="da"?Le[e.word]?.en:null),s=r?.meaning,i=r?.sentence,l=e.sentence.split(" ").map(n=>`<span class="udtale-word">${n}</span>`).join(" ");z.innerHTML=`
                <div style="flex: 1; min-width: 250px;">
                    <div>
                        <span class="badge-substantiv">${o("vrimmel_badge_substantiv")}</span>
                        <span class="detail-word-badge badge-${e.gender}">${e.gender==="en"?$(o("vrimmel_badge_en")):$(o("vrimmel_badge_et"))}</span>
                    </div>
                    <div class="detail-main-word" style="display: flex; align-items: center; gap: 0.6rem;">
                        <span>${m(e.iconName||"tag","",{size:24})}</span>
                        <span>${e.word}</span>
                        <button id="listen-curr-word" style="background: none; border: none; cursor: pointer; display: inline-flex; align-items: center; color: var(--by-text-subtle, #86efac);" title="Hør ordet">${m("volume","",{size:18})}</button>
                        ${s?`<span style="font-size: 1.1rem; color: #a7f3d0; font-weight: 500; margin-left: 0.5rem;">(${s})</span>`:""}
                    </div>
                    <div class="detail-forms">${o("vrimmel_form_bestemt")} <strong>${e.bestemt}</strong> | ${o("vrimmel_form_flertal")} <strong>${e.flertal}</strong></div>
                    <div class="detail-sentence" id="vrimmel-sentence-display">"${l}"</div>
                    ${i?`<div style="font-size: 0.95rem; color: #a7f3d0; font-style: italic; margin-top: 0.2rem;">"${i}"</div>`:""}
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.6rem; align-items: flex-start;">
                    <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
                        <button class="listen-word-btn" id="listen-curr-sentence">
                            <span>${m("volume","",{size:18})}</span> <span>Hør sætning</span>
                        </button>
                        <button class="mic-speak-btn" id="mic-curr-sentence">
                            <span>${m("mic","",{size:18})}</span> <span>Udtal sætning</span>
                        </button>
                    </div>
                    <div class="speech-feedback-box" id="speech-feedback"></div>
                </div>
            `,z.querySelector("#listen-curr-sentence").onclick=()=>{y(e.sentence)},z.querySelector("#listen-curr-word").onclick=()=>{e.audioFile?new Audio(e.audioFile).play().catch(()=>y(e.word)):y(e.word)};const p=z.querySelector("#mic-curr-sentence"),d=z.querySelector("#speech-feedback");ke(p,d,e.sentence,n=>{const b=z.querySelectorAll("#vrimmel-sentence-display .udtale-word");n.wordResults.forEach((g,c)=>{b[c]&&(b[c].className=`udtale-word ${g.correct?"correct":"incorrect"}`)})},n=>{const b=z.querySelectorAll("#vrimmel-sentence-display .udtale-word");n.wordResults.forEach((g,c)=>{b[c]&&(b[c].className=`udtale-word ${g.correct?"correct":"incorrect"}`)})}),e.audioFile?new Audio(e.audioFile).play().catch(()=>y(e.sentence)):y(e.sentence)},U.appendChild(t)}),O.appendChild(U),O.appendChild(z),V.appendChild(O);const B=document.createElement("div");B.className="sorting-game-box";const P=document.createElement("div");P.className="sorting-header-row";const De=$(o("sort_kitchen_title"));P.innerHTML=`
        <div>
            <h3 style="font-size: 1.3rem; margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                <span>${m("layers","",{size:20})}</span>
                <span>${De}</span>
            </h3>
            <p style="color: var(--by-text-muted, #a7f3d0); margin: 0.2rem 0 0; font-size: 0.95rem;">${o("sort_instruction")}</p>
        </div>
        <div class="sort-progress-badge" id="sort-progress-text">${o("sort_progress_text").replace("{n}",0).replace("{total}",20)}</div>
    `,B.appendChild(P);const ae=document.createElement("div");ae.className="bins-container";const Ae=$(o("sort_bin_en_title")),T=document.createElement("div");T.className="sort-bin bin-en",T.innerHTML=`<div class="bin-title bin-title-en" style="display: flex; align-items: center; justify-content: center; gap: 0.4rem;">${m("tag","",{size:16})} <span>${Ae}</span></div><div class="bin-items-list" id="bin-en-items"></div>`;const Re=$(o("sort_bin_et_title")),L=document.createElement("div");L.className="sort-bin bin-et",L.innerHTML=`<div class="bin-title bin-title-et" style="display: flex; align-items: center; justify-content: center; gap: 0.4rem;">${m("tag","",{size:16})} <span>${Re}</span></div><div class="bin-items-list" id="bin-et-items"></div>`,ae.appendChild(T),ae.appendChild(L),B.appendChild(ae);const D=document.createElement("div");D.className="words-bank-row";const se=[{name:"mor",gender:"en"},{name:"far",gender:"en"},{name:"barn",gender:"et"},{name:"bord",gender:"et"},{name:"stol",gender:"en"},{name:"seng",gender:"en"},{name:"kop",gender:"en"},{name:"kaffe",gender:"en"},{name:"glas",gender:"et"},{name:"mad",gender:"en"},{name:"stykke kød",gender:"et"},{name:"fisk",gender:"en"},{name:"hund",gender:"en"},{name:"kat",gender:"en"},{name:"vindue",gender:"et"},{name:"sol",gender:"en"},{name:"træ",gender:"et"},{name:"stykke tøj",gender:"et"},{name:"sko",gender:"en"},{name:"problem",gender:"et"}];let j=null,ie=0;function He(){D.innerHTML="",se.forEach(e=>{const t=document.createElement("button");t.className="sort-word-chip",t.textContent=e.name,t.onclick=()=>{j=e,D.querySelectorAll(".sort-word-chip").forEach(a=>a.classList.remove("selected")),t.classList.add("selected")},D.appendChild(t)})}He(),T.onclick=()=>Ne("en",T.querySelector("#bin-en-items")),L.onclick=()=>Ne("et",L.querySelector("#bin-et-items"));function Ne(e,t){if(j)if(j.gender===e){const a=document.createElement("div");a.className="chip-in-bin",a.textContent=`${e} ${j.name}`,t.appendChild(a),ie++,P.querySelector("#sort-progress-text").textContent=o("sort_progress_text").replace("{n}",ie).replace("{total}",se.length),D.querySelectorAll(".sort-word-chip").forEach(r=>{r.textContent===j.name&&(r.classList.add("placed"),r.classList.remove("selected"))}),ie===se.length&&(P.querySelector("#sort-progress-text").innerHTML=o("sort_all_complete")),j=null}else{const a=e==="en"?T:L;a.classList.add("bin-shake"),setTimeout(()=>a.classList.remove("bin-shake"),400)}}const ze=document.createElement("div");ze.className="sort-actions-bar";const F=document.createElement("button");F.className="reset-sort-btn";const Ke=$(o("sort_reset_btn"));F.innerHTML=`<span>${m("refresh","",{size:16})}</span> <span>${Ke}</span>`,F.style.display="inline-flex",F.style.alignItems="center",F.style.gap="0.5rem",F.onclick=()=>{ie=0,j=null,T.querySelector("#bin-en-items").innerHTML="",L.querySelector("#bin-et-items").innerHTML="",P.querySelector("#sort-progress-text").textContent=o("sort_progress_text").replace("{n}",0).replace("{total}",se.length),He()},ze.appendChild(F),B.appendChild(D),B.appendChild(ze),V.appendChild(B),S.appendChild(V);const le=document.createElement("div");le.className="kv-panel",le.dataset.panel="tab_detektiv";const ce=[{title:"Find 3 ting, man kan drikke",iconName:"coffee",targetCount:3,options:[{text:"en kaffe",correct:!0},{text:"et bord",correct:!1},{text:"et glas vand",correct:!0},{text:"en stol",correct:!1},{text:"en kop te",correct:!0},{text:"en sko",correct:!1}]},{title:"Find 3 ting, man kan spise",iconName:"coffee",targetCount:3,options:[{text:"en mad",correct:!0},{text:"en seng",correct:!1},{text:"et stykke kød",correct:!0},{text:"et vindue",correct:!1},{text:"en fisk",correct:!0},{text:"en hund",correct:!1}]},{title:"Find 3 personer eller familiemedlemmer",iconName:"users",targetCount:3,options:[{text:"en mor",correct:!0},{text:"et bord",correct:!1},{text:"en far",correct:!0},{text:"et barn",correct:!0},{text:"en kop",correct:!1},{text:"et stykke tøj",correct:!1}]},{title:"Find 3 møbler i hjemmet",iconName:"home",targetCount:3,options:[{text:"et bord",correct:!0},{text:"en stol",correct:!0},{text:"en sol",correct:!1},{text:"en seng",correct:!0},{text:"en fisk",correct:!1},{text:"et glas",correct:!1}]},{title:"Find 3 dyr eller kæledyr",iconName:"user",targetCount:3,options:[{text:"en hund",correct:!0},{text:"et bord",correct:!1},{text:"en kat",correct:!0},{text:"en kop",correct:!1},{text:"en fisk",correct:!0},{text:"en sol",correct:!1}]},{title:"Find 3 ting man kan have på",iconName:"tag",targetCount:3,options:[{text:"et stykke tøj",correct:!0},{text:"en sko",correct:!0},{text:"en jakke",correct:!0},{text:"en seng",correct:!1},{text:"en kaffe",correct:!1},{text:"et træ",correct:!1}]},{title:"Find 3 genstande af glas eller porcelæn",iconName:"coffee",targetCount:3,options:[{text:"et glas",correct:!0},{text:"en mad",correct:!1},{text:"en kop",correct:!0},{text:"en hund",correct:!1},{text:"en tallerken",correct:!0},{text:"et problem",correct:!1}]},{title:"Find 3 ting man ser ud ad vinduet",iconName:"mapPin",targetCount:3,options:[{text:"en sol",correct:!0},{text:"en stol",correct:!1},{text:"et træ",correct:!0},{text:"en seng",correct:!1},{text:"en fugl",correct:!0},{text:"et stykke kød",correct:!1}]}];let X=0;const A=document.createElement("div");A.className="mission-card";function Se(){A.innerHTML="";const e=ce[X];let t=0;const a=document.createElement("div");a.className="mission-header",a.innerHTML=`
            <div class="mission-badge" style="display: inline-flex; align-items: center; gap: 0.4rem;">
                <span>${m("search","",{size:14})}</span>
                <span>${o("tab_label_detektiv")} ${X+1} / ${ce.length}</span>
            </div>
            <div style="font-size: 1.6rem; font-weight: 800; color: white; margin-bottom: 0.4rem; display: flex; align-items: center; justify-content: center; gap: 0.6rem;">
                <span>${m(e.iconName||"search","",{size:22})}</span>
                <span>${e.title}</span>
            </div>
            <div class="mission-counter">${o("koekken_detektiv_count_prompt")}</div>
        `,A.appendChild(a);const r=document.createElement("div");r.className="clues-grid";const s=document.createElement("div");s.className="mission-feedback",W(),ve(e.options).forEach(i=>{const l=document.createElement("button");l.className="clue-btn",l.innerHTML=`<span>${i.text}</span>`,l.onclick=()=>{if(!(l.classList.contains("selected-correct")||l.classList.contains("selected-wrong")))if(i.correct)if(l.classList.add("selected-correct"),t++,t===e.targetCount){const p=$(o("koekken_detektiv_complete")),d=X<ce.length-1?o("koekken_detektiv_next"):$(o("koekken_detektiv_restart"));s.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.3rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                <span>${m("check","",{size:20})}</span>
                                <span>Rigtigt svaret! ${p}</span>
                            </div>
                            <button class="mission-next-btn" id="next-mission-btn">
                                ${d}
                            </button>
                        `,s.querySelector("#next-mission-btn").onclick=()=>{X=(X+1)%ce.length,Se()}}else s.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
                                <span>${m("check","",{size:16})}</span>
                                <span>Rigtigt svaret! (${t} af ${e.targetCount})</span>
                            </div>
                        `;else l.classList.add("selected-wrong"),s.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                            ✗ ${o("top100_wrong_try_again")}
                        </div>
                    `,setTimeout(()=>{l.classList.remove("selected-wrong")},800)},r.appendChild(l)}),A.appendChild(r),A.appendChild(s)}Se(),le.appendChild(A),S.appendChild(le);const de=document.createElement("div");de.className="kv-panel",de.dataset.panel="tab_historie";const pe=[{title:"1. Kaffen vælter",fullStoryText:"En kop kaffe står på bordet. Der sker et uheld. Der er et problem. Kvinden bruger en klud.",steps:[{q:"1. Hvad står på bordet?",options:[{text:"En kop kaffe",correct:!0},{text:"En sko",correct:!1},{text:"Et træ",correct:!1}]},{q:"2. Hvad sker der?",options:[{text:"En ferie",correct:!1},{text:"Et uheld",correct:!0},{text:"En hund",correct:!1}]},{q:"3. Hvad er der nu?",options:[{text:"Et problem",correct:!0},{text:"En gave",correct:!1},{text:"Et barn",correct:!1}]},{q:"4. Hvad gør kvinden?",options:[{text:"Hun sover i sengen",correct:!1},{text:"Hun bruger en klud",correct:!0}]}]},{title:"2. Godmorgen i huset",fullStoryText:"Barnet vågner i sengen. Barnet tager sko på. Barnet sidder på en stol. Familien spiser mad.",steps:[{q:"1. Hvor vågner barnet?",options:[{text:"I sengen",correct:!0},{text:"I køleskabet",correct:!1},{text:"På bordet",correct:!1}]},{q:"2. Hvad tager barnet på?",options:[{text:"En tallerken",correct:!1},{text:"Tøj og sko",correct:!0},{text:"En lampe",correct:!1}]},{q:"3. Hvor sidder barnet?",options:[{text:"I vasken",correct:!1},{text:"På en stol",correct:!0},{text:"Under sengen",correct:!1}]},{q:"4. Hvad gør familien?",options:[{text:"De spiser mad",correct:!0},{text:"De sover igen",correct:!1},{text:"De køber et hus",correct:!1}]}]},{title:"3. Aftensmad sammen",fullStoryText:"Moren laver mad. Familien spiser fisk. De drikker et glas vand. Faren taler ved bordet.",steps:[{q:"1. Hvem laver mad?",options:[{text:"Moren laver mad",correct:!0},{text:"Hunden",correct:!1},{text:"Katten",correct:!1}]},{q:"2. Hvad spiser de?",options:[{text:"De spiser papir",correct:!1},{text:"De spiser fisk",correct:!0},{text:"De spiser sko",correct:!1}]},{q:"3. Hvad drikker de?",options:[{text:"En gryde",correct:!1},{text:"Et glas vand",correct:!0},{text:"En kop te",correct:!1}]},{q:"4. Hvad gør faren?",options:[{text:"Faren sover",correct:!1},{text:"Faren taler ved bordet",correct:!0},{text:"Faren løber",correct:!1}]}]},{title:"4. Katten vil have mad",fullStoryText:"Katten kigger på madskålen. Faren giver katten mad. Dyrene spiser mad.",steps:[{q:"1. Hvor kigger katten hen?",options:[{text:"På madskålen",correct:!0},{text:"På et tog",correct:!1},{text:"På en cykel",correct:!1}]},{q:"2. Hvad gør faren?",options:[{text:"Han taber koppen",correct:!1},{text:"Han giver katten mad",correct:!0},{text:"Han går i seng",correct:!1}]},{q:"3. Hvad gør katten og hunden?",options:[{text:"De læser en bog",correct:!1},{text:"De spiser mad",correct:!0},{text:"De sover på bordet",correct:!1}]}]}];let R=0;const C=document.createElement("div");C.className="story-container";function Ee(){C.innerHTML="";const e=pe[R],t=document.createElement("div");t.className="story-nav-pills",pe.forEach((p,d)=>{const n=document.createElement("button");n.className=`story-nav-btn ${d===R?"active":""}`,n.textContent=`Historie ${d+1}`,n.onclick=()=>{R=d,Ee()},t.appendChild(n)}),C.appendChild(t);const a=document.createElement("h2");a.style.fontSize="1.8rem",a.style.marginBottom="0.4rem",a.style.textAlign="center",a.textContent=e.title,C.appendChild(a);const r=document.createElement("p");r.style.color="#94a3b8",r.style.textAlign="center",r.style.marginBottom="1.8rem",r.textContent="Vælg det rigtige ord for at bygge historien:",C.appendChild(r);const s=document.createElement("div");s.className="story-steps-list",e.steps.forEach((p,d)=>{const n=document.createElement("div");n.className=`story-step-card ${d===0?"active-step":""}`,n.id=`koekken-step-${d}`,d>0&&(n.style.opacity="0.35",n.style.pointerEvents="none");const b=document.createElement("h4");b.style.marginBottom="0.6rem",b.textContent=p.q,n.appendChild(b);const g=document.createElement("div");g.className="story-options-row";const c=document.createElement("div");c.className="story-step-feedback",ve(p.options).forEach(u=>{const f=document.createElement("button");f.className="story-opt-btn",f.textContent=u.text,f.onclick=()=>{if(u.correct){f.classList.add("correct"),c.innerHTML='<div style="color: #4ade80; font-weight: 700; margin-top: 0.6rem;">✓ Rigtigt svaret!</div>',g.querySelectorAll(".story-opt-btn").forEach(x=>{x.style.pointerEvents="none"});const v=s.querySelector(`#koekken-step-${d+1}`);if(v)v.style.opacity="1",v.style.pointerEvents="auto",v.classList.add("active-step");else{const x=C.querySelector("#koekken-story-complete-box");x&&(x.style.display="block",x.scrollIntoView({behavior:"smooth",block:"nearest"}))}}else f.classList.add("wrong"),c.innerHTML=`<div style="color: #f87171; font-weight: 700; margin-top: 0.6rem;">✗ ${o("top100_wrong_try_again")}</div>`,setTimeout(()=>f.classList.remove("wrong"),700)},g.appendChild(f)}),n.appendChild(g),n.appendChild(c),s.appendChild(n)}),C.appendChild(s);const i=document.createElement("div");i.id="koekken-story-complete-box",i.className="story-explanation-box",i.style.display="none";const l=R===pe.length-1;i.innerHTML=`
            <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem;">
                🎉 Flot klaret! Du har gennemført historien.
            </div>
            <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap; margin-top: 1rem;">
                <button class="story-opt-btn" id="btn-next-koekken-story" style="background: #22c55e; color: #0f172a; font-weight: 800;">
                    ${l?"Start forfra ↺":"Gå til næste historie ➔"}
                </button>
            </div>
        `,C.appendChild(i),i.querySelector("#btn-next-koekken-story").onclick=()=>{R=(R+1)%pe.length,Ee()}}Ee(),de.appendChild(C),S.appendChild(de);const me=document.createElement("div");me.className="kv-panel",me.dataset.panel="tab_kontekst";const be=[{type:"find_overemne",subwords:["et bord","en stol","en seng"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Møbler",correct:!0},{text:"Transport",correct:!1},{text:"Vejr",correct:!1}]},{type:"find_overemne",subwords:["en hund","en kat","en fisk"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Dyr og kæledyr",correct:!0},{text:"Bygninger",correct:!1},{text:"Tøj",correct:!1}]},{type:"find_underemner",overemne:"Service og køkkenting",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en tallerken",correct:!0},{text:"en kop",correct:!0},{text:"et glas",correct:!0},{text:"et træ",correct:!1},{text:"en cykel",correct:!1},{text:"en sol",correct:!1}]},{type:"find_underemner",overemne:"Mad og drikke",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"brød",correct:!0},{text:"mælk",correct:!0},{text:"kaffe",correct:!0},{text:"en lampe",correct:!1},{text:"en dør",correct:!1},{text:"en radio",correct:!1}]},{type:"find_overemne",subwords:["en hund","en kat","en fisk"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Dyr og kæledyr",correct:!0},{text:"Tøj",correct:!1},{text:"Transport",correct:!1}]},{type:"find_overemne",subwords:["et stykke tøj","en sko","en jakke"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Tøj og påklædning",correct:!0},{text:"Møbler",correct:!1},{text:"Mad",correct:!1}]},{type:"find_underemner",overemne:"Morgenmad og drikkevarer",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"kaffe",correct:!0},{text:"en mad",correct:!0},{text:"et glas vand",correct:!0},{text:"en sko",correct:!1},{text:"en seng",correct:!1},{text:"et træ",correct:!1}]},{type:"find_underemner",overemne:"Husets rum og inventar",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en seng",correct:!0},{text:"en stol",correct:!0},{text:"et vindue",correct:!0},{text:"en kat",correct:!1},{text:"en fisk",correct:!1},{text:"et stykke kød",correct:!1}]}];let M=0;const k=document.createElement("div");k.className="category-card";function ge(){if(k.innerHTML="",M>=be.length){k.innerHTML=`
                <div style="font-size: 2.8rem; margin-bottom: 0.6rem;">${m("trophy","",{size:48})}</div>
                <h2 style="font-size: 1.8rem; color: #4ade80; margin-bottom: 0.6rem;">${o("top100_category_complete_title")}</h2>
                <p style="color: #cbd5e1; font-size: 1.05rem; margin-bottom: 1.6rem;">
                    ${o("top100_category_complete_desc")}
                </p>
                <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap;">
                    <button class="mission-next-btn" id="restart-kitchen-category-btn" style="background: #475569; color: white;">
                        ${o("top100_start_over_btn")}
                    </button>
                    <button class="mission-next-btn" id="kitchen-category-next-tab-btn" style="background: #22c55e; color: #0f172a;">
                        ${o("top100_goto_saetning_btn")}
                    </button>
                </div>
            `,k.querySelector("#restart-kitchen-category-btn").onclick=()=>{M=0,ge()},k.querySelector("#kitchen-category-next-tab-btn").onclick=()=>{ye("tab_saetning")};return}const e=be[M];let t=0;const a=document.createElement("div");if(a.className="category-badge",a.innerHTML=`<span style="display: inline-flex; align-items: center; gap: 0.4rem;">${m("tag","",{size:14})} <span>${o("top100_task_counter").replace("{current}",M+1).replace("{total}",be.length)}</span></span>`,k.appendChild(a),e.type==="find_overemne"){const r=document.createElement("h3");r.style.fontSize="1.35rem",r.style.color="#94a3b8",r.style.margin="0.3rem 0 0.8rem",r.textContent=o("top100_underemner_label"),k.appendChild(r);const s=document.createElement("div");s.className="category-subwords-row",e.subwords.forEach(d=>{const n=document.createElement("span");n.className="category-word-chip",n.textContent=d,s.appendChild(n)}),k.appendChild(s);const i=document.createElement("div");i.style.fontSize="1.25rem",i.style.fontWeight="800",i.style.color="#f8fafc",i.style.marginBottom="1.2rem",i.textContent=o("top100_q_find_overemne"),k.appendChild(i);const l=document.createElement("div");l.className="category-options-grid";const p=document.createElement("div");p.style.marginTop="1.2rem",ve(e.options).forEach(d=>{const n=document.createElement("button");n.className="category-opt-btn",n.textContent=d.text,n.onclick=()=>{d.correct?(n.classList.add("selected-correct"),l.querySelectorAll(".category-opt-btn").forEach(b=>b.style.pointerEvents="none"),p.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.2rem; font-weight: 800; margin-bottom: 0.8rem;">
                                ✓ ${o("top100_correct_overemne_prefix")} ${d.text}
                            </div>
                            <button class="mission-next-btn" id="next-category-btn">${o("top100_next_task_btn")}</button>
                        `,p.querySelector("#next-category-btn").onclick=()=>{M++,ge()}):(n.classList.add("selected-wrong"),p.innerHTML=`
                            <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                                ✗ ${o("top100_wrong_try_again")}
                            </div>
                        `,setTimeout(()=>n.classList.remove("selected-wrong"),700))},l.appendChild(n)}),k.appendChild(l),k.appendChild(p)}else{const r=document.createElement("div");r.style.fontSize="0.95rem",r.style.color="#94a3b8",r.style.textTransform="uppercase",r.style.letterSpacing="0.5px",r.textContent=o("top100_overemne_label"),k.appendChild(r);const s=document.createElement("h2");s.style.fontSize="1.8rem",s.style.color="#38bdf8",s.style.margin="0.3rem 0 0.8rem",s.textContent=e.overemne,k.appendChild(s);const i=document.createElement("p");i.style.color="#cbd5e1",i.style.fontSize="1.05rem",i.style.marginBottom="1.2rem",i.textContent=o("top100_q_find_underemner"),k.appendChild(i);const l=document.createElement("div");l.className="category-options-grid";const p=document.createElement("div");p.style.marginTop="1.2rem",ve(e.options).forEach(d=>{const n=document.createElement("button");n.className="category-opt-btn",n.textContent=d.text,n.onclick=()=>{n.classList.contains("selected-correct")||n.classList.contains("selected-wrong")||(d.correct?(n.classList.add("selected-correct"),t++,t===e.targetCount?(p.innerHTML=`
                                <div style="color: #4ade80; font-size: 1.2rem; font-weight: 800; margin-bottom: 0.8rem;">
                                    🎉 ${o("top100_correct_all_underemner")}
                                </div>
                                <button class="mission-next-btn" id="next-category-btn">
                                    ${M<be.length-1?o("top100_next_task_btn"):o("top100_see_result_btn")}
                                </button>
                            `,p.querySelector("#next-category-btn").onclick=()=>{M++,ge()}):p.innerHTML=`
                                <div style="color: #4ade80; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                                    ✓ Rigtigt svaret! (${t} af ${e.targetCount})
                                </div>
                            `):(n.classList.add("selected-wrong"),p.innerHTML=`
                            <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                                ✗ ${o("top100_wrong_try_again")}
                            </div>
                        `,setTimeout(()=>n.classList.remove("selected-wrong"),700)))},l.appendChild(n)}),k.appendChild(l),k.appendChild(p)}}ge(),me.appendChild(k),S.appendChild(me);const ue=document.createElement("div");ue.className="kv-panel",ue.dataset.panel="tab_saetning";const Q=document.createElement("div");Q.className="sentence-builder-card";const fe=document.createElement("div");fe.className="sb-sub-nav";const K=document.createElement("button");K.className="sb-sub-btn active",K.innerHTML=`<span>${m("edit","",{size:16})}</span> <span>1. Udforsk & byg selv</span>`;const I=document.createElement("button");I.className="sb-sub-btn",I.innerHTML=`<span>${m("puzzle","",{size:16})}</span> <span>2. Opgave & puslespil</span>`,fe.appendChild(K),fe.appendChild(I),Q.appendChild(fe);const E=document.createElement("div");E.className="sb-free-container";const w=document.createElement("div");w.className="sb-challenge-container",w.style.display="none",Q.appendChild(E),Q.appendChild(w),K.onclick=()=>{K.classList.add("active"),I.classList.remove("active"),E.style.display="block",w.style.display="none"},I.onclick=()=>{I.classList.add("active"),K.classList.remove("active"),E.style.display="none",w.style.display="block"};function Ie(){const e=W(),t=Ve(e);E.innerHTML=`
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger</h3>
                <p style="color: var(--by-text-muted, #a7f3d0); font-size: 1.05rem; max-width: 650px; margin: 0 auto;">
                    Vælg et element fra hver række herunder. Prøv forskellige kombinationer og lyt til hvordan sætningen lyder på dansk!
                </p>
                ${e!=="da"&&t?`
                <p style="color: #e2e8f0; font-size: 0.95rem; opacity: 0.88; max-width: 650px; margin: 0.35rem auto 0; font-style: italic;">
                    ${t}
                </p>`:""}
            </div>

            <!-- Grammatisk farveforklaring -->
            <div class="grammar-legend-bar">
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> <strong>1. Hvem?</strong> (Subjekt - grøn)</div>
                <div class="grammar-legend-item"><span class="legend-chip chip-verbum"></span> <strong>2. Handling</strong> (Verbum - rød)</div>
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> <strong>3. Hvilken ting?</strong> (Objekt - grøn)</div>
                <div class="grammar-legend-item"><span class="legend-chip chip-sted"></span> <strong>4. Hvor?</strong> (Sted - blå)</div>
            </div>

            <div id="free-builder-rows"></div>

            <!-- Live Output Sentence -->
            <div class="sb-live-box">
                <div class="sb-live-label">Din samlede sætning</div>
                <div class="sb-live-sentence" id="free-live-sentence"></div>
                <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap;">
                    <button class="sb-listen-btn" id="free-listen-btn">
                        <span>${m("volume","",{size:16})}</span> <span>Hør udtale</span>
                    </button>
                    <button class="sb-listen-btn sb-mic-btn" id="free-mic-btn">
                        <span>${m("mic","",{size:16})}</span> <span>Test din udtale</span>
                    </button>
                </div>
                <div class="speech-feedback-box" id="free-speech-feedback" style="max-width: 600px; margin: 0.8rem auto 0; text-align: center;"></div>
            </div>
        `;const a=[{id:"subjekt",title:"1. Hvem taler vi om?",role:"Subjekt",catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",icon:m("user","",{size:16}),options:["Faren","Moren","Barnet","Hunden","Katten","Gæsten","Pigen","Drengen"]},{id:"verbum",title:"2. Hvad laver personen / dyret?",role:"Verbum",catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",icon:m("zap","",{size:16}),options:["drikker","spiser","sidder på","åbner","kigger på","finder","tager","steger"]},{id:"objekt",title:"3. Hvilken genstand eller ting?",role:"Objekt (Ting)",catClass:"sb-cat-objekt",badgeClass:"badge-cat-objekt",icon:m("tag","",{size:16}),options:["en kop kaffe","et glas vand","en mad","et vindue","en stol","en sko","et stykke kød","en fisk"]},{id:"sted",title:"4. Hvor i hjemmet sker det?",role:"Sted (Rum)",catClass:"sb-cat-sted",badgeClass:"badge-cat-sted",icon:m("mapPin","",{size:16}),options:["i køkkenet","ved bordet","i stuen","i haven","i soveværelset","på gulvet","ved vinduet","i sofaen"]}];let r=["Moren","drikker","en kop kaffe","i køkkenet"];const s=E.querySelector("#free-builder-rows"),i=E.querySelector("#free-live-sentence"),l=E.querySelector("#free-listen-btn"),p=E.querySelector("#free-mic-btn"),d=E.querySelector("#free-speech-feedback");function n(){i.innerHTML=`
                <span class="grammar-word word-substantiv">${r[0]}</span>
                <span class="grammar-word word-verbum">${r[1]}</span>
                <span class="grammar-word word-substantiv">${r[2]}</span>
                <span class="grammar-word word-sted">${r[3]}</span>.
            `,d&&(d.className="speech-feedback-box",d.style.display="none")}l.onclick=()=>{y(`${r[0]} ${r[1]} ${r[2]} ${r[3]}`)},ke(p,d,()=>`${r[0]} ${r[1]} ${r[2]} ${r[3]}.`,b=>{i.querySelectorAll(".grammar-word").forEach(g=>{g.style.boxShadow="0 0 16px rgba(74, 222, 128, 0.7)",setTimeout(()=>g.style.boxShadow="",2e3)})}),a.forEach((b,g)=>{const c=document.createElement("div");c.className=`sb-category-row ${b.catClass}`;const u=e!=="da"?Oe(b.title,e):"";c.innerHTML=`
                <div class="sb-category-header">
                    <div class="sb-category-title" style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
                        <span>${b.icon}</span>
                        <span>${b.title}</span>
                        ${u?`<span class="sb-cat-trans" style="font-size: 0.88rem; opacity: 0.85; font-weight: normal; color: #a7f3d0;">(${u})</span>`:""}
                    </div>
                    <span class="sb-category-badge ${b.badgeClass}">${b.role}</span>
                </div>
                <div class="sb-chips-grid"></div>
            `;const f=c.querySelector(".sb-chips-grid");b.options.forEach(v=>{const x=document.createElement("button");x.className=`sb-chip-btn ${r[g]===v?"selected":""}`,x.textContent=v,x.onclick=()=>{r[g]=v,f.querySelectorAll(".sb-chip-btn").forEach(h=>h.classList.remove("selected")),x.classList.add("selected"),n(),y(v)},f.appendChild(x)}),s.appendChild(c)}),n()}const J=[{context:"Det er tidlig morgen i køkkenet.",subjekt:"Moren",verbum:"drikker",sted:"i køkkenet",questionPrompt:"Hvad drikker moren i køkkenet?",targetWord:"en kop kaffe",distractors:["en stol","et vindue","en sko"],pedagogyNote:"Man drikker kaffe for at vågne om morgenen!"},{context:"Familien skal spise aftensmad ved bordet.",subjekt:"Faren",verbum:"sidder på",sted:"ved bordet",questionPrompt:"Hvad sidder faren på ved bordet?",targetWord:"en stol",distractors:["en kaffe","et vindue","en sol"],pedagogyNote:"Man sidder på en stol ved bordet."},{context:"Barnet er sultent efter børnehaven.",subjekt:"Barnet",verbum:"spiser",sted:"i stuen",questionPrompt:"Hvad spiser barnet i stuen?",targetWord:"en mad",distractors:["en seng","et træ","et stykke tøj"],pedagogyNote:"Barnet spiser en mad, når det er sultent."},{context:"Katten sidder sulten foran madskålen.",subjekt:"Katten",verbum:"kigger på",sted:"på gulvet",questionPrompt:"Hvad kigger katten på på gulvet?",targetWord:"en fisk",distractors:["en kop","et problem","solen"],pedagogyNote:"Katte elsker fisk!"},{context:"Hunden er meget træt efter en lang gåtur.",subjekt:"Hunden",verbum:"sover i",sted:"i soveværelset",questionPrompt:"Hvad sover hunden i i soveværelset?",targetWord:"sengen",distractors:["koppen","glasset","vinduet"],pedagogyNote:"Hunden sover trygt i den bløde seng."},{context:"Solen bager udenfor i haven på en varm sommerdag.",subjekt:"Gæsten",verbum:"drikker",sted:"i haven",questionPrompt:"Hvad drikker gæsten i haven?",targetWord:"et glas vand",distractors:["et bord","et stykke tøj","en sko"],pedagogyNote:"Gæsten slukker tørsten med koldt vand."},{context:"Der er varmt og indelukket inde i huset.",subjekt:"Faren",verbum:"åbner",sted:"i stuen",questionPrompt:"Hvad åbner faren i stuen?",targetWord:"et vindue",distractors:["en kaffe","et stykke kød","en hund"],pedagogyNote:"Faren åbner et vindue for at få frisk luft ind."},{context:"Barnet skal ud at lege i haven og skal have fodtøj på.",subjekt:"Barnet",verbum:"tager",sted:"på fødderne",questionPrompt:"Hvad tager barnet på fødderne?",targetWord:"skoene",distractors:["træet","solen","maden"],pedagogyNote:"Man tager sko på fødderne, før man går ud."},{context:"Moren tilbereder et varmt aftensmåltid til familien.",subjekt:"Moren",verbum:"steger",sted:"i køkkenet",questionPrompt:"Hvad steger moren i køkkenet?",targetWord:"et stykke kød",distractors:["en seng","en stol","et vindue"],pedagogyNote:"Moren steger et stykke kød på panden."},{context:"Faren kigger ud ad ruden på naturen i haven.",subjekt:"Faren",verbum:"kigger på",sted:"i haven",questionPrompt:"Hvad kigger faren på i haven?",targetWord:"et træ",distractors:["sengen","tøjet","koppen"],pedagogyNote:"Ude i haven står der et stort grønt træ."}];let _=0;const Te=new Set;function Ce(){w.innerHTML="";const e=J[_],t=document.createElement("div");t.className="sb-task-header";const a=document.createElement("div");a.innerHTML=`
            <div style="font-size: 0.85rem; color: #86efac; font-weight: 800; text-transform: uppercase;">
                Udfordring ${_+1} af ${J.length}
            </div>
            <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0; display: flex; align-items: center; gap: 0.5rem;">
                <span>${m("puzzle","",{size:22})}</span>
                <span>Find tingen & saml puslespillet</span>
            </h3>
        `,t.appendChild(a);const r=document.createElement("div");r.className="sb-task-pills",J.forEach((x,h)=>{const H=document.createElement("div");H.className=`sb-task-pill ${h===_?"active":""} ${Te.has(h)?"done":""}`,H.textContent=h+1,H.onclick=()=>{_=h,Ce()},r.appendChild(H)}),t.appendChild(r),w.appendChild(t);const s=W(),i=Z(0,s),l=Z(1,s),p=Z(2,s),d=Z(3,s),n=s!=="da"?Ye(e.context,s):"",b=s!=="da"?Ue(e.questionPrompt,s):"",g=document.createElement("div");g.className="sb-context-card",g.innerHTML=`
            <div class="sb-context-title" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.25rem; text-align: center;">
                <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                    <span>${m("mapPin","",{size:16})}</span>
                    <em>${e.context}</em>
                </div>
                ${n?`<div class="sb-context-trans" style="font-size: 0.92rem; opacity: 0.9; color: #a7f3d0; font-style: italic;">(${n})</div>`:""}
            </div>
            <div class="sb-context-elements">
                <div class="sb-context-chip subjekt">
                    <span class="sb-chip-role">${i.danish} <span class="chip-trans">(${i.translation})</span></span>
                    <span>${e.subjekt}</span>
                </div>
                <div class="sb-context-chip verbum">
                    <span class="sb-chip-role">${l.danish} <span class="chip-trans">(${l.translation})</span></span>
                    <span>${e.verbum}</span>
                </div>
                <div class="sb-context-chip sted">
                    <span class="sb-chip-role">${d.danish} <span class="chip-trans">(${d.translation})</span></span>
                    <span>${e.sted}</span>
                </div>
            </div>
        `,w.appendChild(g);const c=document.createElement("div");c.className="sb-question-box",c.innerHTML=`
            <div style="font-size: 0.92rem; color: #38bdf8; font-weight: 800; text-transform: uppercase; margin-bottom: 0.35rem; letter-spacing: 0.5px;">
                Spørgsmål 3: ${p.danish} <span style="opacity: 0.85; font-weight: 600; text-transform: none;">(${p.translation})</span> – Genstand / Objekt
            </div>
            <div class="sb-question-text">
                ${e.questionPrompt}
                ${b?`<div style="font-size: 0.92rem; opacity: 0.88; font-weight: normal; margin-top: 0.25rem; color: #bae6fd;">(${b})</div>`:""}
            </div>
        `,w.appendChild(c);const u=document.createElement("div");u.className="sb-options-grid";const f=[e.targetWord,...e.distractors].sort(()=>Math.random()-.5),v=document.createElement("div");v.className="sb-puzzle-section",v.style.display="none",f.forEach(x=>{const h=document.createElement("button");h.className="sb-option-btn",h.textContent=x,h.onclick=()=>{h.classList.contains("correct")||(x===e.targetWord?(h.classList.add("correct"),u.querySelectorAll(".sb-option-btn").forEach(H=>{H!==h&&(H.style.opacity="0.4"),H.style.pointerEvents="none"}),y(x),We(v,e),v.style.display="block",v.scrollIntoView({behavior:"smooth",block:"nearest"})):(h.classList.add("incorrect"),y("Nej, prøv igen"),setTimeout(()=>h.classList.remove("incorrect"),600)))},u.appendChild(h)}),w.appendChild(u),w.appendChild(v)}function We(e,t){const a=W();e.innerHTML=`
            <div class="sb-puzzle-title" style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                <span>${m("puzzle","",{size:20})}</span> <span>Trin 2: Puslespillet – Saml hele sætningen!</span>
            </div>
            <div class="sb-puzzle-desc">
                Klik på brikkerne i den rigtige danske ordstilling: <strong>1. Hvem ➔ 2. Handling ➔ 3. Hvilken ting ➔ 4. Hvor</strong>.
            </div>

            <!-- 4 Slots -->
            <div class="sb-puzzle-slots" id="puzzle-slots">
                <div class="sb-puzzle-slot slot-0" data-idx="0">
                    ${ee(0,a)}
                </div>
                <div class="sb-puzzle-slot slot-1" data-idx="1">
                    ${ee(1,a)}
                </div>
                <div class="sb-puzzle-slot slot-2" data-idx="2">
                    ${ee(2,a)}
                </div>
                <div class="sb-puzzle-slot slot-3" data-idx="3">
                    ${ee(3,a)}
                </div>
            </div>

            <!-- Bank of chips -->
            <div class="sb-puzzle-bank" id="puzzle-bank"></div>

            <!-- Feedback -->
            <div class="sb-feedback-box" id="puzzle-feedback"></div>
        `;const r=[t.subjekt,t.verbum,t.targetWord,t.sted],s=[...r].sort(()=>Math.random()-.5);let i=[null,null,null,null];const l=e.querySelector("#puzzle-slots"),p=e.querySelector("#puzzle-bank"),d=e.querySelector("#puzzle-feedback");function n(){l.querySelectorAll(".sb-puzzle-slot").forEach((c,u)=>{const f=i[u],v=Z(u,a);f?(c.className=`sb-puzzle-slot filled slot-${u}`,c.innerHTML=Xe(f,v.role),c.onclick=()=>{i[u]=null,n()}):(c.className=`sb-puzzle-slot slot-${u}`,c.innerHTML=ee(u,a),c.onclick=null)}),p.innerHTML="";const g={};i.filter(Boolean).forEach(c=>g[c]=(g[c]||0)+1),s.forEach(c=>{const u=document.createElement("button");u.className="sb-puzzle-chip",u.textContent=c,(g[c]||0)>0?(u.classList.add("placed"),g[c]--):u.onclick=()=>{const v=i.indexOf(null);v!==-1&&(i[v]=c,y(c),n())},p.appendChild(u)}),i.includes(null)?d.innerHTML="":b()}function b(){const g=i.every((u,f)=>u===r[f]),c=`${i[0]} ${i[1]} ${i[2]} ${i[3]}.`;if(g){Te.add(_),y(c),d.innerHTML=`
                    <div class="sb-feedback-msg success" style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                        <span>${m("check","",{size:20})}</span>
                        <span>Fantastisk! "<strong>${c}</strong>"</span>
                    </div>
                    <div style="color: var(--by-text-muted, #a7f3d0); font-size: 0.95rem; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
                        <span>${m("lightbulb","",{size:16})}</span>
                        <span>${t.pedagogyNote}</span>
                    </div>
                    <div class="sb-action-row">
                        <button class="sb-listen-btn" id="puzzle-listen-full">
                            <span>${m("volume","",{size:16})}</span> <span>Hør sætningen igen</span>
                        </button>
                        <button class="sb-listen-btn sb-mic-btn" id="puzzle-mic-btn">
                            <span>${m("mic","",{size:16})}</span> <span>Gentag sætningen</span>
                        </button>
                        <button class="sb-action-btn" id="puzzle-next-btn">
                            ${_<J.length-1?"Næste opgave ➔":"Start forfra ↺"}
                        </button>
                    </div>
                    <div class="speech-feedback-box" id="puzzle-speech-feedback" style="margin-top: 0.8rem; text-align: center;"></div>
                `,d.querySelector("#puzzle-listen-full").onclick=()=>y(c),d.querySelector("#puzzle-next-btn").onclick=()=>{_=(_+1)%J.length,Ce()};const u=d.querySelector("#puzzle-mic-btn"),f=d.querySelector("#puzzle-speech-feedback");ke(u,f,c,v=>{f.className="speech-feedback-box correct",f.innerHTML=`Perfekt udtalt! "<strong>${v.spoken}</strong>" ⭐`,l.querySelectorAll(".sb-puzzle-slot").forEach(x=>{x.style.boxShadow="0 0 18px rgba(74, 222, 128, 0.8)",setTimeout(()=>x.style.boxShadow="",2500)})})}else d.innerHTML=`
                    <div class="sb-feedback-msg error">
                        ✗ Rækkefølgen er ikke helt rigtig.
                    </div>
                    <div style="color: var(--by-text-muted, #a7f3d0); font-size: 0.95rem; margin-bottom: 0.6rem;">
                        Husk rækkefølgen på dansk: 1. Hvem (Subjekt) ➔ 2. Handling (Verbum) ➔ 3. Hvilken ting (Objekt) ➔ 4. Hvor (Sted).
                    </div>
                    <button class="sb-action-btn" id="puzzle-retry-btn" style="background: #475569; display: inline-flex; align-items: center; gap: 0.4rem;">
                        <span>${m("refresh","",{size:16})}</span> <span>Nulstil brikker</span>
                    </button>
                `,d.querySelector("#puzzle-retry-btn").onclick=()=>{i=[null,null,null,null],n()}}n()}Ie(),Ce(),ue.appendChild(Q),S.appendChild(ue);const Ge=te&&(te.subPath||te.activeTab||te.tab)||"tab_vrimmel";ye(Ge),G.appendChild(N)}export{tt as renderKoekkenHjemmetView};
