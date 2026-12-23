/**
 * 0X Premium Full Script (v3.8 - Base v2.4 + Zero-Lag, Exact Flags, Inline Tier SVGs, Desktop/Mobile Header, Fake Transactions & Popup Sync)
 * (Zero-Flicker DEMO Remove + Leaderboard Top-5/Plain-4+ Fix + Tier/Demo Isolation + Fake Transactions)
 */
(function () {
    'use strict';

    const pageWin = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

    // --- 0. PERSISTENT CONFIG, PAUSE HOOKS & POPUP STORAGE SYNC ---
    window.__qxExtPaused = false;
    try { pageWin.__qxExtPaused = false; } catch (e) {}
    window.__qxPauseServerRelease = function () {
        window.__qxExtPaused = true;
        try { pageWin.__qxExtPaused = true; } catch (e) {}
        lastValidBalance = null;
        try {
            window.qxLiveObserver?.disconnect();
            document.querySelectorAll('.qx-bonus-banner-hidden').forEach(el => {
                el.classList.remove('qx-bonus-banner-hidden');
                if (el.style.display === 'none') el.style.removeProperty('display');
                if (el.style.visibility === 'hidden') el.style.removeProperty('visibility');
                if (el.style.pointerEvents === 'none') el.style.removeProperty('pointer-events');
            });
            document.getElementById('qx-native-medal-css')?.remove();
            document.querySelectorAll('[data-qx-synth-dot="1"], .qx-live-trigger-proxy, .qx-fake-tx-container, .qx-tx-toolbar, .qx-custom-user-row, .qx-custom-trader-popover, .qx-profit-line, .qx-card-flag-circle').forEach(el => el.remove());
            document.querySelectorAll('.qx-medal-gold, .qx-medal-silver, .qx-medal-bronze, .qx-plain-rank-badge, .qx-hide-medal-el, .qx-hide-orig-el, .qx-demo-watermark-hidden, .qx-proxied-trigger-hidden, .qx-pseudo-demo-hidden').forEach(el => {
                el.classList.remove('qx-medal-gold', 'qx-medal-silver', 'qx-medal-bronze', 'qx-plain-rank-badge', 'qx-hide-medal-el', 'qx-hide-orig-el', 'qx-demo-watermark-hidden', 'qx-proxied-trigger-hidden', 'qx-pseudo-demo-hidden');
            });
            document.querySelectorAll('[data-qx-native-medal], [data-qx-native-medal-slot]').forEach(el => {
                el.removeAttribute('data-qx-native-medal');
                el.removeAttribute('data-qx-native-medal-slot');
            });
            document.querySelectorAll('[data-qx-orig-badge-class]').forEach(el => {
                el.className = el.dataset.qxOrigBadgeClass;
                delete el.dataset.qxOrigBadgeClass;
                ['background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'color', 'border', 'border-color', 'border-radius', 'box-shadow', 'width', 'height', 'min-width', 'max-width', 'min-height', 'max-height', 'font-size', 'font-weight', 'line-height', 'padding', 'display', 'align-items', 'justify-content'].forEach(p => {
                    el.style.removeProperty(p);
                });
            });
            document.querySelectorAll('[data-qx-orig-slot-class]').forEach(el => {
                el.className = el.dataset.qxOrigSlotClass;
                delete el.dataset.qxOrigSlotClass;
                ['background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'color', 'border', 'border-color', 'border-radius', 'box-shadow', 'width', 'height', 'min-width', 'max-width', 'min-height', 'max-height', 'font-size', 'font-weight', 'line-height', 'padding', 'display', 'align-items', 'justify-content'].forEach(p => {
                    el.style.removeProperty(p);
                });
            });
            document.querySelectorAll('[data-qx-orig-medal-chain-class]').forEach(el => {
                el.className = el.dataset.qxOrigMedalChainClass;
                delete el.dataset.qxOrigMedalChainClass;
                ['background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'color', 'border', 'border-color', 'border-radius', 'box-shadow', 'width', 'height', 'min-width', 'max-width', 'min-height', 'max-height', 'font-size', 'font-weight', 'line-height', 'padding', 'display', 'align-items', 'justify-content'].forEach(p => {
                    el.style.removeProperty(p);
                });
            });
            document.querySelectorAll('[data-qx-orig-medal-html]').forEach(el => {
                el.innerHTML = el.dataset.qxOrigMedalHtml;
                if (el.dataset.qxOrigMedalClass !== undefined) el.setAttribute('class', el.dataset.qxOrigMedalClass);
                if (el.dataset.qxOrigMedalStyle !== undefined) el.setAttribute('style', el.dataset.qxOrigMedalStyle);
                if (el.dataset.qxOrigMedalFill !== undefined) {
                    if (el.dataset.qxOrigMedalFill) el.setAttribute('fill', el.dataset.qxOrigMedalFill);
                    else el.removeAttribute('fill');
                }
                if (el.dataset.qxOrigMedalStroke !== undefined) {
                    if (el.dataset.qxOrigMedalStroke) el.setAttribute('stroke', el.dataset.qxOrigMedalStroke);
                    else el.removeAttribute('stroke');
                }
                delete el.dataset.qxOrigMedalHtml;
                delete el.dataset.qxOrigMedalClass;
                delete el.dataset.qxOrigMedalStyle;
                delete el.dataset.qxOrigMedalFill;
                delete el.dataset.qxOrigMedalStroke;
            });
            document.querySelectorAll('[data-qx-orig-flag-inner-html]').forEach(s => {
                s.innerHTML = s.dataset.qxOrigFlagInnerHtml || '';
                if (s.dataset.qxOrigFlagViewbox !== undefined) {
                    if (s.dataset.qxOrigFlagViewbox) s.setAttribute('viewBox', s.dataset.qxOrigFlagViewbox);
                    else s.removeAttribute('viewBox');
                }
                delete s.dataset.qxOrigFlagInnerHtml;
                delete s.dataset.qxOrigFlagViewbox;
                s.removeAttribute('data-qx-fallback-flag');
                s.removeAttribute('data-qx-flag-code');
            });
            document.querySelectorAll('[data-qx-orig-flag-href]').forEach(u => {
                const origHref = u.dataset.qxOrigFlagHref || '';
                if (origHref) {
                    u.setAttribute('href', origHref);
                    u.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', origHref);
                }
                delete u.dataset.qxOrigFlagHref;
            });
            document.querySelectorAll('[data-qx-orig-flag-class]').forEach(s => {
                s.setAttribute('class', s.dataset.qxOrigFlagClass || '');
                delete s.dataset.qxOrigFlagClass;
            });
            document.querySelectorAll('[data-qx-header-bal], [data-qx-header-label]').forEach(el => {
                el.removeAttribute('data-qx-header-bal');
                el.removeAttribute('data-qx-header-label');
                el.style.removeProperty('font-size');
                el.style.removeProperty('font-weight');
                el.style.removeProperty('line-height');
                el.style.removeProperty('letter-spacing');
                el.style.removeProperty('margin-right');
                el.style.removeProperty('color');
            });
            const cleanedShadows = new Set();
            document.querySelectorAll('qx-usermenu-trigger').forEach(trig => {
                const sr = trig.shadowRoot || trig.__zeroxShadowRoot || (typeof getAccessibleShadow === 'function' ? getAccessibleShadow(trig) : null);
                if (sr) cleanedShadows.add(sr);
            });
            if (window.__qxUsermenuShadow) cleanedShadows.add(window.__qxUsermenuShadow);
            if (pageWin && pageWin.__qxUsermenuShadow) cleanedShadows.add(pageWin.__qxUsermenuShadow);
            cleanedShadows.forEach(sr => {
                try {
                    sr.__qxShadowObserved = false;
                    sr.querySelector('#qx-shadow-anti-demo')?.remove();
                    sr.querySelectorAll('.root, .text, .name, .balance, [data-qx-shadow-bal="1"]').forEach(el => {
                        el.removeAttribute('data-qx-shadow-bal');
                        el.style.removeProperty('font-size');
                        el.style.removeProperty('font-weight');
                        el.style.removeProperty('line-height');
                        el.style.removeProperty('letter-spacing');
                        el.style.removeProperty('gap');
                        el.style.removeProperty('color');
                    });
                } catch (e) {}
            });
            window.__qxServerShadowActive = false;
            try { pageWin.__qxServerShadowActive = false; } catch (e) {}
        } catch (e) {}
    };
    try { pageWin.__qxPauseServerRelease = window.__qxPauseServerRelease; } catch (e) {}
    window.__qxResumeServerRelease = function () {
        window.__qxExtPaused = false;
        window.__qxServerShadowActive = true;
        try { pageWin.__qxExtPaused = false; pageWin.__qxServerShadowActive = true; } catch (e) {}
        try {
            if (typeof fix === 'function' && document.body) fix(true);
            if (window.qxLiveObserver && document.body) {
                window.qxLiveObserver.observe(document.body, {
                    childList: true,
                    subtree: true,
                    characterData: true,
                    attributes: true,
                    attributeFilter: ['class', 'data-type', 'data-label', 'data-mode', 'data-account', 'data-account-type', 'aria-label', 'title', 'label']
                });
            }
        } catch (e) {}
    };
    try { pageWin.__qxResumeServerRelease = window.__qxResumeServerRelease; } catch (e) {}

    const STORAGE_KEY = 'qx_0x_panel_config_v2';
    const LEGACY_STORAGE_KEY = 'qx_0x_panel_config_v1';

    const COUNTRY_CODE_MAP = {
        'bangladesh': 'bd', 'bd': 'bd',
        'india': 'in', 'in': 'in',
        'pakistan': 'pk', 'pk': 'pk',
        'united states': 'us', 'usa': 'us', 'us': 'us',
        'united kingdom': 'gb', 'uk': 'gb', 'gb': 'gb',
        'united arab emirates': 'ae', 'uae': 'ae', 'ae': 'ae',
        'saudi arabia': 'sa', 'sa': 'sa',
        'malaysia': 'my', 'my': 'my',
        'singapore': 'sg', 'sg': 'sg',
        'indonesia': 'id', 'id': 'id',
        'brazil': 'br', 'br': 'br',
        'turkey': 'tr', 'tr': 'tr',
        'nigeria': 'ng', 'ng': 'ng',
        'south africa': 'za', 'za': 'za',
        'canada': 'ca', 'ca': 'ca',
        'australia': 'au', 'au': 'au',
        'germany': 'de', 'de': 'de',
        'france': 'fr', 'fr': 'fr',
        'italy': 'it', 'it': 'it',
        'spain': 'es', 'es': 'es'
    };

    const CODE_TO_COUNTRY_NAME = {
        'bd': 'Bangladesh', 'in': 'India', 'pk': 'Pakistan', 'us': 'United States',
        'gb': 'United Kingdom', 'ae': 'United Arab Emirates', 'sa': 'Saudi Arabia',
        'my': 'Malaysia', 'sg': 'Singapore', 'id': 'Indonesia', 'br': 'Brazil',
        'tr': 'Turkey', 'ng': 'Nigeria', 'za': 'South Africa', 'ca': 'Canada',
        'au': 'Australia', 'de': 'Germany', 'fr': 'France', 'it': 'Italy', 'es': 'Spain'
    };

    function resolveCountryCode(rawCountry) {
        const clean = String(rawCountry || '').trim().toLowerCase();
        if (!clean) return 'bd';
        if (COUNTRY_CODE_MAP[clean]) return COUNTRY_CODE_MAP[clean];
        if (/^[a-z]{2}$/.test(clean)) return clean;
        return 'bd';
    }

    function formatNowDateTime() {
        const d = new Date();
        const pad = n => String(n).padStart(2, '0');
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    }

    const LB_MEM_STATE = (() => {
        if (!window.__qxLbMemState || typeof window.__qxLbMemState !== 'object') {
            window.__qxLbMemState = {
                leaderboardName: '',
                startingCapital: '',
                manualStartCap: false,
                zeroCapSet: false,
                profitOffset: '',
                countryFlag: 'bd',
                profilePhotoUrl: ''
            };
        }
        return window.__qxLbMemState;
    })();

    const LB_STORAGE_KEYS = [
        'leaderboardName',
        'lastLeaderboardName',
        'qxCustomStartingCapital',
        'qxUserSetZeroCap',
        'qxUserSetZeroCap_v2',
        'qxLeaderboardProfitOffset',
        'leaderboardBalance',
        'countryFlag',
        'lastCountryFlag',
        'profilePhotoUrl'
    ];

    function scrubLeaderboardFromLocalStorage() {
        try {
            LB_STORAGE_KEYS.forEach(k => localStorage.removeItem(k));
        } catch (e) {}
    }

    function sanitizePersistedConfig(cfg) {
        const out = {};
        if (cfg && typeof cfg === 'object') {
            if (cfg.spoofDemoBalance !== undefined) out.spoofDemoBalance = cfg.spoofDemoBalance;
            if (Array.isArray(cfg.transactions)) out.transactions = cfg.transactions;
        }
        return out;
    }

    function loadConfig() {
        scrubLeaderboardFromLocalStorage();
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') {
                    const clean = sanitizePersistedConfig(parsed);
                    if (
                        'customName' in parsed ||
                        'country' in parsed ||
                        'countryFlag' in parsed ||
                        'startingCapital' in parsed ||
                        'profitOffset' in parsed ||
                        'customAvatar' in parsed
                    ) {
                        localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
                    }
                    return clean;
                }
            }
            const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
            if (legacyRaw) {
                const legacy = JSON.parse(legacyRaw);
                if (legacy && typeof legacy === 'object') {
                    const cleanLegacy = {
                        spoofDemoBalance: legacy.spoofDemoBalance ?? null,
                        transactions: Array.isArray(legacy.transactions) ? legacy.transactions : undefined
                    };
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanLegacy));
                    return cleanLegacy;
                }
            }
        } catch (e) {}
        return null;
    }

    function saveConfig(cfg) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitizePersistedConfig(cfg)));
        } catch (e) {}
    }

    const defaultConfig = {
        customName: 'Trader Eyasin X',
        country: 'Bangladesh',
        startingCapital: null,
        profitOffset: '',
        spoofDemoBalance: null,
        customAvatar: '',
        transactions: [
            { id: '48029950', type: 'Deposit', amount: 1000, method: 'Binance Pay', dateTime: formatNowDateTime() },
            { id: '25046931', type: 'Payout', amount: 3000, method: 'Binance Pay', dateTime: '19/11/2026, 23:28:15' },
            { id: '59438275', type: 'Deposit', amount: 300, method: 'Binance Pay', dateTime: '16/10/2026, 15:18:55' }
        ]
    };

    const panelConfig = Object.assign({}, defaultConfig, loadConfig() || {});
    delete panelConfig.liveBalanceOverride;
    delete panelConfig.liveBalanceAnchor;
    delete panelConfig.netProfitOverride;
    if (!Array.isArray(panelConfig.transactions)) panelConfig.transactions = defaultConfig.transactions;

    scrubLeaderboardFromLocalStorage();

    function hydratePopupMemIntoLbMem() {
        try {
            const pMem = window.__qxPopupMemState && typeof window.__qxPopupMemState === 'object' ? window.__qxPopupMemState : null;
            if (!pMem) return;
            if (typeof pMem.leaderboardName === 'string' && pMem.leaderboardName.trim() !== '') {
                LB_MEM_STATE.leaderboardName = pMem.leaderboardName.trim();
            }
            if (typeof pMem.countryFlag === 'string' && pMem.countryFlag.trim() !== '') {
                LB_MEM_STATE.countryFlag = resolveCountryCode(pMem.countryFlag);
            }
            if (typeof pMem.profilePhotoUrl === 'string' && pMem.profilePhotoUrl.trim() !== '') {
                LB_MEM_STATE.profilePhotoUrl = pMem.profilePhotoUrl.trim();
            }
            if (pMem.manualStartCap !== undefined) {
                LB_MEM_STATE.manualStartCap = Boolean(pMem.manualStartCap);
            }
            if (pMem.leaderboardBalance !== undefined && pMem.leaderboardBalance !== null && String(pMem.leaderboardBalance).trim() !== '') {
                LB_MEM_STATE.startingCapital = String(pMem.leaderboardBalance).trim();
                if (parseFloat(LB_MEM_STATE.startingCapital) === 0) {
                    LB_MEM_STATE.zeroCapSet = true;
                }
            }
            if (Array.isArray(pMem.transactions)) {
                panelConfig.transactions = pMem.transactions.map(tx => ({
                    id: tx.id || String(Math.floor(100000000 + Math.random() * 900000000)),
                    type: tx.type || 'Deposit',
                    amount: Number(tx.amount || 0),
                    method: tx.method || 'Binance Pay',
                    dateTime: tx.dateTime || tx.date || formatNowDateTime()
                }));
            }
        } catch (e) {}
    }

    let lastStorageSyncSig = null;
    function syncLiveConfigFromStorage() {
        try {
            hydratePopupMemIntoLbMem();
            const mem = window.__qxLbMemState || LB_MEM_STATE;
            const memName = typeof mem.leaderboardName === 'string' ? mem.leaderboardName : (typeof window.qxCustomName === 'string' ? window.qxCustomName : '');
            const memCountryCode = typeof mem.countryFlag === 'string' ? mem.countryFlag : (typeof window.qxCustomCountry === 'string' ? window.qxCustomCountry : '');
            const memAvatar = typeof mem.profilePhotoUrl === 'string' ? mem.profilePhotoUrl : (typeof window.qxCustomAvatar === 'string' ? window.qxCustomAvatar : '');
            const memStartCap = mem.startingCapital !== undefined && mem.startingCapital !== null ? String(mem.startingCapital) : (window.qxCustomStartingCapital !== undefined ? String(window.qxCustomStartingCapital) : '');
            const memOffset = mem.profitOffset !== undefined && mem.profitOffset !== null ? String(mem.profitOffset) : '';
            const isDemoReset = localStorage.getItem('demoBalanceReset') === '1';
            const storedDemo = localStorage.getItem('demoBalance');
            const txRaw = localStorage.getItem('qxFakeTransactions');
            const pMemTxSig = Array.isArray(window.__qxPopupMemState?.transactions) ? JSON.stringify(window.__qxPopupMemState.transactions) : '';

            const sig = [
                memName || '',
                memCountryCode || '',
                memAvatar || '',
                memStartCap || '',
                memOffset || '',
                isDemoReset ? '1' : '0',
                storedDemo || '',
                txRaw || '',
                pMemTxSig
            ].join('\x01');

            if (sig === lastStorageSyncSig) return;
            lastStorageSyncSig = sig;

            if (memName.trim() !== '') {
                panelConfig.customName = memName.trim();
                window.qxCustomName = panelConfig.customName;
            } else {
                panelConfig.customName = defaultConfig.customName;
            }

            if (memCountryCode.trim() !== '') {
                const code = resolveCountryCode(memCountryCode);
                panelConfig.country = CODE_TO_COUNTRY_NAME[code] || code;
                window.qxCustomCountry = code;
            } else if (panelConfig.country) {
                window.qxCustomCountry = resolveCountryCode(panelConfig.country);
            }

            panelConfig.customAvatar = memAvatar.trim();
            window.qxCustomAvatar = panelConfig.customAvatar;

            if (memStartCap.trim() !== '') {
                const parsedCap = parseFloat(memStartCap.replace(/[^0-9.-]/g, ''));
                if (Number.isFinite(parsedCap)) {
                    panelConfig.startingCapital = String(parsedCap);
                    window.qxCustomStartingCapital = String(parsedCap);
                }
            } else {
                panelConfig.startingCapital = null;
                window.qxCustomStartingCapital = '';
            }

            panelConfig.profitOffset = memOffset.trim();

            if (isDemoReset) {
                panelConfig.spoofDemoBalance = null;
            } else if (storedDemo !== null && storedDemo.trim() !== '' && Number.isFinite(parseFloat(storedDemo))) {
                panelConfig.spoofDemoBalance = storedDemo.trim();
            } else if (
                panelConfig.spoofDemoBalance !== null &&
                panelConfig.spoofDemoBalance !== undefined &&
                String(panelConfig.spoofDemoBalance).trim() !== '' &&
                Number.isFinite(parseFloat(String(panelConfig.spoofDemoBalance)))
            ) {
                panelConfig.spoofDemoBalance = String(panelConfig.spoofDemoBalance).trim();
            } else {
                panelConfig.spoofDemoBalance = null;
            }

            if (txRaw) {
                const parsedTx = JSON.parse(txRaw);
                if (Array.isArray(parsedTx)) {
                    panelConfig.transactions = parsedTx.map(tx => ({
                        id: tx.id || String(Math.floor(100000000 + Math.random() * 900000000)),
                        type: tx.type || 'Deposit',
                        amount: Number(tx.amount || 0),
                        method: tx.method || 'Binance Pay',
                        dateTime: tx.dateTime || tx.date || formatNowDateTime()
                    }));
                }
            }
            saveConfig(panelConfig);
        } catch (e) {}
    }

    syncLiveConfigFromStorage();

    // --- 1. EARLY SHADOW ROOT INTERCEPTOR + DESKTOP/MOBILE HEADER MODE + INLINE TIER SVG ---
    let cachedDesktopMode = null;
    let cachedDesktopModeAt = 0;
    let cachedDesktopShadowSeen = false;
    if (typeof window !== 'undefined' && !window.__qxResizeCacheListener) {
        window.__qxResizeCacheListener = true;
        window.addEventListener('resize', () => {
            cachedDesktopModeAt = 0;
        }, { passive: true });
    }

    function isDesktopHeaderMode(shadowOrEl) {
        try {
            if (typeof window === 'undefined') return false;
            const sr = shadowOrEl && shadowOrEl.nodeType === 11
                ? shadowOrEl
                : (window.__qxUsermenuShadow || (pageWin && pageWin.__qxUsermenuShadow) || null);
            const hostEl = sr && sr.host ? sr.host : (shadowOrEl && shadowOrEl.nodeType === 1 ? shadowOrEl : null);
            if ((sr && sr.__qxWantsAccountWord) || (hostEl && hostEl.dataset && hostEl.dataset.qxWantsAccountWord === '1')) {
                return true;
            }
            const now = Date.now();
            if (cachedDesktopMode !== null && (now - cachedDesktopModeAt < 5000) && (!sr || cachedDesktopShadowSeen)) {
                return cachedDesktopMode;
            }
            const ua = typeof navigator !== 'undefined' ? (navigator.userAgent || '') : '';
            const isMobileUa = /Mobi|Android|iPhone|iPad|iPod|Windows Phone|Mobile/i.test(ua);
            const vw = Math.max(window.innerWidth || 0, document.documentElement?.clientWidth || 0);
            let result = false;

            if (vw >= 1024 || (!isMobileUa && vw >= 768)) {
                result = true;
            } else if (sr && !isMobileUa) {
                const textBox = sr.querySelector('.text');
                if (textBox) {
                    const cs = window.getComputedStyle(textBox);
                    if (cs && cs.flexDirection === 'column') result = true;
                }
            }
            if (!result && !isMobileUa && vw >= 720) {
                const btns = document.querySelectorAll('header a, header button');
                for (let i = 0; i < btns.length; i++) {
                    const txt = (btns[i].textContent || '').trim();
                    if (/^\+\s*deposit$/i.test(txt)) {
                        result = true;
                        break;
                    }
                }
            }
            cachedDesktopMode = result;
            cachedDesktopModeAt = now;
            if (sr) cachedDesktopShadowSeen = true;
            return result;
        } catch (e) {}
        return Boolean(cachedDesktopMode);
    }

    function getDesiredHeaderLabel(shadow, hostTrigger) {
        if (
            (shadow && (shadow.__qxWantsAccountWord || (shadow.host && shadow.host.dataset && shadow.host.dataset.qxWantsAccountWord === '1'))) ||
            (hostTrigger && hostTrigger.dataset && hostTrigger.dataset.qxWantsAccountWord === '1')
        ) {
            return 'LIVE ACCOUNT';
        }
        return isDesktopHeaderMode(shadow || hostTrigger) ? 'LIVE ACCOUNT' : 'LIVE';
    }

    let cachedSpritemapBase = '';
    function resolveSpritemapBase(svgEl) {
        try {
            const ownUse = svgEl && svgEl.querySelector ? svgEl.querySelector('use') : null;
            const ownHref = ownUse ? (ownUse.getAttribute('href') || ownUse.getAttribute('xlink:href') || '') : '';
            if (ownHref && ownHref.includes('spritemap')) {
                const base = ownHref.split('#')[0];
                if (base) { cachedSpritemapBase = base; return base; }
            }
            if (!cachedSpritemapBase) {
                const allUses = document.querySelectorAll('use');
                for (let i = 0; i < allUses.length; i++) {
                    const h = allUses[i].getAttribute('href') || allUses[i].getAttribute('xlink:href') || '';
                    if (h && h.includes('spritemap')) {
                        const base = h.split('#')[0];
                        if (base) { cachedSpritemapBase = base; break; }
                    }
                }
            }
        } catch (e) {}
        return cachedSpritemapBase || '/profile/images/spritemap.svg';
    }

    function isCaretOrUtilitySvg(svg) {
        if (!svg) return true;
        const cls = (svg.getAttribute('class') || '').toLowerCase();
        if (/chevron|arrow|caret|angle|triangle|down|up/i.test(cls)) return true;
        if (svg.closest && svg.closest('[class*="caret" i], [class*="arrow" i], [class*="chevron" i]')) return true;
        return false;
    }

    function hideExtraLevelSvg(svg) {
        if (!svg) return;
        svg.removeAttribute('data-qx-level-active');
        svg.setAttribute('data-qx-level-hidden', '1');
        if (svg.style) {
            if (svg.style.getPropertyValue('display') !== 'none') svg.style.setProperty('display', 'none', 'important');
            if (svg.style.getPropertyValue('visibility') !== 'hidden') svg.style.setProperty('visibility', 'hidden', 'important');
            if (svg.style.getPropertyValue('opacity') !== '0') svg.style.setProperty('opacity', '0', 'important');
            if (svg.style.getPropertyValue('width') !== '0px') svg.style.setProperty('width', '0px', 'important');
            if (svg.style.getPropertyValue('height') !== '0px') svg.style.setProperty('height', '0px', 'important');
        }
    }

    function setSvgSpriteUse(svgEl, iconId, widthPx) {
        if (!svgEl || !iconId) return;
        const base = resolveSpritemapBase(svgEl);
        const href = `${base}#${iconId}`;
        const hadAcademicBefore = Boolean(svgEl.classList && (svgEl.classList.contains('icon-academic') || /academic|paper/i.test(svgEl.getAttribute('class') || '')));
        const hadUseTag = Boolean(svgEl.querySelector('use'));
        const hadLevelClassBefore = Boolean(svgEl.classList && svgEl.classList.contains(iconId));
        if (svgEl.classList) {
            if (svgEl.classList.contains('icon-academic')) svgEl.classList.remove('icon-academic');
            ['icon-profile-level-standart', 'icon-profile-level-pro', 'icon-profile-level-vip'].forEach(c => {
                if (c !== iconId && svgEl.classList.contains(c)) svgEl.classList.remove(c);
            });
            if (!svgEl.classList.contains(iconId)) svgEl.classList.add(iconId);
        }
        svgEl.setAttribute('data-qx-level', iconId);
        svgEl.setAttribute('data-qx-level-active', '1');
        svgEl.removeAttribute('data-qx-level-hidden');
        svgEl.removeAttribute('data-qx-academic-hidden');
        if (svgEl.style) {
            svgEl.style.setProperty('display', 'inline-block', 'important');
            svgEl.style.setProperty('visibility', 'visible', 'important');
            svgEl.style.setProperty('opacity', '1', 'important');
            if (iconId === 'icon-profile-level-standart') {
                if (svgEl.style.getPropertyValue('color') === 'rgb(15, 175, 89)' || svgEl.style.getPropertyValue('color') === '#0faf59') {
                    svgEl.style.removeProperty('color');
                }
            }
        }
        if (widthPx) {
            svgEl.style.setProperty('width', `${widthPx}px`, 'important');
            svgEl.style.setProperty('height', `${widthPx}px`, 'important');
        }
        const hasInlinePaths = !hadUseTag && Boolean(svgEl.querySelector('path, g, circle, polygon, rect'));
        if (hasInlinePaths && hadLevelClassBefore && !hadAcademicBefore && svgEl.getAttribute('data-qx-replaced-inline') === '1') {
            return;
        }
        let useEl = svgEl.querySelector('use');
        const curHref = useEl ? (useEl.getAttribute('href') || useEl.getAttribute('xlink:href') || '') : '';
        if (!useEl || curHref !== href) {
            svgEl.innerHTML = `<use href="${href}" xlink:href="${href}"></use>`;
        }
    }

    function applyLevelSvgToContainer(container, levelId, allowShadowAppend) {
        if (!container) return;
        const targetCls = levelId || 'icon-profile-level-standart';
        const base = resolveSpritemapBase(container);
        const href = `${base}#${targetCls}`;

        if (allowShadowAppend) {
            // Inside <qx-usermenu-trigger> shadow root: keep ONLY ONE active level icon SVG and hide any duplicate/inactive level or academic SVGs
            const shadowScope = (container.nodeType === 11 ? container : (typeof container.getRootNode === 'function' ? container.getRootNode() : null));
            const searchScope = (shadowScope && shadowScope.nodeType === 11) ? shadowScope : container;
            searchScope.querySelectorAll('svg.qx-level-icon').forEach(el => {
                if (!el.classList.contains('icon') || el.parentNode === shadowScope) el.remove();
            });
            const allSvgs = [...searchScope.querySelectorAll('svg')].filter(s => !isCaretOrUtilitySvg(s));
            let targetSvg =
                allSvgs.find(s => s.parentNode !== shadowScope && s.classList.contains(targetCls) && !s.classList.contains('icon-academic')) ||
                allSvgs.find(s => s.parentNode !== shadowScope && /profile-level|qx-level/i.test(s.getAttribute('class') || '') && !s.classList.contains('icon-academic')) ||
                allSvgs.find(s => s.parentNode !== shadowScope && s.classList.contains('icon') && !s.classList.contains('icon-academic')) ||
                allSvgs.find(s => s.parentNode !== shadowScope) ||
                allSvgs.find(s => s.classList.contains(targetCls) && !s.classList.contains('icon-academic')) ||
                allSvgs[0] ||
                null;
            if (targetSvg) {
                setSvgSpriteUse(targetSvg, targetCls, 16);
                targetSvg.classList.add('icon');
                for (let i = 0; i < allSvgs.length; i++) {
                    const s = allSvgs[i];
                    if (s === targetSvg) continue;
                    if (s.hasAttribute('data-qx-level') && s.parentNode === shadowScope) {
                        s.remove();
                        continue;
                    }
                    const cls = s.getAttribute('class') || '';
                    const htm = s.innerHTML || '';
                    if (s.classList.contains('icon') || s.classList.contains('icon-academic') || /academic|profile-level|qx-level/i.test(cls) || s.hasAttribute('data-qx-level') || /academic|profile-level/i.test(htm)) {
                        hideExtraLevelSvg(s);
                    }
                }
            } else {
                const rootDiv = container.classList?.contains('root') ? container : searchScope.querySelector?.('.root');
                const hasMountedContent = Boolean(rootDiv || (searchScope.querySelector?.('.text, .balance, .name')));
                if (!hasMountedContent) return;
                const mountTarget = rootDiv || container;
                const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                icon.setAttribute('class', `icon ${targetCls}`);
                icon.setAttribute('viewBox', '0 0 24 24');
                icon.setAttribute('style', 'width: 16px; height: 16px; flex: 0 0 16px;');
                icon.setAttribute('data-qx-level', targetCls);
                icon.setAttribute('data-qx-level-active', '1');
                icon.innerHTML = `<use href="${href}" xlink:href="${href}"></use>`;
                if (mountTarget.firstChild) mountTarget.insertBefore(icon, mountTarget.firstChild);
                else mountTarget.appendChild(icon);
            }
            return;
        }

        // Light DOM header container (.v2KPX / .QE4Zb / .uoy2n)
        const activeShadowOrProxy = Boolean(
            document.querySelector('.qx-live-trigger-proxy') ||
            [...document.querySelectorAll('qx-usermenu-trigger')].some(t => !t.classList.contains('qx-proxied-trigger-hidden') && getAccessibleShadow(t))
        );
        const lightSvgs = [...container.querySelectorAll('svg')].filter(s => {
            if (isCaretOrUtilitySvg(s)) return false;
            const cls = s.getAttribute('class') || '';
            const htm = s.innerHTML || '';
            return s.classList.contains('icon-academic') || /academic|profile-level|qx-level/i.test(cls) || s.hasAttribute('data-qx-level') || /profile-level|icon-academic/i.test(htm);
        });
        if (lightSvgs.length > 0) {
            if (activeShadowOrProxy) {
                lightSvgs.forEach(hideExtraLevelSvg);
                return;
            }
            const targetLight =
                lightSvgs.find(s => s.classList.contains(targetCls) && !s.classList.contains('icon-academic')) ||
                lightSvgs.find(s => !s.classList.contains('icon-academic')) ||
                lightSvgs[0];
            setSvgSpriteUse(targetLight, targetCls, 16);
            for (let i = 0; i < lightSvgs.length; i++) {
                if (lightSvgs[i] !== targetLight) hideExtraLevelSvg(lightSvgs[i]);
            }
        }
    }

    function dedupeHeaderLevelIcons(balance) {
        try {
            const safeBal = (typeof balance === 'number' && Number.isFinite(balance))
                ? balance
                : ((typeof lastValidBalance === 'number' && Number.isFinite(lastValidBalance)) ? lastValidBalance : 0);
            const targetCls = getLevel(safeBal);
            const hasShadowOrProxy = Boolean(
                document.querySelector('.qx-live-trigger-proxy') ||
                [...document.querySelectorAll('qx-usermenu-trigger')].some(t => !t.classList.contains('qx-proxied-trigger-hidden') && getAccessibleShadow(t))
            );
            const seen = new Set();
            const lightLevelSvgs = [];
            document.querySelectorAll('header svg, .v2KPX svg, .QE4Zb svg, .uoy2n svg').forEach(svg => {
                if (!svg || seen.has(svg)) return;
                seen.add(svg);
                if (isCaretOrUtilitySvg(svg)) return;
                if (svg.closest('.qx-live-trigger-proxy, .grOBD, .p0Ijl, .VgpLl, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal')) return;
                if (isDropdownAccountNode(svg)) return;
                const parentCardTxt = svg.parentElement?.textContent || '';
                if (/profit|\+\s*\d+%/i.test(parentCardTxt) && !/\$\s*[\d,]+/.test(parentCardTxt)) return;
                const cls = svg.getAttribute('class') || '';
                const htm = svg.innerHTML || '';
                const isLevelCandidate = Boolean(
                    svg.classList.contains('icon-academic') ||
                    svg.classList.contains('qx-level-icon') ||
                    /academic|profile-level|qx-level/i.test(cls) ||
                    svg.hasAttribute('data-qx-level') ||
                    svg.hasAttribute('data-qx-level-active') ||
                    svg.hasAttribute('data-qx-replaced-inline') ||
                    /profile-level|icon-academic/i.test(htm)
                );
                if (isLevelCandidate) lightLevelSvgs.push(svg);
            });
            if (lightLevelSvgs.length === 0) return;
            if (hasShadowOrProxy) {
                lightLevelSvgs.forEach(hideExtraLevelSvg);
            } else {
                const keep =
                    lightLevelSvgs.find(s => s.classList.contains(targetCls) && !s.classList.contains('icon-academic')) ||
                    lightLevelSvgs.find(s => !s.classList.contains('icon-academic')) ||
                    lightLevelSvgs[0];
                setSvgSpriteUse(keep, targetCls, 16);
                lightLevelSvgs.forEach(s => {
                    if (s !== keep) hideExtraLevelSvg(s);
                });
            }
        } catch (e) {}
    }

    const trackedShadowRoots = new Set();
    const allCapturedShadows = new Set();
    const NON_TRIGGER_ROOT_TAGS = { BODY: 1, HTML: 1, MAIN: 1, NAV: 1, ASIDE: 1, FOOTER: 1, SECTION: 1 };
    function isPageRootTag(el) {
        if (!el || el.nodeType !== 1) return true;
        const tn = el.tagName || '';
        return Boolean(NON_TRIGGER_ROOT_TAGS[tn] || el.id === 'root' || el.id === 'app');
    }
    function recordCapturedShadowCandidate(sr) {
        if (!sr || sr.nodeType !== 11) return;
        const h = sr.host;
        if (h && isPageRootTag(h) && h.tagName !== 'HEADER') return;
        if (allCapturedShadows.size >= 48 && !allCapturedShadows.has(sr)) {
            const first = allCapturedShadows.values().next().value;
            if (first && !trackedShadowRoots.has(first)) allCapturedShadows.delete(first);
        }
        allCapturedShadows.add(sr);
    }
    function shadowLooksLikeAccountTrigger(sr) {
        if (!sr || sr.nodeType !== 11) return false;
        const h = sr.host;
        if (h && h.localName === 'qx-usermenu-trigger') return true;
        if (h && h.closest && h.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal')) return false;
        try {
            const txt = stripZeroWidth(sr.textContent || '').trim();
            if (!txt || txt.length > 260) return false;
            const hasLbl = /\b(?:demo|live)(?:\s+account)?\b/i.test(txt);
            const hasMoney = /[$€£₹৳]\s*[\d,]+|[\d,]+\s*[$€£₹৳]/.test(txt);
            if (hasLbl && hasMoney) return true;
            if (h && h.closest && h.closest('header, .header, [class*="header" i]')) {
                if (hasLbl || (hasMoney && Boolean(sr.querySelector?.('.name, .balance, [class*="balance" i], [class*="name" i]')))) return true;
            }
            if (sr.querySelector && sr.querySelector('qx-usermenu-trigger')) return true;
        } catch (e) {}
        return false;
    }
    let lastShadowDiscoveryAt = 0;
    function discoverHeaderUsermenuShadows(force) {
        const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
        if (!force && now - lastShadowDiscoveryAt < 350) return;
        lastShadowDiscoveryAt = now;
        try {
            for (const sr of allCapturedShadows) {
                if (!sr || trackedShadowRoots.has(sr)) continue;
                if (sr.host && sr.host.isConnected === false) {
                    allCapturedShadows.delete(sr);
                    continue;
                }
                if (shadowLooksLikeAccountTrigger(sr)) {
                    recordTrackedShadowRoot(sr, sr.host);
                    attachShadowObserver(sr);
                }
            }
            const hdrs = document.querySelectorAll('header, .header, [class*="header" i]');
            for (let hi = 0; hi < hdrs.length && hi < 4; hi++) {
                const hdr = hdrs[hi];
                if (!hdr || hdr.closest?.('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay')) continue;
                const hSr = hdr.shadowRoot || hdr.__zeroxShadowRoot;
                if (hSr) {
                    recordCapturedShadowCandidate(hSr);
                    if (!trackedShadowRoots.has(hSr) && shadowLooksLikeAccountTrigger(hSr)) {
                        recordTrackedShadowRoot(hSr, hdr);
                        attachShadowObserver(hSr);
                    }
                }
                const els = hdr.querySelectorAll('*');
                const cap = Math.min(els.length, 80);
                for (let ei = 0; ei < cap; ei++) {
                    const el = els[ei];
                    const sr = el && (el.shadowRoot || el.__zeroxShadowRoot || (window.__qxShadowMap && window.__qxShadowMap.get(el)));
                    if (!sr) continue;
                    recordCapturedShadowCandidate(sr);
                    if (!trackedShadowRoots.has(sr) && shadowLooksLikeAccountTrigger(sr)) {
                        recordTrackedShadowRoot(sr, el);
                        attachShadowObserver(sr);
                    }
                }
            }
        } catch (e) {}
    }
    function isHeaderTriggerOrAncestor(el) {
        if (!el || el.nodeType !== 1) return false;
        try {
            if (el.localName === 'qx-usermenu-trigger') return true;
            const tn = el.tagName || '';
            if (NON_TRIGGER_ROOT_TAGS[tn] || tn === 'HEADER') return false;
            if (el.id === 'root' || el.id === 'app') return false;
            if (el.closest && el.closest('qx-usermenu-trigger')) return true;
            if (el.childElementCount <= 4 && el.querySelector && el.querySelector('qx-usermenu-trigger')) return true;
            if (/^qx-.*(?:user|menu|account|balance|header|trigger)/i.test(el.localName || '')) return true;
            if (el.closest && el.closest('header, .header, [class*="header" i]')) {
                const sr = el.shadowRoot || el.__zeroxShadowRoot;
                if (sr && shadowLooksLikeAccountTrigger(sr)) return true;
            }
            if (typeof el.getRootNode === 'function') {
                const rn = el.getRootNode();
                if (rn && rn.nodeType === 11 && rn.host) {
                    if (rn.host.localName === 'qx-usermenu-trigger' || trackedShadowRoots.has(rn)) return true;
                    return isHeaderTriggerOrAncestor(rn.host);
                }
            }
        } catch (e) {}
        return false;
    }

    function recordTrackedShadowRoot(sr, hostEl) {
        if (!sr) return;
        trackedShadowRoots.add(sr);
        allCapturedShadows.add(sr);
        try {
            const h = hostEl || sr.host;
            if (h) {
                h.__zeroxShadowRoot = sr;
                if (!window.__qxShadowMap) window.__qxShadowMap = new WeakMap();
                window.__qxShadowMap.set(h, sr);
                if (pageWin) {
                    if (!pageWin.__qxShadowMap) pageWin.__qxShadowMap = new WeakMap();
                    pageWin.__qxShadowMap.set(h, sr);
                }
            }
            if (!h || h.localName === 'qx-usermenu-trigger' || shadowLooksLikeAccountTrigger(sr) || !window.__qxUsermenuShadow) {
                window.__qxUsermenuShadow = sr;
                if (pageWin && pageWin !== window) pageWin.__qxUsermenuShadow = sr;
            }
        } catch (e) {}
    }

    let lastShadowCaptureProbeAt = 0;
    function captureClosedShadowFromNode(el) {
        if (!el) return;
        try {
            if (el.nodeType === 11 && el.host && (el.host.localName === 'qx-usermenu-trigger' || isHeaderTriggerOrAncestor(el.host))) {
                recordTrackedShadowRoot(el, el.host);
                attachShadowObserver(el);
                return;
            }
            if (el.nodeType !== 1) return;
            if (el.shadowRoot && isHeaderTriggerOrAncestor(el)) {
                recordTrackedShadowRoot(el.shadowRoot, el);
                attachShadowObserver(el.shadowRoot);
            }
            const root = typeof el.getRootNode === 'function' ? el.getRootNode() : null;
            if (root && root.nodeType === 11 && root.host) {
                if (root.host.localName === 'qx-usermenu-trigger' || isHeaderTriggerOrAncestor(root.host)) {
                    recordTrackedShadowRoot(root, root.host);
                    attachShadowObserver(root);
                    return;
                }
            }
            if (el.localName !== 'qx-usermenu-trigger') {
                const now = Date.now();
                if (now - lastShadowCaptureProbeAt < 25) return;
                lastShadowCaptureProbeAt = now;
            }
        } catch (e) {}
    }

    function stripZeroWidth(str) {
        return typeof str === 'string' ? str.replace(/[\u200B-\u200D\uFEFF\u00AD\u2060]/g, '') : '';
    }

    function setWritingOwnLiveFlag(val) {
        try { window.__qxWritingOwnLive = !!val; } catch (e) {}
        try { if (pageWin && pageWin !== window) pageWin.__qxWritingOwnLive = !!val; } catch (e) {}
    }

    function applyLiveBadgeStyle(el, desktopHdr) {
        if (!el || el.nodeType !== 1 || el.localName === 'qx-usermenu-trigger' || el.tagName === 'HEADER') return;
        if (el.classList?.contains('balance') || el.getAttribute?.('data-qx-header-bal') === '1') return;
        if (el.getAttribute && el.getAttribute('data-qx-header-label') !== '1') {
            el.setAttribute('data-qx-header-label', '1');
        }
        if (el.classList) {
            if (el.classList.contains('demo')) el.classList.remove('demo');
            if (!el.classList.contains('live')) el.classList.add('live');
        }
        if (el.style) {
            const curClr = el.style.getPropertyValue('color');
            if (curClr !== 'rgb(15, 175, 89)' && curClr !== '#0faf59') {
                el.style.setProperty('color', '#0faf59', 'important');
            }
            if (el.style.getPropertyValue('font-weight') !== '700') el.style.setProperty('font-weight', '700', 'important');
            if (el.style.getPropertyValue('font-size') !== '10px') el.style.setProperty('font-size', '10px', 'important');
            if (el.style.getPropertyValue('letter-spacing') !== '0.03em') el.style.setProperty('letter-spacing', '0.03em', 'important');
            if (el.style.getPropertyValue('line-height') !== '1') el.style.setProperty('line-height', '1', 'important');
            if (desktopHdr === false && !el.getRootNode?.()?.host && el.closest?.('header, .v2KPX, .QE4Zb, .uoy2n')) {
                if (el.style.getPropertyValue('margin-right') !== '6px') el.style.setProperty('margin-right', '6px', 'important');
            }
        }
    }

    function replaceSplitDemoTextRuns(rootContainer, desiredLabel, inShadowOrTrigger) {
        if (!rootContainer) return;
        try {
            const rootSr = rootContainer.nodeType === 11 ? rootContainer : null;
            const hostTrig = rootSr ? rootSr.host : (rootContainer.localName === 'qx-usermenu-trigger' ? rootContainer : rootContainer.querySelector?.('qx-usermenu-trigger'));
            const desktopHdr = isDesktopHeaderMode(rootSr || hostTrig || rootContainer);
            const fallbackLabel = desiredLabel || getDesiredHeaderLabel(rootSr, hostTrig);

            const isSkippedEl = (pEl) => {
                if (!pEl || pEl.nodeType !== 1) return false;
                const tag = (pEl.tagName || '').toLowerCase();
                if (tag === 'style' || tag === 'script' || tag === 'noscript' || tag === 'svg' || tag === 'path' || tag === 'use') return true;
                if (pEl.classList?.contains('balance') || pEl.closest?.('.balance, [data-qx-header-bal], [data-qx-demo-balance], .qx-hide-orig-el, .qx-live-trigger-proxy')) return true;
                if (pEl.closest?.('.grOBD, .p0Ijl, [role="menu"], [role="menuitem"], [role="option"], [data-qx-account], li.RDtBn, li[class*="RdTBn"], #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal')) return true;
                if (!inShadowOrTrigger && isDropdownAccountNode(pEl)) return true;
                return false;
            };

            const tw = document.createTreeWalker(rootContainer, NodeFilter.SHOW_TEXT, null, false);
            const collected = [];
            let tn;
            while ((tn = tw.nextNode())) {
                const pEl = tn.parentElement;
                if (pEl && isSkippedEl(pEl)) continue;
                collected.push(tn);
            }

            const markDemoSeen = (hadAccountWord) => {
                if (hadAccountWord) {
                    if (rootSr) rootSr.__qxWantsAccountWord = true;
                    if (hostTrig && hostTrig.dataset) hostTrig.dataset.qxWantsAccountWord = '1';
                }
                if (hostTrig && hostTrig.dataset) {
                    hostTrig.dataset.qxSawDemoInShadow = '1';
                    hostTrig.dataset.qxRealAccount = 'demo';
                }
            };

            const parentGroups = new Map();
            for (let i = 0; i < collected.length; i++) {
                const node = collected[i];
                const rawVal = node.nodeValue || '';
                const clean = stripZeroWidth(rawVal).trim();
                const pEl = node.parentElement;
                if (pEl) {
                    let arr = parentGroups.get(pEl);
                    if (!arr) { arr = []; parentGroups.set(pEl, arr); }
                    arr.push(node);
                }
                if (!clean) continue;

                const isInNameOrTrigger = Boolean(inShadowOrTrigger || (pEl && pEl.closest?.('qx-usermenu-trigger, .name, [data-qx-header-label]')));
                if (/^demo(?:\s+account)?$/i.test(clean)) {
                    const hasAcct = /account/i.test(clean);
                    if (hasAcct && !inShadowOrTrigger && pEl && pEl.closest?.('li, [role="menuitem"], [role="option"]')) continue;
                    markDemoSeen(hasAcct);
                    const tgtLbl = hasAcct ? 'LIVE ACCOUNT' : fallbackLabel;
                    setWritingOwnLiveFlag(true);
                    try { node.nodeValue = tgtLbl; } finally { setWritingOwnLiveFlag(false); }
                    if (pEl && pEl !== hostTrig) applyLiveBadgeStyle(pEl, desktopHdr);
                } else if (isInNameOrTrigger && /^live(?:\s+account)?$/i.test(clean)) {
                    const hasAcct = /account/i.test(clean);
                    if (hasAcct) {
                        if (rootSr) rootSr.__qxWantsAccountWord = true;
                        if (hostTrig && hostTrig.dataset) hostTrig.dataset.qxWantsAccountWord = '1';
                    }
                    const tgtLbl = hasAcct ? 'LIVE ACCOUNT' : fallbackLabel;
                    if (clean !== tgtLbl || rawVal !== clean) {
                        setWritingOwnLiveFlag(true);
                        try { node.nodeValue = tgtLbl; } finally { setWritingOwnLiveFlag(false); }
                    }
                    if (pEl && pEl !== hostTrig) applyLiveBadgeStyle(pEl, desktopHdr);
                } else if (/\bdemo\b/i.test(clean) && (inShadowOrTrigger || (pEl && pEl.closest?.('header, qx-usermenu-trigger, .v2KPX, .QE4Zb, .uoy2n')))) {
                    if (!/^demo\s+account$/i.test(clean) || isInNameOrTrigger) {
                        const hasAcct = /\bdemo\s+account\b/i.test(clean);
                        markDemoSeen(hasAcct);
                        const replaced = stripZeroWidth(rawVal)
                            .replace(/\bDEMO\s+ACCOUNT\b/gi, 'LIVE ACCOUNT')
                            .replace(/\bDEMO\b/gi, fallbackLabel);
                        if (replaced !== rawVal) {
                            setWritingOwnLiveFlag(true);
                            try { node.nodeValue = replaced; } finally { setWritingOwnLiveFlag(false); }
                        }
                    }
                }
            }

            parentGroups.forEach((nodes, pEl) => {
                if (nodes.length < 2) return;
                const joined = stripZeroWidth(nodes.map(n => n.nodeValue || '').join('')).trim();
                if (/^demo(?:\s+account)?$/i.test(joined) || ((inShadowOrTrigger || pEl.closest?.('qx-usermenu-trigger, .name, [data-qx-header-label]')) && /^live(?:\s+account)?$/i.test(joined))) {
                    const hasAcct = /account/i.test(joined);
                    if (/demo/i.test(joined)) markDemoSeen(hasAcct);
                    const tgtLbl = hasAcct ? 'LIVE ACCOUNT' : fallbackLabel;
                    const firstNonEmpty = nodes.find(n => stripZeroWidth(n.nodeValue || '').trim() !== '') || nodes[0];
                    setWritingOwnLiveFlag(true);
                    try {
                        if (firstNonEmpty.nodeValue !== tgtLbl) firstNonEmpty.nodeValue = tgtLbl;
                        for (let k = 0; k < nodes.length; k++) {
                            if (nodes[k] !== firstNonEmpty && (nodes[k].nodeValue || '') !== '') {
                                nodes[k].nodeValue = '';
                            }
                        }
                    } finally { setWritingOwnLiveFlag(false); }
                    if (pEl !== hostTrig) applyLiveBadgeStyle(pEl, desktopHdr);
                }
            });

            if (typeof rootContainer.querySelectorAll === 'function') {
                rootContainer.querySelectorAll('.name, [data-qx-header-label], [class*="name" i], [class*="label" i], [class*="type" i]').forEach(el => {
                    if (isSkippedEl(el) || el.children.length === 0 || el.children.length > 16) return;
                    if (el.querySelector && el.querySelector('slot')) return;
                    const txt = stripZeroWidth(el.textContent || '').trim();
                    if (/^demo(?:\s+account)?$/i.test(txt)) {
                        const hasAcct = /account/i.test(txt);
                        markDemoSeen(hasAcct);
                        const tgtLbl = hasAcct ? 'LIVE ACCOUNT' : fallbackLabel;
                        safeSetNodeText(el, tgtLbl);
                        applyLiveBadgeStyle(el, desktopHdr);
                    }
                });
            }
        } catch (e) {}
    }

    const __qxPseudoCheckCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    function sanitizeHeaderPseudoAndAttrs(rootContainer, inShadowOrTrigger, visitedShadows) {
        if (!rootContainer) return;
        const seenSr = visitedShadows || new Set();
        try {
            const nowTs = performance.now();
            const els = [];
            if (rootContainer.nodeType === 11) {
                seenSr.add(rootContainer);
                if (rootContainer.host) els.push(rootContainer.host);
            }
            if (rootContainer.nodeType === 1) els.push(rootContainer);
            if (typeof rootContainer.querySelectorAll === 'function') {
                const sub = rootContainer.querySelectorAll('*');
                for (let i = 0; i < sub.length && i < 160; i++) els.push(sub[i]);
            }
            const attrKeys = ['data-label', 'data-type', 'data-mode', 'data-account', 'data-account-type', 'data-name', 'aria-label', 'title', 'label'];
            for (let i = 0; i < els.length; i++) {
                const el = els[i];
                if (!el || el.nodeType !== 1) continue;
                const tag = (el.tagName || '').toLowerCase();
                if (tag === 'style' || tag === 'script' || tag === 'path' || tag === 'use' || tag === 'circle' || tag === 'rect' || tag === 'polygon' || tag === 'defs' || tag === 'g') continue;
                if (el.closest?.('.grOBD, .p0Ijl, [role="menu"], [role="menuitem"], [role="option"], [data-qx-account], li.RDtBn, li[class*="RdTBn"], .qx-live-trigger-proxy, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay')) continue;
                if (!inShadowOrTrigger && isDropdownAccountNode(el)) continue;

                if (inShadowOrTrigger && tag !== 'svg' && !el.classList.contains('qx-pseudo-demo-hidden')) {
                    const clsNow = typeof el.className === 'string' ? el.className : '';
                    const cachedPseudo = __qxPseudoCheckCache ? __qxPseudoCheckCache.get(el) : null;
                    if (!cachedPseudo || cachedPseudo.cls !== clsNow || (nowTs - cachedPseudo.ts) >= 4000) {
                        if (__qxPseudoCheckCache) __qxPseudoCheckCache.set(el, { cls: clsNow, ts: nowTs });
                        try {
                            const bf = window.getComputedStyle(el, '::before');
                            const af = window.getComputedStyle(el, '::after');
                            const hasDemoPseudo = [bf, af].some(ps => {
                                if (!ps) return false;
                                const ct = (ps.content || '').replace(/['"]/g, '').replace(/[\s\u200b._-]+/g, '');
                                return /demo/i.test(ct);
                            });
                            if (hasDemoPseudo) {
                                el.classList.add('qx-pseudo-demo-hidden');
                            }
                        } catch (e) {}
                    }
                }

                if (el.hasAttributes && el.hasAttributes()) {
                    for (let a = 0; a < attrKeys.length; a++) {
                        const k = attrKeys[a];
                        const v = el.getAttribute?.(k);
                        if (v && /\bdemo\b/i.test(v)) {
                            const cleanV = stripZeroWidth(v).trim();
                            if (/^demo$/i.test(cleanV)) {
                                const nxt = v === 'demo' ? 'live' : (v === 'Demo' ? 'Live' : 'LIVE');
                                if (v !== nxt) el.setAttribute(k, nxt);
                            } else if (/^demo\s+account$/i.test(cleanV)) {
                                const nxt = v === v.toLowerCase() ? 'live account' : 'LIVE ACCOUNT';
                                if (v !== nxt) el.setAttribute(k, nxt);
                            }
                        }
                    }
                }

                if (el.shadowRoot && !seenSr.has(el.shadowRoot) && isHeaderTriggerOrAncestor(el)) {
                    seenSr.add(el.shadowRoot);
                    recordTrackedShadowRoot(el.shadowRoot, el);
                    attachShadowObserver(el.shadowRoot);
                }
            }
        } catch (e) {}
    }

    function safeSetNodeText(el, nextText) {
        if (!el) return;
        const rawCur = el.textContent || '';
        const cleanCur = stripZeroWidth(rawCur).trim();
        const hasZeroWidth = rawCur !== stripZeroWidth(rawCur);
        const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
        const allTextNodes = [];
        let tn;
        while ((tn = tw.nextNode())) allTextNodes.push(tn);
        const nonEmptyNodes = allTextNodes.filter(n => stripZeroWidth(n.nodeValue).trim() !== '');
        if (!hasZeroWidth && cleanCur === nextText && nonEmptyNodes.length <= 1 && !(el.querySelector && el.querySelector('slot'))) return;

        setWritingOwnLiveFlag(true);
        try {
            if (el.querySelector && el.querySelector('slot')) {
                el.querySelectorAll('slot').forEach(slotEl => {
                    try {
                        const assigned = typeof slotEl.assignedNodes === 'function' ? slotEl.assignedNodes({ flatten: true }) : [];
                        assigned.forEach(an => {
                            if (an.nodeType === 3) {
                                const at = stripZeroWidth(an.nodeValue).trim();
                                const wantAt = /account/i.test(at) ? 'LIVE ACCOUNT' : nextText;
                                if (/^(?:demo|live)(?:\s+account)?$/i.test(at) && at !== wantAt) {
                                    an.nodeValue = wantAt;
                                }
                            } else if (an.nodeType === 1) {
                                if (isDropdownAccountNode(an)) return;
                                const at = stripZeroWidth(an.textContent).trim();
                                const wantAt = /account/i.test(at) ? 'LIVE ACCOUNT' : nextText;
                                if (/^(?:demo|live)(?:\s+account)?$/i.test(at)) {
                                    if (at !== wantAt) safeSetNodeText(an, wantAt);
                                } else if (/\bdemo\b/i.test(at)) {
                                    replaceSplitDemoTextRuns(an, nextText, true);
                                    if (an.shadowRoot) sanitizeShadowRootNow(an.shadowRoot);
                                }
                            }
                        });
                        if (assigned.length === 0) {
                            replaceSplitDemoTextRuns(slotEl, nextText, true);
                        }
                    } catch (e) {}
                });
                if (allTextNodes.length > 0) {
                    replaceSplitDemoTextRuns(el, nextText, true);
                }
                return;
            }
            const targetTn = nonEmptyNodes[0] || allTextNodes[0];
            if (targetTn) {
                if (targetTn.nodeValue !== nextText) targetTn.nodeValue = nextText;
                for (let i = 0; i < allTextNodes.length; i++) {
                    if (allTextNodes[i] !== targetTn && stripZeroWidth(allTextNodes[i].nodeValue).trim() !== '') {
                        allTextNodes[i].nodeValue = '';
                    }
                }
            } else {
                el.textContent = nextText;
            }
        } finally {
            setWritingOwnLiveFlag(false);
        }
    }

    let __qxDropNodeCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    let __qxDropNodeCacheTs = 0;
    function isDropdownAccountNode(el) {
        if (!el || el.nodeType !== 1) return false;
        const nowDrop = Date.now();
        if (__qxDropNodeCache && nowDrop - __qxDropNodeCacheTs > 350) {
            __qxDropNodeCache = new WeakMap();
            __qxDropNodeCacheTs = nowDrop;
        }
        if (__qxDropNodeCache) {
            const hit = __qxDropNodeCache.get(el);
            if (hit !== undefined) return hit;
        }
        if (el.closest('.grOBD, .p0Ijl, [role="menu"], [role="menuitem"], [role="option"], [data-qx-account], li.RDtBn, li[class*="RdTBn"]')) {
            if (__qxDropNodeCache) __qxDropNodeCache.set(el, true);
            return true;
        }
        if (el.closest('qx-usermenu-trigger, .qx-live-trigger-proxy')) {
            if (__qxDropNodeCache) __qxDropNodeCache.set(el, false);
            return false;
        }
        let res = false;
        let cur = el;
        for (let step = 0; step < 6 && cur && cur !== document.body && cur !== document.documentElement; step++) {
            const tag = cur.tagName;
            if (cur.localName === 'qx-usermenu-trigger' || tag === 'HEADER' || tag === 'MAIN' || tag === 'NAV' || tag === 'FOOTER' || tag === 'SECTION' || tag === 'ARTICLE' || cur.id === 'root' || cur.id === 'app' || cur.classList?.contains('RyAkb')) break;
            if (cur.childElementCount > 40) break;
            if (cur.childElementCount > 0 && cur.childElementCount <= 12 && cur.querySelector && cur.querySelector('qx-usermenu-trigger, .v2KPX, .QE4Zb')) break;
            const t = cur.textContent || '';
            if (t.length <= 420) {
                if (tag === 'LI' && /\b(live|demo)\s+account\b/i.test(t)) { res = true; break; }
                if (/daily\s+limit|set\s+limit/i.test(t) || (/\blive\s+account\b/i.test(t) && /\bdemo\s+account\b/i.test(t))) {
                    res = true;
                    break;
                }
                if (cur.childElementCount > 0 && cur.childElementCount <= 20 && /(account|demo|live|limit|currency|usd|eur|\$)/i.test(t) && cur.querySelector && cur.querySelector('input[type="radio"], .RujZE, a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"]')) {
                    res = true;
                    break;
                }
            }
            cur = cur.parentElement;
        }
        if (__qxDropNodeCache) __qxDropNodeCache.set(el, res);
        return res;
    }

    function sanitizeTriggerLightDom(hostEl, desiredLabel, visitedShadows) {
        if (!hostEl) return;
        try {
            replaceSplitDemoTextRuns(hostEl, desiredLabel, true);
            sanitizeHeaderPseudoAndAttrs(hostEl, false, visitedShadows);
        } catch (e) {}
    }

    let __qxShadowSanitizing = false;
    function setGlobalShadowSanitizing(val) {
        __qxShadowSanitizing = !!val;
        try { window.__qxShadowSanitizing = !!val; } catch (e) {}
        try { if (pageWin && pageWin !== window) pageWin.__qxShadowSanitizing = !!val; } catch (e) {}
    }
    function isGlobalShadowSanitizing() {
        try {
            return Boolean(__qxShadowSanitizing || window.__qxShadowSanitizing || (pageWin && pageWin.__qxShadowSanitizing));
        } catch (e) {
            return __qxShadowSanitizing;
        }
    }
    window.__qxServerShadowActive = true;
    try { pageWin.__qxServerShadowActive = true; } catch (e) {}
    let lastObservedShadowBal = null;
    function sanitizeShadowRootNow(shadow, depth, visitedArg) {
        const curDepth = typeof depth === 'number' ? depth : 0;
        if (!shadow || curDepth > 4 || window.__qxExtPaused) return;
        const isRootCall = curDepth === 0;
        if (isRootCall && isGlobalShadowSanitizing()) return;
        const seenSrSet = visitedArg || new Set();
        if (seenSrSet.has(shadow)) return;
        seenSrSet.add(shadow);
        if (isRootCall) setGlobalShadowSanitizing(true);
        let shadowBalChanged = false;
        let parsedShadowBalVal = null;
        try {
            const nameSelector = '.root .text .name, .text .name, .name, div[class*="name"], span[class*="name"]';
            shadow.querySelectorAll(nameSelector).forEach(nameDiv => {
                if (nameDiv.classList?.contains('balance')) return;
                const rawNameTxt = stripZeroWidth(nameDiv.textContent).trim();
                if (/account/i.test(rawNameTxt)) {
                    shadow.__qxWantsAccountWord = true;
                    if (shadow.host && shadow.host.dataset) shadow.host.dataset.qxWantsAccountWord = '1';
                }
            });
            const desktopHdr = isDesktopHeaderMode(shadow);
            const desiredLabel = getDesiredHeaderLabel(shadow);
            const desiredStyle = `
                svg.icon-academic, svg[class*="academic" i], use[href*="icon-academic"], use[xlink\\:href*="icon-academic"], svg[data-qx-level-hidden="1"] {
                    display: none !important; width: 0 !important; height: 0 !important; opacity: 0 !important; visibility: hidden !important; pointer-events: none !important;
                }
                svg[data-qx-level-active="1"], :host .root svg.icon:not(.icon-academic):not([data-qx-level-hidden="1"]), .root svg.icon:not(.icon-academic):not([data-qx-level-hidden="1"]) {
                    display: inline-block !important; visibility: visible !important; opacity: 1 !important;
                    width: ${desktopHdr ? '16px' : '15px'} !important; height: ${desktopHdr ? '16px' : '15px'} !important;
                    margin: 0 !important; flex-shrink: 0 !important;
                }
                :host .root, .root {
                    display: inline-flex !important; align-items: center !important;
                    gap: 7px !important;
                }
                :host .root .text, .root .text, :host .text, .text {
                    display: inline-flex !important;
                    flex-direction: ${desktopHdr ? 'column' : 'row'} !important;
                    align-items: ${desktopHdr ? 'flex-start' : 'center'} !important;
                    gap: ${desktopHdr ? '1px' : '7px'} !important;
                }
                :host .root .text .name, .root .text .name, :host .text .name, .text .name {
                    color: #0faf59 !important; font-weight: 700 !important;
                    font-size: 10px !important;
                    line-height: 1 !important; text-transform: uppercase !important;
                    white-space: nowrap !important; letter-spacing: 0.03em !important;
                    margin: 0 !important;
                }
                .qx-pseudo-demo-hidden::before, .qx-pseudo-demo-hidden::after {
                    display: none !important; content: none !important; opacity: 0 !important; visibility: hidden !important;
                }
                :host .root .text .balance, .root .text .balance, :host .text .balance, .text .balance, :host .root .balance, :host .root .balance *, .root .balance, .root .balance *, .balance, .balance *, [data-qx-shadow-bal="1"] {
                    font-size: ${desktopHdr ? '13px' : '12.5px'} !important;
                    font-weight: 600 !important;
                    line-height: 1.15 !important;
                    letter-spacing: normal !important;
                    white-space: nowrap !important;
                    margin: 0 !important;
                }
            `;
            let st = shadow.querySelector('#qx-shadow-anti-demo');
            const normCss = (s) => (s || '').replace(/\s+/g, '');
            if (!st) {
                st = document.createElement('style');
                st.id = 'qx-shadow-anti-demo';
                st.textContent = desiredStyle;
                (Node.prototype.__qxOrigAppendChild || Node.prototype.appendChild).call(shadow, st);
            } else {
                if (normCss(st.textContent) !== normCss(desiredStyle)) st.textContent = desiredStyle;
                if (!st.parentNode) {
                    (Node.prototype.__qxOrigAppendChild || Node.prototype.appendChild).call(shadow, st);
                }
            }

            let balEl = shadow.querySelector('.balance, .text .balance, [class*="balance"]');
            if (!balEl) {
                const candShadowEls = [...shadow.querySelectorAll('div, span, b, strong')];
                balEl = candShadowEls.find(el => el.children.length === 0 && !el.classList?.contains('name') && /\$\s*[\d,]+(?:\.\d+)?/.test(el.textContent || '')) || null;
            }
            const rawBalTxt = balEl?.textContent || '';
            const balMatch = rawBalTxt.match(/\$\s*([\d,]+(?:\.\d+)?)/);
            const parsedBal = balMatch ? parseFloat(balMatch[1].replace(/,/g, '')) : null;
            if (parsedBal !== null && Number.isFinite(parsedBal)) {
                lastValidBalance = parsedBal;
                parsedShadowBalVal = parsedBal;
                if (lastObservedShadowBal !== null && parsedBal !== lastObservedShadowBal) {
                    shadowBalChanged = true;
                }
                lastObservedShadowBal = parsedBal;
            }
            const shadowBal = parsedBal !== null ? parsedBal : (typeof lastValidBalance === 'number' ? lastValidBalance : 0);
            const targetLevelId = getLevel(shadowBal);
            applyLevelSvgToContainer(shadow.querySelector('.root') || shadow, targetLevelId, true);

            const rootRow = shadow.querySelector('.root');
            if (rootRow && rootRow.style.getPropertyValue('gap') !== '7px') {
                rootRow.style.setProperty('gap', '7px', 'important');
            }
            const textWrap = shadow.querySelector('.root .text, .text');
            if (textWrap) {
                const wantGap = desktopHdr ? '1px' : '7px';
                if (textWrap.style.getPropertyValue('gap') !== wantGap) {
                    textWrap.style.setProperty('gap', wantGap, 'important');
                }
            }

            shadow.querySelectorAll(nameSelector).forEach(nameDiv => {
                if (nameDiv.classList?.contains('balance')) return;
                const txt = stripZeroWidth(nameDiv.textContent).trim();
                const isExplicitName = Boolean(nameDiv.classList?.contains('name'));
                if (/^(demo|live)(\s+account)?$/i.test(txt) || (isExplicitName && nameDiv.querySelector('slot'))) {
                    if (/demo/i.test(txt) && shadow.host && shadow.host.dataset) {
                        shadow.host.dataset.qxSawDemoInShadow = '1';
                        shadow.host.dataset.qxRealAccount = 'demo';
                    }
                    if (txt !== desiredLabel || (isExplicitName && nameDiv.querySelector('slot'))) {
                        safeSetNodeText(nameDiv, desiredLabel);
                    }
                    applyLiveBadgeStyle(nameDiv, desktopHdr);
                }
            });
            const tgtBalFs = desktopHdr ? '13px' : '12.5px';
            if (balEl && !balEl.classList?.contains('name')) {
                if (balEl.getAttribute('data-qx-shadow-bal') !== '1') balEl.setAttribute('data-qx-shadow-bal', '1');
                if (balEl.style.getPropertyValue('font-size') !== tgtBalFs) {
                    balEl.style.setProperty('font-size', tgtBalFs, 'important');
                }
                if (balEl.style.getPropertyValue('font-weight') !== '600') {
                    balEl.style.setProperty('font-weight', '600', 'important');
                }
                if (balEl.style.getPropertyValue('line-height') !== '1.15') {
                    balEl.style.setProperty('line-height', '1.15', 'important');
                }
            }
            shadow.querySelectorAll('.balance *, .text div:not(.name), .text span:not(.name)').forEach(el => {
                if (el === balEl || el.classList?.contains('name') || el.children.length > 0) return;
                if (/\$\s*[\d,]+/.test(el.textContent || '')) {
                    el.setAttribute('data-qx-shadow-bal', '1');
                    el.style.setProperty('font-size', tgtBalFs, 'important');
                    el.style.setProperty('font-weight', '600', 'important');
                }
            });
            replaceSplitDemoTextRuns(shadow, desiredLabel, true);
            sanitizeHeaderPseudoAndAttrs(shadow, true, seenSrSet);
            if (curDepth < 4 && typeof shadow.querySelectorAll === 'function') {
                const nestedEls = shadow.querySelectorAll('*');
                const maxNestedScan = Math.min(nestedEls.length, 64);
                for (let ni = 0; ni < maxNestedScan; ni++) {
                    const nEl = nestedEls[ni];
                    const nSr = nEl && typeof getAccessibleShadow === 'function' ? getAccessibleShadow(nEl) : (nEl && nEl.shadowRoot);
                    if (nSr && !seenSrSet.has(nSr)) {
                        sanitizeShadowRootNow(nSr, curDepth + 1, seenSrSet);
                    }
                }
            }
            if (isRootCall && shadow.host) {
                sanitizeTriggerLightDom(shadow.host, desiredLabel, seenSrSet);
            }
        } catch (e) {}
        finally {
            try { shadow.__qxShadowObs?.takeRecords?.(); } catch (e) {}
            try { shadow.__qxEarlyStyleObsRef?.takeRecords?.(); } catch (e) {}
            if (isRootCall) {
                try { window.qxLiveObserver?.takeRecords?.(); } catch (e) {}
                setGlobalShadowSanitizing(false);
            }
        }
        if (shadowBalChanged && parsedShadowBalVal !== null) {
            queueMicrotask(() => {
                try {
                    if (!window.__qxExtPaused && !qxIsFixing) {
                        trackBalanceDeltaForRealTrades(parsedShadowBalVal);
                        dedupeHeaderLevelIcons(parsedShadowBalVal);
                        const proxyLbl = shadow.host?.parentElement?.querySelector?.('.qx-live-trigger-proxy-bal');
                        if (proxyLbl) proxyLbl.textContent = formatUsd(parsedShadowBalVal);
                    }
                } catch (e) {}
            });
            if (window.__qxShadowBalSyncTimer1) clearTimeout(window.__qxShadowBalSyncTimer1);
            if (window.__qxShadowBalSyncTimer2) clearTimeout(window.__qxShadowBalSyncTimer2);
            window.__qxShadowBalSyncTimer1 = setTimeout(() => {
                try {
                    if (!window.__qxExtPaused && !qxIsFixing && document.body) {
                        const bNow = getBalance() ?? parsedShadowBalVal;
                        if (document.querySelector('.p0Ijl, .grOBD, .VgpLl') && typeof fixDropdownLevelCard === 'function') {
                            fixDropdownLevelCard(bNow);
                        }
                        if (typeof fixLeaderboardUI === 'function' && (cachedLeaderboardCard?.isConnected || document.querySelector('[class*="leader" i]'))) {
                            fixLeaderboardUI(bNow, false);
                        }
                    }
                } catch (e) {}
            }, 180);
        }
    }

    function attachShadowObserver(shadow) {
        if (!shadow) return;
        if (shadow.__qxShadowObserved) return;
        shadow.__qxShadowObserved = true;
        recordTrackedShadowRoot(shadow, shadow.host);
        sanitizeShadowRootNow(shadow);
        queueMicrotask(() => {
            try { if (!window.__qxExtPaused) dedupeHeaderLevelIcons(lastValidBalance); } catch (e) {}
        });
        try {
            let pendingTimer = null;
            let burstCount = 0;
            let burstWindowStart = 0;
            let cooldownUntil = 0;
            const obs = new MutationObserver((mutations) => {
                if (window.__qxExtPaused || isGlobalShadowSanitizing()) return;
                const nowMs = Date.now();
                if (nowMs < cooldownUntil) return;
                let hasRealMut = false;
                for (let i = 0; i < mutations.length && i < 40; i++) {
                    const mt = mutations[i].target;
                    const mel = mt && mt.nodeType === 1 ? mt : mt?.parentElement;
                    if (mel && mel.id === 'qx-shadow-anti-demo') continue;
                    hasRealMut = true;
                    break;
                }
                if (!hasRealMut) return;
                if (nowMs - burstWindowStart > 600) {
                    burstWindowStart = nowMs;
                    burstCount = 1;
                } else {
                    burstCount++;
                    if (burstCount > 12) {
                        cooldownUntil = nowMs + 1000;
                        try { obs.takeRecords(); } catch (e) {}
                        return;
                    }
                }
                if (pendingTimer) return;
                pendingTimer = setTimeout(() => {
                    pendingTimer = null;
                    try {
                        if (!window.__qxExtPaused && !isGlobalShadowSanitizing()) sanitizeShadowRootNow(shadow);
                        try { obs.takeRecords(); } catch (e) {}
                    } catch (e) {}
                }, 40);
            });
            shadow.__qxShadowObs = obs;
            obs.observe(shadow, {
                childList: true,
                subtree: true,
                characterData: true,
                attributes: true,
                attributeFilter: ['class', 'data-type', 'data-label', 'data-mode', 'data-account', 'data-account-type', 'aria-label', 'title', 'label']
            });
        } catch (e) {}
    }

    (function earlyShadowPatch() {
        try {
            const onShadowCap = function (sr, host) {
                if (sr && !window.__qxExtPaused) {
                    recordTrackedShadowRoot(sr, host || sr.host);
                    attachShadowObserver(sr);
                }
            };
            window.__qxOnUsermenuShadowCaptured = onShadowCap;
            try { if (pageWin) pageWin.__qxOnUsermenuShadowCaptured = onShadowCap; } catch (e) {}

            const patchShadowWinHooks = function (wObj) {
                if (!wObj) return;
                try {
                    if (wObj.Element && wObj.Element.prototype && !wObj.Element.prototype.__zeroxOrigAttach) {
                        wObj.Element.prototype.__zeroxOrigAttach = wObj.Element.prototype.attachShadow;
                        wObj.Element.prototype.attachShadow = function (init) {
                            const shadow = wObj.Element.prototype.__zeroxOrigAttach.call(this, Object.assign({}, init || {}, { mode: 'open' }));
                            this.__zeroxShadowRoot = shadow;
                            recordCapturedShadowCandidate(shadow);
                            if (this.localName === 'qx-usermenu-trigger' || isHeaderTriggerOrAncestor(this)) {
                                onShadowCap(shadow, this);
                            } else if (!isPageRootTag(this)) {
                                setTimeout(() => {
                                    if (!window.__qxExtPaused && !trackedShadowRoots.has(shadow) && shadowLooksLikeAccountTrigger(shadow)) {
                                        onShadowCap(shadow, this);
                                    }
                                }, 60);
                            }
                            return shadow;
                        };
                    }
                    if (wObj.Node && wObj.Node.prototype && !wObj.Node.prototype.__zeroxServerShadowInsertHooked) {
                        wObj.Node.prototype.__zeroxServerShadowInsertHooked = true;
                        const scheduleShadowSync = (sr, hostEl) => {
                            if (!sr || window.__qxExtPaused || sr.__qxPendingAppendSync) return;
                            sr.__qxPendingAppendSync = true;
                            onShadowCap(sr, hostEl);
                            setTimeout(() => {
                                sr.__qxPendingAppendSync = false;
                                if (!window.__qxExtPaused && !isGlobalShadowSanitizing()) sanitizeShadowRootNow(sr);
                            }, 0);
                        };
                        const checkAndSyncShadowHost = (targetNode) => {
                            if (!targetNode || window.__qxExtPaused || isGlobalShadowSanitizing()) return;
                            const nt = targetNode.nodeType;
                            if (nt === 11) {
                                const h = targetNode.host;
                                if (h && (h.localName === 'qx-usermenu-trigger' || trackedShadowRoots.has(targetNode))) {
                                    scheduleShadowSync(targetNode, h);
                                }
                                return;
                            }
                            if (nt !== 1) return;
                            if (targetNode.localName === 'qx-usermenu-trigger') {
                                captureClosedShadowFromNode(targetNode);
                                const s = targetNode.shadowRoot || (typeof getAccessibleShadow === 'function' ? getAccessibleShadow(targetNode) : null);
                                if (s) scheduleShadowSync(s, targetNode);
                                return;
                            }
                            if (targetNode.childElementCount > 0 && (targetNode.tagName === 'HEADER' || !window.__qxUsermenuShadow)) {
                                if (targetNode.querySelector?.('qx-usermenu-trigger')) {
                                    captureClosedShadowFromNode(targetNode);
                                    const s = targetNode.shadowRoot || (typeof getAccessibleShadow === 'function' ? getAccessibleShadow(targetNode) : null);
                                    if (s) scheduleShadowSync(s, targetNode);
                                }
                            }
                        };
                        const origApp = wObj.Node.prototype.appendChild;
                        if (typeof origApp === 'function') {
                            wObj.Node.prototype.appendChild = function () {
                                const r = origApp.apply(this, arguments);
                                if (window.__qxExtPaused || isGlobalShadowSanitizing()) return r;
                                const arg0 = arguments[0];
                                if (arg0 && (arg0.id === 'qx-shadow-anti-demo' || arg0.nodeType === 3 || arg0.nodeType === 8)) return r;
                                const aTag = arg0 && arg0.nodeType === 1 ? arg0.localName : '';
                                if (aTag === 'style' || aTag === 'svg' || aTag === 'path' || aTag === 'use') return r;
                                if (this.localName === 'qx-usermenu-trigger' || (this.nodeType === 11 && (trackedShadowRoots.has(this) || (this.host && this.host.localName === 'qx-usermenu-trigger')))) {
                                    checkAndSyncShadowHost(this);
                                }
                                if (arg0) {
                                    const aNt = arg0.nodeType;
                                    if (aNt === 11 || (aNt === 1 && (aTag === 'qx-usermenu-trigger' || (!window.__qxUsermenuShadow && aTag === 'header')))) {
                                        checkAndSyncShadowHost(arg0);
                                    }
                                }
                                return r;
                            };
                        }
                        const origIns = wObj.Node.prototype.insertBefore;
                        if (typeof origIns === 'function') {
                            wObj.Node.prototype.insertBefore = function () {
                                const r = origIns.apply(this, arguments);
                                if (window.__qxExtPaused || isGlobalShadowSanitizing()) return r;
                                const arg0 = arguments[0];
                                if (arg0 && (arg0.id === 'qx-shadow-anti-demo' || arg0.nodeType === 3 || arg0.nodeType === 8)) return r;
                                const aTag = arg0 && arg0.nodeType === 1 ? arg0.localName : '';
                                if (aTag === 'style' || aTag === 'svg' || aTag === 'path' || aTag === 'use') return r;
                                if (this.localName === 'qx-usermenu-trigger' || (this.nodeType === 11 && (trackedShadowRoots.has(this) || (this.host && this.host.localName === 'qx-usermenu-trigger')))) {
                                    checkAndSyncShadowHost(this);
                                }
                                if (arg0) {
                                    const aNt = arg0.nodeType;
                                    if (aNt === 11 || (aNt === 1 && (aTag === 'qx-usermenu-trigger' || (!window.__qxUsermenuShadow && aTag === 'header')))) {
                                        checkAndSyncShadowHost(arg0);
                                    }
                                }
                                return r;
                            };
                        }
                    }
                    if (wObj.Document && wObj.Document.prototype && !wObj.Document.prototype.__qxServerImportPatched) {
                        wObj.Document.prototype.__qxServerImportPatched = true;
                        const origImport = wObj.Document.prototype.importNode;
                        if (typeof origImport === 'function') {
                            wObj.Document.prototype.importNode = function (node, deep) {
                                const res = origImport.apply(this, arguments);
                                if (!window.__qxExtPaused && !window.__qxWritingOwnLive && !(pageWin && pageWin.__qxWritingOwnLive) && res && (res.nodeType === 1 || res.nodeType === 11)) {
                                    try {
                                        if (res.childElementCount <= 80 && res.querySelectorAll && res.querySelector('svg.icon-academic, .name.demo, use[href*="icon-academic"], use[xlink\\:href*="icon-academic"]')) {
                                            const tierId = typeof getLevel === 'function' ? getLevel(typeof lastValidBalance === 'number' ? lastValidBalance : 0) : 'icon-profile-level-standart';
                                            res.querySelectorAll('svg.icon-academic').forEach(s => setSvgSpriteUse(s, tierId, 16));
                                            res.querySelectorAll('use[href*="icon-academic"], use[xlink\\:href*="icon-academic"]').forEach(u => {
                                                const h = getUseHref(u).replace(/icon-academic/g, tierId);
                                                if (h) {
                                                    u.setAttribute('href', h);
                                                    u.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', h);
                                                }
                                            });
                                        }
                                        const resTxt = res.textContent || '';
                                        if (resTxt && (resTxt.indexOf('d') !== -1 || resTxt.indexOf('D') !== -1) && /demo/i.test(resTxt)) {
                                            const impLbl = typeof getDesiredHeaderLabel === 'function' ? getDesiredHeaderLabel(null) : 'LIVE';
                                            const twImp = document.createTreeWalker(res, NodeFilter.SHOW_TEXT, null, false);
                                            let tnImp;
                                            while ((tnImp = twImp.nextNode())) {
                                                const pEl = tnImp.parentElement;
                                                if (pEl && pEl.closest && pEl.closest('.grOBD, .p0Ijl, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay')) continue;
                                                const ct = stripZeroWidth(tnImp.nodeValue).trim();
                                                if (/^demo$/i.test(ct)) {
                                                    tnImp.nodeValue = impLbl;
                                                    if (pEl && pEl.classList) { pEl.classList.remove('demo'); pEl.classList.add('live'); }
                                                } else if (/^DEMO\s+ACCOUNT$/i.test(ct) && !(pEl && pEl.closest && pEl.closest('li'))) {
                                                    tnImp.nodeValue = 'LIVE ACCOUNT';
                                                    if (pEl && pEl.classList) { pEl.classList.remove('demo'); pEl.classList.add('live'); }
                                                }
                                            }
                                        }
                                    } catch (e) {}
                                }
                                return res;
                            };
                        }
                    }
                } catch (e) {}
            };
            patchShadowWinHooks(window);
            if (pageWin && pageWin !== window) patchShadowWinHooks(pageWin);

            document.querySelectorAll('qx-usermenu-trigger').forEach(trig => {
                const sr = getAccessibleShadow(trig);
                if (sr) onShadowCap(sr, trig);
            });
            if (window.__qxUsermenuShadow) onShadowCap(window.__qxUsermenuShadow);
            if (pageWin && pageWin.__qxUsermenuShadow) onShadowCap(pageWin.__qxUsermenuShadow);
        } catch (e) {}
    })();

    // --- 2. EARLY UNIVERSAL BACKGROUND DEMO WATERMARK INTERCEPTOR (Canvas2D + Vector Glyph + Path2D + OffscreenCanvas + WebGL + SVG Image) ---
    (function earlyPatch() {
        try {
            if (window.__qxEarlyWatermarkPatchedV4) return;
            window.__qxEarlyWatermarkPatchedV4 = true;

            const __qxFontPxCache = new Map();
            function parseCanvasFontPx(fontStr) {
                if (typeof fontStr !== 'string' || !fontStr) return 0;
                const cached = __qxFontPxCache.get(fontStr);
                if (cached !== undefined) return cached;
                let res = 0;
                const mPx = fontStr.match(/(\d+(?:\.\d+)?)\s*px/i);
                if (mPx) res = parseFloat(mPx[1]);
                else {
                    const mRem = fontStr.match(/(\d+(?:\.\d+)?)\s*(?:rem|em)\b/i);
                    if (mRem) res = parseFloat(mRem[1]) * 16;
                    else {
                        const mPt = fontStr.match(/(\d+(?:\.\d+)?)\s*pt\b/i);
                        if (mPt) res = parseFloat(mPt[1]) * 1.3333;
                        else {
                            const mVw = fontStr.match(/(\d+(?:\.\d+)?)\s*vw\b/i);
                            if (mVw && typeof window !== 'undefined' && window.innerWidth) res = (parseFloat(mVw[1]) / 100) * window.innerWidth;
                            else {
                                const mVh = fontStr.match(/(\d+(?:\.\d+)?)\s*vh\b/i);
                                if (mVh && typeof window !== 'undefined' && window.innerHeight) res = (parseFloat(mVh[1]) / 100) * window.innerHeight;
                            }
                        }
                    }
                }
                if (__qxFontPxCache.size >= 128) __qxFontPxCache.clear();
                __qxFontPxCache.set(fontStr, res);
                return res;
            }

            function getCanvasVisualScale(ctx) {
                try {
                    if (ctx && typeof ctx.getTransform === 'function') {
                        const m = ctx.getTransform();
                        if (m) {
                            const sx = Math.hypot(m.a || 0, m.b || 0);
                            const sy = Math.hypot(m.c || 0, m.d || 0);
                            const dpr = (typeof window !== 'undefined' && window.devicePixelRatio > 0) ? window.devicePixelRatio : 1;
                            const s = Math.max(sx, sy);
                            if (s > 0) return Math.max(1, s / dpr);
                        }
                    }
                } catch (e) {}
                return 1;
            }

            const __qxColorRgbaCache = new Map();
            function parseCanvasColorRgba(styleVal) {
                if (typeof styleVal !== 'string' || !styleVal) return null;
                const cached = __qxColorRgbaCache.get(styleVal);
                if (cached !== undefined) return cached;
                let parsed = null;
                const s = styleVal.trim().toLowerCase();
                if (s.startsWith('rgba(') || s.startsWith('rgb(')) {
                    const inner = s.slice(s.indexOf('(') + 1, s.lastIndexOf(')'));
                    if (inner.includes('/')) {
                        const [lhs, rhs] = inner.split('/');
                        const nums = lhs.trim().split(/[\s,]+/).map(Number);
                        const rawA = (rhs || '').trim();
                        const a = rawA.endsWith('%') ? (parseFloat(rawA) / 100) : parseFloat(rawA);
                        if (nums.length >= 3 && nums.slice(0, 3).every(Number.isFinite) && Number.isFinite(a)) {
                            parsed = { r: nums[0], g: nums[1], b: nums[2], a };
                        }
                    } else {
                        const parts = inner.split(',').map(p => parseFloat(p.trim()));
                        if (parts.length >= 3 && parts.slice(0, 3).every(Number.isFinite)) {
                            const a = parts.length >= 4 && Number.isFinite(parts[3]) ? parts[3] : 1;
                            parsed = { r: parts[0], g: parts[1], b: parts[2], a };
                        }
                    }
                } else if (s.startsWith('hsla(') || (s.startsWith('hsl(') && s.includes('/'))) {
                    let a = 1;
                    if (s.includes('/')) {
                        const rawA = s.slice(s.indexOf('/') + 1, s.lastIndexOf(')')).trim();
                        a = rawA.endsWith('%') ? (parseFloat(rawA) / 100) : parseFloat(rawA);
                    } else {
                        const parts = s.slice(s.indexOf('(') + 1, s.lastIndexOf(')')).split(',');
                        if (parts.length >= 4) a = parseFloat(parts[3]);
                    }
                    if (Number.isFinite(a)) parsed = { r: 128, g: 128, b: 128, a };
                } else if (/^#[0-9a-f]{8}$/i.test(s)) {
                    parsed = {
                        r: parseInt(s.slice(1, 3), 16),
                        g: parseInt(s.slice(3, 5), 16),
                        b: parseInt(s.slice(5, 7), 16),
                        a: parseInt(s.slice(7, 9), 16) / 255
                    };
                } else if (/^#[0-9a-f]{6}$/i.test(s)) {
                    parsed = {
                        r: parseInt(s.slice(1, 3), 16),
                        g: parseInt(s.slice(3, 5), 16),
                        b: parseInt(s.slice(5, 7), 16),
                        a: 1
                    };
                } else if (/^#[0-9a-f]{4}$/i.test(s)) {
                    parsed = {
                        r: parseInt(s[1] + s[1], 16),
                        g: parseInt(s[2] + s[2], 16),
                        b: parseInt(s[3] + s[3], 16),
                        a: parseInt(s[4] + s[4], 16) / 255
                    };
                } else if (/^#[0-9a-f]{3}$/i.test(s)) {
                    parsed = {
                        r: parseInt(s[1] + s[1], 16),
                        g: parseInt(s[2] + s[2], 16),
                        b: parseInt(s[3] + s[3], 16),
                        a: 1
                    };
                }
                if (__qxColorRgbaCache.size >= 256) __qxColorRgbaCache.clear();
                __qxColorRgbaCache.set(styleVal, parsed);
                return parsed;
            }

            function isLowAlphaCanvasStyle(styleVal, maxAlpha) {
                const parsed = parseCanvasColorRgba(styleVal);
                if (!parsed) return false;
                const limit = maxAlpha || 0.42;
                return Number.isFinite(parsed.a) && parsed.a > 0 && parsed.a <= limit;
            }

            function isMutedWatermarkSlateStyle(styleVal) {
                const p = parseCanvasColorRgba(styleVal);
                if (!p) return false;
                if (p.a > 0 && p.a <= 0.42) return true;
                const mx = Math.max(p.r, p.g, p.b);
                const mn = Math.min(p.r, p.g, p.b);
                return (mx - mn <= 36) && mx >= 16 && mx <= 105;
            }

            function resetPathTrack(obj) {
                obj._qxCurveOps = 0;
                obj._qxLineOps = 0;
                obj._qxRectOps = 0;
                obj._qxMinX = Infinity;
                obj._qxMaxX = -Infinity;
                obj._qxMinY = Infinity;
                obj._qxMaxY = -Infinity;
            }

            function expandPathBounds(obj, x, y) {
                if (typeof x === 'number' && Number.isFinite(x)) {
                    if (x < obj._qxMinX) obj._qxMinX = x;
                    if (x > obj._qxMaxX) obj._qxMaxX = x;
                }
                if (typeof y === 'number' && Number.isFinite(y)) {
                    if (y < obj._qxMinY) obj._qxMinY = y;
                    if (y > obj._qxMaxY) obj._qxMaxY = y;
                }
            }

            function initPathTrackFromSvgStr(p2d, dStr) {
                resetPathTrack(p2d);
                if (typeof dStr !== 'string') return;
                const curves = dStr.match(/[CcQqSsTtAa]/g);
                const lines = dStr.match(/[MmLlHhVv]/g);
                p2d._qxCurveOps = curves ? curves.length : 0;
                p2d._qxLineOps = lines ? lines.length : 0;
                if (p2d._qxCurveOps >= 1 || p2d._qxLineOps >= 7) {
                    p2d._qxMinX = 0; p2d._qxMaxX = 120;
                    p2d._qxMinY = 0; p2d._qxMaxY = 120;
                }
            }

            function hookPathPrimitives(proto) {
                if (!proto || proto.__qxPathTrackPatched) return;
                proto.__qxPathTrackPatched = true;
                const _bp = proto.beginPath;
                if (_bp) {
                    proto.beginPath = function () {
                        resetPathTrack(this);
                        return _bp.apply(this, arguments);
                    };
                }
                const _mt = proto.moveTo;
                if (_mt) {
                    proto.moveTo = function (x, y) {
                        if (this._qxLineOps === undefined) resetPathTrack(this);
                        this._qxLineOps++;
                        expandPathBounds(this, x, y);
                        return _mt.apply(this, arguments);
                    };
                }
                const _lt = proto.lineTo;
                if (_lt) {
                    proto.lineTo = function (x, y) {
                        if (this._qxLineOps === undefined) resetPathTrack(this);
                        this._qxLineOps++;
                        expandPathBounds(this, x, y);
                        return _lt.apply(this, arguments);
                    };
                }
                const _bct = proto.bezierCurveTo;
                if (_bct) {
                    proto.bezierCurveTo = function (cp1x, cp1y, cp2x, cp2y, x, y) {
                        if (this._qxCurveOps === undefined) resetPathTrack(this);
                        this._qxCurveOps++;
                        expandPathBounds(this, x, y);
                        expandPathBounds(this, cp1x, cp1y);
                        expandPathBounds(this, cp2x, cp2y);
                        return _bct.apply(this, arguments);
                    };
                }
                const _qct = proto.quadraticCurveTo;
                if (_qct) {
                    proto.quadraticCurveTo = function (cpx, cpy, x, y) {
                        if (this._qxCurveOps === undefined) resetPathTrack(this);
                        this._qxCurveOps++;
                        expandPathBounds(this, x, y);
                        expandPathBounds(this, cpx, cpy);
                        return _qct.apply(this, arguments);
                    };
                }
                const _arc = proto.arc;
                if (_arc) {
                    proto.arc = function (x, y, r) {
                        if (this._qxCurveOps === undefined) resetPathTrack(this);
                        this._qxCurveOps++;
                        if (typeof r === 'number' && Number.isFinite(r)) {
                            expandPathBounds(this, x - r, y - r);
                            expandPathBounds(this, x + r, y + r);
                        }
                        return _arc.apply(this, arguments);
                    };
                }
                const _ell = proto.ellipse;
                if (_ell) {
                    proto.ellipse = function (x, y, rx, ry) {
                        if (this._qxCurveOps === undefined) resetPathTrack(this);
                        this._qxCurveOps++;
                        if (typeof rx === 'number' && typeof ry === 'number') {
                            expandPathBounds(this, x - rx, y - ry);
                            expandPathBounds(this, x + rx, y + ry);
                        }
                        return _ell.apply(this, arguments);
                    };
                }
                const _ato = proto.arcTo;
                if (_ato) {
                    proto.arcTo = function (x1, y1, x2, y2) {
                        if (this._qxCurveOps === undefined) resetPathTrack(this);
                        this._qxCurveOps++;
                        expandPathBounds(this, x1, y1);
                        expandPathBounds(this, x2, y2);
                        return _ato.apply(this, arguments);
                    };
                }
                const _rect = proto.rect;
                if (_rect) {
                    proto.rect = function () {
                        if (this._qxRectOps === undefined) resetPathTrack(this);
                        this._qxRectOps++;
                        return _rect.apply(this, arguments);
                    };
                }
                const _addPath = proto.addPath;
                if (_addPath) {
                    proto.addPath = function (sub) {
                        if (this._qxCurveOps === undefined) resetPathTrack(this);
                        if (sub && typeof sub === 'object') {
                            this._qxCurveOps += (sub._qxCurveOps || 0);
                            this._qxLineOps += (sub._qxLineOps || 0);
                            this._qxRectOps += (sub._qxRectOps || 0);
                            expandPathBounds(this, sub._qxMinX, sub._qxMinY);
                            expandPathBounds(this, sub._qxMaxX, sub._qxMaxY);
                        }
                        return _addPath.apply(this, arguments);
                    };
                }
            }

            function shouldBlockLowAlphaVectorGlyph(ctx, isStroke, pathArg) {
                if (window.__qxExtPaused || !ctx) return false;
                const src = (pathArg && typeof pathArg === 'object' && (pathArg._qxCurveOps !== undefined || pathArg._qxLineOps !== undefined))
                    ? pathArg
                    : ctx;
                const curveOps = src._qxCurveOps || 0;
                const lineOps = src._qxLineOps || 0;
                const rectOps = src._qxRectOps || 0;
                if (rectOps > 0 && curveOps === 0 && lineOps < 7) return false;
                if (curveOps < 1 && lineOps < 7) return false;

                const ga = typeof ctx.globalAlpha === 'number' ? ctx.globalAlpha : 1;
                if (ga > 0 && ga < 0.08) return true;
                const activeStyle = isStroke ? ctx.strokeStyle : ctx.fillStyle;
                const lowAlpha = (ga > 0 && ga <= 0.38) || isLowAlphaCanvasStyle(activeStyle, 0.42);
                const mutedOpaque = !lowAlpha && isStroke && (curveOps >= 2 || lineOps >= 7) && isMutedWatermarkSlateStyle(activeStyle);
                if (!lowAlpha && !mutedOpaque) return false;

                const scale = getCanvasVisualScale(ctx);
                const w = Number.isFinite(src._qxMaxX) && Number.isFinite(src._qxMinX) ? Math.abs(src._qxMaxX - src._qxMinX) * scale : 0;
                const h = Number.isFinite(src._qxMaxY) && Number.isFinite(src._qxMinY) ? Math.abs(src._qxMaxY - src._qxMinY) * scale : 0;
                const hasBounds = Number.isFinite(src._qxMaxY) && Number.isFinite(src._qxMinY);
                if (!hasBounds) return lowAlpha;
                if (mutedOpaque) {
                    return h >= 40 && h <= 340 && w >= 24 && w <= 360;
                }
                return h >= 28 || w >= 28;
            }

            function isSvgWatermarkSrc(src) {
                if (typeof src !== 'string' || !src) return false;
                if (src.includes('qx-') || src.includes('#006a4e') || src.includes('#476d2c') || src.includes('#FF9933')) return false;
                const cleanSrc = src.trim().replace(/^url\(\s*['"]?/i, '').replace(/['"]?\s*\)$/i, '');
                if (cleanSrc.includes('data:image/svg+xml')) {
                    let decoded = cleanSrc;
                    try {
                        const b64m = cleanSrc.match(/data:image\/svg\+xml[^;]*;base64,([A-Za-z0-9+/=_-]+)/i);
                        if (b64m && b64m[1]) {
                            decoded = atob(b64m[1].replace(/-/g, '+').replace(/_/g, '/'));
                        } else {
                            decoded = decodeURIComponent(cleanSrc.replace(/%(?![0-9a-fA-F]{2})/g, '%25'));
                        }
                    } catch (e) {}
                    return /\bdemo\b/i.test(decoded) || /<text[^>]*>\s*d\s*e\s*m\s*o\s*<\/text>/i.test(decoded);
                }
                if (/flag|avatar|profile-level|logo|icon-academic/i.test(cleanSrc)) return false;
                if (/(?:^|[/_-])watermark(?:[/_.-]|$)|demo[-_]?(?:wm|watermark|bg|overlay|badge|label)|watermark[-_]?demo/i.test(cleanSrc)) {
                    return true;
                }
                return false;
            }

            function isDemoDrawImageArg(img) {
                if (window.__qxExtPaused || !img) return false;
                try {
                    if (img.__qxDemoWmAsset) return true;
                    if ((img._qxWmDrawCount || 0) > 0 && (img._qxCleanDrawCount || 0) === 0) return true;
                    const src = img.currentSrc || img.src || '';
                    if (typeof src === 'string' && isSvgWatermarkSrc(src)) {
                        img.__qxDemoWmAsset = true;
                        return true;
                    }
                    const alt = img.alt || (img.getAttribute ? img.getAttribute('alt') : '') || '';
                    const wmAttr = img.getAttribute ? (img.getAttribute('data-watermark') || img.getAttribute('id') || img.getAttribute('class') || '') : '';
                    if (/^\s*d\s*e\s*m\s*o\s*$/i.test(alt) || /watermark/i.test(wmAttr)) return true;
                } catch (e) {}
                return false;
            }

            function markCanvasWmStat(ctx, isWm) {
                try {
                    const c = ctx && ctx.canvas;
                    if (!c) return;
                    if (isWm) c._qxWmDrawCount = (c._qxWmDrawCount || 0) + 1;
                    else c._qxCleanDrawCount = (c._qxCleanDrawCount || 0) + 1;
                } catch (e) {}
            }

            function isDemoCanvasWatermark(ctx, text, isStroke) {
                if (window.__qxExtPaused) return false;
                const s = typeof text === 'string' ? text : String(text ?? '');
                if (!s || /^[-+$€£¥₹\d.,:%/\s]+$/.test(s)) return false;
                const compact = s.replace(/[\s\u200b\u00a0._-]+/g, '').toLowerCase();
                if (!compact) return false;
                if (compact.includes('demo')) return true;
                const ga = typeof ctx?.globalAlpha === 'number' ? ctx.globalAlpha : 1;
                const fontPx = parseCanvasFontPx(ctx?.font);
                const maybeLowAlpha = ga > 0 && ga <= 0.38;
                const isSingleDemoLetter = compact.length <= 6 && /^[demo]+$/.test(compact);
                if (!isSingleDemoLetter && !maybeLowAlpha && fontPx < 14 && compact.length > 24) return false;
                const visualPx = (fontPx >= 8) ? (fontPx * getCanvasVisualScale(ctx)) : fontPx;
                const activeStyle = isStroke ? ctx?.strokeStyle : ctx?.fillStyle;
                const lowAlpha = maybeLowAlpha || isLowAlphaCanvasStyle(activeStyle, 0.42);
                if ((visualPx >= 14 || lowAlpha) && isSingleDemoLetter) {
                    return true;
                }
                if (visualPx >= 34 && compact.length <= 24) {
                    return true;
                }
                if (lowAlpha && visualPx >= 20) return true;
                return false;
            }

            function patch2dProto(proto) {
                if (!proto || proto.__zeroxProtoWatermarkBlockedV4) return;
                proto.__zeroxProtoWatermarkBlockedV4 = true;
                hookPathPrimitives(proto);
                const _s = proto.__qxOrigStroke || proto.stroke;
                if (_s) {
                    proto.__qxOrigStroke = _s;
                    proto.stroke = function (pathArg) {
                        if (shouldBlockLowAlphaVectorGlyph(this, true, pathArg)) {
                            markCanvasWmStat(this, true);
                            return;
                        }
                        markCanvasWmStat(this, false);
                        return arguments.length === 0 ? _s.call(this) : _s.apply(this, arguments);
                    };
                }
                const _f = proto.__qxOrigFill || proto.fill;
                if (_f) {
                    proto.__qxOrigFill = _f;
                    proto.fill = function (pathArg) {
                        if (shouldBlockLowAlphaVectorGlyph(this, false, typeof pathArg === 'object' ? pathArg : null)) {
                            markCanvasWmStat(this, true);
                            return;
                        }
                        markCanvasWmStat(this, false);
                        return arguments.length === 0 ? _f.call(this) : _f.apply(this, arguments);
                    };
                }
                const _ft = proto.__qxOrigFillText || proto.fillText;
                if (_ft) {
                    proto.__qxOrigFillText = _ft;
                    proto.fillText = function (text) {
                        if (isDemoCanvasWatermark(this, text, false)) {
                            markCanvasWmStat(this, true);
                            return;
                        }
                        markCanvasWmStat(this, false);
                        return _ft.apply(this, arguments);
                    };
                }
                const _st = proto.__qxOrigStrokeText || proto.strokeText;
                if (_st) {
                    proto.__qxOrigStrokeText = _st;
                    proto.strokeText = function (text) {
                        if (isDemoCanvasWatermark(this, text, true)) {
                            markCanvasWmStat(this, true);
                            return;
                        }
                        markCanvasWmStat(this, false);
                        return _st.apply(this, arguments);
                    };
                }
                const _di = proto.__qxOrigDrawImage || proto.drawImage;
                if (_di) {
                    proto.__qxOrigDrawImage = _di;
                    proto.drawImage = function (img) {
                        if (isDemoDrawImageArg(img)) {
                            markCanvasWmStat(this, true);
                            return;
                        }
                        markCanvasWmStat(this, false);
                        return _di.apply(this, arguments);
                    };
                }
                const _cp = proto.__qxOrigCreatePattern || proto.createPattern;
                if (_cp) {
                    proto.__qxOrigCreatePattern = _cp;
                    proto.createPattern = function (img) {
                        if (isDemoDrawImageArg(img)) return null;
                        return _cp.apply(this, arguments);
                    };
                }
            }

            function patchGl(proto) {
                if (!proto || proto.__zeroxWebGlDrawPatchedV3) return;
                proto.__zeroxWebGlDrawPatchedV3 = true;
                const _de = proto.__qxOrigDrawElements || proto.drawElements;
                if (_de) {
                    proto.__qxOrigDrawElements = _de;
                    proto.drawElements = function (mode, count) {
                        if (!window.__qxExtPaused && (count === 1710 || (count > 0 && count % 1710 === 0 && count <= 17100))) return;
                        return _de.apply(this, arguments);
                    };
                }
                const _da = proto.__qxOrigDrawArrays || proto.drawArrays;
                if (_da) {
                    proto.__qxOrigDrawArrays = _da;
                    proto.drawArrays = function (mode, first, count) {
                        if (!window.__qxExtPaused && (count === 1710 || (count > 0 && count % 1710 === 0 && count <= 17100))) return;
                        return _da.apply(this, arguments);
                    };
                }
            }

            window.__qxPatchCanvasWin = function (winObj) {
                try {
                    if (!winObj) return;
                    if (typeof winObj.createImageBitmap === 'function' && !winObj.__qxCreateBitmapPatched) {
                        winObj.__qxCreateBitmapPatched = true;
                        const origCib = winObj.createImageBitmap;
                        winObj.createImageBitmap = function (source) {
                            const wmFlag = isDemoDrawImageArg(source);
                            return origCib.apply(this, arguments).then(bmp => {
                                if (wmFlag && bmp) {
                                    try { bmp.__qxDemoWmAsset = true; } catch (e) {}
                                }
                                return bmp;
                            });
                        };
                    }
                    if (typeof winObj.Path2D !== 'undefined') {
                        hookPathPrimitives(winObj.Path2D.prototype);
                        if (!winObj.__qxPath2DCtorPatched) {
                            winObj.__qxPath2DCtorPatched = true;
                            const OrigPath2D = winObj.Path2D;
                            winObj.Path2D = function Path2D(arg) {
                                const inst = arguments.length === 0 ? new OrigPath2D() : new OrigPath2D(arg);
                                if (typeof arg === 'string') {
                                    initPathTrackFromSvgStr(inst, arg);
                                } else if (arg && typeof arg === 'object') {
                                    inst._qxCurveOps = arg._qxCurveOps || 0;
                                    inst._qxLineOps = arg._qxLineOps || 0;
                                    inst._qxRectOps = arg._qxRectOps || 0;
                                    inst._qxMinX = arg._qxMinX ?? Infinity;
                                    inst._qxMaxX = arg._qxMaxX ?? -Infinity;
                                    inst._qxMinY = arg._qxMinY ?? Infinity;
                                    inst._qxMaxY = arg._qxMaxY ?? -Infinity;
                                }
                                return inst;
                            };
                            winObj.Path2D.prototype = OrigPath2D.prototype;
                        }
                    }
                    const glRetryMap = new WeakMap();
                    const shouldAllowGlRetry = (cv) => {
                        try {
                            const nowGl = Date.now();
                            let st = glRetryMap.get(cv);
                            if (!st || nowGl - st.ts > 400) {
                                st = { ts: nowGl, n: 1 };
                                glRetryMap.set(cv, st);
                                return false;
                            }
                            st.n++;
                            return st.n >= 6;
                        } catch (e) {
                            return false;
                        }
                    };
                    const HCE = winObj.HTMLCanvasElement;
                    if (typeof HCE !== 'undefined' && !HCE.prototype.__zeroxEarlyContextPatchedV4) {
                        HCE.prototype.__zeroxEarlyContextPatchedV4 = true;
                        const origGetContext = HCE.prototype.__qxOrigGetContext || HCE.prototype.getContext;
                        HCE.prototype.__qxOrigGetContext = origGetContext;
                        HCE.prototype.getContext = function (type) {
                            if (!window.__qxExtPaused && (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl')) {
                                if (!shouldAllowGlRetry(this)) return null;
                                const glCtx = origGetContext.apply(this, arguments);
                                if (glCtx) {
                                    try { patchGl(Object.getPrototypeOf(glCtx)); } catch (e) {}
                                }
                                return glCtx;
                            }
                            const ctx = origGetContext.apply(this, arguments);
                            if (ctx && (type === '2d' || type === 'experimental-2d') && !ctx.__zeroxProtoWatermarkBlockedV4 && !ctx.__zeroxWatermarkBlockedV4) {
                                ctx.__zeroxWatermarkBlockedV4 = true;
                                patch2dProto(ctx);
                            }
                            return ctx;
                        };
                    }
                    const OCE = winObj.OffscreenCanvas;
                    if (typeof OCE !== 'undefined' && OCE.prototype && !OCE.prototype.__zeroxEarlyOffscreenPatchedV4) {
                        OCE.prototype.__zeroxEarlyOffscreenPatchedV4 = true;
                        const origOffGet = OCE.prototype.__qxOrigGetContext || OCE.prototype.getContext;
                        OCE.prototype.__qxOrigGetContext = origOffGet;
                        OCE.prototype.getContext = function (type) {
                            if (!window.__qxExtPaused && (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl')) {
                                if (!shouldAllowGlRetry(this)) return null;
                                const glCtx = origOffGet.apply(this, arguments);
                                if (glCtx) {
                                    try { patchGl(Object.getPrototypeOf(glCtx)); } catch (e) {}
                                }
                                return glCtx;
                            }
                            const ctx = origOffGet.apply(this, arguments);
                            if (ctx && (type === '2d' || type === 'experimental-2d') && !ctx.__zeroxProtoWatermarkBlockedV4 && !ctx.__zeroxWatermarkBlockedV4) {
                                ctx.__zeroxWatermarkBlockedV4 = true;
                                patch2dProto(ctx);
                            }
                            return ctx;
                        };
                    }
                    if (typeof winObj.CanvasRenderingContext2D !== 'undefined') patch2dProto(winObj.CanvasRenderingContext2D.prototype);
                    if (typeof winObj.OffscreenCanvasRenderingContext2D !== 'undefined') patch2dProto(winObj.OffscreenCanvasRenderingContext2D.prototype);
                    if (typeof winObj.WebGLRenderingContext !== 'undefined') patchGl(winObj.WebGLRenderingContext.prototype);
                    if (typeof winObj.WebGL2RenderingContext !== 'undefined') patchGl(winObj.WebGL2RenderingContext.prototype);
                } catch (e) {}
            };

            window.__qxPatchCanvasWin(window);
            if (pageWin && pageWin !== window) window.__qxPatchCanvasWin(pageWin);

            if (typeof window !== 'undefined' && !window.__qxCanvasResizeNudged) {
                window.__qxCanvasResizeNudged = true;
                const nudgeChartRepaint = () => {
                    if (window.__qxExtPaused) return;
                    if (document.querySelector('canvas')) {
                        try { window.dispatchEvent(new Event('resize')); } catch (e) {}
                    }
                    try {
                        document.querySelectorAll('iframe').forEach(f => {
                            try {
                                if (f.contentWindow && f.contentWindow !== window) {
                                    window.__qxPatchCanvasWin(f.contentWindow);
                                    f.contentWindow.dispatchEvent(new Event('resize'));
                                }
                            } catch (ie) {}
                        });
                    } catch (e) {}
                };
                setTimeout(nudgeChartRepaint, 120);
                setTimeout(nudgeChartRepaint, 550);
                setTimeout(nudgeChartRepaint, 1400);
            }
        } catch (e) {}
    })();

    // --- 3. UI STYLES (FIXED PERFECT CIRCLE FLAG, NON-SQUISHED AVATAR, TOP-3 MEDALS & FAKE TX) ---
    const injectPremiumStyles = () => {
        const existing = document.getElementById('premium-styles');
        if (existing) existing.remove();
        const pStyle = document.createElement('style');
        pStyle.id = 'premium-styles';
        pStyle.innerHTML = `
            .qx-hide-orig-el, .qx-hide-medal-el, .qx-demo-watermark-hidden, .qx-bonus-banner-hidden,
            .usFyP, [data-watermark] {
                display: none !important; visibility: hidden !important; width: 0 !important; height: 0 !important;
                max-width: 0 !important; max-height: 0 !important; opacity: 0 !important; position: absolute !important;
                pointer-events: none !important; overflow: hidden !important;
            }
            .qx-proxied-trigger-hidden {
                opacity: 0 !important; width: 1px !important; height: 1px !important;
                max-width: 1px !important; max-height: 1px !important; overflow: hidden !important;
                position: absolute !important; left: -9999px !important; pointer-events: none !important;
            }
            .qx-live-trigger-proxy {
                display: inline-flex !important; align-items: center !important; gap: 7px !important;
                cursor: pointer !important; user-select: none !important; white-space: nowrap !important;
                line-height: 1.1 !important; vertical-align: middle !important;
            }
            .qx-live-trigger-proxy.qx-proxy-desktop {
                padding: 2px 6px !important; border-radius: 6px !important; gap: 7px !important;
            }
            .qx-live-trigger-proxy-text {
                display: inline-flex !important; flex-direction: row !important; align-items: center !important; gap: 7px !important;
            }
            .qx-live-trigger-proxy.qx-proxy-desktop .qx-live-trigger-proxy-text {
                flex-direction: column !important; align-items: flex-start !important; gap: 1px !important;
            }
            .qx-live-trigger-proxy-icon {
                width: 15px !important; height: 15px !important; min-width: 15px !important; flex: 0 0 15px !important;
                display: inline-block !important;
            }
            .qx-live-trigger-proxy.qx-proxy-desktop .qx-live-trigger-proxy-icon {
                width: 16px !important; height: 16px !important; min-width: 16px !important; flex: 0 0 16px !important;
            }
            .qx-live-trigger-proxy-label {
                color: #0faf59 !important; font-weight: 700 !important; font-size: 10px !important;
                letter-spacing: 0.03em !important; text-transform: uppercase !important; line-height: 1 !important;
            }
            .qx-live-trigger-proxy.qx-proxy-desktop .qx-live-trigger-proxy-label {
                font-size: 10px !important; letter-spacing: 0.03em !important;
            }
            .qx-live-trigger-proxy-bal {
                color: #ffffff !important; font-weight: 600 !important; font-size: 12.5px !important; line-height: 1.15 !important;
            }
            .qx-live-trigger-proxy.qx-proxy-desktop .qx-live-trigger-proxy-bal {
                font-size: 13px !important; font-weight: 600 !important;
            }
            [data-qx-header-label="1"] {
                color: #0faf59 !important; font-weight: 700 !important; font-size: 10px !important;
                letter-spacing: 0.03em !important; line-height: 1 !important; white-space: nowrap !important;
                margin-right: 6px !important;
            }
            [data-qx-header-bal="1"] {
                font-size: 12.5px !important; font-weight: 600 !important; line-height: 1.15 !important; letter-spacing: normal !important;
            }
            @media (min-width: 1024px) {
                [data-qx-header-label="1"] {
                    margin-right: 0 !important;
                }
                [data-qx-header-bal="1"] {
                    font-size: 13px !important;
                }
            }
            .qx-live-trigger-proxy-caret {
                width: 11px !important; height: 11px !important; opacity: 0.75 !important; flex: 0 0 11px !important;
                color: #8c95a6 !important;
            }
            .qx-pair-host, .qx-pair-host::before, .qx-pair-host::after,
            .qx-flag-avatar-pair, .qx-flag-avatar-pair::before, .qx-flag-avatar-pair::after {
                background: transparent !important;
                background-color: transparent !important;
                background-image: none !important;
                border: none !important;
                box-shadow: none !important;
                outline: none !important;
                border-radius: 0 !important;
            }
            .qx-pair-host {
                display: inline-flex !important; align-items: center !important; justify-content: flex-start !important;
                overflow: visible !important; width: auto !important; max-width: none !important; max-height: none !important;
                min-width: 34px !important; height: auto !important; flex-shrink: 0 !important; padding: 0 !important;
            }
            .qx-flag-avatar-pair {
                display: inline-flex !important; align-items: center !important; justify-content: flex-start !important;
                flex: 0 0 auto !important; width: auto !important; min-width: 34px !important; height: 22px !important;
                overflow: visible !important; margin-right: 8px !important; position: relative !important;
                transform: none !important; padding: 0 !important;
            }
            .qx-row-flag-circle, .qx-card-flag-circle {
                width: 20px !important; height: 20px !important; min-width: 20px !important; max-width: 20px !important;
                min-height: 20px !important; max-height: 20px !important; flex: 0 0 20px !important;
                flex-grow: 0 !important; flex-shrink: 0 !important;
                aspect-ratio: 1 / 1 !important; border-radius: 9999px !important;
                object-fit: cover !important; object-position: center center !important;
                display: block !important; vertical-align: middle !important;
                opacity: 1 !important; visibility: visible !important;
                position: relative !important; z-index: 1 !important; overflow: hidden !important;
                background: transparent !important; box-sizing: border-box !important;
                transform: none !important; rotate: none !important; scale: none !important;
                clip-path: circle(50% at 50% 50%) !important; border: none !important; padding: 0 !important; margin: 0 !important;
            }
            .qx-card-flag-circle {
                margin-right: 8px !important;
            }
            .qx-row-avatar-circle {
                width: 20px !important; height: 20px !important; min-width: 20px !important; max-width: 20px !important;
                min-height: 20px !important; max-height: 20px !important; flex: 0 0 20px !important;
                flex-grow: 0 !important; flex-shrink: 0 !important;
                aspect-ratio: 1 / 1 !important; border-radius: 9999px !important;
                object-fit: cover !important; object-position: center center !important;
                display: block !important; vertical-align: middle !important;
                opacity: 1 !important; visibility: visible !important;
                position: relative !important; margin: 0 !important; z-index: 2 !important;
                background: transparent !important; border: none !important; box-sizing: border-box !important;
                transform: none !important; rotate: none !important; scale: none !important;
                clip-path: circle(50% at 50% 50%) !important; padding: 0 !important;
            }
            .qx-flag-avatar-pair .qx-row-avatar-circle {
                margin-left: -4px !important;
            }
            .qx-medal-cleared, .qx-medal-cleared::before, .qx-medal-cleared::after {
                background: transparent !important;
                background-color: transparent !important;
                background-image: none !important;
                border-color: transparent !important;
                box-shadow: none !important;
            }
            .qx-plain-rank-badge, .qx-plain-rank-badge * {
                background: transparent !important;
                background-color: transparent !important;
                background-image: none !important;
                border: none !important;
                box-shadow: none !important;
                border-radius: 0 !important;
                color: #8c95a6 !important;
                font-weight: 500 !important;
            }
            .qx-plain-rank-badge::before, .qx-plain-rank-badge::after,
            .qx-plain-rank-badge *::before, .qx-plain-rank-badge *::after {
                display: none !important;
                content: none !important;
                background: transparent !important;
                background-image: none !important;
                box-shadow: none !important;
            }
            .qx-medal-gold {
                background: linear-gradient(180deg, #f7d046 0%, #d89b14 100%) !important;
                color: #161823 !important; font-weight: 600 !important; font-size: 11px !important; line-height: 1 !important;
                border-radius: 50% !important; box-sizing: border-box !important;
                box-shadow: inset 0 1px 0 rgba(255,255,255,0.35), 0 0 0 1px rgba(247,208,70,0.28) !important;
                display: inline-flex !important; align-items: center !important; justify-content: center !important;
                width: 20px !important; height: 20px !important; min-width: 20px !important; max-width: 20px !important;
                min-height: 20px !important; max-height: 20px !important; flex: 0 0 20px !important; padding: 0 !important;
            }
            .qx-medal-silver {
                background: linear-gradient(180deg, #eef2f7 0%, #b2bccb 100%) !important;
                color: #161823 !important; font-weight: 600 !important; font-size: 11px !important; line-height: 1 !important;
                border-radius: 50% !important; box-sizing: border-box !important;
                box-shadow: inset 0 1px 0 rgba(255,255,255,0.5), 0 0 0 1px rgba(238,242,247,0.28) !important;
                display: inline-flex !important; align-items: center !important; justify-content: center !important;
                width: 20px !important; height: 20px !important; min-width: 20px !important; max-width: 20px !important;
                min-height: 20px !important; max-height: 20px !important; flex: 0 0 20px !important; padding: 0 !important;
            }
            .qx-medal-bronze {
                background: linear-gradient(180deg, #f59038 0%, #cd6316 100%) !important;
                color: #161823 !important; font-weight: 600 !important; font-size: 11px !important; line-height: 1 !important;
                border-radius: 50% !important; box-sizing: border-box !important;
                box-shadow: inset 0 1px 0 rgba(255,255,255,0.3), 0 0 0 1px rgba(245,144,56,0.28) !important;
                display: inline-flex !important; align-items: center !important; justify-content: center !important;
                width: 20px !important; height: 20px !important; min-width: 20px !important; max-width: 20px !important;
                min-height: 20px !important; max-height: 20px !important; flex: 0 0 20px !important; padding: 0 !important;
            }
            .qx-pseudo-demo-hidden::before, .qx-pseudo-demo-hidden::after {
                display: none !important;
                content: none !important;
                background: none !important;
                background-image: none !important;
                opacity: 0 !important;
                visibility: hidden !important;
            }
            [data-qx-account="demo"] {
                cursor: default !important;
            }
            [data-qx-account="demo"] .RujZE,
            [data-qx-account="demo"] input[type="radio"]::before,
            [data-qx-account="demo"] input[type="radio"]::after {
                display: none !important;
                visibility: hidden !important;
                opacity: 0 !important;
                transform: scale(0) !important;
            }
            [data-qx-account="live"] .RujZE {
                display: inline-block !important;
                visibility: visible !important;
                opacity: 1 !important;
                transform: none !important;
            }
            [data-qx-account="demo"] input[type="radio"],
            [data-qx-account="demo"] a,
            a[href*="demo-trade"],
            a[data-qx-orig-href*="demo-trade"] {
                pointer-events: none !important;
            }
            body.qx-switching-demo [data-qx-account="demo"] a,
            body.qx-switching-demo a[href*="demo-trade"],
            body.qx-switching-demo a[data-qx-orig-href*="demo-trade"] {
                pointer-events: auto !important;
            }
            [data-qx-account="demo"] button,
            [data-qx-account="demo"] svg[class*="edit"],
            [data-qx-account="demo"] svg[class*="pencil"],
            [data-qx-account="demo"] svg[class*="refresh"] {
                pointer-events: auto !important;
            }

            /* --- FAKE PAYMENTS PAGE LIST (MOBILE + DESKTOP HIGH-RES) --- */
            .qx-fake-tx-container {
                width: 100% !important; min-width: 100% !important; max-width: 100% !important; display: flex !important;
                flex-direction: column !important; flex: 0 0 100% !important; grid-column: 1 / -1 !important;
                box-sizing: border-box !important; overflow-x: hidden !important;
                -webkit-text-size-adjust: 100% !important; text-size-adjust: 100% !important;
            }
            tbody.qx-fake-tx-container {
                display: table-row-group !important; width: 100% !important;
            }
            .qx-fake-pay-tr td {
                padding: 12px 14px !important; border-top: 1px solid rgba(255,255,255,0.06) !important;
                font-size: 13px !important; vertical-align: middle !important; white-space: nowrap !important;
            }
            .qx-fake-pay-tr-card td {
                padding: 0 !important; border: none !important; width: 100% !important;
            }
            .qx-fake-pay-desktop-row {
                display: grid !important; align-items: center !important; gap: 12px !important;
                padding: 12px 14px !important; border-top: 1px solid rgba(255,255,255,0.06) !important;
                font-size: 13px !important; line-height: 1.45 !important; width: 100% !important; box-sizing: border-box !important;
            }
            .qx-fake-pay-row {
                display: flex !important; justify-content: space-between !important; align-items: flex-start !important; gap: 8px !important;
                padding: 11px 12px !important; border-top: 1px solid rgba(255,255,255,0.06) !important;
                font-size: 13px !important; line-height: 1.4 !important; width: 100% !important; box-sizing: border-box !important;
            }
            .qx-fake-pay-left { display: flex !important; flex-direction: column !important; gap: 2px !important; min-width: 0 !important; }
            .qx-fake-pay-right { display: flex !important; flex-direction: column !important; align-items: flex-end !important; gap: 2px !important; flex-shrink: 0 !important; text-align: right !important; }
            .qx-fake-pay-id { color: #ffffff !important; font-weight: 700 !important; font-size: 13px !important; }
            .qx-fake-pay-date { color: #8c95a6 !important; font-size: 11.5px !important; }
            .qx-fake-pay-status { color: #0faf59 !important; font-weight: 600 !important; font-size: 12px !important; }
            .qx-fake-pay-amt-dep { color: #0faf59 !important; font-weight: 700 !important; font-size: 13px !important; }
            .qx-fake-pay-amt-pay { color: #ef4444 !important; font-weight: 700 !important; font-size: 13px !important; }
            .qx-fake-pay-method { color: #ffffff !important; font-weight: 600 !important; font-size: 12px !important; }
            .qx-fake-pay-type { color: #8c95a6 !important; font-size: 12px !important; }

            .qx-tx-toolbar {
                display: flex !important; align-items: center !important; justify-content: flex-end !important;
                width: 100% !important; padding: 6px 2px 10px 2px !important; box-sizing: border-box !important;
            }
            .qx-tx-manage-btn {
                display: inline-flex !important; align-items: center !important; gap: 6px !important;
                background: linear-gradient(135deg, #0faf59, #099148) !important;
                color: #ffffff !important; border: 1px solid rgba(255,255,255,0.14) !important;
                border-radius: 8px !important; padding: 7px 13px !important;
                font-size: 12px !important; font-weight: 600 !important; cursor: pointer !important;
                box-shadow: 0 4px 12px rgba(15, 175, 89, 0.25) !important;
                transition: transform 0.15s ease, opacity 0.15s ease !important;
            }
            .qx-tx-manage-btn:hover { opacity: 0.92 !important; transform: translateY(-1px) !important; }
            #qx-tx-overlay {
                position: fixed !important; inset: 0 !important; z-index: 999999 !important;
                background: rgba(11, 14, 24, 0.72) !important; backdrop-filter: blur(4px) !important;
                display: flex !important; align-items: center !important; justify-content: center !important;
                padding: 14px !important; box-sizing: border-box !important;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            }
            .qx-tx-modal {
                width: 390px !important; max-width: 100% !important; max-height: 90vh !important; overflow-y: auto !important;
                background: #1e2235 !important; color: #ffffff !important;
                border: 1px solid rgba(255,255,255,0.12) !important; border-radius: 12px !important;
                box-shadow: 0 22px 55px rgba(0,0,0,0.65) !important; padding: 16px !important; box-sizing: border-box !important;
            }
            .qx-tx-modal-head {
                display: flex !important; align-items: center !important; justify-content: space-between !important;
                padding-bottom: 10px !important; border-bottom: 1px solid rgba(255,255,255,0.08) !important;
                margin-bottom: 12px !important; font-size: 15px !important; font-weight: 700 !important;
            }
            .qx-tx-modal-close {
                background: rgba(255,255,255,0.08) !important; border: none !important; color: #cbd5e1 !important;
                width: 28px !important; height: 28px !important; border-radius: 7px !important; cursor: pointer !important;
                font-size: 18px !important; line-height: 1 !important;
            }
            .qx-tx-modal-grid {
                display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 8px !important; margin-bottom: 8px !important;
            }
            .qx-tx-modal-input {
                width: 100% !important; box-sizing: border-box !important; padding: 8px 10px !important;
                background: #151929 !important; color: #ffffff !important;
                border: 1px solid rgba(255,255,255,0.14) !important; border-radius: 8px !important;
                font-size: 12px !important; outline: none !important;
            }
            .qx-tx-modal-actions {
                display: flex !important; gap: 8px !important; margin-bottom: 12px !important;
            }
            .qx-tx-modal-add {
                flex: 2 !important; background: #0faf59 !important; color: #fff !important; border: none !important;
                border-radius: 8px !important; padding: 8px 12px !important; font-size: 12px !important; font-weight: 700 !important; cursor: pointer !important;
            }
            .qx-tx-modal-reset {
                flex: 1 !important; background: rgba(255,255,255,0.1) !important; color: #e2e8f0 !important; border: none !important;
                border-radius: 8px !important; padding: 8px 10px !important; font-size: 12px !important; font-weight: 600 !important; cursor: pointer !important;
            }
            .qx-tx-modal-list {
                display: flex !important; flex-direction: column !important; gap: 6px !important;
                max-height: 220px !important; overflow-y: auto !important;
            }
            .qx-tx-modal-item {
                display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 8px !important;
                background: rgba(255,255,255,0.04) !important; border: 1px solid rgba(255,255,255,0.07) !important;
                border-radius: 8px !important; padding: 8px 10px !important; font-size: 12px !important;
            }
            .qx-tx-modal-del {
                background: rgba(239,68,68,0.2) !important; color: #f87171 !important; border: none !important;
                border-radius: 6px !important; width: 24px !important; height: 24px !important; cursor: pointer !important;
                font-size: 14px !important; line-height: 1 !important; flex-shrink: 0 !important;
            }

            /* --- CUSTOM LEADERBOARD TRADER STATS POPOVER (PC ONLY) --- */
            .qx-custom-user-row[data-qx-pc-popover="1"], [data-qx-lb-name-trigger="1"] { cursor: pointer !important; }
            .qx-custom-trader-popover {
                position: fixed !important;
                z-index: 2147483000 !important;
                width: 268px !important;
                max-width: calc(100vw - 20px) !important;
                background: #2b3040 !important;
                border: 1px solid rgba(255, 255, 255, 0.09) !important;
                border-radius: 6px !important;
                box-shadow: 0 12px 30px rgba(0, 0, 0, 0.52) !important;
                padding: 14px 16px !important;
                color: #ffffff !important;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
                box-sizing: border-box !important;
                pointer-events: auto !important;
            }
            .qx-tp-header {
                display: flex !important;
                align-items: center !important;
                gap: 10px !important;
                margin-bottom: 10px !important;
            }
            .qx-tp-avatar {
                width: 34px !important;
                height: 34px !important;
                min-width: 34px !important;
                border-radius: 50% !important;
                object-fit: cover !important;
                object-position: center !important;
                background: #1e2330 !important;
                flex-shrink: 0 !important;
            }
            .qx-tp-identity {
                display: flex !important;
                flex-direction: column !important;
                min-width: 0 !important;
            }
            .qx-tp-country {
                font-size: 12px !important;
                line-height: 1.25 !important;
                color: #8c95a6 !important;
                font-weight: 400 !important;
                white-space: nowrap !important;
                overflow: hidden !important;
                text-overflow: ellipsis !important;
            }
            .qx-tp-name-row {
                display: flex !important;
                align-items: center !important;
                gap: 5px !important;
                margin-top: 1px !important;
            }
            .qx-tp-name {
                font-size: 13.5px !important;
                line-height: 1.25 !important;
                font-weight: 700 !important;
                color: #ffffff !important;
                white-space: nowrap !important;
                overflow: hidden !important;
                text-overflow: ellipsis !important;
            }
            .qx-tp-tier-svg {
                width: 14px !important;
                height: 14px !important;
                min-width: 14px !important;
                flex-shrink: 0 !important;
                display: inline-block !important;
            }
            .qx-tp-grid {
                display: grid !important;
                grid-template-columns: 1fr 1fr !important;
                column-gap: 14px !important;
            }
            .qx-tp-cell {
                padding: 9px 0 !important;
                border-top: 1px solid rgba(255, 255, 255, 0.08) !important;
                display: flex !important;
                flex-direction: column !important;
            }
            .qx-tp-val {
                font-size: 13.5px !important;
                line-height: 1.3 !important;
                font-weight: 700 !important;
                color: #ffffff !important;
            }
            .qx-tp-lbl {
                font-size: 11px !important;
                line-height: 1.3 !important;
                color: #8c95a6 !important;
                margin-top: 2px !important;
            }
            .qx-pseudo-demo-hidden::before,
            .qx-pseudo-demo-hidden::after {
                display: none !important;
                content: none !important;
                opacity: 0 !important;
                visibility: hidden !important;
            }
        `;
        (document.head || document.documentElement).appendChild(pStyle);
    };
    injectPremiumStyles();

    // --- 4. SYNCHRONOUS DOM INTERCEPTORS (Zero-Flicker DEMO Blocker, Popup Protected) ---
    (function syncDomPatch() {
        try {
            if (window.__zeroxSyncDomPatched) return;
            window.__zeroxSyncDomPatched = true;

            function closestDeep(node, selector) {
                let cur = node && node.nodeType === 1 ? node : node?.parentElement;
                for (let step = 0; step < 16 && cur; step++) {
                    if (typeof cur.closest === 'function') {
                        const hit = cur.closest(selector);
                        if (hit) return hit;
                    }
                    const root = typeof cur.getRootNode === 'function' ? cur.getRootNode() : null;
                    if (root && root.nodeType === 11 && root.host) {
                        cur = root.host;
                        continue;
                    }
                    break;
                }
                return null;
            }

            function isInsideHeaderDeep(el, str) {
                if (closestDeep(el, 'header, qx-usermenu-trigger, .v2KPX, .QE4Zb, .uoy2n')) return true;
                if (el && el.nodeType === 11 && el.host && (el.host.localName === 'qx-usermenu-trigger' || isHeaderTriggerOrAncestor(el.host))) return true;
                if (el && typeof el.getRootNode === 'function') {
                    const root = el.getRootNode();
                    if (root && root.nodeType === 11 && root.host && (root.host.localName === 'qx-usermenu-trigger' || isHeaderTriggerOrAncestor(root.host))) return true;
                }
                if (typeof str === 'string' && stripZeroWidth(str).trim() === 'DEMO ACCOUNT') return true;
                return false;
            }

            function isProtectedNode(el, str) {
                if (window.__qxExtPaused || (pageWin && pageWin.__qxExtPaused)) return true;
                if (closestDeep(el, '#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal, .swal2-container, .message-popup, #centeredDeveloperMessage, .qx-custom-trader-popover, [data-qx-account="demo"], .grOBD, .p0Ijl')) {
                    return true;
                }
                if (typeof str === 'string') {
                    const trimmed = stripZeroWidth(str).trim();
                    if (/spoof\s+demo/i.test(str)) return true;
                    if (trimmed.length < 48 && /^(?:Demo\s+Account|Demo\s+Balance|demo\s+account|demo\s+balance)$/.test(trimmed)) {
                        if (!isInsideHeaderDeep(el, str)) return true;
                    }
                    if (/yBslY|RDtBn|RdTBn|grOBD|p0Ijl|r29tN|daily\s+limit/i.test(str) && /demo\s+account/i.test(str)) return true;
                }
                const row = closestDeep(el, 'li[class*="RDtBn"], li[class*="RdTBn"], .grOBD li, li, div[class*="account"]');
                if (row && row.tagName !== 'BODY' && row.tagName !== 'MAIN' && row.childElementCount <= 25 && !closestDeep(row, 'header, qx-usermenu-trigger, .v2KPX, .QE4Zb, .uoy2n')) {
                    const text = row.textContent || '';
                    if (text.length <= 420) {
                        const hasDemo = /demo\s+account/i.test(text);
                        const hasLive = /live\s+account/i.test(text);
                        if (hasDemo && !hasLive) return true;
                        if (!hasLive && /account|balance|\$/i.test(text) && (row.querySelector('a[href*="demo-trade"], input[value="demo"], svg[class*="edit"], svg[class*="pencil"], svg[class*="refresh"]') ||
                            (row.innerHTML && (row.innerHTML.includes('icon-pencil') || row.innerHTML.includes('icon-refresh'))))) {
                            return true;
                        }
                    }
                }
                return false;
            }

            const getCurrentTierIdFn = function () {
                return typeof getLevel === 'function' ? getLevel(typeof lastValidBalance === 'number' ? lastValidBalance : 0) : 'icon-profile-level-standart';
            };
            window.__qxGetCurrentTierId = getCurrentTierIdFn;
            try { if (pageWin) pageWin.__qxGetCurrentTierId = getCurrentTierIdFn; } catch (e) {}

            function sanitizeDemoText(str, el) {
                if (window.__qxExtPaused || (pageWin && pageWin.__qxExtPaused) || window.__qxWritingOwnLive || (pageWin && pageWin.__qxWritingOwnLive) || typeof str !== 'string' || str.length === 0) return str;
                if (str.indexOf('d') === -1 && str.indexOf('D') === -1) return str;
                const cleanStr = /[\u200B-\u200D\uFEFF\u00AD\u2060]/.test(str) ? stripZeroWidth(str) : str;
                if (!/demo/i.test(cleanStr)) return str;
                if (isProtectedNode(el, cleanStr)) return str;
                if (el && el.closest && el.closest('.usFyP, [data-watermark]')) return '';
                const inHeader = isInsideHeaderDeep(el, cleanStr);
                let out = cleanStr
                    .replace(/demo-trade/gi, 'trade')
                    .replace(/Demo trading/gi, 'Live trading');
                if (inHeader) {
                    out = out
                        .replace(/\bDEMO\s+ACCOUNT\b/gi, 'LIVE ACCOUNT')
                        .replace(/\bDEMO\b/gi, 'LIVE');
                } else {
                    out = out
                        .replace(/\bDEMO\s+ACCOUNT\b/gi, 'LIVE ACCOUNT')
                        .replace(/\bDEMO\b(?!\s+Account)/g, 'LIVE')
                        .replace(/^\s*demo\s*$/i, 'LIVE');
                }
                return out;
            }

            function patchServerDomSettersOnWin(wObj) {
                if (!wObj) return;
                try {
                    const ElProto = wObj.Element && wObj.Element.prototype;
                    const HtmlElProto = wObj.HTMLElement && wObj.HTMLElement.prototype;
                    const NodeProto = wObj.Node && wObj.Node.prototype;
                    const CharProto = wObj.CharacterData && wObj.CharacterData.prototype;
                    const DocProto = wObj.Document && wObj.Document.prototype;
                    const InputProto = wObj.HTMLInputElement && wObj.HTMLInputElement.prototype;

                    if (DocProto && !DocProto.__qxSyncCreateTextPatched) {
                        DocProto.__qxSyncCreateTextPatched = true;
                        const origCreateTextNode = DocProto.createTextNode;
                        if (typeof origCreateTextNode === 'function') {
                            DocProto.createTextNode = function (data) {
                                if (!window.__qxExtPaused && !(pageWin && pageWin.__qxExtPaused) && !window.__qxWritingOwnLive && !(pageWin && pageWin.__qxWritingOwnLive) && typeof data === 'string' && (data.indexOf('d') !== -1 || data.indexOf('D') !== -1)) {
                                    const cleanD = /[\u200B-\u200D\uFEFF\u00AD\u2060]/.test(data) ? stripZeroWidth(data) : data;
                                    if (/demo/i.test(cleanD) && !/Demo\s+Account|Demo\s+Balance|demo\s+account|demo\s+balance/.test(cleanD) && !/spoof\s+demo/i.test(cleanD)) {
                                        data = sanitizeDemoText(data, null);
                                    }
                                }
                                return origCreateTextNode.call(this, data);
                            };
                        }
                    }

                    if (ElProto && !ElProto.__qxSyncHtmlPatched) {
                        ElProto.__qxSyncHtmlPatched = true;
                        const origInnerHTML = Object.getOwnPropertyDescriptor(ElProto, 'innerHTML');
                        if (origInnerHTML && origInnerHTML.set && origInnerHTML.configurable !== false) {
                            Object.defineProperty(ElProto, 'innerHTML', {
                                configurable: true,
                                enumerable: origInnerHTML.enumerable !== false,
                                set: function (html) {
                                    if (!window.__qxUsermenuShadow && this.localName === 'qx-usermenu-trigger') captureClosedShadowFromNode(this);
                                    return origInnerHTML.set.call(this, sanitizeDemoText(html, this));
                                },
                                get: function () {
                                    return origInnerHTML.get.call(this);
                                }
                            });
                        }

                        const origOuterHTML = Object.getOwnPropertyDescriptor(ElProto, 'outerHTML');
                        if (origOuterHTML && origOuterHTML.set && origOuterHTML.configurable !== false) {
                            Object.defineProperty(ElProto, 'outerHTML', {
                                configurable: true,
                                enumerable: origOuterHTML.enumerable !== false,
                                set: function (html) {
                                    if (!window.__qxUsermenuShadow && this.localName === 'qx-usermenu-trigger') captureClosedShadowFromNode(this);
                                    return origOuterHTML.set.call(this, sanitizeDemoText(html, this));
                                },
                                get: function () {
                                    return origOuterHTML.get.call(this);
                                }
                            });
                        }

                        const origInsertAdjacentHTML = ElProto.insertAdjacentHTML;
                        if (origInsertAdjacentHTML) {
                            ElProto.insertAdjacentHTML = function (pos, html) {
                                if (!window.__qxUsermenuShadow && this.localName === 'qx-usermenu-trigger') captureClosedShadowFromNode(this);
                                return origInsertAdjacentHTML.call(this, pos, sanitizeDemoText(html, this));
                            };
                        }
                    }

                    if (ElProto && !ElProto.__qxSyncModernInsertPatched) {
                        ElProto.__qxSyncModernInsertPatched = true;
                        ['append', 'prepend', 'replaceChildren', 'replaceWith'].forEach(mName => {
                            const origM = ElProto[mName];
                            if (typeof origM !== 'function') return;
                            ElProto[mName] = function () {
                                const ctxEl = mName === 'replaceWith' ? (this.parentElement || this) : this;
                                const args = Array.prototype.slice.call(arguments);
                                if (!window.__qxExtPaused && !(pageWin && pageWin.__qxExtPaused) && !window.__qxWritingOwnLive && !(pageWin && pageWin.__qxWritingOwnLive)) {
                                    for (let ai = 0; ai < args.length; ai++) {
                                        const argStr = args[ai];
                                        if (typeof argStr === 'string' && (argStr.indexOf('d') !== -1 || argStr.indexOf('D') !== -1)) {
                                            args[ai] = sanitizeDemoText(argStr, ctxEl);
                                        }
                                    }
                                }
                                const r = origM.apply(this, args);
                                try {
                                    if (!window.__qxExtPaused && !isGlobalShadowSanitizing() && ctxEl && (ctxEl.localName === 'qx-usermenu-trigger' || ctxEl.classList?.contains('name') || ctxEl.classList?.contains('root'))) {
                                        const sr = ctxEl.getRootNode?.();
                                        if (sr && sr.nodeType === 11 && sr.host?.localName === 'qx-usermenu-trigger') sanitizeShadowRootNow(sr);
                                        else if (ctxEl.shadowRoot && ctxEl.localName === 'qx-usermenu-trigger') sanitizeShadowRootNow(ctxEl.shadowRoot);
                                    }
                                } catch (e) {}
                                return r;
                            };
                        });
                    }

                    if (HtmlElProto && !HtmlElProto.__qxSyncInnerTextPatched) {
                        HtmlElProto.__qxSyncInnerTextPatched = true;
                        const origInnerText = Object.getOwnPropertyDescriptor(HtmlElProto, 'innerText');
                        if (origInnerText && origInnerText.set && origInnerText.configurable !== false) {
                            Object.defineProperty(HtmlElProto, 'innerText', {
                                configurable: true,
                                enumerable: origInnerText.enumerable !== false,
                                set: function (text) {
                                    if (typeof text === 'string' && (text.indexOf('d') !== -1 || text.indexOf('D') !== -1)) {
                                        text = sanitizeDemoText(text, this);
                                    }
                                    return origInnerText.set.call(this, text);
                                },
                                get: function () {
                                    return origInnerText.get.call(this);
                                }
                            });
                        }
                    }

                    if (NodeProto && !NodeProto.__qxSyncTextPatched) {
                        NodeProto.__qxSyncTextPatched = true;
                        const origTextContent = Object.getOwnPropertyDescriptor(NodeProto, 'textContent');
                        if (origTextContent && origTextContent.set && origTextContent.configurable !== false) {
                            Object.defineProperty(NodeProto, 'textContent', {
                                configurable: true,
                                enumerable: origTextContent.enumerable !== false,
                                set: function (text) {
                                    if (typeof text === 'string' && (text.indexOf('d') !== -1 || text.indexOf('D') !== -1)) {
                                        text = sanitizeDemoText(text, this.nodeType === 1 ? this : this.parentElement);
                                    }
                                    return origTextContent.set.call(this, text);
                                },
                                get: function () {
                                    return origTextContent.get.call(this);
                                }
                            });
                        }

                        const origNodeValue = Object.getOwnPropertyDescriptor(NodeProto, 'nodeValue');
                        if (origNodeValue && origNodeValue.set && origNodeValue.configurable !== false) {
                            Object.defineProperty(NodeProto, 'nodeValue', {
                                configurable: true,
                                enumerable: origNodeValue.enumerable !== false,
                                set: function (val) {
                                    if (typeof val === 'string' && (val.indexOf('d') !== -1 || val.indexOf('D') !== -1)) {
                                        val = sanitizeDemoText(val, this.nodeType === 1 ? this : this.parentElement);
                                    }
                                    return origNodeValue.set.call(this, val);
                                },
                                get: function () {
                                    return origNodeValue.get.call(this);
                                }
                            });
                        }
                    }

                    if (CharProto && !CharProto.__qxSyncCharPatched) {
                        CharProto.__qxSyncCharPatched = true;
                        const origCharData = Object.getOwnPropertyDescriptor(CharProto, 'data');
                        if (origCharData && origCharData.set && origCharData.configurable !== false) {
                            Object.defineProperty(CharProto, 'data', {
                                configurable: true,
                                enumerable: origCharData.enumerable !== false,
                                set: function (val) {
                                    if (typeof val === 'string' && (val.indexOf('d') !== -1 || val.indexOf('D') !== -1)) {
                                        val = sanitizeDemoText(val, this.parentElement);
                                    }
                                    return origCharData.set.call(this, val);
                                },
                                get: function () {
                                    return origCharData.get.call(this);
                                }
                            });
                        }
                        ['replaceData', 'appendData', 'insertData'].forEach(fnName => {
                            const origCharFn = CharProto[fnName];
                            if (typeof origCharFn === 'function' && !CharProto['__qxCharFn_' + fnName]) {
                                CharProto['__qxCharFn_' + fnName] = true;
                                CharProto[fnName] = function () {
                                    const r = origCharFn.apply(this, arguments);
                                    try {
                                        if (!window.__qxExtPaused && !(pageWin && pageWin.__qxExtPaused) && !window.__qxWritingOwnLive && !(pageWin && pageWin.__qxWritingOwnLive)) {
                                            const cur = origCharData && origCharData.get ? origCharData.get.call(this) : this.nodeValue;
                                            if (typeof cur === 'string' && (cur.indexOf('d') !== -1 || cur.indexOf('D') !== -1)) {
                                                const nextVal = sanitizeDemoText(cur, this.parentElement);
                                                if (nextVal !== cur && origCharData && origCharData.set) {
                                                    origCharData.set.call(this, nextVal);
                                                }
                                            }
                                        }
                                    } catch (e) {}
                                    return r;
                                };
                            }
                        });
                    }

                    const ShadowRootProto = wObj.ShadowRoot && wObj.ShadowRoot.prototype;
                    if (ShadowRootProto && !ShadowRootProto.__qxServerShadowHtmlPatched) {
                        ShadowRootProto.__qxServerShadowHtmlPatched = true;
                        const srHtmlDesc = Object.getOwnPropertyDescriptor(ShadowRootProto, 'innerHTML');
                        if (srHtmlDesc && srHtmlDesc.set && srHtmlDesc.configurable !== false) {
                            Object.defineProperty(ShadowRootProto, 'innerHTML', {
                                configurable: true,
                                enumerable: srHtmlDesc.enumerable !== false,
                                get: function () { return srHtmlDesc.get.call(this); },
                                set: function (html) {
                                    if (!window.__qxExtPaused && !(pageWin && pageWin.__qxExtPaused) && !window.__qxWritingOwnLive && !(pageWin && pageWin.__qxWritingOwnLive) && typeof html === 'string') {
                                        html = sanitizeDemoText(html, this.host || this);
                                    }
                                    const res = srHtmlDesc.set.call(this, html);
                                    if (this.host && (this.host.localName === 'qx-usermenu-trigger' || isHeaderTriggerOrAncestor(this.host))) {
                                        recordTrackedShadowRoot(this, this.host);
                                        attachShadowObserver(this);
                                        if (!window.__qxExtPaused && !isGlobalShadowSanitizing()) sanitizeShadowRootNow(this);
                                    }
                                    return res;
                                }
                            });
                        }
                    }

                    if (DocProto && !DocProto.__qxSyncTitlePatched) {
                        DocProto.__qxSyncTitlePatched = true;
                        const origTitleDesc = Object.getOwnPropertyDescriptor(DocProto, 'title');
                        if (origTitleDesc && origTitleDesc.set && origTitleDesc.configurable !== false) {
                            Object.defineProperty(DocProto, 'title', {
                                configurable: true,
                                enumerable: origTitleDesc.enumerable !== false,
                                set: function (t) {
                                    if (!window.__qxExtPaused && !(pageWin && pageWin.__qxExtPaused) && typeof t === 'string' && /demo/i.test(t)) {
                                        t = t.replace(/demo/gi, 'Live');
                                    }
                                    return origTitleDesc.set.call(this, t);
                                },
                                get: function () {
                                    return origTitleDesc.get.call(this);
                                }
                            });
                        }
                    }

                    if (ElProto && !ElProto.__qxSyncSetAttrPatched) {
                        ElProto.__qxSyncSetAttrPatched = true;
                        const origSetAttr = ElProto.setAttribute;
                        if (origSetAttr) {
                            ElProto.setAttribute = function (name, val) {
                                if (!window.__qxExtPaused && !(pageWin && pageWin.__qxExtPaused)) {
                                    if (typeof val === 'string' && val.length > 0) {
                                        if (val.indexOf('icon-academic') !== -1) {
                                            const rootNode = typeof this.getRootNode === 'function' ? this.getRootNode() : null;
                                            const inShadow = Boolean(rootNode && rootNode.nodeType === 11);
                                            const inLightHeaderOutsideTrigger = Boolean(
                                                !inShadow &&
                                                this.closest &&
                                                this.closest('header, .v2KPX, .QE4Zb, .uoy2n') &&
                                                !this.closest('qx-usermenu-trigger, .qx-live-trigger-proxy, .grOBD, .p0Ijl') &&
                                                (document.querySelector('.qx-live-trigger-proxy') || [...document.querySelectorAll('qx-usermenu-trigger')].some(t => getAccessibleShadow(t)))
                                            );
                                            if (inLightHeaderOutsideTrigger) {
                                                const svgHost = this.tagName?.toLowerCase() === 'svg' ? this : this.closest('svg');
                                                if (svgHost) hideExtraLevelSvg(svgHost);
                                            } else {
                                                const tierId = typeof getLevel === 'function' ? getLevel(typeof lastValidBalance === 'number' ? lastValidBalance : 0) : 'icon-profile-level-standart';
                                                val = val.replace(/icon-academic/g, tierId);
                                            }
                                        }
                                        if ((val.indexOf('d') !== -1 || val.indexOf('D') !== -1) && !window.__qxWritingOwnLive && !(pageWin && pageWin.__qxWritingOwnLive) && /^(?:data-(?:label|type|mode|name|account(?:-type)?)|aria-label|title|label)$/i.test(String(name || ''))) {
                                            if (isInsideHeaderDeep(this, val) && !isProtectedNode(this, val) && /\bdemo\b/i.test(stripZeroWidth(val))) {
                                                const cv = stripZeroWidth(val).trim();
                                                if (/^demo$/i.test(cv)) {
                                                    val = val === 'demo' ? 'live' : (val === 'Demo' ? 'Live' : 'LIVE');
                                                } else if (/^demo\s+account$/i.test(cv)) {
                                                    val = val === val.toLowerCase() ? 'live account' : 'LIVE ACCOUNT';
                                                }
                                            }
                                        }
                                    }
                                    if ((name === 'checked' || (typeof name === 'string' && name.length === 7 && name.toLowerCase() === 'checked')) && this.tagName === 'INPUT' && this.type === 'radio' && !this.closest?.('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal')) {
                                        const row = this.closest?.('li, [role="menuitem"], [role="option"], [data-qx-account]');
                                        const isDemoR = this.value === 'demo' || Boolean(row && (row.getAttribute('data-qx-account') === 'demo' || /demo\s+account/i.test(row.textContent || '') || row.querySelector('a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"], input[value="demo"]')));
                                        const isLiveR = !isDemoR && (this.value === 'live' || Boolean(row && (row.getAttribute('data-qx-account') === 'live' || /live\s+account/i.test(row.textContent || ''))));
                                        if (isDemoR) return;
                                        if (isLiveR) val = 'checked';
                                    }
                                }
                                return origSetAttr.call(this, name, val);
                            };
                        }
                    }

                    if (InputProto && !InputProto.__qxCheckedGuarded) {
                        InputProto.__qxCheckedGuarded = true;
                        const origCheckedDesc = Object.getOwnPropertyDescriptor(InputProto, 'checked');
                        if (origCheckedDesc && origCheckedDesc.set && origCheckedDesc.configurable !== false) {
                            Object.defineProperty(InputProto, 'checked', {
                                configurable: true,
                                enumerable: origCheckedDesc.enumerable !== false,
                                get: function () {
                                    return origCheckedDesc.get.call(this);
                                },
                                set: function (val) {
                                    if (!window.__qxExtPaused && !(pageWin && pageWin.__qxExtPaused) && this.type === 'radio' && !this.closest?.('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal')) {
                                        const inAccountScope = this.value === 'demo' || this.value === 'live' || this.classList?.contains('r29tN') || Boolean(this.closest?.('.grOBD, .p0Ijl, [data-qx-account]'));
                                        if (inAccountScope) {
                                            const row = this.closest?.('li, [role="menuitem"], [role="option"], [data-qx-account]');
                                            const isDemoR = this.value === 'demo' || Boolean(row && (row.getAttribute('data-qx-account') === 'demo' || /demo\s+account/i.test(row.textContent || '') || row.querySelector('a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"], input[value="demo"], svg[class*="pencil"], svg[class*="refresh"]')));
                                            const isLiveR = !isDemoR && (this.value === 'live' || Boolean(row && (row.getAttribute('data-qx-account') === 'live' || /live\s+account/i.test(row.textContent || ''))));
                                            if (isDemoR) val = false;
                                            else if (isLiveR) val = true;
                                        }
                                    }
                                    return origCheckedDesc.set.call(this, val);
                                }
                            });
                        }
                    }
                } catch (e) {}
            }

            patchServerDomSettersOnWin(window);
            if (pageWin && pageWin !== window) patchServerDomSettersOnWin(pageWin);
        } catch (e) {}
    })();

    // --- 5. CLEANUP PREVIOUS INSTANCES ---
    window.qxLiveObserver?.disconnect();
    clearInterval(window.qxUrlForceInterval);
    clearInterval(window.qxBalanceInterval);
    clearInterval(window.qxProfitLine);
    window.qxProfitLine = null;
    document.getElementById('qx-combined-style')?.remove();
    document.getElementById('qx-profit-line-style')?.remove();
    document.getElementById('qx-deep-fix')?.remove();
    document.getElementById('qx-gear-btn')?.remove();
    document.getElementById('qx-tx-overlay')?.remove();

    // --- 6. URL & TITLE GUARDS ---
    try {
        if (/\/demo-trade/i.test(window.location.pathname || '') || /demo-trade/i.test(window.location.href || '')) {
            sessionStorage.setItem('qxSessionIsDemo', '1');
            localStorage.setItem('qxStickyDemoMode', '1');
        }
    } catch (e) {}
    const cleanUrl = () => {
        if (window.__qxExtPaused) return;
        if (window.location.pathname.includes('demo-trade')) {
            try {
                sessionStorage.setItem('qxSessionIsDemo', '1');
                localStorage.setItem('qxStickyDemoMode', '1');
            } catch (e) {}
            const cleanPath = window.location.pathname.replace('demo-trade', 'trade') + (window.location.search || '') + (window.location.hash || '');
            try {
                window.history.replaceState(window.history.state, '', cleanPath);
            } catch (e) {}
        }
    };

    const cleanTitle = () => {
        if (window.__qxExtPaused) return;
        if (document.title.toLowerCase().includes('demo')) {
            document.title = document.title.replace(/demo/gi, 'Live');
        }
    };

    if (!window.qxHistoryPatched) {
        window.qxHistoryPatched = true;
        const originalPushState = history.pushState;
        const originalReplaceState = window.__qxOrigReplaceState || history.replaceState;
        window.__qxOrigReplaceState = originalReplaceState;
        history.pushState = function (state, title, url) {
            if (!window.__qxExtPaused && url && typeof url === 'string' && url.includes('demo-trade')) {
                try {
                    sessionStorage.setItem('qxSessionIsDemo', '1');
                    localStorage.setItem('qxStickyDemoMode', '1');
                } catch (e) {}
                url = url.replace('demo-trade', 'trade');
            }
            const res = originalPushState.apply(this, arguments);
            cachedTxHeaderRow = null;
            lastTxScanAt = 0;
            cachedLeaderboardListContainer = null;
            cachedLeaderboardCard = null;
            cleanTitle();
            setTimeout(() => { try { if (!window.__qxExtPaused && typeof renderFakePaymentsHistory === 'function') renderFakePaymentsHistory(true); } catch (e) {} }, 60);
            return res;
        };
        history.replaceState = function (state, title, url) {
            if (!window.__qxExtPaused && url && typeof url === 'string' && url.includes('demo-trade')) {
                try {
                    sessionStorage.setItem('qxSessionIsDemo', '1');
                    localStorage.setItem('qxStickyDemoMode', '1');
                } catch (e) {}
                url = url.replace('demo-trade', 'trade');
            }
            const res = originalReplaceState.apply(this, arguments);
            cachedTxHeaderRow = null;
            lastTxScanAt = 0;
            cachedLeaderboardListContainer = null;
            cachedLeaderboardCard = null;
            cleanTitle();
            setTimeout(() => { try { if (!window.__qxExtPaused && typeof renderFakePaymentsHistory === 'function') renderFakePaymentsHistory(true); } catch (e) {} }, 60);
            return res;
        };

    }

    cleanUrl();
    cleanTitle();

    window.addEventListener('popstate', () => {
        cachedTxHeaderRow = null;
        lastTxScanAt = 0;
        cachedLeaderboardListContainer = null;
        cachedLeaderboardCard = null;
        cleanUrl();
        cleanTitle();
        setTimeout(() => { try { if (!window.__qxExtPaused && typeof renderFakePaymentsHistory === 'function') renderFakePaymentsHistory(true); } catch (e) {} }, 60);
    });

    window.qxUrlForceInterval = setInterval(() => {
        if (window.__qxExtPaused || document.hidden) return;
        if (window.location.href.includes('demo-trade')) {
            try {
                window.history.replaceState({}, '', window.location.href.replace('demo-trade', 'trade'));
            } catch (e) {}
        }
        cleanTitle();
    }, 500);

    // --- 7. CORE HELPERS (REAL LIVE BALANCE + CACHED FALLBACK + EXACT CIRCULAR FLAGS) ---
    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function parseDollarAmount(text) {
        if (!text || !text.includes('$')) return null;
        const match = text.match(/(?:\$\s*([\d,]+(?:\.\d+)?)|([\d,]+(?:\.\d+)?)\s*\$)/);
        if (!match) return null;
        const n = parseFloat((match[1] || match[2] || '').replace(/,/g, ''));
        return (Number.isFinite(n) && n >= 0 && n < 100000000) ? n : null;
    }

    function formatUsd(num) {
        return '$' + Number(num || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    let lastValidBalance = null;

    function getAccessibleShadow(el) {
        if (!el) return null;
        try {
            if (el.shadowRoot) return el.shadowRoot;
            if (typeof window.__qxGetShadowRoot === 'function') {
                const s = window.__qxGetShadowRoot(el);
                if (s && (!s.host || s.host === el)) return s;
            }
            if (pageWin && typeof pageWin.__qxGetShadowRoot === 'function') {
                const ps = pageWin.__qxGetShadowRoot(el);
                if (ps && (!ps.host || ps.host === el)) return ps;
            }
            if (window.__qxShadowMap && window.__qxShadowMap.get(el)) {
                return window.__qxShadowMap.get(el);
            }
            if (pageWin && pageWin.__qxShadowMap && pageWin.__qxShadowMap.get(el)) {
                return pageWin.__qxShadowMap.get(el);
            }
            if (el.__zeroxShadowRoot) return el.__zeroxShadowRoot;
            for (const sr of trackedShadowRoots) {
                if (sr && sr.host === el) return sr;
            }
            if (el.localName === 'qx-usermenu-trigger') {
                const trigCount = document.querySelectorAll('qx-usermenu-trigger').length;
                if (typeof window.__qxEnsureUsermenuShadow === 'function') {
                    const es = window.__qxEnsureUsermenuShadow(el);
                    if (es && (es.host === el || (!es.host && trigCount <= 1))) return es;
                }
                const cand = window.__qxUsermenuShadow || (pageWin && pageWin.__qxUsermenuShadow) || null;
                if (cand && (cand.host === el || (!cand.host && trigCount <= 1))) {
                    return cand;
                }
            }
        } catch (e) {}
        return null;
    }

    function extractBalanceFromObj(obj, preferDemo, depth) {
        if (!obj || typeof obj !== 'object') return null;
        const d = depth || 0;
        if (typeof obj.children === 'string' && obj.children.includes('$')) {
            const n = parseDollarAmount(obj.children);
            if (n !== null) return n;
        }
        if (typeof obj.demoBalance === 'number' && typeof obj.liveBalance === 'number') {
            return (preferDemo || obj.isDemo) ? obj.demoBalance : obj.liveBalance;
        }
        for (const pk of ['balance', 'amount', 'demoBalance', 'liveBalance']) {
            if (typeof obj[pk] === 'number' && Number.isFinite(obj[pk])) return obj[pk];
            if (typeof obj[pk] === 'string') {
                const n = parseDollarAmount(obj[pk].includes('$') ? obj[pk] : '$' + obj[pk]);
                if (n !== null) return n;
            }
        }
        if (d < 2) {
            for (const subKey of ['account', 'activeAccount', 'currentAccount', 'user', 'profile', 'state', 'data', 'value', 'store']) {
                const sub = obj[subKey];
                if (sub && typeof sub === 'object') {
                    const sb = extractBalanceFromObj(sub, preferDemo, d + 1);
                    if (sb !== null) return sb;
                }
            }
        }
        return null;
    }

    function readReactPropsBalance(el) {
        if (!el) return null;
        const preferDemo = isStickyDemoActive();
        try {
            for (const directProp of ['balance', 'amount', 'demoBalance', 'liveBalance']) {
                if (typeof el[directProp] === 'number' && Number.isFinite(el[directProp])) return el[directProp];
            }
            const keys = Object.keys(el);
            for (let i = 0; i < keys.length; i++) {
                const k = keys[i];
                if (!k.startsWith('__reactProps$') && !k.startsWith('__reactFiber$') && !k.startsWith('__reactContainer$')) continue;
                const obj = el[k];
                const props = (k.startsWith('__reactFiber$') || k.startsWith('__reactContainer$')) ? obj?.memoizedProps : obj;
                const directBal = extractBalanceFromObj(props, preferDemo);
                if (directBal !== null) return directBal;
                let fib = (k.startsWith('__reactFiber$') || k.startsWith('__reactContainer$')) ? obj?.return : null;
                for (let d = 0; d < 18 && fib; d++) {
                    const b1 = extractBalanceFromObj(fib.memoizedProps, preferDemo) ?? extractBalanceFromObj(fib.pendingProps, preferDemo);
                    if (b1 !== null) return b1;
                    let st = fib.memoizedState;
                    for (let s = 0; s < 6 && st; s++) {
                        const b2 = extractBalanceFromObj(st.memoizedState, preferDemo);
                        if (b2 !== null) return b2;
                        st = st.next;
                    }
                    fib = fib.return;
                }
            }
        } catch (e) {}
        return null;
    }

    function isStickyDemoActive() {
        try {
            return (
                Boolean(window.__qxConfirmedDemoThisLoad) ||
                sessionStorage.getItem('qxSessionIsDemo') === '1' ||
                localStorage.getItem('qxStickyDemoMode') === '1' ||
                /demo-trade/i.test(location.href)
            );
        } catch (e) {
            return false;
        }
    }

    function readTriggerIsDemoFlag(el) {
        if (!el) return null;
        try {
            const keys = Object.keys(el);
            for (let i = 0; i < keys.length; i++) {
                const k = keys[i];
                if (!k.startsWith('__reactProps$') && !k.startsWith('__reactFiber$') && !k.startsWith('__reactContainer$')) continue;
                const obj = el[k];
                const props = (k.startsWith('__reactFiber$') || k.startsWith('__reactContainer$')) ? obj?.memoizedProps : obj;
                if (props && typeof props.isDemo === 'boolean') return props.isDemo;
                let fib = (k.startsWith('__reactFiber$') || k.startsWith('__reactContainer$')) ? obj?.return : null;
                for (let d = 0; d < 12 && fib; d++) {
                    const p = fib.memoizedProps;
                    if (p && typeof p.isDemo === 'boolean') return p.isDemo;
                    if (p && p.account && typeof p.account.isDemo === 'boolean') return p.account.isDemo;
                    fib = fib.return;
                }
            }
        } catch (e) {}
        return null;
    }

    let demoRecoveryTriggered = false;
    function maybeRecoverDemoBackend(shadowBal, reactBal, triggerEl) {
        if (demoRecoveryTriggered || window.__qxSwitchingToDemo || !isStickyDemoActive()) return;
        try {
            const lastLock = parseInt(sessionStorage.getItem('qxDemoRecoverAt') || '0', 10);
            if (lastLock && Date.now() - lastLock < 8000) return;

            const isDemoReact = readTriggerIsDemoFlag(triggerEl) ?? readTriggerIsDemoFlag(triggerEl?.parentElement);
            const liveRowActive = Boolean(document.querySelector('[data-qx-account="live"][data-qx-native-was-active="1"], .grOBD a[href*="/trade"]:not([href*="demo-trade"]).active'));
            const demoLinkActive = Boolean(document.querySelector('.grOBD a[href*="demo-trade"].active, .grOBD li.Qx5RW a[href*="demo-trade"]'));
            const confirmedOnRealLive = !demoLinkActive && (isDemoReact === false || liveRowActive);
            if (!confirmedOnRealLive) return;

            demoRecoveryTriggered = true;
            sessionStorage.setItem('qxDemoRecoverAt', String(Date.now()));
            if (typeof window.__qxSwitchToDemo === 'function') {
                window.__qxSwitchToDemo(1);
            }
        } catch (e) {}
    }

    function getBalance() {
        const preferDemo = isStickyDemoActive();
        discoverHeaderUsermenuShadows(false);
        const triggers = [...document.querySelectorAll('qx-usermenu-trigger, [class*="usermenu" i]')].filter(el => el && !el.closest?.('.grOBD, .p0Ijl, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay'));
        if (triggers.length > 1) {
            triggers.sort((a, b) => {
                const ar = typeof a.getBoundingClientRect === 'function' ? a.getBoundingClientRect().width : 0;
                const br = typeof b.getBoundingClientRect === 'function' ? b.getBoundingClientRect().width : 0;
                return (br > 0 ? 1 : 0) - (ar > 0 ? 1 : 0);
            });
        }

        for (let ti = 0; ti < triggers.length; ti++) {
            const trigger = triggers[ti];
            const shadow = getAccessibleShadow(trigger);
            if (shadow) {
                const balEl = shadow.querySelector('.balance, .text .balance, [class*="balance"]');
                const rawShadowBal = (balEl?.textContent || '').replace(/[€£₹৳]/g, '$');
                const n = parseDollarAmount(rawShadowBal);
                if (n !== null && Number.isFinite(n)) {
                    lastValidBalance = n;
                    if (preferDemo && n === 0) maybeRecoverDemoBackend(n, null, trigger);
                    return n;
                }
            }
            const reactBal =
                readReactPropsBalance(trigger) ??
                readReactPropsBalance(trigger.parentElement) ??
                readReactPropsBalance(trigger.closest('.uoy2n, .QE4Zb, .v2KPX')) ??
                readReactPropsBalance(document.querySelector('header'));
            if (reactBal !== null && Number.isFinite(reactBal)) {
                lastValidBalance = reactBal;
                return reactBal;
            }
            for (const attrName of ['balance', 'amount', 'data-balance']) {
                const attrVal = trigger.getAttribute(attrName);
                if (attrVal !== null && attrVal.trim() !== '') {
                    const normAttr = attrVal.replace(/[€£₹৳]/g, '$');
                    const n = parseDollarAmount(normAttr.includes('$') ? normAttr : '$' + normAttr);
                    if (n !== null && Number.isFinite(n)) {
                        lastValidBalance = n;
                        return n;
                    }
                }
            }
        }
        const shadowBalSources = [trackedShadowRoots, allCapturedShadows];
        for (let si = 0; si < shadowBalSources.length; si++) {
            for (const sr of shadowBalSources[si]) {
                if (!sr) continue;
                if (si === 1 && !shadowLooksLikeAccountTrigger(sr)) continue;
                const balEl = sr.querySelector('.balance, .text .balance, [class*="balance"]');
                const rawSrBal = (balEl?.textContent || (si === 0 ? sr.textContent : '') || '').replace(/[€£₹৳]/g, '$');
                const n = parseDollarAmount(rawSrBal);
                if (n !== null && Number.isFinite(n)) {
                    lastValidBalance = n;
                    return n;
                }
            }
        }

        const headerEl = document.querySelector('header, .header, [class*="header" i]');
        if (headerEl) {
            const hEls = headerEl.querySelectorAll('*');
            for (let i = 0; i < hEls.length && i < 80; i++) {
                const sr = hEls[i].shadowRoot || hEls[i].__zeroxShadowRoot;
                if (!sr) continue;
                const balEl = sr.querySelector('.balance, .text .balance, [class*="balance"]');
                const rawHBal = (balEl?.textContent || sr.textContent || '').replace(/[€£₹৳]/g, '$');
                const n = parseDollarAmount(rawHBal);
                if (n !== null && Number.isFinite(n)) {
                    lastValidBalance = n;
                    return n;
                }
            }
        }

        const headerCandidates = document.querySelectorAll('.zt1hG, .RyAkb .uoy2n, .uoy2n, .QE4Zb, .v2KPX, header [class*="balance" i], header [class*="account" i], header [class*="user" i], header button, header [role="button"], header a');
        for (const el of headerCandidates) {
            if (el.closest('.qx-live-trigger-proxy, .grOBD, .p0Ijl, [data-qx-account], #settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal')) continue;
            const text = (el.textContent || '').trim();
            if (!/[$€£₹৳]/.test(text) || /daily limit|deposit/i.test(text)) continue;
            const normText = text.replace(/[€£₹৳]/g, '$');
            const n = parseDollarAmount(normText);
            if (n !== null && Number.isFinite(n)) {
                lastValidBalance = n;
                return n;
            }
        }

        const preferredRow = preferDemo
            ? (document.querySelector('[data-qx-account="demo"]') || document.querySelector('.grOBD a[href*="demo-trade"]')?.closest('li') || document.querySelector('.grOBD li:nth-child(2)'))
            : document.querySelector('.grOBD li.Qx5RW, .grOBD a.active');
        if (preferredRow) {
            const bEl = preferredRow.querySelector('b.YnoT0, b, [class*="balance"]');
            if (bEl) {
                const rBal = readReactPropsBalance(bEl);
                if (rBal !== null && Number.isFinite(rBal)) {
                    lastValidBalance = rBal;
                    return rBal;
                }
                if (!bEl.dataset.qxOrigDemoText && bEl.getAttribute('data-qx-demo-balance') !== '1') {
                    const n = parseDollarAmount(bEl.textContent || '');
                    if (n !== null && Number.isFinite(n)) {
                        lastValidBalance = n;
                        return n;
                    }
                }
            }
        }

        if (lastValidBalance !== null) return lastValidBalance;
        return null;
    }

    let lastBonusScanAt = 0;
    const PROMO_BANNER_RE = /get\s*(?:a\s*)?50%|50%\s*(?:bonus|on\s*(?:your\s*)?deposit)|bonus\s*(?:on|up\s*to).*deposit|take\s*advantage\s*of\s*the\s*promo|limited-?time\s*offer|promo\s*code.*50%/i;
    const SHORT_DEPOSIT_BTN_RE = /^(?:\+\s*)?(?:deposit|top\s*up)(?:\s*\+?\s*\d+%(?:\s*bonus)?)?$/i;

    function isProtectedNonBannerEl(el) {
        if (!el || el.nodeType !== 1) return true;
        if (
            el === document.body ||
            el === document.documentElement ||
            el.id === 'root' ||
            el.id === 'app' ||
            el.tagName === 'HEADER' ||
            el.tagName === 'NAV' ||
            el.tagName === 'MAIN' ||
            el.tagName === 'FOOTER' ||
            el.classList.contains('RyAkb')
        ) {
            return true;
        }
        if (el.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal, .qx-custom-trader-popover, qx-usermenu-trigger, .qx-live-trigger-proxy, .uoy2n, .QE4Zb, .v2KPX, .grOBD, .p0Ijl, [class*="leaderboard" i], [class*="notification" i], [class*="bell" i], .header__notifications, .header__deposit, [class*="logo" i], [data-testid*="logo" i], a[href="/"], a[href="/en"], a[href="/en/trade"], a[href="/trade"]')) {
            return true;
        }
        if (el.querySelector && el.querySelector('header, nav, main, canvas, qx-usermenu-trigger, .qx-live-trigger-proxy, .uoy2n, .QE4Zb, .v2KPX, .grOBD, .p0Ijl, [class*="notification" i], [class*="bell" i], .header__notifications, .header__deposit, [class*="logo" i], [data-testid*="logo" i]')) {
            return true;
        }
        const cleanTxt = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (!cleanTxt || cleanTxt.length > 360) return true;
        if (!PROMO_BANNER_RE.test(cleanTxt)) return true;
        if (/\b(?:live|demo)\b/i.test(cleanTxt) || /\$\s*[\d,]+/.test(cleanTxt)) return true;
        if (SHORT_DEPOSIT_BTN_RE.test(cleanTxt)) return true;
        try {
            const rect = typeof el.getBoundingClientRect === 'function' ? el.getBoundingClientRect() : null;
            if (rect && rect.height > 125) return true;
        } catch (e) {}
        return false;
    }

    function unhideProtectedBannerMistake(el) {
        if (!el || el.nodeType !== 1) return;
        el.classList.remove('qx-bonus-banner-hidden');
        if (el.style.display === 'none') el.style.removeProperty('display');
        if (el.style.visibility === 'hidden') el.style.removeProperty('visibility');
        if (el.style.pointerEvents === 'none') el.style.removeProperty('pointer-events');
    }

    function hideBannerBox(el) {
        if (isProtectedNonBannerEl(el)) return;
        let target = el;
        for (let up = 0; up < 5 && target.parentElement && target.parentElement !== document.body; up++) {
            const p = target.parentElement;
            if (isProtectedNonBannerEl(p) || p.childElementCount > 18) break;
            target = p;
        }
        if (isProtectedNonBannerEl(target)) return;
        if (!target.classList.contains('qx-bonus-banner-hidden')) {
            target.classList.add('qx-bonus-banner-hidden');
        }
        if (target.style.display !== 'none') {
            target.style.setProperty('display', 'none', 'important');
            target.style.setProperty('visibility', 'hidden', 'important');
            target.style.setProperty('pointer-events', 'none', 'important');
        }
    }

    let lastBonusBodyWalkerAt = 0;
    function removeBonusBanner(force) {
        const now = performance.now();
        if (!force && now - lastBonusScanAt < 2500) return;
        lastBonusScanAt = now;
        document.querySelectorAll('.qx-bonus-banner-hidden').forEach(hiddenEl => {
            if (isProtectedNonBannerEl(hiddenEl)) unhideProtectedBannerMistake(hiddenEl);
        });
        const promoCandidates = document.querySelectorAll('[class*="promo" i], [class*="bonus" i], [class*="banner" i], [class*="offer" i], a[href*="deposit" i]');
        for (let i = 0; i < promoCandidates.length; i++) {
            const el = promoCandidates[i];
            if (el.childElementCount > 24 || isProtectedNonBannerEl(el)) continue;
            if (el.classList.contains('qx-bonus-banner-hidden') && el.style.display === 'none') continue;
            hideBannerBox(el);
        }
        if (document.body && (force || now - lastBonusBodyWalkerAt >= 5000)) {
            lastBonusBodyWalkerAt = now;
            const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
            let tn;
            while ((tn = tw.nextNode())) {
                const v = tn.nodeValue;
                if (!v || v.length > 240) continue;
                if (v.indexOf('50%') === -1 && v.indexOf('bonus') === -1 && v.indexOf('Bonus') === -1 && v.indexOf('BONUS') === -1 && v.indexOf('promo') === -1 && v.indexOf('Promo') === -1) continue;
                const p = tn.parentElement;
                if (!p || p.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal, .qx-bonus-banner-hidden')) continue;
                const box = p.closest('div, section, aside, a, article') || p;
                if (box && box.childElementCount <= 24 && !box.classList.contains('qx-bonus-banner-hidden') && !isProtectedNonBannerEl(box)) {
                    hideBannerBox(box);
                }
            }
        }
    }

    const currentInitBal = getBalance();
    const initTrig = document.querySelector('qx-usermenu-trigger');
    const canInitAutoCap = Boolean(
        !window.__qxSwitchingToDemo &&
        currentInitBal !== null &&
        currentInitBal > 0 &&
        (isStickyDemoActive() || initTrig?.dataset?.qxRealAccount === 'demo' || !document.querySelector('a[href*="demo-trade"], [data-qx-account="demo"]'))
    );
    if (canInitAutoCap && (!window.qxCustomStartingCapital || window.qxCustomStartingCapital === '0')) {
        const memInitCap = String(LB_MEM_STATE.startingCapital || '').trim();
        if (!memInitCap || (memInitCap === '0' && !LB_MEM_STATE.zeroCapSet)) {
            window.qxCustomStartingCapital = String(currentInitBal);
            LB_MEM_STATE.startingCapital = window.qxCustomStartingCapital;
            LB_MEM_STATE.manualStartCap = false;
            panelConfig.startingCapital = window.qxCustomStartingCapital;
        }
    }
    window.__qxResetZeroInitCap = function (forceClearAutoCap) {
        const mem = window.__qxLbMemState || LB_MEM_STATE;
        if (!mem.manualStartCap && (forceClearAutoCap || !mem.zeroCapSet)) {
            mem.startingCapital = '';
            window.qxCustomStartingCapital = '';
            panelConfig.startingCapital = '';
            window.__qxResetAutoCapPending = true;
        } else if (!mem.zeroCapSet && (!mem.startingCapital || String(mem.startingCapital).trim() === '0')) {
            mem.startingCapital = '';
            window.qxCustomStartingCapital = '';
            panelConfig.startingCapital = '';
        }
        lastValidBalance = null;
        lastKnownBalance = null;
        lastLbSignature = '';
    };

    const DEFAULT_USER_AVATAR_SVG =
        'data:image/svg+xml;base64,' +
        btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#2c3549"/><circle cx="12" cy="9.2" r="3.6" fill="#9aa4b8"/><path d="M5.5 19.6c.4-3.1 2.9-5.2 6.5-5.2s6.1 2.1 6.5 5.2" fill="#9aa4b8"/></svg>');

    function svgFlagUri(innerSvg) {
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${innerSvg}</svg>`
        );
    }

    const BD_INNER_SVG = '<circle cx="32" cy="32" r="32" fill="#006a4e"/><circle cx="28.5" cy="32" r="11.5" fill="#f42a41"/>';
    const COUNTRY_FLAG_SVG_INNER = {
        bd: BD_INNER_SVG,
        in: '<rect width="64" height="21.33" fill="#FF9933"/><rect y="21.33" width="64" height="21.34" fill="#FFFFFF"/><rect y="42.67" width="64" height="21.33" fill="#138808"/><circle cx="32" cy="32" r="8.2" fill="none" stroke="#000080" stroke-width="2"/><circle cx="32" cy="32" r="2.2" fill="#000080"/>',
        pk: '<rect width="64" height="64" fill="#01411C"/><rect width="16" height="64" fill="#FFFFFF"/><circle cx="41" cy="32" r="13" fill="#FFFFFF"/><circle cx="44.5" cy="29.5" r="11" fill="#01411C"/><polygon points="46,23 47.4,27.2 51.8,27.2 48.2,29.8 49.6,34 46,31.4 42.4,34 43.8,29.8 40.2,27.2 44.6,27.2" fill="#FFFFFF"/>',
        us: '<rect width="64" height="64" fill="#B22234"/><rect y="7" width="64" height="6" fill="#fff"/><rect y="19" width="64" height="6" fill="#fff"/><rect y="31" width="64" height="6" fill="#fff"/><rect y="43" width="64" height="6" fill="#fff"/><rect y="55" width="64" height="6" fill="#fff"/><rect width="30" height="34" fill="#3C3B6E"/><circle cx="8" cy="8" r="1.6" fill="#fff"/><circle cx="16" cy="8" r="1.6" fill="#fff"/><circle cx="24" cy="8" r="1.6" fill="#fff"/><circle cx="12" cy="15" r="1.6" fill="#fff"/><circle cx="20" cy="15" r="1.6" fill="#fff"/><circle cx="8" cy="22" r="1.6" fill="#fff"/><circle cx="16" cy="22" r="1.6" fill="#fff"/><circle cx="24" cy="22" r="1.6" fill="#fff"/>',
        gb: '<rect width="64" height="64" fill="#012169"/><path d="M0 0L64 64M64 0L0 64" stroke="#fff" stroke-width="11"/><path d="M0 0L64 64M64 0L0 64" stroke="#C8102E" stroke-width="5.5"/><path d="M32 0V64M0 32H64" stroke="#fff" stroke-width="16"/><path d="M32 0V64M0 32H64" stroke="#C8102E" stroke-width="9.5"/>',
        ae: '<rect x="18" y="0" width="46" height="21.33" fill="#00732F"/><rect x="18" y="21.33" width="46" height="21.34" fill="#FFFFFF"/><rect x="18" y="42.67" width="46" height="21.33" fill="#000000"/><rect width="18" height="64" fill="#FF0000"/>',
        sa: '<rect width="64" height="64" fill="#006C35"/><rect x="14" y="24" width="36" height="5" rx="2.5" fill="#fff"/><rect x="14" y="39" width="36" height="4" rx="2" fill="#fff"/><polygon points="48,37 54,41 48,45" fill="#fff"/>',
        my: '<rect width="64" height="64" fill="#CC0001"/><rect y="8" width="64" height="6" fill="#fff"/><rect y="20" width="64" height="6" fill="#fff"/><rect y="32" width="64" height="6" fill="#fff"/><rect y="44" width="64" height="6" fill="#fff"/><rect y="56" width="64" height="6" fill="#fff"/><rect width="34" height="34" fill="#010066"/><circle cx="16" cy="17" r="9.5" fill="#FFCC00"/><circle cx="19" cy="17" r="7.5" fill="#010066"/><circle cx="24" cy="17" r="4" fill="#FFCC00"/>',
        sg: '<rect width="64" height="32" fill="#EF3340"/><rect y="32" width="64" height="32" fill="#FFFFFF"/><circle cx="22" cy="16" r="8.5" fill="#fff"/><circle cx="25.5" cy="16" r="7" fill="#EF3340"/>',
        id: '<rect width="64" height="32" fill="#FF0000"/><rect y="32" width="64" height="32" fill="#FFFFFF"/>',
        br: '<rect width="64" height="64" fill="#009C3B"/><polygon points="32,10 56,32 32,54 8,32" fill="#FFDF00"/><circle cx="32" cy="32" r="12" fill="#002776"/><path d="M21 30.5 Q32 25 43 34" stroke="#fff" stroke-width="2.5" fill="none"/>',
        tr: '<rect width="64" height="64" fill="#E30A17"/><circle cx="27" cy="32" r="12" fill="#fff"/><circle cx="30" cy="32" r="9.5" fill="#E30A17"/><polygon points="40,32 45,33.7 42,29.5 42,34.5 45,30.3" fill="#fff"/>',
        ng: '<rect width="21.33" height="64" fill="#008751"/><rect x="21.33" width="21.34" height="64" fill="#FFFFFF"/><rect x="42.67" width="21.33" height="64" fill="#008751"/>',
        za: '<rect width="64" height="32" fill="#E03C31"/><rect y="32" width="64" height="32" fill="#001489"/><polygon points="0,0 28,24 64,24 64,40 28,40 0,64" fill="#007749"/><polygon points="0,8 22,32 0,56" fill="#000"/>',
        ca: '<rect width="16" height="64" fill="#FF0000"/><rect x="16" width="32" height="64" fill="#FFFFFF"/><rect x="48" width="16" height="64" fill="#FF0000"/><polygon points="32,14 36,26 46,24 39,33 42,40 32,37 32,50 30,50 30,37 22,40 25,33 18,24 28,26" fill="#FF0000"/>',
        au: '<rect width="64" height="64" fill="#00008B"/><rect width="28" height="28" fill="#012169"/><path d="M14 0V28M0 14H28" stroke="#fff" stroke-width="6"/><path d="M14 0V28M0 14H28" stroke="#E4002B" stroke-width="3"/><circle cx="48" cy="18" r="3" fill="#fff"/><circle cx="42" cy="32" r="2.6" fill="#fff"/><circle cx="52" cy="36" r="2.6" fill="#fff"/><circle cx="47" cy="48" r="3" fill="#fff"/><circle cx="16" cy="46" r="4.5" fill="#fff"/>',
        de: '<rect width="64" height="21.33" fill="#000000"/><rect y="21.33" width="64" height="21.34" fill="#DD0000"/><rect y="42.67" width="64" height="21.33" fill="#FFCE00"/>',
        fr: '<rect width="21.33" height="64" fill="#0055A4"/><rect x="21.33" width="21.34" height="64" fill="#FFFFFF"/><rect x="42.67" width="21.33" height="64" fill="#EF4135"/>',
        it: '<rect width="21.33" height="64" fill="#009246"/><rect x="21.33" width="21.34" height="64" fill="#FFFFFF"/><rect x="42.67" width="21.33" height="64" fill="#CE2B37"/>',
        es: '<rect width="64" height="16" fill="#AA151B"/><rect y="16" width="64" height="32" fill="#F1BF00"/><rect y="48" width="64" height="16" fill="#AA151B"/>'
    };

    const BD_QUOTEX_EXACT_SVG = 'data:image/svg+xml;base64,' + btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${BD_INNER_SVG}</svg>`);

    const EXACT_COUNTRY_FLAG_SVGS = Object.keys(COUNTRY_FLAG_SVG_INNER).reduce((acc, k) => {
        acc[k] = k === 'bd' ? BD_QUOTEX_EXACT_SVG : svgFlagUri(`<clipPath id="qxFc_${k}"><circle cx="32" cy="32" r="32"/></clipPath><g clip-path="url(#qxFc_${k})">${COUNTRY_FLAG_SVG_INNER[k]}</g>`);
        return acc;
    }, {});

    function getCircularFlagSvgMarkup(countryCode) {
        const code = String(countryCode || 'bd').trim().toLowerCase();
        const inner = COUNTRY_FLAG_SVG_INNER[code];
        if (!inner) return null;
        if (code === 'bd') return inner;
        return `<defs><clipPath id="qxTopClip_${code}"><circle cx="32" cy="32" r="32"/></clipPath></defs><g clip-path="url(#qxTopClip_${code})">${inner}</g>`;
    }

    function getFlagIconUrl(countryCode) {
        const code = String(countryCode || 'bd').trim().toLowerCase();
        if (EXACT_COUNTRY_FLAG_SVGS[code]) return EXACT_COUNTRY_FLAG_SVGS[code];
        return `https://flagcdn.com/w80/${code}.png`;
    }

    function getUserAvatarUrl() {
        const memAvatar = typeof LB_MEM_STATE.profilePhotoUrl === 'string' ? LB_MEM_STATE.profilePhotoUrl.trim() : '';
        if (memAvatar) return memAvatar;
        if (window.qxCustomAvatar && typeof window.qxCustomAvatar === 'string' && window.qxCustomAvatar.trim()) {
            return window.qxCustomAvatar.trim();
        }
        if (panelConfig.customAvatar && typeof panelConfig.customAvatar === 'string' && panelConfig.customAvatar.trim()) {
            return panelConfig.customAvatar.trim();
        }
        return DEFAULT_USER_AVATAR_SVG;
    }

    // --- 8. INJECT STYLES ---
    const deepFixStyle = document.createElement('style');
    deepFixStyle.id = 'qx-deep-fix';
    deepFixStyle.textContent = `
        svg.icon-academic, svg[class*="academic" i], use[href*="icon-academic"], use[xlink\\:href*="icon-academic"], svg[data-qx-level-hidden="1"], svg[data-qx-academic-hidden="1"] {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            width: 0 !important;
            height: 0 !important;
            pointer-events: none !important;
        }
    `;
    (document.head || document.documentElement).appendChild(deepFixStyle);

    const style = document.createElement('style');
    style.id = 'qx-combined-style';
    style.textContent = `
        .qx-level-icon {
            width: 16px !important; height: 16px !important; min-width: 16px !important; max-width: 16px !important;
            min-height: 16px !important; max-height: 16px !important; display: inline-block !important;
            flex: 0 0 16px !important; margin-left: 0 !important; margin-right: 6px !important;
            padding: 0 !important; vertical-align: middle !important;
        }
        svg.icon-academic, svg[data-qx-academic-hidden="1"], svg[data-qx-level-hidden="1"] {
            display: none !important; visibility: hidden !important; opacity: 0 !important; width: 0 !important; height: 0 !important; pointer-events: none !important;
        }
        [data-qx-header-label="1"] {
            color: #0faf59 !important;
            font-weight: 700 !important;
            white-space: nowrap !important;
        }
        .usFyP, .qx-demo-watermark-hidden, [data-watermark] {
            display: none !important; opacity: 0 !important; visibility: hidden !important;
        }
    `;
    (document.head || document.documentElement).appendChild(style);

    const profitLineStyle = document.createElement('style');
    profitLineStyle.id = 'qx-profit-line-style';
    profitLineStyle.textContent = `
        .qx-profit-card{ position:relative!important; }
        .qx-profit-line{
            position:absolute!important; height:2px!important; left:10px!important; top:39px!important;
            width:0%; background:#0faf59; z-index:999999!important; pointer-events:none!important;
            transition: width .35s ease, background-color .2s ease!important;
        }
    `;
    (document.head || document.documentElement).appendChild(profitLineStyle);

    // --- 9. LEADERBOARD & PROFIT LOGIC ---
    let cachedLeaderboardCard = null;
    let lastLeaderboardCardScanAt = 0;
    let cachedLeaderboardListContainer = null;

    function isLeaderboardCardElement(el, allowTitleOverlap) {
        if (!el || !el.isConnected) return false;
        if (el.closest && el.closest('#settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay, .qx-custom-trader-popover')) return false;
        const t = stripZeroWidth(el.textContent || '').trim();
        if (t.length === 0 || t.length > 480 || !/[$€£₹৳]/.test(t) || !/(?:your|my)\s+(?:position|place|rank)/i.test(t)) return false;
        if (!allowTitleOverlap && /leader\s*board/i.test(t)) return false;
        if (/how\s+does\s+this\s+rating/i.test(t)) return false;
        const dollarCount = (t.match(/[$€£₹৳]\s*[\d,]+(?:\.\d+)?|[\d,]+(?:\.\d+)?\s*[$€£₹৳]/g) || []).length;
        if (dollarCount > 2) return false;
        return true;
    }

    function findLeaderboardCard(force) {
        if (cachedLeaderboardCard && (isLeaderboardCardElement(cachedLeaderboardCard, false) || isLeaderboardCardElement(cachedLeaderboardCard, true))) {
            return cachedLeaderboardCard;
        }
        cachedLeaderboardCard = null;
        const now = performance.now();
        if (!force && now - lastLeaderboardCardScanAt < 1200) return null;
        lastLeaderboardCardScanAt = now;

        const searchRoots = [document];
        const addRoot = (sr) => {
            if (sr && sr.nodeType === 11 && !searchRoots.includes(sr)) searchRoots.push(sr);
        };
        allCapturedShadows.forEach(addRoot);
        trackedShadowRoots.forEach(addRoot);
        try {
            const hostCands = document.querySelectorAll('aside, [role="complementary"], [role="dialog"], [class*="leader" i], [class*="rating" i], [class*="tournament" i], [class*="drawer" i], [class*="sidebar" i], [class*="panel" i]');
            for (let hi = 0; hi < hostCands.length && hi < 40; hi++) {
                const hc = hostCands[hi];
                addRoot(hc.shadowRoot || hc.__zeroxShadowRoot);
            }
            const customEls = document.body ? document.body.querySelectorAll('*') : [];
            let customChecked = 0;
            for (let ci = 0; ci < customEls.length && customChecked < 40; ci++) {
                const ce = customEls[ci];
                if (!ce || !ce.localName || ce.localName.indexOf('-') === -1) continue;
                customChecked++;
                addRoot(ce.shadowRoot || ce.__zeroxShadowRoot);
            }
        } catch (e) {}

        let best = null;
        let bestLen = Infinity;
        const scanHost = (host) => {
            if (!host) return;
            if (isLeaderboardCardElement(host, false)) {
                const len = (host.textContent || '').length;
                if (len < bestLen) { best = host; bestLen = len; }
            }
            const divs = host.querySelectorAll ? host.querySelectorAll('div, section, article') : [];
            for (let i = 0; i < divs.length && i < 400; i++) {
                const el = divs[i];
                if (el.childElementCount > 60) continue;
                if (!isLeaderboardCardElement(el, false)) continue;
                const len = (el.textContent || '').length;
                if (len < bestLen) { best = el; bestLen = len; }
            }
        };

        for (let ri = 0; ri < searchRoots.length; ri++) {
            const root = searchRoots[ri];
            if (!root || typeof root.querySelectorAll !== 'function') continue;
            if (root !== document) {
                scanHost(root);
                if (best) break;
            }
            const scopedHosts = root.querySelectorAll('aside, [role="complementary"], [role="dialog"], [class*="leader" i], [class*="rating" i], [class*="tournament" i], [class*="aside" i], [class*="sidebar" i], [class*="drawer" i], [class*="panel" i]');
            for (let h = 0; h < scopedHosts.length; h++) {
                scanHost(scopedHosts[h]);
            }
        }
        let sawYourPosText = false;
        if (!best) {
            const walkerRoots = [document.body, ...searchRoots.filter(r => r !== document)].filter(Boolean);
            for (let wi = 0; wi < walkerRoots.length && !best; wi++) {
                const wRoot = walkerRoots[wi];
                const tw = document.createTreeWalker(wRoot, NodeFilter.SHOW_TEXT, null, false);
                let tn;
                while ((tn = tw.nextNode())) {
                    const v = tn.nodeValue;
                    if (!v || !/(?:your|my)\s+(?:position|place|rank)/i.test(v)) continue;
                    sawYourPosText = true;
                    let cur = tn.parentElement;
                    for (let step = 0; step < 6 && cur && cur !== document.body && cur !== wRoot; step++) {
                        if (isLeaderboardCardElement(cur, false)) {
                            const len = (cur.textContent || '').length;
                            if (len < bestLen) { best = cur; bestLen = len; }
                        }
                        cur = cur.parentElement;
                    }
                    if (!best) {
                        cur = tn.parentElement;
                        for (let step = 0; step < 6 && cur && cur !== document.body && cur !== wRoot; step++) {
                            if (isLeaderboardCardElement(cur, true)) {
                                const len = (cur.textContent || '').length;
                                if (len < bestLen) { best = cur; bestLen = len; }
                            }
                            cur = cur.parentElement;
                        }
                    }
                }
            }
        }
        if (!best && (force || sawYourPosText)) {
            const divs = document.querySelectorAll('section, div');
            for (let i = 0; i < divs.length && i < 1200; i++) {
                const el = divs[i];
                if (el.childElementCount > 60) continue;
                if (!isLeaderboardCardElement(el, false)) continue;
                const len = (el.textContent || '').length;
                if (len < bestLen) { best = el; bestLen = len; }
            }
        }
        cachedLeaderboardCard = best;
        return best;
    }

    function ensureStartingCapitalInitialized(currentBalance) {
        if (currentBalance === null || !Number.isFinite(currentBalance)) return null;
        if (window.__qxSwitchingToDemo) return null;

        const mem = window.__qxLbMemState || LB_MEM_STATE;
        if (window.__qxResetAutoCapPending && !mem.manualStartCap && currentBalance > 0) {
            window.__qxResetAutoCapPending = false;
            window.qxCustomStartingCapital = String(currentBalance);
            mem.startingCapital = String(currentBalance);
            panelConfig.startingCapital = String(currentBalance);
            return currentBalance;
        }

        const memCap = mem.startingCapital !== undefined && mem.startingCapital !== null ? String(mem.startingCapital).trim() : '';
        if (memCap !== '') {
            const parsedMem = parseFloat(memCap.replace(/[^0-9.-]/g, ''));
            if (Number.isFinite(parsedMem) && !(parsedMem === 0 && currentBalance > 0 && !mem.zeroCapSet)) {
                window.qxCustomStartingCapital = String(parsedMem);
                panelConfig.startingCapital = String(parsedMem);
                return parsedMem;
            }
        }

        if (window.qxCustomStartingCapital && String(window.qxCustomStartingCapital).trim() !== '' && String(window.qxCustomStartingCapital).trim() !== '0') {
            const parsedWin = parseFloat(String(window.qxCustomStartingCapital).replace(/[^0-9.-]/g, ''));
            if (Number.isFinite(parsedWin)) {
                mem.startingCapital = String(parsedWin);
                panelConfig.startingCapital = String(parsedWin);
                return parsedWin;
            }
        }

        if (currentBalance <= 0) {
            return 0;
        }

        window.qxCustomStartingCapital = String(currentBalance);
        mem.startingCapital = String(currentBalance);
        mem.manualStartCap = false;
        mem.manualStartCapConfirmed = false;
        panelConfig.startingCapital = String(currentBalance);
        try { window.dispatchEvent(new CustomEvent('qx:lb-mem-sync')); } catch (e) {}
        return currentBalance;
    }

    function getActiveLeaderboardProfit(currentBalance) {
        if (currentBalance === null || !Number.isFinite(currentBalance)) return null;
        const startCap = ensureStartingCapitalInitialized(currentBalance);
        if (startCap === null || !Number.isFinite(startCap)) return null;

        let offset = 0;
        const mem = window.__qxLbMemState || LB_MEM_STATE;
        const memOffset = mem.profitOffset !== undefined && mem.profitOffset !== null ? String(mem.profitOffset).trim() : '';
        const offsetStr = memOffset !== '' ? memOffset : String(panelConfig.profitOffset || '').trim();
        if (offsetStr !== '') {
            const parsedOffset = parseFloat(offsetStr.replace(/[^0-9.-]/g, ''));
            if (Number.isFinite(parsedOffset)) offset = parsedOffset;
        }

        const rawProfit = (currentBalance - startCap) + offset;
        return Math.abs(rawProfit) < 0.005 ? 0 : rawProfit;
    }

    function updateProfitLine(cardOverride, balanceOverride, nameElOverride, profitElOverride) {
        const card = cardOverride || findLeaderboardCard();
        if (!card) return;
        if (!card.classList.contains('qx-profit-card')) {
            card.classList.add('qx-profit-card');
        }
        let line = card.querySelector('.qx-profit-line');
        if (!line) {
            line = document.createElement('div');
            line.className = 'qx-profit-line';
            card.appendChild(line);
        }

        try {
            const cardRect = typeof card.getBoundingClientRect === 'function' ? card.getBoundingClientRect() : null;
            if (cardRect && cardRect.height > 0) {
                let rowBottom = 0;
                const checkBottom = (el) => {
                    if (!el || typeof el.getBoundingClientRect !== 'function') return;
                    const r = el.getBoundingClientRect();
                    if (r.height > 0 && r.bottom > cardRect.top) {
                        rowBottom = Math.max(rowBottom, r.bottom - cardRect.top);
                    }
                };
                checkBottom(nameElOverride);
                checkBottom(profitElOverride);

                let posTop = 0;
                const posEl = [...card.querySelectorAll('div, span, p')].find(el =>
                    el !== line && /(?:your|my)\s+(?:position|place|rank)/i.test((el.textContent || '').trim()) && (el.textContent || '').trim().length < 36
                );
                if (posEl && typeof posEl.getBoundingClientRect === 'function') {
                    const pr = posEl.getBoundingClientRect();
                    if (pr.height > 0 && pr.top > cardRect.top) {
                        posTop = pr.top - cardRect.top;
                    }
                }

                let nextTop = null;
                if (rowBottom > 4 && posTop > rowBottom + 3) {
                    nextTop = Math.round((rowBottom + posTop) / 2 - 1);
                } else if (rowBottom > 4) {
                    nextTop = Math.round(rowBottom + 4);
                } else if (posTop > 10) {
                    nextTop = Math.round(posTop - 6);
                }
                if (nextTop !== null && nextTop > 8 && nextTop < cardRect.height - 4) {
                    line.style.setProperty('top', `${nextTop}px`, 'important');
                }
            }
        } catch (e) {}

        const currentBalance = balanceOverride !== undefined ? balanceOverride : getBalance();
        const profitAmount = getActiveLeaderboardProfit(currentBalance);
        if (profitAmount === null) return;

        if (profitAmount < 0.005) {
            if (line.style.width !== '0%') line.style.width = '0%';
            if (line.style.display !== 'none') line.style.display = 'none';
            if (card.dataset.qxZeroLineCleaned !== '1') {
                card.dataset.qxZeroLineCleaned = '1';
                card.querySelectorAll('div, span').forEach(el => {
                    if (el === line || el.children.length > 0) return;
                    const h = el.offsetHeight;
                    if (h > 0 && h <= 6) {
                        const bg = (getComputedStyle(el).backgroundColor || '').toLowerCase();
                        if (bg.includes('239, 68, 68') || bg.includes('255, 87, 87') || bg.includes('15, 175, 89') || bg.includes('229, 72, 77')) {
                            el.style.setProperty('width', '0%', 'important');
                            el.style.setProperty('background', 'transparent', 'important');
                        }
                    }
                });
            }
            return;
        }
        if (card.dataset.qxZeroLineCleaned) delete card.dataset.qxZeroLineCleaned;

        if (line.style.display !== 'block') {
            line.style.display = 'block';
        }
        const profit = Math.abs(profitAmount);
        let percent = 30 + (profit / 15000) * 50;
        percent = Math.max(30, Math.min(80, percent));
        const targetWidth = percent + '%';

        if (line.style.width !== targetWidth) {
            line.style.width = targetWidth;
        }
        const targetBg = '#0faf59';
        const curBg = line.dataset.qxBg || '';
        if (curBg !== targetBg) {
            line.dataset.qxBg = targetBg;
            line.style.setProperty('background', targetBg, 'important');
        }
    }

    function isRankValue(txt) {
        return /^(?:-|—|100\+|\d{1,3})$/.test((txt || '').trim());
    }

    function setLeaderboardPosition(card, positionText) {
        const posLabelRe = /(?:your|my)\s+(?:position|place|rank)/i;
        const leafEls = [...card.querySelectorAll('div, span, b, strong, p')].filter(el => el.children.length === 0);
        for (const el of leafEls) {
            const val = (el.textContent || '').trim();
            const splitColon = val.match(/^:\s*(-|—|100\+|\d{1,3})$/);
            if (!isRankValue(val) && !splitColon) continue;
            const parentText = el.parentElement ? (el.parentElement.textContent || '') : '';
            const grandText = el.parentElement?.parentElement ? (el.parentElement.parentElement.textContent || '') : '';
            if (posLabelRe.test(parentText) || posLabelRe.test(grandText)) {
                const nextTxt = splitColon ? (': ' + positionText) : positionText;
                if (val !== nextTxt) el.textContent = nextTxt;
                return;
            }
        }

        const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while ((node = walker.nextNode())) {
            const val = (node.textContent || '').trim();
            const splitColon = val.match(/^:\s*(-|—|100\+|\d{1,3})$/);
            if (!isRankValue(val) && !splitColon) continue;
            const parent = node.parentElement;
            if (!parent) continue;
            const containerText = parent.parentElement ? (parent.parentElement.textContent || '') : (parent.textContent || '');
            if (posLabelRe.test(containerText)) {
                const nextTxt = splitColon ? (': ' + positionText) : positionText;
                if (val !== nextTxt) node.textContent = nextTxt;
                return;
            }
        }

        const walker2 = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null, false);
        let tn;
        while ((tn = walker2.nextNode())) {
            const t = (tn.nodeValue || '').trim();
            const m = t.match(/^((?:your|my)\s+(?:position|place|rank)\s*:)\s*(-|—|100\+|\d{1,3})$/i);
            if (m && tn.parentElement) {
                tn.nodeValue = m[1] + ' ';
                const valSpan = document.createElement('span');
                valSpan.textContent = positionText;
                tn.parentElement.insertBefore(valSpan, tn.nextSibling);
                return;
            }
        }
    }

    function isValidListRowElement(el, card) {
        if (!el || el.nodeType !== 1) return false;
        if (el.classList.contains('qx-custom-user-row')) return false;
        if (card && (card.contains(el) || el.contains(card))) return false;
        if (el.closest('header, nav, footer, .qx-fake-tx-container, #settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay')) return false;
        const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length > 220 || !/[$€£₹৳]/.test(t)) return false;
        if (/(?:your|my)\s+(?:position|place|rank)|leader\s*board|how\s+does|of\s+the\s+day|pending\s+trade|investment|payout/i.test(t)) return false;
        return /[$€£₹৳]\s*[\d,]+(?:\.\d+)?|[\d,]+(?:\.\d+)?\s*[$€£₹৳]/.test(t);
    }

    function findLeaderboardListInRoot(rootEl, card) {
        if (!rootEl) return { container: null, rowEls: [] };
        const dollarNodes = [];
        const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null, false);
        let n;
        while ((n = walker.nextNode())) {
            if (!n.nodeValue || !/[$€£₹৳]/.test(n.nodeValue)) continue;
            const p = n.parentElement;
            if (!p || (card && card.contains(p)) || p.closest('header, nav, .qx-fake-tx-container, .qx-custom-user-row, #settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay')) continue;
            if (/[$€£₹৳]\s*[\d,]+(?:\.\d+)?|[\d,]+(?:\.\d+)?\s*[$€£₹৳]/.test(n.nodeValue)) {
                dollarNodes.push(p);
            }
        }

        let fallbackPair = null;
        for (const p of dollarNodes) {
            let cur = p;
            for (let depth = 0; depth < 7 && cur && cur.parentElement && cur.parentElement !== document.body; depth++) {
                const parent = cur.parentElement;
                const siblingRows = [...parent.children].filter(ch => isValidListRowElement(ch, card));
                if (siblingRows.length >= 3) {
                    return { container: parent, rowEls: siblingRows };
                }
                if (!fallbackPair && siblingRows.length === 2) {
                    fallbackPair = { container: parent, rowEls: siblingRows };
                }
                cur = parent;
            }
        }
        return fallbackPair || { container: null, rowEls: [] };
    }

    function findLeaderboardListContainer(card) {
        if (cachedLeaderboardListContainer && cachedLeaderboardListContainer.isConnected) {
            const cachedRows = [...cachedLeaderboardListContainer.children].filter(ch => isValidListRowElement(ch, card));
            if (cachedRows.length >= 2) {
                return { container: cachedLeaderboardListContainer, rowEls: cachedRows };
            }
            cachedLeaderboardListContainer = null;
        }

        const localRoot = card?.parentElement?.parentElement?.parentElement || card?.parentElement?.parentElement || card?.parentElement;
        if (localRoot && localRoot !== document.body) {
            const localRes = findLeaderboardListInRoot(localRoot, card);
            if (localRes.container) {
                cachedLeaderboardListContainer = localRes.container;
                return localRes;
            }
        }

        const cardRoot = card && typeof card.getRootNode === 'function' ? card.getRootNode() : null;
        if (cardRoot && cardRoot.nodeType === 11 && cardRoot !== localRoot) {
            const shadowRes = findLeaderboardListInRoot(cardRoot, card);
            if (shadowRes.container) {
                cachedLeaderboardListContainer = shadowRes.container;
                return shadowRes;
            }
        }

        const fullRes = findLeaderboardListInRoot(document.body, card);
        if (fullRes.container) {
            cachedLeaderboardListContainer = fullRes.container;
        }
        return fullRes;
    }

    function getUseHref(useEl) {
        if (!useEl) return '';
        return (
            useEl.getAttribute('href') ||
            useEl.getAttribute('xlink:href') ||
            useEl.getAttributeNS('http://www.w3.org/1999/xlink', 'href') ||
            ''
        );
    }

    function isNodeAfter(refNode, targetNode) {
        if (!refNode || !targetNode) return false;
        return (refNode.compareDocumentPosition(targetNode) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    }

    function inspectLeaderboardRow(el, fallbackRank) {
        const textNodes = [];
        const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
        let tn;
        while ((tn = tw.nextNode())) {
            if ((tn.nodeValue || '').trim().length > 0) {
                textNodes.push(tn);
            }
        }

        let rankTextNode = null;
        let profitTextNode = null;
        let nameTextNode = null;

        for (const node of textNodes) {
            const t = node.nodeValue.trim();
            if (!profitTextNode && /[$€£₹৳]/.test(t) && (/[$€£₹৳]\s*[\d,]+(?:\.\d+)?/.test(t) || /[\d,]+(?:\.\d+)?\s*[$€£₹৳]/.test(t))) {
                profitTextNode = node;
            } else if (!rankTextNode && /^\d{1,3}$/.test(t)) {
                const num = parseInt(t, 10);
                if (num >= 1 && num <= 100) {
                    rankTextNode = node;
                }
            } else if (!nameTextNode) {
                nameTextNode = node;
            }
        }

        if (!profitTextNode) return null;
        const amount = parseDollarAmount((profitTextNode.nodeValue || '').replace(/[€£₹৳]/g, '$'));
        if (amount === null || amount <= 0) return null;

        let origRank = el.dataset.qxOrigRank ? parseInt(el.dataset.qxOrigRank, 10) : null;
        if (!origRank || !Number.isFinite(origRank)) {
            origRank = rankTextNode ? parseInt(rankTextNode.nodeValue.trim(), 10) : fallbackRank;
            el.dataset.qxOrigRank = String(origRank);
        }

        const allUses = [...el.querySelectorAll('use')];
        let flagUseEl = allUses.find(u => isRealFlagUseHref(getUseHref(u))) || null;
        let flagSvgEl = flagUseEl
            ? flagUseEl.closest('svg')
            : el.querySelector('svg[class*="flag-"]:not(.qx-hide-medal-el), svg[class*="flag"]:not(.qx-hide-medal-el)');

        const flagImgEl = !flagSvgEl
            ? [...el.querySelectorAll('img:not(.qx-row-flag-circle):not(.qx-row-avatar-circle)')].find(img =>
                /flag/i.test((img.src || '') + ' ' + (img.getAttribute('class') || '') + ' ' + (img.getAttribute('alt') || ''))
            ) || null
            : null;

        if (!flagSvgEl && !flagImgEl) {
            if (el.__qxCachedFlagSvg && el.contains(el.__qxCachedFlagSvg)) {
                flagSvgEl = el.__qxCachedFlagSvg;
            } else {
                const rowRect = el.getBoundingClientRect();
                const nameRect = nameTextNode?.parentElement ? nameTextNode.parentElement.getBoundingClientRect() : null;
                if (rowRect.width > 0) {
                    const middleSvgs = [...el.querySelectorAll('svg')].filter(svg => {
                        const r = svg.getBoundingClientRect();
                        if (r.width <= 0) return false;
                        if ((r.left - rowRect.left) < 34) return false;
                        if (nameRect && nameRect.width > 0 && r.left >= nameRect.left + 4) return false;
                        return true;
                    });
                    if (middleSvgs.length > 0) {
                        flagSvgEl = middleSvgs[0];
                        el.__qxCachedFlagSvg = flagSvgEl;
                    }
                } else {
                    const rankElLocal = rankTextNode ? rankTextNode.parentElement : null;
                    const nameElLocal = nameTextNode ? nameTextNode.parentElement : null;
                    const detachedSvgs = [...el.querySelectorAll('svg')].filter(svg => {
                        if (svg.classList.contains('qx-hide-medal-el')) return false;
                        if (rankElLocal && (svg === rankElLocal || svg.contains(rankElLocal))) return false;
                        if (nameElLocal && isNodeAfter(nameElLocal, svg)) return false;
                        return true;
                    });
                    if (detachedSvgs.length > 0) {
                        const flagged = detachedSvgs.find(s => /flag|globe/i.test((s.getAttribute('class') || '') + ' ' + (s.innerHTML || '')));
                        flagSvgEl = flagged || (detachedSvgs.length >= 2 ? detachedSvgs[1] : detachedSvgs[0]);
                        el.__qxCachedFlagSvg = flagSvgEl;
                    }
                }
            }
        }
        if (flagSvgEl && !flagUseEl) {
            flagUseEl = flagSvgEl.querySelector('use');
        }
        const flagRefEl = flagSvgEl || flagImgEl || null;

        return {
            el,
            rankTextNode,
            profitTextNode,
            nameTextNode,
            flagSvgEl,
            flagUseEl,
            flagRefEl,
            origRank,
            amount
        };
    }

    function getRankSlotAndBadge(row) {
        let badgeEl = row && row.rankTextNode ? row.rankTextNode.parentElement : null;
        if (!badgeEl && row && row.el) {
            const mediaFallback = captureMedalMediaNode(row, row.el);
            if (mediaFallback) badgeEl = mediaFallback.parentElement && mediaFallback.parentElement !== row.el ? mediaFallback.parentElement : mediaFallback;
        }
        if (!badgeEl) return { badgeEl: null, slotEl: null };
        const nameEl = row.nameTextNode ? row.nameTextNode.parentElement : null;
        let slotEl = badgeEl;
        while (
            slotEl &&
            slotEl.parentElement &&
            slotEl.parentElement !== row.el &&
            (!nameEl || !slotEl.parentElement.contains(nameEl)) &&
            (!row.flagRefEl || !slotEl.parentElement.contains(row.flagRefEl))
        ) {
            slotEl = slotEl.parentElement;
        }
        return { badgeEl, slotEl };
    }

    function getRankMedalChain(row) {
        const { badgeEl, slotEl } = getRankSlotAndBadge(row);
        if (!badgeEl) return { badgeEl: null, slotEl: null, chain: [] };
        const chain = [];
        let cur = badgeEl;
        while (cur) {
            chain.push(cur);
            if (cur === slotEl || !cur.parentElement || cur.parentElement === row.el) break;
            cur = cur.parentElement;
        }
        return { badgeEl, slotEl, chain };
    }

    const MEDAL_STYLE_PROPS = [
        'background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat',
        'mask-image', '-webkit-mask-image', 'mask-size', '-webkit-mask-size', 'mask-position', '-webkit-mask-position', 'mask-repeat', '-webkit-mask-repeat',
        'color', 'border', 'border-radius', 'box-shadow',
        'width', 'height', 'min-width', 'max-width', 'min-height', 'max-height',
        'font-size', 'font-weight', 'line-height', 'padding', 'display', 'align-items', 'justify-content',
        'position', 'top', 'right', 'bottom', 'left', 'transform', 'z-index'
    ];

    function clearInlineMedalStyles(el) {
        if (!el || !el.style) return;
        for (let i = 0; i < MEDAL_STYLE_PROPS.length; i++) {
            el.style.removeProperty(MEDAL_STYLE_PROPS[i]);
        }
    }

    function isNonEmptyBg(bgImg, bgCol) {
        return Boolean(
            (bgImg && bgImg !== 'none') ||
            (bgCol && bgCol !== 'rgba(0, 0, 0, 0)' && bgCol !== 'transparent')
        );
    }

    function readComputedMedalStyle(el, pseudo) {
        if (!el) return null;
        try {
            const cs = window.getComputedStyle(el, pseudo || null);
            if (!cs) return null;
            if (pseudo && (cs.content === 'none' || cs.display === 'none')) return null;
            const maskImage = cs.maskImage || cs.webkitMaskImage || '';
            return {
                bgColor: cs.backgroundColor || '',
                bgImage: cs.backgroundImage || '',
                bgSize: cs.backgroundSize || '',
                bgPosition: cs.backgroundPosition || '',
                bgRepeat: cs.backgroundRepeat || '',
                maskImage,
                maskSize: cs.maskSize || cs.webkitMaskSize || '',
                maskPosition: cs.maskPosition || cs.webkitMaskPosition || '',
                maskRepeat: cs.maskRepeat || cs.webkitMaskRepeat || '',
                textColor: cs.color || '',
                border: cs.border || '',
                borderRadius: cs.borderRadius || '',
                boxShadow: cs.boxShadow || '',
                width: cs.width || '',
                height: cs.height || '',
                minWidth: cs.minWidth || '',
                maxWidth: cs.maxWidth || '',
                minHeight: cs.minHeight || '',
                maxHeight: cs.maxHeight || '',
                fontSize: cs.fontSize || '',
                fontWeight: cs.fontWeight || '',
                lineHeight: cs.lineHeight || '',
                padding: cs.padding || '',
                display: cs.display || '',
                alignItems: cs.alignItems || '',
                justifyContent: cs.justifyContent || '',
                position: cs.position || '',
                top: cs.top || '',
                right: cs.right || '',
                bottom: cs.bottom || '',
                left: cs.left || '',
                transform: cs.transform || '',
                zIndex: cs.zIndex || '',
                content: pseudo ? (cs.content || '') : ''
            };
        } catch (e) {
            return null;
        }
    }

    function hasVisualMedalPaint(st) {
        if (!st) return false;
        const hasVisibleBorder = Boolean(st.border && !/^0px\b/i.test(st.border) && !/rgba\(0,\s*0,\s*0,\s*0\)|transparent/i.test(st.border));
        const hasMask = Boolean(st.maskImage && st.maskImage !== 'none');
        return isNonEmptyBg(st.bgImage, st.bgColor) || hasMask || Boolean(st.boxShadow && st.boxShadow !== 'none') || hasVisibleBorder;
    }

    function getMedalPaintFingerprint(st) {
        if (!st) return '';
        return `${st.bgColor || ''}|${st.bgImage || ''}|${st.maskImage || ''}|${st.border || ''}|${st.boxShadow || ''}|${st.textColor || ''}`;
    }

    function syncNativeMedalPseudoCss(templates) {
        if (!templates) return;
        const rules = [];
        const addRule = (selector, st, includePseudoProps) => {
            if (!st || !hasVisualMedalPaint(st)) return;
            const decls = [];
            if (includePseudoProps && st.content && st.content !== 'none') decls.push(`content: ${st.content} !important;`);
            if (st.bgColor && st.bgColor !== 'rgba(0, 0, 0, 0)' && st.bgColor !== 'transparent') decls.push(`background-color: ${st.bgColor} !important;`);
            if (st.bgImage && st.bgImage !== 'none') {
                decls.push(`background-image: ${st.bgImage} !important;`);
                if (st.bgSize) decls.push(`background-size: ${st.bgSize} !important;`);
                if (st.bgPosition) decls.push(`background-position: ${st.bgPosition} !important;`);
                if (st.bgRepeat) decls.push(`background-repeat: ${st.bgRepeat} !important;`);
            } else {
                decls.push('background-image: none !important;');
            }
            if (st.maskImage && st.maskImage !== 'none') {
                decls.push(`mask-image: ${st.maskImage} !important;`);
                decls.push(`-webkit-mask-image: ${st.maskImage} !important;`);
                if (st.maskSize) {
                    decls.push(`mask-size: ${st.maskSize} !important;`);
                    decls.push(`-webkit-mask-size: ${st.maskSize} !important;`);
                }
                if (st.maskPosition) {
                    decls.push(`mask-position: ${st.maskPosition} !important;`);
                    decls.push(`-webkit-mask-position: ${st.maskPosition} !important;`);
                }
                if (st.maskRepeat) {
                    decls.push(`mask-repeat: ${st.maskRepeat} !important;`);
                    decls.push(`-webkit-mask-repeat: ${st.maskRepeat} !important;`);
                }
            }
            if (st.textColor) decls.push(`color: ${st.textColor} !important;`);
            if (st.border && !/^0px\s+none/i.test(st.border)) decls.push(`border: ${st.border} !important;`);
            if (st.borderRadius && st.borderRadius !== '0px') decls.push(`border-radius: ${st.borderRadius} !important;`);
            if (st.boxShadow && st.boxShadow !== 'none') decls.push(`box-shadow: ${st.boxShadow} !important;`);
            if (st.width && st.width !== 'auto') decls.push(`width: ${st.width} !important;`);
            if (st.height && st.height !== 'auto') decls.push(`height: ${st.height} !important;`);
            if (st.display && st.display !== 'none') decls.push(`display: ${st.display} !important;`);
            if (st.position && st.position !== 'static') {
                decls.push(`position: ${st.position} !important;`);
                if (st.top && st.top !== 'auto') decls.push(`top: ${st.top} !important;`);
                if (st.right && st.right !== 'auto') decls.push(`right: ${st.right} !important;`);
                if (st.bottom && st.bottom !== 'auto') decls.push(`bottom: ${st.bottom} !important;`);
                if (st.left && st.left !== 'auto') decls.push(`left: ${st.left} !important;`);
            }
            if (st.transform && st.transform !== 'none') decls.push(`transform: ${st.transform} !important;`);
            if (st.zIndex && st.zIndex !== 'auto') decls.push(`z-index: ${st.zIndex} !important;`);
            if (decls.length > 0) rules.push(`${selector} { ${decls.join(' ')} }`);
        };
        for (const r of [1, 2, 3]) {
            const tpl = templates[r];
            if (!tpl) continue;
            addRule(`[data-qx-native-medal="${r}"]::before`, tpl.badgeBefore, true);
            addRule(`[data-qx-native-medal="${r}"]::after`, tpl.badgeAfter, true);
            addRule(`[data-qx-native-medal-slot="${r}"]::before`, tpl.slotBefore, true);
            addRule(`[data-qx-native-medal-slot="${r}"]::after`, tpl.slotAfter, true);
        }
        const cssText = rules.join('\n');
        let stTag = document.getElementById('qx-native-medal-css');
        if (!cssText) {
            stTag?.remove();
            return;
        }
        if (!stTag) {
            stTag = document.createElement('style');
            stTag.id = 'qx-native-medal-css';
            (document.head || document.documentElement).appendChild(stTag);
        }
        if (stTag.textContent !== cssText) stTag.textContent = cssText;
    }

    function applyComputedMedalStyle(el, st) {
        if (!el || !st) return false;
        if (!hasVisualMedalPaint(st)) return false;
        if (st.bgColor && st.bgColor !== 'rgba(0, 0, 0, 0)' && st.bgColor !== 'transparent') {
            el.style.setProperty('background-color', st.bgColor, 'important');
        } else {
            el.style.setProperty('background-color', 'transparent', 'important');
        }
        if (st.bgImage && st.bgImage !== 'none') {
            el.style.setProperty('background-image', st.bgImage, 'important');
            if (st.bgSize) el.style.setProperty('background-size', st.bgSize, 'important');
            if (st.bgPosition) el.style.setProperty('background-position', st.bgPosition, 'important');
            if (st.bgRepeat) el.style.setProperty('background-repeat', st.bgRepeat, 'important');
        } else {
            el.style.setProperty('background-image', 'none', 'important');
        }
        if (st.maskImage && st.maskImage !== 'none') {
            el.style.setProperty('mask-image', st.maskImage, 'important');
            el.style.setProperty('-webkit-mask-image', st.maskImage, 'important');
            if (st.maskSize) {
                el.style.setProperty('mask-size', st.maskSize, 'important');
                el.style.setProperty('-webkit-mask-size', st.maskSize, 'important');
            }
            if (st.maskPosition) {
                el.style.setProperty('mask-position', st.maskPosition, 'important');
                el.style.setProperty('-webkit-mask-position', st.maskPosition, 'important');
            }
            if (st.maskRepeat) {
                el.style.setProperty('mask-repeat', st.maskRepeat, 'important');
                el.style.setProperty('-webkit-mask-repeat', st.maskRepeat, 'important');
            }
        }
        if (st.textColor) el.style.setProperty('color', st.textColor, 'important');
        if (st.border && !/^0px\s+none/i.test(st.border)) el.style.setProperty('border', st.border, 'important');
        if (st.borderRadius && st.borderRadius !== '0px') el.style.setProperty('border-radius', st.borderRadius, 'important');
        if (st.boxShadow && st.boxShadow !== 'none') el.style.setProperty('box-shadow', st.boxShadow, 'important');
        if (st.width && st.width !== 'auto') el.style.setProperty('width', st.width, 'important');
        if (st.height && st.height !== 'auto') el.style.setProperty('height', st.height, 'important');
        if (st.minWidth && st.minWidth !== '0px' && st.minWidth !== 'auto') el.style.setProperty('min-width', st.minWidth, 'important');
        if (st.maxWidth && st.maxWidth !== 'none') el.style.setProperty('max-width', st.maxWidth, 'important');
        if (st.minHeight && st.minHeight !== '0px' && st.minHeight !== 'auto') el.style.setProperty('min-height', st.minHeight, 'important');
        if (st.maxHeight && st.maxHeight !== 'none') el.style.setProperty('max-height', st.maxHeight, 'important');
        if (st.fontSize) el.style.setProperty('font-size', st.fontSize, 'important');
        if (st.fontWeight) el.style.setProperty('font-weight', st.fontWeight, 'important');
        if (st.lineHeight && st.lineHeight !== 'normal') el.style.setProperty('line-height', st.lineHeight, 'important');
        if (st.padding && st.padding !== '0px') el.style.setProperty('padding', st.padding, 'important');
        if (st.position && st.position !== 'static') {
            el.style.setProperty('position', st.position, 'important');
            if (st.top && st.top !== 'auto') el.style.setProperty('top', st.top, 'important');
            if (st.right && st.right !== 'auto') el.style.setProperty('right', st.right, 'important');
            if (st.bottom && st.bottom !== 'auto') el.style.setProperty('bottom', st.bottom, 'important');
            if (st.left && st.left !== 'auto') el.style.setProperty('left', st.left, 'important');
        }
        if (st.transform && st.transform !== 'none') el.style.setProperty('transform', st.transform, 'important');
        if (st.display && (st.display === 'flex' || st.display === 'inline-flex')) {
            el.style.setProperty('display', st.display, 'important');
            if (st.alignItems) el.style.setProperty('align-items', st.alignItems, 'important');
            if (st.justifyContent) el.style.setProperty('justify-content', st.justifyContent, 'important');
        }
        return true;
    }

    function findMedalBgInnerChild(slotEl, badgeEl, rankTextNode, flagRefEl) {
        if (!slotEl) return null;
        const cands = [...slotEl.querySelectorAll('div, span')];
        for (let i = 0; i < cands.length; i++) {
            const c = cands[i];
            if (c === badgeEl) continue;
            if (flagRefEl && (c === flagRefEl || c.contains(flagRefEl))) continue;
            if ((c.textContent || '').trim() !== '' && !(rankTextNode && c.contains(rankTextNode))) continue;
            const st = readComputedMedalStyle(c);
            if (hasVisualMedalPaint(st)) return { el: c, style: st };
        }
        return null;
    }

    function captureMedalMediaNode(row, slotEl) {
        if (!row || !row.el) return null;
        const nameEl = row.nameTextNode ? row.nameTextNode.parentElement : null;
        const profitEl = row.profitTextNode ? row.profitTextNode.parentElement : null;
        const filterMedia = (scopeEl) => {
            if (!scopeEl) return null;
            const mediaNodes = [...scopeEl.querySelectorAll('svg, img')].filter(m => {
                if (row.flagRefEl && (m === row.flagRefEl || m.contains(row.flagRefEl) || isNodeAfter(row.flagRefEl, m))) return false;
                if (nameEl && (m === nameEl || m.contains(nameEl) || isNodeAfter(nameEl, m))) return false;
                if (profitEl && (m === profitEl || m.contains(profitEl))) return false;
                if (m.classList.contains('qx-row-flag-circle') || m.classList.contains('qx-row-avatar-circle')) return false;
                if (/flag|avatar|user|profile/i.test((m.getAttribute('class') || '') + ' ' + (m.getAttribute('src') || '') + ' ' + (m.getAttribute('alt') || '')) || /flag[-_]?/i.test(m.innerHTML || '')) return false;
                return true;
            });
            return mediaNodes.length > 0 ? mediaNodes[0] : null;
        };
        return filterMedia(slotEl || row.el) || (slotEl && slotEl !== row.el ? filterMedia(row.el) : null);
    }

    function captureNativeMedalTemplates(container, rows) {
        if (!container || !Array.isArray(rows) || rows.length === 0) return {};
        const templates = container.__qxMedalTemplates || (container.__qxMedalTemplates = {});
        const hasCustomNow = Boolean(container.querySelector('.qx-custom-user-row'));
        for (const rank of [1, 2, 3]) {
            const prevTpl = templates[rank];
            if (prevTpl && prevTpl.hasPaint) continue;
            const r = rows.find(item => item.origRank === rank);
            if (!r || r.el.classList.contains('qx-custom-user-row')) continue;
            if (hasCustomNow && r.rankTextNode && r.rankTextNode.nodeValue.trim() !== String(rank)) continue;
            const { badgeEl, slotEl, chain } = getRankMedalChain(r);
            if (!badgeEl) continue;

            const chainCaps = chain.map(node => ({
                cls: node.getAttribute('class') || '',
                style: readComputedMedalStyle(node),
                before: readComputedMedalStyle(node, '::before'),
                after: readComputedMedalStyle(node, '::after')
            }));
            const badgeStyle = chainCaps[0]?.style || null;
            const badgeBefore = chainCaps[0]?.before || null;
            const badgeAfter = chainCaps[0]?.after || null;
            const slotCap = chainCaps.length > 1 ? chainCaps[chainCaps.length - 1] : null;
            const slotStyle = slotCap ? slotCap.style : null;
            const slotBefore = slotCap ? slotCap.before : null;
            const slotAfter = slotCap ? slotCap.after : null;
            const bgInner = findMedalBgInnerChild(slotEl, badgeEl, r.rankTextNode, r.flagRefEl);

            let medalMediaTag = null;
            let medalMediaSrc = null;
            let medalMediaHtml = null;
            let medalMediaClass = null;
            let medalMediaStyle = null;
            const mediaNode = captureMedalMediaNode(r, slotEl);
            if (mediaNode) {
                medalMediaTag = (mediaNode.tagName || '').toLowerCase();
                medalMediaClass = mediaNode.getAttribute('class') || '';
                if (medalMediaTag === 'img') {
                    medalMediaSrc = mediaNode.getAttribute('src') || mediaNode.currentSrc || '';
                } else {
                    medalMediaHtml = mediaNode.innerHTML;
                }
                try {
                    const csM = window.getComputedStyle(mediaNode);
                    medalMediaStyle = {
                        fill: csM?.fill || '',
                        stroke: csM?.stroke || '',
                        color: csM?.color || '',
                        width: csM?.width || '',
                        height: csM?.height || ''
                    };
                } catch (e) {}
            }

            const hasPaint = Boolean(
                chainCaps.some(c => hasVisualMedalPaint(c.style) || hasVisualMedalPaint(c.before) || hasVisualMedalPaint(c.after)) ||
                Boolean(bgInner && hasVisualMedalPaint(bgInner.style)) ||
                Boolean(medalMediaHtml) ||
                Boolean(medalMediaSrc)
            );
            if (prevTpl && !hasPaint) continue;

            const paintSig = [
                ...chainCaps.map(c => `${getMedalPaintFingerprint(c.style)}::${getMedalPaintFingerprint(c.before)}::${getMedalPaintFingerprint(c.after)}`),
                getMedalPaintFingerprint(bgInner?.style),
                medalMediaSrc || medalMediaHtml || '',
                medalMediaStyle ? `${medalMediaStyle.fill}|${medalMediaStyle.stroke}|${medalMediaStyle.color}` : ''
            ].join('#');

            templates[rank] = {
                rowClass: r.el.getAttribute('class') || '',
                badgeClass: badgeEl.getAttribute('class') || '',
                slotClass: slotEl ? (slotEl.getAttribute('class') || '') : '',
                chain: chainCaps,
                badgeStyle,
                badgeBefore,
                badgeAfter,
                slotStyle,
                slotBefore,
                slotAfter,
                bgInnerStyle: bgInner ? bgInner.style : null,
                bgColor: badgeStyle ? badgeStyle.bgColor : '',
                bgImage: badgeStyle ? badgeStyle.bgImage : '',
                textColor: badgeStyle ? badgeStyle.textColor : '',
                border: badgeStyle ? badgeStyle.border : '',
                borderRadius: badgeStyle ? badgeStyle.borderRadius : '',
                medalMediaTag,
                medalMediaSrc,
                medalMediaHtml,
                medalMediaClass,
                medalMediaStyle,
                hasPaint,
                paintSig
            };
        }
        syncNativeMedalPseudoCss(templates);
        return templates;
    }

    function toggleRowMedalPlainMode(row, makePlain) {
        if (!row || !row.el) return;
        const { badgeEl, slotEl, chain } = getRankMedalChain(row);
        if (!badgeEl) return;
        const parentEl = badgeEl.parentElement && badgeEl.parentElement !== row.el ? badgeEl.parentElement : null;

        if (makePlain) {
            chain.forEach(node => {
                node.classList.remove('qx-medal-gold', 'qx-medal-silver', 'qx-medal-bronze', 'qx-medal-cleared');
                node.removeAttribute('data-qx-native-medal');
                node.removeAttribute('data-qx-native-medal-slot');
                node.classList.add('qx-plain-rank-badge');
                clearInlineMedalStyles(node);
            });
            if (parentEl && parentEl.children.length <= 2 && (!row.flagRefEl || !parentEl.contains(row.flagRefEl))) {
                parentEl.classList.add('qx-plain-rank-badge');
                clearInlineMedalStyles(parentEl);
            }
            (slotEl || row.el).querySelectorAll('[data-qx-bg-inner-styled]').forEach(bi => {
                clearInlineMedalStyles(bi);
                bi.classList.add('qx-plain-rank-badge');
                delete bi.dataset.qxBgInnerStyled;
            });
            const nameEl = row.nameTextNode ? row.nameTextNode.parentElement : null;
            row.el.querySelectorAll('svg, img').forEach(media => {
                if (
                    media === row.flagRefEl ||
                    (row.flagRefEl && (media.contains(row.flagRefEl) || isNodeAfter(row.flagRefEl, media))) ||
                    (nameEl && isNodeAfter(nameEl, media)) ||
                    media.classList.contains('qx-row-flag-circle') ||
                    media.classList.contains('qx-row-avatar-circle') ||
                    /flag/i.test(media.getAttribute('class') || '') ||
                    /flag[-_]?/i.test(media.innerHTML || '')
                ) return;
                media.classList.add('qx-hide-medal-el');
            });
        } else {
            chain.forEach(node => node.classList.remove('qx-plain-rank-badge', 'qx-medal-cleared'));
            if (parentEl) parentEl.classList.remove('qx-plain-rank-badge', 'qx-medal-cleared');
            row.el.querySelectorAll('.qx-plain-rank-badge').forEach(n => n.classList.remove('qx-plain-rank-badge'));
            row.el.querySelectorAll('.qx-hide-medal-el').forEach(media => {
                media.classList.remove('qx-hide-medal-el');
            });
        }
    }

    function applyRowRankMedal(row, targetRank, templates) {
        if (!row || !row.el) return;
        const { badgeEl, slotEl, chain } = getRankMedalChain(row);
        if (!badgeEl) return;

        if (row.el.dataset.qxOrigRowClass === undefined) {
            row.el.dataset.qxOrigRowClass = row.el.getAttribute('class') || '';
        }
        chain.forEach((node, idx) => {
            if (node.dataset.qxOrigChainClass === undefined) {
                node.dataset.qxOrigChainClass = node.getAttribute('class') || '';
            }
            if (idx === 0 && badgeEl.dataset.qxOrigBadgeClass === undefined) {
                badgeEl.dataset.qxOrigBadgeClass = node.getAttribute('class') || '';
            }
            if (idx === chain.length - 1 && slotEl && slotEl !== badgeEl && slotEl.dataset.qxOrigSlotClass === undefined) {
                slotEl.dataset.qxOrigSlotClass = node.getAttribute('class') || '';
            }
        });

        if (targetRank >= 4) {
            toggleRowMedalPlainMode(row, true);
            return;
        }

        toggleRowMedalPlainMode(row, false);
        const isCustomRow = row.el.classList.contains('qx-custom-user-row');
        const isExactNativeCustomClone = Boolean(
            isCustomRow &&
            row.el.dataset.qxTemplateMode === `top-${targetRank}` &&
            row.el.dataset.qxClonedFromOrigRank === String(targetRank)
        );
        if (isExactNativeCustomClone) {
            chain.forEach(node => {
                node.classList.remove('qx-medal-gold', 'qx-medal-silver', 'qx-medal-bronze', 'qx-medal-cleared', 'qx-plain-rank-badge', 'qx-hide-orig-el');
                node.removeAttribute('data-qx-native-medal');
                node.removeAttribute('data-qx-native-medal-slot');
            });
            row.el.querySelectorAll('.qx-hide-medal-el, .qx-plain-rank-badge').forEach(m => {
                m.classList.remove('qx-hide-medal-el', 'qx-plain-rank-badge');
            });
            return;
        }

        chain.forEach(node => {
            node.classList.remove('qx-medal-gold', 'qx-medal-silver', 'qx-medal-bronze', 'qx-medal-cleared');
            node.removeAttribute('data-qx-native-medal');
            node.removeAttribute('data-qx-native-medal-slot');
            clearInlineMedalStyles(node);
        });
        (slotEl || row.el).querySelectorAll('[data-qx-bg-inner-styled]').forEach(bi => {
            clearInlineMedalStyles(bi);
            delete bi.dataset.qxBgInnerStyled;
        });

        const medalCls = targetRank === 1 ? 'qx-medal-gold' : (targetRank === 2 ? 'qx-medal-silver' : 'qx-medal-bronze');
        const tpl = templates ? templates[targetRank] : null;
        const origTpl = (!isCustomRow && templates && row.origRank >= 1 && row.origRank <= 3) ? templates[row.origRank] : null;
        const origBadgeCls = badgeEl.dataset.qxOrigBadgeClass || '';

        if (targetRank === row.origRank && !isCustomRow) {
            chain.forEach(node => {
                if (node.dataset.qxOrigChainClass !== undefined && node.getAttribute('class') !== node.dataset.qxOrigChainClass) {
                    node.setAttribute('class', node.dataset.qxOrigChainClass);
                }
            });
            const restoreScope = slotEl && slotEl !== badgeEl ? slotEl : row.el;
            restoreScope.querySelectorAll('[data-qx-orig-medal-html], [data-qx-orig-medal-src]').forEach(m => {
                if (m.dataset.qxOrigMedalSrc !== undefined) {
                    m.setAttribute('src', m.dataset.qxOrigMedalSrc);
                    delete m.dataset.qxOrigMedalSrc;
                }
                if (m.dataset.qxOrigMedalHtml !== undefined) {
                    m.innerHTML = m.dataset.qxOrigMedalHtml;
                    delete m.dataset.qxOrigMedalHtml;
                }
                if (m.dataset.qxOrigMedalClass !== undefined) {
                    m.setAttribute('class', m.dataset.qxOrigMedalClass);
                    delete m.dataset.qxOrigMedalClass;
                }
                m.style.removeProperty('fill');
                m.style.removeProperty('stroke');
                m.style.removeProperty('color');
            });
            return;
        }

        let copiedNativeVisual = false;
        let appliedDistinctVisual = false;
        const tplIsDistinctFromOrig = Boolean(!origTpl || !tpl || tpl.paintSig !== origTpl.paintSig);

        if (tpl && Array.isArray(tpl.chain)) {
            for (let i = 0; i < chain.length && i < tpl.chain.length; i++) {
                const node = chain[i];
                const cap = tpl.chain[i];
                if (cap && cap.cls && node.getAttribute('class') !== cap.cls) {
                    node.setAttribute('class', cap.cls);
                }
                if (cap && applyComputedMedalStyle(node, cap.style)) {
                    copiedNativeVisual = true;
                    appliedDistinctVisual = true;
                }
            }
        } else {
            if (tpl && tpl.badgeClass && badgeEl.getAttribute('class') !== tpl.badgeClass) {
                badgeEl.setAttribute('class', tpl.badgeClass);
            }
            if (tpl && slotEl && slotEl !== badgeEl && tpl.slotClass && slotEl.getAttribute('class') !== tpl.slotClass) {
                slotEl.setAttribute('class', tpl.slotClass);
            }
            if (tpl && applyComputedMedalStyle(badgeEl, tpl.badgeStyle)) {
                copiedNativeVisual = true;
                appliedDistinctVisual = true;
            }
            if (tpl && slotEl && slotEl !== badgeEl && applyComputedMedalStyle(slotEl, tpl.slotStyle)) {
                copiedNativeVisual = true;
                appliedDistinctVisual = true;
            }
        }

        if (isCustomRow && row.el.dataset.qxTemplateMode === `top-${targetRank}`) {
            if (
                hasVisualMedalPaint(readComputedMedalStyle(badgeEl)) ||
                hasVisualMedalPaint(readComputedMedalStyle(badgeEl, '::before')) ||
                hasVisualMedalPaint(readComputedMedalStyle(badgeEl, '::after')) ||
                (slotEl && slotEl !== badgeEl && (
                    hasVisualMedalPaint(readComputedMedalStyle(slotEl)) ||
                    hasVisualMedalPaint(readComputedMedalStyle(slotEl, '::before')) ||
                    hasVisualMedalPaint(readComputedMedalStyle(slotEl, '::after'))
                )) ||
                Boolean(findMedalBgInnerChild(slotEl, badgeEl, row.rankTextNode, row.flagRefEl)) ||
                Boolean(captureMedalMediaNode(row, slotEl))
            ) {
                copiedNativeVisual = true;
                appliedDistinctVisual = true;
            }
        }
        if (tpl && (hasVisualMedalPaint(tpl.badgeBefore) || hasVisualMedalPaint(tpl.badgeAfter))) {
            badgeEl.setAttribute('data-qx-native-medal', String(targetRank));
            copiedNativeVisual = true;
            appliedDistinctVisual = true;
        }
        if (tpl && slotEl && slotEl !== badgeEl && (hasVisualMedalPaint(tpl.slotBefore) || hasVisualMedalPaint(tpl.slotAfter))) {
            slotEl.setAttribute('data-qx-native-medal-slot', String(targetRank));
            copiedNativeVisual = true;
            appliedDistinctVisual = true;
        }
        if (tpl && tpl.bgInnerStyle && slotEl && slotEl !== badgeEl) {
            const inner = findMedalBgInnerChild(slotEl, badgeEl, row.rankTextNode, row.flagRefEl);
            if (inner && applyComputedMedalStyle(inner.el, tpl.bgInnerStyle)) {
                inner.el.dataset.qxBgInnerStyled = '1';
                copiedNativeVisual = true;
                appliedDistinctVisual = true;
            }
        }
        if (tpl && (tpl.medalMediaHtml || tpl.medalMediaSrc)) {
            const m = captureMedalMediaNode(row, slotEl);
            if (m) {
                const mTag = (m.tagName || '').toLowerCase();
                if (m.dataset.qxOrigMedalClass === undefined) {
                    m.dataset.qxOrigMedalClass = m.getAttribute('class') || '';
                }
                if (tpl.medalMediaTag === 'img' && tpl.medalMediaSrc && mTag === 'img') {
                    if (m.dataset.qxOrigMedalSrc === undefined) m.dataset.qxOrigMedalSrc = m.getAttribute('src') || '';
                    if (m.getAttribute('src') !== tpl.medalMediaSrc) m.setAttribute('src', tpl.medalMediaSrc);
                    if (tpl.medalMediaClass) m.setAttribute('class', tpl.medalMediaClass);
                    copiedNativeVisual = true;
                    appliedDistinctVisual = true;
                } else if (tpl.medalMediaHtml && mTag !== 'img') {
                    if (m.dataset.qxOrigMedalHtml === undefined) m.dataset.qxOrigMedalHtml = m.innerHTML;
                    if (m.innerHTML !== tpl.medalMediaHtml) m.innerHTML = tpl.medalMediaHtml;
                    if (tpl.medalMediaClass) m.setAttribute('class', tpl.medalMediaClass);
                    if (tpl.medalMediaStyle) {
                        if (tpl.medalMediaStyle.fill) m.style.setProperty('fill', tpl.medalMediaStyle.fill, 'important');
                        if (tpl.medalMediaStyle.stroke) m.style.setProperty('stroke', tpl.medalMediaStyle.stroke, 'important');
                        if (tpl.medalMediaStyle.color) m.style.setProperty('color', tpl.medalMediaStyle.color, 'important');
                    }
                    copiedNativeVisual = true;
                    appliedDistinctVisual = true;
                }
            }
        }
        if (!tplIsDistinctFromOrig && tpl && tpl.badgeClass !== origBadgeCls) {
            copiedNativeVisual = true;
        }

        if (!copiedNativeVisual || (!appliedDistinctVisual && !isCustomRow && targetRank !== row.origRank)) {
            chain.forEach(node => {
                clearInlineMedalStyles(node);
                node.removeAttribute('data-qx-native-medal');
                node.removeAttribute('data-qx-native-medal-slot');
                if (node !== badgeEl) node.classList.add('qx-medal-cleared');
            });
            const m = captureMedalMediaNode(row, slotEl);
            if (m) m.classList.add('qx-hide-medal-el');
            badgeEl.classList.add(medalCls);
        }
    }

    function enforceSquareCircularImg(imgEl, isCardFlag) {
        if (!imgEl) return;
        imgEl.setAttribute('width', '20');
        imgEl.setAttribute('height', '20');
        imgEl.style.setProperty('width', '20px', 'important');
        imgEl.style.setProperty('height', '20px', 'important');
        imgEl.style.setProperty('min-width', '20px', 'important');
        imgEl.style.setProperty('max-width', '20px', 'important');
        imgEl.style.setProperty('min-height', '20px', 'important');
        imgEl.style.setProperty('max-height', '20px', 'important');
        imgEl.style.setProperty('flex', '0 0 20px', 'important');
        imgEl.style.setProperty('aspect-ratio', '1 / 1', 'important');
        imgEl.style.setProperty('border-radius', '9999px', 'important');
        imgEl.style.setProperty('object-fit', 'cover', 'important');
        imgEl.style.setProperty('object-position', 'center center', 'important');
        imgEl.style.setProperty('transform', 'none', 'important');
        if (isCardFlag) {
            imgEl.style.setProperty('margin-right', '8px', 'important');
        }
    }

    function isRealFlagUseHref(h) {
        if (!h || typeof h !== 'string' || !h.includes('#')) return false;
        if (/icon-(?:globe|world|academic|profile-level|medal|trophy|cup|arrow|caret|chevron|info|question)/i.test(h)) return false;
        return /(?:(?:icon[-_])?flag[-_][a-z]{2}\b|flags(?:[-_]?spritemap)?\.svg#[a-z0-9_-]+)/i.test(h);
    }

    function extractFlagSpriteSpecFromHref(h) {
        if (!isRealFlagUseHref(h)) return null;
        const hashIdx = h.indexOf('#');
        if (hashIdx === -1) return null;
        const base = h.slice(0, hashIdx);
        const frag = h.slice(hashIdx + 1);
        let prefix = 'flag-';
        if (/^icon-flag-/i.test(frag)) prefix = 'icon-flag-';
        else if (/^icon_flag_/i.test(frag)) prefix = 'icon_flag_';
        else if (/^flag_/i.test(frag)) prefix = 'flag_';
        else if (/^flag-/i.test(frag)) prefix = 'flag-';
        else if (/^[a-z]{2}$/i.test(frag)) prefix = '';
        return { base, prefix };
    }

    function cacheNativeFlagSpriteSpec(spec) {
        if (!spec || typeof spec.base !== 'string') return;
        window.__qxNativeFlagSpec = spec;
        try { sessionStorage.setItem('qxNativeFlagSpriteSpec', JSON.stringify(spec)); } catch (e) {}
    }

    function resolveNativeFlagSpriteSpec(svgEl) {
        if (svgEl) {
            const ownUse = svgEl.querySelector('use');
            if (ownUse) {
                const ownSpec = extractFlagSpriteSpecFromHref(getUseHref(ownUse));
                if (ownSpec) {
                    cacheNativeFlagSpriteSpec(ownSpec);
                    return ownSpec;
                }
            }
        }
        const docUses = document.querySelectorAll('use');
        for (let i = 0; i < docUses.length; i++) {
            const spec = extractFlagSpriteSpecFromHref(getUseHref(docUses[i]));
            if (spec) {
                cacheNativeFlagSpriteSpec(spec);
                return spec;
            }
        }
        if (window.__qxNativeFlagSpec && typeof window.__qxNativeFlagSpec.base === 'string') {
            return window.__qxNativeFlagSpec;
        }
        try {
            const raw = sessionStorage.getItem('qxNativeFlagSpriteSpec');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed.base === 'string') {
                    window.__qxNativeFlagSpec = parsed;
                    return parsed;
                }
            }
        } catch (e) {}
        return null;
    }

    function tryApplyNativeFlagSprite(svgEl, countryCode) {
        if (!svgEl || !countryCode) return false;
        const spec = resolveNativeFlagSpriteSpec(svgEl);
        const useEl = svgEl.querySelector('use');
        const hrefNow = useEl ? getUseHref(useEl) : '';
        const clsNow = svgEl.getAttribute('class') || '';
        const hasFlagUse = isRealFlagUseHref(hrefNow);
        const hasFlagAttr = /flag/i.test(clsNow) || svgEl.getAttribute('data-qx-flag-slot') === '1';
        if (!spec && !hasFlagUse) return false;
        if (!spec && hasFlagAttr && !useEl) return false;

        const effectiveSpec = spec || extractFlagSpriteSpecFromHref(hrefNow);
        if (!effectiveSpec) return false;

        if (!svgEl.dataset.qxOrigFlagInnerHtml && svgEl.getAttribute('data-qx-fallback-flag') !== '1') {
            svgEl.dataset.qxOrigFlagInnerHtml = svgEl.innerHTML;
            svgEl.dataset.qxOrigFlagViewbox = svgEl.getAttribute('viewBox') || '';
        }
        if (useEl && useEl.dataset.qxOrigFlagHref === undefined && hrefNow) {
            useEl.dataset.qxOrigFlagHref = hrefNow;
        }
        if (svgEl.dataset.qxOrigFlagClass === undefined) {
            svgEl.dataset.qxOrigFlagClass = clsNow;
        }

        let nextFrag = `${effectiveSpec.prefix !== undefined ? effectiveSpec.prefix : 'flag-'}${countryCode}`;
        const nextHref = `${effectiveSpec.base}#${nextFrag}`;

        svgEl.removeAttribute('data-qx-fallback-flag');
        if (!useEl || svgEl.querySelector('circle, rect, path, polygon')) {
            if (svgEl.dataset.qxOrigFlagViewbox !== undefined) {
                if (svgEl.dataset.qxOrigFlagViewbox) svgEl.setAttribute('viewBox', svgEl.dataset.qxOrigFlagViewbox);
                else svgEl.removeAttribute('viewBox');
            }
            svgEl.innerHTML = `<use href="${nextHref}" xlink:href="${nextHref}"></use>`;
        } else if (hrefNow !== nextHref) {
            useEl.setAttribute('href', nextHref);
            useEl.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', nextHref);
        }
        if (/\bflag-[a-z]{2}\b/i.test(clsNow)) {
            const nextCls = clsNow.replace(/\bflag-[a-z]{2}\b/gi, `flag-${countryCode}`);
            if (nextCls !== clsNow) svgEl.setAttribute('class', nextCls);
        }
        svgEl.classList.remove('qx-hide-orig-el');
        svgEl.setAttribute('data-qx-flag-code', countryCode);
        return true;
    }

    function findNativeMatchingFlagEl(countryCode, extraScopes) {
        if (!countryCode) return null;
        const countryName = (CODE_TO_COUNTRY_NAME[countryCode] || '').toLowerCase();
        const codeRe = new RegExp(`(?:flag[-_]?|/)${countryCode}(?:\\b|\\.|$)`, 'i');
        const roots = [];
        if (Array.isArray(extraScopes)) {
            extraScopes.forEach(s => { if (s && s.nodeType === 1 && !roots.includes(s)) roots.push(s); });
        }
        if (cachedLeaderboardListContainer && !roots.includes(cachedLeaderboardListContainer)) roots.push(cachedLeaderboardListContainer);
        if (document.body) roots.push(document.body);

        for (let rIdx = 0; rIdx < roots.length; rIdx++) {
            const root = roots[rIdx];
            const els = root.querySelectorAll('svg, img');
            for (let i = 0; i < els.length; i++) {
                const el = els[i];
                if (el.closest && el.closest('.qx-custom-user-row, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal')) continue;
                if (el.classList.contains('qx-row-flag-circle') || el.classList.contains('qx-card-flag-circle') || el.classList.contains('qx-row-avatar-circle')) continue;
                if (el.getAttribute('data-qx-fallback-flag') === '1') continue;
                const cls = el.getAttribute('class') || '';
                const src = el.getAttribute('src') || '';
                const alt = (el.getAttribute('alt') || '').trim().toLowerCase();
                const title = (el.getAttribute('title') || '').trim().toLowerCase();
                const aria = (el.getAttribute('aria-label') || '').trim().toLowerCase();
                const u = el.tagName.toLowerCase() === 'svg' ? el.querySelector('use') : null;
                const href = u ? getUseHref(u) : '';
                if (
                    codeRe.test(href) ||
                    codeRe.test(cls) ||
                    codeRe.test(src) ||
                    alt === countryCode ||
                    title === countryCode ||
                    aria === countryCode ||
                    (countryName && (alt === countryName || title === countryName || aria === countryName))
                ) {
                    return el;
                }
            }
        }
        return null;
    }

    function updateTopCardFlag(card, nameEl, countryCode) {
        if (!card || !countryCode) return;
        const flagUrl = getFlagIconUrl(countryCode);
        const flagUses = [...card.querySelectorAll('svg use')].filter(u => isRealFlagUseHref(getUseHref(u)));
        let anchorTarget = flagUses.length > 0
            ? flagUses[0].closest('svg')
            : (card.querySelector('svg[data-qx-flag-code]') || card.querySelector('svg[class*="flag"]') || card.querySelector('img[src*="flag"]:not(.qx-card-flag-circle)'));

        if (!anchorTarget) {
            const nameParent = nameEl?.parentElement;
            if (nameParent) {
                anchorTarget = [...nameParent.querySelectorAll('svg, img')].find(s => {
                    if (s.classList.contains('qx-card-flag-circle') || s.closest('.qx-profit-line')) return false;
                    if (isCaretOrUtilitySvg(s)) return false;
                    const sCls = s.getAttribute('class') || '';
                    if (/info|question|help|trophy|cup|medal/i.test(sCls)) return false;
                    if (nameEl && isNodeAfter(nameEl, s) && !/globe|flag/i.test(sCls + ' ' + (s.innerHTML || ''))) return false;
                    return true;
                }) || null;
            }
        }

        if (anchorTarget && anchorTarget.parentNode) {
            card.querySelectorAll('.qx-card-flag-circle').forEach(dup => dup.remove());
            anchorTarget.classList.remove('qx-hide-orig-el');
            anchorTarget.setAttribute('data-qx-flag-slot', '1');
            const wrapHost = anchorTarget.parentElement;
            if (wrapHost && wrapHost !== card) {
                wrapHost.querySelectorAll('svg, img').forEach(m => {
                    if (m !== anchorTarget && !m.contains(anchorTarget) && !m.closest('.qx-profit-line')) {
                        const isDupFlag = Boolean(m.getAttribute('data-qx-flag-code')) || /flag|globe|world/i.test((m.getAttribute('class') || '') + ' ' + (m.innerHTML || '')) || (!nameEl || !isNodeAfter(nameEl, m));
                        if (isDupFlag) m.classList.add('qx-hide-orig-el');
                    }
                });
            }

            const tag = anchorTarget.tagName.toLowerCase();
            if (tag === 'svg') {
                if (tryApplyNativeFlagSprite(anchorTarget, countryCode)) {
                    return;
                }
                const nativeMatchedEl = findNativeMatchingFlagEl(countryCode);
                if (nativeMatchedEl) {
                    if (nativeMatchedEl.tagName.toLowerCase() === 'svg') {
                        if (!anchorTarget.dataset.qxOrigFlagInnerHtml && anchorTarget.getAttribute('data-qx-fallback-flag') !== '1') {
                            anchorTarget.dataset.qxOrigFlagInnerHtml = anchorTarget.innerHTML;
                            anchorTarget.dataset.qxOrigFlagViewbox = anchorTarget.getAttribute('viewBox') || '';
                        }
                        const vb = nativeMatchedEl.getAttribute('viewBox');
                        if (vb) anchorTarget.setAttribute('viewBox', vb);
                        if (anchorTarget.innerHTML !== nativeMatchedEl.innerHTML) {
                            anchorTarget.innerHTML = nativeMatchedEl.innerHTML;
                        }
                        anchorTarget.setAttribute('data-qx-flag-code', countryCode);
                        anchorTarget.removeAttribute('data-qx-fallback-flag');
                        anchorTarget.style.setProperty('width', '20px', 'important');
                        anchorTarget.style.setProperty('height', '20px', 'important');
                        anchorTarget.style.setProperty('min-width', '20px', 'important');
                        anchorTarget.style.setProperty('flex-shrink', '0', 'important');
                        anchorTarget.style.setProperty('border-radius', '9999px', 'important');
                        anchorTarget.style.setProperty('overflow', 'hidden', 'important');
                        anchorTarget.style.setProperty('display', 'inline-block', 'important');
                        anchorTarget.style.setProperty('vertical-align', 'middle', 'important');
                        return;
                    } else if (nativeMatchedEl.tagName.toLowerCase() === 'img' && nativeMatchedEl.getAttribute('src')) {
                        anchorTarget.classList.add('qx-hide-orig-el');
                        const img = document.createElement('img');
                        img.className = 'qx-card-flag-circle';
                        img.setAttribute('src', nativeMatchedEl.getAttribute('src'));
                        enforceSquareCircularImg(img, true);
                        anchorTarget.parentNode.insertBefore(img, anchorTarget);
                        return;
                    }
                }
                const svgInner = getCircularFlagSvgMarkup(countryCode);
                if (svgInner) {
                    if (!anchorTarget.dataset.qxOrigFlagInnerHtml && anchorTarget.getAttribute('data-qx-fallback-flag') !== '1') {
                        anchorTarget.dataset.qxOrigFlagInnerHtml = anchorTarget.innerHTML;
                        anchorTarget.dataset.qxOrigFlagViewbox = anchorTarget.getAttribute('viewBox') || '';
                    }
                    if (anchorTarget.getAttribute('data-qx-flag-code') !== countryCode || anchorTarget.getAttribute('data-qx-fallback-flag') !== '1') {
                        anchorTarget.setAttribute('viewBox', '0 0 64 64');
                        anchorTarget.innerHTML = svgInner;
                        anchorTarget.setAttribute('data-qx-flag-code', countryCode);
                        anchorTarget.setAttribute('data-qx-fallback-flag', '1');
                    }
                    anchorTarget.style.setProperty('width', '20px', 'important');
                    anchorTarget.style.setProperty('height', '20px', 'important');
                    anchorTarget.style.setProperty('min-width', '20px', 'important');
                    anchorTarget.style.setProperty('flex-shrink', '0', 'important');
                    anchorTarget.style.setProperty('border-radius', '9999px', 'important');
                    anchorTarget.style.setProperty('overflow', 'hidden', 'important');
                    anchorTarget.style.setProperty('display', 'inline-block', 'important');
                    anchorTarget.style.setProperty('vertical-align', 'middle', 'important');
                    return;
                }
                anchorTarget.classList.add('qx-hide-orig-el');
                let img = document.createElement('img');
                img.className = 'qx-card-flag-circle';
                img.setAttribute('src', flagUrl);
                enforceSquareCircularImg(img, true);
                anchorTarget.parentNode.insertBefore(img, anchorTarget);
            } else if (tag === 'img') {
                const nativeMatchedEl = findNativeMatchingFlagEl(countryCode);
                const nextSrc = (nativeMatchedEl && nativeMatchedEl.tagName.toLowerCase() === 'img' && nativeMatchedEl.getAttribute('src')) || flagUrl;
                if (anchorTarget.getAttribute('src') !== nextSrc) anchorTarget.setAttribute('src', nextSrc);
                enforceSquareCircularImg(anchorTarget, false);
            }
        } else if (nameEl && nameEl.parentNode) {
            const nativeMatchedEl = findNativeMatchingFlagEl(countryCode);
            const nextSrc = (nativeMatchedEl && nativeMatchedEl.tagName.toLowerCase() === 'img' && nativeMatchedEl.getAttribute('src')) || flagUrl;
            let cardFlagImg = card.querySelector('.qx-card-flag-circle');
            if (!cardFlagImg) {
                cardFlagImg = document.createElement('img');
                cardFlagImg.className = 'qx-card-flag-circle';
                cardFlagImg.setAttribute('src', nextSrc);
                enforceSquareCircularImg(cardFlagImg, true);
                nameEl.parentNode.insertBefore(cardFlagImg, nameEl);
            } else {
                if (cardFlagImg.getAttribute('src') !== nextSrc) cardFlagImg.setAttribute('src', nextSrc);
                enforceSquareCircularImg(cardFlagImg, true);
            }
        }
    }

    let qxTraderPopoverHideTimer = null;

    // --- REAL TRADE DATA COLLECTOR (NO RANDOM NUMBERS: NETWORK + DOM + REACT + BALANCE DELTA) ---
    const REAL_TRADES_SESSION_KEY = 'qx_real_closed_trades_v1';
    const realStore = window.__qxRealTradesStore || (window.__qxRealTradesStore = {
        trades: [],
        seenKeys: new Set(),
        pendingStakes: [],
        activeStakes: [],
        openDealsById: new Map(),
        lastTrackedBalance: null,
        lastNetworkTradeAt: 0,
        nativeStats: null,
        hooksInstalled: false,
        lastDomScanAt: 0,
        suppressBalUntil: 0
    });

    (function hydrateRealTradesFromSession() {
        try {
            if (realStore.trades.length > 0) return;
            const raw = sessionStorage.getItem(REAL_TRADES_SESSION_KEY);
            if (!raw) return;
            const arr = JSON.parse(raw);
            if (Array.isArray(arr)) {
                arr.forEach(item => {
                    if (item && Number.isFinite(Number(item.amount)) && Number(item.amount) > 0 && Number.isFinite(Number(item.profit))) {
                        const key = String(item.id || `${item.ts}_${item.amount}_${item.profit}`);
                        if (!realStore.seenKeys.has(key)) {
                            realStore.seenKeys.add(key);
                            realStore.trades.push({
                                id: key,
                                amount: Number(item.amount),
                                profit: Number(item.profit),
                                ts: Number(item.ts) || Date.now(),
                                source: String(item.source || 'session')
                            });
                        }
                    }
                });
            }
        } catch (e) {}
    })();

    function persistRealTradesToSession() {
        try {
            if (realStore.trades.length > 500) {
                realStore.trades = realStore.trades.slice(-500);
            }
            sessionStorage.setItem(REAL_TRADES_SESSION_KEY, JSON.stringify(realStore.trades));
        } catch (e) {}
    }

    function recordRealClosedTrade(entry) {
        if (!entry) return false;
        const amount = Number(entry.amount);
        const profit = Number(entry.profit);
        if (!Number.isFinite(amount) || amount <= 0 || !Number.isFinite(profit)) return false;
        const ts = Number(entry.ts) || Date.now();
        const key = String(entry.id || `${entry.source || 'tr'}_${Math.round(ts / 1000)}_${amount.toFixed(2)}_${profit.toFixed(2)}`);
        if (realStore.seenKeys.has(key)) return false;

        // Avoid double-counting a delta fallback trade if network/DOM already captured the exact same trade
        const isDeltaSource = entry.source === 'delta' || entry.source === 'delta-loss';
        const recentMatchIdx = realStore.trades.findIndex(t =>
            Math.abs(t.ts - ts) <= 6000 &&
            Math.abs(t.amount - amount) < 0.01 &&
            Math.abs(t.profit - profit) < 0.05 &&
            (isDeltaSource || t.source === 'delta' || t.source === 'delta-loss')
        );
        if (recentMatchIdx !== -1) {
            if (!isDeltaSource) {
                realStore.trades[recentMatchIdx] = { id: key, amount, profit, ts, source: entry.source || 'net' };
                realStore.seenKeys.add(key);
                persistRealTradesToSession();
            }
            return false;
        }

        realStore.seenKeys.add(key);
        realStore.trades.push({ id: key, amount, profit, ts, source: entry.source || 'net' });
        if (!isDeltaSource) realStore.lastNetworkTradeAt = Date.now();
        persistRealTradesToSession();
        return true;
    }

    function captureNativeStatsObj(obj) {
        if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return;
        const tc = obj.tradesCount ?? obj.trades_count ?? obj.dealsCount ?? obj.deals_count ?? obj.countTrades;
        const pt = obj.profitableTrades ?? obj.profitable_trades ?? obj.profitableCount ?? obj.profitable_count ?? obj.wins ?? obj.winCount;
        const avg = obj.avgProfit ?? obj.avg_profit ?? obj.averageProfit ?? obj.average_profit;
        const minA = obj.minTradeAmount ?? obj.min_trade_amount ?? obj.minAmount ?? obj.min_amount;
        const maxA = obj.maxTradeAmount ?? obj.max_trade_amount ?? obj.maxAmount ?? obj.max_amount;
        const tp = obj.tradesProfit ?? obj.trades_profit ?? obj.totalProfit ?? obj.profit;

        if (tc !== undefined && Number.isFinite(Number(tc)) && (pt !== undefined || avg !== undefined || minA !== undefined || maxA !== undefined)) {
            realStore.nativeStats = {
                tradesCount: Math.max(0, Math.round(Number(tc))),
                profitableTrades: pt !== undefined && Number.isFinite(Number(pt)) ? Math.max(0, Math.round(Number(pt))) : 0,
                tradesProfit: tp !== undefined && Number.isFinite(Number(tp)) ? Number(tp) : null,
                avgProfit: avg !== undefined && Number.isFinite(Number(avg)) ? Number(avg) : null,
                minAmount: minA !== undefined && Number.isFinite(Number(minA)) ? Number(minA) : null,
                maxAmount: maxA !== undefined && Number.isFinite(Number(maxA)) ? Number(maxA) : null,
                capturedAt: Date.now()
            };
        }
    }

    function inspectNetworkPayloadForTrades(node, depth) {
        if (!node || depth > 5) return;
        if (Array.isArray(node)) {
            for (let i = 0; i < node.length && i < 120; i++) {
                inspectNetworkPayloadForTrades(node[i], depth + 1);
            }
            return;
        }
        if (typeof node !== 'object') return;

        captureNativeStatsObj(node);

        const rawId = node.id ?? node.dealId ?? node.orderId ?? node.uid;
        const rawAmt = node.amount ?? node.sum ?? node.investment ?? node.stake;
        const amtNum = rawAmt !== undefined ? Number(rawAmt) : NaN;
        if (rawId !== undefined && Number.isFinite(amtNum) && amtNum > 0 && !node.closeTime && !node.closeTimestamp && node.profit === undefined && node.winAmount === undefined) {
            if (realStore.openDealsById.size > 400) {
                const firstKey = realStore.openDealsById.keys().next().value;
                if (firstKey !== undefined) realStore.openDealsById.delete(firstKey);
            }
            realStore.openDealsById.set(String(rawId), { id: String(rawId), amount: amtNum, ts: Date.now() });
        }

        const isClosedObj =
            node.isClosed === true ||
            Boolean(node.closeTime || node.closeTimestamp || node.closedAt || node.close_time) ||
            (node.status && /closed|win|loss|finished|settled/i.test(String(node.status)));

        const rawProfit = node.profit ?? node.netProfit ?? node.net_profit ?? node.closeProfit;
        const rawWin = node.winAmount ?? node.win_amount ?? node.payout;

        let resolvedAmt = Number.isFinite(amtNum) && amtNum > 0 ? amtNum : NaN;
        if (Number.isNaN(resolvedAmt) && rawId !== undefined && realStore.openDealsById.has(String(rawId))) {
            resolvedAmt = realStore.openDealsById.get(String(rawId)).amount;
        }

        if (Number.isFinite(resolvedAmt) && resolvedAmt > 0 && (isClosedObj || rawProfit !== undefined || rawWin !== undefined)) {
            let profitVal = NaN;
            if (rawProfit !== undefined && Number.isFinite(Number(rawProfit))) {
                profitVal = Number(rawProfit);
            } else if (rawWin !== undefined && Number.isFinite(Number(rawWin))) {
                const winNum = Number(rawWin);
                profitVal = winNum === 0 ? -resolvedAmt : (winNum - resolvedAmt);
            }
            if (Number.isFinite(profitVal) && (isClosedObj || rawProfit !== undefined || rawWin !== undefined)) {
                const ts = Number(node.closeTimestamp || node.close_time || node.updatedAt) || Date.now();
                recordRealClosedTrade({
                    id: rawId ? `net_${rawId}` : undefined,
                    amount: resolvedAmt,
                    profit: profitVal,
                    ts: ts < 1e12 ? ts * 1000 : ts,
                    source: 'net'
                });
            }
        }

        const keys = Object.keys(node);
        for (let i = 0; i < keys.length && i < 24; i++) {
            const v = node[keys[i]];
            if (v && typeof v === 'object') {
                inspectNetworkPayloadForTrades(v, depth + 1);
            }
        }
    }

    function hasTradeKeywords(str) {
        return (
            str.indexOf('"profit"') !== -1 ||
            str.indexOf('"winAmount"') !== -1 ||
            str.indexOf('"win_amount"') !== -1 ||
            str.indexOf('"isClosed"') !== -1 ||
            str.indexOf('"closeTime"') !== -1 ||
            str.indexOf('"closeTimestamp"') !== -1 ||
            str.indexOf('"tradesCount"') !== -1 ||
            str.indexOf('"trades_count"') !== -1 ||
            str.indexOf('"profitableTrades"') !== -1 ||
            str.indexOf('"avgProfit"') !== -1 ||
            str.indexOf('"dealId"') !== -1 ||
            str.indexOf('"orderId"') !== -1 ||
            str.indexOf('"closeProfit"') !== -1 ||
            str.indexOf('"netProfit"') !== -1 ||
            str.indexOf('"investment"') !== -1
        );
    }

    function parseSocketOrJsonMessage(rawText, fromWs) {
        if (typeof rawText !== 'string' || rawText.length < 12) return;
        if (fromWs && rawText.length > 65536) return;
        if (!fromWs && rawText.length > 260000) return;
        if (!hasTradeKeywords(rawText)) return;

        let clean = rawText.trim();
        if (clean.startsWith('42')) {
            const idx = clean.indexOf('[');
            if (idx === -1) return;
            clean = clean.slice(idx);
        } else if (clean[0] !== '{' && clean[0] !== '[') {
            return;
        }
        try {
            const parsed = JSON.parse(clean);
            inspectNetworkPayloadForTrades(parsed, 0);
        } catch (e) {}
    }

    function readCurrentInvestmentStake(btn) {
        try {
            const cachedInp = window.__qxCachedStakeInput;
            if (cachedInp && cachedInp.isConnected && cachedInp.value) {
                const cn = parseFloat(String(cachedInp.value).replace(/[^0-9.]/g, ''));
                if (Number.isFinite(cn) && cn > 0) return cn;
            }
            const scopeRoot = (btn && btn.closest && (btn.closest('form, aside, [class*="deal" i], [class*="sidebar" i], [class*="trade" i]') || btn.parentElement?.parentElement)) || document;
            const labels = scopeRoot.querySelectorAll('div, span, label');
            for (let i = 0; i < labels.length && i < 250; i++) {
                const el = labels[i];
                if (el.children.length > 0) continue;
                if (/^\s*investment\s*$/i.test(el.textContent || '')) {
                    const box = el.parentElement?.parentElement || el.parentElement;
                    if (!box) continue;
                    const inp = box.querySelector('input');
                    if (inp) window.__qxCachedStakeInput = inp;
                    if (inp && inp.value) {
                        const n = parseFloat(String(inp.value).replace(/[^0-9.]/g, ''));
                        if (Number.isFinite(n) && n > 0) return n;
                    }
                    const txtVal = (box.textContent || '').replace(/investment/i, '').trim();
                    const n2 = parseFloat(txtVal.replace(/[^0-9.]/g, ''));
                    if (Number.isFinite(n2) && n2 > 0) return n2;
                }
            }
        } catch (e) {}
        return null;
    }

    function installRealTradeNetworkHooks() {
        if (realStore.hooksInstalled) return;
        realStore.hooksInstalled = true;

        try {
            if (typeof window.fetch === 'function' && !window.fetch.__qxTradeTracked) {
                const origFetch = window.fetch;
                const wrappedFetch = function () {
                    const resPromise = origFetch.apply(this, arguments);
                    try {
                        const url = typeof arguments[0] === 'string' ? arguments[0] : (arguments[0]?.url || '');
                        if (!window.__qxExtPaused && /(?:\/api\/|v1\/|v2\/).*(?:deals?|orders?|history|analytic|leader|statistic|trades)/i.test(url)) {
                            resPromise.then(r => {
                                if (!r || !r.ok || typeof r.clone !== 'function') return;
                                const ct = (r.headers && r.headers.get && r.headers.get('content-type')) || '';
                                if (ct && !/json/i.test(ct)) return;
                                r.clone().text().then(t => {
                                    if (t && t.length <= 131072) {
                                        setTimeout(() => parseSocketOrJsonMessage(t, false), 0);
                                    }
                                }).catch(() => {});
                            }).catch(() => {});
                        }
                    } catch (e) {}
                    return resPromise;
                };
                wrappedFetch.__qxTradeTracked = true;
                window.fetch = wrappedFetch;
            }
        } catch (e) {}

        try {
            if (typeof XMLHttpRequest !== 'undefined' && !XMLHttpRequest.prototype.__qxTradeTracked) {
                XMLHttpRequest.prototype.__qxTradeTracked = true;
                const origSend = XMLHttpRequest.prototype.send;
                XMLHttpRequest.prototype.send = function () {
                    try {
                        this.addEventListener('load', function () {
                            if (!window.__qxExtPaused && this.responseURL && /(?:\/api\/|v1\/|v2\/).*(?:deals?|orders?|history|analytic|leader|statistic|trades)/i.test(this.responseURL)) {
                                const txt = typeof this.responseText === 'string' ? this.responseText : '';
                                if (txt && txt.length <= 131072) {
                                    setTimeout(() => parseSocketOrJsonMessage(txt, false), 0);
                                }
                            }
                        });
                    } catch (e) {}
                    return origSend.apply(this, arguments);
                };
            }
        } catch (e) {}

        try {
            if (!window.__qxBuySellClickTracked) {
                window.__qxBuySellClickTracked = true;
                const onTradeButtonClick = (ev) => {
                    if (window.__qxExtPaused) return;
                    const t = ev.target;
                    if (!t || !t.closest || t.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, .qx-custom-trader-popover')) return;
                    const btn = t.closest('button, [role="button"]');
                    if (!btn) return;
                    const lbl = (btn.textContent || '').replace(/\s+/g, ' ').trim();
                    if (/^(buy|sell|up|down|call|put)$/i.test(lbl) || /\b(button--success|button--danger|call-btn|put-btn|deal-button)\b/i.test(btn.className || '')) {
                        const cachedInp = window.__qxCachedStakeInput;
                        if (cachedInp && cachedInp.isConnected && cachedInp.value) {
                            const cn = parseFloat(String(cachedInp.value).replace(/[^0-9.]/g, ''));
                            if (Number.isFinite(cn) && cn > 0) {
                                realStore.pendingStakes.push({ amount: cn, ts: Date.now() });
                                if (realStore.pendingStakes.length > 20) realStore.pendingStakes.shift();
                            }
                        } else {
                            setTimeout(() => {
                                if (window.__qxExtPaused) return;
                                const stake = readCurrentInvestmentStake(btn);
                                if (stake && stake > 0) {
                                    realStore.pendingStakes.push({ amount: stake, ts: Date.now() });
                                    if (realStore.pendingStakes.length > 20) realStore.pendingStakes.shift();
                                }
                            }, 80);
                        }
                        if (typeof window.__qxScheduleHeaderResyncFast === 'function') {
                            window.__qxScheduleHeaderResyncFast();
                        }
                    }
                };
                document.addEventListener('click', onTradeButtonClick, { capture: true, passive: true });
            }
        } catch (e) {}
    }

    installRealTradeNetworkHooks();

    function extractMoneyValuesFromText(txt) {
        if (!txt) return [];
        const out = [];
        const re = /([+-]?)\s*(?:\$\s*([\d,]+(?:\.\d+)?)|([\d,]+(?:\.\d+)?)\s*\$)/g;
        let m;
        while ((m = re.exec(txt)) !== null) {
            const sign = m[1] === '-' ? -1 : (m[1] === '+' ? 1 : 0);
            const rawNum = parseFloat((m[2] || m[3] || '').replace(/,/g, ''));
            if (Number.isFinite(rawNum) && rawNum < 10000000) {
                out.push({ val: rawNum, sign });
            }
        }
        return out;
    }

    let lastFiberRootScanAt = 0;
    function scanDomAndReactRealTrades(force) {
        const isMainTradePage = /\/(?:demo-)?trade(?:\/|$)/i.test(location.pathname || '');
        if (!force && isMainTradePage) return;
        const now = performance.now();
        if (!force && now - realStore.lastDomScanAt < 5000) return;
        realStore.lastDomScanAt = now;

        // 1. Scan Quotex Analytics / Trades History DOM if mounted
        try {
            const dealContainers = document.querySelectorAll('[class*="deal" i], [class*="trade" i], [class*="history" i], [class*="order" i]');
            for (let i = 0; i < dealContainers.length && i < 80; i++) {
                const el = dealContainers[i];
                if (!el || el.childElementCount > 12 || el.closest('header, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, .qx-custom-trader-popover, .qx-fake-tx-container')) continue;
                const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
                if (!txt || txt.length > 160 || txt.length < 6) continue;
                if (!txt.includes('$') || /your\s+position|leader\s*board|deposit|payout\s*\d+%|pending\s+trade/i.test(txt)) continue;
                // Skip active countdown open deals ("00:00:15") unless there's already a settled result
                if (/\b\d{2}:\d{2}:\d{2}\b/.test(txt) && !/[+-]\s*\$/.test(txt)) continue;

                const monies = extractMoneyValuesFromText(txt);
                if (monies.length >= 2) {
                    const stake = monies[0].val;
                    const second = monies[1];
                    if (stake <= 0) continue;
                    let profit = NaN;
                    if (second.sign !== 0) {
                        profit = second.sign * second.val;
                    } else if (second.val === 0) {
                        profit = -stake;
                    } else {
                        profit = second.val - stake;
                    }
                    if (Number.isFinite(profit)) {
                        const rowId = el.getAttribute('data-id') || el.id || `dom_${txt.replace(/\s+/g, '_')}`;
                        recordRealClosedTrade({
                            id: rowId,
                            amount: stake,
                            profit,
                            ts: Date.now(),
                            source: 'dom'
                        });
                    }
                }
            }
        } catch (e) {}

        // 2. Shallow React Fiber scan only when forced (popover open) or periodically when still empty
        if (!force && (realStore.trades.length > 0 || now - lastFiberRootScanAt < 8000)) return;
        lastFiberRootScanAt = now;
        try {
            const probeNodes = [
                document.querySelector('[class*="trades" i], [class*="deals" i]'),
                cachedLeaderboardCard || findLeaderboardCard(),
                force ? document.getElementById('root') : null
            ].filter(Boolean);

            for (const pNode of probeNodes) {
                const rKey = Object.keys(pNode).find(k => k.startsWith('__reactFiber$') || k.startsWith('__reactContainer$'));
                if (!rKey) continue;
                let fib = pNode[rKey];
                for (let step = 0; step < 12 && fib; step++) {
                    if (fib.memoizedProps) inspectNetworkPayloadForTrades(fib.memoizedProps, 2);
                    if (fib.memoizedState && typeof fib.memoizedState === 'object') {
                        const st = fib.memoizedState.memoizedState || fib.memoizedState;
                        if (st && typeof st === 'object') inspectNetworkPayloadForTrades(st, 2);
                    }
                    fib = fib.return;
                }
            }
        } catch (e) {}
    }

    function trackBalanceDeltaForRealTrades(currentBalance) {
        if (currentBalance === null || !Number.isFinite(currentBalance)) return;
        const now = Date.now();
        realStore.activeStakes = realStore.activeStakes.filter(s => now - s.openedAt < 900000);
        if (now < realStore.suppressBalUntil) {
            realStore.lastTrackedBalance = currentBalance;
            return;
        }
        if (realStore.lastTrackedBalance === null) {
            realStore.lastTrackedBalance = currentBalance;
            return;
        }
        const delta = Number((currentBalance - realStore.lastTrackedBalance).toFixed(2));
        realStore.lastTrackedBalance = currentBalance;
        if (Math.abs(delta) < 0.01) return;

        // Ignore if network tracker just recorded a trade within 1.8s
        if (now - realStore.lastNetworkTradeAt < 1800) return;

        if (delta < 0) {
            const stakeAmt = Math.abs(delta);
            const recentClickIdx = realStore.pendingStakes.findIndex(p => now - p.ts < 8000 && Math.abs(p.amount - stakeAmt) < 0.5);
            if (recentClickIdx !== -1) {
                realStore.pendingStakes.splice(recentClickIdx, 1);
                realStore.activeStakes.push({ amount: stakeAmt, openedAt: now });
            } else if (stakeAmt >= 1 && stakeAmt <= 50000) {
                realStore.activeStakes.push({ amount: stakeAmt, openedAt: now });
            }
            if (realStore.activeStakes.length > 40) realStore.activeStakes.shift();
        } else if (delta > 0 && realStore.activeStakes.length > 0) {
            let matchIdx = -1;
            for (let i = realStore.activeStakes.length - 1; i >= 0; i--) {
                const sAmt = realStore.activeStakes[i].amount;
                if (delta >= sAmt * 0.99 && delta <= sAmt * 2.15) {
                    matchIdx = i;
                    break;
                }
            }
            if (matchIdx !== -1) {
                const stakeObj = realStore.activeStakes.splice(matchIdx, 1)[0];
                const netProfit = Number((delta - stakeObj.amount).toFixed(2));
                recordRealClosedTrade({
                    id: `delta_${now}_${stakeObj.amount.toFixed(2)}_${netProfit.toFixed(2)}`,
                    amount: stakeObj.amount,
                    profit: netProfit,
                    ts: now,
                    source: 'delta'
                });
            }
        }
    }

    function closeTraderPopover() {
        clearTimeout(qxTraderPopoverHideTimer);
        document.querySelectorAll('.qx-custom-trader-popover').forEach(p => p.remove());
    }

    function ensureTraderPopoverDocListeners() {
        if (window.__qxTraderPopoverDocBound) return;
        window.__qxTraderPopoverDocBound = true;
        document.addEventListener('click', (ev) => {
            const target = ev.target;
            if (target && target.closest && target.closest('.qx-custom-user-row, [data-qx-lb-name-trigger="1"], .qx-custom-trader-popover')) return;
            closeTraderPopover();
        }, true);
        document.addEventListener('keydown', (ev) => {
            if (ev.key === 'Escape') closeTraderPopover();
        });
        window.addEventListener('scroll', (ev) => {
            const t = ev.target;
            if (t && t.closest && t.closest('.qx-custom-trader-popover')) return;
            closeTraderPopover();
        }, true);
    }

    function computeTraderPopoverStats(meta) {
        scanDomAndReactRealTrades(true);

        const realTrades = Array.isArray(realStore.trades) ? realStore.trades : [];
        const ns = realStore.nativeStats;

        let tradesCount = realTrades.length;
        let profitableTrades = realTrades.filter(t => t.profit > 0).length;
        let realSumProfit = realTrades.reduce((sum, t) => sum + t.profit, 0);
        let avgProfitNum = tradesCount > 0 ? (realSumProfit / tradesCount) : 0;
        let minTradeNum = tradesCount > 0 ? Math.min(...realTrades.map(t => t.amount)) : 0;
        let maxTradeNum = tradesCount > 0 ? Math.max(...realTrades.map(t => t.amount)) : 0;

        if (ns && ns.tradesCount > 0 && ns.tradesCount >= tradesCount) {
            tradesCount = ns.tradesCount;
            profitableTrades = ns.profitableTrades;
            if (ns.tradesProfit !== null) realSumProfit = ns.tradesProfit;
            avgProfitNum = ns.avgProfit !== null ? ns.avgProfit : (tradesCount > 0 ? (realSumProfit / tradesCount) : 0);
            if (ns.minAmount !== null) minTradeNum = ns.minAmount;
            if (ns.maxAmount !== null) maxTradeNum = ns.maxAmount;
        }

        const formattedAvg = (avgProfitNum < 0 ? '-$' : '$') + Math.abs(avgProfitNum).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const hasLbProfit = meta && meta.formattedProfit && Math.abs(Number(meta.profitAmount) || 0) >= 0.005;
        const formattedProfit = hasLbProfit
            ? meta.formattedProfit
            : ((realSumProfit < 0 ? '-$' : '$') + Math.abs(realSumProfit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));

        return {
            tradesCount,
            profitableTrades,
            formattedProfit,
            formattedAvg,
            formattedMin: formatUsd(minTradeNum),
            formattedMax: formatUsd(maxTradeNum)
        };
    }

    function positionTraderPopover(pop, rowEl) {
        if (!pop || !rowEl || !rowEl.isConnected) return;
        const rect = rowEl.getBoundingClientRect();
        const vw = window.innerWidth || document.documentElement.clientWidth || 360;
        const vh = window.innerHeight || document.documentElement.clientHeight || 640;
        const popW = pop.offsetWidth || 268;
        const popH = pop.offsetHeight || 210;

        let left = rect.right + 10;
        if (left + popW > vw - 10) {
            left = Math.max(10, vw - popW - 12);
        }
        let top = rect.top + (rect.height / 2) - (popH / 2);
        if (top < 10) top = 10;
        if (top + popH > vh - 10) top = Math.max(10, vh - popH - 10);

        pop.style.left = Math.round(left) + 'px';
        pop.style.top = Math.round(top) + 'px';
    }

    function renderTraderPopoverContent(pop, meta) {
        const stats = computeTraderPopoverStats(meta);
        const tierIconId = meta.tierIconId || 'icon-profile-level-vip';
        pop.innerHTML = `
            <div class="qx-tp-header">
                <img class="qx-tp-avatar" src="${escapeHtml(meta.userAvatar)}" alt="">
                <div class="qx-tp-identity">
                    <div class="qx-tp-country">${escapeHtml(meta.countryName || 'Bangladesh')}</div>
                    <div class="qx-tp-name-row">
                        <span class="qx-tp-name">${escapeHtml(meta.customName || 'Trader')}</span>
                        <svg class="qx-tp-tier-svg ${escapeHtml(tierIconId)}" viewBox="0 0 24 24"><use href="/profile/images/spritemap.svg#${escapeHtml(tierIconId)}" xlink:href="/profile/images/spritemap.svg#${escapeHtml(tierIconId)}"></use></svg>
                    </div>
                </div>
            </div>
            <div class="qx-tp-grid">
                <div class="qx-tp-cell">
                    <span class="qx-tp-val">${stats.tradesCount}</span>
                    <span class="qx-tp-lbl">Trades count</span>
                </div>
                <div class="qx-tp-cell">
                    <span class="qx-tp-val">${stats.profitableTrades}</span>
                    <span class="qx-tp-lbl">Profitable trades</span>
                </div>
                <div class="qx-tp-cell">
                    <span class="qx-tp-val">${escapeHtml(stats.formattedProfit)}</span>
                    <span class="qx-tp-lbl">Trades profit</span>
                </div>
                <div class="qx-tp-cell">
                    <span class="qx-tp-val">${escapeHtml(stats.formattedAvg)}</span>
                    <span class="qx-tp-lbl">Average profit</span>
                </div>
                <div class="qx-tp-cell">
                    <span class="qx-tp-val">${escapeHtml(stats.formattedMin)}</span>
                    <span class="qx-tp-lbl">Min trade amount</span>
                </div>
                <div class="qx-tp-cell">
                    <span class="qx-tp-val">${escapeHtml(stats.formattedMax)}</span>
                    <span class="qx-tp-lbl">Max trade amount</span>
                </div>
            </div>
        `;
    }

    function openTraderPopover(rowEl, pinned) {
        if (!isStrictPcDevice()) {
            closeTraderPopover();
            return;
        }
        if (!rowEl || !rowEl.__qxTraderMeta) return;
        ensureTraderPopoverDocListeners();
        clearTimeout(qxTraderPopoverHideTimer);

        let pop = document.querySelector('.qx-custom-trader-popover');
        if (!pop) {
            pop = document.createElement('div');
            pop.className = 'qx-custom-trader-popover';
            pop.addEventListener('click', (ev) => ev.stopPropagation());
            pop.addEventListener('mouseenter', () => clearTimeout(qxTraderPopoverHideTimer));
            pop.addEventListener('mouseleave', () => {
                if (pop.dataset.qxPinned !== '1') {
                    qxTraderPopoverHideTimer = setTimeout(closeTraderPopover, 160);
                }
            });
            document.body.appendChild(pop);
        }
        if (pinned) pop.dataset.qxPinned = '1';
        pop.__qxAnchorRow = rowEl;
        renderTraderPopoverContent(pop, rowEl.__qxTraderMeta);
        positionTraderPopover(pop, rowEl);
    }

    function bindCustomRowPopoverEvents(targetEl) {
        if (!targetEl) return;
        if (!isStrictPcDevice()) {
            targetEl.removeAttribute('data-qx-pc-popover');
            return;
        }
        targetEl.setAttribute('data-qx-pc-popover', '1');
        if (targetEl.dataset.qxPopoverBound === '1') return;
        targetEl.dataset.qxPopoverBound = '1';

        targetEl.addEventListener('click', (ev) => {
            if (!isStrictPcDevice()) return;
            ev.stopPropagation();
            const existing = document.querySelector('.qx-custom-trader-popover');
            if (existing && existing.__qxAnchorRow === targetEl && existing.dataset.qxPinned === '1') {
                closeTraderPopover();
            } else {
                openTraderPopover(targetEl, true);
            }
        });

        targetEl.addEventListener('mouseenter', () => {
            if (!isStrictPcDevice()) return;
            if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
            const existing = document.querySelector('.qx-custom-trader-popover');
            if (existing && existing.dataset.qxPinned === '1') return;
            openTraderPopover(targetEl, false);
        });

        targetEl.addEventListener('mouseleave', () => {
            if (!isStrictPcDevice()) return;
            const existing = document.querySelector('.qx-custom-trader-popover');
            if (existing && existing.dataset.qxPinned === '1') return;
            qxTraderPopoverHideTimer = setTimeout(closeTraderPopover, 160);
        });
    }

    function findRowAvatarEl(rowEl, parsed) {
        if (!rowEl || !parsed) return null;
        const rankEl = parsed.rankTextNode ? parsed.rankTextNode.parentElement : null;
        const nameEl = parsed.nameTextNode ? parsed.nameTextNode.parentElement : null;
        const profitEl = parsed.profitTextNode ? parsed.profitTextNode.parentElement : null;
        const { slotEl: rankSlot } = getRankSlotAndBadge(parsed);
        const candidates = [...rowEl.querySelectorAll('img:not(.qx-row-flag-circle):not(.qx-row-avatar-circle), svg')];
        return candidates.find(m => {
            if (m === parsed.flagRefEl || (parsed.flagRefEl && m.contains(parsed.flagRefEl))) return false;
            if (m.classList.contains('qx-hide-medal-el') || m.classList.contains('qx-row-flag-circle')) return false;
            const mCls = m.getAttribute('class') || '';
            if (/flag-/i.test(mCls)) return false;
            const useEl = m.tagName.toLowerCase() === 'svg' ? m.querySelector('use') : null;
            const useHref = useEl ? getUseHref(useEl) : '';
            if (/flag-/i.test(useHref)) return false;
            if (rankEl && (m === rankEl || m.contains(rankEl))) return false;
            if (rankSlot && (m === rankSlot || rankSlot.contains(m)) && (!parsed.flagRefEl || !isNodeAfter(parsed.flagRefEl, m))) return false;
            if (nameEl && (m === nameEl || m.contains(nameEl) || nameEl.contains(m))) return false;
            if (profitEl && (m === profitEl || m.contains(profitEl) || profitEl.contains(m))) return false;
            const isExplicitAvatar = /avatar|user|profile/i.test(mCls) || /avatar|user|profile/i.test(useHref) || Boolean(m.closest && m.closest('[class*="avatar" i]'));
            if (isExplicitAvatar) {
                return !nameEl || isNodeAfter(m, nameEl);
            }
            if (parsed.flagRefEl) {
                return isNodeAfter(parsed.flagRefEl, m) && (!nameEl || isNodeAfter(m, nameEl));
            }
            return m.tagName.toLowerCase() === 'img';
        }) || null;
    }

    function findNativeDefaultAvatarTemplate(rows) {
        if (!Array.isArray(rows)) return null;
        for (let i = 0; i < rows.length; i++) {
            const r = rows[i];
            if (!r || !r.el || r.el.classList.contains('qx-custom-user-row')) continue;
            const av = findRowAvatarEl(r.el, r);
            if (av && av.tagName.toLowerCase() === 'svg') {
                return av;
            }
        }
        const imgCounts = new Map();
        for (let i = 0; i < rows.length; i++) {
            const r = rows[i];
            if (!r || !r.el || r.el.classList.contains('qx-custom-user-row')) continue;
            const av = findRowAvatarEl(r.el, r);
            if (av && av.tagName.toLowerCase() === 'img' && av.getAttribute('src')) {
                const s = av.getAttribute('src');
                imgCounts.set(s, { count: (imgCounts.get(s)?.count || 0) + 1, el: av });
            }
        }
        let best = null;
        imgCounts.forEach(entry => {
            if (!best || entry.count > best.count) best = entry;
        });
        return best && best.count >= 2 ? best.el : null;
    }

    function buildOrUpdateCustomUserRow(container, rows, targetRank, customName, formattedProfit, profitAmount, isLoss, countryCode, currentBalance, medalTemplates, preClonedRow) {
        const userAvatar = getUserAvatarUrl();
        const hasCustomPhoto = Boolean(userAvatar && userAvatar !== DEFAULT_USER_AVATAR_SVG);
        const flagCdnSrc = getFlagIconUrl(countryCode);

        const templateRow =
            (targetRank <= 3 ? rows.find(r => r.origRank === targetRank) : rows.find(r => r.origRank >= 4)) ||
            rows[0];
        if (!templateRow && !preClonedRow) return;

        let customRow = container.querySelector('.qx-custom-user-row');
        const desiredMode = targetRank <= 3 ? `top-${targetRank}` : 'plain';

        if (!customRow || customRow.dataset.qxTemplateMode !== desiredMode) {
            if (customRow) customRow.remove();
            customRow = preClonedRow || templateRow.el.cloneNode(true);
            customRow.classList.add('qx-custom-user-row');
            customRow.removeAttribute('data-qx-orig-rank');
            customRow.dataset.qxTemplateMode = desiredMode;
        }

        const insertBeforeRowPre = rows.find(r => r.origRank === targetRank);
        if (insertBeforeRowPre && insertBeforeRowPre.el.parentNode === container) {
            if (customRow.nextElementSibling !== insertBeforeRowPre.el) {
                container.insertBefore(customRow, insertBeforeRowPre.el);
            }
        } else if (customRow.parentNode !== container) {
            container.appendChild(customRow);
        }

        const parsed = inspectLeaderboardRow(customRow, targetRank);
        if (parsed) {
            if (parsed.rankTextNode && parsed.rankTextNode.nodeValue.trim() !== String(targetRank)) {
                parsed.rankTextNode.nodeValue = String(targetRank);
            }
            if (parsed.nameTextNode && parsed.nameTextNode.nodeValue !== customName) {
                parsed.nameTextNode.nodeValue = customName;
            }
            if (parsed.profitTextNode) {
                if (parsed.profitTextNode.nodeValue !== formattedProfit) {
                    parsed.profitTextNode.nodeValue = formattedProfit;
                }
                if (parsed.profitTextNode.parentElement) {
                    parsed.profitTextNode.parentElement.style.setProperty('color', isLoss ? '#ef4444' : '#0faf59', 'important');
                }
            }

            const rankEl = parsed.rankTextNode ? parsed.rankTextNode.parentElement : null;
            const nameEl = parsed.nameTextNode ? parsed.nameTextNode.parentElement : null;
            const profitEl = parsed.profitTextNode ? parsed.profitTextNode.parentElement : null;
            if (nameEl && nameEl !== customRow) {
                nameEl.style.setProperty('flex', '1 1 auto', 'important');
                nameEl.style.setProperty('min-width', '0', 'important');
                nameEl.style.setProperty('overflow', 'hidden', 'important');
                nameEl.style.setProperty('text-overflow', 'ellipsis', 'important');
                nameEl.style.setProperty('white-space', 'nowrap', 'important');
            }
            if (profitEl && profitEl !== customRow) {
                profitEl.style.setProperty('flex-shrink', '0', 'important');
                profitEl.style.setProperty('white-space', 'nowrap', 'important');
            }
            const { slotEl: rankSlot } = getRankSlotAndBadge(parsed);

            const nativeFlagUse = parsed.flagSvgEl ? (parsed.flagUseEl || parsed.flagSvgEl.querySelector('use')) : null;
            const hasNativeFlagSprite = Boolean(
                parsed.flagSvgEl &&
                ((nativeFlagUse && isRealFlagUseHref(getUseHref(nativeFlagUse))) || resolveNativeFlagSpriteSpec(parsed.flagSvgEl))
            );

            const matchedNativeFlag = !hasNativeFlagSprite ? findNativeMatchingFlagEl(countryCode, [container]) : null;
            const canUseNativeDomMedia = Boolean(
                hasNativeFlagSprite ||
                (matchedNativeFlag && parsed.flagRefEl && parsed.flagRefEl.parentNode)
            );

            if (canUseNativeDomMedia) {
                customRow.querySelectorAll('.qx-flag-avatar-pair').forEach(p => p.remove());
                customRow.querySelectorAll('.qx-hide-orig-el').forEach(h => h.classList.remove('qx-hide-orig-el'));
                if (hasNativeFlagSprite) {
                    tryApplyNativeFlagSprite(parsed.flagSvgEl, countryCode);
                } else if (matchedNativeFlag && parsed.flagRefEl && parsed.flagRefEl.parentNode) {
                    const clonedFlag = matchedNativeFlag.cloneNode(true);
                    clonedFlag.classList.remove('qx-hide-orig-el');
                    clonedFlag.setAttribute('data-qx-flag-code', countryCode);
                    parsed.flagRefEl.parentNode.replaceChild(clonedFlag, parsed.flagRefEl);
                    parsed.flagRefEl = clonedFlag;
                    parsed.flagSvgEl = clonedFlag.tagName.toLowerCase() === 'svg' ? clonedFlag : null;
                }

                let rowAvEl = findRowAvatarEl(customRow, parsed);
                if (!hasCustomPhoto) {
                    if (rowAvEl && !rowAvEl.classList.contains('qx-native-default-fallback')) {
                        const defaultAvTpl = findNativeDefaultAvatarTemplate(rows);
                        if (defaultAvTpl && rowAvEl.parentNode) {
                            const clonedDef = defaultAvTpl.cloneNode(true);
                            clonedDef.classList.remove('qx-hide-orig-el');
                            rowAvEl.parentNode.replaceChild(clonedDef, rowAvEl);
                        } else if (rowAvEl.tagName.toLowerCase() === 'img') {
                            if (rowAvEl.getAttribute('src') !== DEFAULT_USER_AVATAR_SVG) {
                                rowAvEl.setAttribute('src', DEFAULT_USER_AVATAR_SVG);
                            }
                            rowAvEl.classList.add('qx-native-default-fallback');
                        }
                    }
                } else if (rowAvEl) {
                    if (rowAvEl.tagName.toLowerCase() === 'img') {
                        if (rowAvEl.getAttribute('src') !== userAvatar) {
                            rowAvEl.setAttribute('src', userAvatar);
                        }
                    } else if (rowAvEl.parentNode) {
                        const imgAv = document.createElement('img');
                        imgAv.className = 'qx-row-avatar-circle';
                        const avW = rowAvEl.getBoundingClientRect ? Math.round(rowAvEl.getBoundingClientRect().width) : 0;
                        const sz = avW >= 14 && avW <= 36 ? avW : 20;
                        imgAv.style.setProperty('width', sz + 'px', 'important');
                        imgAv.style.setProperty('height', sz + 'px', 'important');
                        imgAv.style.setProperty('border-radius', '9999px', 'important');
                        imgAv.style.setProperty('object-fit', 'cover', 'important');
                        imgAv.addEventListener('error', () => {
                            if (imgAv.parentNode && rowAvEl) {
                                imgAv.parentNode.replaceChild(rowAvEl, imgAv);
                            }
                        });
                        imgAv.setAttribute('src', userAvatar);
                        rowAvEl.parentNode.replaceChild(imgAv, rowAvEl);
                    }
                }
            } else {
                const hideOriginalRowMedia = () => {
                    if (parsed.flagRefEl) parsed.flagRefEl.classList.add('qx-hide-orig-el');
                    const candidates = customRow.querySelectorAll('img:not(.qx-row-flag-circle):not(.qx-row-avatar-circle), svg, [class*="avatar" i]:not(.qx-row-avatar-circle), [class*="flag" i]:not(.qx-flag-avatar-pair):not(.qx-row-flag-circle)');
                    candidates.forEach(m => {
                        if (m === customRow || m.classList.contains('qx-flag-avatar-pair') || m.querySelector('.qx-flag-avatar-pair')) return;
                        if (rankEl && (m === rankEl || m.contains(rankEl))) return;
                        if (rankSlot && (m === rankSlot || rankSlot.contains(m)) && (!parsed.flagRefEl || (!m.contains(parsed.flagRefEl) && m !== parsed.flagRefEl && !isNodeAfter(parsed.flagRefEl, m)))) return;
                        if (nameEl && (m === nameEl || m.contains(nameEl) || nameEl.contains(m))) return;
                        if (profitEl && (m === profitEl || m.contains(profitEl) || profitEl.contains(m))) return;
                        if (parsed.flagRefEl && !isNodeAfter(parsed.flagRefEl, m) && !m.contains(parsed.flagRefEl) && m !== parsed.flagRefEl) {
                            const metaStr = (m.getAttribute('class') || '') + ' ' + (m.getAttribute('src') || '') + ' ' + (m.getAttribute('alt') || '');
                            if (!/avatar|user|profile|flag/i.test(metaStr)) {
                                return;
                            }
                        }
                        m.classList.add('qx-hide-orig-el');
                        const holder = m.parentElement;
                        if (
                            holder &&
                            holder !== customRow &&
                            (!parsed.flagRefEl || holder !== parsed.flagRefEl.parentNode) &&
                            !holder.querySelector('.qx-flag-avatar-pair') &&
                            (!rankEl || !holder.contains(rankEl)) &&
                            (!nameEl || !holder.contains(nameEl)) &&
                            (!profitEl || !holder.contains(profitEl)) &&
                            (!parsed.flagRefEl || isNodeAfter(parsed.flagRefEl, holder)) &&
                            (holder.textContent || '').trim() === ''
                        ) {
                            holder.classList.add('qx-hide-orig-el');
                        }
                    });
                    if (parsed.flagRefEl) {
                        customRow.querySelectorAll('div, span').forEach(el => {
                            if (el === customRow || el.classList.contains('qx-hide-orig-el')) return;
                            if (el.classList.contains('qx-flag-avatar-pair') || el.contains(parsed.flagRefEl) || el.querySelector('.qx-flag-avatar-pair')) return;
                            if (rankEl && (el === rankEl || el.contains(rankEl))) return;
                            if (rankSlot && (el === rankSlot || rankSlot.contains(el))) return;
                            if (nameEl && (el === nameEl || el.contains(nameEl) || nameEl.contains(el))) return;
                            if (profitEl && (el === profitEl || el.contains(profitEl) || profitEl.contains(el))) return;
                            if ((el.textContent || '').trim() !== '') return;
                            if (el.offsetWidth > 0 && el.offsetWidth <= 36 && el.offsetHeight > 0 && el.offsetHeight <= 36) {
                                const isAfterFlagBeforeName = isNodeAfter(parsed.flagRefEl, el) && (!nameEl || !isNodeAfter(nameEl, el));
                                const isMediaClass = /avatar|user|profile|flag/i.test(el.getAttribute('class') || '');
                                if (isAfterFlagBeforeName || isMediaClass) {
                                    el.classList.add('qx-hide-orig-el');
                                }
                            }
                        });
                    }
                };

                let pairWrap = customRow.querySelector('.qx-flag-avatar-pair');
                if (pairWrap) {
                    hideOriginalRowMedia();
                    const flagImg = pairWrap.querySelector('.qx-row-flag-circle');
                    const avImg = pairWrap.querySelector('.qx-row-avatar-circle');
                    if (flagImg) {
                        if (flagImg.getAttribute('src') !== flagCdnSrc) flagImg.setAttribute('src', flagCdnSrc);
                        enforceSquareCircularImg(flagImg, false);
                    }
                    if (avImg) {
                        if (avImg.getAttribute('src') !== userAvatar) avImg.setAttribute('src', userAvatar);
                        enforceSquareCircularImg(avImg, false);
                    }
                } else if (parsed.flagRefEl && parsed.flagRefEl.parentNode) {
                    hideOriginalRowMedia();

                    pairWrap = document.createElement('span');
                    pairWrap.className = 'qx-flag-avatar-pair';
                    const flagImg = document.createElement('img');
                    flagImg.className = 'qx-row-flag-circle';
                    flagImg.setAttribute('src', flagCdnSrc);
                    enforceSquareCircularImg(flagImg, false);
                    const avImg = document.createElement('img');
                    avImg.className = 'qx-row-avatar-circle';
                    avImg.addEventListener('error', () => {
                        if (avImg.getAttribute('src') !== DEFAULT_USER_AVATAR_SVG) {
                            avImg.setAttribute('src', DEFAULT_USER_AVATAR_SVG);
                        }
                    });
                    avImg.setAttribute('src', userAvatar);
                    enforceSquareCircularImg(avImg, false);
                    pairWrap.appendChild(flagImg);
                    pairWrap.appendChild(avImg);
                    parsed.flagRefEl.parentNode.insertBefore(pairWrap, parsed.flagRefEl);
                }

                if (pairWrap && pairWrap.parentElement) {
                    let curHost = pairWrap.parentElement;
                    for (let step = 0; step < 3 && curHost && curHost !== customRow; step++) {
                        if (nameEl && curHost.contains(nameEl)) break;
                        if (!curHost.classList.contains('qx-pair-host')) curHost.classList.add('qx-pair-host');
                        if (curHost.dataset.qxPairStyled !== '1') {
                            curHost.dataset.qxPairStyled = '1';
                            curHost.style.setProperty('background', 'transparent', 'important');
                            curHost.style.setProperty('background-color', 'transparent', 'important');
                            curHost.style.setProperty('background-image', 'none', 'important');
                            curHost.style.setProperty('border', 'none', 'important');
                            curHost.style.setProperty('box-shadow', 'none', 'important');
                            curHost.style.setProperty('border-radius', '0', 'important');
                            curHost.style.setProperty('padding', '0', 'important');
                            curHost.style.setProperty('overflow', 'visible', 'important');
                            curHost.style.setProperty('width', 'auto', 'important');
                            curHost.style.setProperty('max-width', 'none', 'important');
                            curHost.style.setProperty('max-height', 'none', 'important');
                            curHost.style.setProperty('min-width', '36px', 'important');
                            curHost.style.setProperty('flex-shrink', '0', 'important');
                            curHost.style.setProperty('display', 'inline-flex', 'important');
                            curHost.style.setProperty('align-items', 'center', 'important');
                        }
                        curHost = curHost.parentElement;
                    }
                }
            }

            applyRowRankMedal(parsed, targetRank, medalTemplates);
        }

        if (customRow.dataset.qxRowStyled !== '1') {
            customRow.dataset.qxRowStyled = '1';
            customRow.style.setProperty('background-color', 'rgba(255, 255, 255, 0.06)', 'important');
            customRow.style.setProperty('border-radius', '6px', 'important');
        }

        const tierInfo = getTierInfo(currentBalance !== null && Number.isFinite(currentBalance) ? currentBalance : Math.abs(profitAmount || 0));
        customRow.__qxTraderMeta = {
            customName,
            countryName: CODE_TO_COUNTRY_NAME[countryCode] || panelConfig.country || 'Bangladesh',
            formattedProfit,
            profitAmount,
            userAvatar,
            tierIconId: tierInfo.iconId
        };
        bindCustomRowPopoverEvents(customRow);

        const openPop = document.querySelector('.qx-custom-trader-popover');
        if (openPop && openPop.__qxAnchorRow === customRow) {
            renderTraderPopoverContent(openPop, customRow.__qxTraderMeta);
            positionTraderPopover(openPop, customRow);
        }

        const insertBeforeRow = rows.find(r => r.origRank === targetRank);
        if (insertBeforeRow && insertBeforeRow.el.parentNode === container) {
            if (customRow.nextElementSibling !== insertBeforeRow.el) {
                container.insertBefore(customRow, insertBeforeRow.el);
            }
        } else if (customRow.parentNode !== container) {
            container.appendChild(customRow);
        }
    }

    function readCardPosText(card) {
        if (!card) return '';
        const tw = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null, false);
        let n;
        while ((n = tw.nextNode())) {
            const v = (n.nodeValue || '').trim();
            const splitColon = v.match(/^:\s*(-|—|100\+|\d{1,3})$/);
            if (splitColon) return splitColon[1];
            if (isRankValue(v)) {
                const p = n.parentElement;
                const ctx = p?.parentElement ? (p.parentElement.textContent || '') : (p?.textContent || '');
                if (/(?:your|my)\s+(?:position|place|rank)/i.test(ctx)) return v;
            }
            const inlineM = v.match(/^(?:your|my)\s+(?:position|place|rank)\s*:\s*(-|—|100\+|\d{1,3})$/i);
            if (inlineM) return inlineM[1];
        }
        return '';
    }

    function fixLeaderboardPositionAndList(cardOverride, customName, formattedProfit, profitAmount, countryCode, currentBalance) {
        const card = cardOverride || findLeaderboardCard();
        if (!card) return;
        if (profitAmount === null) return;
        const isLoss = profitAmount < 0;

        const { container, rowEls } = findLeaderboardListContainer(card);
        const rows = [];
        rowEls.forEach((el, idx) => {
            const info = inspectLeaderboardRow(el, idx + 1);
            if (info && info.origRank >= 1 && info.origRank <= 999) {
                rows.push(info);
            }
        });
        rows.sort((a, b) => a.origRank - b.origRank);
        const medalTemplates = captureNativeMedalTemplates(container, rows);

        const clearCustomUserRow = () => {
            closeTraderPopover();
            document.querySelectorAll('.qx-custom-user-row').forEach(r => r.remove());
            if (container && container.querySelectorAll) {
                container.querySelectorAll('.qx-custom-user-row').forEach(r => r.remove());
            }
            rows.forEach(r => {
                if (r.rankTextNode && r.rankTextNode.nodeValue.trim() !== String(r.origRank)) {
                    r.rankTextNode.nodeValue = String(r.origRank);
                }
                applyRowRankMedal(r, r.origRank, medalTemplates);
            });
        };

        if (Math.abs(profitAmount) < 0.005) {
            delete card.dataset.qxOutOfTop;
            card.dataset.qxPosApplied = '1';
            card.dataset.qxExpectedPos = '-';
            setLeaderboardPosition(card, '-');
            clearCustomUserRow();
            return;
        }
        if (profitAmount < 0) {
            card.dataset.qxOutOfTop = '1';
            card.dataset.qxPosApplied = '1';
            card.dataset.qxExpectedPos = '100+';
            setLeaderboardPosition(card, '100+');
            clearCustomUserRow();
            return;
        }

        if (rows.length === 0 || !container) {
            delete card.dataset.qxPosApplied;
            delete card.dataset.qxOutOfTop;
            card.dataset.qxExpectedPos = '100+';
            setLeaderboardPosition(card, '100+');
            return;
        }

        let actualRank = null;
        for (const row of rows) {
            if (profitAmount >= row.amount) {
                actualRank = row.origRank;
                break;
            }
        }
        if (actualRank === null) {
            actualRank = rows[rows.length - 1].origRank + 1;
        }

        const positionText = (actualRank >= 1 && actualRank <= 20) ? String(actualRank) : '100+';
        card.dataset.qxExpectedPos = positionText;
        setLeaderboardPosition(card, positionText);
        card.dataset.qxPosApplied = '1';

        if (actualRank >= 1 && actualRank <= 20) {
            delete card.dataset.qxOutOfTop;
            const existingCustom = container.querySelector('.qx-custom-user-row');
            const desiredMode = actualRank <= 3 ? `top-${actualRank}` : 'plain';
            let preClonedRow = null;
            if (!existingCustom || existingCustom.dataset.qxTemplateMode !== desiredMode) {
                const templateRow =
                    (actualRank <= 3 ? rows.find(r => r.origRank === actualRank) : rows.find(r => r.origRank >= 4)) ||
                    rows[0];
                if (templateRow) {
                    if (templateRow.rankTextNode && templateRow.rankTextNode.nodeValue.trim() !== String(templateRow.origRank)) {
                        templateRow.rankTextNode.nodeValue = String(templateRow.origRank);
                    }
                    applyRowRankMedal(templateRow, templateRow.origRank, medalTemplates);
                    preClonedRow = templateRow.el.cloneNode(true);
                    preClonedRow.dataset.qxClonedFromOrigRank = String(templateRow.origRank);
                    preClonedRow.querySelectorAll('.qx-hide-orig-el, .qx-hide-medal-el, .qx-plain-rank-badge').forEach(n => {
                        n.classList.remove('qx-hide-orig-el', 'qx-hide-medal-el', 'qx-plain-rank-badge');
                    });
                }
            }
            rows.forEach(r => {
                const shiftedRank = r.origRank >= actualRank ? r.origRank + 1 : r.origRank;
                if (r.rankTextNode && r.rankTextNode.nodeValue.trim() !== String(shiftedRank)) {
                    r.rankTextNode.nodeValue = String(shiftedRank);
                }
                applyRowRankMedal(r, shiftedRank, medalTemplates);
            });
            buildOrUpdateCustomUserRow(container, rows, actualRank, customName, formattedProfit, profitAmount, isLoss, countryCode, currentBalance, medalTemplates, preClonedRow);
        } else {
            card.dataset.qxOutOfTop = '1';
            clearCustomUserRow();
        }
    }

    let lastLbSignature = '';
    function fixLeaderboardUI(balanceOverride, forceScan) {
        syncLiveConfigFromStorage();

        const currentBalance = balanceOverride !== undefined ? balanceOverride : getBalance();
        const card = findLeaderboardCard(Boolean(forceScan));
        if (!card) {
            lastLbSignature = '';
            return;
        }
        const profitAmount = getActiveLeaderboardProfit(currentBalance);
        if (profitAmount === null) return;

        const mem = window.__qxLbMemState || LB_MEM_STATE;
        const customName = (typeof mem.leaderboardName === 'string' ? mem.leaderboardName.trim() : '') || window.qxCustomName || panelConfig.customName || 'Trader Eyasin X';
        const absProfit = Math.abs(profitAmount);
        const absStr = absProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const formattedProfit = (profitAmount < 0 ? '-$' : '$') + absStr;
        const isLoss = profitAmount < 0;
        const activeCountry = (typeof mem.countryFlag === 'string' ? mem.countryFlag.trim() : '') || window.qxCustomCountry || panelConfig.country || 'Bangladesh';
        const countryCode = resolveCountryCode(activeCountry);
        const avatarSig = getUserAvatarUrl();

        let nameElFound = null;
        let profitElFound = null;
        const targetColor = isLoss ? '#ef4444' : '#0faf59';
        const cardTextWalker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null, false);
        const cardNodes = [];
        let tNode;
        while ((tNode = cardTextWalker.nextNode())) {
            const val = tNode.nodeValue || '';
            if (/(?:your|my)\s+(?:position|place|rank)/i.test(val) && !/^(?:your|my)\s+(?:position|place|rank)\s*:$/i.test(val.trim()) && !/^(?:your|my)\s+(?:position|place|rank)\s*:\s*(?:-|—|100\+|\d{1,3})$/i.test(val.trim())) {
                tNode.nodeValue = 'Your position:';
            }
            cardNodes.push(tNode);
        }

        for (let idx = 0; idx < cardNodes.length; idx++) {
            const nodeCur = cardNodes[idx];
            const raw = nodeCur.nodeValue || '';
            const t = raw.trim();
            if (!t) continue;
            const parentEl = nodeCur.parentElement;

            if (/^[+-]$/.test(t)) {
                let nextSiblingVal = '';
                for (let j = idx + 1; j < cardNodes.length; j++) {
                    const nt = (cardNodes[j].nodeValue || '').trim();
                    if (!nt) continue;
                    nextSiblingVal = nt;
                    break;
                }
                if (nextSiblingVal && /[$€£₹৳]/.test(nextSiblingVal) && (/[$€£₹৳]\s*[\d,]+(?:\.\d+)?/.test(nextSiblingVal) || /[\d,]+(?:\.\d+)?\s*[$€£₹৳]/.test(nextSiblingVal) || /^[+-]?[$€£₹৳]$/.test(nextSiblingVal))) {
                    nodeCur.nodeValue = '';
                    continue;
                }
            }

            if (/[$€£₹৳]/.test(t) && (/[$€£₹৳]\s*[\d,]+(?:\.\d+)?/.test(t) || /[\d,]+(?:\.\d+)?\s*[$€£₹৳]/.test(t))) {
                if (t !== formattedProfit) {
                    nodeCur.nodeValue = formattedProfit;
                }
                if (parentEl) {
                    profitElFound = parentEl;
                    if (parentEl.dataset.qxColor !== targetColor) {
                        parentEl.dataset.qxColor = targetColor;
                        parentEl.style.setProperty('color', targetColor, 'important');
                    }
                    parentEl.style.setProperty('flex-shrink', '0', 'important');
                    parentEl.style.setProperty('white-space', 'nowrap', 'important');
                }
            } else if (/^[+-]?\$$/.test(t)) {
                // Split currency node: prefix '$' followed by separate numeric node
                let nextValNode = null;
                for (let j = idx + 1; j < cardNodes.length; j++) {
                    const nt = (cardNodes[j].nodeValue || '').trim();
                    if (!nt) continue;
                    if (/^[\d,]+(?:\.\d+)?$/.test(nt)) {
                        nextValNode = cardNodes[j];
                    }
                    break;
                }
                const wantPrefix = profitAmount < 0 ? '-$' : '$';
                if (t !== wantPrefix) nodeCur.nodeValue = wantPrefix;
                if (parentEl) {
                    parentEl.style.setProperty('color', targetColor, 'important');
                    profitElFound = parentEl.parentElement && parentEl.parentElement !== card ? parentEl.parentElement : parentEl;
                }
                if (nextValNode) {
                    if ((nextValNode.nodeValue || '').trim() !== absStr) nextValNode.nodeValue = absStr;
                    if (nextValNode.parentElement) {
                        nextValNode.parentElement.style.setProperty('color', targetColor, 'important');
                    }
                    idx++; // consume paired numeric node
                }
            } else if (
                !nameElFound &&
                t.length <= 60 &&
                !/^(?:(?:your|my)\s+(?:position|place|rank)\s*:?(?:\s*(?:-|—|100\+|\d{1,3}))?|leader\s*board|of\s+the\s+day|how\s+does.*|:|standard:?|pro:?|vip:?)$/i.test(t) &&
                !isRankValue(t) &&
                !/^:\s*(-|—|100\+|\d{1,3})$/.test(t) &&
                !/^[-+]?\$?\s*[\d,]+(?:\.\d+)?%?$/.test(t) &&
                !/^[$€£₹¥+—-]+$/.test(t) &&
                t !== 'LIVE' &&
                t !== 'LIVE ACCOUNT' &&
                t !== 'DEMO' &&
                t !== 'DEMO ACCOUNT' &&
                !t.includes('How does') &&
                !t.includes('of the Day')
            ) {
                if (t !== customName) {
                    nodeCur.nodeValue = customName;
                }
                nameElFound = parentEl;
                if (nameElFound && nameElFound !== card) {
                    nameElFound.style.setProperty('flex', '1 1 auto', 'important');
                    nameElFound.style.setProperty('min-width', '0', 'important');
                    nameElFound.style.setProperty('max-width', 'none', 'important');
                    nameElFound.style.setProperty('overflow', 'hidden', 'important');
                    nameElFound.style.setProperty('text-overflow', 'ellipsis', 'important');
                    nameElFound.style.setProperty('white-space', 'nowrap', 'important');
                }
            }
        }

        updateTopCardFlag(card, nameElFound, countryCode);
        updateProfitLine(card, currentBalance, nameElFound, profitElFound);

        // Bind PC-only real trader stats popover when clicking on the Leaderboard top-card name
        if (nameElFound && nameElFound !== card) {
            const pcMode = isStrictPcDevice();
            if (pcMode) {
                const topTierInfo = getTierInfo(currentBalance !== null && Number.isFinite(currentBalance) ? currentBalance : Math.abs(profitAmount || 0));
                nameElFound.setAttribute('data-qx-lb-name-trigger', '1');
                nameElFound.__qxTraderMeta = {
                    customName,
                    countryName: CODE_TO_COUNTRY_NAME[countryCode] || panelConfig.country || 'Bangladesh',
                    formattedProfit,
                    profitAmount,
                    userAvatar: avatarSig,
                    tierIconId: topTierInfo.iconId
                };
                bindCustomRowPopoverEvents(nameElFound);
                const openTopPop = document.querySelector('.qx-custom-trader-popover');
                if (openTopPop && openTopPop.__qxAnchorRow === nameElFound) {
                    renderTraderPopoverContent(openTopPop, nameElFound.__qxTraderMeta);
                    positionTraderPopover(openTopPop, nameElFound);
                }
            } else {
                nameElFound.removeAttribute('data-qx-lb-name-trigger');
                nameElFound.removeAttribute('data-qx-pc-popover');
            }
        }
        if (!isStrictPcDevice()) {
            closeTraderPopover();
        }

        const listSig = `${customName}|${formattedProfit}|${countryCode}|${avatarSig}|${cachedLeaderboardListContainer ? cachedLeaderboardListContainer.children.length : -1}`;
        const hasCustomRow = cachedLeaderboardListContainer ? Boolean(cachedLeaderboardListContainer.querySelector('.qx-custom-user-row')) : false;
        const needsCustomRow = profitAmount >= 0.005;
        const stateReady = needsCustomRow ? (hasCustomRow || card.dataset.qxOutOfTop === '1') : !hasCustomRow;
        const expectedPos = card.dataset.qxExpectedPos || '';
        const livePosReady = !expectedPos || readCardPosText(card) === expectedPos;
        if (listSig === lastLbSignature && card.dataset.qxPosApplied === '1' && stateReady && livePosReady) {
            return;
        }
        lastLbSignature = listSig;
        fixLeaderboardPositionAndList(card, customName, formattedProfit, profitAmount, countryCode, currentBalance);
    }

    // --- 10. TIER LOGIC, DEPOSIT HOOK & STRICT LIVE/DEMO ACCOUNT ISOLATION ---
    function getTierInfo(balance) {
        if (balance >= 10000) {
            return { iconId: 'icon-profile-level-vip', label: 'vip:', profitText: '+4% profit' };
        }
        if (balance >= 5000) {
            return { iconId: 'icon-profile-level-pro', label: 'pro:', profitText: '+2% profit' };
        }
        return { iconId: 'icon-profile-level-standart', label: 'standard:', profitText: '+0% profit' };
    }

    function getLevel(balance) {
        return getTierInfo(balance).iconId;
    }

    function fixDropdownLevelCard(balance) {
        if (balance === null) return;
        const dropdownRoot = document.querySelector('.p0Ijl, .grOBD');
        const directProfitNodes = [...document.querySelectorAll('.VgpLl')];
        if (!dropdownRoot && directProfitNodes.length === 0) return;

        const tier = getTierInfo(balance);
        const profitNodes = directProfitNodes;

        if (profitNodes.length === 0 && dropdownRoot) {
            dropdownRoot.querySelectorAll('div, span').forEach(el => {
                if (el.children.length === 0 && /^\+\d+%\s*profit$/i.test((el.textContent || '').trim())) {
                    profitNodes.push(el);
                }
            });
        }
        if (profitNodes.length === 0) return;

        profitNodes.forEach(profitEl => {
            if (profitEl.textContent.trim() !== tier.profitText) {
                profitEl.textContent = tier.profitText;
            }

            const labelEl = profitEl.previousElementSibling;
            if (labelEl && /^(standard|pro|vip)\s*:?$/i.test((labelEl.textContent || '').replace(/\s+/g, ''))) {
                if (labelEl.textContent.trim().toLowerCase() !== tier.label) {
                    labelEl.textContent = tier.label;
                }
            }

            const cardBox = profitEl.parentElement?.parentElement;
            if (cardBox) {
                const svgs = [...cardBox.querySelectorAll('svg')].filter(svg => {
                    return !svg.classList.contains('icon-eye') && !svg.closest('.Wo6tF');
                });
                const levelSvg = svgs[0];
                if (levelSvg) {
                    if (levelSvg.getAttribute('data-qx-tier') !== tier.iconId) {
                        levelSvg.setAttribute('data-qx-tier', tier.iconId);
                        if (!levelSvg.getAttribute('viewBox')) levelSvg.setAttribute('viewBox', '0 0 24 24');
                        setSvgSpriteUse(levelSvg, tier.iconId, 16);
                    }
                }
            }
        });
    }

    function findSingleAccountRow(textNode) {
        let cur = textNode.parentElement;
        let best = textNode.parentElement;
        for (let i = 0; i < 8 && cur && cur !== document.body; i++) {
            const txt = cur.textContent || '';
            const hasLive = /live\s+account/i.test(txt);
            const hasDemo = /demo\s+account/i.test(txt);
            if (hasLive && hasDemo) break;
            if (hasLive || hasDemo) {
                best = cur;
                const role = cur.getAttribute ? cur.getAttribute('role') : '';
                if (cur.tagName === 'LI' || role === 'menuitem' || role === 'option') break;
                if ((cur.tagName === 'BUTTON' || cur.tagName === 'A' || cur.tagName === 'LABEL') && /[$€£₹৳]/.test(txt)) break;
            }
            cur = cur.parentElement;
        }
        return best;
    }

    function setFirstDollarText(container, formattedAmount, saveAsDemo) {
        if (!container) return;
        const balEls = [...container.querySelectorAll('b.YnoT0, b[class*="YnoT0"], b, strong, [class*="balance"], [class*="amount"], [class*="money"], span, div')].filter(el => {
            if (el.closest('.qx-hide-orig-el')) return false;
            const t = (el.textContent || '').trim();
            if (!t || el.children.length > 0) return false;
            if (/limit|account|deposit|refresh/i.test(t)) return false;
            return /^\$\s*[\d,\s\u00a0]+(?:\.\d+)?$/.test(t) || /^\d[\d,\s\u00a0]*(\.\d+)?$/.test(t);
        });
        if (balEls.length > 0) {
            const targetEl = balEls[0];
            if (saveAsDemo) {
                if (!targetEl.dataset.qxOrigDemoText) {
                    targetEl.dataset.qxOrigDemoText = targetEl.textContent || '';
                }
                targetEl.setAttribute('data-qx-demo-balance', '1');
            }
            if (targetEl.textContent.trim() !== formattedAmount) {
                safeSetNodeText(targetEl, formattedAmount);
            }
            return;
        }

        const tw = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
        let tn;
        while ((tn = tw.nextNode())) {
            if (tn.nodeValue && /\$\s*[\d,\s\u00a0]+(?:\.\d+)?/.test(tn.nodeValue)) {
                if (tn.parentElement && /limit/i.test(tn.parentElement.textContent || '') && !/^\$\s*[\d,\s\u00a0]+(?:\.\d+)?$/.test(tn.nodeValue.trim())) {
                    continue;
                }
                if (saveAsDemo && tn.parentElement) {
                    if (!tn.parentElement.dataset.qxOrigDemoText) {
                        tn.parentElement.dataset.qxOrigDemoText = tn.nodeValue;
                    }
                    tn.parentElement.setAttribute('data-qx-demo-balance', '1');
                }
                if (tn.nodeValue.trim() !== formattedAmount) {
                    tn.nodeValue = formattedAmount;
                }
                return;
            }
        }
    }

    function restoreFirstDollarText(container) {
        if (!container) return;
        const savedEls = container.querySelectorAll('[data-qx-orig-demo-text], [data-qx-demo-balance="1"]');
        if (savedEls.length > 0) {
            savedEls.forEach(el => {
                if (el.dataset.qxOrigDemoText !== undefined) {
                    safeSetNodeText(el, el.dataset.qxOrigDemoText);
                    delete el.dataset.qxOrigDemoText;
                }
                el.removeAttribute('data-qx-demo-balance');
            });
            return;
        }
        const tw = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
        let tn;
        while ((tn = tw.nextNode())) {
            if (tn.parentElement && tn.parentElement.dataset && tn.parentElement.dataset.qxOrigDemoText) {
                tn.nodeValue = tn.parentElement.dataset.qxOrigDemoText;
                delete tn.parentElement.dataset.qxOrigDemoText;
                tn.parentElement.removeAttribute('data-qx-demo-balance');
                return;
            }
        }
    }

    let lastDropdownFallbackScanAt = 0;
    let cachedDropdownScopes = [];
    function findAccountDropdownScopes(allowFallbackScan) {
        const scopes = [];
        const addScope = (el) => {
            if (el && el.isConnected && (!el.closest || !el.closest('#settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay')) && !scopes.includes(el)) {
                scopes.push(el);
            }
        };
        if (cachedDropdownScopes.length > 0) {
            cachedDropdownScopes = cachedDropdownScopes.filter(el => {
                if (!el || !el.isConnected) return false;
                const t = el.textContent || '';
                if (!/live\s+account/i.test(t) && !/demo\s+account/i.test(t)) return false;
                addScope(el);
                return true;
            });
        }
        const searchRoots = [document];
        allCapturedShadows.forEach(sr => { if (sr && !searchRoots.includes(sr)) searchRoots.push(sr); });
        trackedShadowRoots.forEach(sr => { if (sr && !searchRoots.includes(sr)) searchRoots.push(sr); });
        const dropSel = '.grOBD, .p0Ijl, ul[class*="account" i], [class*="usermenu" i], [role="menu"], [role="listbox"], [role="dialog"], [data-radix-popper-content-wrapper], [class*="popover" i], [class*="dropdown" i]';
        for (let ri = 0; ri < searchRoots.length; ri++) {
            const root = searchRoots[ri];
            if (!root || typeof root.querySelectorAll !== 'function') continue;
            root.querySelectorAll(dropSel).forEach(el => {
                const txt = el.textContent || '';
                if (txt.length > 1400) return;
                if (el.matches?.('.grOBD, .p0Ijl') || (/live\s+account/i.test(txt) && (/demo\s+account/i.test(txt) || /daily\s+limit/i.test(txt)))) {
                    addScope(el);
                }
            });
            root.querySelectorAll('li.RDtBn, li[class*="RdTBn"]').forEach(li => addScope(li.parentElement));
        }
        const now = performance.now();
        if (scopes.length === 0 && (allowFallbackScan ? (now - lastDropdownFallbackScanAt >= 200) : (now - lastDropdownFallbackScanAt >= 550))) {
            lastDropdownFallbackScanAt = now;
            const cand = document.querySelectorAll('ul, [role="menu"], [role="listbox"], [role="dialog"], [class*="dropdown" i], [class*="popover" i], [class*="menu" i]');
            for (let i = 0; i < cand.length && i < 600; i++) {
                const el = cand[i];
                if (el.closest && el.closest('#settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay')) continue;
                if (el.childElementCount > 40) continue;
                if (el.querySelector && el.querySelector('qx-usermenu-trigger')) continue;
                const txt = el.textContent || '';
                if (txt.length < 900 && /live\s+account/i.test(txt) && (/demo\s+account/i.test(txt) || /daily\s+limit/i.test(txt))) {
                    if (el.tagName === 'DIV' && [...el.children].some(ch => /live\s+account/i.test(ch.textContent || '') && /demo\s+account/i.test(ch.textContent || ''))) {
                        continue;
                    }
                    addScope(el);
                }
            }
        }
        if (scopes.length > 0) cachedDropdownScopes = scopes.slice(0, 6);
        return scopes;
    }

    function installAccountSwitchGuard(hasDropdown) {
        if ((hasDropdown || !window.__qxAccountSwitchGuardInstalled) && !window.__qxSwitchingToDemo) {
            document.querySelectorAll('a[href*="demo-trade"]').forEach(a => {
                if (!a.dataset.qxOrigHref) {
                    a.dataset.qxOrigHref = a.getAttribute('href') || '';
                    a.removeAttribute('href');
                    a.setAttribute('role', 'presentation');
                }
            });
            if (isStickyDemoActive()) {
                document.querySelectorAll('.grOBD a[href*="/trade"], .p0Ijl a[href*="/trade"], [data-qx-account="live"] a[href*="/trade"]').forEach(a => {
                    const href = a.getAttribute('href') || '';
                    if (href && !/demo-trade/i.test(href)) {
                        a.dataset.qxOrigLiveHref = href;
                        a.removeAttribute('href');
                        a.setAttribute('role', 'presentation');
                    }
                });
            }
        }

        if (window.__qxAccountSwitchGuardInstalled) return;
        window.__qxAccountSwitchGuardInstalled = true;

        try {
            if (typeof HTMLAnchorElement !== 'undefined' && !HTMLAnchorElement.prototype.__qxClickGuarded) {
                HTMLAnchorElement.prototype.__qxClickGuarded = true;
                const origAnchorClick = HTMLAnchorElement.prototype.click;
                HTMLAnchorElement.prototype.click = function () {
                    if (!window.__qxExtPaused && !window.__qxAllowProgrammaticDemoClick && !window.__qxSwitchingToDemo) {
                        const rawHref = (this.getAttribute('href') || this.dataset.qxOrigHref || this.dataset.qxOrigLiveHref || '').toLowerCase();
                        if (rawHref.includes('demo-trade') || (this.closest && this.closest('[data-qx-account="demo"]'))) {
                            return;
                        }
                        if (isStickyDemoActive() && (rawHref.includes('/trade') || (this.closest && this.closest('[data-qx-account="live"], .grOBD')))) {
                            return;
                        }
                    }
                    return origAnchorClick.apply(this, arguments);
                };
            }
        } catch (e) {}

        const isAllowedDemoEditButton = (target) => {
            if (!target || !target.closest) return false;
            return Boolean(target.closest(
                'button, svg[class*="edit"], svg[class*="pencil"], svg[class*="refresh"], [class*="edit"], [class*="pencil"], [class*="refresh"]'
            ));
        };

        const guardDemoEvent = (ev) => {
            if (window.__qxExtPaused || window.__qxAllowProgrammaticDemoClick || window.__qxSwitchingToDemo) return;
            const target = ev.target;
            if (!target || !target.closest) return;
            if (target.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal, .swal2-container, .message-popup, #centeredDeveloperMessage')) return;

            const demoAnchor = target.closest('a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"]');
            const demoRow = target.closest('[data-qx-account="demo"]');
            if (demoAnchor || demoRow) {
                if (demoRow && isAllowedDemoEditButton(target) && !target.closest('input[type="radio"], a')) {
                    const isNativeRefresh = Boolean(target.closest('svg[class*="refresh" i], [class*="refresh" i]')) || /refresh/i.test(target.closest('svg')?.innerHTML || '');
                    if (isNativeRefresh && ev.type === 'click') {
                        const memNow = window.__qxLbMemState || LB_MEM_STATE;
                        if (!memNow.manualStartCap) {
                            memNow.startingCapital = '';
                            window.qxCustomStartingCapital = '';
                            panelConfig.startingCapital = null;
                            window.__qxResetAutoCapPending = true;
                            lastValidBalance = null;
                            lastKnownBalance = null;
                            lastLbSignature = '';
                        }
                    }
                    return;
                }
                if (ev.cancelable) ev.preventDefault();
                ev.stopPropagation();
                if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
                const demoRadio = demoRow ? demoRow.querySelector('input[type="radio"]') : null;
                if (demoRadio && demoRadio.checked) demoRadio.checked = false;
                const liveRow = (demoRow?.closest('.grOBD, .p0Ijl, [role="menu"], [role="listbox"], [class*="usermenu" i], [class*="dropdown" i], [class*="popover" i]') || document).querySelector('[data-qx-account="live"]');
                const liveRadio = liveRow ? liveRow.querySelector('input[type="radio"]') : null;
                if (liveRadio && !liveRadio.checked) liveRadio.checked = true;
                return false;
            }

            if (isStickyDemoActive()) {
                const liveRow = target.closest('[data-qx-account="live"]');
                const liveAnchor = target.closest('.grOBD a[data-qx-orig-live-href], .p0Ijl a[data-qx-orig-live-href], .grOBD a[href*="/trade"], .p0Ijl a[href*="/trade"], [role="menu"] a[href*="/trade"], [class*="dropdown" i] a[href*="/trade"]');
                if (liveRow || liveAnchor) {
                    if (isAllowedDemoEditButton(target)) return;
                    if (ev.cancelable) ev.preventDefault();
                    ev.stopPropagation();
                    if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
                    const liveRadio = liveRow ? liveRow.querySelector('input[type="radio"]') : null;
                    if (liveRadio && !liveRadio.checked) liveRadio.checked = true;
                    return false;
                }
            }
        };

        ['click', 'change', 'input'].forEach(evtName => {
            document.addEventListener(evtName, guardDemoEvent, true);
        });
        ['pointerup', 'touchend'].forEach(evtName => {
            document.addEventListener(evtName, guardDemoEvent, { capture: true, passive: true });
        });
    }

    // Hook header "+ Deposit" / "Deposit" button to open the Settings / Fake Tx Popup without navigating away
    if (!window.__qxDepositPopupHookInstalled) {
        window.__qxDepositPopupHookInstalled = true;
        window.addEventListener('click', (ev) => {
            if (window.__qxExtPaused || ev.__qxPopupHandled || window.__qxLocalTriggersBound) return;
            const rawTarget = ev.target;
            const target = rawTarget && rawTarget.nodeType === 3 ? rawTarget.parentElement : rawTarget;
            if (!target || !target.closest) return;
            if (target.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal, .qx-tx-toolbar')) return;
            if (target.closest('a[href*="transaction" i], a[href*="history" i], a[href*="withdrawal" i], a[href*="payout" i], a[href*="analytic" i], a[href*="market" i], a[href*="tournament" i]')) return;
            const btn = target.closest('header a, header button, [class*="header" i] a, [class*="header" i] button, a[href*="/deposit"], a.deposit, button.deposit, button[class*="deposit" i], a[class*="deposit" i]');
            if (!btn) return;
            const btnHref = (btn.getAttribute && (btn.getAttribute('href') || '')) || '';
            if (/transaction|history|withdrawal|payout|analytic/i.test(btnHref)) return;
            const txt = (btn.textContent || '').replace(/\s+/g, ' ').trim();
            if (/transaction|history|withdrawal|payout|analytic/i.test(txt)) return;
            const isDepHref = btn.tagName === 'A' && /\/deposit/i.test(btnHref) && /deposit|top\s*up/i.test(txt) && txt.length < 40;
            if (!isDepHref && !/^(?:\+\s*)?(?:deposit|top\s*up)(?:\s*\+?\s*\d+%?)?$/i.test(txt)) return;
            ev.__qxPopupHandled = true;
            if (typeof window.__qxOpenSettingsPopup === 'function') {
                if (ev.cancelable) ev.preventDefault();
                ev.stopPropagation();
                if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
                window.__qxOpenSettingsPopup();
            } else if (/balance|transaction|history|payment|deposit|withdrawal/i.test(location.pathname || '')) {
                if (ev.cancelable) ev.preventDefault();
                ev.stopPropagation();
                if (typeof openFakeTxModal === 'function') openFakeTxModal();
            }
        }, true);
    }

    function fixAccountLabels(balanceOverride) {
        if (window.__qxSwitchingToDemo) return false;
        const scopes = findAccountDropdownScopes();
        if (scopes.length === 0) return false;

        let liveBalNum = balanceOverride !== undefined ? balanceOverride : getBalance();
        if (liveBalNum === null && typeof lastValidBalance === 'number' && Number.isFinite(lastValidBalance) && lastValidBalance >= 0) {
            liveBalNum = lastValidBalance;
        }
        const formattedLive = (liveBalNum !== null && Number.isFinite(liveBalNum) && liveBalNum >= 0) ? formatUsd(liveBalNum) : null;

        const isDemoReset = localStorage.getItem('demoBalanceReset') === '1';
        const storedDemo = localStorage.getItem('demoBalance');
        const rawDemoStr = !isDemoReset
            ? ((storedDemo !== null && storedDemo.trim() !== '') ? storedDemo.trim() : panelConfig.spoofDemoBalance)
            : null;
        const demoNum = rawDemoStr !== null && rawDemoStr !== undefined && String(rawDemoStr).trim() !== ''
            ? parseFloat(String(rawDemoStr))
            : NaN;
        const formattedDemo = Number.isFinite(demoNum) && demoNum >= 0 ? formatUsd(demoNum) : null;

        scopes.forEach(dropdownScope => {
            try {
                dropdownScope.querySelectorAll('[data-qx-header-label], [data-qx-header-bal]').forEach(sEl => {
                    sEl.removeAttribute('data-qx-header-label');
                    sEl.removeAttribute('data-qx-header-bal');
                    ['color', 'font-weight', 'font-size', 'letter-spacing', 'line-height', 'margin-right', 'white-space'].forEach(prop => {
                        if (sEl.style && sEl.style.getPropertyValue(prop)) sEl.style.removeProperty(prop);
                    });
                });
            } catch (e) {}
            const labelNodes = [];
            const walker = document.createTreeWalker(dropdownScope, NodeFilter.SHOW_TEXT, null, false);
            let node;
            while ((node = walker.nextNode())) {
                const t = stripZeroWidth(node.nodeValue || '').trim();
                if (/^(live|demo)\s+account$/i.test(t) && node.parentElement) {
                    const lp = node.parentElement;
                    lp.removeAttribute('data-qx-header-label');
                    ['color', 'font-weight', 'font-size', 'letter-spacing', 'line-height', 'margin-right', 'white-space'].forEach(prop => {
                        if (lp.style && lp.style.getPropertyValue(prop)) lp.style.removeProperty(prop);
                    });
                    labelNodes.push(node);
                }
            }

            let rows = [];
            if (labelNodes.length >= 2) {
                rows = labelNodes.map((textNode, idx) => {
                    const row = findSingleAccountRow(textNode);
                    const rowText = row ? (row.textContent || '') : '';
                    const hasDailyLimit = /daily limit|set limit/i.test(rowText);
                    const hasLiveHint = Boolean(
                        /live\s+account/i.test(rowText) ||
                        (row && row.querySelector('a[href*="/trade"]:not([href*="demo"]), input[value="live"]'))
                    );
                    const hasDemoHint = Boolean(
                        row && (
                            /demo\s+account/i.test(rowText) ||
                            row.querySelector('a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"], input[value="demo"], svg[class*="edit"], svg[class*="pencil"], svg[class*="refresh"]') ||
                            row.innerHTML.includes('icon-pencil') ||
                            row.innerHTML.includes('icon-refresh')
                        )
                    );
                    return { textNode, row, idx, hasDailyLimit, hasLiveHint, hasDemoHint };
                });
            } else {
                const listItems = [...dropdownScope.querySelectorAll('li, li.RDtBn, li[class*="RdTBn"], [role="menuitem"], [role="option"], button, a, label')].filter(li => {
                    if (li.closest('#settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay')) return false;
                    const rt = (li.textContent || '').trim();
                    if (!rt || rt.length > 220 || (/live\s+account/i.test(rt) && /demo\s+account/i.test(rt))) return false;
                    return (li.tagName !== 'BUTTON' && li.tagName !== 'A' && li.tagName !== 'LABEL') || /\b(live|demo)\s+account\b/i.test(rt) || (/\b(live|demo)\b/i.test(rt) && /[$€£₹৳]/.test(rt));
                });
                if (listItems.length >= 2) {
                    rows = listItems.map((row, idx) => {
                        const rowText = row.textContent || '';
                        const hasDailyLimit = /daily limit|set limit/i.test(rowText);
                        const hasLiveHint = Boolean(/live/i.test(rowText) || row.querySelector('a[href*="/trade"]:not([href*="demo"]), input[value="live"]'));
                        const hasDemoHint = Boolean(
                            /demo/i.test(rowText) ||
                            row.querySelector('a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"], input[value="demo"], svg[class*="edit"], svg[class*="pencil"], svg[class*="refresh"]') ||
                            row.innerHTML.includes('icon-pencil') ||
                            row.innerHTML.includes('icon-refresh')
                        );
                        return { textNode: null, row, idx, hasDailyLimit, hasLiveHint, hasDemoHint };
                    });
                }
            }

            if (rows.length >= 2) {
                const demoItem = rows.find(r => r.hasDemoHint || (!r.hasLiveHint && !r.hasDailyLimit && r.idx >= 1));
                const demoOriginalRuj = demoItem?.row ? [...demoItem.row.querySelectorAll('.RujZE')].find(el => !el.hasAttribute('data-qx-synth-dot')) : null;

                rows.forEach(item => {
                    const isDemoRow = item.hasDemoHint || (!item.hasLiveHint && !item.hasDailyLimit && item.idx >= 1);
                    if (item.row && !item.row.dataset.qxNativeWasActive) {
                        const rowLink = item.row.tagName === 'A' ? item.row : item.row.querySelector('a');
                        const wasActive =
                            item.row.classList.contains('Qx5RW') ||
                            item.row.classList.contains('active') ||
                            item.row.classList.contains('selected') ||
                            item.row.getAttribute('aria-checked') === 'true' ||
                            Boolean(rowLink && (rowLink.classList.contains('Qx5RW') || rowLink.classList.contains('active'))) ||
                            Boolean(item.row.querySelector('input[type="radio"]')?.checked);
                        item.row.dataset.qxNativeWasActive = wasActive ? '1' : '0';
                    }

                    if (isDemoRow) {
                        if (item.textNode && item.textNode.nodeValue.trim() !== 'Demo Account') {
                            item.textNode.nodeValue = 'Demo Account';
                        }
                        if (item.row) {
                            if (item.row.getAttribute('data-qx-account') !== 'demo') {
                                item.row.setAttribute('data-qx-account', 'demo');
                            }
                            if (item.row.getAttribute('aria-checked') !== 'false') {
                                item.row.setAttribute('aria-checked', 'false');
                            }
                            if (item.row.classList.contains('Qx5RW') || item.row.classList.contains('active') || item.row.classList.contains('selected')) {
                                item.row.classList.remove('Qx5RW', 'active', 'selected');
                            }
                            const linkEl = item.row.tagName === 'A' ? item.row : item.row.querySelector('a');
                            if (linkEl && (linkEl.classList.contains('Qx5RW') || linkEl.classList.contains('active') || linkEl.classList.contains('selected'))) {
                                linkEl.classList.remove('Qx5RW', 'active', 'selected');
                            }

                            const spanRuj = item.row.querySelector('.RujZE');
                            if (spanRuj) {
                                if (spanRuj.style.display !== 'none') {
                                    spanRuj.style.setProperty('display', 'none', 'important');
                                }
                                if (spanRuj.style.opacity !== '0') {
                                    spanRuj.style.setProperty('opacity', '0', 'important');
                                }
                                if (spanRuj.style.visibility !== 'hidden') {
                                    spanRuj.style.setProperty('visibility', 'hidden', 'important');
                                }
                            }
                            const inputRadio = item.row.querySelector('input[type="radio"]');
                            if (inputRadio) {
                                if (inputRadio.checked) inputRadio.checked = false;
                                if (inputRadio.hasAttribute('checked')) inputRadio.removeAttribute('checked');
                            }

                            if (formattedDemo) {
                                setFirstDollarText(item.row, formattedDemo, true);
                            } else {
                                restoreFirstDollarText(item.row);
                            }
                        }
                    } else {
                        if (item.textNode && item.textNode.nodeValue.trim() !== 'Live Account') {
                            item.textNode.nodeValue = 'Live Account';
                        }
                        if (item.row) {
                            if (item.row.getAttribute('data-qx-account') !== 'live') {
                                item.row.setAttribute('data-qx-account', 'live');
                            }
                            if (item.row.getAttribute('aria-checked') !== 'true') {
                                item.row.setAttribute('aria-checked', 'true');
                            }
                            if (!item.row.classList.contains('Qx5RW')) item.row.classList.add('Qx5RW');
                            if (!item.row.classList.contains('active')) item.row.classList.add('active');
                            const linkEl = item.row.tagName === 'A' ? item.row : item.row.querySelector('a');
                            if (linkEl) {
                                if (!linkEl.classList.contains('Qx5RW')) linkEl.classList.add('Qx5RW');
                                if (!linkEl.classList.contains('active')) linkEl.classList.add('active');
                            }

                            const inputRadio = item.row.querySelector('input[type="radio"]');
                            if (inputRadio) {
                                if (!inputRadio.checked) inputRadio.checked = true;
                                if (!inputRadio.hasAttribute('checked')) inputRadio.setAttribute('checked', 'checked');
                            }
                            let spanRuj = item.row.querySelector('.RujZE');
                            if (!spanRuj && demoOriginalRuj && inputRadio && inputRadio.parentElement) {
                                spanRuj = demoOriginalRuj.cloneNode(true);
                                spanRuj.setAttribute('data-qx-synth-dot', '1');
                                inputRadio.parentElement.appendChild(spanRuj);
                            }
                            if (spanRuj) {
                                if (spanRuj.style.display !== 'inline-block') {
                                    spanRuj.style.setProperty('display', 'inline-block', 'important');
                                }
                                if (spanRuj.style.visibility !== 'visible') {
                                    spanRuj.style.setProperty('visibility', 'visible', 'important');
                                }
                                if (spanRuj.style.opacity !== '1') {
                                    spanRuj.style.setProperty('opacity', '1', 'important');
                                }
                            }

                            if (formattedLive) {
                                setFirstDollarText(item.row, formattedLive, false);
                            }
                        }
                    }
                });
            }
        });
        return true;
    }

    function fixAccountAndIcon(balance) {
        if (balance === null) return;
        fixDropdownLevelCard(balance);
        dedupeHeaderLevelIcons(balance);

        const isDesktop = isDesktopHeaderMode(null);
        const desiredHeaderText = isDesktop ? 'LIVE ACCOUNT' : 'LIVE';
        const balFontPx = isDesktop ? '13px' : '12.5px';
        const level = getLevel(balance);

        const candidateBoxes = document.querySelectorAll('.v2KPX, .QE4Zb, .uoy2n, qx-usermenu-trigger, [class*="usermenu" i], header [class*="trigger" i], header [class*="user" i], header [class*="account" i], header [class*="balance" i], header [role="button"], header button, header a');
        candidateBoxes.forEach(box => {
            if (!box || box.closest('.qx-live-trigger-proxy, .grOBD, .p0Ijl, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay')) return;
            if (isDropdownAccountNode(box)) return;
            if (box.querySelector('.qx-live-trigger-proxy')) return;
            const rawText = stripZeroWidth(box.textContent || '').trim();
            const isExplicitBox = Boolean(box.matches?.('.v2KPX, .QE4Zb, .uoy2n, qx-usermenu-trigger') || box.querySelector?.('qx-usermenu-trigger, .v2KPX, .QE4Zb'));
            if (!isExplicitBox && rawText.indexOf('d') === -1 && rawText.indexOf('D') === -1 && rawText.indexOf('l') === -1 && rawText.indexOf('L') === -1 && !box.querySelector?.('svg.icon-academic')) return;
            const hasMixedDropdown = Boolean(box.querySelector('input[type="radio"], .RujZE, .grOBD, .p0Ijl, [data-qx-account]') || /daily\s+limit|currency\s*:|id\s*:/i.test(rawText) || (/\blive\s+account\b/i.test(rawText) && /\bdemo\s+account\b/i.test(rawText)));
            if (hasMixedDropdown && !isExplicitBox) {
                return;
            }
            const innerTrigger = box.localName === 'qx-usermenu-trigger' ? box : box.querySelector('qx-usermenu-trigger');
            const innerShadow = innerTrigger ? getAccessibleShadow(innerTrigger) : null;
            const hasAccessibleShadow = Boolean(innerShadow);
            if (innerShadow) sanitizeShadowRootNow(innerShadow);
            if (!hasAccessibleShadow && !hasMixedDropdown) {
                if (!isExplicitBox && (!/\b(demo|live)(\s+account)?\b/i.test(rawText) || !/[$€£₹৳]\s*[\d,]|[\d,]\s*[$€£₹৳]/.test(rawText))) return;
                if (!/\b(demo|live)(\s+account)?\b/i.test(rawText) && !box.querySelector('svg.icon-academic, svg.qx-level-icon')) return;
                applyLevelSvgToContainer(box, level, false);
            }

            const tw = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, null, false);
            let tn;
            while ((tn = tw.nextNode())) {
                if (!tn.parentElement || isDropdownAccountNode(tn.parentElement)) continue;
                const rawVal = tn.nodeValue || '';
                const t = stripZeroWidth(rawVal).trim();
                if (/^(demo|live)(\s+account)?$/i.test(t)) {
                    if (/account/i.test(t) && tn.parentElement.closest('li, [role="menuitem"], [role="option"]')) continue;
                    const wantLbl = /account/i.test(t) ? 'LIVE ACCOUNT' : desiredHeaderText;
                    if (t !== wantLbl || rawVal !== t) {
                        setWritingOwnLiveFlag(true);
                        try { tn.nodeValue = wantLbl; } finally { setWritingOwnLiveFlag(false); }
                    }
                    if (tn.parentElement !== innerTrigger) {
                        const lbl = tn.parentElement;
                        if (lbl.getAttribute('data-qx-header-label') !== '1') {
                            lbl.setAttribute('data-qx-header-label', '1');
                        }
                        const curClr = lbl.style.getPropertyValue('color');
                        if (curClr !== 'rgb(15, 175, 89)' && curClr !== '#0faf59') {
                            lbl.style.setProperty('color', '#0faf59', 'important');
                        }
                        if (lbl.style.getPropertyValue('font-weight') !== '700') lbl.style.setProperty('font-weight', '700', 'important');
                        if (lbl.style.getPropertyValue('font-size') !== '10px') lbl.style.setProperty('font-size', '10px', 'important');
                        if (lbl.style.getPropertyValue('letter-spacing') !== '0.03em') lbl.style.setProperty('letter-spacing', '0.03em', 'important');
                        if (lbl.style.getPropertyValue('line-height') !== '1') lbl.style.setProperty('line-height', '1', 'important');
                        if (!isDesktop) {
                            if (lbl.style.getPropertyValue('margin-right') !== '6px') lbl.style.setProperty('margin-right', '6px', 'important');
                        } else if (lbl.style.getPropertyValue('margin-right')) {
                            lbl.style.removeProperty('margin-right');
                        }
                    }
                } else if (!hasAccessibleShadow && /^\$\s*[\d,\s\u00a0]+(?:\.\d+)?$/.test(t) && tn.parentElement && !tn.parentElement.getAttribute('data-qx-header-label')) {
                    const p = tn.parentElement;
                    if (p.getAttribute('data-qx-header-bal') !== '1') p.setAttribute('data-qx-header-bal', '1');
                    if (p.style.getPropertyValue('font-size') !== balFontPx) p.style.setProperty('font-size', balFontPx, 'important');
                    if (p.style.getPropertyValue('font-weight') !== '600') p.style.setProperty('font-weight', '600', 'important');
                    if (p.style.getPropertyValue('line-height') !== '1.15') p.style.setProperty('line-height', '1.15', 'important');
                    if (p.style.getPropertyValue('letter-spacing') !== 'normal') p.style.setProperty('letter-spacing', 'normal', 'important');
                }
            }
            replaceSplitDemoTextRuns(box, desiredHeaderText, box.localName === 'qx-usermenu-trigger');
            sanitizeHeaderPseudoAndAttrs(box, box.localName === 'qx-usermenu-trigger');
        });
    }

    function fixBalancesAndUI(balanceOverride) {
        const scopes = findAccountDropdownScopes();
        if (scopes.length === 0) return;
        const balNum = balanceOverride !== undefined ? balanceOverride : getBalance();
        if (balNum === null) return;
        const mainBalance = formatUsd(balNum);

        scopes.forEach(dropdownScope => {
            dropdownScope.querySelectorAll('div, span, b, strong').forEach(el => {
                if (el.closest('[data-qx-account="demo"]') || el.getAttribute('data-qx-demo-balance') === '1') return;
                const txt = el.textContent ? el.textContent.trim() : '';
                if (txt === 'The daily limit is not set') {
                    const parent = el.parentElement;
                    if (parent && !/demo\s+account/i.test(parent.textContent || '')) {
                        const priceTag = [...parent.querySelectorAll('b, strong, span, div')].find(c =>
                            c.children.length === 0 && c.textContent && c.textContent.includes('$') && !c.closest('[data-qx-account="demo"]')
                        );
                        if (priceTag) {
                            safeSetNodeText(priceTag, mainBalance);
                        } else {
                            const prevEl = el.previousElementSibling;
                            if (prevEl && prevEl.textContent.includes('$') && !prevEl.closest('[data-qx-account="demo"]')) {
                                safeSetNodeText(prevEl, mainBalance);
                            }
                        }
                    }
                } else if (balNum > 0 && el.children.length === 0 && /^\$\s*0(?:\.00)?$/.test(txt)) {
                    const rowScope = el.closest('li, [role="menuitem"], [role="option"], [data-qx-account="live"]') || el.parentElement?.parentElement;
                    const rowTxt = rowScope ? (rowScope.textContent || '') : '';
                    if (!/demo\s+account/i.test(rowTxt) && (/live\s+account|daily\s+limit/i.test(rowTxt) || el.closest('[data-qx-account="live"]'))) {
                        safeSetNodeText(el, mainBalance);
                    }
                }
            });
        });
    }

    // --- 11. FAKE PAYMENTS / TRANSACTIONS HISTORY INJECTOR (DESKTOP + MOBILE) ---
    let cachedTxHeaderRow = null;
    let lastTxScanAt = 0;

    function isStrictPcDevice() {
        const vw = Math.max(window.innerWidth || 0, document.documentElement?.clientWidth || 0);
        const ua = navigator.userAgent || '';
        const isMobileUa = /Mobi|Android|iPhone|iPad|iPod|Windows Phone|Mobile/i.test(ua);
        return vw >= 1024 || (!isMobileUa && vw >= 768);
    }

    function isTxHeaderText(t) {
        if (!t || t.length > 260) return false;
        const hasId = /transaction\s*id|order(?:\s*id)?|tx\s*id|#|\bid\b/i.test(t);
        const hasDate = /date|time|created|period/i.test(t);
        const hasStatus = /status|state/i.test(t);
        const hasType = /type|operation|category/i.test(t);
        const hasMethod = /payment\s*system|method|gateway|wallet|provider/i.test(t);
        const hasAmount = /amount|sum|total|value/i.test(t);
        const hits = [hasId, hasDate, hasStatus, hasType, hasMethod, hasAmount].filter(Boolean).length;
        return (hasId && hasAmount) || (hasDate && hasStatus && hasType && (hasMethod || hasAmount)) || hits >= 3;
    }

    function resolveDivListContainer(headerEl) {
        if (!headerEl || !headerEl.parentElement) return null;
        let container = headerEl.parentElement;
        if (container.children.length <= 2 && container.parentElement && container.parentElement !== document.body) {
            const pStyle = window.getComputedStyle(container.parentElement);
            if (pStyle && (pStyle.display === 'flex' || pStyle.display === 'grid' || pStyle.display === 'block')) {
                const siblings = [...container.parentElement.children];
                if (siblings.some(s => s !== container && /transaction|deposit|payout|withdrawal|operation|no\s+transactions|empty/i.test(s.textContent || ''))) {
                    container = container.parentElement;
                }
            }
        }
        return container;
    }

    function commitFakeTransactions(nextList) {
        const cleanList = (Array.isArray(nextList) ? nextList : []).map(tx => ({
            id: String(tx.id || Math.floor(10000000 + Math.random() * 90000000)).trim(),
            type: /payout|withdraw/i.test(String(tx.type || '')) ? 'Payout' : 'Deposit',
            amount: Number(tx.amount || 0),
            method: String(tx.method || 'Binance Pay').trim() || 'Binance Pay',
            dateTime: String(tx.dateTime || tx.date || formatNowDateTime()).trim()
        }));
        panelConfig.transactions = cleanList;
        if (window.__qxPopupMemState && typeof window.__qxPopupMemState === 'object') {
            window.__qxPopupMemState.transactions = cleanList.slice();
        }
        saveConfig(panelConfig);
        try {
            localStorage.setItem('qxFakeTransactions', JSON.stringify(cleanList));
        } catch (e) {}
        document.querySelectorAll('.qx-fake-tx-container').forEach(el => el.remove());
        lastStorageSyncSig = null;
        renderFakePaymentsHistory(true);
        try {
            window.dispatchEvent(new CustomEvent('qx:transactions-updated', { detail: { transactions: cleanList } }));
        } catch (e) {}
    }

    function openFakeTxModal() {
        const existing = document.getElementById('qx-tx-overlay');
        if (existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'qx-tx-overlay';

        const modal = document.createElement('div');
        modal.className = 'qx-tx-modal';

        const renderInner = () => {
            const list = Array.isArray(panelConfig.transactions) ? panelConfig.transactions : [];
            modal.innerHTML = `
                <div class="qx-tx-modal-head">
                    <span>Manage Transactions (${list.length})</span>
                    <button type="button" class="qx-tx-modal-close">&times;</button>
                </div>
                <div class="qx-tx-modal-grid">
                    <select class="qx-tx-modal-input" id="qxTxTypeInput">
                        <option value="Deposit">Deposit (+)</option>
                        <option value="Payout">Payout (-)</option>
                    </select>
                    <input type="number" step="0.01" min="1" class="qx-tx-modal-input" id="qxTxAmtInput" placeholder="Amount (USD)" value="1000">
                    <input type="text" class="qx-tx-modal-input" id="qxTxMethodInput" placeholder="Payment system" value="Binance Pay">
                    <input type="text" class="qx-tx-modal-input" id="qxTxIdInput" placeholder="Transaction ID" value="${Math.floor(10000000 + Math.random() * 90000000)}">
                </div>
                <input type="text" class="qx-tx-modal-input" id="qxTxDateInput" placeholder="Date & Time" value="${escapeHtml(formatNowDateTime())}" style="margin-bottom:8px;">
                <div class="qx-tx-modal-actions">
                    <button type="button" class="qx-tx-modal-add" id="qxTxAddBtn">+ Add Transaction</button>
                    <button type="button" class="qx-tx-modal-reset" id="qxTxResetBtn">Reset</button>
                </div>
                <div class="qx-tx-modal-list">
                    ${list.map((tx, idx) => {
                        const isDep = tx.type === 'Deposit';
                        return `
                            <div class="qx-tx-modal-item">
                                <div>
                                    <div style="font-weight:700;color:#fff;">#${escapeHtml(tx.id)} &bull; <span style="color:${isDep ? '#0faf59' : '#ef4444'}">${isDep ? '+' : '-'}$${Number(tx.amount || 0).toFixed(2)}</span></div>
                                    <div style="color:#8c95a6;font-size:11px;">${escapeHtml(tx.method)} &bull; ${escapeHtml(tx.dateTime || '')}</div>
                                </div>
                                <button type="button" class="qx-tx-modal-del" data-idx="${idx}">&times;</button>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;

            modal.querySelector('.qx-tx-modal-close')?.addEventListener('click', () => overlay.remove());
            modal.querySelector('#qxTxAddBtn')?.addEventListener('click', () => {
                const typeVal = modal.querySelector('#qxTxTypeInput')?.value || 'Deposit';
                const amtVal = parseFloat(modal.querySelector('#qxTxAmtInput')?.value || '0');
                const methodVal = modal.querySelector('#qxTxMethodInput')?.value || 'Binance Pay';
                const idVal = modal.querySelector('#qxTxIdInput')?.value || String(Math.floor(10000000 + Math.random() * 90000000));
                const dateVal = modal.querySelector('#qxTxDateInput')?.value || formatNowDateTime();
                if (!Number.isFinite(amtVal) || amtVal <= 0) return;
                const updated = [{ id: idVal, type: typeVal, amount: amtVal, method: methodVal, dateTime: dateVal }, ...list];
                commitFakeTransactions(updated);
                renderInner();
            });
            modal.querySelector('#qxTxResetBtn')?.addEventListener('click', () => {
                commitFakeTransactions(defaultConfig.transactions);
                renderInner();
            });
            modal.querySelectorAll('.qx-tx-modal-del').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = parseInt(btn.getAttribute('data-idx'), 10);
                    if (!Number.isNaN(idx)) {
                        const updated = list.filter((_, i) => i !== idx);
                        commitFakeTransactions(updated);
                        renderInner();
                    }
                });
            });
        };

        overlay.addEventListener('click', (ev) => {
            if (ev.target === overlay) overlay.remove();
        });
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
        renderInner();
    }
    window.__qxOpenFakeTxModal = openFakeTxModal;

    function ensureTxToolbar() {
        document.querySelectorAll('.qx-tx-toolbar').forEach(el => {
            try { el.remove(); } catch (e) {}
        });
    }

    function renderMobileTxCardHtml(tx) {
        const isDep = tx.type === 'Deposit';
        const amt = Number(tx.amount || 0).toFixed(2);
        const signAmt = isDep ? `+$${amt}` : `-$${amt}`;
        return `
            <div class="qx-fake-pay-row">
                <div class="qx-fake-pay-left">
                    <div class="qx-fake-pay-id">${escapeHtml(tx.id)}</div>
                    <div class="qx-fake-pay-date">${escapeHtml(tx.dateTime || tx.date || '')}</div>
                    <div class="qx-fake-pay-status">${escapeHtml(tx.status || 'Successed')}</div>
                </div>
                <div class="qx-fake-pay-right">
                    <div class="${isDep ? 'qx-fake-pay-amt-dep' : 'qx-fake-pay-amt-pay'}">${signAmt}</div>
                    <div class="qx-fake-pay-method">${escapeHtml(tx.method)}</div>
                    <div class="qx-fake-pay-type">${isDep ? 'Deposit' : 'Payout'}</div>
                </div>
            </div>
        `;
    }

    function isUseDesktopTxLayout(targetEl) {
        const vw = Math.max(window.innerWidth || 0, document.documentElement?.clientWidth || 0);
        if (!isStrictPcDevice() || (vw > 0 && vw < 620)) return false;
        const w = targetEl && targetEl.offsetWidth ? targetEl.offsetWidth : (targetEl?.parentElement?.offsetWidth || 0);
        if (w > 0 && w < 540) return false;
        return true;
    }

    function renderFakeTxRowsHtml(txs, desktopMode) {
        return txs.map(tx => {
            const isDep = tx.type === 'Deposit';
            const amt = Number(tx.amount || 0).toFixed(2);
            const signAmt = isDep ? `+$${amt}` : `-$${amt}`;
            if (desktopMode) {
                return `
                    <div class="qx-fake-pay-desktop-row" style="grid-template-columns: 1.2fr 1.6fr 1fr 1fr 1.2fr 1fr;">
                        <div class="qx-fake-pay-id">${escapeHtml(tx.id)}</div>
                        <div class="qx-fake-pay-date">${escapeHtml(tx.dateTime || tx.date || '')}</div>
                        <div class="qx-fake-pay-status">${escapeHtml(tx.status || 'Successed')}</div>
                        <div class="qx-fake-pay-type">${isDep ? 'Deposit' : 'Payout'}</div>
                        <div class="qx-fake-pay-method">${escapeHtml(tx.method)}</div>
                        <div class="${isDep ? 'qx-fake-pay-amt-dep' : 'qx-fake-pay-amt-pay'}" style="text-align:right;">${signAmt}</div>
                    </div>
                `;
            }
            return renderMobileTxCardHtml(tx);
        }).join('');
    }

    function mountFakeTxIntoHost(host, txs, signature, hideChildrenList) {
        if (!host) return false;
        ensureTxToolbar();
        if (Array.isArray(hideChildrenList)) {
            hideChildrenList.forEach(ch => {
                if (!ch || ch.classList.contains('qx-fake-tx-container') || ch.classList.contains('qx-tx-toolbar')) return;
                if (!ch.classList.contains('qx-hide-orig-el')) ch.classList.add('qx-hide-orig-el');
            });
        }
        const desktopMode = isUseDesktopTxLayout(host);
        const fullSig = signature + '|' + (desktopMode ? 'D' : 'M');
        let fakeBox = host.querySelector(':scope > .qx-fake-tx-container');
        if (!fakeBox) {
            fakeBox = document.createElement('div');
            fakeBox.className = 'qx-fake-tx-container';
            host.appendChild(fakeBox);
        }
        if (fakeBox.dataset.sig === fullSig) return true;
        fakeBox.dataset.sig = fullSig;
        fakeBox.innerHTML = renderFakeTxRowsHtml(txs, desktopMode);
        return true;
    }

    function renderFakePaymentsHistory(force) {
        ensureTxToolbar();
        const routeStr = `${location.pathname || ''} ${location.search || ''} ${location.hash || ''}`;
        const isPayPath = /balance|transaction|history|payment|deposit|withdrawal|finance|operation|cashbox|wallet|cabinet/i.test(routeStr);
        const isStrictTxRoute = /transaction|history|payment|withdrawal/i.test(location.pathname || '');
        const hasCachedHeader = Boolean(cachedTxHeaderRow && cachedTxHeaderRow.isConnected);
        const now = performance.now();
        const minGap = isPayPath ? 420 : (hasCachedHeader ? 1400 : 4000);
        if (!force && now - lastTxScanAt < minGap) return;
        if (!force && !isPayPath && !hasCachedHeader && !document.querySelector('[role="dialog"], [class*="transaction" i], [class*="payment" i], [class*="withdrawal" i]')) {
            lastTxScanAt = now;
            return;
        }
        syncLiveConfigFromStorage();
        const txs = Array.isArray(panelConfig.transactions) ? panelConfig.transactions : [];

        if (txs.length === 0) {
            document.querySelectorAll('.qx-fake-tx-container').forEach(el => {
                const host = el.parentElement;
                el.remove();
                if (host) host.querySelectorAll('.qx-hide-orig-el').forEach(h => h.classList.remove('qx-hide-orig-el'));
            });
            return;
        }

        const signature = JSON.stringify(txs);
        lastTxScanAt = now;

        const skipSel = '.qx-fake-tx-container, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, header, nav, aside, .grOBD, .p0Ijl';

        // 1. Check real HTML <table> with thead / header row (on ALL devices & viewports)
        const tables = document.querySelectorAll('table');
        for (let tIdx = 0; tIdx < tables.length; tIdx++) {
            const tbl = tables[tIdx];
            if (tbl.closest(skipSel)) continue;
            const headEl = tbl.querySelector('thead') || tbl.querySelector('tr');
            if (!headEl) continue;
            const hTxt = (headEl.textContent || '').replace(/\s+/g, ' ').trim();
            if (!isTxHeaderText(hTxt)) continue;

            [...tbl.querySelectorAll('tbody:not(.qx-fake-tx-container)')].forEach(tb => {
                if (!tb.classList.contains('qx-hide-orig-el')) tb.classList.add('qx-hide-orig-el');
            });
            const desktopMode = isUseDesktopTxLayout(tbl);
            if (!desktopMode && headEl.tagName === 'THEAD' && !headEl.classList.contains('qx-hide-orig-el')) {
                headEl.classList.add('qx-hide-orig-el');
            } else if (desktopMode && headEl.classList.contains('qx-hide-orig-el')) {
                headEl.classList.remove('qx-hide-orig-el');
            }

            let fakeTbody = tbl.querySelector('tbody.qx-fake-tx-container');
            if (!fakeTbody) {
                fakeTbody = document.createElement('tbody');
                fakeTbody.className = 'qx-fake-tx-container';
                tbl.appendChild(fakeTbody);
            }
            const fullSig = signature + '|' + (desktopMode ? 'D' : 'M');
            if (fakeTbody.dataset.sig === fullSig) return;
            fakeTbody.dataset.sig = fullSig;

            fakeTbody.innerHTML = txs.map(tx => {
                if (!desktopMode) {
                    return `<tr class="qx-fake-pay-tr-card"><td colspan="99">${renderMobileTxCardHtml(tx)}</td></tr>`;
                }
                const isDep = tx.type === 'Deposit';
                const amt = Number(tx.amount || 0).toFixed(2);
                const signAmt = isDep ? `+$${amt}` : `-$${amt}`;
                return `
                    <tr class="qx-fake-pay-tr">
                        <td class="qx-fake-pay-id">${escapeHtml(tx.id)}</td>
                        <td class="qx-fake-pay-date">${escapeHtml(tx.dateTime || tx.date || '')}</td>
                        <td class="qx-fake-pay-status">${escapeHtml(tx.status || 'Successed')}</td>
                        <td class="qx-fake-pay-type">${isDep ? 'Deposit' : 'Payout'}</td>
                        <td class="qx-fake-pay-method">${escapeHtml(tx.method)}</td>
                        <td class="${isDep ? 'qx-fake-pay-amt-dep' : 'qx-fake-pay-amt-pay'}">${signAmt}</td>
                    </tr>
                `;
            }).join('');
            return;
        }

        // 2. Div / Flex / Grid header-row layout (works across mobile/PC/drawers)
        let headerRow = hasCachedHeader ? cachedTxHeaderRow : null;
        if (!headerRow) {
            const nodeSelector = isPayPath
                ? 'div, section, ul, header'
                : '[class*="transaction" i], [class*="history" i], [class*="payment" i], [class*="balance" i], [class*="operation" i], [role="dialog"] div';
            const nodes = document.querySelectorAll(nodeSelector);
            let bestLen = Infinity;
            const scanMax = isPayPath ? 2500 : 1200;
            for (let i = 0; i < nodes.length && i < scanMax; i++) {
                const el = nodes[i];
                if (el.closest(skipSel)) continue;
                const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
                if (isTxHeaderText(t) && t.length < bestLen) {
                    headerRow = el;
                    bestLen = t.length;
                }
            }
            cachedTxHeaderRow = headerRow;
        }

        if (headerRow) {
            const listContainer = resolveDivListContainer(headerRow);
            if (!listContainer) return;

            [...listContainer.children].forEach(child => {
                if (child === headerRow || child.contains(headerRow) || child.classList.contains('qx-fake-tx-container') || child.classList.contains('qx-tx-toolbar')) return;
                if (!child.classList.contains('qx-hide-orig-el')) {
                    child.classList.add('qx-hide-orig-el');
                }
            });

            const desktopMode = isUseDesktopTxLayout(listContainer);
            if (!desktopMode && !headerRow.classList.contains('qx-hide-orig-el')) {
                headerRow.classList.add('qx-hide-orig-el');
            } else if (desktopMode && headerRow.classList.contains('qx-hide-orig-el')) {
                headerRow.classList.remove('qx-hide-orig-el');
            }
            mountFakeTxIntoHost(listContainer, txs, signature, null);
            return;
        }

        // 3. Empty-state fallback on transactions / balance / withdrawal pages
        const emptySelector = isPayPath
            ? 'div, p, span, h3, h4'
            : '[class*="transaction" i] div, [class*="transaction" i] p, [class*="history" i] div, [class*="history" i] p, [class*="empty" i]';
        const emptyNodes = document.querySelectorAll(emptySelector);
        const emptyRe = /you\s+don.?t\s+have\s+(?:any\s+)?(?:transactions|operations|payments|withdrawals|deposits)|no\s+(?:transactions|operations|payments|history|records|data|deposits|withdrawals)(?:\s+yet|\s+found)?|haven.?t\s+made\s+any|there\s+are\s+no\s+(?:transactions|operations|payments)|history\s+is\s+empty|list\s+is\s+empty|empty\s+list|nothing\s+(?:to\s+show|found)/i;
        const scanEmptyMax = isPayPath ? 2500 : 1200;
        for (let i = 0; i < emptyNodes.length && i < scanEmptyMax; i++) {
            const el = emptyNodes[i];
            if (el.closest(skipSel)) continue;
            const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
            if (t.length > 0 && t.length < 180 && emptyRe.test(t)) {
                if ([...el.children].some(ch => emptyRe.test((ch.textContent || '').replace(/\s+/g, ' ').trim()))) continue;
                let host = el.parentElement;
                if (host && host !== document.body && host !== document.documentElement && host.children.length === 1 && host.parentElement && host.parentElement !== document.body && host.parentElement !== document.documentElement && !host.parentElement.closest(skipSel) && host.parentElement.tagName !== 'MAIN') {
                    host = host.parentElement;
                }
                if (!host || host === document.body || host === document.documentElement) host = el;
                mountFakeTxIntoHost(host, txs, signature, host === el ? [...el.children] : [el]);
                return;
            }
        }

        // 4. Headerless Mobile Card List (High-DPI modern Quotex stacked card rows)
        if (isPayPath) {
            const cardHosts = document.querySelectorAll('[class*="transaction" i], [class*="payment" i], [class*="operation" i], [class*="withdrawal" i], [class*="history" i], [role="tabpanel"]');
            let tightCardMatch = null;
            let strictRouteMatch = null;
            for (let i = 0; i < cardHosts.length && i < 400; i++) {
                const container = cardHosts[i];
                if (container.closest(skipSel)) continue;
                if (container.querySelector('.qx-fake-tx-container')) return;
                const ch = [...container.children].filter(c => !c.classList.contains('qx-tx-toolbar') && !c.classList.contains('qx-fake-tx-container'));
                const txCardChildren = ch.filter(c => {
                    const ct = (c.textContent || '').trim();
                    return ct.length > 6 && ct.length < 240 && (/\$\s*[\d,]+/.test(ct) || /\b(success(?:ed|ful)?|failed|canceled|cancelled|waiting|pending|deposit|payout|withdrawal)\b/i.test(ct));
                });
                if (txCardChildren.length >= 2) {
                    tightCardMatch = { container, ch };
                } else if (!strictRouteMatch && isStrictTxRoute && ch.length >= 1 && !container.querySelector('form, input, nav, h1, h2') && /list|items|rows|body|panel/i.test(container.className || container.getAttribute('role') || '')) {
                    strictRouteMatch = { container, ch };
                }
            }
            const chosen = tightCardMatch || strictRouteMatch;
            if (chosen) {
                mountFakeTxIntoHost(chosen.container, txs, signature, chosen.ch);
                return;
            }
        }

        // 5. Confirmed route main-content fallback for strict transaction/withdrawal/payment history routes
        if (isStrictTxRoute) {
            const alreadyMounted = document.querySelector('.qx-fake-tx-container');
            if (alreadyMounted) return;
            const cands = document.querySelectorAll('main [class*="list" i], main [class*="table" i], main [class*="history" i], main [class*="transaction" i], [role="tabpanel"], main > div, [class*="content" i] > div');
            for (let i = 0; i < cands.length && i < 300; i++) {
                const el = cands[i];
                if (el.closest(skipSel) || el.querySelector('form, input[type="number"], nav')) continue;
                const txt = (el.textContent || '').trim();
                if (txt.length > 600) continue;
                if (el.offsetHeight > 40 || /transaction|payment|withdrawal|history/i.test(el.className || txt)) {
                    mountFakeTxIntoHost(el, txs, signature, [...el.children]);
                    return;
                }
            }
        }
    }

    // --- 12. AGGRESSIVE LIVE GUARD & ZERO-FLICKER OBSERVER ---
    let lastFullBodyTextSweepAt = 0;

    function isCssBgSvgDemo(bgVal) {
        if (typeof bgVal !== 'string') return false;
        if (bgVal.includes('qx-') || bgVal.includes('#006a4e') || bgVal.includes('#476d2c') || bgVal.includes('#FF9933')) return false;
        if (/(?:^|[/_-])watermark(?:[/_.-]|$)|watermark|demo[^a-z0-9]*\.svg|demo[-_]?(?:wm|watermark|bg|overlay|badge|label)/i.test(bgVal)) return true;
        if (!bgVal.includes('data:image/svg+xml')) return false;
        let dec = bgVal;
        try {
            const b64m = bgVal.match(/data:image\/svg\+xml[^;]*;base64,([A-Za-z0-9+/=_-]+)/i);
            if (b64m && b64m[1]) {
                dec = atob(b64m[1].replace(/-/g, '+').replace(/_/g, '/'));
            } else {
                const startIdx = bgVal.indexOf('data:image/svg+xml');
                const tail = startIdx >= 0 ? bgVal.slice(startIdx) : bgVal;
                dec = decodeURIComponent(tail.replace(/%(?![0-9a-fA-F]{2})/g, '%25'));
            }
        } catch (e) {}
        return /\bdemo\b/i.test(dec) || /<text[^>]*>\s*d\s*e\s*m\s*o\s*<\/text>/i.test(dec);
    }

    const __qxCleanBgCache = new WeakMap();
    const __qxCleanSvgCache = new WeakMap();

    function syncTriggerNodesFast(balanceOverride) {
        if (window.__qxExtPaused) return;
        discoverHeaderUsermenuShadows(false);
        const triggerSet = new Set(document.querySelectorAll('qx-usermenu-trigger'));
        trackedShadowRoots.forEach(sr => { if (sr && sr.host && sr.host.isConnected !== false && !isPageRootTag(sr.host)) triggerSet.add(sr.host); });
        const triggers = [...triggerSet];
        const processedShadows = new Set();
        triggers.forEach(trigger => {
            if (!trigger.classList.contains('qx-ready')) trigger.classList.add('qx-ready');
            const shadow = getAccessibleShadow(trigger);
            if (shadow) {
                processedShadows.add(shadow);
                if (trigger.classList.contains('qx-proxied-trigger-hidden')) {
                    trigger.classList.remove('qx-proxied-trigger-hidden');
                }
                if (trigger.parentElement) {
                    trigger.parentElement.querySelectorAll('.qx-live-trigger-proxy').forEach(p => p.remove());
                }
                attachShadowObserver(shadow);
                const balElShadow = shadow.querySelector('.balance, .text .balance, [class*="balance"]');
                const rawBalanceText = balElShadow?.textContent || '';
                const parsedShadowBal = parseDollarAmount(rawBalanceText);
                const resolvedBal = (balanceOverride !== undefined && balanceOverride !== null && Number.isFinite(balanceOverride)) ? balanceOverride : getBalance();
                const balanceNum = (parsedShadowBal !== null && Number.isFinite(parsedShadowBal))
                    ? parsedShadowBal
                    : ((resolvedBal !== null && Number.isFinite(resolvedBal))
                        ? resolvedBal
                        : ((typeof lastValidBalance === 'number' && Number.isFinite(lastValidBalance)) ? lastValidBalance : 0));
                const currentIconId = getLevel(balanceNum);
                applyLevelSvgToContainer(shadow.querySelector('.root') || shadow, currentIconId, true);
                sanitizeShadowRootNow(shadow);

                const desiredHeader = getDesiredHeaderLabel(shadow, trigger);
                shadow.querySelectorAll('.root .text .name, .text .name, .name, div[class*="name"], span[class*="name"]').forEach(nameDiv => {
                    if (nameDiv.classList?.contains('balance')) return;
                    const cleanN = stripZeroWidth(nameDiv.textContent).trim();
                    const isExplicitName = Boolean(nameDiv.classList?.contains('name'));
                    if (!/^(demo|live)(\s+account)?$/i.test(cleanN) && !(isExplicitName && nameDiv.querySelector('slot'))) return;
                    safeSetNodeText(nameDiv, desiredHeader);
                    if (nameDiv.classList) {
                        if (nameDiv.classList.contains('demo')) nameDiv.classList.remove('demo');
                        if (!nameDiv.classList.contains('live')) nameDiv.classList.add('live');
                    }
                    if (nameDiv.style.getPropertyValue('color') !== 'rgb(15, 175, 89)' && nameDiv.style.getPropertyValue('color') !== '#0faf59') {
                        nameDiv.style.setProperty('color', '#0faf59', 'important');
                    }
                    if (nameDiv.style.getPropertyValue('font-weight') !== '700') {
                        nameDiv.style.setProperty('font-weight', '700', 'important');
                    }
                });
                sanitizeTriggerLightDom(trigger, desiredHeader);
            } else {
                const parentHost = trigger.parentElement;
                const balNum = balanceOverride !== undefined ? balanceOverride : getBalance();
                if (parentHost && balNum !== null) {
                    if (!trigger.classList.contains('qx-proxied-trigger-hidden')) {
                        trigger.classList.add('qx-proxied-trigger-hidden');
                    }
                    const levelId = getLevel(balNum);
                    const formattedBal = formatUsd(balNum);
                    const isDesktop = isDesktopHeaderMode(trigger);
                    const desiredHeader = getDesiredHeaderLabel(null, trigger);
                    let proxy = parentHost.querySelector('.qx-live-trigger-proxy');
                    if (!proxy) {
                        proxy = document.createElement('div');
                        proxy.className = 'qx-live-trigger-proxy' + (isDesktop ? ' qx-proxy-desktop' : '');
                        proxy.innerHTML = `
                            <svg class="qx-live-trigger-proxy-icon ${levelId}" viewBox="0 0 24 24" data-qx-level="${levelId}"><use href="/profile/images/spritemap.svg#${levelId}" xlink:href="/profile/images/spritemap.svg#${levelId}"></use></svg>
                            <span class="qx-live-trigger-proxy-text">
                                <span class="qx-live-trigger-proxy-label">${desiredHeader}</span>
                                <span class="qx-live-trigger-proxy-bal">${formattedBal}</span>
                            </span>
                            <svg class="qx-live-trigger-proxy-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        `;
                        proxy.addEventListener('click', (ev) => {
                            ev.preventDefault();
                            ev.stopPropagation();
                            const clickTarget = trigger || parentHost.closest('.uoy2n, .QE4Zb, .v2KPX');
                            const fallbackHost = parentHost.closest('.uoy2n, .QE4Zb, .v2KPX');
                            const fireClick = (targetNode) => {
                                if (!targetNode || targetNode === proxy) return;
                                try {
                                    targetNode.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, cancelable: true, composed: true, view: window }));
                                    targetNode.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, composed: true, view: window }));
                                    targetNode.click();
                                    targetNode.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, composed: true, view: window }));
                                    targetNode.dispatchEvent(new MouseEvent('pointerup', { bubbles: true, cancelable: true, composed: true, view: window }));
                                } catch (e) {}
                            };
                            const hadMenuBefore = findAccountDropdownScopes(true).length > 0;
                            fireClick(clickTarget);
                            if (!hadMenuBefore && fallbackHost && fallbackHost !== clickTarget) {
                                setTimeout(() => {
                                    if (findAccountDropdownScopes(true).length === 0) {
                                        fireClick(fallbackHost);
                                    }
                                }, 45);
                            }
                        });
                        trigger.insertAdjacentElement('afterend', proxy);
                    } else {
                        proxy.classList.toggle('qx-proxy-desktop', isDesktop);
                        const labelSpan = proxy.querySelector('.qx-live-trigger-proxy-label');
                        if (labelSpan && labelSpan.textContent !== desiredHeader) {
                            labelSpan.textContent = desiredHeader;
                        }
                        const balSpan = proxy.querySelector('.qx-live-trigger-proxy-bal');
                        if (balSpan && balSpan.textContent !== formattedBal) {
                            balSpan.textContent = formattedBal;
                        }
                        const iconSvg = proxy.querySelector('.qx-live-trigger-proxy-icon');
                        if (iconSvg && iconSvg.getAttribute('data-qx-level') !== levelId) {
                            setSvgSpriteUse(iconSvg, levelId, 16);
                        }
                    }
                }
            }
        });
        trackedShadowRoots.forEach(sr => {
            if (sr && !processedShadows.has(sr)) {
                attachShadowObserver(sr);
                sanitizeShadowRootNow(sr);
            }
        });
        dedupeHeaderLevelIcons(balanceOverride);
    }

    function syncHeaderTriggerFast(balanceOverride) {
        if (window.__qxExtPaused || !document.body) return;
        cleanUrl();
        cleanTitle();
        const desiredHeaderWord = getDesiredHeaderLabel(null, document.querySelector('qx-usermenu-trigger'));
        try {
            document.querySelectorAll('.v2KPX, .QE4Zb, .uoy2n, qx-usermenu-trigger').forEach(hdrEl => {
                if (!hdrEl || hdrEl.closest('.qx-live-trigger-proxy, .grOBD, .p0Ijl, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay')) return;
                const isTrig = hdrEl.localName === 'qx-usermenu-trigger';
                replaceSplitDemoTextRuns(hdrEl, desiredHeaderWord, isTrig);
                sanitizeHeaderPseudoAndAttrs(hdrEl, isTrig);
            });
        } catch (e) {}
        syncTriggerNodesFast(balanceOverride);
    }
    window.__qxSyncHeaderTriggerFast = syncHeaderTriggerFast;

    function guardLive(forceTextSweep, balanceOverride) {
        if (window.__qxExtPaused) return;
        cleanUrl();
        cleanTitle();
        const hasScopes = fixAccountLabels(balanceOverride);
        installAccountSwitchGuard(hasScopes);
        dedupeHeaderLevelIcons(balanceOverride);

        const desiredHeaderWord = getDesiredHeaderLabel(null, document.querySelector('qx-usermenu-trigger'));
        try {
            trackedShadowRoots.forEach(sr => {
                if (sr) sanitizeShadowRootNow(sr);
            });
            document.querySelectorAll('header, .v2KPX, .QE4Zb, .uoy2n, qx-usermenu-trigger').forEach(hdrEl => {
                if (!hdrEl || hdrEl.closest('.qx-live-trigger-proxy, .grOBD, .p0Ijl, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay')) return;
                const isTrig = hdrEl.localName === 'qx-usermenu-trigger';
                replaceSplitDemoTextRuns(hdrEl, desiredHeaderWord, isTrig);
                sanitizeHeaderPseudoAndAttrs(hdrEl, isTrig);
                if (isTrig) {
                    const sr = getAccessibleShadow(hdrEl);
                    if (sr) sanitizeShadowRootNow(sr);
                }
            });
        } catch (e) {}

        const now = performance.now();
        if (forceTextSweep || now - lastFullBodyTextSweepAt >= 3500) {
            lastFullBodyTextSweepAt = now;
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
            let node;
            while ((node = walker.nextNode())) {
                const txt = node.nodeValue;
                if (!txt || (txt.indexOf('d') === -1 && txt.indexOf('D') === -1)) continue;
                const cleanTxt = stripZeroWidth(txt);
                const isSplitDemo = cleanTxt.length <= 24 && /^\s*d\s*e\s*m\s*o\s*$/i.test(cleanTxt);
                const hasDemoTxt = /demo/i.test(cleanTxt);
                if (!isSplitDemo && !hasDemoTxt) continue;
                const parent = node.parentElement;
                if (parent && (parent.closest('[data-qx-account="demo"], .grOBD, .p0Ijl, .qx-fake-tx-container, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal, .swal2-container, .message-popup, #centeredDeveloperMessage, .qx-custom-trader-popover') || isDropdownAccountNode(parent))) {
                    continue;
                }
                if (isSplitDemo && parent && !parent.closest('header, qx-usermenu-trigger, .grOBD, .p0Ijl, button, a')) {
                    parent.classList.add('qx-demo-watermark-hidden');
                    continue;
                }
                if (!hasDemoTxt) continue;
                const inHdr = Boolean(parent && parent.closest('header, qx-usermenu-trigger, .v2KPX, .QE4Zb, .uoy2n'));
                if (!inHdr && (/^demo\s+account$/i.test(txt.trim()) || /demo\s+balance/i.test(txt))) continue;

                if (inHdr && /^\s*demo(?:\s+account)?\s*$/i.test(txt)) {
                    node.nodeValue = /account/i.test(txt) ? 'LIVE ACCOUNT' : desiredHeaderWord;
                    continue;
                }
                if (/demo-trade|demo trading|\bdemo\b/i.test(txt)) {
                    const updated = txt
                        .replace(/demo-trade/gi, 'trade')
                        .replace(/Demo trading/gi, 'Live trading')
                        .replace(/\bDEMO\s+ACCOUNT\b/g, 'LIVE ACCOUNT')
                        .replace(/\bDEMO\b(?!\s+Account)/g, 'LIVE')
                        .replace(/^\s*Demo\s*$/i, desiredHeaderWord);
                    if (updated !== txt) {
                        node.nodeValue = updated;
                    }
                }
            }

            const sweepWatermarkRoot = (rootNode) => {
                if (!rootNode || typeof rootNode.querySelectorAll !== 'function') return;
                let svgLayoutChecks = 0;
                rootNode.querySelectorAll('svg').forEach(svg => {
                    if (svg.classList.contains('qx-demo-watermark-hidden')) return;
                    if (!forceTextSweep) {
                        const prevSvgTs = __qxCleanSvgCache.get(svg);
                        if (prevSvgTs && now - prevSvgTs < 6000) return;
                    }
                    if (svg.closest && svg.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, qx-usermenu-trigger, header, nav, [data-qx-account="demo"]')) {
                        __qxCleanSvgCache.set(svg, now);
                        return;
                    }
                    const useOrImg = svg.querySelector('use[href*="demo" i], use[xlink\\:href*="demo" i], image[href*="demo" i]');
                    if (useOrImg) {
                        svg.classList.add('qx-demo-watermark-hidden');
                        return;
                    }
                    const textEls = svg.querySelectorAll('text');
                    const tNodes = textEls.length > 0 ? textEls : svg.querySelectorAll('tspan');
                    if (tNodes.length === 0) {
                        const pathCount = svg.querySelectorAll('path').length;
                        const rectCount = svg.querySelectorAll('rect').length;
                        if (pathCount >= 2 && pathCount <= 28 && rectCount <= 4 && svgLayoutChecks < 16) {
                            svgLayoutChecks++;
                            try {
                                const r = svg.getBoundingClientRect();
                                if (r.width >= 120 && r.height >= 40) {
                                    const cs = getComputedStyle(svg);
                                    const op = parseFloat(cs.opacity || '1');
                                    const childOpacityEl = svg.querySelector('[opacity], [fill-opacity]');
                                    const childOp = childOpacityEl ? parseFloat(childOpacityEl.getAttribute('opacity') || childOpacityEl.getAttribute('fill-opacity') || '1') : 1;
                                    const isOverlay = cs.position === 'absolute' || cs.pointerEvents === 'none' || op <= 0.45 || childOp <= 0.45;
                                    const hasCandleGreen = Boolean(svg.querySelector('[fill*="#0faf59" i], [fill*="#2cac40" i], [stroke*="#0faf59" i]'));
                                    if (isOverlay && !hasCandleGreen) {
                                        svg.classList.add('qx-demo-watermark-hidden');
                                        return;
                                    }
                                }
                            } catch (e) {}
                        }
                        __qxCleanSvgCache.set(svg, now);
                        return;
                    }
                    let joined = '';
                    tNodes.forEach(tn => { joined += (tn.textContent || ''); });
                    const compactWhole = joined.replace(/[\s\u200b\u00a0._-]+/g, '').toLowerCase();
                    if (compactWhole === 'demo' || (/^[demo]{2,8}$/.test(compactWhole) && compactWhole.includes('demo'))) {
                        svg.classList.add('qx-demo-watermark-hidden');
                        return;
                    }
                    svg.querySelectorAll('text, tspan').forEach(el => {
                        const compactSvg = (el.textContent || '').replace(/[\s\u200b\u00a0._-]+/g, '').toLowerCase();
                        if (!/^[demo]+$/.test(compactSvg)) return;
                        let fs = 0;
                        let op = 1;
                        try {
                            const cs = getComputedStyle(el);
                            fs = parseFloat(cs.fontSize || '0');
                            op = parseFloat(cs.opacity || '1');
                        } catch (e) {}
                        if (compactSvg === 'demo' || (/^[demo]$/.test(compactSvg) && (fs >= 16 || op <= 0.45))) {
                            el.classList.add('qx-demo-watermark-hidden');
                        }
                    });
                    __qxCleanSvgCache.set(svg, now);
                });
                rootNode.querySelectorAll('img').forEach(img => {
                    if (img.classList.contains('qx-demo-watermark-hidden')) return;
                    if (img.closest && img.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, qx-usermenu-trigger, header, nav, .p0Ijl, .grOBD, .qx-custom-user-row, [data-qx-account="demo"]')) return;
                    const src = img.getAttribute('src') || '';
                    const alt = img.getAttribute('alt') || '';
                    const cls = img.getAttribute('class') || '';
                    if (/watermark/i.test(src + ' ' + cls) || /^demo$/i.test(alt.trim()) || isCssBgSvgDemo(src)) {
                        img.classList.add('qx-demo-watermark-hidden');
                    }
                });
                rootNode.querySelectorAll('.usFyP, [data-watermark], [class*="watermark" i]').forEach(el => {
                    if (el.closest && el.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal')) return;
                    if (!el.classList.contains('qx-demo-watermark-hidden')) {
                        el.classList.add('qx-demo-watermark-hidden');
                    }
                });
            };
            sweepWatermarkRoot(document);
            const chartContainers = new Set();
            document.querySelectorAll('canvas').forEach(cv => {
                let p = cv.parentElement;
                for (let up = 0; up < 4 && p && p !== document.body && p !== document.documentElement; up++) {
                    chartContainers.add(p);
                    p = p.parentElement;
                }
            });
            const bgCandidates = new Set(document.querySelectorAll('[style*="data:image/svg+xml" i], [style*="mask" i], [class*="chart" i], [class*="graph" i], [class*="plot" i], [id*="chart" i], [class*="canvas" i], [class*="trading" i] > div'));
            chartContainers.forEach(host => {
                bgCandidates.add(host);
                host.querySelectorAll('div, span, p').forEach(ch => {
                    if (bgCandidates.size < 160) bgCandidates.add(ch);
                });
            });
            bgCandidates.forEach(el => {
                if (!el || el.nodeType !== 1 || el === document.body || el === document.documentElement) return;
                if (el.shadowRoot && el.localName !== 'qx-usermenu-trigger') sweepWatermarkRoot(el.shadowRoot);
                const elCls = typeof el.className === 'string' ? el.className : '';
                if (!forceTextSweep) {
                    const cachedBg = __qxCleanBgCache.get(el);
                    if (cachedBg && cachedBg.cls === elCls && now - cachedBg.ts < 6000) return;
                }
                if (el.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, header, nav, .qx-fake-tx-container, .grOBD, .p0Ijl')) {
                    __qxCleanBgCache.set(el, { cls: elCls, ts: now });
                    return;
                }
                if (!elCls && !el.getAttribute?.('style') && el.childElementCount === 0 && (el.textContent || '').length > 16) {
                    __qxCleanBgCache.set(el, { cls: elCls, ts: now });
                    return;
                }
                try {
                    const cs = getComputedStyle(el);
                    const bgImg = cs.backgroundImage || el.style.backgroundImage || '';
                    if (bgImg && bgImg !== 'none' && isCssBgSvgDemo(bgImg)) {
                        el.style.setProperty('background-image', 'none', 'important');
                    }
                    const maskImg = cs.maskImage || cs.webkitMaskImage || el.style.maskImage || '';
                    if (maskImg && maskImg !== 'none' && isCssBgSvgDemo(maskImg)) {
                        el.style.setProperty('mask-image', 'none', 'important');
                        el.style.setProperty('-webkit-mask-image', 'none', 'important');
                    }
                    const bef = getComputedStyle(el, '::before');
                    const aft = getComputedStyle(el, '::after');
                    const hasPseudoDemo = [bef, aft].some(ps => {
                        if (!ps) return false;
                        const ct = (ps.content || '').replace(/['"]/g, '').replace(/[\s\u200b._-]+/g, '');
                        if (/^demo$/i.test(ct)) return true;
                        const pBg = ps.backgroundImage && ps.backgroundImage !== 'none' && isCssBgSvgDemo(ps.backgroundImage);
                        const pMask = ps.maskImage && ps.maskImage !== 'none' && isCssBgSvgDemo(ps.maskImage);
                        return pBg || pMask;
                    });
                    if (hasPseudoDemo) {
                        el.classList.add('qx-pseudo-demo-hidden');
                    }
                    if (el.children.length >= 2 && el.children.length <= 6 && el.textContent && el.textContent.length <= 16) {
                        const joined = [...el.children].map(c => (c.textContent || '').trim()).join('').toLowerCase();
                        if (joined === 'demo' && !el.closest('header, button, a')) {
                            el.classList.add('qx-demo-watermark-hidden');
                        }
                    }
                    __qxCleanBgCache.set(el, { cls: el.className || '', ts: now });
                } catch (e) {}
            });
            document.querySelectorAll('iframe').forEach(f => {
                try {
                    if (typeof window.__qxPatchCanvasWin === 'function' && f.contentWindow && f.contentWindow !== window) {
                        window.__qxPatchCanvasWin(f.contentWindow);
                    }
                    if (f.contentDocument && f.contentDocument.body) {
                        sweepWatermarkRoot(f.contentDocument);
                    }
                } catch (e) {}
            });
        }

        syncTriggerNodesFast(balanceOverride);
    }

    let qxIsFixing = false;
    function safeRunFixPhase(fn) {
        try {
            return fn();
        } catch (e) {
            return undefined;
        }
    }
    function fix(forceFull) {
        if (window.__qxExtPaused || !document.body || qxIsFixing) return;
        qxIsFixing = true;
        try {
            const balance = safeRunFixPhase(() => getBalance()) ?? null;
            safeRunFixPhase(() => trackBalanceDeltaForRealTrades(balance));
            safeRunFixPhase(() => scanDomAndReactRealTrades(!!forceFull));
            safeRunFixPhase(() => removeBonusBanner(!!forceFull));
            safeRunFixPhase(() => guardLive(!!forceFull, balance));
            safeRunFixPhase(() => fixAccountAndIcon(balance));
            safeRunFixPhase(() => fixBalancesAndUI(balance));
            safeRunFixPhase(() => { if (balance !== null && balance > 0) ensureStartingCapitalInitialized(balance); });
            safeRunFixPhase(() => fixLeaderboardUI(balance, !!forceFull));
            safeRunFixPhase(() => renderFakePaymentsHistory(!!forceFull));
            safeRunFixPhase(() => cleanTitle());
            safeRunFixPhase(() => window.qxLiveObserver?.takeRecords());
        } finally {
            qxIsFixing = false;
        }
    }
    window.__qxFixNow = function (force) {
        try {
            lastLbSignature = '';
            lastKnownBalance = null;
            lastLeaderboardCardScanAt = 0;
            lastTxScanAt = 0;
            cachedTxHeaderRow = null;
            cachedLeaderboardCard = null;
            fix(force !== false);
        } catch (e) {}
    };

    // --- 13. CLIENT POPUP & STORAGE EVENT SYNC + WATCHERS ---
    window.addEventListener('qx:settings-updated', (ev) => {
        const d = ev && ev.detail && typeof ev.detail === 'object' ? ev.detail : null;
        if (d) {
            const incomingName = d.leaderboardName !== undefined ? d.leaderboardName : (d.customName !== undefined ? d.customName : d.name);
            if (incomingName !== undefined) {
                LB_MEM_STATE.leaderboardName = String(incomingName || '').trim();
                window.qxCustomName = LB_MEM_STATE.leaderboardName;
            }
            if (d.manualStartCap !== undefined) {
                LB_MEM_STATE.manualStartCap = Boolean(d.manualStartCap);
            }
            const incomingCap = d.leaderboardBalance !== undefined ? d.leaderboardBalance : d.startingCapital;
            if (incomingCap !== undefined) {
                LB_MEM_STATE.startingCapital = String(incomingCap ?? '').trim();
                LB_MEM_STATE.zeroCapSet = parseFloat(LB_MEM_STATE.startingCapital) === 0;
                window.qxCustomStartingCapital = LB_MEM_STATE.startingCapital;
            }
            if (d.profitOffset !== undefined) LB_MEM_STATE.profitOffset = String(d.profitOffset ?? '');
            const incomingFlag = d.countryFlag !== undefined ? d.countryFlag : (d.country !== undefined ? d.country : d.flag);
            if (incomingFlag !== undefined) {
                LB_MEM_STATE.countryFlag = resolveCountryCode(incomingFlag || 'bd');
                window.qxCustomCountry = LB_MEM_STATE.countryFlag;
            }
            const incomingPhoto = d.profilePhotoUrl !== undefined ? d.profilePhotoUrl : (d.customAvatar !== undefined ? d.customAvatar : d.photo);
            if (incomingPhoto !== undefined) {
                LB_MEM_STATE.profilePhotoUrl = String(incomingPhoto || '').trim();
                window.qxCustomAvatar = LB_MEM_STATE.profilePhotoUrl;
            }
            if (d.zeroCapSet !== undefined) LB_MEM_STATE.zeroCapSet = Boolean(d.zeroCapSet);

            const incomingDemo = d.demoBalance !== undefined ? d.demoBalance : d.spoofDemoBalance;
            if (incomingDemo !== undefined && incomingDemo !== null && String(incomingDemo).trim() !== '') {
                realStore.suppressBalUntil = Date.now() + 2500;
                realStore.lastTrackedBalance = null;
                panelConfig.spoofDemoBalance = String(incomingDemo).trim();
                saveConfig(panelConfig);
            }
            if (Array.isArray(d.transactions)) {
                panelConfig.transactions = d.transactions.map(tx => ({
                    id: tx.id || String(Math.floor(100000000 + Math.random() * 900000000)),
                    type: tx.type || 'Deposit',
                    amount: Number(tx.amount || 0),
                    method: tx.method || 'Binance Pay',
                    dateTime: tx.dateTime || tx.date || formatNowDateTime()
                }));
                if (window.__qxPopupMemState && typeof window.__qxPopupMemState === 'object') {
                    window.__qxPopupMemState.transactions = panelConfig.transactions.slice();
                }
                saveConfig(panelConfig);
            }
        }
        scrubLeaderboardFromLocalStorage();
        lastStorageSyncSig = null;
        lastLbSignature = '';
        syncLiveConfigFromStorage();
        fix(true);
    });

    window.addEventListener('qx:demo-balance-updated', (ev) => {
        realStore.suppressBalUntil = Date.now() + 2500;
        realStore.lastTrackedBalance = null;
        const d = ev && ev.detail && typeof ev.detail === 'object' ? ev.detail : null;
        const amt = d ? (d.amount !== undefined ? d.amount : d.demoBalance) : undefined;
        if (amt !== undefined && amt !== null && String(amt).trim() !== '') {
            panelConfig.spoofDemoBalance = String(amt).trim();
            saveConfig(panelConfig);
        }
        if (!LB_MEM_STATE.manualStartCap) {
            LB_MEM_STATE.startingCapital = (amt !== undefined && amt !== null && String(amt).trim() !== '' && Number(amt) > 0) ? String(amt).trim() : '';
            window.qxCustomStartingCapital = LB_MEM_STATE.startingCapital;
            panelConfig.startingCapital = LB_MEM_STATE.startingCapital || null;
            window.__qxResetAutoCapPending = !LB_MEM_STATE.startingCapital;
        }
        lastValidBalance = null;
        lastKnownBalance = null;
        lastStorageSyncSig = null;
        lastLbSignature = '';
        syncLiveConfigFromStorage();
        fix(true);
    });

    window.addEventListener('qx:demo-balance-reset', () => {
        realStore.suppressBalUntil = Date.now() + 2500;
        realStore.lastTrackedBalance = null;
        panelConfig.spoofDemoBalance = null;
        saveConfig(panelConfig);
        if (!LB_MEM_STATE.manualStartCap) {
            LB_MEM_STATE.startingCapital = '';
            window.qxCustomStartingCapital = '';
            panelConfig.startingCapital = null;
            window.__qxResetAutoCapPending = true;
        }
        lastValidBalance = null;
        lastKnownBalance = null;
        lastStorageSyncSig = null;
        lastLbSignature = '';
        syncLiveConfigFromStorage();
        fix(true);
    });

    window.addEventListener('qx:transactions-updated', (ev) => {
        const d = ev && ev.detail && typeof ev.detail === 'object' ? ev.detail : null;
        if (d && Array.isArray(d.transactions)) {
            panelConfig.transactions = d.transactions.map(tx => ({
                id: tx.id || String(Math.floor(100000000 + Math.random() * 900000000)),
                type: tx.type || 'Deposit',
                amount: Number(tx.amount || 0),
                method: tx.method || 'Binance Pay',
                dateTime: tx.dateTime || tx.date || formatNowDateTime()
            }));
            if (window.__qxPopupMemState && typeof window.__qxPopupMemState === 'object') {
                window.__qxPopupMemState.transactions = panelConfig.transactions.slice();
            }
            saveConfig(panelConfig);
            document.querySelectorAll('.qx-fake-tx-container').forEach(el => el.remove());
        }
        lastStorageSyncSig = null;
        lastLbSignature = '';
        syncLiveConfigFromStorage();
        renderFakePaymentsHistory(true);
    });

    window.addEventListener('storage', () => {
        lastStorageSyncSig = null;
        lastLbSignature = '';
        syncLiveConfigFromStorage();
        fix(true);
    });

    if (document.body) {
        fix(true);
    }

    let lastKnownBalance = null;
    window.qxBalanceInterval = setInterval(() => {
        if (window.__qxExtPaused || !document.body || document.hidden || qxIsFixing) return;
        qxIsFixing = true;
        try {
            const balance = safeRunFixPhase(() => getBalance()) ?? null;
            const balForUi = balance !== null ? balance : lastValidBalance;
            safeRunFixPhase(() => trackBalanceDeltaForRealTrades(balance));
            safeRunFixPhase(() => scanDomAndReactRealTrades(false));
            if (balance !== null && balance !== lastKnownBalance) {
                lastKnownBalance = balance;
            }
            if (balForUi !== null) {
                safeRunFixPhase(() => fixAccountAndIcon(balForUi));
                safeRunFixPhase(() => fixBalancesAndUI(balForUi));
            }
            safeRunFixPhase(() => guardLive(false, balForUi));
            safeRunFixPhase(() => removeBonusBanner(false));
            safeRunFixPhase(() => { if (balance !== null && balance > 0) ensureStartingCapitalInitialized(balance); });
            safeRunFixPhase(() => fixLeaderboardUI(balance));
            safeRunFixPhase(() => renderFakePaymentsHistory(false));
            safeRunFixPhase(() => cleanTitle());
            safeRunFixPhase(() => window.qxLiveObserver?.takeRecords());
        } finally {
            qxIsFixing = false;
        }
    }, 800);

    if (!window.__qxHeaderTriggerSyncBound) {
        window.__qxHeaderTriggerSyncBound = true;
        let resyncFastTimers = [];
        let resyncBurstTimers = [];
        const clearTimerList = (arr) => {
            while (arr.length > 0) {
                clearTimeout(arr.pop());
            }
        };
        const syncHeaderTriggerOnlyNow = () => {
            if (window.__qxExtPaused || qxIsFixing || !document.body) return;
            qxIsFixing = true;
            try {
                const bal = getBalance();
                syncTriggerNodesFast(bal);
                if (document.querySelector('.grOBD, .p0Ijl, li.RDtBn, li[class*="RdTBn"], [role="menu"], [role="listbox"], [class*="usermenu" i]')) {
                    fixAccountAndIcon(bal);
                    fixBalancesAndUI(bal);
                }
                window.qxLiveObserver?.takeRecords();
            } finally {
                qxIsFixing = false;
            }
        };
        const syncAccountDropdownNow = () => {
            if (window.__qxExtPaused || qxIsFixing || !document.body) return;
            qxIsFixing = true;
            try {
                findAccountDropdownScopes(true);
                const bal = getBalance();
                guardLive(false, bal);
                fixAccountAndIcon(bal);
                fixBalancesAndUI(bal);
                window.qxLiveObserver?.takeRecords();
            } finally {
                qxIsFixing = false;
            }
        };
        window.__qxScheduleHeaderResyncFast = () => {
            if (window.__qxExtPaused || !document.body) return;
            clearTimerList(resyncFastTimers);
            [95, 320, 850].forEach(ms => {
                resyncFastTimers.push(setTimeout(syncHeaderTriggerOnlyNow, ms));
            });
        };
        window.__qxScheduleHeaderResyncBurst = () => {
            if (window.__qxExtPaused || !document.body) return;
            clearTimerList(resyncBurstTimers);
            [24, 95, 280, 700].forEach(ms => {
                resyncBurstTimers.push(setTimeout(syncAccountDropdownNow, ms));
            });
        };
        const onTriggerInteract = (ev) => {
            if (window.__qxExtPaused) return;
            const path = typeof ev.composedPath === 'function' ? ev.composedPath() : null;
            let hitTrig = false;
            if (path && path.length) {
                for (let pi = 0; pi < path.length && pi < 10; pi++) {
                    const pn = path[pi];
                    if (pn && pn.nodeType === 1 && (pn.localName === 'qx-usermenu-trigger' || pn.matches?.('.qx-live-trigger-proxy, .uoy2n, .QE4Zb, .v2KPX, [class*="usermenu" i]') || (pn.tagName === 'HEADER' && /[$€£₹৳]/.test(ev.target?.textContent || '')))) {
                        hitTrig = true;
                        break;
                    }
                }
            }
            if (!hitTrig) {
                const t = ev.target && ev.target.closest ? ev.target.closest('qx-usermenu-trigger, .qx-live-trigger-proxy, .uoy2n, .QE4Zb, .v2KPX, [class*="usermenu" i], header') : null;
                if (!t) return;
            }
            clearTimerList(resyncBurstTimers);
            requestAnimationFrame(syncAccountDropdownNow);
            [24, 90, 260].forEach(ms => {
                resyncBurstTimers.push(setTimeout(syncAccountDropdownNow, ms));
            });
        };
        document.addEventListener('pointerdown', onTriggerInteract, true);
        document.addEventListener('click', onTriggerInteract, true);
    }

    let qxScheduledTimer = null;
    let qxLastMutationRun = 0;
    let qxLastUrgentAcctSyncAt = 0;
    const IGNORED_MUTATION_SEL = '#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal, .swal2-container, .message-popup, #centeredDeveloperMessage, .qx-profit-line, .qx-custom-user-row, .qx-custom-trader-popover, .qx-live-trigger-proxy, .qx-fake-tx-container, .qx-tx-toolbar';

    let qxLiveBurstCount = 0;
    let qxLiveBurstWinStart = 0;
    let qxLiveCooldownUntil = 0;
    let qxLastUrgentWmSweepAt = 0;
    let qxDeferredWmTimer = null;

    window.qxLiveObserver = new MutationObserver((mutations) => {
        if (window.__qxExtPaused || qxIsFixing || isGlobalShadowSanitizing() || !document.body) return;
        const nowCbMs = Date.now();
        if (nowCbMs < qxLiveCooldownUntil) return;
        let hasUrgentAccountUi = false;
        let hasUrgentWatermark = false;
        let hasUrgentPromoOrLb = false;
        let hasTxMutation = false;
        let hasRelevant = false;
        const limit = Math.min(mutations.length, 150);
        for (let i = 0; i < limit; i++) {
            const m = mutations[i];
            const t = m.target;
            const el = t && t.nodeType === 1 ? t : t?.parentElement;
            if (!el || el.id === 'qx-shadow-anti-demo' || !el.closest || el.closest(IGNORED_MUTATION_SEL)) continue;

            if (el.closest('.grOBD, .p0Ijl, ul[class*="account" i], li.RDtBn, li[class*="RdTBn"], [data-qx-account], .RujZE, input.r29tN, qx-usermenu-trigger, .uoy2n, .v2KPX, .QE4Zb, [role="menu"], [role="listbox"], [class*="usermenu" i], [class*="dropdown" i], [class*="popover" i]')) {
                hasUrgentAccountUi = true;
                hasRelevant = true;
                if (m.type === 'attributes') {
                    const av = el.getAttribute?.(m.attributeName || '') || '';
                    if (/\bdemo\b/i.test(av) && !el.closest('header, qx-usermenu-trigger, .uoy2n, .v2KPX, .QE4Zb')) {
                        hasUrgentWatermark = true;
                    }
                }
            } else if (m.type === 'attributes') {
                const av = el.getAttribute?.(m.attributeName || '') || '';
                if (/\bdemo\b/i.test(av) && el.closest('header, .uoy2n, .v2KPX, .QE4Zb, qx-usermenu-trigger')) {
                    hasUrgentAccountUi = true;
                    hasRelevant = true;
                } else if (/watermark/i.test(av) || el.matches?.('.usFyP, [data-watermark], [class*="watermark" i]')) {
                    hasUrgentWatermark = true;
                    hasRelevant = true;
                }
            } else if (m.type === 'characterData') {
                const tv = t.nodeValue || '';
                if (tv.length < 160 && (/\$0(?:\.00)?\b/i.test(tv) || /demo|live\s+account|your\s+position|\+\s*\d+%\s*profit/i.test(tv))) {
                    hasUrgentAccountUi = true;
                    if (/demo/i.test(tv) && !el.closest('header, qx-usermenu-trigger, .uoy2n, .v2KPX, .QE4Zb')) {
                        hasUrgentWatermark = true;
                    }
                    hasRelevant = true;
                }
            } else if (m.addedNodes && m.addedNodes.length > 0) {
                for (let j = 0; j < m.addedNodes.length && j < 16; j++) {
                    const added = m.addedNodes[j];
                    if (added && added.nodeType === 1) {
                        if (added.tagName === 'CANVAS' || added.matches?.('.usFyP, [data-watermark], [class*="watermark" i]') || added.querySelector?.('.usFyP, [data-watermark], [class*="watermark" i]')) {
                            hasUrgentWatermark = true;
                            hasRelevant = true;
                        }
                        if (
                            added.matches?.('.grOBD, .p0Ijl, ul[class*="account" i], li.RDtBn, li[class*="RdTBn"], .RujZE, input.r29tN, qx-usermenu-trigger, [role="menu"], [role="listbox"], [class*="usermenu" i], [class*="dropdown" i], [class*="popover" i]') ||
                            added.querySelector?.('.grOBD, .p0Ijl, ul[class*="account" i], qx-usermenu-trigger, [role="menu"], [role="listbox"], [class*="usermenu" i]')
                        ) {
                            hasUrgentAccountUi = true;
                            hasRelevant = true;
                            break;
                        }
                        if (
                            added.tagName === 'TABLE' ||
                            added.matches?.('[class*="transaction" i], [class*="history" i], [class*="payment" i], [class*="withdrawal" i], [class*="operation" i]') ||
                            added.querySelector?.('table, [class*="transaction" i], [class*="history" i], [class*="payment" i], [class*="withdrawal" i], [class*="operation" i]')
                        ) {
                            hasTxMutation = true;
                            hasRelevant = true;
                        }
                        if (
                            added.matches?.('[class*="leader" i], [class*="rating" i], [class*="drawer" i], [role="dialog"], aside') ||
                            added.querySelector?.('[class*="leader" i], [class*="rating" i]')
                        ) {
                            hasUrgentPromoOrLb = true;
                            hasRelevant = true;
                        }
                        if (added.childElementCount <= 24) {
                            const txt = (added.textContent || '').slice(0, 320);
                            if (txt.length < 180 && /live\s+account|demo\s+account|\$0\.00/i.test(txt)) {
                                hasUrgentAccountUi = true;
                                hasRelevant = true;
                                break;
                            }
                            if (txt.length < 40 && /^\s*d\s*e\s*m\s*o\s*$/i.test(txt) && !added.closest?.('header, qx-usermenu-trigger, .uoy2n, .v2KPX, .QE4Zb')) {
                                hasUrgentWatermark = true;
                                hasRelevant = true;
                                break;
                            }
                            if (PROMO_BANNER_RE.test(txt) || /(?:your|my)\s+(?:position|place|rank)|leader\s*board|of\s+the\s+day/i.test(txt)) {
                                hasUrgentPromoOrLb = true;
                                hasRelevant = true;
                            } else if (/transaction\s*id|payment\s*system|no\s+(?:transactions|operations|payments)|don.?t\s+have\s+(?:any\s+)?(?:transactions|operations|payments)/i.test(txt)) {
                                hasTxMutation = true;
                                hasRelevant = true;
                            }
                        }
                    } else if (added && added.nodeType === 3) {
                        const tVal = added.nodeValue || '';
                        if (tVal.length < 120 && /\$0\.00|live\s+account|demo\s+account|\bdemo\b/i.test(tVal)) {
                            hasUrgentAccountUi = true;
                            if (/^\s*d\s*e\s*m\s*o\s*$/i.test(tVal) && !el.closest('header, qx-usermenu-trigger, .uoy2n, .v2KPX, .QE4Zb')) {
                                hasUrgentWatermark = true;
                            }
                            hasRelevant = true;
                        } else if (tVal.length < 240 && PROMO_BANNER_RE.test(tVal)) {
                            hasUrgentPromoOrLb = true;
                            hasRelevant = true;
                        } else if (tVal.length < 160 && /transaction\s*id|no\s+(?:transactions|operations|payments)|don.?t\s+have\s+(?:any\s+)?(?:transactions|operations|payments)/i.test(tVal)) {
                            hasTxMutation = true;
                            hasRelevant = true;
                        }
                    }
                }
            }
        }
        if (!hasRelevant) return;

        if (hasUrgentAccountUi || hasUrgentWatermark || hasUrgentPromoOrLb || hasTxMutation) {
            if (nowCbMs - qxLiveBurstWinStart > 600) {
                qxLiveBurstWinStart = nowCbMs;
                qxLiveBurstCount = 1;
            } else {
                qxLiveBurstCount++;
                if (qxLiveBurstCount > 16) {
                    qxLiveCooldownUntil = nowCbMs + 1000;
                    try { window.qxLiveObserver?.takeRecords(); } catch (e) {}
                    return;
                }
            }
            qxIsFixing = true;
            try {
                const nowObs = performance.now();
                const bal = getBalance();
                if (hasUrgentPromoOrLb) removeBonusBanner(false);
                if (hasUrgentWatermark) {
                    if (nowObs - qxLastUrgentWmSweepAt >= 900) {
                        qxLastUrgentWmSweepAt = nowObs;
                        lastFullBodyTextSweepAt = 0;
                        guardLive(true, bal);
                        fixAccountAndIcon(bal);
                        fixBalancesAndUI(bal);
                    } else if (!qxDeferredWmTimer) {
                        qxDeferredWmTimer = setTimeout(() => {
                            qxDeferredWmTimer = null;
                            if (!window.__qxExtPaused && !qxIsFixing && document.body) {
                                qxLastUrgentWmSweepAt = performance.now();
                                lastFullBodyTextSweepAt = 0;
                                fix(true);
                            }
                        }, 300);
                    }
                } else if (hasUrgentAccountUi) {
                    const hasOpenDropdown = Boolean(cachedDropdownScopes.some(s => s && s.isConnected) || document.querySelector('.grOBD, .p0Ijl, ul[class*="account" i], li.RDtBn, li[class*="RdTBn"], [class*="usermenu" i], [role="menu"], [role="listbox"], [role="dialog"], [class*="dropdown" i], [class*="popover" i]'));
                    if (hasOpenDropdown) {
                        if (nowObs - qxLastUrgentAcctSyncAt >= 90) {
                            qxLastUrgentAcctSyncAt = nowObs;
                            guardLive(false, bal);
                            fixAccountAndIcon(bal);
                            fixBalancesAndUI(bal);
                        }
                    } else if (nowObs - qxLastUrgentAcctSyncAt >= 120) {
                        qxLastUrgentAcctSyncAt = nowObs;
                        syncTriggerNodesFast(bal);
                    }
                }
                if (hasUrgentPromoOrLb) {
                    lastLeaderboardCardScanAt = 0;
                    fixLeaderboardUI(bal, true);
                }
                if (hasTxMutation) {
                    cachedTxHeaderRow = null;
                    renderFakePaymentsHistory(true);
                }
                window.qxLiveObserver?.takeRecords();
            } finally {
                qxIsFixing = false;
            }
            return;
        }

        if (qxScheduledTimer) return;
        const elapsed = performance.now() - qxLastMutationRun;
        const delay = elapsed >= 500 ? 40 : (500 - elapsed);
        qxScheduledTimer = setTimeout(() => {
            qxScheduledTimer = null;
            qxLastMutationRun = performance.now();
            requestAnimationFrame(() => fix(false));
        }, delay);
    });

    if (!window.__qxRouteTxHooksBound) {
        window.__qxRouteTxHooksBound = true;
        const scheduleRouteRescan = () => {
            if (window.__qxExtPaused) return;
            cachedTxHeaderRow = null;
            lastLeaderboardCardScanAt = 0;
            [60, 260, 700, 1400].forEach(ms => {
                setTimeout(() => {
                    if (!window.__qxExtPaused && document.body) {
                        renderFakePaymentsHistory(true);
                        fixLeaderboardUI(getBalance());
                    }
                }, ms);
            });
        };
        window.addEventListener('popstate', scheduleRouteRescan);
        window.addEventListener('hashchange', scheduleRouteRescan);
    }

    const QXLIVE_OBSERVE_OPTS = {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['class', 'data-type', 'data-label', 'data-mode', 'data-account', 'data-account-type', 'aria-label', 'title', 'label']
    };
    if (document.body) {
        window.qxLiveObserver.observe(document.body, QXLIVE_OBSERVE_OPTS);
    } else {
        window.addEventListener('DOMContentLoaded', () => {
            fix(true);
            window.qxLiveObserver.observe(document.body, QXLIVE_OBSERVE_OPTS);
        });
    }

    console.log('0X Premium Full Suite v3.8 Active!');
})();
