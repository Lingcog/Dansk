import{g as b}from"./translations-bundle-YTSO-kTR.js";function I(M,_,K={}){M.innerHTML="";function H(){if(typeof _=="function")_("main");else{const t=b()||"ar";window.location.hash=`#/${t}/main`}}function P(){if(typeof _=="function")_("mit_sprog_sammenlignet");else{const t=b()||"ar";window.location.hash=`#/${t}/mit_sprog_sammenlignet`}}function B(t){let e=document.querySelector("#vla-copy-toast");e||(e=document.createElement("div"),e.id="vla-copy-toast",e.style.cssText=`
                position: fixed;
                bottom: 24px;
                left: 50%;
                transform: translateX(-50%);
                background: linear-gradient(135deg, #0284c7, #0369a1);
                color: #ffffff;
                padding: 0.75rem 1.4rem;
                border-radius: 9999px;
                font-weight: 800;
                font-size: 0.92rem;
                box-shadow: 0 10px 25px rgba(0,0,0,0.45);
                z-index: 10000;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                pointer-events: none;
                transition: all 0.25s ease;
            `,document.body.appendChild(e)),e.innerHTML=t,e.style.opacity="1",e.style.transform="translateX(-50%) translateY(0)",clearTimeout(e._timer),e._timer=setTimeout(()=>{e.style.opacity="0",e.style.transform="translateX(-50%) translateY(12px)"},3200)}function S(t,e){const r=b()==="da",a=e||(r?"Lektie-link":"رابط التمرين");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(()=>{B(r?`📋 ${a} kopieret til udklipsholder!`:`📋 تم النسخ: ${a}`)}).catch(()=>{E(t,a)}):E(t,a)}function E(t,e){const r=b()==="da",a=document.createElement("input");a.value=t,document.body.appendChild(a),a.select(),document.execCommand("copy"),document.body.removeChild(a),B(r?`📋 ${e} kopieret!`:`📋 تم النسخ: ${e}`)}function C(t,e){const r=window.location.origin,a=window.location.pathname,n=b()||"ar";return`${r}${a}#/${n}/vanskelige_lyde_arabisk/${t}/${e}`}function Y(){const t=document.querySelector("#vla-hw-modal");t&&t.remove();const e=b()==="da",r=document.createElement("div");r.id="vla-hw-modal",r.className="vla-modal-overlay";const a={principles:{da:"1. Mundstilling & Princip (Teori)",ar:"١. حركة الفم والخدعة العملية"},pairs:{da:"2. Minimale Par (Lyttequiz)",ar:"٢. تمييز الأصوات (اختبار الاستماع)"},speech:{da:"3. Mikrofontræning (Udtaleopgave)",ar:"٣. تحدي النطق بالمايكروفون"}};r.innerHTML=`
            <div class="vla-modal-card">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; border-bottom:1px solid rgba(255,255,255,0.12); padding-bottom:0.75rem;">
                    <div${e?"":' dir="rtl"'}>
                        <div style="font-size:0.75rem; font-weight:900; color:#38bdf8; text-transform:uppercase;">${e?"📚 Lærer-værktøj • Hjemmearbejde URL'er (روابط الواجبات)":"📚 روابط الواجبات والتمارين • العربية"}</div>
                        <h2 style="margin:0.2rem 0 0; font-size:1.3rem; font-weight:900; color:#ffffff;">${e?"Direkte links til alle lektier og opgaver":"روابط مباشرة لجميع الأصوات الخمسة والتمارين"}</h2>
                    </div>
                    <button type="button" class="vla-back-btn" id="vla-modal-close" style="padding:0.4rem 0.8rem;">${e?"✕ Luk (إغلاق)":"✕ إغلاق"}</button>
                </div>
                <div style="font-size:0.86rem; color:#cbd5e1; margin-bottom:1.15rem; line-height:1.45;"${e?"":' dir="rtl"'}>
                    ${e?"Klik på <strong>Kopier link</strong> ud for den ønskede opgave for at sende kursisten direkte ind på modulet og den specifikke fane.":"اضغط على <strong>نسخ الرابط</strong> بجانب أي تمرين للانتقال مباشرة إلى الصوت والتدريب المطلوب."}
                </div>
                <div style="display:flex; flex-direction:column; gap:1.15rem;">
                    ${$.map(n=>`
                        <div style="background:rgba(30,41,59,0.7); border:1px solid rgba(148,163,184,0.22); border-radius:12px; padding:0.9rem 1rem;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem; flex-wrap:wrap; gap:0.4rem;">
                                <div${e?"":' dir="rtl"'}>
                                    <span style="font-size:0.7rem; font-weight:800; background:rgba(56,189,248,0.2); color:#7dd3fc; padding:0.15rem 0.5rem; border-radius:9999px;">${n.badge}</span>
                                    <strong style="color:#ffffff; font-size:1.02rem; margin-left:0.35rem;">${e?n.titleDa:n.titleAr}</strong>
                                    ${e?`<span style="color:#94a3b8; font-size:0.84rem; margin-left:0.25rem;">(${n.titleAr})</span>`:""}
                                </div>
                            </div>
                            <div style="display:flex; flex-direction:column; gap:0.45rem;">
                                ${["principles","pairs","speech"].map(c=>{const s=C(n.id,c),l=a[c];return`
                                        <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(15,23,42,0.65); padding:0.45rem 0.75rem; border-radius:8px; gap:0.5rem; flex-wrap:wrap;">
                                            <div style="font-size:0.82rem; color:#e2e8f0;"${e?"":' dir="rtl"'}>
                                                <strong>${e?l.da:l.ar}</strong>${e?` <span style="color:#94a3b8; font-size:0.76rem;">${l.ar}</span>`:""}
                                            </div>
                                            <button type="button" class="vla-copy-btn" data-hw-url="${s}" data-hw-label="${e?`${n.titleDa} - ${l.da}`:`${n.titleAr} - ${l.ar}`}">
                                                ${e?"📋 Kopier link (نسخ)":"📋 نسخ الرابط"}
                                            </button>
                                        </div>
                                    `}).join("")}
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>
        `,r.querySelector("#vla-modal-close").onclick=()=>r.remove(),r.onclick=n=>{n.target===r&&r.remove()},r.querySelectorAll("[data-hw-url]").forEach(n=>{n.onclick=()=>{S(n.dataset.hwUrl,n.dataset.hwLabel)}}),document.body.appendChild(r)}let N="p_vs_b",T="principles";const j=K.subPath||"";if(j){const t=j.split("/").filter(Boolean);t[0]&&["p_vs_b","bloedt_d","dansk_r","stoettevokal","y_og_oe"].includes(t[0])&&(N=t[0]),t[1]&&["principles","pairs","speech"].includes(t[1])&&(T=t[1])}else try{const e=window.location.hash.replace(/^#\/?/,"").split("?")[0].split("/"),r=e.findIndex(a=>a==="vanskelige_lyde_arabisk"||a==="arabiske_lyde");r!==-1&&(e[r+1]&&["p_vs_b","bloedt_d","dansk_r","stoettevokal","y_og_oe"].includes(e[r+1])&&(N=e[r+1]),e[r+2]&&["principles","pairs","speech"].includes(e[r+2])&&(T=e[r+2]))}catch{}let x=N,u="p",p=T;function q(t=!1){const r=`#/${b()||"ar"}/vanskelige_lyde_arabisk/${x}/${p}`;window.location.hash!==r&&(t?history.replaceState(null,"",r):history.pushState(null,"",r))}let m=0,z=0,f=0,y=!1,w=0;const v=document.createElement("div");v.className="vla-wrapper";const W=document.createElement("style");W.textContent=`
        .vla-wrapper {
            max-width: 1040px;
            margin: 0 auto;
            padding: 1.25rem 1rem 3.5rem 1rem;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            color: #f8fafc;
        }

        .vla-top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-bottom: 1.35rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .vla-back-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(30, 41, 59, 0.85);
            border: 1px solid rgba(148, 163, 184, 0.35);
            color: #f8fafc;
            padding: 0.55rem 1.05rem;
            border-radius: 11px;
            font-weight: 800;
            font-size: 0.88rem;
            cursor: pointer;
            transition: all 0.16s ease;
            text-decoration: none;
            backdrop-filter: blur(8px);
        }

        .vla-back-btn:hover {
            background: rgba(51, 65, 85, 0.95);
            border-color: #38bdf8;
            color: #38bdf8;
            transform: translateY(-1px);
        }

        .vla-back-btn-primary {
            background: linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(30, 41, 59, 0.85));
            border-color: #38bdf8;
            color: #7dd3fc;
        }

        .vla-back-btn-primary:hover {
            background: #0284c7;
            color: #ffffff;
            border-color: #38bdf8;
        }

        .vla-badge-top {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            font-size: 0.78rem;
            font-weight: 800;
            color: #cbd5e1;
            background: rgba(30, 41, 59, 0.6);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 9999px;
            padding: 0.35rem 0.8rem;
        }

        .vla-bottom-bar {
            margin-top: 2.75rem;
            padding-top: 1.5rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
        }

        /* Top Module Tabs */
        .vla-nav-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
            gap: 0.65rem;
            margin-bottom: 1.5rem;
        }

        .vla-mod-card {
            background: rgba(30, 41, 59, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 14px;
            padding: 0.9rem;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: left;
            position: relative;
            backdrop-filter: blur(8px);
        }

        .vla-mod-card:hover {
            transform: translateY(-2px);
            border-color: rgba(96, 165, 250, 0.4);
            background: rgba(30, 41, 59, 0.9);
        }

        .vla-mod-card.active {
            background: linear-gradient(135deg, rgba(37, 99, 235, 0.3) 0%, rgba(30, 41, 59, 0.9) 100%);
            border-color: #3b82f6;
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.25);
        }

        .vla-mod-badge {
            font-size: 0.7rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.18rem 0.5rem;
            border-radius: 9999px;
            display: inline-block;
            margin-bottom: 0.4rem;
            background: rgba(59, 130, 246, 0.2);
            color: #93c5fd;
            border: 1px solid rgba(59, 130, 246, 0.3);
        }

        .vla-mod-card.active .vla-mod-badge {
            background: #3b82f6;
            color: #ffffff;
            border-color: #60a5fa;
        }

        .vla-mod-title-da {
            font-size: 1.05rem;
            font-weight: 800;
            color: #f1f5f9;
            margin-bottom: 0.15rem;
        }

        .vla-mod-title-ar {
            font-size: 0.84rem;
            color: #94a3b8;
            line-height: 1.35;
        }

        .vla-mod-card.active .vla-mod-title-ar {
            color: #cbd5e1;
            font-weight: 600;
        }

        /* Hero Header */
        .vla-hero {
            background: linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 18px;
            padding: 1.35rem 1.45rem;
            margin-bottom: 1.5rem;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
        }

        .vla-hero-title {
            font-size: 1.35rem;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 0.35rem;
        }

        .vla-hero-desc {
            font-size: 0.92rem;
            color: #cbd5e1;
            line-height: 1.55;
            margin-bottom: 0.6rem;
        }

        /* Action bar for Copy HW */
        .vla-action-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.65rem;
            margin-top: 0.85rem;
            padding-top: 0.75rem;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .vla-copy-btn {
            background: rgba(56, 189, 248, 0.15);
            border: 1px solid #38bdf8;
            color: #7dd3fc;
            padding: 0.45rem 0.85rem;
            border-radius: 10px;
            font-weight: 800;
            font-size: 0.82rem;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .vla-copy-btn:hover {
            background: #0284c7;
            color: #ffffff;
        }

        /* Internal 3 Tabs */
        .vla-tab-bar {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 1.25rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            padding-bottom: 0.5rem;
            overflow-x: auto;
        }

        .vla-tab-btn {
            background: none;
            border: none;
            color: #94a3b8;
            padding: 0.55rem 1rem;
            font-size: 0.92rem;
            font-weight: 800;
            cursor: pointer;
            border-radius: 10px;
            white-space: nowrap;
            transition: all 0.15s ease;
        }

        .vla-tab-btn:hover {
            color: #f8fafc;
            background: rgba(255, 255, 255, 0.05);
        }

        .vla-tab-btn.active {
            color: #38bdf8;
            background: rgba(56, 189, 248, 0.15);
        }

        /* Sub controls inside Tab 1 */
        .vla-sub-controls {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 1.25rem;
            flex-wrap: wrap;
        }
        .vla-sub-label {
            font-size: 0.82rem;
            font-weight: 800;
            color: #fde68a;
            text-transform: uppercase;
        }
        .vla-sub-btn {
            background: rgba(30, 41, 59, 0.8);
            border: 1px solid rgba(148, 163, 184, 0.3);
            color: #cbd5e1;
            padding: 0.4rem 0.85rem;
            border-radius: 9999px;
            font-size: 0.84rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .vla-sub-btn:hover {
            border-color: #38bdf8;
            color: #ffffff;
        }
        .vla-sub-btn.active-target {
            background: #0284c7;
            border-color: #38bdf8;
            color: #ffffff;
        }

        /* Diagram Grid */
        .vla-diagram-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 1.15rem;
            margin-bottom: 1.35rem;
        }
        .vla-diagram-card {
            background: rgba(15, 23, 42, 0.9);
            border: 1.5px solid rgba(148, 163, 184, 0.25);
            border-radius: 16px;
            padding: 1.1rem;
            box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }
        .vla-diagram-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.85rem;
            padding-bottom: 0.45rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .vla-diagram-title {
            font-size: 0.96rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .vla-diagram-tag {
            font-size: 0.72rem;
            font-weight: 900;
            text-transform: uppercase;
            padding: 0.18rem 0.5rem;
            border-radius: 6px;
        }
        .vla-svg-wrapper {
            background: #090e1a;
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-radius: 12px;
            padding: 0.75rem;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 200px;
        }
        .vla-diagram-notes {
            margin-top: 0.85rem;
            font-size: 0.86rem;
            color: #cbd5e1;
            line-height: 1.55;
        }

        /* Pinch / Self-Test Card */
        .vla-pinch-card {
            background: linear-gradient(135deg, rgba(234, 179, 8, 0.16) 0%, rgba(15, 23, 42, 0.94) 100%);
            border: 1.5px solid rgba(251, 191, 36, 0.5);
            border-radius: 16px;
            padding: 1.15rem 1.35rem;
            margin-bottom: 1.35rem;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
        }

        /* Bilingual Guide */
        .vla-bilingual-card {
            background: rgba(30, 41, 59, 0.7);
            border: 1px solid rgba(148, 163, 184, 0.25);
            border-radius: 16px;
            padding: 1.15rem 1.35rem;
            margin-bottom: 1.35rem;
        }

        /* Tab 2: Quiz */
        .vla-quiz-container {
            background: rgba(15, 23, 42, 0.92);
            border: 1.5px solid rgba(56, 189, 248, 0.35);
            border-radius: 18px;
            padding: 1.5rem;
            text-align: center;
        }
        .vla-quiz-progress {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.25rem;
            font-size: 0.86rem;
            color: #94a3b8;
            font-weight: 800;
        }
        .vla-quiz-score-pill {
            background: rgba(34, 197, 94, 0.2);
            color: #4ade80;
            border: 1px solid rgba(34, 197, 94, 0.4);
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            font-weight: 900;
        }
        .vla-listen-btn-big {
            background: linear-gradient(135deg, #0284c7, #0369a1);
            border: 1.5px solid #38bdf8;
            color: #ffffff;
            font-size: 1.15rem;
            font-weight: 900;
            padding: 0.85rem 1.8rem;
            border-radius: 16px;
            cursor: pointer;
            box-shadow: 0 8px 24px rgba(2, 132, 199, 0.4);
            transition: all 0.18s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.6rem;
            margin: 1rem 0 1.5rem;
        }
        .vla-listen-btn-big:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 28px rgba(2, 132, 199, 0.55);
        }
        .vla-quiz-options {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 1rem;
            max-width: 640px;
            margin: 0 auto 1.25rem;
        }
        .vla-pair-choice-btn {
            background: rgba(30, 41, 59, 0.9);
            border: 2px solid rgba(148, 163, 184, 0.35);
            border-radius: 16px;
            padding: 1.2rem 1rem;
            cursor: pointer;
            transition: all 0.16s ease;
            text-align: center;
        }
        .vla-pair-choice-btn:hover {
            border-color: #38bdf8;
            background: rgba(51, 65, 85, 0.95);
            transform: translateY(-2px);
        }
        .vla-pair-word {
            font-size: 1.55rem;
            font-weight: 900;
            margin-bottom: 0.3rem;
        }
        .vla-pair-meaning {
            font-size: 0.88rem;
            color: #cbd5e1;
        }
        .vla-quiz-feedback {
            margin-top: 1rem;
            padding: 0.85rem 1rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.94rem;
            display: none;
        }

        /* Tab 3: Speech Recognition */
        .vla-speech-card {
            background: rgba(15, 23, 42, 0.92);
            border: 1.5px solid rgba(248, 113, 113, 0.4);
            border-radius: 18px;
            padding: 1.5rem;
            text-align: center;
        }
        .vla-speech-meta-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.2rem;
            font-size: 0.86rem;
            color: #94a3b8;
        }
        .vla-speech-prompt {
            font-size: clamp(1.4rem, 2.5vw, 1.85rem);
            font-weight: 900;
            color: #ffffff;
            margin-bottom: 0.4rem;
        }
        .vla-speech-sub {
            font-size: 0.92rem;
            color: #94a3b8;
            margin-bottom: 1.25rem;
        }
        .vla-mic-row {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 1rem;
            margin: 1.25rem 0;
            flex-wrap: wrap;
        }
        .vla-listen-model-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 1px solid rgba(148, 163, 184, 0.35);
            color: #f8fafc;
            padding: 0.7rem 1.25rem;
            border-radius: 14px;
            font-weight: 800;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .vla-listen-model-btn:hover {
            border-color: #38bdf8;
            background: rgba(51, 65, 85, 0.95);
        }
        .vla-mic-btn {
            width: 72px;
            height: 72px;
            border-radius: 50%;
            background: linear-gradient(135deg, #ef4444, #b91c1c);
            border: 3px solid rgba(254, 202, 202, 0.6);
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 10px 28px rgba(239, 68, 68, 0.4);
            transition: all 0.2s ease;
        }
        .vla-mic-btn:hover {
            transform: scale(1.06);
            box-shadow: 0 14px 34px rgba(239, 68, 68, 0.55);
        }
        .vla-mic-btn.listening {
            animation: vla-pulse 1.4s infinite;
            background: linear-gradient(135deg, #22c55e, #16a34a);
            border-color: #86efac;
        }
        @keyframes vla-pulse {
            0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
            70% { transform: scale(1.08); box-shadow: 0 0 0 16px rgba(34, 197, 94, 0); }
            100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
        }
        .vla-speech-status {
            font-size: 0.9rem;
            font-weight: 800;
            color: #cbd5e1;
            min-height: 1.4rem;
        }
        .vla-speech-feedback-box {
            margin-top: 1rem;
            padding: 0.85rem 1rem;
            border-radius: 12px;
            font-size: 0.94rem;
            font-weight: 800;
            display: none;
        }
        .vla-nav-step-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 1px solid rgba(148, 163, 184, 0.35);
            color: #f8fafc;
            padding: 0.6rem 1.25rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.88rem;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .vla-nav-step-btn:hover:not(:disabled) {
            border-color: #38bdf8;
            background: rgba(51, 65, 85, 0.95);
        }
        .vla-nav-step-btn:disabled {
            opacity: 0.4;
            cursor: not-allowed;
        }

        /* Modal Overlay */
        .vla-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(8px);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1.25rem;
        }
        .vla-modal-card {
            background: #0f172a;
            border: 2px solid #38bdf8;
            border-radius: 20px;
            max-width: 680px;
            width: 100%;
            max-height: 88vh;
            overflow-y: auto;
            padding: 1.35rem 1.5rem;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);
        }
        .vla-rtl {
            direction: rtl;
            text-align: right;
        }
    `,v.appendChild(W);function D(t,e=.85){if(!("speechSynthesis"in window)){alert("Din browser understøtter ikke Web Speech API.");return}window.speechSynthesis.cancel();const r=new SpeechSynthesisUtterance(t);r.lang="da-DK",r.rate=e,window.speechSynthesis.speak(r)}const $=[{id:"p_vs_b",titleDa:"1. P vs. B (Papir-testen)",titleAr:"١. الفرق بين P و B (اختبار الورقة)",badge:"التركيز ١",descDa:'På arabisk findes kun B (ب) og intet P. Derfor forveksles "penge" med "benge", og "pære" med "bære". Pustet er afgørende: Ved P skal munden eksplodere og blæse et stykke papir væk foran læberne. Ved B er læberne bløde og rolige uden pust.',descAr:"في اللغة العربية يوجد فقط حرف الباء (ب) ولا يوجد حرف P إطلاقاً! لذلك يقع الكثيرون في فخ نطق penge كأنها benge، أو pære (كمثرى) كأنها bære (يحمل). السر يكمن في اندفاع الهواء: مع حرف P تنفجر الشفتان بهواء قوي يطيّر ورقة أمام فمك، بينما مع B تكون الشفتان هادئتين دون اندفاع للهواء.",heroTitleAr:"الصوت الصعب رقم ١: انفجار P مقابل هدوء B",heroSubAr:"اختبار الورقة: عند نطق P يجب أن تطير الورقة من اندفاع الهواء، وعند نطق B تبقى ثابتة!",subControls:{labelAr:"المقارنة المباشرة:",options:[{id:"p",label:"حرف P المتفجر",sub:"Pære, Penge",activeClass:"active-target"},{id:"b",label:"حرف B الهادئ",sub:"Bære, Bænke",activeClass:"active-target"}]},diagCard1:t=>{const e=t==="p";return{title:e?"حرف P: انفجار قوي للشفتين":"حرف B: تلامس هادئ للشفتين",tag:e?"انفجار هواء":"صوت حنجري هادئ",tagStyle:e?"background:rgba(239,68,68,0.2); color:#fca5a5;":"background:rgba(56,189,248,0.2); color:#7dd3fc;",svg:`
                        <svg viewBox="0 0 240 160" width="100%" height="160">
                            <!-- Head Profile -->
                            <path d="M 40 30 Q 80 15 120 20 Q 150 25 170 60 Q 185 85 185 110" fill="none" stroke="#475569" stroke-width="3"/>
                            <!-- Lips -->
                            ${e?`
                                <ellipse cx="85" cy="95" rx="14" ry="8" fill="#ef4444" opacity="0.9"/>
                                <!-- Air explosion burst -->
                                <path d="M 65 95 L 20 85 M 65 95 L 15 95 M 65 95 L 20 105" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                                <circle cx="35" cy="85" r="3" fill="#fde047"/>
                                <circle cx="28" cy="105" r="3" fill="#fde047"/>
                                <text x="25" y="65" fill="#fde047" font-size="12" font-weight="bold">اندفاع هواء قوي!</text>
                            `:`
                                <ellipse cx="85" cy="95" rx="12" ry="7" fill="#38bdf8" opacity="0.8"/>
                                <!-- Vocal cord vibration -->
                                <circle cx="150" cy="120" r="10" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="3,3"/>
                                <text x="25" y="65" fill="#94a3b8" font-size="12">لا يوجد اندفاع هواء</text>
                            `}
                        </svg>
                    `,notes:e?"<strong>حرف P:</strong> الشفتان تنطبقان بقوة وتحبسان الهواء في الفم، ثم تنفتحان فجأة كبالون ينفجر. الهواء المندفع هو ما يصنع الفرق!":"<strong>حرف B:</strong> الشفتان تتلامسان برقة وهدوء دون حبس شديد للهواء. الصوت يتولد باهتزاز الأحبال الصوتية دون أي نفخة هواء."}},diagCard2:t=>{const e=t==="p";return{title:e?"اختبار الورقة أمام الفم (P)":"اختبار الورقة أمام الفم (B)",tag:e?"الورقة تطير 💨":"الورقة ثابتة ✋",tagStyle:e?"background:rgba(234,179,8,0.2); color:#fde047;":"background:rgba(34,197,94,0.2); color:#86efac;",svg:`
                        <svg viewBox="0 0 240 160" width="100%" height="160">
                            <!-- Mouth -->
                            <path d="M 80 80 Q 95 80 100 85 Q 95 90 80 90 Z" fill="#f87171"/>
                            <!-- Sheet of paper -->
                            ${e?`
                                <!-- Tilted moving paper -->
                                <line x1="50" y1="50" x2="25" y2="120" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
                                <path d="M 75 85 Q 55 80 35 75" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4,3"/>
                                <text x="10" y="40" fill="#fde047" font-size="12" font-weight="bold">الورقة تطير!</text>
                            `:`
                                <!-- Straight hanging paper -->
                                <line x1="50" y1="50" x2="50" y2="120" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
                                <text x="15" y="40" fill="#86efac" font-size="12" font-weight="bold">الورقة ثابتة تماماً</text>
                            `}
                        </svg>
                    `,notes:e?'امسك ورقة ملاحظات صغيرة بيدك على بعد 5 سم من فمك وقل <strong>"pære"</strong> أو <strong>"penge"</strong>. يجب أن تطير الورقة إلى الوراء بقوة!':'قل الآن <strong>"bære"</strong> أو <strong>"bænk"</strong> مع إبقاء الورقة في نفس المكان. يجب ألا تتحرك الورقة على الإطلاق.'}},pinchCardHtml:`
                <div style="display:flex; align-items:center; gap:0.6rem; font-size:0.78rem; font-weight:900; color:#fde047; text-transform:uppercase; margin-bottom:0.4rem;">
                    <span>📄</span> <span>اختبار ورقة الملاحظات الذاتي (Papir-testen)</span>
                </div>
                <div style="font-size:1.1rem; font-weight:900; color:#ffffff; margin-bottom:0.35rem;">
                    كيف تتأكد بنفسك خلال ثانية واحدة من نطقك لحرف P؟
                </div>
                <div style="font-size:0.88rem; color:#e2e8f0; line-height:1.55;" dir="rtl">
                    ضع ورقة بيضاء عادية أمام شفتيك، وانطق الزوجين بالتبادل:<br>
                    • <strong>pære</strong> (الورقة تنحني بقوة) ↔ <strong>bære</strong> (الورقة تظل ساكنة).<br>
                    إذا تحركت الورقة عند نطق bære، فأنت تضغط شفتيك أكثر من اللازم! وإذا لم تتحرك عند نطق pære، فأنت تنطقها باءً عربية عادية.
                </div>
            `,bilingualGuideHtml:`
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
                    <strong style="color:#fde68a; font-size:0.95rem;">💡 دليل المعلم والتدريب النطقي (Guide):</strong>
                    <span style="font-size:0.75rem; color:#94a3b8;">Dansk & arabisk</span>
                </div>
                <div style="font-size:0.88rem; color:#cbd5e1; line-height:1.55;">
                    <strong>Dansk:</strong> P på dansk er en kraftigt aspireret klusil (med et hørbart luftstød [pʰ]), mens B er uaspireret og ustemt [b̥]. På arabisk findes kun /b/, så kursister udtaler ofte P som B.<br>
                    <div style="margin-top:0.5rem;" dir="rtl">
                        <strong>العربية:</strong> حرف P ليس مجرد باء ثقيلة، بل هو انفجار هوائي حقيقي. تذكر دائماً: بدون نفخة الهواء التي تحرك الورقة، سيفهمك الدنماركي دائماً أنك تنطق حرف B!
                    </div>
                </div>
            `,minimalPairs:[{l:"pære",meanL_ar:"كمثرى (إجاص)",n:"bære",meanN_ar:"يحمل",contextL:"Jeg spiser en sød pære.",contextN:"Kan du bære posen?"},{l:"penge",meanL_ar:"نقود / فلوس",n:"bænke",meanN_ar:"مقاعد للجلوس",contextL:"Jeg har ingen penge.",contextN:"Der er bænke i parken."},{l:"pakke",meanL_ar:"طرد / يحزم أمتعته",n:"bakke",meanN_ar:"تلة / صينية طعام",contextL:"Her er en pakke til dig.",contextN:"Bussen kører op ad en bakke."},{l:"parkere",meanL_ar:"يركن السيارة",n:"barkere",meanN_ar:"يقشر لحاء الشجر",contextL:"Hvor må jeg parkere?",contextN:"Træets bark er brun."},{l:"pande",meanL_ar:"مقلاة / جبين",n:"bande",meanN_ar:"يشتم / عصابة",contextL:"Ægget er på panden.",contextN:"Man må ikke bande her."},{l:"pille",meanL_ar:"حبة دواء",n:"bille",meanN_ar:"خنفساء",contextL:"Tag en pille mod smerter.",contextN:"En bille kravler på gulvet."},{l:"par",meanL_ar:"زوج / اثنان",n:"bar",meanN_ar:"مقهى / حافٍ",contextL:"Et par sko.",contextN:"Vi mødes på en bar."}],speechExercises:[{text:"Jeg spiser en pære i parken.",targetWords:["pære","parken"],hintDa:'Husk luft-eksplosionen på både "pære" og "parken"!',hintAr:"احرص على اندفاع الهواء بقوة في كلمتي pære و parken!"},{text:"Kan du bære denne store pakke?",targetWords:["bære","pakke"],hintDa:"Bære er blød og rolig; pakke har et kraftigt luft-pust på P!",hintAr:"كلمة bære هادئة بدون هواء، أما pakke فتحتاج اندفاع هواء حاسم!"},{text:"Han har mange penge i lommen.",targetWords:["penge"],hintDa:'Penge må ALDRIG lyde som "benge"!',hintAr:"إياك أن تنطق penge كأنها benge بالباء العربية!"},{text:"Vi sidder på en bænk og drikker kaffe.",targetWords:["bænk"],hintDa:"Bænk udtales roligt med B uden ekstra pust.",hintAr:"كلمة bænk تنطق بهدوء وببساطة دون تكلف في الهواء."}]},{id:"bloedt_d",titleDa:"2. Blødt d (Ånde på brillerne)",titleAr:"٢. حرف d الناعم (مسح النظارات)",badge:"التركيز ٢",descDa:'Mange arabisktalende stikker tungespidsen ud mellem tænderne som ved arabisk ذ (dhāl som i "the"). Det giver en hård og læspende lyd. På dansk skal tungespidsen hvile fladt og dovent bag undertænderne, mens luften blot ånder lunt ud: "ma... d", "brø... d", "hvi... d".',descAr:'أكبر فخ يقع فيه الناطقون بالعربية هو إخراج اللسان بين الأسنان كنطق حرف الذال (ذ) في كلمة "ذكر" أو the بالإنجليزية! في الدنماركية، اللسان يرتاح مسترخياً تماماً ومسطحاً خلف الأسنان السفلية، وتتنفس هواءً دافئاً كأنك تمسح نظاراتك: mad, brød, hvid.',heroTitleAr:"الصوت الصعب رقم ٢: حرف d الناعم ليس حرف الذال (ذ)!",heroSubAr:"اترك لسانك مسترخياً خلف الأسنان السفلية وانفخ هواءً دافئاً كأنك تمسح نظاراتك (ma...d, brø...d)",subControls:{labelAr:"المقارنة المباشرة:",options:[{id:"bloedt_d",label:"حرف d الناعم (mad, brød)",sub:"النفخ الدافئ على النظارات",activeClass:"active-target"},{id:"haardt_d",label:"حرف d الصلب (dag, dør)",sub:"طرف اللسان يلمس سقف الحلق",activeClass:"active-target"}]},diagCard1:t=>{const e=t==="bloedt_d";return{title:e?"حرف d الناعم: اللسان مسطح خلف الأسنان السفلية":"حرف d الصلب: نقرة بطرف اللسان",tag:e?"هواء دافئ منساب":"طرقة حازمة",tagStyle:e?"background:rgba(56,189,248,0.2); color:#7dd3fc;":"background:rgba(234,179,8,0.2); color:#fde047;",svg:`
                        <svg viewBox="0 0 240 160" width="100%" height="160">
                            <!-- Mouth Cavity -->
                            <path d="M 60 50 Q 120 40 170 50 Q 190 70 190 110" fill="none" stroke="#475569" stroke-width="3"/>
                            <!-- Upper Teeth -->
                            <rect x="75" y="65" width="10" height="15" rx="3" fill="#ffffff"/>
                            <!-- Lower Teeth -->
                            <rect x="78" y="105" width="10" height="15" rx="3" fill="#ffffff"/>
                            ${e?`
                                <!-- Tongue flat behind lower teeth -->
                                <path d="M 88 115 Q 120 120 160 115" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round"/>
                                <!-- Gentle warm air flow -->
                                <path d="M 150 95 Q 110 90 70 95" fill="none" stroke="#fde047" stroke-width="3.5" stroke-dasharray="4,4"/>
                                <text x="70" y="35" fill="#38bdf8" font-size="11" font-weight="bold">اللسان مرتاح خلف الأسنان السفلية</text>
                            `:`
                                <!-- Tongue hitting upper alveolar ridge -->
                                <path d="M 85 80 Q 120 110 160 115" fill="none" stroke="#fb923c" stroke-width="8" stroke-linecap="round"/>
                                <circle cx="85" cy="80" r="5" fill="#f87171"/>
                                <text x="70" y="35" fill="#fb923c" font-size="11" font-weight="bold">طرف اللسان يلمس سقف الحلق</text>
                            `}
                        </svg>
                    `,notes:e?"<strong>حرف d الناعم (brød, mad):</strong> طرف اللسان يستقر مسترخياً تماماً ومسطحاً خلف الأسنان السفلية. الهواء الدافئ يمر فوق اللسان دون أي احتكاك حاد!":"<strong>حرف d الصلب (dag, dåse):</strong> طرف اللسان يصعد إلى الأعلى وينقر المنطقة خلف الأسنان العلوية مباشرة."}},diagCard2:t=>({title:"التحذير الأهم: إياك وإخراج لسانك بين الأسنان (ذ)!",tag:"خطأ شائع جداً ❌",tagStyle:"background:rgba(239,68,68,0.2); color:#fca5a5;",svg:`
                        <svg viewBox="0 0 240 160" width="100%" height="160">
                            <!-- Upper Teeth -->
                            <rect x="90" y="55" width="12" height="18" rx="2" fill="#ffffff"/>
                            <!-- Lower Teeth -->
                            <rect x="92" y="100" width="12" height="18" rx="2" fill="#ffffff"/>
                            <!-- Tongue sticking out (Wrong!) -->
                            <path d="M 130 90 L 70 90" stroke="#ef4444" stroke-width="12" stroke-linecap="round"/>
                            <!-- Red Cross over tongue -->
                            <line x1="60" y1="75" x2="90" y2="105" stroke="#ef4444" stroke-width="4"/>
                            <line x1="90" y1="75" x2="60" y2="105" stroke="#ef4444" stroke-width="4"/>
                            <text x="35" y="35" fill="#fca5a5" font-size="12" font-weight="bold">ممنوع إخراج اللسان بين الأسنان!</text>
                        </svg>
                    `,notes:"إذا أخرجت طرف لسانك بين الأسنان كنطق حرف الذال (ذ)، سيصبح الصوت حاداً ولادغاً، ولن يبدو دنماركياً على الإطلاق. اجعل لسانك نائماً في قاع الفم."}),pinchCardHtml:`
                <div style="display:flex; align-items:center; gap:0.6rem; font-size:0.78rem; font-weight:900; color:#fde047; text-transform:uppercase; margin-bottom:0.4rem;">
                    <span>👓</span> <span>خدعة مسح النظارات (Ånde på brillerne)</span>
                </div>
                <div style="font-size:1.1rem; font-weight:900; color:#ffffff; margin-bottom:0.35rem;">
                    قاعدة سحرية تجعلك تتقن حرف d الناعم خلال 5 ثوانٍ!
                </div>
                <div style="font-size:0.88rem; color:#e2e8f0; line-height:1.55;" dir="rtl">
                    افعل تماماً كما تفعل عندما تنفخ هواءً دافئاً على عدسات نظاراتك لتنظيفها، مع ترك طرف اللسان مسترخياً ومسطحاً خلف الأسنان السفلية، وضع نبرة صوتية خفيفة:<br>
                    • <strong>ma... d</strong> • <strong>brø... d</strong> • <strong>hvi... d</strong><br>
                    اشعر بالهواء الدافئ ينساب بكسل ولطف شديد فوق لسانك دون أي مقاومة أو صوت صفير!
                </div>
            `,bilingualGuideHtml:`
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
                    <strong style="color:#fde68a; font-size:0.95rem;">💡 دليل المعلم والتدريب النطقي (Guide):</strong>
                    <span style="font-size:0.75rem; color:#94a3b8;">Dansk & arabisk</span>
                </div>
                <div style="font-size:0.88rem; color:#cbd5e1; line-height:1.55;">
                    <strong>Dansk:</strong> Dansk blødt d er en velariseret laminal approksimant [ð̠˕]. Den må aldrig forveksles med arabisk interdentalt ذ ([ð]). Tungen skal forblive flad nede bag undertænderne.<br>
                    <div style="margin-top:0.5rem;" dir="rtl">
                        <strong>العربية:</strong> الفرق الجوهري هو أن الذال العربية احتكاكية بين الأسنان، أما d الدنماركية الناعمة فهي مجرد هواء دافئ ينساب فوق اللسان المسترخي في قاع الفم.
                    </div>
                </div>
            `,minimalPairs:[{l:"mad",meanL_ar:"طعام (d ناعم)",n:"mat",meanN_ar:"باهت (t صلب)",contextL:"Jeg laver lækker mad.",contextN:"Farven er helt mat."},{l:"hvid",meanL_ar:"أبيض (d ناعم)",n:"hvidt",meanN_ar:"أبيض للمحايد (t صلب)",contextL:"En hvid skjorte.",contextN:"Et hvidt hus."},{l:"rød",meanL_ar:"أحمر (d ناعم)",n:"rødt",meanN_ar:"أحمر للمحايد (t صلب)",contextL:"En rød cykel.",contextN:"Et rødt æble."},{l:"glad",meanL_ar:"سعيد (d ناعم)",n:"glat",meanN_ar:"أملس / زلق",contextL:"Jeg er meget glad.",contextN:"Vejen er meget glat."},{l:"bad",meanL_ar:"حمام / يستحم",n:"bat",meanN_ar:"مضرب تنس",contextL:"Jeg tager et bad.",contextN:"Et bat til bordtennis."},{l:"brød",meanL_ar:"خبز (d ناعم)",n:"brud",meanN_ar:"عروس (d صلب)",contextL:"Jeg spiser rugbrød.",contextN:"Her er den smukke brud."}],speechExercises:[{text:"Jeg spiser dejlig mad i dag.",targetWords:["mad","dag"],hintDa:'Husk det bløde d i "mad" (ånde lunt uden at røre ganen)!',hintAr:"انفخ هواءً دافئاً في mad دون إخراج لسانك بين أسنانك!"},{text:"Bilen er helt hvid og ren.",targetWords:["hvid"],hintDa:"Hvid slutter med et blødt d som et lunt pust.",hintAr:"كلمة hvid تنتهي بهواء دافئ ناعم كمسح النظارات."},{text:"Han er meget glad for sit arbejde.",targetWords:["glad"],hintDa:"Glad har blødt d – rør ikke fortænderne!",hintAr:"في كلمة glad احرص على بقاء اللسان مسترخياً في الأسفل."},{text:"Vil du have et stykke frisk brød?",targetWords:["brød"],hintDa:'Brød: spids læberne til "ø" og ånd blødt ud på "d"!',hintAr:"في كلمة brød ضم شفتيك لحرف ø وانفخ هواءً دافئاً في d!"}]},{id:"dansk_r",titleDa:"3. Dansk r (Kragelyd & slugt r)",titleAr:"٣. حرف r الدنماركي (صوت الغراب والراء المبتلعة)",badge:"التركيز ٣",descDa:'Arabisk har et flot rulle-r med tungespidsen (ر). Men på dansk findes to helt andre r-lyde: 1) Foran en vokal laves r dybt nede i halsen som kragens "kraa-kraa" eller arabisk غ (rød, rejse). 2) Efter en vokal og i endelser som -er forvandles r til en åben vokal eller sluges helt (spiser, lærer, mor).',descAr:'في العربية نستخدم الراء المفخمة برول اللسان (ر). لكن الدنماركية لا تلفظ الراء بطرف اللسان أبداً: 1) في أول الكلمة تخرج من قاع الحلق كصوت غراب ينادي "كراا" (قريب من حرف الغين غ في كلمة غراب) مثل rød, rejse. 2) في آخر الكلمة واللواحق مثل -er تبتلع تماماً وتتحول إلى حركة مفتوحة شبيهة بالألف الممالة (spiser, lærer, mor).',heroTitleAr:"الصوت الصعب رقم ٣: لا تدحرج لسانك كالراء العربية (ر)!",heroSubAr:"في البداية يخرج الصوت كغراب من قاع الحلق (غ)، وفي النهاية يُبتلع الراء تماماً!",subControls:{labelAr:"المقارنة المباشرة:",options:[{id:"hals_r",label:"حرف r في بداية الكلمة (rød, rejse)",sub:"صوت الغراب في الحلق",activeClass:"active-target"},{id:"vokal_r",label:"حرف r المبتلع في النهاية (mor, lærer)",sub:"يتحول لحركة مفتوحة",activeClass:"active-target"}]},diagCard1:t=>{const e=t==="hals_r";return{title:e?"في أول الكلمة: اهتزاز في قاع الحلق (غراب / غ)":"في آخر الكلمة: بلع الراء وتحولها لحركة مفتوحة",tag:e?"قاع الحلق (غ)":"بلع الحرف",tagStyle:e?"background:rgba(239,68,68,0.2); color:#fca5a5;":"background:rgba(34,197,94,0.2); color:#86efac;",svg:`
                        <svg viewBox="0 0 240 160" width="100%" height="160">
                            <!-- Throat Outline -->
                            <path d="M 70 30 Q 110 20 160 30 Q 185 60 185 130" fill="none" stroke="#475569" stroke-width="3"/>
                            ${e?`
                                <!-- Deep uvular friction -->
                                <circle cx="165" cy="80" r="14" fill="#ef4444" opacity="0.8"/>
                                <path d="M 155 75 L 175 85 M 155 85 L 175 75" stroke="#ffffff" stroke-width="2.5"/>
                                <text x="45" y="45" fill="#fca5a5" font-size="12" font-weight="bold">صوت الغراب العميق (kraa / غ)</text>
                            `:`
                                <!-- Open vocal tract -->
                                <path d="M 110 85 Q 140 100 170 100" fill="none" stroke="#38bdf8" stroke-width="6"/>
                                <text x="35" y="45" fill="#86efac" font-size="12" font-weight="bold">اللسان مسترخٍ تماماً، الراء تبتلع!</text>
                            `}
                        </svg>
                    `,notes:e?'<strong>r في أول الكلمة (rød, rig, rejse):</strong> ينطق باحتكاك خفيف في أقصى قاع الحلق عند اللهاة، كصوت نعيق الغراب "كراا" أو مخرج حرف الغين (غ) في العربية.':"<strong>r في آخر الكلمة (mor, spiser, lærer):</strong> لا تدحرج لسانك أبداً! الحرف يتحول تلقائياً إلى حركة مفتوحة وكسولة مثل ألف ممالة قصيرة: [sbisɐ]!"}},diagCard2:t=>({title:"التحذير الأكبر: إياك ودحرجة طرف اللسان (ر)!",tag:"خطأ شائع جداً ❌",tagStyle:"background:rgba(239,68,68,0.2); color:#fca5a5;",svg:`
                        <svg viewBox="0 0 240 160" width="100%" height="160">
                            <!-- Upper Teeth -->
                            <rect x="85" y="60" width="10" height="15" rx="2" fill="#ffffff"/>
                            <!-- Tongue rolling at teeth (Wrong!) -->
                            <path d="M 85 75 Q 120 110 160 115" fill="none" stroke="#ef4444" stroke-width="7"/>
                            <!-- Vibration lines -->
                            <path d="M 80 65 Q 75 75 80 85" stroke="#fde047" stroke-width="2.5" fill="none"/>
                            <text x="30" y="35" fill="#fca5a5" font-size="12" font-weight="bold">لا تدحرج طرف اللسان كالراء العربية!</text>
                        </svg>
                    `,notes:'إذا دحرجت لسانك وقلت "ر-ر-ر" كما في العربية، سيبدو كلامك غريباً وثقيلاً في الدنماركية. دع طرف اللسان مسترخياً دائماً!'}),pinchCardHtml:`
                <div style="display:flex; align-items:center; gap:0.6rem; font-size:0.78rem; font-weight:900; color:#fde047; text-transform:uppercase; margin-bottom:0.4rem;">
                    <span>🦅</span> <span>خدعة نعيق الغراب والغرغرة (Kragens kraa)</span>
                </div>
                <div style="font-size:1.1rem; font-weight:900; color:#ffffff; margin-bottom:0.35rem;">
                    كيف تضبط مخرج حرف r الدنماركي؟
                </div>
                <div style="font-size:0.88rem; color:#e2e8f0; line-height:1.55;" dir="rtl">
                    ١) <strong>في البداية:</strong> تظاهر بأنك تغرغر بقليل من الماء، أو قلد صوت غراب ينادي "كراا.. كراا" - ستشعر بالاحتكاك في قاع حلقك بالضبط، وهذا هو r الدنماركي الصحيح (*rød*، *rejse*).<br>
                    ٢) <strong>في النهاية:</strong> قل *lærer* دون أن يتحرك طرف لسانك إطلاقاً؛ دعه ينتهي بنَفَس دافئ مفتوح كأنك تقول [lɛː-ɐ].
                </div>
            `,bilingualGuideHtml:`
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
                    <strong style="color:#fde68a; font-size:0.95rem;">💡 دليل المعلم والتدريب النطقي (Guide):</strong>
                    <span style="font-size:0.75rem; color:#94a3b8;">Dansk & arabisk</span>
                </div>
                <div style="font-size:0.88rem; color:#cbd5e1; line-height:1.55;">
                    <strong>Dansk:</strong> Dansk r er en uvulær approksimant [ʁ] foran en vokal, og en vokaliseret vokal [ɐ] efter en vokal. Arabisk r er en alveolær trill [r]. Rulning med tungespidsen skal aflæres helt.<br>
                    <div style="margin-top:0.5rem;" dir="rtl">
                        <strong>العربية:</strong> الراء الدنماركية في أول الكلمة تشبه صوت الغين (غ)، وفي آخر الكلمة تبتلع وتتحول إلى صوت حركة مريحة دون أي دحرجة.
                    </div>
                </div>
            `,minimalPairs:[{l:"rød",meanL_ar:"أحمر",n:"død",meanN_ar:"ميت",contextL:"Bilen er flot rød.",contextN:"Blomsten er desværre død."},{l:"rejse",meanL_ar:"يسافر / رحلة",n:"pejse",meanN_ar:"مدافئ",contextL:"Jeg vil gerne rejse.",contextN:"Ild i to pejse."},{l:"spiser",meanL_ar:"يأكل (حاضر مع بلع الراء)",n:"spise",meanN_ar:"أن يأكل (مصدر)",contextL:"Jeg spiser et æble.",contextN:"Jeg vil gerne spise."},{l:"lærer",meanL_ar:"معلم / يتعلم",n:"lære",meanN_ar:"أن يتعلم",contextL:"Min lærer er flink.",contextN:"Jeg vil lære dansk."},{l:"mor",meanL_ar:"أم (الراء تبتلع)",n:"mod",meanN_ar:"شجاعة (d ناعم)",contextL:"Min mor bor her.",contextN:"Han har stort mod."},{l:"ret",meanL_ar:"صحيح / وجبة",n:"let",meanN_ar:"سهل / خفيف",contextL:"Det har du helt ret i.",contextN:"Opgaven er meget let."}],speechExercises:[{text:"Min lærer hedder Peter.",targetWords:["lærer","Peter"],hintDa:'Slug r-lyden i "lærer" og "Peter" – ingen rulle-r!',hintAr:"ابلع الراء في lærer و Peter دون دحرجة باللسان!"},{text:"Bussen rejser klokken otte.",targetWords:["rejser"],hintDa:"Rejser har kragelyd i starten og en blød vokal i slutningen.",hintAr:"تبدأ rejser بصوت الغراب في الحلق وتنتهي بحركة مفتوحة."},{text:"Min mor spiser røde æbler.",targetWords:["mor","spiser","røde"],hintDa:'Læg mærke til forskellen på r i "røde" (hals) og "mor" (vokal)!',hintAr:"لاحظ الفرق بين r الحلقية في røde، والراء المبتلعة في mor!"},{text:"Det er et rigtig godt spørgsmål.",targetWords:["rigtig"],hintDa:"Rigtig starter dybt bagerst i halsen.",hintAr:"كلمة rigtig تبدأ من قاع الحلق كصوت الغراب."}]},{id:"stoettevokal",titleDa:"4. Konsonantklynger (Smæk døren i)",titleAr:"٤. تتابع السواكن (اقفل الباب بحزم)",badge:"التركيز ٤",descDa:'På arabisk må ord sjældent have to konsonanter i træk i starten og aldrig tre til sidst. Derfor kommer arabisktalende tit til at hænge en lille støttevokal på: "skole" bliver til "es-kole", og "koldt" bliver til "kold-te". Træn at smække døren i og lukke munden brat uden den ekstra lyd!',descAr:'في قواعد اللغة العربية "لا يلتقي ساكنان" ولا تبدأ كلمة بساكن؛ لذلك يميل الناطقون بالعربية تلقائياً إلى إضافة همزة وصل أو كسرة: skole تصبح es-kole، و koldt تصبح kold-te، و tekst تصبح tek-set. في الدنماركية يجب أن تتعلم "إغلاق الباب بحزم" وحبس الصوت فوراً دون فتح فمك بحركة إضافية!',heroTitleAr:"الصوت الصعب رقم ٤: احذر من إضافة كسرة أو همزة وصل مساعدة!",heroSubAr:"اقفل الباب بحزم: قل koldt بضربة واحدة حازمة، ولا تقل kold-te أو es-kole!",subControls:{labelAr:"المقارنة المباشرة:",options:[{id:"start_klynge",label:"السواكن في بداية الكلمة (skole, sprog)",sub:"انزلاق الأفعى sssss",activeClass:"active-target"},{id:"slut_klynge",label:"السواكن في نهاية الكلمة (koldt, tekst)",sub:"اقفل الباب واحبس النفس",activeClass:"active-target"}]},diagCard1:t=>{const e=t==="start_klynge";return{title:e?"بداية الكلمة: انزلق بصوت السين مباشرة دون همزة (es)":"نهاية الكلمة: اقفل فمك كالباب ولا تفتحه ثانية",tag:e?"انزلاق الأفعى 🐍":"قفل الباب 🚪",tagStyle:e?"background:rgba(56,189,248,0.2); color:#7dd3fc;":"background:rgba(234,179,8,0.2); color:#fde047;",svg:`
                        <svg viewBox="0 0 240 160" width="100%" height="160">
                            ${e?`
                                <!-- Snake hiss ssss into k -->
                                <path d="M 30 80 Q 60 60 90 80 T 150 80 L 190 80" fill="none" stroke="#38bdf8" stroke-width="4"/>
                                <text x="30" y="50" fill="#fde047" font-size="14" font-weight="bold">sssss... kole</text>
                                <text x="30" y="125" fill="#f87171" font-size="11">❌ ممنوع: es-kole</text>
                            `:`
                                <!-- Door slamming shut -->
                                <rect x="80" y="40" width="80" height="90" rx="4" fill="none" stroke="#ef4444" stroke-width="3"/>
                                <line x1="80" y1="40" x2="160" y2="130" stroke="#ef4444" stroke-width="3"/>
                                <text x="50" y="25" fill="#86efac" font-size="12" font-weight="bold">koldt! (حبس النفس فوراً)</text>
                                <text x="50" y="150" fill="#f87171" font-size="11">❌ ممنوع: kold-te</text>
                            `}
                        </svg>
                    `,notes:e?"<strong>بداية الكلمة (skole, sprog):</strong> ابدأ بصفير السين المستمر مثل الأفعى (sssss) ثم انزلق مباشرة إلى الحرف التالي دون إضافة أي همزة أو كسرة في البداية.":"<strong>نهاية الكلمة (koldt, tekst):</strong> عندما يلفظ لسانك حرف t، جمد فمك واحبس النفس لثانية كاملة. لا تسمح بخروج أي حركة صوتية بعده!"}},diagCard2:t=>({title:"لماذا يحدث هذا الخطأ للناطقين بالعربية؟",tag:"السبب اللغوي 💡",tagStyle:"background:rgba(96,165,250,0.2); color:#93c5fd;",svg:`
                        <svg viewBox="0 0 240 160" width="100%" height="160">
                            <!-- Visual comparison box -->
                            <rect x="20" y="30" width="95" height="100" rx="10" fill="#1e293b" stroke="#f87171" stroke-width="2"/>
                            <text x="30" y="55" fill="#fca5a5" font-size="11" font-weight="bold">العربية</text>
                            <text x="30" y="80" fill="#ffffff" font-size="11">لا يلتقي ساكنان</text>
                            <text x="30" y="105" fill="#94a3b8" font-size="10">يضاف كسر تلقائياً</text>

                            <rect x="125" y="30" width="95" height="100" rx="10" fill="#1e293b" stroke="#4ade80" stroke-width="2"/>
                            <text x="135" y="55" fill="#86efac" font-size="11" font-weight="bold">الدنماركية</text>
                            <text x="135" y="80" fill="#ffffff" font-size="11">3 سواكن متتالية!</text>
                            <text x="135" y="105" fill="#86efac" font-size="10">قفل فوري حازم</text>
                        </svg>
                    `,notes:"في العربية، الأذن والدماغ مبرمجان على كسر الساكن لتسهيل النطق. في الدنماركية، الكلمات تنتهي وتغلق بقوة مثل قفل الباب، وهذا ما يعطي اللغة إيقاعها المميز."}),pinchCardHtml:`
                <div style="display:flex; align-items:center; gap:0.6rem; font-size:0.78rem; font-weight:900; color:#fde68a; text-transform:uppercase; margin-bottom:0.4rem;">
                    <span>🚪</span> <span>تمرين قفل الباب بحزم (Smæk døren)</span>
                </div>
                <div style="font-size:1.1rem; font-weight:900; color:#ffffff; margin-bottom:0.35rem;">
                    كيف تتدرب على قفل الكلمة دون همسة إضافية؟
                </div>
                <div style="font-size:0.88rem; color:#e2e8f0; line-height:1.55;" dir="rtl">
                    انطق كلمة <strong>koldt</strong>، وبمجرد أن يلمس لسانك مخرج حرف T، اعقد شفتيك واحبس نفسك ولا تفتح فمك لمدة ثانية كاملة!<br>
                    إذا سمعت صوتاً خفيفاً يشبه "إيه" أو "تيه"، فهذا يعني أنك فتحت فمك قبل الأوان. كرر التمرين حتى تقفل الكلمة بصرامة وبحزم.
                </div>
            `,bilingualGuideHtml:`
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
                    <strong style="color:#fde68a; font-size:0.95rem;">💡 دليل المعلم والتدريب النطقي (Guide):</strong>
                    <span style="font-size:0.75rem; color:#94a3b8;">Dansk & arabisk</span>
                </div>
                <div style="font-size:0.88rem; color:#cbd5e1; line-height:1.55;">
                    <strong>Dansk:</strong> Dansk tillader komplekse konsonantklynger i både anlyd (sp-, sk-, st-) og udlyd (-ldt, -kst). Arabisk fonotaks forbyder dette, hvilket skaber epentese (støttevokal: *kold-te*).<br>
                    <div style="margin-top:0.5rem;" dir="rtl">
                        <strong>العربية:</strong> التخلص من إضافة الهمزة والكسرة المساعدة يمنح كلامك بالدنماركية انسيابية واحترافية فورية تبهر المعلمين والمتحدثين الأصليين.
                    </div>
                </div>
            `,minimalPairs:[{l:"koldt",meanL_ar:"بارد للمحايد (تُغلق بحزم)",n:"kold",meanN_ar:"بارد للمفرد المشترك",contextL:"Vandet er meget koldt.",contextN:"En kold vinterdag."},{l:"skole",meanL_ar:"مدرسة (بدون همزة es-)",n:"kole",meanN_ar:"يبرد",contextL:"Børnene er i skole.",contextN:"Suppen skal køle af."},{l:"tekst",meanL_ar:"نص (بدون حركة -te)",n:"tægt",meanN_ar:"أخذ / ريع",contextL:"Læs denne svære tekst.",contextN:"En gammel lov."},{l:"først",meanL_ar:"أولاً (بدون حركة -te)",n:"før",meanN_ar:"قبل",contextL:"Kom først i mål.",contextN:"Jeg så ham før."},{l:"sidst",meanL_ar:"أخيراً (بدون حركة -te)",n:"sidste",meanN_ar:"الأخير (كلمة كاملة بحرف e)",contextL:"Hvem kom sidst?",contextN:"Den sidste time."},{l:"frisk",meanL_ar:"طازج (بدون كسر f-risk)",n:"fisk",meanN_ar:"سمك",contextL:"Frisk mælk hver dag.",contextN:"En levende fisk."}],speechExercises:[{text:"Vandet er meget koldt i dag.",targetWords:["koldt"],hintDa:'Luk munden brat på "koldt" – ingen lille ekstra "e"-lyd til sidst!',hintAr:"اقفل فمك بحزم عند نطق koldt دون أي حركة إضافية في النهاية!"},{text:"Børnene går i skole hver dag.",targetWords:["skole"],hintDa:'Start med sssss-kole, ALDRIG "es-kole"!',hintAr:"انزلق بصوت السين مباشرة في skole، وإياك أن تقول es-kole!"},{text:"Dansk er et spændende sprog.",targetWords:["sprog"],hintDa:"Sprog: glid direkte fra S til P uden en vokal i starten.",hintAr:"في كلمة sprog ابدأ بالسين مباشرة دون همزة وصل سابقة."},{text:"Jeg læser en spændende tekst.",targetWords:["tekst"],hintDa:"Tekst slutter kontant på tre konsonanter uden støttevokal.",hintAr:"كلمة tekst تنتهي بالسواكن بحزم دون فتح الفم بكسرة زائدة."}]},{id:"y_og_oe",titleDa:"5. Læberundede vokaler: Y & Ø (Kyssemunden)",titleAr:"٥. الحركات المدوّرة: Y و Ø (حركة التقبيل)",badge:"التركيز ٥",descDa:'Arabisk har kun 3 vokalkvaliteter (a, i, u) og mangler fuldstændig forvokaler med spidsede læber som y og ø. Siger man "lys" med flade læber som et smil, bliver det til "lis". Siger man "høre" uden at spidse læberne, risikerer man at sige et helt andet ord ("hore"!).',descAr:"في العربية توجد حركات أساسية (فتحة، كسرة، ضمة) ولا توجد حركات تجمع بين الكسرة في الحلق وضم الشفتين للأمام كأنك تقبّل مثل y و ø. إذا لم تضم شفتيك للأمام ستنطق lys (ضوء) كأنها Lis (اسم فتاة)، وستنطق høre (يسمع) كأنها كلمة غير لائقة تماماً (hore)!",heroTitleAr:"الصوت الصعب رقم ٥: زم شفتيك وادفعهما للأمام كأنك تقبّل!",heroSubAr:'الفرق بين "الضوء" واسم فتاة، وبين "يسمع" وكلمة بذيئة، هو فقط شكل الشفتين!',subControls:{labelAr:"المقارنة المباشرة:",options:[{id:"y_lyd",label:"حرف Y (Lys, By, Syv)",sub:"ضم الشفتين مع حركة i",activeClass:"active-target"},{id:"oe_lyd",label:"حرف Ø (Brød, Høre, Dør)",sub:"ضم الشفتين مع حركة e",activeClass:"active-target"}]},diagCard1:t=>{const e=t==="y_lyd";return{title:e?"حرف Y: الشفتان مدورتان للأمام كأنك تقبّل":"حرف Ø: فتحة مدورة للأمام",tag:e?"تدوير كامل (Y)":"تدوير متوسط (Ø)",tagStyle:e?"background:rgba(56,189,248,0.2); color:#7dd3fc;":"background:rgba(234,179,8,0.2); color:#fde047;",svg:`
                        <svg viewBox="0 0 240 160" width="100%" height="160">
                            <!-- Round Lips Frontal View -->
                            <ellipse cx="120" cy="80" rx="35" ry="35" fill="none" stroke="#f87171" stroke-width="8"/>
                            <circle cx="120" cy="80" r="${e?"12":"18"}" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>
                            <!-- Kiss indication arrows -->
                            <path d="M 60 80 L 75 80 M 180 80 L 165 80" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                            <text x="120" y="30" text-anchor="middle" fill="#fde047" font-size="12" font-weight="bold">شفتان مضمومتان للأمام بقوة كالتقبيل</text>
                        </svg>
                    `,notes:e?"<strong>حرف Y (lys, by):</strong> اجعل لسانك في موضع الكسرة (i)، ثم ادفع شفتيك بقوة للأمام واجعلهما في شكل دائرة ضيقة جداً كأنك تقبّل طفلاً صغيراً!":"<strong>حرف Ø (brød, høre):</strong> اجعل لسانك في موضع الفتحة الممالة (e)، ثم زم شفتيك للأمام في دائرة متوسطة."}},diagCard2:t=>({title:t==="y_lyd"?"مقارنة الشفتين: Y (مضمومة) مقابل I (مبسوطة)":"مقارنة الشفتين: Ø (مضمومة) مقابل E (مبسوطة)",tag:"السر في الشفاه 👄",tagStyle:"background:rgba(168,85,247,0.2); color:#c084fc;",svg:`
                        <svg viewBox="0 0 240 160" width="100%" height="160">
                            <!-- Left: Flat Smiling Lips -->
                            <rect x="25" y="65" width="75" height="25" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
                            <text x="35" y="50" fill="#38bdf8" font-size="11" font-weight="bold">ابتسامة (I / E)</text>
                            <text x="35" y="115" fill="#94a3b8" font-size="10">Lis (فتاة) / bred</text>

                            <!-- Right: Rounded Pouting Lips -->
                            <circle cx="170" cy="78" r="22" fill="#1e293b" stroke="#f43f5e" stroke-width="3.5"/>
                            <circle cx="170" cy="78" r="9" fill="#0f172a"/>
                            <text x="140" y="50" fill="#f43f5e" font-size="11" font-weight="bold">تقبيل (Y / Ø)</text>
                            <text x="140" y="115" fill="#fde047" font-size="10">lys (ضوء) / brød</text>
                        </svg>
                    `,notes:"إذا كانت زوايا فمك مشدودة للجانبين كأنك تبتسم، فلن يخرج حرف Y أو Ø أبداً! يجب دفع الشفتين للأمام لتغيير الرنين الصوتي بالكامل."}),pinchCardHtml:`
                <div style="display:flex; align-items:center; gap:0.6rem; font-size:0.78rem; font-weight:900; color:#fde047; text-transform:uppercase; margin-bottom:0.4rem;">
                    <span>☝️</span> <span>اختبار طرف الإصبع (Fingerspids-testen)</span>
                </div>
                <div style="font-size:1.1rem; font-weight:900; color:#ffffff; margin-bottom:0.35rem;">
                    خدعة طرف الإصبع لنطق Y و Ø باحتراف:
                </div>
                <div style="font-size:0.88rem; color:#e2e8f0; line-height:1.55;" dir="rtl">
                    ١) ضع طرف إصبعك برفق أمام شفتيك.<br>
                    ٢) انطق حرف "إي" (i) بابتسامة عريضة.<br>
                    ٣) والآن، ادفع شفتيك بقوة للأمام لتلمس إصبعك في شكل دائرة ضيقة، <strong>دون أن تحرك لسانك إطلاقاً</strong> - ستجد نفسك تنطق حرف **Y** الدنماركي النقي (*lys*, *by*)!<br>
                    ٤) كرر نفس الحركة انطلاقاً من "إيه" (e) وادفع شفتيك للأمام، لتحصل على حرف **Ø** الدنماركي (*brød*, *dør*).
                </div>
            `,bilingualGuideHtml:`
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
                    <strong style="color:#fde68a; font-size:0.95rem;">💡 دليل المعلم والتدريب النطقي (Guide):</strong>
                    <span style="font-size:0.75rem; color:#94a3b8;">Dansk & arabisk</span>
                </div>
                <div style="font-size:0.88rem; color:#cbd5e1; line-height:1.55;">
                    <strong>Dansk:</strong> Y og Ø er rundede fortungevokaler ([y] og [ø]). På arabisk findes kun urundede forvokaler (i, e) og rundede bagtungevokaler (u, o). Læberundingen er afgørende for at undgå pinlige misforståelser (*høre* vs. *hore*).<br>
                    <div style="margin-top:0.5rem;" dir="rtl">
                        <strong>العربية:</strong> الفرق بين الكلمتين يعتمد فقط على شكل الشفتين. احتفظ بلسانك في الأمام واستخدم شفتيك بجرأة!
                    </div>
                </div>
            `,minimalPairs:[{l:"lys",meanL_ar:"ضوء / شمعة",n:"lis",meanN_ar:"اسم فتاة (ليس)",contextL:"Tænd et lys i mørket.",contextN:"Lis er min kollega."},{l:"høre",meanL_ar:"يسمع",n:"here",meanN_ar:"hære (جيوش)",contextL:"Kan du høre mig?",contextN:"Kongens store hære."},{l:"by",meanL_ar:"مدينة",n:"bi",meanN_ar:"نحلة",contextL:"Aarhus er en dejlig by.",contextN:"En bi laver honning."},{l:"brød",meanL_ar:"خبز",n:"bred",meanN_ar:"عريض / واسع",contextL:"Friskbagt brød.",contextN:"Gaden er meget bred."},{l:"syv",meanL_ar:"سبعة (رقم 7)",n:"siv",meanN_ar:"قصب الماء",contextL:"Klokken er syv.",contextN:"Siv vokser ved søen."},{l:"dør",meanL_ar:"باب",n:"der",meanN_ar:"هناك",contextL:"Luk venligst døren.",contextN:"Bogen ligger der."}],speechExercises:[{text:"Der er et smukt lys i stuen.",targetWords:["lys"],hintDa:'Spids læberne til "lys" som til et kys!',hintAr:"زم شفتيك للأمام في lys لتنطقها ضوءاً وليس اسم فتاة!"},{text:"København er en stor by.",targetWords:["by"],hintDa:"By udtales med spidsede læber, ikke som en bi!",hintAr:"في كلمة by الزم حركة التقبيل بالشفتين كي لا تصبح نحلة (bi)!"},{text:"Kan du høre hvad jeg siger?",targetWords:["høre"],hintDa:'Spids læberne godt i "høre" for at undgå pinlige ord!',hintAr:"شكل الشفتين للأمام في høre هو الفارق بين يسمع وكلمة غير لائقة!"},{text:"Jeg køber frisk brød hos bageren.",targetWords:["brød"],hintDa:"Brød: Spidsede læber på ø + blød ånde på d!",hintAr:"في كلمة brød اجمع بين حركة الشفتين للأمام والنَفَس الدافئ في d!"}]}];function k(){v.innerHTML="";const t=b()==="da",e=$.find(i=>i.id===x)||$[0],r=document.createElement("div");r.className="vla-top-bar",r.innerHTML=`
            <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;">
                <button type="button" class="vla-back-btn" id="vla-top-back-main">
                    ${t?"← Tilbage til forsiden (العودة للرئيسية)":"← العودة للرئيسية"}
                </button>
                <button type="button" class="vla-back-btn" id="vla-top-back-mss">
                    ${t?"← Sammenligning (المقارنة)":"← مقارنة لغتي بالدنماركية"}
                </button>
            </div>
            <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                <button type="button" class="vla-back-btn vla-back-btn-primary" id="vla-open-all-hw">
                    ${t?"📚 Vis alle lektie-links (جميع روابط الواجبات)":"📚 جميع روابط الواجبات"}
                </button>
            </div>
        `,r.querySelector("#vla-top-back-main").onclick=H,r.querySelector("#vla-top-back-mss").onclick=P,r.querySelector("#vla-open-all-hw").onclick=Y,v.appendChild(r);const a=document.createElement("div");a.className="vla-nav-grid",$.forEach(i=>{const o=document.createElement("div");o.className=`vla-mod-card ${i.id===x?"active":""}`,o.innerHTML=`
                <div class="vla-mod-badge">${i.badge}</div>
                ${t?`<div class="vla-mod-title-da">${i.titleDa}</div>`:""}
                <div class="vla-mod-title-ar" dir="rtl" style="${t?"":"font-size:0.95rem; font-weight:800; color:#ffffff; margin-top:0.2rem;"}">${i.titleAr}</div>
            `,o.onclick=()=>{x!==i.id&&(x=i.id,p="principles",m=0,z=0,f=0,i.id==="p_vs_b"?u="p":i.id==="bloedt_d"?u="bloedt_d":i.id==="dansk_r"?u="hals_r":i.id==="stoettevokal"?u="start_klynge":i.id==="y_og_oe"&&(u="y_lyd"),q(),k())},a.appendChild(o)}),v.appendChild(a);const n=document.createElement("div");n.className="vla-hero",n.innerHTML=`
            <div style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.75rem; font-weight:900; color:#38bdf8; text-transform:uppercase; margin-bottom:0.35rem; background:rgba(56,189,248,0.15); padding:0.2rem 0.6rem; border-radius:6px;">
                <span>🇸🇦</span> <span>${e.badge} • تدريب عملي للناطقين بالعربية</span>
            </div>
            <div class="vla-hero-title" dir="rtl">${e.heroTitleAr}</div>
            <div class="vla-hero-desc" dir="rtl">${e.descAr}</div>
            
            <div class="vla-action-row">
                ${t?`<div style="font-size:0.84rem; color:#94a3b8;"><strong>Fokus på dansk:</strong> ${e.descDa}</div>`:`<div style="font-size:0.84rem; color:#94a3b8;" dir="rtl">${e.heroSubAr}</div>`}
                <button type="button" class="vla-copy-btn" id="vla-copy-current-hw">
                    ${t?"📋 Kopier lektie-link (نسخ رابط الواجب لهذه الصفحة)":"📋 نسخ رابط التمرين لهذه الصفحة"}
                </button>
            </div>
        `,n.querySelector("#vla-copy-current-hw").onclick=()=>{const i=C(e.id,p);S(i,t?`${e.titleDa} (${p})`:e.titleAr)},v.appendChild(n);const c=document.createElement("div");c.className="vla-tab-bar",[{id:"principles",label:t?"1. Mundstilling & princip (حركة الفم والخدعة)":"١. حركة الفم والخدعة العملية"},{id:"pairs",label:t?"2. Minimale Par (اختبار الاستماع)":"٢. الأزواج المتقاربة (اختبار الاستماع)"},{id:"speech",label:t?"3. Mikrofontræning (تحدي النطق بالمايك)":"٣. تحدي النطق بالمايكروفون"}].forEach(i=>{const o=document.createElement("button");o.type="button",o.className=`vla-tab-btn ${p===i.id?"active":""}`,o.innerHTML=i.label,o.onclick=()=>{p=i.id,q(),k()},c.appendChild(o)}),v.appendChild(c);const l=document.createElement("div");p==="principles"?Q(l,e):p==="pairs"?R(l,e):p==="speech"&&V(l,e),v.appendChild(l);const d=document.createElement("div");d.className="vla-bottom-bar",d.innerHTML=`
            <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
                <button type="button" class="vla-back-btn" id="vla-btm-back-main">
                    ${t?"← Tilbage til forsiden (العودة للرئيسية)":"← العودة للرئيسية"}
                </button>
                <button type="button" class="vla-back-btn" id="vla-btm-back-mss">
                    ${t?"← Sammenligning (المقارنة)":"← مقارنة لغتي بالدنماركية"}
                </button>
            </div>
            <button type="button" class="vla-copy-btn" id="vla-btm-copy-hw">
                ${t?"📋 Kopier lektie-link til denne opgave":"📋 نسخ رابط هذا التمرين"}
            </button>
        `,d.querySelector("#vla-btm-back-main").onclick=H,d.querySelector("#vla-btm-back-mss").onclick=P,d.querySelector("#vla-btm-copy-hw").onclick=()=>{const i=C(e.id,p);S(i,t?`${e.titleDa} (${p})`:e.titleAr)},v.appendChild(d)}function Q(t,e){const r=document.createElement("div");r.className="vla-sub-controls",r.innerHTML=`<span class="vla-sub-label">${e.subControls.labelAr}</span>`,e.subControls.options.forEach(g=>{const h=document.createElement("button");h.type="button";const L=u===g.id;h.className=`vla-sub-btn ${L?g.activeClass:""}`,h.innerHTML=`<span>${g.label}</span> <span style="font-size:0.75rem; opacity:0.8;">(${g.sub})</span>`,h.onclick=()=>{u=g.id,k()},r.appendChild(h)}),t.appendChild(r);const a=document.createElement("div");a.className="vla-diagram-grid";const n=e.diagCard1(u),c=document.createElement("div");c.className="vla-diagram-card",c.innerHTML=`
            <div class="vla-diagram-header">
                <div class="vla-diagram-title">${n.title}</div>
                <div class="vla-diagram-tag" style="${n.tagStyle}">${n.tag}</div>
            </div>
            <div class="vla-svg-wrapper">${n.svg}</div>
            <div class="vla-diagram-notes" dir="rtl">${n.notes}</div>
        `,a.appendChild(c);const s=e.diagCard2(u),l=document.createElement("div");l.className="vla-diagram-card",l.innerHTML=`
            <div class="vla-diagram-header">
                <div class="vla-diagram-title">${s.title}</div>
                <div class="vla-diagram-tag" style="${s.tagStyle}">${s.tag}</div>
            </div>
            <div class="vla-svg-wrapper">${s.svg}</div>
            <div class="vla-diagram-notes" dir="rtl">${s.notes}</div>
        `,a.appendChild(l),t.appendChild(a);const d=b()==="da",i=document.createElement("div");i.className="vla-pinch-card",i.innerHTML=d?e.pinchCardHtml:e.pinchCardHtml.replace(/\s*\((Papir-testen|Ånde på brillerne|Kragens kraa|Smæk døren|Fingerspids-testen)\)/g,""),t.appendChild(i);const o=document.createElement("div");o.className="vla-bilingual-card",o.innerHTML=d?e.bilingualGuideHtml:e.bilingualGuideHtml.replace(/\s*\(Guide\)/g,"").replace(/Dansk & arabisk/g,"العربية").replace(/<strong>Dansk:<\/strong>[\s\S]*?<br>\s*/g,""),t.appendChild(o)}function R(t,e){const r=e.minimalPairs,a=r[m];typeof a._targetSound>"u"&&(a._targetSound=Math.random()<.5?"l":"n");const n=document.createElement("div");n.className="vla-quiz-container";const c=a._targetSound==="l"?a.l:a.n;n.innerHTML=`
            <div class="vla-quiz-progress">
                <span>المجموعة ${m+1} من ${r.length}</span>
                <span class="vla-quiz-score-pill">النتيجة: ${z} / ${r.length}</span>
            </div>

            <div style="font-size:1.1rem; color:#cbd5e1; margin-bottom:0.25rem;" dir="rtl">
                اضغط على الزر للاستماع إلى النطق الدنماركي، ثم اختر الكلمة التي سمعتها:
            </div>

            <button type="button" class="vla-listen-btn-big" id="vla-play-target">
                <span>🔊</span>
                <span>${b()==="da"?"استمع للنطق (Lyt)":"استمع للنطق"}</span>
            </button>

            <div class="vla-quiz-options">
                <button type="button" class="vla-pair-choice-btn" id="choice-btn-l">
                    <div class="vla-pair-word" style="color:#38bdf8;">${a.l}</div>
                    <div class="vla-pair-meaning">${a.meanL_ar}</div>
                    <div style="font-size:0.75rem; color:#64748b; margin-top:0.35rem;">مثال: "${a.contextL}"</div>
                </button>
                <button type="button" class="vla-pair-choice-btn" id="choice-btn-n">
                    <div class="vla-pair-word" style="color:#f472b6;">${a.n}</div>
                    <div class="vla-pair-meaning">${a.meanN_ar}</div>
                    <div style="font-size:0.75rem; color:#64748b; margin-top:0.35rem;">مثال: "${a.contextN}"</div>
                </button>
            </div>

            <div class="vla-quiz-feedback" id="vla-quiz-fb"></div>

            <div style="display:flex; justify-content:space-between; margin-top:1.75rem; gap:0.5rem; flex-wrap:wrap;">
                <button type="button" class="vla-nav-step-btn" id="prev-pair" ${m===0?"disabled":""}>
                    ← المجموعة السابقة
                </button>
                <button type="button" class="vla-nav-step-btn" id="next-pair">
                    ${m===r.length-1?"إعادة من البداية ↺":"المجموعة التالية →"}
                </button>
            </div>
        `,n.querySelector("#vla-play-target").onclick=()=>{D(c,.8)};const s=n.querySelector("#vla-quiz-fb"),l=n.querySelector("#choice-btn-l"),d=n.querySelector("#choice-btn-n");function i(o){l.disabled=!0,d.disabled=!0,o===a._targetSound?(z++,s.style.display="block",s.style.background="rgba(34,197,94,0.2)",s.style.color="#4ade80",s.style.border="1px solid rgba(34,197,94,0.4)",s.innerHTML=`🎉 <strong>إجابة صحيحة تماماً!</strong> الكلمة المنطوقة هي <em>"${c}"</em>.`):(s.style.display="block",s.style.background="rgba(239,68,68,0.2)",s.style.color="#f87171",s.style.border="1px solid rgba(239,68,68,0.4)",s.innerHTML=`❌ <strong>للأسف لم تكن دقيقة!</strong> الكلمة الصحيحة هي <em>"${c}"</em>. استمع إليها ثانية ولاحظ الفرق!`),D(c,.75)}l.onclick=()=>i("l"),d.onclick=()=>i("n"),n.querySelector("#prev-pair").onclick=()=>{m>0&&(m--,k())},n.querySelector("#next-pair").onclick=()=>{m<r.length-1?m++:(m=0,z=0),k()},t.appendChild(n)}function V(t,e){const r=e.speechExercises,a=r[f],n=document.createElement("div");n.className="vla-speech-card";const c=a.text.split(" ").map(o=>{const g=o.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g,"");return a.targetWords.some(L=>L.toLowerCase()===g)?`<span style="color:#38bdf8; text-decoration:underline;">${o}</span>`:`<span>${o}</span>`}).join(" ");n.innerHTML=`
            <div class="vla-speech-meta-bar">
                <span>التمرين ${f+1} من ${r.length}</span>
                <span style="font-weight:bold; font-size:0.78rem; color:#7dd3fc; background:rgba(56,189,248,0.2); padding:0.2rem 0.6rem; border-radius:9999px;">
                    تدريب النطق بالمايكروفون
                </span>
            </div>

            <div class="vla-speech-prompt">${c}</div>
            <div class="vla-speech-sub" dir="rtl">اقرأ الجملة بصوت عالٍ وواضح مع التركيز على الكلمات المميزة باللون الأزرق!</div>

            ${w>0?`
                <div style="display:inline-flex; align-items:center; gap:0.4rem; background:rgba(234,179,8,0.2); border:1px solid #fde047; color:#fde047; padding:0.35rem 0.85rem; border-radius:9999px; font-weight:800; font-size:0.86rem; margin-bottom:1rem;">
                    <span>🔥</span>
                    <span>نطق ممتاز لـ ${w} جمل متتالية!</span>
                </div>
            `:""}

            <div class="vla-mic-row">
                <button type="button" class="vla-listen-model-btn" id="vla-speech-listen">
                    <span>${b()==="da"?"🔊 استمع للنموذج الصوتي (Lyt)":"🔊 استمع للنموذج الصوتي"}</span>
                </button>
                <button type="button" class="vla-mic-btn" id="vla-speech-mic" title="اضغط لبدء التسجيل الصوتي">
                    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                        <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                        <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
                    </svg>
                </button>
            </div>

            <div class="vla-speech-status" id="vla-mic-status" dir="rtl">
                اضغط على المايكروفون الأحمر واقرأ الجملة بوضوح
            </div>

            <div class="vla-speech-feedback-box" id="vla-speech-fb"></div>

            <div style="background:rgba(30,41,59,0.7); border-radius:12px; padding:0.85rem 1rem; margin-top:1.2rem; font-size:0.86rem; color:#cbd5e1; text-align:right;" dir="rtl">
                <strong style="color:#fde68a;">نصيحة النطق:</strong> ${a.hintAr}
                ${b()==="da"?`<br><span style="font-size:0.82rem; color:#94a3b8; display:inline-block; margin-top:0.3rem;" dir="ltr"><strong>Instruktion:</strong> ${a.hintDa}</span>`:""}
            </div>

            <div style="display:flex; justify-content:space-between; margin-top:1.5rem; gap:0.5rem; flex-wrap:wrap;">
                <button type="button" class="vla-nav-step-btn" id="prev-speech" ${f===0?"disabled":""}>
                    ← الجملة السابقة
                </button>
                <button type="button" class="vla-nav-step-btn" id="next-speech">
                    ${f===r.length-1?"إعادة التدريب ↺":"الجملة التالية →"}
                </button>
            </div>
        `,n.querySelector("#vla-speech-listen").onclick=()=>{D(a.text,.85)};const s=n.querySelector("#vla-speech-mic"),l=n.querySelector("#vla-mic-status"),d=n.querySelector("#vla-speech-fb"),i=window.SpeechRecognition||window.webkitSpeechRecognition;if(!i)l.textContent="متصفحك لا يدعم التعرف الصوتي المباشر (يرجى استخدام Chrome أو Safari).",s.style.opacity="0.5",s.style.cursor="not-allowed";else{const o=new i;o.lang="da-DK",o.continuous=!1,o.interimResults=!1,s.onclick=()=>{if(y){o.stop();return}try{o.start(),y=!0,s.classList.add("listening"),l.textContent="🎙️ جاري الاستماع، تحدث الآن...",l.style.color="#4ade80",d.style.display="none"}catch(g){console.error("Recognition start error:",g)}},o.onresult=g=>{y=!1,s.classList.remove("listening");const h=g.results[0][0].transcript.trim();l.textContent=`تم التعرف: قرأت "${h}"`,l.style.color="#93c5fd";const L=h.toLowerCase().split(/\s+/).map(A=>A.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g,"")),G=a.targetWords.filter(A=>L.includes(A.toLowerCase())),J=G.length===a.targetWords.length;d.style.display="block",J?(w++,d.style.background="rgba(34,197,94,0.2)",d.style.color="#4ade80",d.style.border="1px solid rgba(34,197,94,0.4)",d.innerHTML=`🌟 <strong>نطق ممتاز ومطابق للأصل!</strong> تم التعرف على جميع الكلمات المستهدفة (${G.join(", ")}) بوضوح تام!`):(w=0,d.style.background="rgba(239,68,68,0.2)",d.style.color="#f87171",d.style.border="1px solid rgba(239,68,68,0.4)",d.innerHTML=`💡 <strong>محاولة جيدة!</strong> تأكد من ضبط مخارج الكلمات (${a.targetWords.join(", ")}). استمع إلى النموذج ثانية وحاول مرة أخرى!`)},o.onerror=g=>{y=!1,s.classList.remove("listening"),l.textContent="تعذر التقاط الصوت بوضوح، يرجى المحاولة مرة أخرى.",l.style.color="#f87171"},o.onend=()=>{y=!1,s.classList.remove("listening")}}n.querySelector("#prev-speech").onclick=()=>{f>0&&(f--,k())},n.querySelector("#next-speech").onclick=()=>{f<r.length-1?f++:(f=0,w=0),k()},t.appendChild(n)}k(),M.appendChild(v)}export{I as renderVanskeligeLydeArabiskView};
