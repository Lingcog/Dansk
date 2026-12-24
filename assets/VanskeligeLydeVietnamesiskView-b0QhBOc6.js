import{g as f}from"./translations-bundle-YTSO-kTR.js";function X(E,B,j={}){E.innerHTML="";function W(){if(typeof B=="function")B("main");else{const t=f()||"vi";window.location.hash=`#/${t}/main`}}function I(){if(typeof B=="function")B("mit_sprog_sammenlignet");else{const t=f()||"vi";window.location.hash=`#/${t}/mit_sprog_sammenlignet`}}function _(t){let e=document.querySelector("#vlv-copy-toast");e||(e=document.createElement("div"),e.id="vlv-copy-toast",e.style.cssText=`
                position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
                background: linear-gradient(135deg, #0284c7, #0369a1); color: #ffffff;
                padding: 0.75rem 1.4rem; border-radius: 9999px; font-weight: 800;
                font-size: 0.92rem; box-shadow: 0 10px 25px rgba(0,0,0,0.45);
                z-index: 10000; display: flex; align-items: center; gap: 0.5rem;
                pointer-events: none; transition: all 0.25s ease;
            `,document.body.appendChild(e)),e.textContent=t,e.style.opacity="1",e.style.transform="translateX(-50%) translateY(0)",clearTimeout(e._timer),e._timer=setTimeout(()=>{e.style.opacity="0",e.style.transform="translateX(-50%) translateY(12px)"},3200)}function G(t,e="Lektie-link"){navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(()=>{_(`📋 ${e} kopieret (Đã sao chép)!`)}).catch(()=>q(t,e)):q(t,e)}function q(t,e){const i=document.createElement("input");i.value=t,document.body.appendChild(i),i.select();try{document.execCommand("copy")}catch{}document.body.removeChild(i),_(`📋 ${e} kopieret (Đã sao chép)!`)}const P=["slutkonsonanter_klynger","bloedt_d","p_t_k_pust","dansk_r","y_og_oe","l_vs_n"],N=["principles","pairs","speech"];let z="slutkonsonanter_klynger",S="principles";const H=j.subPath||"";if(H){const t=H.split("/").filter(Boolean);t[0]&&P.includes(t[0])&&(z=t[0]),t[1]&&N.includes(t[1])&&(S=t[1])}else try{const e=window.location.hash.replace(/^#\/?/,"").split("?")[0].split("/"),i=e.findIndex(g=>g==="vanskelige_lyde_vietnamesisk"||g==="vietnamesiske_lyde");i!==-1&&(e[i+1]&&P.includes(e[i+1])&&(z=e[i+1]),e[i+2]&&N.includes(e[i+2])&&(S=e[i+2]))}catch{}let V=z,h="a",v=S,l=0,L=0,K=0,k=!1,y=0;function Y(t=!1){const i=`#/${f()||"vi"}/vanskelige_lyde_vietnamesisk/${V}/${v}`;window.location.hash!==i&&(t?history.replaceState(null,"",i):history.pushState(null,"",i))}function A(t,e=.85){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const i=new SpeechSynthesisUtterance(t);i.lang="da-DK",i.rate=e,window.speechSynthesis.speak(i)}const d=document.createElement("div");d.className="vlv-wrapper";const D=document.createElement("style");D.textContent=`
        .vlv-wrapper {
            max-width: 1040px;
            margin: 0 auto;
            padding: 1.25rem 1rem 3.5rem;
            color: #f8fafc;
            box-sizing: border-box;
        }
        .vlv-top-bar {
            display: flex; justify-content: space-between; align-items: center;
            flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.35rem;
            padding-bottom: 0.85rem; border-bottom: 1px solid rgba(255,255,255,0.12);
        }
        .vlv-btn {
            display: inline-flex; align-items: center; gap: 0.4rem;
            background: rgba(30,41,59,0.86); border: 1px solid rgba(148,163,184,0.35);
            color: #f8fafc; padding: 0.52rem 1rem; border-radius: 11px;
            font-weight: 800; font-size: 0.86rem; cursor: pointer; transition: all 0.16s ease;
        }
        .vlv-btn:hover { border-color: #38bdf8; transform: translateY(-1px); }
        .vlv-hero { text-align: center; margin-bottom: 1.5rem; }
        .vlv-hero-kicker {
            display: inline-flex; align-items: center; gap: 0.4rem;
            background: rgba(250,204,21,0.14); border: 1px solid rgba(250,204,21,0.45);
            color: #fde047; padding: 0.35rem 0.95rem; border-radius: 999px;
            font-size: 0.8rem; font-weight: 800; margin-bottom: 0.6rem;
        }
        .vlv-hero h1 { margin: 0 0 0.45rem; font-size: 1.85rem; font-weight: 900; color: #fff; }
        .vlv-hero p { margin: 0 auto; max-width: 720px; color: #cbd5e1; font-size: 0.94rem; line-height: 1.5; }
        .vlv-mod-nav {
            display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; margin-bottom: 1.1rem;
        }
        .vlv-mod-pill {
            padding: 0.58rem 0.95rem; border-radius: 12px;
            border: 1.5px solid rgba(255,255,255,0.16); background: rgba(15,23,42,0.78);
            color: #e2e8f0; font-weight: 800; font-size: 0.84rem; cursor: pointer;
            transition: all 0.16s ease; text-align: left;
        }
        .vlv-mod-pill.active {
            background: linear-gradient(135deg, #0284c7, #0369a1);
            border-color: #7dd3fc; color: #ffffff; box-shadow: 0 6px 18px rgba(56,189,248,0.28);
        }
        .vlv-subtabs {
            display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; margin-bottom: 1.35rem;
        }
        .vlv-subtab {
            padding: 0.55rem 1.05rem; border-radius: 10px;
            border: 1.5px solid rgba(148,163,184,0.28); background: rgba(30,41,59,0.72);
            color: #cbd5e1; font-weight: 800; font-size: 0.85rem; cursor: pointer;
        }
        .vlv-subtab.active {
            border-color: #fde047; background: rgba(250,204,21,0.18); color: #fef08a;
        }
        .vlv-card {
            background: rgba(15,23,42,0.9); border: 1.5px solid rgba(148,163,184,0.26);
            border-radius: 18px; padding: 1.25rem 1.35rem; margin-bottom: 1.15rem;
            box-shadow: 0 10px 26px rgba(0,0,0,0.32);
        }
        .vlv-diag-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1rem; margin: 1rem 0;
        }
        .vlv-svg-box {
            background: #070d19; border: 1px solid rgba(255,255,255,0.08);
            border-radius: 12px; padding: 0.75rem; min-height: 165px;
            display: flex; align-items: center; justify-content: center;
        }
        .vlv-pair-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 0.85rem; margin: 1.1rem 0;
        }
        .vlv-pair-btn {
            background: rgba(30,41,59,0.88); border: 2px solid rgba(148,163,184,0.32);
            border-radius: 14px; padding: 1.05rem; cursor: pointer; text-align: center;
            color: #f8fafc; transition: all 0.16s ease;
        }
        .vlv-pair-btn:hover:not(:disabled) { border-color: #38bdf8; transform: translateY(-2px); }
        .vlv-listen-big {
            background: linear-gradient(135deg, #0284c7, #0369a1);
            border: 1.5px solid #38bdf8; color: #fff; font-size: 1.05rem; font-weight: 900;
            padding: 0.8rem 1.6rem; border-radius: 14px; cursor: pointer;
            display: inline-flex; align-items: center; gap: 0.5rem; margin: 0.75rem 0;
        }
        .vlv-modal-overlay {
            position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(8px);
            z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 1rem;
        }
        .vlv-modal-card {
            background: #0f172a; border: 2px solid #38bdf8; border-radius: 18px;
            max-width: 680px; width: 100%; max-height: 86vh; overflow-y: auto; padding: 1.25rem;
        }
        @media (max-width: 600px) {
            .vlv-hero h1 { font-size: 1.45rem; }
            .vlv-card { padding: 1rem; }
        }
    `,d.appendChild(D);const T=[{id:"slutkonsonanter_klynger",badge:"Trọng tâm 1",titleDa:"1. Slutkonsonanter & konsonantklynger (-s, -st, sk-)",titleVi:"1. Âm cuối & cụm phụ âm - Đừng «nuốt mất» đuôi từ!",descDa:"Vietnamesisk tillader kun få lukkede slutkonsonanter (-p, -t, -c, -m, -n, -ng) og ALDRIG konsonantklynger i udlyd eller forlyd. Derfor tabes danske -s, -t, -ld, -st ofte (hus → hu, fest → fe, kold → ko), og i forlyd (sp-, sk-) må man IKKE indsætte ekstra vokaler.",descVi:"Đây là bẫy lớn nhất đối với người Việt! Tiếng Việt chỉ có vài phụ âm cuối khép (-p, -t, -c, -m, -n, -ng) và <strong>không bao giờ có phụ âm -s/-r/-l ở cuối hay cụm 2–3 phụ âm liền nhau</strong>. Vì vậy, người Việt hay làm rơi đuôi từ tiếng Đan Mạch (<em>lys</em> thành <em>ly</em>, <em>fest</em> thành <em>fe</em>, <em>kold</em> thành <em>ko</em>), hoặc chèn thêm âm «ơ» vào đầu từ (<em>spise</em> thành <em>sơ-pi-sơ</em>).",optA:{label:"🇩🇰 Phát âm đầy đủ âm cuối & cụm phụ âm",ex:"fest, lys, kold, skat",words:["fest","lys","kold","skat"]},optB:{label:"🇻🇳 Bẫy rơi âm cuối (mất nghĩa!)",ex:"fe, ly, ko, kat",words:["fe","ly","ko","kat"]},trickVi:"<strong>Mẹo vàng:</strong> Hãy coi âm cuối như <em>khóa cửa thật chặt</em>! Với chữ <strong>-s</strong> ở cuối (<em>ly<strong>s</strong>, hu<strong>s</strong>, spi<strong>s</strong></em>), hãy giữ luồng gió xì nhẹ 1 giây trước khi dừng. Với cụm đầu <strong>sk-, sp-, st-</strong> (<em>skole, spiser</em>), lướt thẳng từ s sang phụ âm tiếp theo mà <strong>không</strong> đọc «sơ»!",diagTitleA:"Đủ âm cuối & cụm phụ âm (luồng hơi giữ đến hết từ: fe-s-t)",diagTitleB:"Bẫy tiếng Việt: ngắt hơi quá sớm làm rơi mất -s/-st/-ld!",diagSvg:t=>t?`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <rect x="20" y="55" width="52" height="36" rx="8" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.5"/>
                    <text x="46" y="78" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="bold">fe</text>
                    <rect x="82" y="55" width="48" height="36" rx="8" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2.5"/>
                    <text x="106" y="78" text-anchor="middle" fill="#4ade80" font-size="14" font-weight="bold">+ s</text>
                    <rect x="140" y="55" width="48" height="36" rx="8" fill="rgba(250,204,21,0.25)" stroke="#fde047" stroke-width="2.5"/>
                    <text x="164" y="78" text-anchor="middle" fill="#fde047" font-size="14" font-weight="bold">+ t</text>
                    <path d="M 32 108 L 185 108" stroke="#4ade80" stroke-width="3" stroke-dasharray="4,3"/>
                    <text x="120" y="34" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="bold">Giữ đầy đủ: fest • lys • kold</text>
                    <text x="120" y="132" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="bold">Không rơi đuôi và không chèn âm «ơ»!</text>
                </svg>`:`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <rect x="28" y="55" width="60" height="36" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/>
                    <text x="58" y="78" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="bold">fe</text>
                    <line x1="102" y1="45" x2="102" y2="105" stroke="#ef4444" stroke-width="3.5"/>
                    <rect x="118" y="55" width="84" height="36" rx="8" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,3"/>
                    <text x="160" y="78" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="bold">(rơi mất -st!)</text>
                    <text x="120" y="130" text-anchor="middle" fill="#fca5a5" font-size="10.5" font-weight="bold">Nghe thành từ khác: fe / ly / ko!</text>
                </svg>`,minimalPairs:[{a:"fest",b:"fe",meanA:"bữa tiệc (có cụm cuối -st)",meanB:"nàng tiên (mất đuôi -st)",ctxA:"Vi holder en stor fest i aften.",ctxB:"En lille fe i eventyret."},{a:"lys",b:"ly",meanA:"ánh sáng / cây nến (có -s)",meanB:"chỗ trú mưa (không có -s)",ctxA:"Tænd et lys i køkkenet.",ctxB:"Vi søger ly for regnen."},{a:"kold",b:"ko",meanA:"lạnh (có cụm -ld)",meanB:"con bò cái (mất đuôi)",ctxA:"Vinteren i Danmark er kold.",ctxB:"En sort og hvid ko."},{a:"skat",b:"kat",meanA:"thuế / người yêu (cụm đầu sk-)",meanB:"con mèo (chỉ có k-)",ctxA:"Hej skat, hvad spiser vi?",ctxB:"Vi har en lille kat."}],speechExercises:[{text:"Festen har lys og kold ost.",targetWords:["festen","lys","kold","ost"],hintDa:"Hold tydelige slutkonsonanter på lys (-s), kold (-ld) og ost (-st)!",hintVi:"Phát âm rõ âm gió -s và cụm -st/-ld ở cuối các từ lys, kold, ost!"},{text:"Jeg spiser frisk fisk i skolen.",targetWords:["spiser","frisk","fisk","skolen"],hintDa:"Glid direkte ind i sp-, fr-, sk- uden ekstra vokal mellem bogstaverne!",hintVi:"Lướt thẳng cụm sp-, fr-, sk- và bật rõ đuôi -sk ở frisk, fisk!"}]},{id:"bloedt_d",badge:"Trọng tâm 2",titleDa:'2. Blødt d – "Ånde på brillerne"',titleVi:"2. Âm «d mềm» Đan Mạch - Như hà hơi lau kính",descDa:'Vietnamesisk har hårdt implosivt [đ] forrest (og i sydvietnamesisk lyder "d" som [j]), men mangler helt dansk blødt d (brød, mad, gade). Undgå at sige hårdt [t/đ] eller helt droppe d-lyden!',descVi:"Trong tiếng Việt có âm <em>đ</em> cứng ở đầu từ (hoặc âm <em>d</em> miền Nam như chữ y), nhưng <strong>hoàn toàn không có «d mềm» (blødt d)</strong> ở giữa và cuối từ (<em>mad, brød, gade</em>). Người Việt thường bỏ quên hẳn (<em>mad</em> thành <em>ma</em>) hoặc đọc thành <em>t/đ</em> cứng. Bí quyết: Đặt đầu lưỡi nằm phẳng sau hàm răng dưới và thổi nhẹ hơi ấm ra ngoài!",optA:{label:"🇩🇰 Âm d mềm (brød, mad)",ex:"brød, mad, gade",words:["brød","mad","sød","gade"]},optB:{label:"🇻🇳 Bẫy: đ/t cứng hoặc bỏ mất d",ex:"dag (đầu từ là d cứng!)",words:["dag","dør","dansk"]},trickVi:"<strong>Mẹo vàng:</strong> Ở ĐẦU từ (<em><strong>d</strong>ag</em>), chữ d đọc cứng giống chữ «đ» nhẹ. Còn ở GIỮA và CUỐI từ (<em>ma<strong>d</strong>, brø<strong>d</strong>, sø<strong>d</strong></em>), đừng bật lưỡi lên vòm miệng! Cứ để lưỡi nằm yên dưới răng dưới rồi hà một hơi ấm như lau mắt kính!",diagTitleA:"d mềm (mad, brød): lưỡi nằm yên dưới răng dưới, hơi ấm trôi ra",diagTitleB:"Bẫy tiếng Việt: lưỡi đập cứng lên trên [t/đ] hoặc khép hơi mất âm!",diagSvg:t=>t?`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <path d="M 45 28 Q 95 16 145 28 Q 180 48 185 110" fill="none" stroke="#475569" stroke-width="3"/>
                    <rect x="64" y="96" width="8" height="16" rx="2" fill="#e2e8f0"/>
                    <path d="M 155 115 Q 112 108 75 112" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/>
                    <path d="M 110 86 Q 72 86 32 82" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5,4"/>
                    <text x="16" y="65" fill="#7dd3fc" font-size="11" font-weight="bold">Hơi ấm trôi nhẹ (như hà hơi kính)</text>
                    <text x="64" y="138" fill="#4ade80" font-size="11" font-weight="bold">Lưỡi nằm yên sau răng dưới!</text>
                </svg>`:`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <path d="M 45 28 Q 95 16 145 28 Q 180 48 185 110" fill="none" stroke="#475569" stroke-width="3"/>
                    <rect x="64" y="66" width="8" height="16" rx="2" fill="#e2e8f0"/>
                    <path d="M 155 110 Q 112 95 72 78" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
                    <line x1="56" y1="68" x2="56" y2="95" stroke="#fde047" stroke-width="3"/>
                    <text x="18" y="48" fill="#fca5a5" font-size="11" font-weight="bold">Lưỡi chặn cứng lên trên [t/đ]!</text>
                </svg>`,minimalPairs:[{a:"mad",b:"mat",meanA:"đồ ăn (âm d mềm, có hơi ấm)",meanB:"mờ / đục (âm t khép cứng)",ctxA:"Vi laver mad i køkkenet.",ctxB:"Farven er helt mat."},{a:"glad",b:"glat",meanA:"vui vẻ (d mềm cuối từ)",meanB:"trơn trượt (âm t cuối từ)",ctxA:"Jeg er meget glad i dag.",ctxB:"Vejen er glat af is."},{a:"bad",b:"bat",meanA:"phòng tắm / sự tắm (d mềm)",meanB:"vợt bóng bàn (t cứng)",ctxA:"Jeg tager et varmt bad.",ctxB:"Han spiller med et rødt bat."},{a:"sød",b:"sæt",meanA:"ngọt ngào / dễ thương (d mềm)",meanB:"đặt xuống / câu (t cứng)",ctxA:"Kagen er meget sød.",ctxB:"Sæt dig ned her."}],speechExercises:[{text:"Jeg spiser godt brød og sød mad.",targetWords:["godt","brød","sød","mad"],hintDa:"Læg tungen fladt bag undertænderne ved brød, sød, mad.",hintVi:"Giữ lưỡi nằm yên dưới răng dưới cho brød, sød, mad."},{text:"Gaden er bred og flad.",targetWords:["gaden","bred","flad"],hintDa:'Ånd blødt ud i "gaden", "bred", "flad".',hintVi:"Thả hơi mềm khi đọc gaden, bred, flad."}]},{id:"p_t_k_pust",badge:"Trọng tâm 3",titleDa:"3. P / T / K med kraftigt pust vs. B / D / G",titleVi:"3. Bật hơi mạnh P / T / K so với B / D / G - «Bài test tờ giấy»",descDa:'Vietnamesisk t og c/k har intet kraftigt luftpust (kun th- har pust), mens p næsten ikke bruges i starten af egne ord. Uden tydeligt pust hører danskere "pære, tale, kaffe" som "bære, dale, gaffe"!',descVi:"Trong tiếng Việt, âm <strong>t</strong> và <strong>c/k</strong> không bật hơi mạnh (chỉ có <em>th</em> mới bật hơi!), còn <em>p</em> rất hiếm đứng đầu từ. Nhưng trong tiếng Đan Mạch, ranh giới giữa <strong>P, T, K</strong> và <strong>B, D, G</strong> nằm ở <strong>luồng hơi bật ra thật mạnh</strong>! Nếu bạn nói <em>kaffe</em> hoặc <em>tale</em> mà không bật hơi, người Đan Mạch sẽ nghe thành <em>gaffe</em> và <em>dale</em>!",optA:{label:"💨 Bật hơi thật mạnh: P, T, K",ex:"pære, pande, tale, kaffe",words:["pære","pande","tale","kaffe"]},optB:{label:"🤫 Êm ái không bật hơi: B, D, G",ex:"bære, bande, dale, gade",words:["bære","bande","dale","gade"]},trickVi:"<strong>Mẹo tờ giấy (Papir-testen):</strong> Cầm một tờ giấy mỏng trước miệng 3 cm. Khi nói <em><strong>p</strong>ære, <strong>t</strong>ale, <strong>k</strong>old</em> (tưởng tượng chữ <em>t</em> gần như <em>th-</em> của tiếng Việt kèm gió), tờ giấy phải bay phấp phới! Với <em><strong>b</strong>ære, <strong>d</strong>ale, <strong>g</strong>ade</em>, tờ giấy đứng yên.",diagTitleA:"P, T, K ở đầu từ: luồng gió bật tung tờ giấy!",diagTitleB:"B, D, G: môi/lưỡi nhẹ nhàng, tờ giấy đứng yên",diagSvg:t=>t?`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <circle cx="80" cy="82" r="22" fill="none" stroke="#475569" stroke-width="3"/>
                    <ellipse cx="56" cy="84" rx="8" ry="6" fill="#ef4444"/>
                    <path d="M 45 84 L 18 70 M 45 84 L 14 84 M 45 84 L 18 98" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                    <path d="M 10 45 Q 2 84 22 122" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                    <text x="108" y="75" fill="#fde047" font-size="11" font-weight="bold">Gió mạnh thổi bay tờ giấy!</text>
                    <text x="108" y="95" fill="#cbd5e1" font-size="11">pære • tale (≈ th) • kaffe</text>
                </svg>`:`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <circle cx="80" cy="82" r="22" fill="none" stroke="#475569" stroke-width="3"/>
                    <ellipse cx="56" cy="84" rx="7" ry="5" fill="#38bdf8"/>
                    <line x1="16" y1="45" x2="16" y2="120" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
                    <text x="108" y="75" fill="#7dd3fc" font-size="11" font-weight="bold">Không luồng gió - giấy đứng yên</text>
                    <text x="108" y="95" fill="#cbd5e1" font-size="11">bære • dale • gade</text>
                </svg>`,minimalPairs:[{a:"pære",b:"bære",meanA:"quả lê / bóng đèn (P bật hơi)",meanB:"mang / vác (B nhẹ, không gió)",ctxA:"Jeg spiser en sød pære.",ctxB:"Kan du bære tasken?"},{a:"pande",b:"bande",meanA:"cái chảo / trán (P bật hơi!)",meanB:"băng nhóm / chửi thề (B nhẹ)",ctxA:"Steg æg på en varm pande.",ctxB:"Man må ikke bande her."},{a:"tale",b:"dale",meanA:"nói chuyện / bài phát biểu (T bật hơi)",meanB:"giảm xuống / thung lũng (D nhẹ)",ctxA:"Vi skal tale dansk i dag.",ctxB:"Priserne kan dale lidt."},{a:"kold",b:"gold",meanA:"lạnh lẽo (K bật hơi mạnh)",meanB:"cằn cỗi / trống rỗng (G nhẹ)",ctxA:"Vinteren er meget kold.",ctxB:"Jorden er helt gold."}],speechExercises:[{text:"Pigen køber kold kaffe og en pære.",targetWords:["pigen","køber","kold","kaffe","pære"],hintDa:"Lav tydeligt pust på alle P- og K-ord!",hintVi:"Bật hơi thật mạnh ở mỗi chữ P và K!"},{text:"Taler du tit med venner på torvet?",targetWords:["taler","tit","torvet"],hintDa:'Skub luft ud foran på T i "taler", "tit" og "torvet".',hintVi:"Bật hơi mạnh ở âm đầu T (như th-) trong taler, tit, torvet."}]},{id:"dansk_r",badge:"Trọng tâm 4",titleDa:"4. Dansk svælg-R & smeltet slut-r",titleVi:"4. Âm R từ cuống họng - Khác hẳn R/Z tiếng Việt",descDa:'Nordvietnamesisk udtaler "r" som summende [z] foran tænderne, og sydvietnamesisk ruller med tungespidsen [ʐ]. Dansk for-R (rød, ris) laves dybt i svælget som en krage, mens slut-R (mor, spiser) smelter sammen med vokalen uden konsonant!',descVi:"Ở miền Bắc Việt Nam, chữ <em>r</em> thường đọc giống <em>d/gi</em> (rung nhẹ [z] ở răng trước), còn miền Nam lại uốn đầu lưỡi lên vòm miệng. Nhưng <strong>R Đan Mạch ở đầu từ</strong> (<em>rød, ris</em>) phải phát ra từ <strong>cuống họng sâu bên trong</strong> (như tiếng quạ kêu hoặc súc miệng nhẹ, đầu lưỡi giữ yên bên dưới)! Còn <strong>R ở cuối từ</strong> (<em>mor, bror, spiser</em>) thì hòa tan thành nguyên âm mở, không rung lưỡi!",optA:{label:"🦅 R ở đầu từ (trong cuống họng: rød, ris)",ex:"rød, ris, ret",words:["rød","ris","ret","rugbrød"]},optB:{label:"🌊 R ở cuối từ (mở họng êm: mor, spiser)",ex:"mor, bror, spiser",words:["mor","bror","spiser","lærer"]},trickVi:"<strong>Mẹo tập nhanh:</strong> Giữ đầu lưỡi nằm yên dưới răng cửa dưới để chắc chắn không đọc thành «z» hay «r» miền Nam. Rung nhẹ sâu trong cổ họng: <em>rød, ris</em>. Còn với <em>mo<strong>r</strong>, spise<strong>r</strong></em>, chỉ cần hạ nhẹ hàm dưới cho âm mở ra tự nhiên.",diagTitleA:"R đầu từ: rung sâu ở gốc lưỡi và họng (đầu lưỡi nằm yên!)",diagTitleB:"R cuối từ: biến mất phụ âm, hòa vào nguyên âm mở",diagSvg:t=>t?`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <path d="M 45 28 Q 95 16 145 28 Q 180 48 185 120" fill="none" stroke="#475569" stroke-width="3"/>
                    <path d="M 162 125 Q 152 80 120 82 Q 85 95 72 110" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/>
                    <circle cx="152" cy="76" r="14" fill="rgba(239,68,68,0.28)" stroke="#ef4444" stroke-width="2" stroke-dasharray="3,2"/>
                    <text x="16" y="48" fill="#fca5a5" font-size="11" font-weight="bold">Âm phát ra sâu từ cuống họng!</text>
                    <text x="16" y="138" fill="#94a3b8" font-size="10">Không đọc thành [z] và không cong đầu lưỡi</text>
                </svg>`:`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <path d="M 45 28 Q 95 16 145 28 Q 180 48 185 120" fill="none" stroke="#475569" stroke-width="3"/>
                    <path d="M 155 118 Q 115 112 75 112" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>
                    <path d="M 110 85 Q 75 88 35 88" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
                    <text x="20" y="55" fill="#4ade80" font-size="11" font-weight="bold">mor → âm mở, không rung lưỡi!</text>
                </svg>`,minimalPairs:[{a:"rød",b:"ød",meanA:"màu đỏ (có R cuống họng)",meanB:"không có R ở đầu từ",ctxA:"Jeg køber en rød cykel.",ctxB:"Cảm nhận luồng hơi trong cổ họng."},{a:"ris",b:"is",meanA:"cơm / gạo (R cuống họng)",meanB:"nước đá / kem (không có R)",ctxA:"Vi spiser ris til aftensmad.",ctxB:"Der er glat is på vejen."},{a:"ret",b:"et",meanA:"món ăn / khá đúng",meanB:"một (mạo từ)",ctxA:"Det er en lækker ret.",ctxB:"Et køkken og et brød."}],speechExercises:[{text:"Min mor spiser rød frugt og ris.",targetWords:["mor","spiser","rød","frugt","ris"],hintDa:"Svælg-r i rød/ris/frugt, og blød vokalafslutning i mor/spiser.",hintVi:"R cuống họng ở rød/ris/frugt, và mở nhẹ cuối từ mor/spiser."}]},{id:"y_og_oe",badge:"Trọng tâm 5",titleDa:"5. Kyssemund Y & Ø (ikke ư/ơ!) + Stød vs. Toner",titleVi:"5. Chu môi thật tròn Y & Ø (không đọc như ư/ơ) + Thanh ngắt Stød",descDa:'Vietnamesisk har "ư" og "ơ" (bagtunge med flade læber), men mangler stramt læberundede forvokaler som Y og Ø! Undgå at lægge tungen tilbage som ư/ơ eller flade læberne som I/E. Desuden er stød næsten som den vietnamesiske ngã/nặng-tone i struben.',descVi:"Tiếng Việt có nguyên âm <strong>ư</strong> và <strong>ơ</strong>, nhưng cả hai đều mở miệng phẳng và thụt lưỡi về sau! Ngược lại, âm <strong>Y</strong> và <strong>Ø</strong> của tiếng Đan Mạch đặt lưỡi ở phía trước (như khi nói <em>i</em> và <em>ê</em>) nhưng <strong>phải chu tròn hai môi thật chặt về phía trước như đang hôn</strong>! Nếu thả lỏng thành <em>i/ê</em> hay lùi thành <em>ư/ơ</em> sẽ làm đổi nghĩa từ ngay (<em>lys</em> ≠ <em>Lis</em>). Tin vui cho người Việt: âm ngắt cổ họng (<strong>stød</strong>) ở tiếng Đan Mạch rất giống cảm giác ngắt thanh <em>ngã / nặng</em> trong tiếng Việt!",optA:{label:"💋 Chu môi tròn ra trước: Y, Ø",ex:"lys, ny, brød, dør",words:["lys","ny","brød","dør"]},optB:{label:"😊 Kéo môi cười phẳng: I, E (tránh ư/ơ!)",ex:"lis, ni, bred, der",words:["lis","ni","bred","der"]},trickVi:"<strong>Bài tập 2 bước siêu dễ:</strong> Nói kéo dài chữ «i-i-i» tiếng Việt, giữ nguyên lưỡi ở phía trước rồi từ từ chu tròn hai môi chặt ra trước ➔ bạn ra âm <strong>Y</strong> chuẩn! Làm hệt vậy bắt đầu từ chữ «ê-ê-ê» ➔ bạn có âm <strong>Ø</strong> chuẩn!",diagTitleA:"Y & Ø: lưỡi ở trước + môi chu tròn thật chặt ra phía trước!",diagTitleB:"I & E: môi kéo ngang như cười (đừng thụt lưỡi về thành ư/ơ!)",diagSvg:t=>t?`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <circle cx="120" cy="78" r="34" fill="none" stroke="#f59e0b" stroke-width="4"/>
                    <circle cx="120" cy="78" r="14" fill="#ef4444" opacity="0.85"/>
                    <text x="34" y="30" fill="#fde047" font-size="11" font-weight="bold">Y & Ø: chu môi tròn chặt ra trước!</text>
                    <text x="58" y="138" fill="#cbd5e1" font-size="11">lys • ny • brød • møde</text>
                </svg>`:`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <ellipse cx="120" cy="78" rx="52" ry="18" fill="none" stroke="#38bdf8" stroke-width="4"/>
                    <line x1="80" y1="78" x2="160" y2="78" stroke="#7dd3fc" stroke-width="3"/>
                    <text x="44" y="30" fill="#7dd3fc" font-size="11" font-weight="bold">I & E: kéo môi cười phẳng (không phải ư/ơ)</text>
                    <text x="72" y="138" fill="#cbd5e1" font-size="11">Lis • ni • bred • der</text>
                </svg>`,minimalPairs:[{a:"lys",b:"lis",meanA:"ánh sáng / nến (Y chu môi tròn)",meanB:"tên riêng Lis (I kéo ngang)",ctxA:"Vi tænder stearinlys i stuen.",ctxB:"Min veninde hedder Lis."},{a:"ny",b:"ni",meanA:"mới (Y chu môi tròn)",meanB:"số 9 (I kéo ngang)",ctxA:"Hun har en ny cykel.",ctxB:"Klokken er ni nu."},{a:"brød",b:"bred",meanA:"bánh mì (Ø chu môi tròn + stød)",meanB:"rộng lớn (E phẳng)",ctxA:"Jeg køber frisk brød.",ctxB:"Vejen er meget bred."},{a:"dør",b:"der",meanA:"cửa ra vào (Ø chu môi tròn)",meanB:"ở đó (E phẳng)",ctxA:"Luk venligst den hvide dør.",ctxB:"Der sidder en ven."}],speechExercises:[{text:"Vi har et nyt lyst køkken med ny dør.",targetWords:["nyt","lyst","køkken","ny","dør"],hintDa:"Spids læberne helt frem ved nyt, lyst, køkken, ny, dør (ikke ư/ơ)!",hintVi:"Chu tròn môi thật rõ cho nyt, lyst, køkken, ny, dør (không đọc thành ư/ơ)!"}]},{id:"l_vs_n",badge:"Trọng tâm 6",titleDa:"6. L vs. N (Mundvigene mod næsen)",titleVi:"6. L vs. N - Gió thổi qua hai khóe miệng vs. rung qua mũi",descDa:'L-lyd: Tungespidsen er oppe, men luften suser frit ud af begge mundvige. N-lyd: Munden er helt lukket foran, og al luften presses ud igennem næsen. På dansk er forskellen afgørende: "læse" vs. "næse", "lys" vs. "nys".',descVi:"Nhiều người học tiếng Việt (đặc biệt ở miền Bắc) rất dễ nhầm lẫn giữa <strong>L</strong> và <strong>N</strong>. Với <strong>âm L</strong>: đầu lưỡi chỉ chạm nhẹ vào một điểm nhỏ ngay sau răng cửa trên, hai bên mép lưỡi hạ xuống để <strong>luồng khí thổi tự do ra hai khóe miệng</strong> (đường mũi đóng kín). Với <strong>âm N</strong>: phần trước lưỡi ép rộng và <strong>đóng kín hoàn toàn khoang miệng phía trước</strong>, khiến 100% luồng hơi buộc phải đi lên và rung mạnh qua <strong>mũi</strong>. Trong tiếng Đan Mạch, nhầm L và N làm đổi nghĩa hoàn toàn (<em>læse</em> đọc ≠ <em>næse</em> mũi; <em>lys</em> ánh sáng ≠ <em>nys</em> hắt hơi).",optA:{label:"🌊 Âm L: gió thổi qua hai khóe miệng (đầu lưỡi sau răng trên)",ex:"læse, lys, lave, lille",words:["læse","lys","lave","lille"]},optB:{label:"🌸 Âm N: miệng đóng kín, hơi rung qua mũi",ex:"næse, nys, nave, Nille",words:["næse","nys","nave","Nille"]},trickVi:"<strong>👃 Mẹo tự kiểm tra trong 1 giây - Bài test bịt mũi:</strong> Hãy dùng hai ngón tay <strong>bịt chặt hai lỗ mũi</strong> rồi phát âm kéo dài:<br>• Khi đọc <strong>«Lllll...»</strong>: luồng hơi thoát qua hai khóe miệng nên dù bịt mũi, âm thanh vẫn <strong>100% trong trẻo, không hề thay đổi</strong>!<br>• Khi đọc <strong>«Nnnnn...»</strong>: miệng đã bị lưỡi đóng kín, toàn bộ hơi phải đi qua mũi nên vừa bịt mũi là <strong>âm thanh lập tức bị nghẹt và tắt ngay</strong>!",diagTitleA:"Âm L: đầu lưỡi chạm 1 điểm nhỏ • đường mũi đóng • hơi thoát tự do hai bên khóe miệng",diagTitleB:"Âm N: lưỡi ép rộng đóng kín miệng phía trước • 100% hơi đi lên và rung qua mũi!",diagSvg:t=>t?`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <path d="M 38 30 Q 105 16 160 34 Q 192 52 196 122" fill="none" stroke="#475569" stroke-width="3"/>
                    <path d="M 150 38 L 150 56" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>
                    <circle cx="144" cy="48" r="5" fill="#fde047"/>
                    <path d="M 102 122 Q 116 82 142 52" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>
                    <path d="M 122 86 Q 156 80 198 70" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5,3"/>
                    <path d="M 122 96 Q 156 102 198 112" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5,3"/>
                    <line x1="128" y1="22" x2="152" y2="34" stroke="#ef4444" stroke-width="2.5"/>
                    <text x="16" y="24" fill="#38bdf8" font-size="11" font-weight="bold">Âm L: hơi ra hai khóe miệng ➔</text>
                    <text x="16" y="142" fill="#7dd3fc" font-size="10">Bịt mũi vẫn phát âm bình thường 100%!</text>
                </svg>`:`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <path d="M 38 30 Q 105 16 160 34 Q 192 52 196 122" fill="none" stroke="#475569" stroke-width="3"/>
                    <path d="M 150 38 L 150 56" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>
                    <path d="M 118 44 Q 136 42 152 54" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
                    <path d="M 96 122 Q 114 78 140 50" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/>
                    <path d="M 98 76 Q 112 36 174 22" fill="none" stroke="#f472b6" stroke-width="3.5" stroke-dasharray="5,3"/>
                    <polygon points="178,21 168,17 170,27" fill="#f472b6"/>
                    <text x="16" y="22" fill="#f472b6" font-size="11" font-weight="bold">Âm N: hơi đi lên qua mũi ⬆</text>
                    <text x="16" y="142" fill="#fda4af" font-size="10">Miệng đóng kín - bịt mũi là tắt tiếng ngay!</text>
                </svg>`,minimalPairs:[{a:"læse",b:"næse",meanA:"đọc sách (læse [l])",meanB:"cái mũi (næse [n])",ctxA:"Hun vil læse en bog.",ctxB:"Puds din næse."},{a:"lys",b:"nys",meanA:"ánh sáng / cây nến (lys [l])",meanB:"hắt hơi (nys [n])",ctxA:"Tænd et lys.",ctxB:"Han slog et nys."},{a:"lave",b:"nave",meanA:"làm / nấu ăn (lave [l])",meanB:"trục bánh xe (nave [n])",ctxA:"Vi vil lave mad.",ctxB:"Hjulets nave."},{a:"lille",b:"Nille",meanA:"nhỏ bé (lille [l])",meanB:"tên riêng Nille ([n])",ctxA:"En lille kat.",ctxB:"Pigen hedder Nille."},{a:"lås",b:"nås",meanA:"ổ khóa (lås [l])",meanB:"có thể kịp (nås [n])",ctxA:"En stærk lås.",ctxB:"Bussen kan nås."},{a:"male",b:"mane",meanA:"sơn / vẽ (male [l])",meanB:"kêu gọi bình tĩnh (mane [n])",ctxA:"Male et hus.",ctxB:"Mane til ro."},{a:"lam",b:"nam",meanA:"con cừu non (lam [l])",meanB:"từ tượng thanh ngon miệng (nam [n])",ctxA:"Et lille lam.",ctxB:"Mums nam nam."},{a:"kold",b:"kone",meanA:"lạnh (kold [l])",meanB:"người vợ (kone [n])",ctxA:"Vinteren er kold.",ctxB:"Hans søde kone."}],speechExercises:[{text:"Lise laver linsesuppe",targetWords:["lise","laver","linsesuppe"],hintDa:"3 × L! Tungespidsen er oppe, men luften suser frit ud af begge mundvige: Lise - laver - linsesuppe.",hintVi:"3 âm L liên tiếp (Lise - laver - linsesuppe): đầu lưỡi chạm sau răng cửa trên, để luồng hơi thoát tự do qua hai khóe miệng."},{text:"Nissens næse nyser",targetWords:["nissens","næse","nyser"],hintDa:"3 × N! Munden er helt lukket foran, og al luften presses ud igennem næsen: Nissens - næse - nyser.",hintVi:"3 âm N liên tiếp (Nissens - næse - nyser): lưỡi đóng kín phía trước miệng, toàn bộ hơi rung qua mũi."},{text:"Lasse læser lektier",targetWords:["lasse","læser","lektier"],hintDa:"3 × L: Tungespidsen bag fortænderne og fri luft ud ved kinderne: Lasse - læser - lektier.",hintVi:"3 âm L liên tiếp (Lasse - læser - lektier): thả lỏng hai bên má để luồng hơi thoát ra khóe miệng."},{text:"Nanna napper nødder",targetWords:["nanna","napper","nødder"],hintDa:"3 × N: Mærk den kraftige snurren i næseryggen ved hvert ord: Nanna - napper - nødder.",hintVi:"3 âm N liên tiếp (Nanna - napper - nødder): chạm nhẹ ngón tay vào sống mũi để cảm nhận độ rung rõ rệt."},{text:"Lene låner lygten",targetWords:["lene","låner","lygten"],hintDa:"3 × L: Hold munden åben i siderne og lad luften suse frit forbi kinderne.",hintVi:"3 âm L liên tiếp (Lene - låner - lygten): giữ hai bên lưỡi hạ thấp, không chạm răng hàm trên."},{text:"Ni nisser nynner",targetWords:["ni","nisser","nynner"],hintDa:"3 × N: Luk munden foran med tungen, så al lyd presses ud af næsen.",hintVi:"3 âm N liên tiếp (Ni - nisser - nynner): đóng kín phía trước miệng để tiếng ngân gọn trong khoang mũi."},{text:"Niels tænder lyset",targetWords:["niels","lyset"],hintDa:'Skift hurtigt: Start med lukket mund og næselyd i "Niels", og åbn så straks mundvigene for luften i "lyset"!',hintVi:"Thử thách đổi nhanh: bắt đầu bằng âm mũi đóng kín ở «Niels», rồi lập tức mở hai khóe miệng cho âm L ở «lyset»!"},{text:"Lise pudser næsen",targetWords:["lise","næsen"],hintDa:'Skift hurtigt: Start med luft ud i mundvigene i "Lise", og luk så munden helt foran i "næsen"!',hintVi:"Thử thách đổi nhanh: bắt đầu bằng gió qua hai khóe miệng ở «Lise», rồi đóng kín miệng đẩy hơi lên mũi ở «næsen»!"}]}];function U(){const t=document.querySelector("#vlv-hw-modal");t&&t.remove();const e=document.createElement("div");e.id="vlv-hw-modal",e.className="vlv-modal-overlay";const i=f()==="da",g={principles:i?"1. Lý thuyết & khẩu hình (Mundstilling)":"1. Lý thuyết & khẩu hình",pairs:i?"2. Luyện nghe cặp tối thiểu (Lyttequiz)":"2. Luyện nghe cặp tối thiểu",speech:i?"3. Luyện nói qua micro (Udtale)":"3. Luyện nói qua micro"};e.innerHTML=`
            <div class="vlv-modal-card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:1rem; padding-bottom:0.75rem; border-bottom:1px solid rgba(255,255,255,0.12);">
                    <div>
                        <div style="font-size:0.74rem; font-weight:900; color:#38bdf8; text-transform:uppercase;">📚 Liên kết bài tập về nhà • Tiếng Việt</div>
                        <h2 style="margin:0.15rem 0 0; font-size:1.2rem; color:#fff;">${i?"Direkte links til alle 6 fokuslyde":"Liên kết trực tiếp đến cả 6 âm trọng tâm"}</h2>
                    </div>
                    <button type="button" class="vlv-btn" id="vlv-hw-close">✕ Đóng</button>
                </div>
                <div style="display:flex; flex-direction:column; gap:0.9rem;">
                    ${T.map(s=>`
                        <div style="background:rgba(30,41,59,0.75); border:1px solid rgba(148,163,184,0.25); border-radius:12px; padding:0.85rem;">
                            <div style="font-weight:800; color:#fde047; margin-bottom:0.5rem;">${s.titleVi}${i?` <span style="color:#94a3b8; font-size:0.82rem;">(${s.titleDa})</span>`:""}</div>
                            <div style="display:flex; flex-direction:column; gap:0.4rem;">
                                ${N.map(u=>{const b=`${window.location.origin}${window.location.pathname}#/${f()||"vi"}/vanskelige_lyde_vietnamesisk/${s.id}/${u}`;return`
                                        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; background:rgba(15,23,42,0.7); padding:0.45rem 0.7rem; border-radius:8px;">
                                            <span style="font-size:0.82rem; color:#e2e8f0;">${g[u]}</span>
                                            <button type="button" class="vlv-btn" data-copy-url="${b}" style="padding:0.3rem 0.7rem; font-size:0.78rem; border-color:#38bdf8;">📋 Sao chép</button>
                                        </div>
                                    `}).join("")}
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>
        `,e.querySelector("#vlv-hw-close").onclick=()=>e.remove(),e.onclick=s=>{s.target===e&&e.remove()},e.querySelectorAll("[data-copy-url]").forEach(s=>{s.onclick=()=>G(s.dataset.copyUrl,i?"Lektie-link":"Liên kết bài tập")}),document.body.appendChild(e)}function p(){Y(!0);const t=f()==="da",e=T.find(n=>n.id===V)||T[0];d.innerHTML="",d.appendChild(D);const i=document.createElement("div");i.className="vlv-top-bar",i.innerHTML=`
            <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
                <button type="button" class="vlv-btn" id="vlv-back-main">${t?"← Trang chủ (Forside)":"← Trang chủ"}</button>
                <button type="button" class="vlv-btn" id="vlv-back-mss" style="border-color:#38bdf8; color:#7dd3fc;">🇻🇳 Về «So sánh tiếng Việt và tiếng Đan Mạch»</button>
            </div>
            <button type="button" class="vlv-btn" id="vlv-hw-btn" style="border-color:#fde047; color:#fde047;">${t?"📋 Liên kết bài tập (Lektier)":"📋 Liên kết bài tập"}</button>
        `,i.querySelector("#vlv-back-main").onclick=W,i.querySelector("#vlv-back-mss").onclick=I,i.querySelector("#vlv-hw-btn").onclick=U,d.appendChild(i);const g=document.createElement("div");g.className="vlv-hero",g.innerHTML=`
            <div class="vlv-hero-kicker">${t?"🇻🇳 Luyện phát âm chuyên sâu cho người Việt • Bước 2 (Trin 2)":"🇻🇳 Luyện phát âm chuyên sâu cho người Việt • Bước 2"}</div>
            <h1>${e.titleVi}</h1>
            <p>${t?`${e.titleDa} - `:""}Hướng dẫn khẩu hình, bài tập nghe tương phản & thực hành micro</p>
        `,d.appendChild(g);const s=document.createElement("div");s.className="vlv-mod-nav",T.forEach(n=>{const r=document.createElement("button");r.type="button",r.className=`vlv-mod-pill ${n.id===V?"active":""}`,r.textContent=t?`${n.badge}: ${n.titleDa.replace(/^\d+\.\s*/,"")}`:`${n.badge}: ${n.titleVi.replace(/^\d+\.\s*/,"")}`,r.onclick=()=>{V=n.id,h="a",l=0,L=0,K=0,y=0,p()},s.appendChild(r)}),d.appendChild(s);const u=document.createElement("div");u.className="vlv-subtabs",[{id:"principles",label:t?"1. Khẩu hình & quy tắc (Teori)":"1. Khẩu hình & quy tắc"},{id:"pairs",label:"2. Cặp từ tối thiểu (Luyện nghe)"},{id:"speech",label:t?"3. Luyện nói Micro (Udtale)":"3. Luyện nói Micro"}].forEach(n=>{const r=document.createElement("button");r.type="button",r.className=`vlv-subtab ${n.id===v?"active":""}`,r.textContent=n.label,r.onclick=()=>{v=n.id,p()},u.appendChild(r)}),d.appendChild(u);const b=document.createElement("div");if(d.appendChild(b),v==="principles"){const n=document.createElement("div");n.className="vlv-card";const r=h==="a"?e.optA:e.optB;n.innerHTML=`
                <div style="display:flex; gap:0.6rem; flex-wrap:wrap; margin-bottom:1rem;">
                    <button type="button" class="vlv-btn" id="vlv-tog-a" style="${h==="a"?"background:#0284c7; border-color:#7dd3fc;":""}">${e.optA.label}</button>
                    <button type="button" class="vlv-btn" id="vlv-tog-b" style="${h==="b"?"background:#be123c; border-color:#fda4af;":""}">${e.optB.label}</button>
                </div>
                <div class="vlv-diag-grid">
                    <div>
                        <div style="font-weight:800; color:#7dd3fc; margin-bottom:0.45rem;">${h==="a"?e.diagTitleA:e.diagTitleB}</div>
                        <div class="vlv-svg-box">${e.diagSvg(h==="a")}</div>
                    </div>
                    <div style="display:flex; flex-direction:column; justify-content:space-between; gap:0.75rem;">
                        <div style="font-size:0.93rem; color:#e2e8f0; line-height:1.58;">${e.descVi}</div>
                        ${t?`<div style="font-size:0.86rem; color:#94a3b8; line-height:1.5; padding-top:0.5rem; border-top:1px solid rgba(255,255,255,0.08);"><strong style="color:#cbd5e1;">Dansk lærer-note:</strong> ${e.descDa}</div>`:""}
                        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                            ${r.words.map(o=>`<button type="button" class="vlv-btn" data-say="${o}" style="border-color:#38bdf8;">🔊 ${o}</button>`).join("")}
                        </div>
                    </div>
                </div>
                <div style="background:rgba(234,179,8,0.14); border:1px solid rgba(250,204,21,0.45); border-radius:12px; padding:0.85rem 1rem; color:#fef08a; font-size:0.9rem; line-height:1.55;">
                    ${e.trickVi}
                </div>
            `,n.querySelector("#vlv-tog-a").onclick=()=>{h="a",p()},n.querySelector("#vlv-tog-b").onclick=()=>{h="b",p()},n.querySelectorAll("[data-say]").forEach(o=>{o.onclick=()=>A(o.dataset.say,.8)}),b.appendChild(n)}else if(v==="pairs"){let w=function(a){m.disabled=!0,M.disabled=!0;const c=a===n._target;c&&L++,x.innerHTML=`<div style="padding:0.75rem; border-radius:10px; font-weight:800; background:${c?"rgba(34,197,94,0.2)":"rgba(239,68,68,0.2)"}; color:${c?"#4ade80":"#f87171"};">
                    ${c?`🎉 Chính xác! Đó là từ "${r}".`:`❌ Chưa đúng - từ đúng là "${r}".`}
                </div>`,A(r,.75)};const n=e.minimalPairs[l];n._target||(n._target=Math.random()<.5?"a":"b");const r=n._target==="a"?n.a:n.b,o=document.createElement("div");o.className="vlv-card",o.style.textAlign="center",o.innerHTML=`
                <div style="display:flex; justify-content:space-between; color:#94a3b8; font-weight:800; font-size:0.86rem; margin-bottom:0.8rem;">
                    <span>Cặp từ ${l+1} / ${e.minimalPairs.length}</span>
                    <span style="color:#4ade80;">Điểm: ${L} / ${e.minimalPairs.length}</span>
                </div>
                <p style="color:#cbd5e1; margin:0 0 0.5rem;">Nhấn để nghe phát âm tiếng Đan Mạch và chọn đúng từ bạn nghe được:</p>
                <button type="button" class="vlv-listen-big" id="vlv-play-pair">${t?"🔊 Nghe tiếng Đan Mạch (Lyt)":"🔊 Nghe tiếng Đan Mạch"}</button>
                <div class="vlv-pair-grid">
                    <button type="button" class="vlv-pair-btn" id="vlv-choice-a">
                        <div style="font-size:1.5rem; font-weight:900; color:#38bdf8;">${n.a}</div>
                        <div style="font-size:0.86rem; color:#e2e8f0; margin-top:0.25rem;">${n.meanA}</div>
                        <div style="font-size:0.78rem; color:#94a3b8; margin-top:0.35rem;">"${n.ctxA}"</div>
                    </button>
                    <button type="button" class="vlv-pair-btn" id="vlv-choice-b">
                        <div style="font-size:1.5rem; font-weight:900; color:#f472b6;">${n.b}</div>
                        <div style="font-size:0.86rem; color:#e2e8f0; margin-top:0.25rem;">${n.meanB}</div>
                        <div style="font-size:0.78rem; color:#94a3b8; margin-top:0.35rem;">"${n.ctxB}"</div>
                    </button>
                </div>
                <div id="vlv-pair-fb" style="margin-top:0.75rem;"></div>
                <div style="display:flex; justify-content:space-between; margin-top:1.1rem; gap:0.5rem; flex-wrap:wrap;">
                    <button type="button" class="vlv-btn" id="vlv-prev-p" ${l===0?"disabled":""}>← Trước</button>
                    <button type="button" class="vlv-btn" id="vlv-next-p">${l===e.minimalPairs.length-1?"Làm lại ↺":"Cặp tiếp theo →"}</button>
                </div>
            `,o.querySelector("#vlv-play-pair").onclick=()=>A(r,.78);const x=o.querySelector("#vlv-pair-fb"),m=o.querySelector("#vlv-choice-a"),M=o.querySelector("#vlv-choice-b");m.onclick=()=>w("a"),M.onclick=()=>w("b"),o.querySelector("#vlv-prev-p").onclick=()=>{l>0&&(l--,p())},o.querySelector("#vlv-next-p").onclick=()=>{n._target=void 0,l<e.minimalPairs.length-1?l++:(l=0,L=0),p()},b.appendChild(o)}else{const n=e.speechExercises[K]||e.speechExercises[0],r=document.createElement("div");r.className="vlv-card",r.style.textAlign="center";const o=n.text.split(" ").map(a=>{const c=a.toLowerCase().replace(/[.,!?]/g,"");return n.targetWords.includes(c)?`<span style="color:#38bdf8; text-decoration:underline;">${a}</span>`:`<span>${a}</span>`}).join(" ");r.innerHTML=`
                <div style="font-size:1.45rem; font-weight:900; margin:0.4rem 0 0.65rem;">${o}</div>
                <p style="color:#cbd5e1; margin:0 0 0.85rem;">Hãy đọc to câu này, chú ý đặc biệt đến các từ màu xanh được gạch chân!</p>
                ${y>0?`<div style="color:#fde047; font-weight:800; margin-bottom:0.7rem;">🔥 Chuỗi phát âm chuẩn: ${y}</div>`:""}
                <div style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap; margin:0.65rem 0;">
                    <button type="button" class="vlv-listen-big" id="vlv-say-ex" style="margin:0;">🔊 Nghe câu mẫu</button>
                    <button type="button" class="vlv-btn" id="vlv-mic-btn" style="background:#dc2626; border-color:#f87171; padding:0.8rem 1.4rem; font-size:1rem;">🎙️ Bấm để nói</button>
                </div>
                <div id="vlv-speech-status" style="color:#94a3b8; font-size:0.9rem; margin-top:0.7rem;">Nhấn «Bấm để nói» và đọc rõ ràng bằng tiếng Đan Mạch.</div>
                <div id="vlv-speech-fb" style="margin-top:0.7rem;"></div>
                <div style="text-align:left; background:rgba(30,41,59,0.7); border-radius:10px; padding:0.8rem; margin-top:1rem; font-size:0.86rem; color:#cbd5e1;">
                    <strong>Mẹo:</strong> ${n.hintVi}${t?`<br><span style="color:#94a3b8;"><strong>Dansk:</strong> ${n.hintDa}</span>`:""}
                </div>
            `,r.querySelector("#vlv-say-ex").onclick=()=>A(n.text,.84);const x=r.querySelector("#vlv-mic-btn"),m=r.querySelector("#vlv-speech-status"),M=r.querySelector("#vlv-speech-fb"),w=window.SpeechRecognition||window.webkitSpeechRecognition;if(!w)m.textContent="Trình duyệt của bạn không hỗ trợ nhận diện giọng nói (hãy thử Chrome hoặc Safari).",x.disabled=!0,x.style.opacity="0.5";else{const a=new w;a.lang="da-DK",a.continuous=!1,a.interimResults=!1,x.onclick=()=>{if(k){a.stop();return}try{a.start(),k=!0,m.textContent="🎙️ Đang nghe... hãy nói tiếng Đan Mạch ngay!",m.style.color="#4ade80"}catch{}},a.onresult=c=>{k=!1;const Q=c.results[0][0].transcript.trim();m.textContent=`Đã nhận diện: "${Q}"`;const J=Q.toLowerCase().split(/\s+/).map(C=>C.replace(/[.,!?]/g,"")),R=n.targetWords.filter(C=>J.includes(C)),$=R.length===n.targetWords.length;$?y++:y=0,M.innerHTML=`<div style="padding:0.75rem; border-radius:10px; font-weight:800; background:${$?"rgba(34,197,94,0.2)":"rgba(239,68,68,0.2)"}; color:${$?"#4ade80":"#f87171"};">
                        ${$?`🌟 Tuyệt vời! Tất cả các từ trọng tâm (${R.join(", ")}) đều chuẩn.`:`💡 Rất cố gắng! Hãy thử lại và chú ý rõ hơn tới: ${n.targetWords.join(", ")}`}
                    </div>`},a.onerror=()=>{k=!1,m.textContent="Không nghe rõ âm thanh. Vui lòng thử lại."},a.onend=()=>{k=!1}}b.appendChild(r)}}p(),E.appendChild(d)}export{X as renderVanskeligeLydeVietnamesiskView};
