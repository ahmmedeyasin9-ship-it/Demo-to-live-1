(() => {
    'use strict';

    const shadowMap = new WeakMap();

    function getShadow(el) {
        if (!el) return null;
        return el.shadowRoot || shadowMap.get(el) || el.__zeroxShadowRoot || null;
    }

    function replaceDemoWithLive(root) {
        if (!root) return;

        // 1. Class / element-level DEMO -> LIVE
        root.querySelectorAll('.name, div[class*="name"], span[class*="name"], .demo, [class*="demo"]').forEach(el => {
            const txt = (el.textContent || '').trim();
            if (/^(demo|live)(\s+account)?$/i.test(txt)) {
                if (txt !== 'LIVE') el.textContent = 'LIVE';
                el.classList?.remove('demo');
                el.classList?.add('live');
                el.style?.setProperty('color', '#0faf59', 'important');
                el.style?.setProperty('font-weight', '900', 'important');
            }
        });

        // 2. Text-node level DEMO -> LIVE
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            const val = node.nodeValue || '';
            if (!/demo/i.test(val)) continue;
            const parent = node.parentElement;
            if (parent?.closest?.('[data-qx-account="demo"]')) continue;
            if (/demo\s+(account|balance)/i.test(val)) continue;

            const next = val
                .replace(/demo-trade/gi, 'trade')
                .replace(/Demo trading/gi, 'Live trading')
                .replace(/\bdemo\b/gi, 'LIVE');
            if (next !== val) node.nodeValue = next;
        }
    }

    function observeShadow(shadow) {
        if (!shadow || shadow.__qxDemoObs) return;
        shadow.__qxDemoObs = true;
        replaceDemoWithLive(shadow);

        new MutationObserver(() => replaceDemoWithLive(shadow)).observe(shadow, {
            childList: true,
            subtree: true,
            characterData: true
        });
    }

    // Shadow ON / hook (document_start / আগে চললে কাজ করে)
    if (!Element.prototype.__qxOrigAttachShadow) {
        Element.prototype.__qxOrigAttachShadow = Element.prototype.attachShadow;
        Element.prototype.attachShadow = function (init) {
            const shadow = Element.prototype.__qxOrigAttachShadow.call(
                this,
                Object.assign({}, init || {}, { mode: 'open' })
            );
            this.__zeroxShadowRoot = shadow;
            shadowMap.set(this, shadow);
            queueMicrotask(() => observeShadow(shadow));
            return shadow;
        };
    }

    function run() {
        if (!document.body) return;
        replaceDemoWithLive(document.body);

        document.querySelectorAll('qx-usermenu-trigger, *').forEach(el => {
            const shadow = getShadow(el);
            if (shadow) observeShadow(shadow);
        });
    }

    if (document.body) run();
    else document.addEventListener('DOMContentLoaded', run, { once: true });

    new MutationObserver(run).observe(document.documentElement, {
        childList: true,
        subtree: true
    });
})();
