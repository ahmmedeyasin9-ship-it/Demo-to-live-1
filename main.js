javascript:(() => {
  const t = document.querySelector("qx-usermenu-trigger");
  if (t && t.shadowRoot && window.__qxHookedBoot) return;
  if (window.qxFastLock) return;
  window.qxFastLock = true;

  const hookFn = () => {
    window.__qxHookedBoot = true;
    const _setTimeout = window.setTimeout.bind(window);
    const _setInterval = window.setInterval.bind(window);
    const _origObserve = MutationObserver.prototype.observe;
    const _origReplace = History.prototype.replaceState;
    const _origPush = History.prototype.pushState;

    let urlLockActive = false;
    const resolveHref = (u) => {
      try {
        return new URL(u instanceof URL ? u.href : String(u), location.href).href;
      } catch (_) { return ""; }
    };

    const wrapHistory = (origFn, nativeFn) => {
      const fn = function (state, title, url) {
        if (urlLockActive && url != null) {
          const full = resolveHref(url);
          if (/\/demo-trade\b/i.test(full)) {
            const next = full.replace(/\/demo-trade\b/i, "/trade");
            if (next === location.href) return;
            return nativeFn.call(this, state, title, next);
          }
        }
        return origFn.apply(this, arguments);
      };
      try { Object.defineProperty(fn, "toString", { value: () => "function () { [native code] }" }); } catch (_) {}
      return fn;
    };

    const lockHistoryMethod = (obj, prop, nativeFn) => {
      try {
        let cur = wrapHistory(nativeFn, nativeFn);
        Object.defineProperty(obj, prop, {
          configurable: true,
          get: () => cur,
          set: (v) => {
            if (typeof v === "function") cur = wrapHistory(v, nativeFn);
          }
        });
      } catch (_) {}
    };

    lockHistoryMethod(History.prototype, "replaceState", _origReplace);
    lockHistoryMethod(History.prototype, "pushState", _origPush);

    const isMenuTarget = (el) => {
      try {
        if (!el) return false;
        if (el.tagName === "QX-USERMENU-TRIGGER") return true;
        if (el.host && el.host.tagName === "QX-USERMENU-TRIGGER") return true;
        const r = el.getRootNode && el.getRootNode();
        if (r && r.host && r.host.tagName === "QX-USERMENU-TRIGGER") return true;
      } catch (_) {}
      return false;
    };

    try {
      MutationObserver.prototype.observe = function (target, opts) {
        if (isMenuTarget(target)) return;
        return _origObserve.call(this, target, opts);
      };
      Object.defineProperty(MutationObserver.prototype.observe, "toString", {
        value: () => "function observe() { [native code] }"
      });
    } catch (_) {}

    const origAttach = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (a) {
      if (a) a.mode = "open";
      const s = origAttach.call(this, a || { mode: "open" });
      if (this.tagName === "QX-USERMENU-TRIGGER") window.qxUsermenuShadow = s;
      return s;
    };
    try {
      Object.defineProperty(Element.prototype.attachShadow, "toString", {
        value: () => "function attachShadow() { [native code] }"
      });
    } catch (_) {}

    const startLive = () => {
      if (window.__qxLiveRunning) return;
      window.__qxLiveRunning = true;

      urlLockActive = true;
      lockHistoryMethod(history, "replaceState", _origReplace);
      lockHistoryMethod(history, "pushState", _origPush);

      const ensureUrl = () => {
        try {
          if (/\/demo-trade\b/i.test(location.pathname)) {
            _origReplace.call(
              history,
              history.state,
              "",
              location.pathname.replace(/\/demo-trade\b/i, "/trade") + location.search + location.hash
            );
          }
        } catch (_) {}
      };

      try {
        if (window.navigation && window.navigation.addEventListener) {
          window.navigation.addEventListener("currententrychange", () => {
            if (urlLockActive) ensureUrl();
          }, true);
          window.navigation.addEventListener("navigate", (e) => {
            if (!urlLockActive) return;
            const dest = e?.destination?.url || "";
            if (/\/demo-trade\b/i.test(dest)) {
              if (e.cancelable) { try { e.preventDefault(); } catch (_) {} }
              queueMicrotask(ensureUrl);
            }
          }, true);
        }
      } catch (_) {}

      window.addEventListener("popstate", ensureUrl, true);
      window.addEventListener("hashchange", ensureUrl, true);

      const TARGET_TITLE = "Live trading | Quotex";
      const FAKE_JS_TITLE = "Demo trading | Quotex";
      const dTitle = Object.getOwnPropertyDescriptor(Document.prototype, "title");
      const cData = Object.getOwnPropertyDescriptor(CharacterData.prototype, "data");
      const nVal = Object.getOwnPropertyDescriptor(Node.prototype, "nodeValue");
      const srInner = Object.getOwnPropertyDescriptor(ShadowRoot.prototype, "innerHTML");
      const srSetHtml = ShadowRoot.prototype.setHTMLUnsafe;
      const nAppend = Node.prototype.appendChild;
      const nInsert = Node.prototype.insertBefore;
      const nReplace = Node.prototype.replaceChild;
      const dfAppend = DocumentFragment.prototype.append;
      const dfPrepend = DocumentFragment.prototype.prepend;
      const dfReplaceChildren = DocumentFragment.prototype.replaceChildren;
      const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "SVG", "CANVAS"]);

      const tierIds = {
        standard: "icon-profile-level-standart",
        pro: "icon-profile-level-pro",
        vip: "icon-profile-level-vip"
      };

      const getTierFromBalance = (root) => {
        try {
          const balEl = root.querySelector && root.querySelector(".balance");
          if (!balEl) return "standard";
          const raw = balEl.textContent || "";
          const numStr = raw.replace(/[^\d.,]/g, "").replace(/,(?=\d{3}(?:\D|$))/g, "").replace(",", ".");
          const val = parseFloat(numStr) || 0;
          if (val >= 10000) return "vip";
          if (val >= 5000) return "pro";
          return "standard";
        } catch (_) { return "standard"; }
      };

      const patchHtmlStr = (html) => {
        if (typeof html !== "string" || !/demo/i.test(html)) return html;
        return html
          .replace(/\bname\s+demo\b/gi, "name live")
          .replace(/(<div[^>]*\bname\b[^>]*>)\s*demo\s*(<\/div>)/gi, "$1Live$2");
      };

      const lockNameEl = (el) => {
        if (!el) return;
        try {
          if (el.classList?.contains("demo")) {
            el.classList.remove("demo");
            el.classList.add("live");
          }
          if (el.style && el.style.color !== "rgb(15, 175, 89)") {
            el.style.color = "#0faf59";
          }
          for (const c of el.childNodes) {
            if (c.nodeType === 3) {
              const v = nVal.get.call(c);
              if (v && /demo/i.test(v)) cData.set.call(c, v.replace(/demo/gi, "Live"));
            }
          }
        } catch (_) {}
      };

      const fixIcon = (root) => {
        try {
          if (!root || !root.querySelector) return;
          const iconSvg = root.querySelector("svg.icon");
          if (!iconSvg) return;
          const tier = getTierFromBalance(root);
          const symId = tierIds[tier];
          const stateKey = tier + ":" + symId;
          if (iconSvg.getAttribute("data-qx-tier") === stateKey) return;
          iconSvg.setAttribute("data-qx-tier", stateKey);
          iconSvg.removeAttribute("viewBox");
          const useEl = document.createElementNS("http://www.w3.org/2000/svg", "use");
          const href = "/profile/images/spritemap.svg#" + symId;
          useEl.setAttribute("href", href);
          useEl.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", href);
          iconSvg.replaceChildren(useEl);
        } catch (_) {}
      };

      const fixNodeTree = (node) => {
        if (!node || typeof node !== "object") return;
        try {
          if (node.classList?.contains?.("name")) lockNameEl(node);
          if (node.querySelectorAll) {
            for (const el of node.querySelectorAll(".name")) lockNameEl(el);
          }
          fixIcon(node);
        } catch (_) {}
      };

      const allShadows = new Set();
      const guardSR = (s) => {
        if (!s || s.__qxGuarded) return;
        s.__qxGuarded = true;
        allShadows.add(s);
        let fixing = false;
        const ourObs = new MutationObserver(() => {
          if (fixing) return;
          fixing = true;
          try { fixNodeTree(s); } finally { ourObs.takeRecords(); fixing = false; }
        });
        _origObserve.call(ourObs, s, { childList: true, subtree: true, characterData: true, attributes: true });
        fixNodeTree(s);
      };

      try {
        if (srInner?.set) {
          Object.defineProperty(ShadowRoot.prototype, "innerHTML", {
            configurable: true,
            get() { return srInner.get.call(this); },
            set(html) {
              const res = srInner.set.call(this, this.__qxGuarded ? patchHtmlStr(html) : html);
              if (this.__qxGuarded) fixNodeTree(this);
              return res;
            }
          });
        }
        if (srSetHtml) {
          ShadowRoot.prototype.setHTMLUnsafe = function (html) {
            const res = srSetHtml.call(this, this.__qxGuarded ? patchHtmlStr(html) : html);
            if (this.__qxGuarded) fixNodeTree(this);
            return res;
          };
        }
        for (const [proto, name, fn] of [
          [Node.prototype, "appendChild", nAppend],
          [Node.prototype, "insertBefore", nInsert],
          [Node.prototype, "replaceChild", nReplace],
          [DocumentFragment.prototype, "append", dfAppend],
          [DocumentFragment.prototype, "prepend", dfPrepend],
          [DocumentFragment.prototype, "replaceChildren", dfReplaceChildren]
        ]) {
          if (!fn) continue;
          proto[name] = function (...args) {
            if (this && this.__qxGuarded) {
              for (const a of args) fixNodeTree(a);
            }
            const res = fn.apply(this, args);
            if (this && this.__qxGuarded) fixNodeTree(this);
            return res;
          };
        }
      } catch (_) {}

      try {
        Object.defineProperty(document, "title", { configurable: true, get: () => FAKE_JS_TITLE, set: () => FAKE_JS_TITLE });
        Object.defineProperty(Document.prototype, "title", { configurable: true, get: () => FAKE_JS_TITLE, set: () => FAKE_JS_TITLE });
      } catch (_) {}

      let myTitle = null;
      const ensureTitle = () => {
        try {
          const html = document.documentElement;
          const head = document.head;
          if (!html || !head) return;
          if (!myTitle) {
            myTitle = document.getElementById("qx-live-title") || document.createElement("title");
            myTitle.id = "qx-live-title";
            nAppend.call(myTitle, document.createTextNode(TARGET_TITLE));
          }
          if (myTitle.parentNode !== html || myTitle.nextElementSibling !== head) nInsert.call(html, myTitle, head);
          if (!myTitle.firstChild || myTitle.firstChild.nodeType !== 3) nAppend.call(myTitle, document.createTextNode(TARGET_TITLE));
          else if (nVal.get.call(myTitle.firstChild) !== TARGET_TITLE) cData.set.call(myTitle.firstChild, TARGET_TITLE);
          if (dTitle && dTitle.get.call(document) !== TARGET_TITLE) dTitle.set.call(document, TARGET_TITLE);
        } catch (_) {}
      };

      const fixAllShadows = () => {
        if (window.qxUsermenuShadow) guardSR(window.qxUsermenuShadow);
        for (const el of document.querySelectorAll("qx-usermenu-trigger")) {
          if (el.shadowRoot) guardSR(el.shadowRoot);
        }
        for (const sr of allShadows) fixNodeTree(sr);
      };

      const cleanTxt = (v) => {
        if (!v || v.length > 100 || !/demo/i.test(v)) return v;
        let s = v.replace(/demo\s*trading/gi, "Live trading").replace(/demo\s*account/gi, "Live account").replace(/demo\s*balance/gi, "Live balance");
        if (/^\s*demo\s*$/i.test(s)) s = s.replace(/demo/gi, "Live");
        return s;
      };

      const cleanBody = () => {
        fixAllShadows();
        if (!document.body) return;
        const w = document.createTreeWalker(document.body, 5, {
          acceptNode: (n) => n.nodeType === 1 ? (SKIP.has(n.tagName) || n instanceof SVGElement ? 2 : 3) : 1
        });
        let n;
        while ((n = w.nextNode())) {
          const v = nVal.get.call(n);
          const next = cleanTxt(v);
          if (next !== v) cData.set.call(n, next);
        }
      };

      ensureUrl();
      fixAllShadows();
      ensureTitle();
      cleanBody();
      _setInterval(() => { ensureUrl(); fixAllShadows(); ensureTitle(); }, 200);
      _setInterval(cleanBody, 900);
      window.addEventListener("click", () => { ensureUrl(); fixAllShadows(); _setTimeout(cleanBody, 30); }, true);
    };

    const bootWait = _setInterval(() => {
      const sr = window.qxUsermenuShadow || document.querySelector("qx-usermenu-trigger")?.shadowRoot;
      if (sr && sr.querySelector(".name")) {
        clearInterval(bootWait);
        _setTimeout(startLive, 1000);
      }
    }, 300);
  };

  fetch(location.href, { cache: "force-cache" })
    .then((r) => r.text())
    .then((html) => {
      const hook = "<script>(" + hookFn.toString() + ")()<\/script>";
      const idx = html.indexOf("<head>");
      const out = idx !== -1 ? html.slice(0, idx + 6) + hook + html.slice(idx + 6) : "<head>" + hook + "</head>" + html;
      document.open();
      document.write(out);
      document.close();
    })
    .catch(() => { window.qxFastLock = false; });
})();
