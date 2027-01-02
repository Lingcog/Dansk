import { getTranslation } from '../utils/i18n.js';
import { renderDsIcon } from '../utils/designSystemIcons.js';

function stripLeadingEmoji(text) {
    if (!text) return '';
    return text.replace(/^[\p{Extended_Pictographic}\s\uFE0F]+/u, '').trim();
}

/**
 * Top100SubstantiverMenuView - Hub for de 100 mest almindelige danske substantiver.
 * Giver kursisten overblik over de semantiske felter/vrimlebilleder.
 */
export function renderTop100SubstantiverMenuView(container, navigateFn) {
    container.innerHTML = '';

    const viewContainer = document.createElement('div');
    viewContainer.className = 'view-container top100-substantiver-hub';

    // Top Bar with back button
    const topBar = document.createElement('div');
    topBar.className = 'top-bar';

    const backBtn = document.createElement('button');
    backBtn.className = 'back-btn';
    backBtn.innerHTML = `← ${getTranslation('back')}`;
    backBtn.onclick = () => navigateFn('word_learning');
    topBar.appendChild(backBtn);
    viewContainer.appendChild(topBar);

    // Common styles
    const style = document.createElement('style');
    style.textContent = `
        .top100-substantiver-hub {
            --by-bg: #0f151d;
            --by-surface: #151a21;
            --by-surface-hover: #232d3b;
            --by-surface-input: #1a212b;
            --by-border: rgba(203, 213, 225, 0.14);
            --by-border-light: rgba(203, 213, 225, 0.22);
            --by-primary: #2b6e78;
            --by-green-line: #1f6b4e;
            --by-green-line-hover: #2c8a66;
            --by-text: #f8fafc;
            --by-text-muted: #cbd5e1;
            --by-text-subtle: #94a3b8;

            max-width: 1040px;
            margin: 0 auto;
            padding: 1.25rem 1.25rem 4rem;
            color: var(--by-text);
            font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .top100-substantiver-hub .ds-icon-emoji {
            display: none !important;
        }
        .top100-substantiver-hub .ds-icon-svg {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            vertical-align: -0.15em;
            color: #7ec4ce;
        }
        .top100-substantiver-hub .ds-icon-svg svg {
            display: inline-block;
            vertical-align: middle;
            stroke: currentColor;
        }
        .top100-substantiver-hub .hub-hero {
            text-align: left;
            background: #151a21 !important;
            border: 1px solid rgba(203, 213, 225, 0.14) !important;
            border-left: 6px solid #1f6b4e !important;
            border-radius: 14px !important;
            padding: 1.25rem 1.4rem;
            margin-bottom: 1.45rem;
            box-shadow: none !important;
        }
        .top100-substantiver-hub .hub-hero h1 {
            font-size: 1.65rem;
            font-weight: 800;
            letter-spacing: -0.02em;
            margin: 0 0 0.45rem;
            color: #f8fafc !important;
            background: none !important;
            -webkit-background-clip: unset !important;
            -webkit-text-fill-color: #f8fafc !important;
        }
        .top100-substantiver-hub .hub-hero p {
            color: #cbd5e1 !important;
            opacity: 1 !important;
            font-size: 0.96rem;
            max-width: 740px;
            margin: 0;
            line-height: 1.58;
        }
        .top100-substantiver-hub .hub-scenes-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.15rem;
            margin-bottom: 2.5rem;
        }
        .top100-substantiver-hub .scene-card {
            background: #151a21 !important;
            border: 1px solid rgba(203, 213, 225, 0.14) !important;
            border-left: 6px solid #1f6b4e !important;
            border-radius: 14px !important;
            box-shadow: none !important;
            overflow: hidden;
            cursor: pointer;
            transition: transform 0.18s ease, border-color 0.18s ease, background 0.18s ease;
            display: flex;
            flex-direction: column;
            text-decoration: none;
            color: #f8fafc !important;
        }
        .top100-substantiver-hub .scene-card:hover {
            transform: translateY(-3px);
            border-color: rgba(126, 196, 206, 0.35) !important;
            border-left-color: #2c8a66 !important;
            background: #18202a !important;
        }
        .scene-card-img-wrap {
            position: relative;
            width: 100%;
            height: 188px;
            overflow: hidden;
            background: var(--by-bg);
            border-bottom: 1px solid var(--by-border);
        }
        .scene-card-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.3s ease;
        }
        .scene-card:hover .scene-card-img {
            transform: scale(1.03);
        }
        .scene-card-content {
            padding: 1.15rem 1.25rem 1.25rem;
            display: flex;
            flex-direction: column;
            flex-grow: 1;
        }
        .scene-card-content h3 {
            font-size: 1.12rem;
            font-weight: 800;
            letter-spacing: -0.015em;
            margin: 0 0 0.45rem;
            color: #f8fafc;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .scene-card-content p {
            color: var(--by-text-muted);
            font-size: 0.9rem;
            line-height: 1.55;
            margin: 0 0 1.05rem;
            flex-grow: 1;
        }
        .scene-card-content p em {
            color: #f8fafc;
            font-style: normal;
            font-weight: 700;
        }
        .scene-action-btn {
            background: var(--by-primary);
            color: #f8fafc;
            border: 1px solid #3d8b96;
            padding: 0.55rem 1rem;
            border-radius: 9px;
            font-weight: 700;
            font-size: 0.88rem;
            text-align: center;
            transition: background 0.16s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.45rem;
            cursor: pointer;
        }
        .scene-card:hover .scene-action-btn {
            background: #35838f;
        }
        .scene-card.coming-soon {
            cursor: default;
            opacity: 0.7;
        }
        .scene-card.coming-soon:hover {
            transform: none;
            border-color: var(--by-border);
            border-left-color: var(--by-green-line);
            background: var(--by-surface);
        }
        .scene-card.coming-soon .scene-action-btn {
            background: #1a212b;
            border-color: var(--by-border);
            color: #94a3b8;
        }
    `;
    viewContainer.appendChild(style);

    // Hero Section
    const hero = document.createElement('div');
    hero.className = 'hub-hero';
    hero.innerHTML = `
        <h1>${getTranslation('top100_hub_title')}</h1>
        <p>${getTranslation('top100_hub_desc')}</p>
    `;
    viewContainer.appendChild(hero);

    // Scenes Grid
    const grid = document.createElement('div');
    grid.className = 'hub-scenes-grid';

    // 1. Scene 1: Byen (gaden og hverdagen)
    const cardByrum = document.createElement('div');
    cardByrum.className = 'scene-card';
    cardByrum.innerHTML = `
        <div class="scene-card-img-wrap">
            <img src="assets/byrum_vrimmel.jpg" alt="Byen vrimlebillede" class="scene-card-img">
        </div>
        <div class="scene-card-content">
            <h3>${renderDsIcon('city', '', { size: 24 })} <span>${stripLeadingEmoji(getTranslation('top100_scene1_title'))}</span></h3>
            <p>${getTranslation('top100_scene1_desc')}</p>
            <button class="scene-action-btn">${stripLeadingEmoji(getTranslation('top100_scene1_btn'))} →</button>
        </div>
    `;
    cardByrum.onclick = () => navigateFn('byrummet_vrimmel');
    grid.appendChild(cardByrum);

    // 2. Scene 2: Hjemmet & Køkkenet
    const cardKoekken = document.createElement('div');
    cardKoekken.className = 'scene-card';
    cardKoekken.innerHTML = `
        <div class="scene-card-img-wrap">
            <img src="assets/koekken_vrimmel.jpg" alt="Hjemmet og køkkenet vrimlebillede" class="scene-card-img">
        </div>
        <div class="scene-card-content">
            <h3>${renderDsIcon('coffee', '', { size: 24 })} <span>${stripLeadingEmoji(getTranslation('top100_scene2_title'))}</span></h3>
            <p>${getTranslation('top100_scene2_desc')}</p>
            <button class="scene-action-btn">${stripLeadingEmoji(getTranslation('top100_scene2_btn'))} →</button>
        </div>
    `;
    cardKoekken.onclick = () => navigateFn('koekken_hjemmet');
    grid.appendChild(cardKoekken);

    // 3. Scene 3: Undervisningslokalet og kontoret
    const cardKlasse = document.createElement('div');
    cardKlasse.className = 'scene-card';
    cardKlasse.innerHTML = `
        <div class="scene-card-img-wrap">
            <img src="assets/klasse_kontor_vrimmel.jpg" alt="Undervisningslokalet og kontoret vrimlebillede" class="scene-card-img">
        </div>
        <div class="scene-card-content">
            <h3>${renderDsIcon('graduationCap', '', { size: 24 })} <span>${stripLeadingEmoji(getTranslation('top100_scene3_title'))}</span></h3>
            <p>${getTranslation('top100_scene3_desc')}</p>
            <button class="scene-action-btn">${stripLeadingEmoji(getTranslation('top100_scene3_btn'))} →</button>
        </div>
    `;
    cardKlasse.onclick = () => navigateFn('klasse_kontor');
    grid.appendChild(cardKlasse);

    // 4. Scene 4: Naturen og fritiden
    const cardNatur = document.createElement('div');
    cardNatur.className = 'scene-card';
    cardNatur.innerHTML = `
        <div class="scene-card-img-wrap">
            <img src="assets/natur_fritid_vrimmel.jpg" alt="Naturen og fritiden vrimlebillede" class="scene-card-img">
        </div>
        <div class="scene-card-content">
            <h3>${renderDsIcon('compass', '', { size: 24 })} <span>${stripLeadingEmoji(getTranslation('top100_scene4_title'))}</span></h3>
            <p>${getTranslation('top100_scene4_desc')}</p>
            <button class="scene-action-btn">${stripLeadingEmoji(getTranslation('top100_scene4_btn'))} →</button>
        </div>
    `;
    cardNatur.onclick = () => navigateFn('natur_fritid');
    grid.appendChild(cardNatur);

    // 5. Scene 5: Stationen, indkøb og tiden
    const cardStation = document.createElement('div');
    cardStation.className = 'scene-card';
    cardStation.innerHTML = `
        <div class="scene-card-img-wrap">
            <img src="assets/station_indkoeb_vrimmel.jpg" alt="Stationen, indkøb og tiden vrimlebillede" class="scene-card-img">
        </div>
        <div class="scene-card-content">
            <h3>${renderDsIcon('clock', '', { size: 24 })} <span>${stripLeadingEmoji(getTranslation('top100_scene5_title'))}</span></h3>
            <p>${getTranslation('top100_scene5_desc')}</p>
            <button class="scene-action-btn">${stripLeadingEmoji(getTranslation('top100_scene5_btn'))} →</button>
        </div>
    `;
    cardStation.onclick = () => navigateFn('station_indkoeb');
    grid.appendChild(cardStation);

    viewContainer.appendChild(grid);
    container.appendChild(viewContainer);
}
