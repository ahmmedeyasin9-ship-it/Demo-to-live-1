(() => {
  const TARGET = "Live trading | Quotex";

  if (typeof window.__qxMaxKill === "function") window.__qxMaxKill();
  if (typeof window.__liveUltraLockCleanup === "function") window.__liveUltraLockCleanup();

  const N = (window.__qxNatives ||= {});
  N.titleDoc ||= Object.getOwnPropertyDescriptor(Document.prototype, "title");
  N.elText ||= Object.getOwnPropertyDescriptor(HTMLTitleElement.prototype, "text");
  N.nodeText ||= Object.getOwnPropertyDescriptor(Node.prototype, "textContent");
  N.nodeVal ||= Object.getOwnPropertyDescriptor(Node.prototype, "nodeValue");
  N.charData ||= Object.getOwnPropertyDescriptor(CharacterData.prototype, "data");
  N.innerText ||= Object.getOwnPropertyDescriptor(HTMLElement.prototype, "innerText");
  N.innerHTML ||= Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML") || Object.getOwnPropertyDescriptor(HTMLElement.prototype, "innerHTML");
  N.outerHTML ||= Object.getOwnPropertyDescriptor(Element.prototype, "outerHTML") || Object.getOwnPropertyDescriptor(HTMLElement.prototype, "outerHTML");
  N.createTextNode ||= Document.prototype.createTextNode;
  N.appendChild ||= Node.prototype.appendChild;
  N.insertBefore ||= Node.prototype.insertBefore;
  N.replaceChild ||= Node.prototype.replaceChild;
  N.append ||= Element.prototype.append;
  N.prepend ||= Element.prototype.prepend;
  N.replaceChildren ||= Element.prototype.replaceChildren;
  N.elReplaceWith ||= Element.prototype.replaceWith;
  N.cdReplaceWith ||= CharacterData.prototype.replaceWith;
  N.appendData ||= CharacterData.prototype.appendData;
  N.insertData ||= CharacterData.prototype.insertData;
  N.deleteData ||= CharacterData.prototype.deleteData;
  N.replaceData ||= CharacterData.prototype.replaceData;
  N.pushState ||= history.pushState;
  N.replaceState ||= history.replaceState;

  const isHtmlTitle = (n) => !!n && n.nodeName === "TITLE" && n instanceof HTMLTitleElement;
  const isTitleNode = (n) => !!n && (isHtmlTitle(n) || (n.parentNode && isHtmlTitle(n.parentNode)));
  const isCodeNode = (n) => {
    const el = n?.nodeType === 1 ? n : n?.parentElement;
    return !!(el && el.closest && el.closest("script,style,noscript,textarea,input"));
  };

  const cleanStr = (val) => {
    if (typeof val !== "string" || !/demo/i.test(val)) return val;
    if (/demo\s*trading/i.test(val)) val = val.replace(/demo\s*trading/gi, "Live trading");
    if (/demo\s*account/i.test(val)) val = val.replace(/demo\s*account/gi, "Live account");
    if (/demo\s*balance/i.test(val)) val = val.replace(/demo\s*balance/gi, "Live balance");
    if (/^\s*demo\s*$/i.test(val)) val = val.replace(/demo/gi, "LIVE");
    return val;
  };

  let cachedTitle = null;
  let cachedTN = null;
  let locking = false;

  const lockNow = () => {
    if (locking) return;
    // Ultra-fast path: সব ঠিক থাকলে কোনো DOM কাজই করবে না
    if (
      cachedTitle &&
      cachedTitle.isConnected &&
      cachedTN &&
      cachedTN.parentNode === cachedTitle &&
      cachedTitle.childNodes.length === 1 &&
      N.nodeVal.get.call(cachedTN) === TARGET &&
      N.titleDoc.get.call(document) === TARGET &&
      document.getElementsByTagName("title").length === 1
    ) {
      return;
    }

    locking = true;
    try {
      const head = document.head || document.documentElement;
      if (!head) return;

      const allTitles = [...document.getElementsByTagName("title")].filter(isHtmlTitle);
      let primary = allTitles.find((el) => el.parentNode === head) || allTitles[0];

      if (!primary) {
        primary = document.createElement("title");
        N.insertBefore.call(head, primary, head.firstChild);
      } else if (document.head && primary.parentNode !== document.head) {
        N.insertBefore.call(document.head, primary, document.head.firstChild);
      }

      for (const t of allTitles) {
        if (t !== primary) t.remove();
      }

      let tn = [...primary.childNodes].find((x) => x.nodeType === 3);
      if (!tn) {
        tn = N.createTextNode.call(document, TARGET);
        N.appendChild.call(primary, tn);
      }
      for (const c of [...primary.childNodes]) {
        if (c !== tn) c.remove();
      }

      if (N.nodeVal.get.call(tn) !== TARGET) {
        N.charData.set.call(tn, TARGET);
      }
      if (N.elText?.get && N.elText.get.call(primary) !== TARGET) {
        N.elText.set.call(primary, TARGET);
      }
      if (N.titleDoc?.get && N.titleDoc.get.call(document) !== TARGET) {
        N.titleDoc.set.call(document, TARGET);
      }

      cachedTitle = primary;
      cachedTN = tn;
    } finally {
      locking = false;
    }
  };

  const cleanSubtreeFast = (root) => {
    if (!root) return;
    if (root.nodeType === 3) {
      if (isTitleNode(root)) {
        if (N.nodeVal.get.call(root) !== TARGET) N.charData.set.call(root, TARGET);
      } else if (!isCodeNode(root)) {
        const v = N.nodeVal.get.call(root);
        const next = cleanStr(v);
        if (next !== v) N.charData.set.call(root, next);
      }
      return;
    }
    if (isHtmlTitle(root)) {
      N.elText?.set?.call(root, TARGET);
      return;
    }
    if (isCodeNode(root)) return;

    // ভেতরে "demo" শব্দ না থাকলে TreeWalker চালানোই হবে না (০% ল্যাগ)
    const rawText = N.nodeText.get.call(root);
    if (!rawText || !/demo/i.test(rawText)) return;

    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      if (isTitleNode(n)) {
        if (N.nodeVal.get.call(n) !== TARGET) N.charData.set.call(n, TARGET);
        continue;
      }
      if (isCodeNode(n)) continue;
      const v = N.nodeVal.get.call(n);
      const next = cleanStr(v);
      if (next !== v) N.charData.set.call(n, next);
    }
  };

  const restored = [];
  const trap = (obj, prop, desc) => {
    if (!obj) return;
    try {
      const old = Object.getOwnPropertyDescriptor(obj, prop);
      Object.defineProperty(obj, prop, { configurable: true, ...desc });
      restored.push(() => {
        try {
          if (old) Object.defineProperty(obj, prop, old);
          else delete obj[prop];
        } catch (_) {}
      });
    } catch (_) {}
  };

  // ১. Title ট্র্যাপ
  trap(document, "title", {
    get: () => TARGET,
    set: () => { lockNow(); return TARGET; }
  });
  trap(Document.prototype, "title", {
    get: () => TARGET,
    set: () => { lockNow(); return TARGET; }
  });
  trap(HTMLTitleElement.prototype, "text", {
    get: () => TARGET,
    set: () => { lockNow(); }
  });

  // ২. createTextNode ট্র্যাপ
  if (N.createTextNode) {
    trap(Document.prototype, "createTextNode", {
      value: function (data) {
        return N.createTextNode.call(this, typeof data === "string" ? cleanStr(data) : data);
      }
    });
  }

  // ৩. textContent, nodeValue, data, innerText ট্র্যাপ
  if (N.nodeText) {
    trap(Node.prototype, "textContent", {
      get() { return isTitleNode(this) ? TARGET : N.nodeText.get.call(this); },
      set(val) {
        if (isTitleNode(this)) {
          const r = N.nodeText.set.call(this, TARGET);
          lockNow();
          return r;
        }
        if (typeof val === "string" && !isCodeNode(this)) val = cleanStr(val);
        return N.nodeText.set.call(this, val);
      }
    });
  }

  if (N.nodeVal) {
    trap(Node.prototype, "nodeValue", {
      get() { return isTitleNode(this) ? TARGET : N.nodeVal.get.call(this); },
      set(val) {
        if (isTitleNode(this)) {
          const r = N.nodeVal.set.call(this, TARGET);
          lockNow();
          return r;
        }
        if (typeof val === "string" && !isCodeNode(this)) val = cleanStr(val);
        return N.nodeVal.set.call(this, val);
      }
    });
  }

  if (N.charData) {
    trap(CharacterData.prototype, "data", {
      get() { return isTitleNode(this) ? TARGET : N.charData.get.call(this); },
      set(val) {
        if (isTitleNode(this)) {
          const r = N.charData.set.call(this, TARGET);
          lockNow();
          return r;
        }
        if (typeof val === "string" && !isCodeNode(this)) val = cleanStr(val);
        return N.charData.set.call(this, val);
      }
    });
  }

  if (N.innerText) {
    trap(HTMLElement.prototype, "innerText", {
      get() { return isTitleNode(this) ? TARGET : N.innerText.get.call(this); },
      set(val) {
        if (isTitleNode(this)) {
          const r = N.innerText.set.call(this, TARGET);
          lockNow();
          return r;
        }
        if (typeof val === "string" && !isCodeNode(this)) val = cleanStr(val);
        return N.innerText.set.call(this, val);
      }
    });
  }

  // ৪. CharacterData মেথড ট্র্যাপ
  for (const m of ["appendData", "insertData", "deleteData", "replaceData"]) {
    if (!N[m]) continue;
    trap(CharacterData.prototype, m, {
      value: function (...args) {
        if (isTitleNode(this)) {
          if (N.nodeVal.get.call(this) !== TARGET) N.charData.set.call(this, TARGET);
          lockNow();
          return;
        }
        const r = N[m].apply(this, args);
        if (!isCodeNode(this)) {
          const v = N.charData.get.call(this);
          const next = cleanStr(v);
          if (next !== v) N.charData.set.call(this, next);
        }
        return r;
      }
    });
  }

  // ৫. innerHTML / outerHTML ট্র্যাপ
  const patchTitleInHtml = (val) =>
    typeof val === "string" && /<title\b/i.test(val)
      ? val.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, `<title>${TARGET}</title>`)
      : val;

  if (N.innerHTML) {
    trap(Element.prototype, "innerHTML", {
      get() { return isHtmlTitle(this) ? TARGET : N.innerHTML.get.call(this); },
      set(val) {
        if (isHtmlTitle(this)) {
          const r = N.innerHTML.set.call(this, TARGET);
          lockNow();
          return r;
        }
        const r = N.innerHTML.set.call(this, patchTitleInHtml(val));
        if (typeof val === "string" && /demo/i.test(val)) cleanSubtreeFast(this);
        if (this.nodeName === "HEAD" || this.nodeName === "HTML") lockNow();
        return r;
      }
    });
  }

  if (N.outerHTML) {
    trap(Element.prototype, "outerHTML", {
      get() { return isHtmlTitle(this) ? TARGET : N.outerHTML.get.call(this); },
      set(val) {
        if (isHtmlTitle(this)) { lockNow(); return val; }
        const p = this.parentNode;
        const r = N.outerHTML.set.call(this, patchTitleInHtml(val));
        if (p && typeof val === "string" && /demo/i.test(val)) cleanSubtreeFast(p);
        lockNow();
        return r;
      }
    });
  }

  // ৬. DOM Insertion ট্র্যাপ (হালকা ও তাৎক্ষণিক)
  const wrapInsert = (proto, propName, nativeKey, isSelf = false) => {
    const fn = N[nativeKey];
    if (!fn) return;
    trap(proto, propName, {
      value: function (...args) {
        const titleTarget = isSelf ? (isTitleNode(this) && !isHtmlTitle(this)) : isHtmlTitle(this);
        if (titleTarget) {
          const out = args.map((a) => {
            if (typeof a === "string") return TARGET;
            if (a && a.nodeType === 3) N.charData.set.call(a, TARGET);
            return a;
          });
          const res = fn.apply(this, out);
          lockNow();
          return res;
        }
        const parentCheck = isSelf ? this.parentNode : this;
        if (!isCodeNode(parentCheck)) {
          for (let i = 0; i < args.length; i++) {
            const a = args[i];
            if (typeof a === "string") args[i] = cleanStr(a);
            else if (a && (a.nodeType === 3 || a.nodeType === 1 || a.nodeType === 11)) cleanSubtreeFast(a);
          }
        }
        const res = fn.apply(this, args);
        if (this && (this.nodeName === "HEAD" || this.nodeName === "HTML" || isHtmlTitle(args[0]))) lockNow();
        return res;
      }
    });
  };

  wrapInsert(Node.prototype, "appendChild", "appendChild");
  wrapInsert(Node.prototype, "insertBefore", "insertBefore");
  wrapInsert(Node.prototype, "replaceChild", "replaceChild");
  wrapInsert(Element.prototype, "append", "append");
  wrapInsert(Element.prototype, "prepend", "prepend");
  wrapInsert(Element.prototype, "replaceChildren", "replaceChildren");
  wrapInsert(Element.prototype, "replaceWith", "elReplaceWith", true);
  wrapInsert(CharacterData.prototype, "replaceWith", "cdReplaceWith", true);

  // ৭. Observer + Fast rAF + Timer
  const obs = new MutationObserver((mutations) => {
    lockNow();
    for (const m of mutations) {
      if (m.type === "characterData") {
        cleanSubtreeFast(m.target);
      } else if (m.type === "childList") {
        for (const node of m.addedNodes) {
          if (node.nodeType === 3 || node.nodeType === 1) cleanSubtreeFast(node);
        }
      }
    }
  });
  obs.observe(document, { childList: true, subtree: true, characterData: true });

  const wake = () => {
    lockNow();
    if (document.body) cleanSubtreeFast(document.body);
  };

  ["visibilitychange", "focus", "blur", "pageshow", "popstate", "freeze", "resume"]
    .forEach((ev) => window.addEventListener(ev, wake, true));

  history.pushState = function (...a) { const r = N.pushState.apply(this, a); wake(); return r; };
  history.replaceState = function (...a) { const r = N.replaceState.apply(this, a); wake(); return r; };

  let run = true;
  const tick = () => {
    if (!run) return;
    lockNow();
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  const titleTimer = setInterval(lockNow, 40);
  const bodyTimer = setInterval(() => {
    if (document.body) cleanSubtreeFast(document.body);
  }, 300);

  wake();

  window.__qxMaxKill = () => {
    run = false;
    obs.disconnect();
    clearInterval(titleTimer);
    clearInterval(bodyTimer);
    history.pushState = N.pushState;
    history.replaceState = N.replaceState;
    ["visibilitychange", "focus", "blur", "pageshow", "popstate", "freeze", "resume"]
      .forEach((ev) => window.removeEventListener(ev, wake, true));
    restored.reverse().forEach((fn) => fn());
  };

  console.log("FAST ZERO-FLICKER LOCK ACTIVE:", TARGET);
})();
