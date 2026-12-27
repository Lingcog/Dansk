/**
 * DailyUserCounter.js
 *
 * Tæller unikke daglige brugere (1 pr. browser pr. dag i dansk tidszone) på live-appen
 * via det gratis, konto-fri Abacus API (https://abacus.jasoncameron.dev).
 *
 * - På live (GitHub Pages): Tæller stille i baggrunden. Ingen UI vises til kursisterne.
 * - På localhost: Tæller IKKE dine egne besøg, men viser en diskret pill nederst til højre
 *   med dagens antal brugere samt et udfoldeligt 7-dages overblik + total.
 */

const NAMESPACE = 'lingcog-dansk-app-v1';
const API_BASE = 'https://abacus.jasoncameron.dev';
const COUNTED_DATE_KEY = 'lingcog_daily_user_counted_v1';

function isLocalhostHost() {
    if (typeof window === 'undefined') return false;
    const h = window.location.hostname;
    return h === 'localhost' || h === '127.0.0.1' || h === '[::1]';
}

/**
 * Returnerer dansk dato som 'YYYY-MM-DD' for (today - offsetDays).
 */
function getDanishDateKey(offsetDays = 0) {
    const d = new Date(Date.now() - offsetDays * 86400000);
    try {
        return new Intl.DateTimeFormat('sv-SE', {
            timeZone: 'Europe/Copenhagen',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).format(d);
    } catch {
        return d.toISOString().slice(0, 10);
    }
}

function getDanishWeekdayShort(offsetDays = 0) {
    const d = new Date(Date.now() - offsetDays * 86400000);
    try {
        return new Intl.DateTimeFormat('da-DK', {
            timeZone: 'Europe/Copenhagen',
            weekday: 'short',
            day: 'numeric',
            month: 'short'
        }).format(d);
    } catch {
        return getDanishDateKey(offsetDays);
    }
}

async function fetchCount(key) {
    try {
        const res = await fetch(`${API_BASE}/get/${NAMESPACE}/${key}`, { cache: 'no-store' });
        if (res.status === 404) return 0;
        if (!res.ok) return null;
        const data = await res.json();
        return typeof data?.value === 'number' ? data.value : 0;
    } catch {
        return null;
    }
}

async function hitCount(key) {
    try {
        const res = await fetch(`${API_BASE}/hit/${NAMESPACE}/${key}`, { cache: 'no-store' });
        if (!res.ok) return null;
        const data = await res.json();
        return typeof data?.value === 'number' ? data.value : null;
    } catch {
        return null;
    }
}

/**
 * Registrerer ét dagligt besøg pr. browser (kun på live, aldrig på localhost).
 */
async function trackLiveDailyUser() {
    const today = getDanishDateKey(0);
    try {
        if (localStorage.getItem(COUNTED_DATE_KEY) === today) return;
    } catch {
        // Hvis localStorage er blokeret, undlad dobbelt-sporing i samme session
        if (window.__lingcogDailyCounted === today) return;
    }

    const res = await hitCount(`day-${today}`);
    if (res !== null) {
        // Opdater også samlet tæller stille i baggrunden
        hitCount('total-daily-users');
        try {
            localStorage.setItem(COUNTED_DATE_KEY, today);
        } catch {
            // ignore
        }
        window.__lingcogDailyCounted = today;
    }
}

/**
 * Indsætter localhost-only widget nederst til højre med dagens tal + 7-dages panel.
 */
function mountLocalhostWidget() {
    if (document.getElementById('lingcog-daily-users-widget')) return;

    const style = document.createElement('style');
    style.id = 'lingcog-daily-users-style';
    style.textContent = `
        #lingcog-daily-users-widget {
            position: fixed;
            bottom: 18px;
            right: 18px;
            z-index: 9990;
            font-family: 'Outfit', system-ui, -apple-system, sans-serif;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 8px;
        }
        .duc-pill {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 8px 13px;
            border-radius: 999px;
            background: rgba(15, 23, 42, 0.92);
            color: #e2e8f0;
            border: 1px solid rgba(126, 196, 206, 0.35);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
            backdrop-filter: blur(8px);
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.15s ease, border-color 0.15s ease;
        }
        .duc-pill:hover {
            transform: translateY(-1px);
            border-color: rgba(126, 196, 206, 0.7);
        }
        .duc-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #2dd4bf;
            box-shadow: 0 0 8px rgba(45, 212, 191, 0.75);
            flex-shrink: 0;
        }
        .duc-count-val {
            color: #7ec4ce;
            font-weight: 700;
            font-variant-numeric: tabular-nums;
        }
        .duc-panel {
            width: 280px;
            background: rgba(15, 23, 42, 0.96);
            color: #e2e8f0;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 14px;
            padding: 14px 16px;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(12px);
            display: none;
        }
        .duc-panel.open {
            display: block;
        }
        .duc-panel-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 10px;
            padding-bottom: 8px;
            border-bottom: 1px solid rgba(203, 213, 225, 0.12);
        }
        .duc-panel-title {
            font-size: 0.86rem;
            font-weight: 700;
            color: #f8fafc;
        }
        .duc-badge {
            font-size: 0.68rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #7ec4ce;
            background: rgba(43, 110, 120, 0.25);
            border: 1px solid rgba(126, 196, 206, 0.3);
            padding: 2px 7px;
            border-radius: 999px;
        }
        .duc-summary-row {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 8px;
            margin-bottom: 12px;
        }
        .duc-stat-box {
            background: rgba(30, 41, 59, 0.65);
            border: 1px solid rgba(203, 213, 225, 0.1);
            border-radius: 10px;
            padding: 7px 6px;
            text-align: center;
        }
        .duc-stat-num {
            font-size: 1.15rem;
            font-weight: 700;
            color: #f8fafc;
            font-variant-numeric: tabular-nums;
            line-height: 1.2;
        }
        .duc-stat-lbl {
            font-size: 0.68rem;
            color: #94a3b8;
            margin-top: 2px;
        }
        .duc-days-list {
            display: flex;
            flex-direction: column;
            gap: 6px;
            margin-bottom: 12px;
        }
        .duc-day-row {
            display: grid;
            grid-template-columns: 78px 1fr 28px;
            align-items: center;
            gap: 8px;
            font-size: 0.76rem;
        }
        .duc-day-label {
            color: #cbd5e1;
            white-space: nowrap;
        }
        .duc-day-label.today {
            color: #7ec4ce;
            font-weight: 700;
        }
        .duc-bar-track {
            height: 7px;
            border-radius: 999px;
            background: rgba(148, 163, 184, 0.15);
            overflow: hidden;
        }
        .duc-bar-fill {
            height: 100%;
            border-radius: 999px;
            background: linear-gradient(90deg, #2b6e78, #5eead4);
            min-width: 0;
            transition: width 0.25s ease;
        }
        .duc-day-val {
            text-align: right;
            color: #f8fafc;
            font-weight: 600;
            font-variant-numeric: tabular-nums;
        }
        .duc-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            padding-top: 8px;
            border-top: 1px solid rgba(203, 213, 225, 0.12);
        }
        .duc-note {
            font-size: 0.69rem;
            color: #94a3b8;
            line-height: 1.3;
        }
        .duc-refresh-btn {
            background: rgba(43, 110, 120, 0.35);
            color: #e2e8f0;
            border: 1px solid rgba(126, 196, 206, 0.35);
            border-radius: 8px;
            padding: 5px 9px;
            font-size: 0.74rem;
            font-weight: 600;
            cursor: pointer;
            flex-shrink: 0;
        }
        .duc-refresh-btn:hover {
            background: rgba(43, 110, 120, 0.6);
        }
    `;
    document.head.appendChild(style);

    const wrap = document.createElement('div');
    wrap.id = 'lingcog-daily-users-widget';
    wrap.innerHTML = `
        <div class="duc-panel" id="duc-panel" role="dialog" aria-label="Daglige brugere">
            <div class="duc-panel-header">
                <span class="duc-panel-title">Daglige brugere (live)</span>
                <span class="duc-badge">Localhost</span>
            </div>
            <div class="duc-summary-row">
                <div class="duc-stat-box">
                    <div class="duc-stat-num" id="duc-today-big">…</div>
                    <div class="duc-stat-lbl">I dag</div>
                </div>
                <div class="duc-stat-box">
                    <div class="duc-stat-num" id="duc-week-big">…</div>
                    <div class="duc-stat-lbl">7 dage</div>
                </div>
                <div class="duc-stat-box">
                    <div class="duc-stat-num" id="duc-total-big">…</div>
                    <div class="duc-stat-lbl">I alt</div>
                </div>
            </div>
            <div class="duc-days-list" id="duc-days-list">
                <div style="font-size:0.75rem;color:#94a3b8;">Henter tal…</div>
            </div>
            <div class="duc-footer">
                <span class="duc-note">Tæller kun live-brugere (1 pr. browser/dag). Skjult på GitHub Pages.</span>
                <button type="button" class="duc-refresh-btn" id="duc-refresh-btn">Opdater</button>
            </div>
        </div>
        <button type="button" class="duc-pill" id="duc-pill" title="Klik for 7-dages oversigt (kun synlig på localhost)">
            <span class="duc-dot"></span>
            <span>Brugere i dag: <span class="duc-count-val" id="duc-today-pill">…</span></span>
        </button>
    `;
    document.body.appendChild(wrap);

    const panel = wrap.querySelector('#duc-panel');
    const pill = wrap.querySelector('#duc-pill');
    const pillVal = wrap.querySelector('#duc-today-pill');
    const todayBig = wrap.querySelector('#duc-today-big');
    const weekBig = wrap.querySelector('#duc-week-big');
    const totalBig = wrap.querySelector('#duc-total-big');
    const daysList = wrap.querySelector('#duc-days-list');
    const refreshBtn = wrap.querySelector('#duc-refresh-btn');

    let loadedFull = false;

    async function loadTodayOnly() {
        const todayKey = getDanishDateKey(0);
        const val = await fetchCount(`day-${todayKey}`);
        pillVal.textContent = val === null ? '—' : String(val);
    }

    async function loadFullStats() {
        refreshBtn.disabled = true;
        refreshBtn.textContent = '…';
        const offsets = [0, 1, 2, 3, 4, 5, 6];
        const [dayValues, totalVal] = await Promise.all([
            Promise.all(offsets.map((off) => fetchCount(`day-${getDanishDateKey(off)}`))),
            fetchCount('total-daily-users')
        ]);

        const safeDays = dayValues.map((v) => (typeof v === 'number' ? v : 0));
        const todayVal = dayValues[0];
        const weekSum = safeDays.reduce((a, b) => a + b, 0);
        const maxVal = Math.max(1, ...safeDays);

        pillVal.textContent = todayVal === null ? '—' : String(todayVal);
        todayBig.textContent = todayVal === null ? '—' : String(todayVal);
        weekBig.textContent = String(weekSum);
        totalBig.textContent = totalVal === null ? '—' : String(totalVal);

        daysList.innerHTML = offsets.map((off, idx) => {
            const val = safeDays[idx];
            const pct = val > 0 ? Math.max(6, Math.round((val / maxVal) * 100)) : 0;
            const label = off === 0 ? 'I dag' : getDanishWeekdayShort(off);
            return `
                <div class="duc-day-row">
                    <span class="duc-day-label ${off === 0 ? 'today' : ''}">${label}</span>
                    <div class="duc-bar-track"><div class="duc-bar-fill" style="width:${pct}%"></div></div>
                    <span class="duc-day-val">${val}</span>
                </div>
            `;
        }).join('');

        loadedFull = true;
        refreshBtn.disabled = false;
        refreshBtn.textContent = 'Opdater';
    }

    pill.addEventListener('click', () => {
        const isOpen = panel.classList.toggle('open');
        if (isOpen && !loadedFull) {
            loadFullStats();
        }
    });

    refreshBtn.addEventListener('click', () => {
        loadFullStats();
    });

    // Hent dagens tal med det samme ved load på localhost
    loadTodayOnly();
}

export function initDailyUserCounter() {
    if (isLocalhostHost()) {
        mountLocalhostWidget();
    } else {
        trackLiveDailyUser();
    }
}
