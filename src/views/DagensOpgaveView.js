import { getTranslation } from '../utils/i18n.js';
import { renderDsIcon, dsSvgIcons } from '../utils/designSystemIcons.js';

export function renderDagensOpgaveView(container, navigateFn) {
    const viewContainer = document.createElement('div');
    viewContainer.className = 'view-container dagens-opgave-view';

    // Top bar with Back Button
    const topBar = document.createElement('div');
    topBar.className = 'top-bar';

    const backBtn = document.createElement('button');
    backBtn.className = 'back-btn';
    backBtn.textContent = '← ' + getTranslation('back');
    backBtn.onclick = () => navigateFn('main');
    topBar.appendChild(backBtn);

    // Header
    const title = document.createElement('h1');
    title.textContent = getTranslation('dagensOpgave');
    const subtitle = document.createElement('p');
    subtitle.className = 'subtitle';
    subtitle.textContent = getTranslation('dagensOpgaveDesc');

    // Cards Data Wrapper with both classic Emoji and Vinrød Præcision Monochrome Vector SVG
    const cardsData = [
        {
            icon: '🏗️',
            svgIcon: dsSvgIcons.layers(22),
            titleKey: 'howToBuildSentence',
            descKey: 'howToBuildSentenceDesc',
            action: () => navigateFn('grounding')
        },
        {
            icon: '⏰',
            svgIcon: dsSvgIcons.clock(22),
            titleKey: 'traenTidsudtryk',
            descKey: 'traenTidsudtrykDesc',
            action: () => navigateFn('traen_tidsudtryk')
        },
        {
            icon: '📖',
            svgIcon: dsSvgIcons.bookOpen(22),
            titleKey: 'traenGrammatik',
            descKey: 'grammatikDesc',
            action: () => navigateFn('traen_grammatik')
        },
        {
            icon: '🧩',
            svgIcon: dsSvgIcons.puzzle(22),
            titleKey: 'ordstilling',
            descKey: 'ordstillingDesc',
            action: () => navigateFn('ordstilling')
        },
        {
            icon: '🤔',
            svgIcon: dsSvgIcons.thought(22),
            titleKey: 'trorSynesMenerTitle',
            descKey: 'trorSynesMenerDesc',
            fallbackTitle: 'Tror / synes / mener / ved?',
            fallbackDesc: 'Lær forskellen på personlig smag, formodning, holdning og fakta.',
            action: () => navigateFn('tror_synes_mener')
        },
        {
            icon: '🧭',
            svgIcon: dsSvgIcons.activity(22),
            titleKey: 'grammatikSansningTitle',
            fallbackTitle: 'Grammatik og min sansning af verden',
            comingSoon: true,
            comingSoonLabel: 'Prøveversion (Beta)',
            action: () => navigateFn('grammatik_sansning')
        },
        ...(typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? [{
            icon: 'PL',
            svgIcon: dsSvgIcons.activity(22),
            titleKey: 'polskGrammatikSansningTitle',
            descKey: 'polskGrammatikSansningDesc',
            fallbackTitle: 'Grammatik og min sansning af verden - Polsk',
            fallbackDesc: '6 kognitive polske hovedflader & 32 træningsbaner: køn, mængde & tælling, kasus, aspekt, się, passiv, lokativ, Pan/Pani og nuancer - med dansk støtte og feedback.',
            comingSoon: true,
            comingSoonLabel: 'Polsk · Lokal',
            action: () => navigateFn('polsk_grammatik_sansning')
        }] : []),
        {
            icon: '🧭',
            svgIcon: dsSvgIcons.bookOpen(22),
            titleKey: 'ordSansningTitle',
            fallbackTitle: 'Ord og min sansning af verden',
            comingSoon: true,
            comingSoonLabel: 'Prøveversion (Beta)',
            action: () => navigateFn('ord_sansning')
        },
        ...(typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? [{
            icon: 'PL',
            svgIcon: dsSvgIcons.bookOpen(22),
            titleKey: 'polskOrdSansningTitle',
            descKey: 'polskOrdSansningDesc',
            fallbackTitle: 'Ord og min sansning af verden - Polsk',
            fallbackDesc: '12 polske sansefelter (60 kerneverber med aspekt-par & 60 sporjagtsopgaver) + Præfiks-værkstedet (w-, wy-, przy-, od-, prze-, do-) - med dansk støtte og feedback.',
            comingSoon: true,
            comingSoonLabel: 'Polsk · Lokal',
            action: () => navigateFn('polsk_ord_sansning')
        }] : []),
        {
            icon: '⚡',
            svgIcon: dsSvgIcons.activity(22),
            titleKey: 'verberGrammatikTitle',
            descKey: 'verberGrammatikDesc',
            fallbackTitle: 'Verbernes tider',
            fallbackDesc: 'Lær på en interaktiv måde forskellen på for eksempel datid og nutid.',
            comingSoon: true,
            comingSoonLabel: 'Kommer senere',
            action: () => navigateFn('verber_grammatik')
        },
        {
            icon: '🌉',
            svgIcon: dsSvgIcons.bridge(22),
            titleKey: 'verberTider',
            descKey: 'punktetOgBroenDesc',
            fallbackTitle: 'Datid vs. Førnutid (punktet & broen)',
            fallbackDesc: 'Lær hvornår handlingen er lukket i fortiden, og hvornår den rækker ind i nutiden.',
            action: () => navigateFn('punktet_og_broen')
        },
        {
            icon: '🫂',
            svgIcon: dsSvgIcons.users(22),
            titleKey: 'hvilketOrd',
            descKey: 'hvilketOrdDesc',
            action: () => navigateFn('pronomen')
        }
    ];

    const isLocalhost = typeof window !== 'undefined' && (
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.hostname === '0.0.0.0' ||
        window.location.hostname.endsWith('.local')
    );

    const grid = document.createElement('div');
    grid.className = 'grid';

    cardsData.forEach(data => {
        const card = document.createElement('div');
        card.className = 'card';
        const isLocked = Boolean(data.comingSoon) && !isLocalhost;

        if (isLocked) {
            card.style.opacity = '0.6';
            card.style.cursor = 'not-allowed';
            card.onclick = (e) => {
                e.preventDefault();
            };
        } else {
            card.onclick = data.action;
        }

        const icon = document.createElement('div');
        icon.className = 'card-icon';
        icon.innerHTML = `
            <span class="card-icon-emoji">${data.icon}</span>
            <span class="card-icon-svg" aria-hidden="true">${data.svgIcon}</span>
        `;

        const cardTitle = document.createElement('div');
        cardTitle.className = 'card-title';
        const transTitle = getTranslation(data.titleKey);
        cardTitle.textContent = (transTitle && transTitle !== data.titleKey) ? transTitle : (data.fallbackTitle || transTitle);

        if (data.comingSoon) {
            const badge = document.createElement('span');
            badge.style.display = 'inline-block';
            badge.style.fontSize = '0.75rem';
            badge.style.fontWeight = '700';
            badge.style.padding = '0.18rem 0.55rem';
            badge.style.borderRadius = '8px';
            badge.style.marginLeft = '0.5rem';
            badge.style.verticalAlign = 'middle';
            if (isLocalhost) {
                badge.style.background = 'rgba(56, 189, 248, 0.16)';
                badge.style.border = '1px solid rgba(56, 189, 248, 0.45)';
                badge.style.color = '#38bdf8';
                badge.textContent = `🛠️ ${data.comingSoonLabel || 'Under udvikling'} (Lokal)`;
            } else {
                badge.style.background = 'rgba(255, 255, 255, 0.14)';
                badge.style.border = '1px solid rgba(255, 255, 255, 0.25)';
                badge.style.color = '#cbd5e1';
                badge.textContent = `🔒 ${data.comingSoonLabel || 'Kommer senere'}`;
            }
            cardTitle.appendChild(badge);
        }

        card.appendChild(icon);
        card.appendChild(cardTitle);

        if (data.descKey || data.fallbackDesc) {
            const cardDesc = document.createElement('div');
            cardDesc.className = 'card-desc';
            const transDesc = getTranslation(data.descKey);
            cardDesc.textContent = (transDesc && transDesc !== data.descKey) ? transDesc : (data.fallbackDesc || transDesc || '');
            card.appendChild(cardDesc);
        }

        grid.appendChild(card);
    });

    viewContainer.appendChild(topBar);
    viewContainer.appendChild(title);
    viewContainer.appendChild(subtitle);
    viewContainer.appendChild(grid);

    // --- Support Links ---
    const supportArea = document.createElement('div');
    supportArea.className = 'support-links';
    supportArea.style.display = 'flex';
    supportArea.style.justifyContent = 'center';
    supportArea.style.flexWrap = 'wrap';
    supportArea.style.gap = '1rem';
    supportArea.style.marginTop = '3rem';
    supportArea.style.paddingBottom = '2rem';

    const kofiLink = document.createElement('a');
    kofiLink.href = 'https://ko-fi.com/dansktraening';
    kofiLink.target = '_blank';
    kofiLink.className = 'gemini-btn support-btn support-kofi';
    kofiLink.style.textDecoration = 'none';
    kofiLink.innerHTML = `${renderDsIcon('coffee', '☕', { size: 16 })} Buy me a coffee`;

    const mpLink = document.createElement('a');
    mpLink.href = 'https://qr.mobilepay.dk/box/0cfe35a7-fccc-4cb9-85e7-b246d3bfa48a/pay-in';
    mpLink.target = '_blank';
    mpLink.className = 'gemini-btn support-btn support-mp';
    mpLink.style.textDecoration = 'none';
    mpLink.innerHTML = `${renderDsIcon('smartphone', '📱', { size: 16 })} Støt med MobilePay`;

    supportArea.appendChild(kofiLink);
    supportArea.appendChild(mpLink);
    viewContainer.appendChild(supportArea);

    container.appendChild(viewContainer);
}
