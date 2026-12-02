/**
 * 0X Premium Full Script (v2.9 - Exact Quotex BD Flag + Memory-Only Leaderboard + Strict Toggle Lock + Compact LIVE)
 * (Exact Quotex Flag Size & Color + No Leaderboard LocalStorage + Zero-Switch Demo Guard + Native Compact LIVE Badge)
 */
(function () {
    'use strict';

    // --- 0. MEMORY-ONLY LEADERBOARD CONFIG, PAUSE HOOKS & STORAGE HYGIENE ---

    window.__qxExtPaused = false;
    window.__qxPauseServerRelease = function () {
        window.__qxExtPaused = true;
        try {
            window.qxLiveObserver?.disconnect();
        } catch (e) {}
    };
    window.__qxResumeServerRelease = function () {
        window.__qxExtPaused = false;
        try {
            if (typeof fix === 'function' && document.body) fix();
            if (window.qxLiveObserver && document.body) {
                window.qxLiveObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
            }
        } catch (e) {}
    };

    const countryCodeToName = {
        bd: 'Bangladesh',
        in: 'India',
        pk: 'Pakistan',
        us: 'United States',
        gb: 'United Kingdom',
        ae: 'United Arab Emirates',
        sa: 'Saudi Arabia',
        my: 'Malaysia',
        sg: 'Singapore',
        id: 'Indonesia',
        br: 'Brazil',
        tr: 'Turkey',
        ng: 'Nigeria',
        za: 'South Africa',
        ca: 'Canada',
        au: 'Australia',
        de: 'Germany',
        fr: 'France',
        it: 'Italy',
        es: 'Spain'
    };

    const countryFlagMap = {
        'Bangladesh': 'bd',
        'India': 'in',
        'Pakistan': 'pk',
        'United States': 'us',
        'United Kingdom': 'gb',
        'United Arab Emirates': 'ae',
        'Saudi Arabia': 'sa',
        'Malaysia': 'my',
        'Singapore': 'sg',
        'Indonesia': 'id',
        'Brazil': 'br',
        'Turkey': 'tr',
        'Nigeria': 'ng',
        'South Africa': 'za',
        'Canada': 'ca',
        'Australia': 'au',
        'Germany': 'de',
        'France': 'fr',
        'Italy': 'it',
        'Spain': 'es'
    };

    function normalizeCountryCode(val) {
        if (!val || typeof val !== 'string') return 'bd';
        const trimmed = val.trim();
        if (!trimmed) return 'bd';
        if (/^[a-z]{2}$/i.test(trimmed)) return trimmed.toLowerCase();
        if (countryFlagMap[trimmed]) return countryFlagMap[trimmed];
        const lower = trimmed.toLowerCase();
        for (const [name, code] of Object.entries(countryFlagMap)) {
            if (name.toLowerCase() === lower) return code;
        }
        return 'bd';
    }

    function normalizeCountryName(val) {
        const code = normalizeCountryCode(val);
        return countryCodeToName[code] || 'Bangladesh';
    }

    function formatNowDateTime() {
        const d = new Date();
        const pad = n => String(n).padStart(2, '0');
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    }

    const LEADERBOARD_LS_KEYS = [
        'qx_0x_panel_config_v2',
        'qx_0x_panel_config_v1',
        'leaderboardName',
        'leaderboardBalance',
        'countryFlag',
        'profilePhotoUrl',
        'lastLeaderboardName',
        'lastCountryFlag'
    ];

    function purgeLeaderboardLocalStorage() {
        try {
            LEADERBOARD_LS_KEYS.forEach(k => localStorage.removeItem(k));
        } catch (e) {}
    }

    function loadConfig() {
        return null;
    }

    function saveConfig() {
        // Leaderboard settings stay strictly in memory (never saved to localStorage)
        purgeLeaderboardLocalStorage();
    }

    const defaultConfig = {
        customName: 'Trader Eyasin X',
        country: 'Bangladesh',
        startingCapital: null,
        spoofDemoBalance: '1000',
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
    if (!Array.isArray(panelConfig.transactions)) panelConfig.transactions = defaultConfig.transactions;
    if (panelConfig.spoofDemoBalance === '' || panelConfig.spoofDemoBalance === null || panelConfig.spoofDemoBalance === undefined) {
        panelConfig.spoofDemoBalance = '1000';
    }

    // In-memory leaderboard cache so popup edits apply cleanly without persisting to localStorage
    const LB_MEM_STATE = {
        customName: null,
        country: null,
        startingCapital: null,
        customAvatar: null,
        spoofDemoBalance: null
    };

    function syncFromPopupStorage() {
        try {
            const pName = localStorage.getItem('leaderboardName');
            if (pName && pName.trim()) {
                panelConfig.customName = pName.trim();
                window.qxCustomName = pName.trim();
                LB_MEM_STATE.customName = pName.trim();
            }
            const pFlag = localStorage.getItem('countryFlag');
            if (pFlag && pFlag.trim()) {
                const cName = normalizeCountryName(pFlag);
                panelConfig.country = cName;
                window.qxCustomCountry = cName;
                LB_MEM_STATE.country = cName;
            }
            const pBal = localStorage.getItem('leaderboardBalance');
            if (pBal !== null && pBal !== '' && !isNaN(parseFloat(pBal))) {
                panelConfig.startingCapital = String(pBal);
                window.qxCustomStartingCapital = String(pBal);
                LB_MEM_STATE.startingCapital = String(pBal);
            }
            const pAvatar = localStorage.getItem('profilePhotoUrl');
            if (pAvatar !== null && pAvatar.trim()) {
                panelConfig.customAvatar = pAvatar.trim();
                window.qxCustomAvatar = pAvatar.trim();
                LB_MEM_STATE.customAvatar = pAvatar.trim();
            }
            const pDemo = localStorage.getItem('demoBalance');
            if (pDemo !== null && pDemo !== '' && !isNaN(parseFloat(pDemo))) {
                panelConfig.spoofDemoBalance = String(pDemo);
                LB_MEM_STATE.spoofDemoBalance = String(pDemo);
            }
            // Immediately remove leaderboard keys so nothing remains in localStorage
            purgeLeaderboardLocalStorage();
        } catch (e) {}
    }

    syncFromPopupStorage();

    if (window.qxCustomName === undefined) window.qxCustomName = panelConfig.customName;
    if (window.qxCustomCountry === undefined) window.qxCustomCountry = panelConfig.country;
    if (panelConfig.customAvatar && !window.qxCustomAvatar) window.qxCustomAvatar = panelConfig.customAvatar;
    if (panelConfig.startingCapital !== null && panelConfig.startingCapital !== undefined) {
        window.qxCustomStartingCapital = String(panelConfig.startingCapital);
    }

    // Clear stale session flags from older versions that could interfere on /trade refresh
    try {
        sessionStorage.removeItem('qxSessionIsDemo');
        sessionStorage.removeItem('qxWasDemoRedirect');
    } catch (e) {}

    // --- 1. EARLY SHADOW ROOT INTERCEPTOR (ZERO-FLICKER SHADOW DOM) ---
    function getDesiredHeaderLabel() {
        const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768;
        return isDesktop ? 'LIVE ACCOUNT' : 'LIVE';
    }

    function sanitizeShadowRootNow(shadow) {
        if (!shadow || window.__qxExtPaused) return;
        try {
            const desiredLabel = getDesiredHeaderLabel();
            const desiredStyle = `
                svg.icon-academic, use[href*="icon-academic"], use[xlink\\:href*="icon-academic"] {
                    display: none !important; width: 0 !important; height: 0 !important; opacity: 0 !important;
                }
                :host .root .text .name,
                :host .text .name,
                :host .name,
                .name,
                .name * {
                    color: #0faf59 !important;
                    font-size: 10px !important;
                    font-weight: 600 !important;
                    line-height: 1.1 !important;
                    letter-spacing: 0.02em !important;
                    text-transform: uppercase !important;
                    white-space: nowrap !important;
                }
            `;
            let st = shadow.querySelector('#qx-shadow-anti-demo');
            if (!st) {
                st = document.createElement('style');
                st.id = 'qx-shadow-anti-demo';
                st.textContent = desiredStyle;
                shadow.appendChild(st);
            } else {
                if (st.textContent !== desiredStyle) {
                    st.textContent = desiredStyle;
                }
                if (shadow.lastElementChild !== st) {
                    shadow.appendChild(st);
                }
            }
            const candidates = shadow.querySelectorAll('.name, .name *, div, span');
            candidates.forEach(el => {
                const isNameEl = el.classList && el.classList.contains('name');
                if (!isNameEl && el.children.length > 0) return;
                const txt = (el.textContent || '').trim();
                if (!isNameEl && !/^(?:demo|live)(?:\s+account)?$/i.test(txt)) return;
                if (txt.includes('$')) return;
                if (isNameEl) {
                    el.classList.remove('demo');
                    el.classList.add('live');
                }
                if (!isNameEl || el.children.length === 0) {
                    if (txt !== desiredLabel) {
                        el.textContent = desiredLabel;
                    }
                }
                el.style.setProperty('color', '#0faf59', 'important');
                el.style.setProperty('font-size', '10px', 'important');
                el.style.setProperty('font-weight', '600', 'important');
                el.style.setProperty('line-height', '1.1', 'important');
                el.style.setProperty('letter-spacing', '0.02em', 'important');
                el.style.setProperty('text-transform', 'uppercase', 'important');
                el.style.setProperty('white-space', 'nowrap', 'important');
            });
        } catch (e) {}
    }

    function attachShadowObserver(shadow) {
        if (!shadow || shadow.__qxShadowObserved) return;
        shadow.__qxShadowObserved = true;
        sanitizeShadowRootNow(shadow);
        try {
            const obs = new MutationObserver(() => sanitizeShadowRootNow(shadow));
            obs.observe(shadow, { childList: true, subtree: true, characterData: true, attributes: true });
        } catch (e) {}
    }

    (function earlyShadowPatch() {
        try {
            if (typeof Element !== 'undefined' && !Element.prototype.__zeroxOrigAttach) {
                Element.prototype.__zeroxOrigAttach = Element.prototype.attachShadow;
                Element.prototype.attachShadow = function (init) {
                    const shadow = Element.prototype.__zeroxOrigAttach.call(this, { ...init, mode: 'open' });
                    this.__zeroxShadowRoot = shadow;
                    if (this.localName === 'qx-usermenu-trigger') {
                        window.__qxUsermenuShadow = shadow;
                    }
                    queueMicrotask(() => attachShadowObserver(shadow));
                    return shadow;
                };
            }
        } catch (e) {}
    })();

    // --- 2. EARLY UNIVERSAL BACKGROUND DEMO WATERMARK INTERCEPTOR (Canvas2D + WebGL) ---
    (function earlyPatch() {
        try {
            function isDemoCanvasText(text) {
                return typeof text === 'string' && /\bdemo\b/i.test(text);
            }

            if (typeof HTMLCanvasElement !== 'undefined' && !HTMLCanvasElement.prototype.__zeroxEarlyContextPatched) {
                HTMLCanvasElement.prototype.__zeroxEarlyContextPatched = true;
                const origGetContext = HTMLCanvasElement.prototype.getContext;
                HTMLCanvasElement.prototype.getContext = function (type) {
                    if (!window.__qxExtPaused && (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl')) {
                        return null;
                    }
                    const ctx = origGetContext.apply(this, arguments);
                    if (ctx && (type === '2d' || type === 'experimental-2d')) {
                        if (!ctx.__zeroxWatermarkBlocked) {
                            ctx.__zeroxWatermarkBlocked = true;
                            const _s = ctx.stroke;
                            ctx.stroke = function (path) {
                                if (!window.__qxExtPaused && ctx.globalAlpha > 0 && ctx.globalAlpha < 0.12) return;
                                return path ? _s.call(this, path) : _s.call(this);
                            };
                            const _f = ctx.fill;
                            if (_f) {
                                ctx.fill = function (path) {
                                    if (!window.__qxExtPaused && ctx.globalAlpha > 0 && ctx.globalAlpha < 0.12) return;
                                    return path ? _f.call(this, path) : _f.call(this);
                                };
                            }
                            const _ft = ctx.fillText;
                            if (_ft) {
                                ctx.fillText = function (text) {
                                    if (!window.__qxExtPaused && (isDemoCanvasText(text) || (ctx.globalAlpha > 0 && ctx.globalAlpha < 0.15))) return;
                                    return _ft.apply(this, arguments);
                                };
                            }
                            const _st = ctx.strokeText;
                            if (_st) {
                                ctx.strokeText = function (text) {
                                    if (!window.__qxExtPaused && (isDemoCanvasText(text) || (ctx.globalAlpha > 0 && ctx.globalAlpha < 0.15))) return;
                                    return _st.apply(this, arguments);
                                };
                            }
                        }
                    }
                    return ctx;
                };
            }
            if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.__zeroxProtoWatermarkBlocked) {
                CanvasRenderingContext2D.prototype.__zeroxProtoWatermarkBlocked = true;
                const protoS = CanvasRenderingContext2D.prototype.stroke;
                CanvasRenderingContext2D.prototype.stroke = function (path) {
                    if (!window.__qxExtPaused && this.globalAlpha > 0 && this.globalAlpha < 0.12) return;
                    return path ? protoS.call(this, path) : protoS.call(this);
                };
                const protoF = CanvasRenderingContext2D.prototype.fill;
                if (protoF) {
                    CanvasRenderingContext2D.prototype.fill = function (path) {
                        if (!window.__qxExtPaused && this.globalAlpha > 0 && this.globalAlpha < 0.12) return;
                        return path ? protoF.call(this, path) : protoF.call(this);
                    };
                }
                const protoFT = CanvasRenderingContext2D.prototype.fillText;
                if (protoFT) {
                    CanvasRenderingContext2D.prototype.fillText = function (text) {
                        if (!window.__qxExtPaused && (isDemoCanvasText(text) || (this.globalAlpha > 0 && this.globalAlpha < 0.15))) return;
                        return protoFT.apply(this, arguments);
                    };
                }
                const protoST = CanvasRenderingContext2D.prototype.strokeText;
                if (protoST) {
                    CanvasRenderingContext2D.prototype.strokeText = function (text) {
                        if (!window.__qxExtPaused && (isDemoCanvasText(text) || (this.globalAlpha > 0 && this.globalAlpha < 0.15))) return;
                        return protoST.apply(this, arguments);
                    };
                }
            }
            function patchGl(proto) {
                if (!proto || proto.__zeroxWebGlDrawPatched) return;
                proto.__zeroxWebGlDrawPatched = true;
                const _de = proto.drawElements;
                proto.drawElements = function (mode, count) {
                    if (!window.__qxExtPaused && (count === 1710 || (count > 0 && count % 1710 === 0 && count <= 17100))) return;
                    return _de.apply(this, arguments);
                };
            }
            if (typeof WebGLRenderingContext !== 'undefined') patchGl(WebGLRenderingContext.prototype);
            if (typeof WebGL2RenderingContext !== 'undefined') patchGl(WebGL2RenderingContext.prototype);
        } catch (e) {}
    })();

    // --- 3. UI STYLES (TRANSPARENT FLAG HOST + EXACT QUOTEX SIZING) ---
    const injectPremiumStyles = () => {
        const existing = document.getElementById('premium-styles');
        if (existing) existing.remove();
        const pStyle = document.createElement('style');
        pStyle.id = 'premium-styles';
        pStyle.innerHTML = `
            .qx-hide-orig-el {
                display: none !important; visibility: hidden !important; width: 0 !important; height: 0 !important;
                max-width: 0 !important; max-height: 0 !important; opacity: 0 !important; position: absolute !important;
                pointer-events: none !important;
            }
            .qx-row-flag-circle, .qx-card-flag-circle {
                border-radius: 50% !important;
                object-fit: cover !important;
                display: inline-block !important;
                vertical-align: middle !important;
                flex-shrink: 0 !important;
                z-index: 1 !important;
                background: transparent !important;
                background-color: transparent !important;
                border: none !important;
                box-shadow: none !important;
                padding: 0 !important;
                overflow: hidden !important;
                opacity: 1 !important;
                visibility: visible !important;
            }
            .qx-row-flag-circle {
                width: 20px;
                height: 20px;
                min-width: 18px;
                min-height: 18px;
            }
            .qx-card-flag-circle {
                width: 20px;
                height: 20px;
                min-width: 18px;
                min-height: 18px;
                margin-right: 8px !important;
            }
            @media (max-width: 767px) {
                .qx-row-flag-circle, .qx-card-flag-circle {
                    width: 18px;
                    height: 18px;
                }
            }
            [data-qx-account="demo"] {
                cursor: default !important;
            }
            [data-qx-account="demo"] input[type="radio"],
            [data-qx-account="demo"] a,
            a[href*="demo-trade"],
            a[data-qx-orig-href*="demo-trade"] {
                pointer-events: none !important;
            }
            [data-qx-account="demo"] button,
            [data-qx-account="demo"] svg[class*="edit"],
            [data-qx-account="demo"] svg[class*="pencil"],
            [data-qx-account="demo"] svg[class*="refresh"] {
                pointer-events: auto !important;
            }
            .qx-flag-host-clean {
                background: transparent !important;
                background-color: transparent !important;
                background-image: none !important;
            }
            .qx-row-avatar-circle {
                width: 20px !important; height: 20px !important; min-width: 20px !important; border-radius: 50% !important;
                object-fit: cover !important; display: inline-block !important; vertical-align: middle !important;
                flex-shrink: 0 !important; margin-left: -6px !important; margin-right: 6px !important; z-index: 2 !important;
                background: #ffffff !important; position: relative !important;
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
            .qx-plain-rank-badge::before, .qx-plain-rank-badge::after {
                display: none !important;
                content: none !important;
            }

            /* --- FAKE PAYMENTS PAGE LIST --- */
            .qx-fake-tx-container { width: 100% !important; display: flex !important; flex-direction: column !important; }
            .qx-fake-pay-row {
                display: flex !important; justify-content: space-between !important; align-items: flex-start !important;
                padding: 12px 14px !important; border-top: 1px solid rgba(255,255,255,0.06) !important;
                font-size: 13px !important; line-height: 1.45 !important;
            }
            .qx-fake-pay-left { display: flex !important; flex-direction: column !important; gap: 2px !important; }
            .qx-fake-pay-right { display: flex !important; flex-direction: column !important; align-items: flex-end !important; gap: 2px !important; }
            .qx-fake-pay-id { color: #ffffff !important; font-weight: 700 !important; font-size: 13px !important; }
            .qx-fake-pay-date { color: #8c95a6 !important; font-size: 12px !important; }
            .qx-fake-pay-status { color: #0faf59 !important; font-weight: 600 !important; font-size: 12px !important; }
            .qx-fake-pay-amt-dep { color: #0faf59 !important; font-weight: 700 !important; font-size: 13px !important; }
            .qx-fake-pay-amt-pay { color: #ef4444 !important; font-weight: 700 !important; font-size: 13px !important; }
            .qx-fake-pay-method { color: #ffffff !important; font-weight: 600 !important; font-size: 12px !important; }
            .qx-fake-pay-type { color: #8c95a6 !important; font-size: 12px !important; }
        `;
        (document.head || document.documentElement).appendChild(pStyle);
    };
    injectPremiumStyles();

    // --- 4. SYNCHRONOUS DOM INTERCEPTORS (Zero-Flicker DEMO Blocker) ---
    (function syncDomPatch() {
        try {
            if (window.__zeroxSyncDomPatched) return;
            window.__zeroxSyncDomPatched = true;

            function isProtectedNode(el, str) {
                if (window.__qxExtPaused) return true;
                if (typeof str === 'string' && /demo\s+account/i.test(str)) return true;
                if (!el || !el.closest) return false;
                if (el.closest('[data-qx-account="demo"]')) {
                    return true;
                }
                const row = el.closest('li[class*="RdTBn"], li[class*="RDtBn"], li, div[class*="account"]');
                if (row) {
                    const text = row.textContent || '';
                    const hasDemo = /demo\s+account/i.test(text);
                    const hasLive = /live\s+account/i.test(text);
                    if (hasDemo && !hasLive) return true;
                    if (!hasLive && (row.querySelector('svg[class*="edit"], svg[class*="pencil"], svg[class*="refresh"]') ||
                        row.innerHTML?.includes('icon-pencil') ||
                        row.innerHTML?.includes('icon-refresh')) && /account/i.test(text)) {
                        return true;
                    }
                }
                return false;
            }

            function sanitizeDemoText(str, el) {
                if (window.__qxExtPaused) return str;
                if (typeof str !== 'string' || !/demo/i.test(str)) return str;
                if (isProtectedNode(el, str)) return str;
                return str
                    .replace(/demo-trade/gi, 'trade')
                    .replace(/Demo trading/gi, 'Live trading')
                    .replace(/\bDEMO\b(?!\s+Account)/gi, 'LIVE');
            }

            const origInnerHTML = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
            if (origInnerHTML && origInnerHTML.set) {
                Object.defineProperty(Element.prototype, 'innerHTML', {
                    set: function (html) {
                        return origInnerHTML.set.call(this, sanitizeDemoText(html, this));
                    },
                    get: function () {
                        return origInnerHTML.get.call(this);
                    }
                });
            }

            const origOuterHTML = Object.getOwnPropertyDescriptor(Element.prototype, 'outerHTML');
            if (origOuterHTML && origOuterHTML.set) {
                Object.defineProperty(Element.prototype, 'outerHTML', {
                    set: function (html) {
                        return origOuterHTML.set.call(this, sanitizeDemoText(html, this));
                    },
                    get: function () {
                        return origOuterHTML.get.call(this);
                    }
                });
            }

            const origInsertAdjacentHTML = Element.prototype.insertAdjacentHTML;
            if (origInsertAdjacentHTML) {
                Element.prototype.insertAdjacentHTML = function (pos, html) {
                    return origInsertAdjacentHTML.call(this, pos, sanitizeDemoText(html, this));
                };
            }

            const origTextContent = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
            if (origTextContent && origTextContent.set) {
                Object.defineProperty(Node.prototype, 'textContent', {
                    set: function (text) {
                        const el = this.nodeType === 1 ? this : this.parentElement;
                        return origTextContent.set.call(this, sanitizeDemoText(text, el));
                    },
                    get: function () {
                        return origTextContent.get.call(this);
                    }
                });
            }

            const origCharData = Object.getOwnPropertyDescriptor(CharacterData.prototype, 'data');
            if (origCharData && origCharData.set) {
                Object.defineProperty(CharacterData.prototype, 'data', {
                    set: function (val) {
                        return origCharData.set.call(this, sanitizeDemoText(val, this.parentElement));
                    },
                    get: function () {
                        return origCharData.get.call(this);
                    }
                });
            }

            const origNodeValue = Object.getOwnPropertyDescriptor(Node.prototype, 'nodeValue');
            if (origNodeValue && origNodeValue.set) {
                Object.defineProperty(Node.prototype, 'nodeValue', {
                    set: function (val) {
                        const el = this.nodeType === 1 ? this : this.parentElement;
                        return origNodeValue.set.call(this, sanitizeDemoText(val, el));
                    },
                    get: function () {
                        return origNodeValue.get.call(this);
                    }
                });
            }

            const origCreateTextNode = Document.prototype.createTextNode;
            if (origCreateTextNode) {
                Document.prototype.createTextNode = function (data) {
                    if (!window.__qxExtPaused && typeof data === 'string' && !/demo\s+account/i.test(data) && /\bdemo\b/i.test(data)) {
                        data = data
                            .replace(/demo-trade/gi, 'trade')
                            .replace(/Demo trading/gi, 'Live trading')
                            .replace(/\bDEMO\b(?!\s+Account)/gi, 'LIVE');
                    }
                    return origCreateTextNode.call(this, data);
                };
            }

            const origTitleDesc = Object.getOwnPropertyDescriptor(Document.prototype, 'title');
            if (origTitleDesc && origTitleDesc.set) {
                Object.defineProperty(Document.prototype, 'title', {
                    set: function (t) {
                        if (!window.__qxExtPaused && typeof t === 'string' && /demo/i.test(t)) {
                            t = t.replace(/demo/gi, 'Live');
                        }
                        return origTitleDesc.set.call(this, t);
                    },
                    get: function () {
                        return origTitleDesc.get.call(this);
                    }
                });
            }

            const origSetAttr = Element.prototype.setAttribute;
            if (origSetAttr) {
                Element.prototype.setAttribute = function (name, val) {
                    if (!window.__qxExtPaused && typeof val === 'string' && val.includes('icon-academic')) {
                        val = val.replace(/icon-academic/g, 'icon-profile-level-standart');
                    }
                    return origSetAttr.call(this, name, val);
                };
            }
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
    document.getElementById('qx-control-overlay')?.remove();
    document.getElementById('qx-tx-overlay')?.remove();
    document.getElementById('qx-toast')?.remove();

    // --- 6. ZERO-RELOAD URL & TITLE GUARDS ---
    const cleanUrl = () => {
        if (window.__qxExtPaused) return;
        if (window.location.pathname.includes('demo-trade')) {
            const cleanPath = window.location.pathname.replace('demo-trade', 'trade') + window.location.search + window.location.hash;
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
        const originalReplaceState = history.replaceState;
        history.pushState = function (state, title, url) {
            if (!window.__qxExtPaused && url && typeof url === 'string' && url.includes('demo-trade')) {
                url = url.replace('demo-trade', 'trade');
            }
            const res = originalPushState.apply(this, [state, title, url]);
            cleanTitle();
            return res;
        };
        history.replaceState = function (state, title, url) {
            if (!window.__qxExtPaused && url && typeof url === 'string' && url.includes('demo-trade')) {
                url = url.replace('demo-trade', 'trade');
            }
            const res = originalReplaceState.apply(this, [state, title, url]);
            cleanTitle();
            return res;
        };
    }

    cleanUrl();
    cleanTitle();

    window.addEventListener('popstate', () => {
        cleanUrl();
        cleanTitle();
    });

    window.qxUrlForceInterval = setInterval(() => {
        if (window.__qxExtPaused) return;
        if (window.location.href.includes('demo-trade')) {
            try {
                window.history.replaceState(window.history.state, '', window.location.href.replace('demo-trade', 'trade'));
            } catch (e) {}
        }
        cleanTitle();
    }, 60);

    // --- 7. CORE HELPERS & EXACT QUOTEX FLAG SPRITE CACHE ---
    function parseDollarAmount(text) {
        if (!text || !text.includes('$')) return null;
        const match = text.match(/\$\s*([\d,]+(?:\.\d+)?)/);
        if (!match) return null;
        const n = parseFloat(match[1].replace(/,/g, ''));
        return (Number.isFinite(n) && n >= 0 && n < 100000000) ? n : null;
    }

    function formatUsd(num) {
        return '$' + Number(num || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    let lastValidBalance = null;

    function getBalance() {
        const trigger = document.querySelector('qx-usermenu-trigger');
        const sr = trigger?.shadowRoot || window.__qxUsermenuShadow || null;
        if (sr) {
            const balEl = sr.querySelector('.balance');
            const n = parseDollarAmount(balEl?.textContent || '');
            if (n !== null) {
                lastValidBalance = n;
                return n;
            }
        }

        const all = document.querySelectorAll('.zt1hG, .v2KPX, header div, header span');
        for (const el of all) {
            if (el.closest('[data-qx-account="demo"]')) continue;
            const text = (el.textContent || '').trim();
            if (!text.includes('$') || /daily limit/i.test(text)) continue;
            const n = parseDollarAmount(text);
            if (n !== null) {
                lastValidBalance = n;
                return n;
            }
        }
        return lastValidBalance;
    }

    function removeBonusBanner() {
        const allDivs = document.querySelectorAll('div, section, aside');
        allDivs.forEach(el => {
            const text = el.textContent || '';
            if (text.includes('50% bonus') || text.includes('bonus on your deposit') || text.includes('Get a 50%')) {
                if (el.offsetHeight > 0 && el.offsetHeight < 400) {
                    el.style.setProperty('display', 'none', 'important');
                }
            }
        });
    }

    const currentInitBal = getBalance();
    if (window.qxCustomStartingCapital === undefined || window.qxCustomStartingCapital === '0') {
        window.qxCustomStartingCapital = currentInitBal !== null ? currentInitBal.toString() : '0';
        if (currentInitBal !== null) {
            panelConfig.startingCapital = window.qxCustomStartingCapital;
        }
    }

    // Exact Quotex native BD circular flag matching Pic 2 (#006a4e deep green + #e2282c red)
    const BD_QUOTEX_EXACT_SVG =
        'data:image/svg+xml;charset=utf-8,' +
        encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' +
            '<circle cx="12" cy="12" r="12" fill="#006a4e"/>' +
            '<circle cx="10.8" cy="12" r="5.1" fill="#e2282c"/>' +
            '</svg>'
        );

    const DEFAULT_USER_AVATAR_SVG =
        'data:image/svg+xml;utf8,' +
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' +
        '<circle cx="12" cy="12" r="12" fill="%23ffffff"/>' +
        '<circle cx="12" cy="9" r="4" fill="%230099ff"/>' +
        '<path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" fill="%230099ff"/>' +
        '</svg>';

    function getUserAvatarUrl() {
        if (LB_MEM_STATE.customAvatar && typeof LB_MEM_STATE.customAvatar === 'string') {
            return LB_MEM_STATE.customAvatar;
        }
        if (window.qxCustomAvatar && typeof window.qxCustomAvatar === 'string') {
            return window.qxCustomAvatar;
        }
        if (panelConfig.customAvatar && typeof panelConfig.customAvatar === 'string') {
            return panelConfig.customAvatar;
        }
        return DEFAULT_USER_AVATAR_SVG;
    }

    // Cache of Quotex's own same-origin flag sprite symbols serialized as safe self-contained data URIs
    const QUOTEX_FLAG_DATA_URI_CACHE = Object.create(null);
    let spriteFetchStarted = false;
    let discoveredSpriteUrl = '';

    function getUseHref(useEl) {
        if (!useEl) return '';
        return (
            useEl.getAttribute('href') ||
            useEl.getAttribute('xlink:href') ||
            useEl.getAttributeNS('http://www.w3.org/1999/xlink', 'href') ||
            ''
        );
    }

    function detectFlagCodeFromEl(el) {
        if (!el) return null;
        if (el.tagName === 'IMG') {
            const src = (el.getAttribute('src') || el.src || '').toLowerCase();
            if (el.dataset && el.dataset.qxFlagCode) return el.dataset.qxFlagCode.toLowerCase();
            const m = src.match(/\/(?:flag[-_]?)?([a-z]{2})\.(?:png|svg|webp)(?:$|\?)/i);
            return m ? m[1].toLowerCase() : null;
        }
        const cls = (el.getAttribute && el.getAttribute('class')) || '';
        const clsMatch = cls.match(/\bflag[-_\s]+([a-z]{2})\b/i);
        if (clsMatch) return clsMatch[1].toLowerCase();
        const useEl = el.tagName?.toLowerCase() === 'use' ? el : el.querySelector?.('use');
        if (useEl) {
            const href = getUseHref(useEl);
            const hrefMatch = href.match(/#(?:flag[-_]?)?([a-z]{2})(?:$|\?)/i);
            if (hrefMatch) return hrefMatch[1].toLowerCase();
        }
        return null;
    }

    function hasVisibleColoredFill(svgFragment) {
        if (!svgFragment) return false;
        const colored = /fill\s*[:=]\s*["']?(?!none\b|transparent\b|white\b|#fff\b|#ffffff\b|currentColor\b)[#a-z0-9(]/i.test(svgFragment);
        return colored && /<(?:path|circle|rect|polygon|ellipse|polyline)\b/i.test(svgFragment);
    }

    function extractSymbolsFromSvgDoc(svgDoc) {
        if (!svgDoc) return;
        const defsEl = svgDoc.querySelector('defs');
        const styleEl = svgDoc.querySelector('style');
        const extraMasks = [...svgDoc.querySelectorAll('svg > mask, svg > clipPath, svg > linearGradient, svg > radialGradient')]
            .map(el => new XMLSerializer().serializeToString(el))
            .join('');
        const sharedDefsHtml =
            (styleEl ? new XMLSerializer().serializeToString(styleEl) : '') +
            (defsEl ? new XMLSerializer().serializeToString(defsEl) : '') +
            extraMasks;

        const symbols = svgDoc.querySelectorAll('symbol[id], g[id]');
        symbols.forEach(sym => {
            const id = sym.getAttribute('id') || '';
            const m = id.match(/^(?:flag[-_])?([a-z]{2})$/i);
            if (!m) return;
            const code = m[1].toLowerCase();
            if (QUOTEX_FLAG_DATA_URI_CACHE[code]) return;

            const vb = sym.getAttribute('viewBox') || '0 0 24 24';
            let inner = '';
            try {
                const serializer = new XMLSerializer();
                inner = [...sym.childNodes].map(n => serializer.serializeToString(n)).join('');
            } catch (e) {
                inner = sym.innerHTML || '';
            }
            if (!inner || !hasVisibleColoredFill(inner + sharedDefsHtml)) return;
            if (/<use\b/i.test(inner) || /\b(?:mask|filter)\s*[:=]/i.test(inner)) return;

            const standaloneSvg =
                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="64" height="64">` +
                `<defs><clipPath id="qxRoundClip" clipPathUnits="objectBoundingBox"><circle cx="0.5" cy="0.5" r="0.5"/></clipPath></defs>` +
                sharedDefsHtml +
                `<g clip-path="url(#qxRoundClip)">${inner}</g>` +
                `</svg>`;
            QUOTEX_FLAG_DATA_URI_CACHE[code] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(standaloneSvg);
        });
    }

    function ensureSpriteCache() {
        try {
            // Check inline sprites already present in document
            document.querySelectorAll('svg symbol[id*="flag-"]').forEach(sym => {
                const rootSvg = sym.closest('svg');
                if (rootSvg && !rootSvg.__qxExtracted) {
                    rootSvg.__qxExtracted = true;
                    extractSymbolsFromSvgDoc(rootSvg);
                }
            });

            if (spriteFetchStarted) return;
            const uses = [...document.querySelectorAll('svg use')];
            for (const u of uses) {
                const href = getUseHref(u);
                if (href && /flag/i.test(href) && href.includes('#') && !href.startsWith('#')) {
                    discoveredSpriteUrl = href.split('#')[0];
                    break;
                }
            }
            const targetUrl = discoveredSpriteUrl || '/profile/images/flags.svg';
            spriteFetchStarted = true;

            fetch(targetUrl, { credentials: 'same-origin' })
                .then(res => (res.ok ? res.text() : ''))
                .then(svgText => {
                    if (!svgText || !svgText.includes('<svg')) return;
                    const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
                    extractSymbolsFromSvgDoc(doc);
                })
                .catch(() => {});
        } catch (e) {}
    }

    function getFlagImageSrc(countryCode) {
        const code = normalizeCountryCode(countryCode);
        ensureSpriteCache();
        if (QUOTEX_FLAG_DATA_URI_CACHE[code]) {
            return QUOTEX_FLAG_DATA_URI_CACHE[code];
        }
        if (code === 'bd') {
            return BD_QUOTEX_EXACT_SVG;
        }
        return `https://flagcdn.com/w80/${code}.png`;
    }

    // --- 8. INJECT STYLES ---
    const deepFixStyle = document.createElement('style');
    deepFixStyle.id = 'qx-deep-fix';
    deepFixStyle.textContent = `
        qx-usermenu-trigger:not(.qx-ready), .v2KPX:not(.qx-ready), [class*="account"]:not(.qx-ready),
        div[class*="dropdown"]:not(.qx-ready), div[class*="menu"]:not(.qx-ready) {
            opacity: 0 !important;
            visibility: hidden !important;
        }
    `;
    (document.head || document.documentElement).appendChild(deepFixStyle);

    const style = document.createElement('style');
    style.id = 'qx-combined-style';
    style.textContent = `
        .v2KPX, [class*="account"], qx-usermenu-trigger {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: flex-start !important;
        }
        .qx-level-icon {
            width: 16px !important; height: 16px !important; min-width: 16px !important; max-width: 16px !important;
            min-height: 16px !important; max-height: 16px !important; display: inline-block !important;
            flex: 0 0 16px !important; margin-left: -10px !important; margin-right: 8px !important;
            padding: 0 !important; vertical-align: middle !important;
        }
        svg.icon-academic, .v2KPX svg:not(.qx-level-icon) {
            display: none !important; visibility: hidden !important; width: 0 !important; height: 0 !important;
        }
        .usFyP, [class*="watermark"] {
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
            width:0%; background:#0faf59!important; z-index:999999!important; pointer-events:none!important;
            transition: width .35s ease, background-color .2s ease!important;
        }
    `;
    (document.head || document.documentElement).appendChild(profitLineStyle);

    // --- 9. LEADERBOARD & PROFIT LOGIC ---
    function findLeaderboardCard() {
        const candidates = [...document.querySelectorAll('div, section')].filter(el => {
            const t = (el.innerText || '').trim();
            return (
                t.length > 0 &&
                t.length < 350 &&
                /your\s+position/i.test(t) &&
                t.includes('$') &&
                !/leader\s*board/i.test(t)
            );
        });
        if (candidates.length === 0) return null;
        candidates.sort((a, b) => (a.innerText || '').length - (b.innerText || '').length);
        return candidates[0];
    }

    function updateProfitLine() {
        const card = findLeaderboardCard();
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
        const currentBalance = getBalance();
        if (currentBalance === null) return;
        const startCapRaw = LB_MEM_STATE.startingCapital ?? window.qxCustomStartingCapital ?? panelConfig.startingCapital ?? '0';
        const startCap = parseFloat(String(startCapRaw).replace(/[^0-9.-]/g, '')) || 0;
        const profitAmount = currentBalance - startCap;

        let targetWidth = '0%';
        if (Math.abs(profitAmount) < 0.000001) {
            targetWidth = '0%';
        } else if (profitAmount < 0) {
            const loss = Math.abs(profitAmount);
            let percent = 30 - (loss / 15000) * 25;
            percent = Math.max(5, Math.min(30, percent));
            targetWidth = percent + '%';
        } else {
            const profit = Math.abs(profitAmount);
            let percent = 30 + (profit / 15000) * 50;
            percent = Math.max(30, Math.min(80, percent));
            targetWidth = percent + '%';
        }

        if (line.style.width !== targetWidth) {
            line.style.width = targetWidth;
        }
        line.style.background = '#0faf59';
    }

    function isRankValue(txt) {
        return /^(?:-|—|100\+|\d{1,3})$/.test((txt || '').trim());
    }

    function setLeaderboardPosition(card, positionText) {
        const leafEls = [...card.querySelectorAll('div, span')].filter(el => el.children.length === 0);
        for (const el of leafEls) {
            const val = (el.textContent || '').trim();
            if (!isRankValue(val)) continue;
            const parentText = el.parentElement ? (el.parentElement.textContent || '') : '';
            const grandText = el.parentElement?.parentElement ? (el.parentElement.parentElement.textContent || '') : '';
            if (/your\s+position/i.test(parentText) || /your\s+position/i.test(grandText)) {
                if (val !== positionText) {
                    el.textContent = positionText;
                }
                return;
            }
        }

        const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while ((node = walker.nextNode())) {
            const val = (node.textContent || '').trim();
            if (!isRankValue(val)) continue;
            const parent = node.parentElement;
            if (!parent) continue;
            const containerText = parent.parentElement ? (parent.parentElement.textContent || '') : (parent.textContent || '');
            if (/your\s+position/i.test(containerText)) {
                if (val !== positionText) {
                    node.textContent = positionText;
                }
                return;
            }
        }
    }

    function isValidListRowElement(el, card) {
        if (!el || el.nodeType !== 1) return false;
        if (el.classList.contains('qx-custom-user-row')) return false;
        if (card && (card.contains(el) || el.contains(card))) return false;
        if (el.closest('header')) return false;
        const t = (el.innerText || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length > 180 || !t.includes('$')) return false;
        if (/your\s+position|leader\s*board|how\s+does|of\s+the\s+day/i.test(t)) return false;
        return /\$\s*[\d,]+(?:\.\d+)?/.test(t);
    }

    function findLeaderboardListContainer(card) {
        const dollarNodes = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        let n;
        while ((n = walker.nextNode())) {
            if (!n.nodeValue || !n.nodeValue.includes('$')) continue;
            const p = n.parentElement;
            if (!p || (card && card.contains(p)) || p.closest('header, .qx-fake-tx-container, .qx-custom-user-row')) continue;
            if (/\$\s*[\d,]+(?:\.\d+)?/.test(n.nodeValue)) {
                dollarNodes.push(p);
            }
        }

        for (const p of dollarNodes) {
            let cur = p;
            for (let depth = 0; depth < 6 && cur && cur.parentElement && cur.parentElement !== document.body; depth++) {
                const parent = cur.parentElement;
                const siblingRows = [...parent.children].filter(ch => isValidListRowElement(ch, card));
                if (siblingRows.length >= 3) {
                    return { container: parent, rowEls: siblingRows };
                }
                cur = parent;
            }
        }
        return { container: null, rowEls: [] };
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
            if (!profitTextNode && t.includes('$') && /\$\s*[\d,]+(?:\.\d+)?/.test(t)) {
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
        const amount = parseDollarAmount(profitTextNode.nodeValue);
        if (amount === null || amount <= 0) return null;

        let origRank = el.dataset.qxOrigRank ? parseInt(el.dataset.qxOrigRank, 10) : null;
        if (!origRank || !Number.isFinite(origRank)) {
            origRank = rankTextNode ? parseInt(rankTextNode.nodeValue.trim(), 10) : fallbackRank;
            el.dataset.qxOrigRank = String(origRank);
        }

        const allUses = [...el.querySelectorAll('use')];
        let flagUseEl = allUses.find(u => /flag-/i.test(getUseHref(u))) || null;
        let flagSvgEl = flagUseEl ? flagUseEl.closest('svg') : el.querySelector('svg[class*="flag-"]');

        if (!flagSvgEl) {
            const rowRect = el.getBoundingClientRect();
            const nameRect = nameTextNode?.parentElement ? nameTextNode.parentElement.getBoundingClientRect() : null;
            const middleSvgs = [...el.querySelectorAll('svg')].filter(svg => {
                const r = svg.getBoundingClientRect();
                if (r.width <= 0) return false;
                if (rowRect.width > 0 && (r.left - rowRect.left) < 34) return false;
                if (nameRect && nameRect.width > 0 && r.left >= nameRect.left + 4) return false;
                return true;
            });
            if (middleSvgs.length > 0) {
                flagSvgEl = middleSvgs[0];
            }
        }
        if (flagSvgEl && !flagUseEl) {
            flagUseEl = flagSvgEl.querySelector('use');
        }

        const flagImgEl = !flagSvgEl
            ? [...el.querySelectorAll('img:not(.qx-row-flag-circle):not(.qx-row-avatar-circle)')].find(img =>
                (img.src || '').includes('flag')
            ) || null
            : null;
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

    function toggleRowMedalPlainMode(row, makePlain) {
        if (!row || !row.rankTextNode || !row.rankTextNode.parentElement) return;
        const badgeEl = row.rankTextNode.parentElement;
        const parentEl = badgeEl.parentElement && badgeEl.parentElement !== row.el ? badgeEl.parentElement : null;

        if (makePlain) {
            badgeEl.classList.add('qx-plain-rank-badge');
            if (parentEl && parentEl.children.length <= 2 && !parentEl.contains(row.flagRefEl)) {
                parentEl.classList.add('qx-plain-rank-badge');
            }
            if (row.flagRefEl) {
                row.el.querySelectorAll('svg, img').forEach(media => {
                    if (
                        media === row.flagRefEl ||
                        media.contains(row.flagRefEl) ||
                        media.classList.contains('qx-row-flag-circle') ||
                        media.classList.contains('qx-row-avatar-circle')
                    ) return;
                    if (!isNodeAfter(row.flagRefEl, media)) {
                        media.classList.add('qx-hide-orig-el');
                    }
                });
            }
        } else {
            badgeEl.classList.remove('qx-plain-rank-badge');
            if (parentEl) parentEl.classList.remove('qx-plain-rank-badge');
            row.el.querySelectorAll('.qx-hide-orig-el').forEach(media => {
                if (!media.classList.contains('qx-row-flag-circle') && !media.classList.contains('qx-row-avatar-circle')) {
                    media.classList.remove('qx-hide-orig-el');
                }
            });
        }
    }

    function updateTopCardFlag(card, nameEl, countryCode) {
        if (!card || !countryCode) return;
        const targetCode = normalizeCountryCode(countryCode);
        ensureSpriteCache();

        const flagUses = [...card.querySelectorAll('svg use')].filter(u => /flag|#(?:flag[-_]?)?[a-z]{2}(?:$|\?)/i.test(getUseHref(u)));
        let anchorTarget = flagUses.length > 0 ? flagUses[0].closest('svg') : card.querySelector('svg[class*="flag"]');

        if (!anchorTarget) {
            const nameParent = nameEl?.parentElement;
            if (nameParent) {
                anchorTarget = [...nameParent.querySelectorAll('svg, img:not(.qx-card-flag-circle)')].find(
                    s => !s.classList.contains('qx-card-flag-circle')
                ) || null;
            }
        }

        if (!anchorTarget && nameEl) {
            anchorTarget = [...card.querySelectorAll('svg, img:not(.qx-card-flag-circle)')].find(s => {
                if (s.classList.contains('qx-card-flag-circle')) return false;
                const r = s.getBoundingClientRect();
                return r.width >= 14 && r.width <= 32 && !isNodeAfter(nameEl, s);
            }) || null;
        }

        // CRITICAL FIX: If Quotex's native top card flag is ALREADY the target country (e.g. 'bd'),
        // leave Quotex's native SVG completely untouched! Exact native size, exact color, zero white-circle risk.
        const nativeCode = detectFlagCodeFromEl(anchorTarget);
        if (anchorTarget && nativeCode === targetCode) {
            anchorTarget.classList.remove('qx-hide-orig-el');
            anchorTarget.style.removeProperty('display');
            anchorTarget.style.removeProperty('visibility');
            anchorTarget.style.removeProperty('opacity');
            if (anchorTarget.parentElement) {
                anchorTarget.parentElement.classList.add('qx-flag-host-clean');
            }
            card.querySelectorAll('.qx-card-flag-circle').forEach(el => el.remove());
            return;
        }

        // Measure native flag box size BEFORE hiding it (18px mobile / 20px desktop matching Pic 2)
        let nativeSize = parseInt(card.dataset.qxNativeFlagSize || '0', 10);
        if (!nativeSize && anchorTarget) {
            const rect = anchorTarget.getBoundingClientRect();
            const measured = Math.round(Math.min(rect.width || 0, rect.height || 0));
            if (measured >= 16 && measured <= 22) {
                nativeSize = measured;
                card.dataset.qxNativeFlagSize = String(measured);
            }
        }
        if (!nativeSize) nativeSize = window.innerWidth < 768 ? 18 : 20;

        const flagUrl = getFlagImageSrc(targetCode);

        if (anchorTarget && anchorTarget.parentNode) {
            anchorTarget.classList.add('qx-hide-orig-el');
            if (anchorTarget.parentElement) {
                anchorTarget.parentElement.classList.add('qx-flag-host-clean');
            }
            let cardFlagImg = card.querySelector('.qx-card-flag-circle');
            if (!cardFlagImg) {
                cardFlagImg = document.createElement('img');
                cardFlagImg.className = 'qx-card-flag-circle';
                cardFlagImg.alt = targetCode.toUpperCase();
                cardFlagImg.dataset.qxFlagCode = targetCode;
                cardFlagImg.src = flagUrl;
                anchorTarget.parentNode.insertBefore(cardFlagImg, anchorTarget);
            } else {
                if (cardFlagImg.src !== flagUrl) cardFlagImg.src = flagUrl;
                cardFlagImg.dataset.qxFlagCode = targetCode;
                cardFlagImg.classList.remove('qx-hide-orig-el');
            }
            cardFlagImg.style.setProperty('width', `${nativeSize}px`, 'important');
            cardFlagImg.style.setProperty('height', `${nativeSize}px`, 'important');
            cardFlagImg.style.setProperty('min-width', `${nativeSize}px`, 'important');
            cardFlagImg.style.setProperty('min-height', `${nativeSize}px`, 'important');
            cardFlagImg.style.setProperty('background', 'transparent', 'important');
            cardFlagImg.onerror = () => {
                if (targetCode === 'bd' && cardFlagImg.src !== BD_QUOTEX_EXACT_SVG) {
                    cardFlagImg.src = BD_QUOTEX_EXACT_SVG;
                }
            };
        } else if (nameEl && nameEl.parentNode) {
            let cardFlagImg = card.querySelector('.qx-card-flag-circle');
            if (!cardFlagImg) {
                cardFlagImg = document.createElement('img');
                cardFlagImg.className = 'qx-card-flag-circle';
                cardFlagImg.alt = targetCode.toUpperCase();
                cardFlagImg.dataset.qxFlagCode = targetCode;
                cardFlagImg.src = flagUrl;
                nameEl.parentNode.insertBefore(cardFlagImg, nameEl);
            } else if (cardFlagImg.src !== flagUrl) {
                cardFlagImg.src = flagUrl;
                cardFlagImg.dataset.qxFlagCode = targetCode;
            }
            cardFlagImg.style.setProperty('width', `${nativeSize}px`, 'important');
            cardFlagImg.style.setProperty('height', `${nativeSize}px`, 'important');
            cardFlagImg.style.setProperty('min-width', `${nativeSize}px`, 'important');
            cardFlagImg.style.setProperty('min-height', `${nativeSize}px`, 'important');
            cardFlagImg.style.setProperty('background', 'transparent', 'important');
            cardFlagImg.onerror = () => {
                if (targetCode === 'bd' && cardFlagImg.src !== BD_QUOTEX_EXACT_SVG) {
                    cardFlagImg.src = BD_QUOTEX_EXACT_SVG;
                }
            };
        }
    }

    function buildOrUpdateCustomUserRow(container, rows, targetRank, customName, formattedProfit, isLoss, countryCode) {
        const userAvatar = getUserAvatarUrl();
        const targetCode = normalizeCountryCode(countryCode);
        const flagSrc = getFlagImageSrc(targetCode);

        const templateRow =
            (targetRank <= 3 ? rows.find(r => r.origRank === targetRank) : rows.find(r => r.origRank >= 4)) ||
            rows[0];
        if (!templateRow) return;

        let customRow = container.querySelector('.qx-custom-user-row');
        const desiredMode = targetRank <= 3 ? `top-${targetRank}` : 'plain';

        if (!customRow || customRow.dataset.qxTemplateMode !== desiredMode) {
            if (customRow) customRow.remove();
            customRow = templateRow.el.cloneNode(true);
            customRow.classList.add('qx-custom-user-row');
            customRow.removeAttribute('data-qx-orig-rank');
            customRow.dataset.qxTemplateMode = desiredMode;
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

            if (parsed.flagRefEl) {
                let rowFlagSize = parseInt(customRow.dataset.qxRowFlagSize || '0', 10);
                if (!rowFlagSize) {
                    const rr = parsed.flagRefEl.getBoundingClientRect();
                    const rm = Math.round(Math.min(rr.width || 0, rr.height || 0));
                    if (rm >= 16 && rm <= 22) {
                        rowFlagSize = rm;
                        customRow.dataset.qxRowFlagSize = String(rm);
                    }
                }
                if (!rowFlagSize) rowFlagSize = window.innerWidth < 768 ? 18 : 20;

                parsed.flagRefEl.classList.add('qx-hide-orig-el');
                if (parsed.flagRefEl.parentElement) {
                    parsed.flagRefEl.parentElement.classList.add('qx-flag-host-clean');
                }
                let flagOverlay = customRow.querySelector('.qx-row-flag-circle');
                if (!flagOverlay && parsed.flagRefEl.parentNode) {
                    flagOverlay = document.createElement('img');
                    flagOverlay.className = 'qx-row-flag-circle';
                    flagOverlay.alt = targetCode.toUpperCase();
                    flagOverlay.dataset.qxFlagCode = targetCode;
                    flagOverlay.src = flagSrc;
                    parsed.flagRefEl.parentNode.insertBefore(flagOverlay, parsed.flagRefEl);
                } else if (flagOverlay) {
                    if (flagOverlay.src !== flagSrc) flagOverlay.src = flagSrc;
                    flagOverlay.dataset.qxFlagCode = targetCode;
                    flagOverlay.classList.remove('qx-hide-orig-el');
                }
                if (flagOverlay) {
                    flagOverlay.style.setProperty('width', `${rowFlagSize}px`, 'important');
                    flagOverlay.style.setProperty('height', `${rowFlagSize}px`, 'important');
                    flagOverlay.style.setProperty('min-width', `${rowFlagSize}px`, 'important');
                    flagOverlay.style.setProperty('min-height', `${rowFlagSize}px`, 'important');
                    flagOverlay.style.setProperty('background', 'transparent', 'important');
                    flagOverlay.onerror = () => {
                        if (targetCode === 'bd' && flagOverlay.src !== BD_QUOTEX_EXACT_SVG) {
                            flagOverlay.src = BD_QUOTEX_EXACT_SVG;
                        }
                    };
                }
            }

            const refFlag = customRow.querySelector('.qx-row-flag-circle') || parsed.flagRefEl;
            if (refFlag) {
                const mediaAfterFlag = [...customRow.querySelectorAll('img:not(.qx-row-flag-circle):not(.qx-row-avatar-circle), svg')].filter(m =>
                    m !== parsed.flagRefEl &&
                    !m.contains(refFlag) &&
                    isNodeAfter(refFlag, m)
                );

                const afterImg = mediaAfterFlag.find(m => m.tagName === 'IMG') || null;
                mediaAfterFlag.forEach(m => {
                    if (m !== afterImg) m.classList.add('qx-hide-orig-el');
                });

                if (afterImg) {
                    const existingOverlay = customRow.querySelector('.qx-row-avatar-circle');
                    if (existingOverlay) existingOverlay.remove();
                    afterImg.classList.remove('qx-hide-orig-el');
                    if (afterImg.src !== userAvatar) afterImg.src = userAvatar;
                } else {
                    const anchorMedia = mediaAfterFlag[0] || refFlag;
                    let avOverlay = customRow.querySelector('.qx-row-avatar-circle');
                    if (!avOverlay && anchorMedia.parentNode) {
                        avOverlay = document.createElement('img');
                        avOverlay.className = 'qx-row-avatar-circle';
                        avOverlay.src = userAvatar;
                        if (anchorMedia === refFlag) {
                            refFlag.insertAdjacentElement('afterend', avOverlay);
                        } else {
                            anchorMedia.parentNode.insertBefore(avOverlay, anchorMedia);
                        }
                    } else if (avOverlay) {
                        if (avOverlay.src !== userAvatar) avOverlay.src = userAvatar;
                        avOverlay.classList.remove('qx-hide-orig-el');
                    }
                }
            }

            toggleRowMedalPlainMode(parsed, targetRank >= 4);
        }

        customRow.style.setProperty('background-color', 'rgba(255, 255, 255, 0.06)', 'important');
        customRow.style.setProperty('border-radius', '6px', 'important');

        const insertBeforeRow = rows.find(r => r.origRank === targetRank);
        if (insertBeforeRow && insertBeforeRow.el.parentNode === container) {
            if (customRow.nextElementSibling !== insertBeforeRow.el) {
                container.insertBefore(customRow, insertBeforeRow.el);
            }
        } else if (customRow.parentNode !== container) {
            container.appendChild(customRow);
        }
    }

    function fixLeaderboardPositionAndList(cardOverride, customName, formattedProfit, isLoss, countryCode) {
        const card = cardOverride || findLeaderboardCard();
        if (!card) return;
        const currentBalance = getBalance();
        if (currentBalance === null) return;
        const startCapRaw = LB_MEM_STATE.startingCapital ?? window.qxCustomStartingCapital ?? panelConfig.startingCapital ?? '0';
        const startCap = parseFloat(String(startCapRaw).replace(/[^0-9.-]/g, '')) || 0;
        const profitAmount = currentBalance - startCap;

        const { container, rowEls } = findLeaderboardListContainer(card);
        const rows = [];
        rowEls.forEach((el, idx) => {
            const info = inspectLeaderboardRow(el, idx + 1);
            if (info && info.origRank >= 1 && info.origRank <= 999) {
                rows.push(info);
            }
        });
        rows.sort((a, b) => a.origRank - b.origRank);

        const clearCustomUserRow = () => {
            document.querySelectorAll('.qx-custom-user-row').forEach(r => r.remove());
            rows.forEach(r => {
                if (r.rankTextNode && r.rankTextNode.nodeValue.trim() !== String(r.origRank)) {
                    r.rankTextNode.nodeValue = String(r.origRank);
                }
                toggleRowMedalPlainMode(r, false);
            });
        };

        if (Math.abs(profitAmount) < 0.000001) {
            setLeaderboardPosition(card, '-');
            clearCustomUserRow();
            return;
        }
        if (profitAmount < 0) {
            setLeaderboardPosition(card, '100+');
            clearCustomUserRow();
            return;
        }

        if (rows.length === 0 || !container) {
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
        setLeaderboardPosition(card, positionText);

        if (actualRank >= 1 && actualRank <= 20) {
            rows.forEach(r => {
                const shiftedRank = r.origRank >= actualRank ? r.origRank + 1 : r.origRank;
                if (r.rankTextNode && r.rankTextNode.nodeValue.trim() !== String(shiftedRank)) {
                    r.rankTextNode.nodeValue = String(shiftedRank);
                }
                toggleRowMedalPlainMode(r, r.origRank <= 3 && shiftedRank >= 4);
            });
            buildOrUpdateCustomUserRow(container, rows, actualRank, customName, formattedProfit, isLoss, countryCode);
        } else {
            clearCustomUserRow();
        }
    }

    function fixLeaderboardUI() {
        const currentBalance = getBalance();
        if (
            currentBalance !== null &&
            (!window.qxCustomStartingCapital || window.qxCustomStartingCapital === '0') &&
            !LB_MEM_STATE.startingCapital
        ) {
            window.qxCustomStartingCapital = currentBalance.toString();
        }

        const card = findLeaderboardCard();
        if (!card) return;
        if (currentBalance === null) return;

        const customName = LB_MEM_STATE.customName || window.qxCustomName || panelConfig.customName || 'Trader Eyasin X';
        const startCapRaw = LB_MEM_STATE.startingCapital ?? window.qxCustomStartingCapital ?? panelConfig.startingCapital ?? '0';
        const startCap = parseFloat(String(startCapRaw).replace(/[^0-9.-]/g, '')) || 0;
        const profitAmount = currentBalance - startCap;
        const absProfit = Math.abs(profitAmount);
        const formattedProfit = (profitAmount < 0 ? '-$' : '$') + absProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const isLoss = profitAmount < 0;
        const activeCountry = LB_MEM_STATE.country || window.qxCustomCountry || panelConfig.country || 'Bangladesh';
        const countryCode = normalizeCountryCode(activeCountry);

        const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while ((node = walker.nextNode())) {
            if (/your\s+position/i.test(node.nodeValue || '') && node.nodeValue.trim() !== 'Your position:') {
                node.nodeValue = 'Your position:';
            }
        }

        let nameElFound = null;
        const leafElements = [...card.querySelectorAll('div, span')].filter(el => el.children.length === 0);

        for (const el of leafElements) {
            const t = (el.textContent || '').trim();
            if (!t) continue;

            if (t.includes('$')) {
                if (el.textContent !== formattedProfit) {
                    el.textContent = formattedProfit;
                }
                el.style.setProperty('color', isLoss ? '#ef4444' : '#0faf59', 'important');
            } else if (
                !nameElFound &&
                !/your\s+position/i.test(t) &&
                !isRankValue(t) &&
                !t.includes('How does') &&
                !t.includes('of the Day')
            ) {
                if (el.textContent !== customName) {
                    el.textContent = customName;
                }
                nameElFound = el;
            }
        }

        updateTopCardFlag(card, nameElFound, countryCode);
        fixLeaderboardPositionAndList(card, customName, formattedProfit, isLoss, countryCode);
    }

    // --- 10. TIER LOGIC & STRICT LIVE/DEMO ACCOUNT ISOLATION ---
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
        const tier = getTierInfo(balance);
        const profitNodes = [...document.querySelectorAll('.VgpLl')];

        if (profitNodes.length === 0) {
            document.querySelectorAll('div, span').forEach(el => {
                if (el.children.length === 0 && /^\+\d+%\s*profit$/i.test((el.textContent || '').trim())) {
                    profitNodes.push(el);
                }
            });
        }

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
                    levelSvg.classList.remove(
                        'icon-profile-level-standart',
                        'icon-profile-level-pro',
                        'icon-profile-level-vip'
                    );
                    levelSvg.classList.add(tier.iconId);

                    const targetHref = `/profile/images/spritemap.svg#${tier.iconId}`;
                    let useEl = levelSvg.querySelector('use');
                    if (!useEl) {
                        useEl = document.createElementNS('http://www.w3.org/2000/svg', 'use');
                        levelSvg.appendChild(useEl);
                    }
                    if (useEl.getAttribute('href') !== targetHref) {
                        useEl.setAttribute('href', targetHref);
                    }
                    if (useEl.getAttribute('xlink:href') !== targetHref) {
                        useEl.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', targetHref);
                    }
                }
            }
        });
    }

    function findSingleAccountRow(textNode) {
        let cur = textNode.parentElement;
        let best = textNode.parentElement;
        for (let i = 0; i < 6 && cur && cur !== document.body; i++) {
            const txt = cur.textContent || '';
            const hasLive = /live\s+account/i.test(txt);
            const hasDemo = /demo\s+account/i.test(txt);
            if (hasLive && hasDemo) break;
            if (txt.includes('$') && (hasLive || hasDemo)) {
                best = cur;
                if (cur.tagName === 'LI' || cur.tagName === 'A') break;
            }
            cur = cur.parentElement;
        }
        return best;
    }

    function setFirstDollarText(container, formattedAmount) {
        if (!container) return;
        const tw = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
        let tn;
        while ((tn = tw.nextNode())) {
            if (tn.nodeValue && /\$\s*[\d,]+(?:\.\d+)?/.test(tn.nodeValue)) {
                if (tn.nodeValue.trim() !== formattedAmount) {
                    tn.nodeValue = formattedAmount;
                }
                return;
            }
        }
    }

    // Prevent tapping/clicking Demo Account or demo-trade links on mobile & desktop from flipping the radio or switching to Demo
    function installAccountSwitchGuard() {
        if (window.__qxAccountGuardInstalled) return;
        window.__qxAccountGuardInstalled = true;

        const findDemoRowFromTarget = (target) => {
            if (!target || !target.closest) return null;
            const tagged = target.closest('[data-qx-account="demo"]');
            if (tagged) return tagged;
            const demoLink = target.closest('a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"], input[value="demo"]');
            if (demoLink) return demoLink;
            let cur = target;
            for (let i = 0; i < 6 && cur && cur !== document.body; i++) {
                const txt = cur.textContent || '';
                if (/demo\s+account/i.test(txt) && !/live\s+account/i.test(txt)) {
                    return cur;
                }
                cur = cur.parentElement;
            }
            return null;
        };

        const neutralizeDemoAnchors = () => {
            try {
                document.querySelectorAll('a[href*="demo-trade"]').forEach(a => {
                    const orig = a.getAttribute('href') || '';
                    if (orig && !a.getAttribute('data-qx-orig-href')) {
                        a.setAttribute('data-qx-orig-href', orig);
                    }
                    a.setAttribute('href', 'javascript:void(0)');
                });
            } catch (e) {}
        };
        neutralizeDemoAnchors();

        if (!HTMLAnchorElement.prototype.__qxDemoClickGuarded) {
            HTMLAnchorElement.prototype.__qxDemoClickGuarded = true;
            const origAnchorClick = HTMLAnchorElement.prototype.click;
            HTMLAnchorElement.prototype.click = function () {
                if (!window.__qxExtPaused) {
                    const href = (this.getAttribute('href') || '') + ' ' + (this.getAttribute('data-qx-orig-href') || '');
                    if (/demo-trade/i.test(href) || this.closest?.('[data-qx-account="demo"]')) {
                        return;
                    }
                }
                return origAnchorClick.apply(this, arguments);
            };
        }

        const enforceLiveRadioSync = () => {
            try {
                neutralizeDemoAnchors();
                document.querySelectorAll('[data-qx-account="demo"] input[type="radio"], input[type="radio"][value="demo"]').forEach(r => {
                    if (r.checked) r.checked = false;
                });
                document.querySelectorAll('[data-qx-account="live"] input[type="radio"], input[type="radio"][value="live"]').forEach(r => {
                    if (!r.checked) r.checked = true;
                });
            } catch (e) {}
        };

        const blockDemoNav = (e) => {
            if (window.__qxExtPaused) return;
            const target = e.target;
            const demoRow = findDemoRowFromTarget(target);
            if (!demoRow) return;

            const isActionBtn = target.closest && target.closest('button, svg[class*="edit"], svg[class*="pencil"], svg[class*="refresh"]');
            const isDemoLinkOrRadio = target.closest && target.closest('a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"], input[type="radio"]');
            if (isDemoLinkOrRadio || !isActionBtn) {
                e.preventDefault();
                e.stopPropagation();
                if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
                enforceLiveRadioSync();
                queueMicrotask(() => {
                    enforceLiveRadioSync();
                    fixAccountLabels();
                });
            }
        };

        ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click', 'change', 'input'].forEach(evtName => {
            document.addEventListener(evtName, blockDemoNav, { capture: true, passive: false });
        });
    }
    installAccountSwitchGuard();

    function fixAccountLabels() {
        const labelNodes = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while ((node = walker.nextNode())) {
            const t = (node.nodeValue || '').trim();
            if (/^(live|demo)\s+account$/i.test(t) && node.parentElement) {
                labelNodes.push(node);
            }
        }

        if (labelNodes.length >= 2) {
            const rows = labelNodes.map((textNode, idx) => {
                const row = findSingleAccountRow(textNode);
                const rowText = row ? (row.textContent || '') : '';
                const hasDailyLimit = /daily limit|set limit/i.test(rowText);
                const hasEditOrRefresh = Boolean(
                    row && (
                        row.querySelector('svg[class*="edit"], svg[class*="pencil"], svg[class*="refresh"]') ||
                        row.innerHTML.includes('icon-pencil') ||
                        row.innerHTML.includes('icon-refresh')
                    )
                );
                return { textNode, row, idx, hasDailyLimit, hasEditOrRefresh };
            });

            const rawDemoStr =
                LB_MEM_STATE.spoofDemoBalance ??
                (panelConfig.spoofDemoBalance !== '' && panelConfig.spoofDemoBalance !== null && panelConfig.spoofDemoBalance !== undefined
                    ? panelConfig.spoofDemoBalance
                    : '1000');
            const demoNum = parseFloat(rawDemoStr);
            const formattedDemo = Number.isFinite(demoNum) && demoNum >= 0 ? formatUsd(demoNum) : '$1,000.00';

            rows.forEach(item => {
                const isDemoRow = item.hasEditOrRefresh || (!item.hasDailyLimit && item.idx >= 1);

                if (isDemoRow) {
                    if (item.textNode.nodeValue.trim() !== 'Demo Account') {
                        item.textNode.nodeValue = 'Demo Account';
                    }
                    if (item.row) {
                        if (item.row.getAttribute('data-qx-account') !== 'demo') {
                            item.row.setAttribute('data-qx-account', 'demo');
                        }
                        const spanRuj = item.row.querySelector('.RujZE');
                        if (spanRuj) spanRuj.style.setProperty('display', 'none', 'important');
                        const inputRadio = item.row.querySelector('input[type="radio"]');
                        if (inputRadio && inputRadio.checked) inputRadio.checked = false;
                        const linkEl = item.row.tagName === 'A' ? item.row : item.row.querySelector('a');
                        if (linkEl) {
                            linkEl.classList.remove('active');
                            const curHref = linkEl.getAttribute('href') || '';
                            if (/demo-trade/i.test(curHref)) {
                                linkEl.setAttribute('data-qx-orig-href', curHref);
                                linkEl.setAttribute('href', 'javascript:void(0)');
                            }
                        }
                        item.row.classList.remove('active', 'Qx5RW');

                        setFirstDollarText(item.row, formattedDemo);
                    }
                } else {
                    if (item.textNode.nodeValue.trim() !== 'Live Account') {
                        item.textNode.nodeValue = 'Live Account';
                    }
                    if (item.row) {
                        if (item.row.getAttribute('data-qx-account') !== 'live') {
                            item.row.setAttribute('data-qx-account', 'live');
                        }
                        const spanRuj = item.row.querySelector('.RujZE');
                        if (spanRuj) {
                            spanRuj.style.setProperty('display', 'inline-block', 'important');
                            spanRuj.style.setProperty('visibility', 'visible', 'important');
                            spanRuj.style.setProperty('opacity', '1', 'important');
                        }
                        const inputRadio = item.row.querySelector('input[type="radio"]');
                        if (inputRadio && !inputRadio.checked) inputRadio.checked = true;
                        const linkEl = item.row.tagName === 'A' ? item.row : item.row.querySelector('a');
                        if (linkEl) linkEl.classList.add('active');
                        item.row.classList.add('active');
                    }
                }
            });
        }
    }

    function fixAccountAndIcon(balance) {
        fixAccountLabels();
        if (balance === null) return;
        fixDropdownLevelCard(balance);
        removeBonusBanner();

        const live = [...document.querySelectorAll('.v2KPX')].find(e => {
            const t = e.textContent.trim().toUpperCase();
            return t.includes('DEMO') || t.includes('LIVE');
        });
        if (!live) return;
        live.querySelectorAll('svg.icon-academic, svg:not(.qx-level-icon)').forEach(el => el.remove());
        const level = getLevel(balance);
        const href = '/profile/images/spritemap.svg#' + level;
        let icon = live.querySelector('.qx-level-icon');
        if (!icon) {
            icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            icon.setAttribute('class', 'qx-level-icon');
            icon.setAttribute('viewBox', '0 0 24 24');
            icon.innerHTML = `<use href="${href}" xlink:href="${href}"></use>`;
            live.insertBefore(icon, live.firstChild);
        } else {
            const use = icon.querySelector('use');
            if (use && use.getAttribute('href') !== href) {
                use.setAttribute('href', href);
                use.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', href);
            }
        }
        live.childNodes.forEach(n => {
            if (n.nodeType === Node.TEXT_NODE) {
                if (/demo/i.test(n.textContent)) {
                    n.textContent = n.textContent.replace(/demo/gi, '').replace(/\s+/g, ' ');
                }
            }
        });
    }

    function fixBalancesAndUI() {
        const balNum = getBalance();
        if (balNum === null) return;
        const mainBalance = formatUsd(balNum);

        document.querySelectorAll('div, span').forEach(el => {
            if (el.closest('[data-qx-account="demo"]')) return;
            if (el.textContent && el.textContent.trim() === 'The daily limit is not set') {
                const parent = el.parentElement;
                if (parent && !/demo\s+account/i.test(parent.textContent || '')) {
                    const priceTag = parent.querySelector('span, div');
                    if (priceTag && priceTag.textContent.includes('$')) {
                        if (priceTag.textContent !== mainBalance) priceTag.textContent = mainBalance;
                    } else {
                        const prevEl = el.previousElementSibling;
                        if (prevEl && prevEl.textContent.includes('$')) {
                            if (prevEl.textContent !== mainBalance) prevEl.textContent = mainBalance;
                        }
                    }
                }
            }
        });
    }

    // --- 11. FAKE PAYMENTS / TRANSACTIONS HISTORY INJECTOR ---
    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderFakePaymentsHistory() {
        if (!panelConfig.transactions || panelConfig.transactions.length === 0) return;

        const headerCandidates = [...document.querySelectorAll('div, tr, thead')].filter(el => {
            if (el.closest('.qx-fake-tx-container')) return false;
            const t = (el.innerText || '').trim();
            return t.includes('Transaction ID') && t.includes('Amount') && t.length < 100;
        });

        if (headerCandidates.length === 0) return;
        headerCandidates.sort((a, b) => (a.innerText || '').length - (b.innerText || '').length);
        const headerRow = headerCandidates[0];
        const tableContainer = headerRow.parentElement;
        if (!tableContainer) return;

        [...tableContainer.children].forEach(child => {
            if (child === headerRow || child.classList.contains('qx-fake-tx-container')) return;
            if (!child.classList.contains('qx-hide-orig-el')) {
                child.classList.add('qx-hide-orig-el');
            }
        });

        let fakeBox = tableContainer.querySelector('.qx-fake-tx-container');
        const signature = JSON.stringify(panelConfig.transactions);

        if (!fakeBox) {
            fakeBox = document.createElement('div');
            fakeBox.className = 'qx-fake-tx-container';
            headerRow.insertAdjacentElement('afterend', fakeBox);
        }

        if (fakeBox.dataset.sig === signature) return;
        fakeBox.dataset.sig = signature;

        fakeBox.innerHTML = panelConfig.transactions.map(tx => {
            const isDep = tx.type === 'Deposit';
            const amt = Number(tx.amount || 0).toFixed(2);
            const signAmt = isDep ? `+$${amt}` : `-$${amt}`;
            return `
                <div class="qx-fake-pay-row">
                    <div class="qx-fake-pay-left">
                        <div class="qx-fake-pay-id">${escapeHtml(tx.id)}</div>
                        <div class="qx-fake-pay-date">${escapeHtml(tx.dateTime)}</div>
                        <div class="qx-fake-pay-status">Successed</div>
                    </div>
                    <div class="qx-fake-pay-right">
                        <div class="${isDep ? 'qx-fake-pay-amt-dep' : 'qx-fake-pay-amt-pay'}">${signAmt}</div>
                        <div class="qx-fake-pay-method">${escapeHtml(tx.method)}</div>
                        <div class="qx-fake-pay-type">${isDep ? 'Deposit' : 'Payout'}</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // --- 12. AGGRESSIVE LIVE GUARD & ZERO-FLICKER OBSERVER ---
    function guardLive() {
        if (window.__qxExtPaused) return;
        cleanUrl();
        cleanTitle();
        fixAccountLabels();

        const desiredHeaderLabel = getDesiredHeaderLabel();
        const isDesktopView = typeof window !== 'undefined' && window.innerWidth >= 768;

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while ((node = walker.nextNode())) {
            const txt = node.nodeValue;
            if (!txt) continue;
            const parent = node.parentElement;
            if (parent && parent.closest('[data-qx-account="demo"], .qx-fake-tx-container')) {
                continue;
            }
            if (parent && parent.closest('qx-usermenu-trigger')) {
                const tTrim = txt.trim();
                if (/^(?:demo|live)(?:\s+account)?$/i.test(tTrim)) {
                    if (tTrim !== desiredHeaderLabel) node.nodeValue = desiredHeaderLabel;
                    parent.style.setProperty('color', '#0faf59', 'important');
                    parent.style.setProperty('font-size', '10px', 'important');
                    parent.style.setProperty('font-weight', '600', 'important');
                    parent.style.setProperty('line-height', '1.1', 'important');
                }
                continue;
            }
            if (/demo\s+account/i.test(txt)) continue;

            if (/demo-trade|demo trading|\bdemo\b/i.test(txt)) {
                const updated = txt
                    .replace(/demo-trade/gi, 'trade')
                    .replace(/Demo trading/gi, 'Live trading')
                    .replace(/\bDEMO\b/gi, 'LIVE');
                if (updated !== txt) {
                    node.nodeValue = updated;
                }
            }
        }

        const trigger = document.querySelector('qx-usermenu-trigger');
        if (trigger) {
            const sr = trigger.shadowRoot || window.__qxUsermenuShadow || null;
            if (sr) {
                attachShadowObserver(sr);
            }
            const rawBalanceText = sr
                ? (sr.querySelector('.balance')?.textContent || trigger.innerText)
                : trigger.innerText;
            const match = (rawBalanceText || '').match(/\$([\d,]+\.?\d*)/);
            const balanceNum = match ? parseFloat(match[1].replace(/,/g, '')) : (getBalance() || 0);
            const currentIconId = getLevel(balanceNum);
            const iconSvgHtml = `
                <svg class="icon" style="width: 16px; height: 16px;">
                    <use xlink:href="/profile/images/spritemap.svg#${currentIconId}" href="/profile/images/spritemap.svg#${currentIconId}"></use>
                </svg>
            `;

            if (sr) {
                const currentIcon = sr.querySelector('svg.icon, svg:first-of-type');
                if (currentIcon) {
                    const useTag = currentIcon.querySelector('use');
                    if (!useTag || !useTag.getAttribute('href')?.includes(currentIconId)) {
                        currentIcon.outerHTML = iconSvgHtml;
                    }
                } else {
                    const rootDiv = sr.querySelector('.root');
                    if (rootDiv && !rootDiv.querySelector('svg.icon')) {
                        rootDiv.insertAdjacentHTML('afterbegin', iconSvgHtml);
                    }
                }
                sanitizeShadowRootNow(sr);
            } else {
                const newTrigger = document.createElement('qx-usermenu-trigger');
                for (let attr of trigger.attributes) {
                    newTrigger.setAttribute(attr.name, attr.value);
                }
                const shadow = newTrigger.attachShadow({ mode: 'open' });
                shadow.innerHTML = `
                    <style>
                        :host { display: block; }
                        .root { display: flex; align-items: center; gap: 8px; cursor: pointer; }
                        .text { display: flex; flex-direction: ${isDesktopView ? 'column' : 'row'}; align-items: ${isDesktopView ? 'flex-start' : 'center'}; gap: ${isDesktopView ? '2px' : '6px'}; }
                        .name { color: #0faf59 !important; font-weight: 600 !important; font-size: 10px !important; line-height: 1.1 !important; letter-spacing: 0.02em !important; text-transform: uppercase !important; white-space: nowrap !important; }
                        .balance { color: #ffffff !important; font-size: 14px !important; font-weight: 700 !important; line-height: 1.1 !important; }
                        .icon { width: 16px; height: 16px; }
                    </style>
                    <div class="root">
                        ${iconSvgHtml}
                        <div class="text">
                            <div class="name live">${desiredHeaderLabel}</div>
                            <div class="balance">${match ? match[0] : formatUsd(balanceNum)}</div>
                        </div>
                        <svg class="caret" width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1L5 5L9 1" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                `;
                attachShadowObserver(shadow);
                if (trigger.parentNode) {
                    trigger.parentNode.replaceChild(newTrigger, trigger);
                }
            }
        }

        document.querySelectorAll('qx-usermenu-trigger, .v2KPX, [class*="account"], div[class*="dropdown"], div[class*="menu"]').forEach(el => {
            if (!el.classList.contains('qx-ready')) el.classList.add('qx-ready');
        });
    }

    function fix() {
        if (window.__qxExtPaused || !document.body) return;
        const balance = getBalance();
        guardLive();
        fixAccountAndIcon(balance);
        fixBalancesAndUI();
        fixLeaderboardUI();
        updateProfitLine();
        renderFakePaymentsHistory();
        cleanTitle();
    }

    // --- 13. LIVE POPUP / STORAGE SYNC LISTENERS ---
    function applyExternalSettings(detail) {
        if (!detail || typeof detail !== 'object') return;
        if (detail.customName !== undefined || detail.leaderboardName !== undefined) {
            const val = String(detail.customName ?? detail.leaderboardName ?? '').trim();
            if (val) {
                panelConfig.customName = val;
                window.qxCustomName = val;
                LB_MEM_STATE.customName = val;
            }
        }
        if (detail.country !== undefined || detail.countryFlag !== undefined) {
            const cName = normalizeCountryName(detail.country ?? detail.countryFlag);
            panelConfig.country = cName;
            window.qxCustomCountry = cName;
            LB_MEM_STATE.country = cName;
        }
        if (detail.startingCapital !== undefined || detail.leaderboardBalance !== undefined) {
            const sc = detail.startingCapital ?? detail.leaderboardBalance;
            if (sc !== null && sc !== undefined && sc !== '') {
                panelConfig.startingCapital = String(sc);
                window.qxCustomStartingCapital = String(sc);
                LB_MEM_STATE.startingCapital = String(sc);
            }
        }
        if (detail.customAvatar !== undefined || detail.profilePhotoUrl !== undefined) {
            const av = String(detail.customAvatar ?? detail.profilePhotoUrl ?? '').trim();
            panelConfig.customAvatar = av;
            window.qxCustomAvatar = av;
            LB_MEM_STATE.customAvatar = av;
        }
        if (detail.spoofDemoBalance !== undefined || detail.demoBalance !== undefined) {
            const db = detail.spoofDemoBalance ?? detail.demoBalance;
            if (db !== null && db !== undefined && db !== '') {
                panelConfig.spoofDemoBalance = String(db);
                LB_MEM_STATE.spoofDemoBalance = String(db);
            }
        }
        if (Array.isArray(detail.transactions)) {
            panelConfig.transactions = detail.transactions;
        }
        saveConfig(panelConfig);
        fix();
    }

    window.addEventListener('qx:settings-updated', (e) => applyExternalSettings(e?.detail));
    window.addEventListener('qx:demo-balance-updated', (e) => {
        const amt = e?.detail?.amount ?? e?.detail?.demoBalance;
        if (amt !== undefined && amt !== null) {
            panelConfig.spoofDemoBalance = String(amt);
            LB_MEM_STATE.spoofDemoBalance = String(amt);
            saveConfig(panelConfig);
            fix();
        }
    });
    window.addEventListener('qx:demo-balance-reset', () => {
        panelConfig.spoofDemoBalance = '1000';
        LB_MEM_STATE.spoofDemoBalance = '1000';
        saveConfig(panelConfig);
        fix();
    });
    window.addEventListener('qx:transactions-updated', (e) => {
        if (Array.isArray(e?.detail?.transactions)) {
            panelConfig.transactions = e.detail.transactions;
            saveConfig(panelConfig);
            renderFakePaymentsHistory();
        }
    });
    window.addEventListener('storage', (e) => {
        if (!e || !e.key) return;
        if (['leaderboardName', 'leaderboardBalance', 'countryFlag', 'profilePhotoUrl', 'demoBalance'].includes(e.key)) {
            syncFromPopupStorage();
            fix();
        }
    });

    if (document.body) {
        fix();
    }

    let lastKnownBalance = null;
    window.qxBalanceInterval = setInterval(() => {
        if (window.__qxExtPaused || !document.body) return;
        const balance = getBalance();
        if (balance !== null && balance !== lastKnownBalance) {
            lastKnownBalance = balance;
            fixAccountAndIcon(balance);
            fixBalancesAndUI();
        } else if (balance !== null) {
            fixDropdownLevelCard(balance);
        }
        guardLive();
        fixLeaderboardUI();
        updateProfitLine();
        renderFakePaymentsHistory();
        cleanTitle();
    }, 100);

    window.qxProfitLine = setInterval(() => {
        if (!window.__qxExtPaused && document.body) updateProfitLine();
    }, 100);

    let qxScheduled = false;
    window.qxLiveObserver = new MutationObserver(() => {
        if (window.__qxExtPaused || qxScheduled || !document.body) return;
        qxScheduled = true;
        queueMicrotask(() => {
            qxScheduled = false;
            fix();
        });
    });

    if (document.body) {
        window.qxLiveObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
    } else {
        window.addEventListener('DOMContentLoaded', () => {
            fix();
            window.qxLiveObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
        });
    }

    console.log('0X Premium Full Suite v2.9 Active (Exact Quotex BD Flag + Memory Leaderboard + Strict Live Lock)!');
})();
