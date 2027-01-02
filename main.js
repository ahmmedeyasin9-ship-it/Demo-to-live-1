/**
 * 0X Premium Full Script (v3.8 - Base v2.4 + Zero-Lag, Exact Flags, Inline Tier SVGs, Desktop/Mobile Header, Fake Transactions & Popup Sync)
 * (Zero-Flicker DEMO Remove + Leaderboard Top-5/Plain-4+ Fix + Tier/Demo Isolation + Fake Transactions)
 */
(function __qxEntryMain() {
'use strict';
const pageWin = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
try { sessionStorage.removeItem('__qxAutoBootCode'); } catch (e) {}
const __qxBootT0 = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
const __qxDiagState = {
bootAt: Date.now(),
activePhase: 'boot',
steps: [],
errors: [],
timings: {},
balSource: 'none',
urlCleanEvents: [],
obsEvents: 0,
obsFlushes: 0,
obsThrottled: 0,
obsLockedUntil: 0
};
window.__qxDiagState = __qxDiagState;
let __qxLastBlackboxSaveAt = 0;
const __qxSaveBlackbox = (force) => {
try {
const now = Date.now();
if (!force && now - __qxLastBlackboxSaveAt < 180) return;
__qxLastBlackboxSaveAt = now;
localStorage.setItem('__qxLastDiagReport', JSON.stringify({
savedAt: now,
url: location.href,
activePhase: __qxDiagState.activePhase,
balSource: __qxDiagState.balSource,
timings: __qxDiagState.timings,
urlCleanEvents: __qxDiagState.urlCleanEvents.slice(-5),
obsEvents: __qxDiagState.obsEvents,
obsFlushes: __qxDiagState.obsFlushes,
obsThrottled: __qxDiagState.obsThrottled,
errors: __qxDiagState.errors.slice(-10),
steps: __qxDiagState.steps.slice(-25)
}));
} catch (e) {}
};
const qxDiagLog = (msg, extra, persistNow) => {
try {
const dt = Math.round(((typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now()) - __qxBootT0);
const line = `[+${dt}ms] ${msg}`;
__qxDiagState.steps.push(line);
if (__qxDiagState.steps.length > 60) __qxDiagState.steps.shift();
if (extra !== undefined) console.log('[0X-DIAG]', line, extra);
else console.log('[0X-DIAG]', line);
__qxSaveBlackbox(Boolean(persistNow));
} catch (e) {}
};
const qxDiagErr = (where, err) => {
try {
const msg = err && err.message ? `${err.message}` : String(err || 'unknown');
const stack = err && err.stack ? String(err.stack).split('\n').slice(0, 3).join(' | ') : '';
const entry = { where, msg, stack, at: Date.now() };
__qxDiagState.errors.push(entry);
if (__qxDiagState.errors.length > 30) __qxDiagState.errors.shift();
console.error(`[0X-DIAG ERROR @ ${where}]`, msg, stack);
__qxSaveBlackbox(true);
} catch (e) {}
};
qxDiagLog(`Boot start | url=${location.pathname || ''}`, undefined, true);
/* --- 0A. EARLY SHADOW HOOK GUARD (User hookFn + early Canvas/Vector/WebGL watermark block + fetch/document.write boot) --- */
(() => { try { if (/\/demo-trade\b/i.test(location.pathname)) sessionStorage.setItem("__qxWasDemoSession", "1"); } catch (_) {} const t = document.querySelector("qx-usermenu-trigger"); if (window.__qxHookedBoot) { window.qxFastLock = true; window.__qxFastLock = true; window.__qxBootAbortedForWrite = false; return; } if (t && t.shadowRoot && window.__qxHookedBoot) return; if (window.qxFastLock || window.__qxFastLock) return; window.qxFastLock = true; window.__qxFastLock = true; let mainAutoCode = ""; try { if (typeof __qxEntryMain === "function") { mainAutoCode = "(" + __qxEntryMain.toString() + ")();"; sessionStorage.setItem("__qxAutoBootCode", mainAutoCode); } } catch (_) {} const hookFn = () => { window.__qxHookedBoot = true; window.qxFastLock = true; window.__qxFastLock = true; window.__qxBootAbortedForWrite = false; window.__qxWmSkipped = window.__qxWmSkipped || 0; try { if (/\/demo-trade\b/i.test(location.pathname)) sessionStorage.setItem("__qxWasDemoSession", "1"); } catch (_) {} try { if (!window.__qxEarlyWatermarkPatchedV4) { window.__qxEarlyWatermarkPatchedV4 = true; const fontCache = new Map(); const colorCache = new Map(); const parseFontPx = (f) => { if (typeof f !== "string") return 0; if (fontCache.has(f)) return fontCache.get(f); let v = 0; const mPx = f.match(/(\d+(?:\.\d+)?)\s*px/i); if (mPx) v = parseFloat(mPx[1]); else { const mRem = f.match(/(\d+(?:\.\d+)?)\s*(?:rem|em)\b/i); if (mRem) v = parseFloat(mRem[1]) * 16; else { const mPt = f.match(/(\d+(?:\.\d+)?)\s*pt\b/i); if (mPt) v = parseFloat(mPt[1]) * 1.3333; else { const mVw = f.match(/(\d+(?:\.\d+)?)\s*vw\b/i); if (mVw && window.innerWidth) v = (parseFloat(mVw[1]) / 100) * window.innerWidth; else { const mVh = f.match(/(\d+(?:\.\d+)?)\s*vh\b/i); if (mVh && window.innerHeight) v = (parseFloat(mVh[1]) / 100) * window.innerHeight; } } } } if (fontCache.size > 64) fontCache.clear(); fontCache.set(f, v); return v; }; const getScale = (ctx) => { try { if (ctx && typeof ctx.getTransform === "function") { const m = ctx.getTransform(); if (m) { const s = Math.max(Math.hypot(m.a || 0, m.b || 0), Math.hypot(m.c || 0, m.d || 0)); const dpr = window.devicePixelRatio > 0 ? window.devicePixelRatio : 1; if (s > 0) return Math.max(1, s / dpr); } } } catch (_) {} return 1; }; const parseRgba = (sv) => { if (typeof sv !== "string") return null; if (colorCache.has(sv)) return colorCache.get(sv); const s = sv.trim().toLowerCase(); let out = null; if (s.startsWith("rgba(") || s.startsWith("rgb(")) { const inner = s.slice(s.indexOf("(") + 1, s.lastIndexOf(")")); if (inner.includes("/")) { const [lhs, rhs] = inner.split("/"); const nums = lhs.trim().split(/[\s,]+/).map(Number); const rawA = (rhs || "").trim(); const a = rawA.endsWith("%") ? parseFloat(rawA) / 100 : parseFloat(rawA); if (nums.length >= 3 && nums.slice(0, 3).every(Number.isFinite) && Number.isFinite(a)) out = { r: nums[0], g: nums[1], b: nums[2], a }; } else { const pts = inner.split(",").map((p) => parseFloat(p.trim())); if (pts.length >= 3 && pts.slice(0, 3).every(Number.isFinite)) out = { r: pts[0], g: pts[1], b: pts[2], a: pts.length >= 4 && Number.isFinite(pts[3]) ? pts[3] : 1 }; } } else if (s.startsWith("hsla(") || (s.startsWith("hsl(") && s.includes("/"))) { let a = 1; if (s.includes("/")) { const rawA = s.slice(s.indexOf("/") + 1, s.lastIndexOf(")")).trim(); a = rawA.endsWith("%") ? parseFloat(rawA) / 100 : parseFloat(rawA); } else { const pts = s.slice(s.indexOf("(") + 1, s.lastIndexOf(")")).split(","); if (pts.length >= 4) a = parseFloat(pts[3]); } if (Number.isFinite(a)) out = { r: 128, g: 128, b: 128, a }; } else if (/^#[0-9a-f]{8}$/i.test(s)) out = { r: parseInt(s.slice(1, 3), 16), g: parseInt(s.slice(3, 5), 16), b: parseInt(s.slice(5, 7), 16), a: parseInt(s.slice(7, 9), 16) / 255 }; else if (/^#[0-9a-f]{6}$/i.test(s)) out = { r: parseInt(s.slice(1, 3), 16), g: parseInt(s.slice(3, 5), 16), b: parseInt(s.slice(5, 7), 16), a: 1 }; else if (/^#[0-9a-f]{4}$/i.test(s)) out = { r: parseInt(s[1] + s[1], 16), g: parseInt(s[2] + s[2], 16), b: parseInt(s[3] + s[3], 16), a: parseInt(s[4] + s[4], 16) / 255 }; else if (/^#[0-9a-f]{3}$/i.test(s)) out = { r: parseInt(s[1] + s[1], 16), g: parseInt(s[2] + s[2], 16), b: parseInt(s[3] + s[3], 16), a: 1 }; if (colorCache.size > 128) colorCache.clear(); colorCache.set(sv, out); return out; }; const isLowAlpha = (sv, maxA) => { const p = parseRgba(sv); return Boolean(p && Number.isFinite(p.a) && p.a > 0 && p.a <= (maxA || 0.42)); }; const isMutedSlate = (sv) => { const p = parseRgba(sv); if (!p) return false; if (p.a > 0 && p.a <= 0.42) return true; const mx = Math.max(p.r, p.g, p.b); const mn = Math.min(p.r, p.g, p.b); return mx - mn <= 36 && mx >= 16 && mx <= 105; }; const resetPT = (o) => { o._qxCurveOps = 0; o._qxLineOps = 0; o._qxRectOps = 0; o._qxMinX = Infinity; o._qxMaxX = -Infinity; o._qxMinY = Infinity; o._qxMaxY = -Infinity; }; const expPB = (o, x, y) => { if (typeof x === "number" && Number.isFinite(x)) { if (x < o._qxMinX) o._qxMinX = x; if (x > o._qxMaxX) o._qxMaxX = x; } if (typeof y === "number" && Number.isFinite(y)) { if (y < o._qxMinY) o._qxMinY = y; if (y > o._qxMaxY) o._qxMaxY = y; } }; const hookPathProto = (proto) => { if (!proto || proto.__qxPathTrackPatched) return; proto.__qxPathTrackPatched = true; const _bp = proto.beginPath; if (_bp) proto.beginPath = function () { resetPT(this); return _bp.apply(this, arguments); }; const _mt = proto.moveTo; if (_mt) proto.moveTo = function (x, y) { if (this._qxLineOps === undefined) resetPT(this); this._qxLineOps++; expPB(this, x, y); return _mt.apply(this, arguments); }; const _lt = proto.lineTo; if (_lt) proto.lineTo = function (x, y) { if (this._qxLineOps === undefined) resetPT(this); this._qxLineOps++; expPB(this, x, y); return _lt.apply(this, arguments); }; const _bc = proto.bezierCurveTo; if (_bc) proto.bezierCurveTo = function (a, b, c, d, x, y) { if (this._qxCurveOps === undefined) resetPT(this); this._qxCurveOps++; expPB(this, x, y); expPB(this, a, b); expPB(this, c, d); return _bc.apply(this, arguments); }; const _qc = proto.quadraticCurveTo; if (_qc) proto.quadraticCurveTo = function (a, b, x, y) { if (this._qxCurveOps === undefined) resetPT(this); this._qxCurveOps++; expPB(this, x, y); expPB(this, a, b); return _qc.apply(this, arguments); }; const _ar = proto.arc; if (_ar) proto.arc = function (x, y, r) { if (this._qxCurveOps === undefined) resetPT(this); this._qxCurveOps++; if (typeof r === "number" && Number.isFinite(r)) { expPB(this, x - r, y - r); expPB(this, x + r, y + r); } return _ar.apply(this, arguments); }; const _el = proto.ellipse; if (_el) proto.ellipse = function (x, y, rx, ry) { if (this._qxCurveOps === undefined) resetPT(this); this._qxCurveOps++; if (typeof rx === "number" && typeof ry === "number") { expPB(this, x - rx, y - ry); expPB(this, x + rx, y + ry); } return _el.apply(this, arguments); }; const _at = proto.arcTo; if (_at) proto.arcTo = function (x1, y1, x2, y2) { if (this._qxCurveOps === undefined) resetPT(this); this._qxCurveOps++; expPB(this, x1, y1); expPB(this, x2, y2); return _at.apply(this, arguments); }; const _rc = proto.rect; if (_rc) proto.rect = function () { if (this._qxRectOps === undefined) resetPT(this); this._qxRectOps++; return _rc.apply(this, arguments); }; const _ap = proto.addPath; if (_ap) proto.addPath = function (sub) { if (this._qxCurveOps === undefined) resetPT(this); if (sub && typeof sub === "object") { this._qxCurveOps += sub._qxCurveOps || 0; this._qxLineOps += sub._qxLineOps || 0; this._qxRectOps += sub._qxRectOps || 0; expPB(this, sub._qxMinX, sub._qxMinY); expPB(this, sub._qxMaxX, sub._qxMaxY); } return _ap.apply(this, arguments); }; }; const blockVectorGlyph = (ctx, isStroke, pathArg) => { if (window.__qxExtPaused || !ctx) return false; const ga = typeof ctx.globalAlpha === "number" ? ctx.globalAlpha : 1; if (ga > 0 && ga < 0.08) return true; const st = isStroke ? ctx.strokeStyle : ctx.fillStyle; const lowA = (ga > 0 && ga <= 0.38) || isLowAlpha(st, 0.42); const muted = !lowA && isStroke && isMutedSlate(st); if (!lowA && !muted) return false; const src = pathArg && typeof pathArg === "object" && (pathArg._qxCurveOps !== undefined || pathArg._qxLineOps !== undefined) ? pathArg : ctx; const cOps = src._qxCurveOps || 0; const lOps = src._qxLineOps || 0; const rOps = src._qxRectOps || 0; if (rOps > 0 && cOps === 0 && lOps < 7) return false; if (lowA && cOps < 1 && lOps < 7) return false; if (muted && cOps < 2 && lOps < 7) return false; const sc = getScale(ctx); const w = Number.isFinite(src._qxMaxX) && Number.isFinite(src._qxMinX) ? Math.abs(src._qxMaxX - src._qxMinX) * sc : 0; const h = Number.isFinite(src._qxMaxY) && Number.isFinite(src._qxMinY) ? Math.abs(src._qxMaxY - src._qxMinY) * sc : 0; const hasB = Number.isFinite(src._qxMaxY) && Number.isFinite(src._qxMinY); if (!hasB) return lowA; if (muted) return h >= 40 && h <= 340 && w >= 24 && w <= 360; return h >= 28 || w >= 28; }; const isSvgWmSrc = (src) => { if (typeof src !== "string" || !src) return false; if (src.includes("qx-") || src.includes("#006a4e") || src.includes("#476d2c") || src.includes("#FF9933")) return false; const cleanSrc = src.trim().replace(/^url\(\s*['"]?/i, "").replace(/['"]?\s*\)$/i, ""); if (cleanSrc.includes("data:image/svg+xml")) { let dec = cleanSrc; try { const bm = cleanSrc.match(/data:image\/svg\+xml[^;]*;base64,([A-Za-z0-9+/=_-]+)/i); if (bm && bm[1]) dec = atob(bm[1].replace(/-/g, "+").replace(/_/g, "/")); else dec = decodeURIComponent(cleanSrc.replace(/%(?![0-9a-fA-F]{2})/g, "%" + "25")); } catch (_) {} return /\bdemo\b/i.test(dec) || /<text[^>]*>\s*d\s*e\s*m\s*o\s*<\/text>/i.test(dec); } if (/flag|avatar|profile-level|logo|icon-academic/i.test(cleanSrc)) return false; return /(?:^|[/_-])watermark(?:[/_.-]|$)|demo[-_]?(?:wm|watermark|bg|overlay|badge|label)|watermark[-_]?demo/i.test(cleanSrc); }; const isDrawWm = (img) => { if (window.__qxExtPaused || !img) return false; try { if (img.__qxDemoWmAsset) return true; if ((img._qxWmDrawCount || 0) > 0 && (img._qxCleanDrawCount || 0) === 0) return true; const src = img.currentSrc || img.src || ""; if (typeof src === "string" && isSvgWmSrc(src)) { img.__qxDemoWmAsset = true; return true; } const alt = img.alt || (img.getAttribute ? img.getAttribute("alt") : "") || ""; const wmAttr = img.getAttribute ? img.getAttribute("data-watermark") || img.getAttribute("id") || img.getAttribute("class") || "" : ""; if (/^\s*d\s*e\s*m\s*o\s*$/i.test(alt) || /watermark/i.test(wmAttr)) return true; } catch (_) {} return false; }; const markWm = (ctx, isWm) => { try { if (isWm) window.__qxWmSkipped = (window.__qxWmSkipped || 0) + 1; const c = ctx && ctx.canvas; if (!c) return; if (isWm) c._qxWmDrawCount = (c._qxWmDrawCount || 0) + 1; else c._qxCleanDrawCount = (c._qxCleanDrawCount || 0) + 1; } catch (_) {} }; const isDemoTxt = (ctx, text, isStroke) => { if (window.__qxExtPaused) return false; const s = typeof text === "string" ? text : String(text ?? ""); const compact = s.replace(/[\s\u200b\u00a0._-]+/g, "").toLowerCase(); if (compact.includes("demo")) return true; if (!compact || /^[-+$€£¥₹\d.,:%/\s]+$/.test(s)) return false; const vPx = parseFontPx(ctx?.font) * getScale(ctx); const ga = typeof ctx?.globalAlpha === "number" ? ctx.globalAlpha : 1; const st = isStroke ? ctx?.strokeStyle : ctx?.fillStyle; const lowA = (ga > 0 && ga <= 0.38) || isLowAlpha(st, 0.42); if ((vPx >= 14 || lowA) && compact.length >= 1 && compact.length <= 6 && /^[demo]+$/.test(compact)) return true; if (vPx >= 34 && compact.length > 0 && compact.length <= 24) return true; return Boolean(lowA && vPx >= 20); }; const patch2d = (proto) => { if (!proto || proto.__zeroxProtoWatermarkBlockedV4) return; proto.__zeroxProtoWatermarkBlockedV4 = true; hookPathProto(proto); const _s = proto.__qxOrigStroke || proto.stroke; if (_s) { proto.__qxOrigStroke = _s; proto.stroke = function (p) { if (blockVectorGlyph(this, true, p)) { markWm(this, true); return; } markWm(this, false); return arguments.length === 0 ? _s.call(this) : _s.apply(this, arguments); }; } const _f = proto.__qxOrigFill || proto.fill; if (_f) { proto.__qxOrigFill = _f; proto.fill = function (p) { if (blockVectorGlyph(this, false, typeof p === "object" ? p : null)) { markWm(this, true); return; } markWm(this, false); return arguments.length === 0 ? _f.call(this) : _f.apply(this, arguments); }; } const _ft = proto.__qxOrigFillText || proto.fillText; if (_ft) { proto.__qxOrigFillText = _ft; proto.fillText = function (t) { if (isDemoTxt(this, t, false)) { markWm(this, true); return; } markWm(this, false); return _ft.apply(this, arguments); }; } const _st = proto.__qxOrigStrokeText || proto.strokeText; if (_st) { proto.__qxOrigStrokeText = _st; proto.strokeText = function (t) { if (isDemoTxt(this, t, true)) { markWm(this, true); return; } markWm(this, false); return _st.apply(this, arguments); }; } const _di = proto.__qxOrigDrawImage || proto.drawImage; if (_di) { proto.__qxOrigDrawImage = _di; proto.drawImage = function (img) { if (isDrawWm(img)) { markWm(this, true); return; } markWm(this, false); return _di.apply(this, arguments); }; } const _cp = proto.__qxOrigCreatePattern || proto.createPattern; if (_cp) { proto.__qxOrigCreatePattern = _cp; proto.createPattern = function (img) { if (isDrawWm(img)) { markWm(this, true); return null; } return _cp.apply(this, arguments); }; } }; const patchGl = (proto) => { if (!proto || proto.__zeroxWebGlDrawPatchedV3) return; proto.__zeroxWebGlDrawPatchedV3 = true; const _de = proto.__qxOrigDrawElements || proto.drawElements; if (_de) { proto.__qxOrigDrawElements = _de; proto.drawElements = function (m, count) { if (!window.__qxExtPaused && (count === 1710 || (count > 0 && count % 1710 === 0 && count <= 17100))) { window.__qxWmSkipped = (window.__qxWmSkipped || 0) + 1; return; } return _de.apply(this, arguments); }; } const _da = proto.__qxOrigDrawArrays || proto.drawArrays; if (_da) { proto.__qxOrigDrawArrays = _da; proto.drawArrays = function (m, f, count) { if (!window.__qxExtPaused && (count === 1710 || (count > 0 && count % 1710 === 0 && count <= 17100))) { window.__qxWmSkipped = (window.__qxWmSkipped || 0) + 1; return; } return _da.apply(this, arguments); }; } }; window.__qxPatchCanvasWin = function (w) { try { if (!w) return; if (typeof w.createImageBitmap === "function" && !w.__qxCreateBitmapPatched) { w.__qxCreateBitmapPatched = true; const ocib = w.createImageBitmap; w.createImageBitmap = function (src) { const fl = isDrawWm(src); return ocib.apply(this, arguments).then((bmp) => { if (fl && bmp) try { bmp.__qxDemoWmAsset = true; } catch (_) {} return bmp; }); }; } if (typeof w.Path2D !== "undefined") { hookPathProto(w.Path2D.prototype); if (!w.__qxPath2DCtorPatched) { w.__qxPath2DCtorPatched = true; const OP2 = w.Path2D; w.Path2D = function Path2D(arg) { const inst = arguments.length === 0 ? new OP2() : new OP2(arg); if (typeof arg === "string") { resetPT(inst); const curves = arg.match(/[CcQqSsTtAa]/g); const lines = arg.match(/[MmLlHhVv]/g); inst._qxCurveOps = curves ? curves.length : 0; inst._qxLineOps = lines ? lines.length : 0; if (inst._qxCurveOps >= 1 || inst._qxLineOps >= 7) { inst._qxMinX = 0; inst._qxMaxX = 120; inst._qxMinY = 0; inst._qxMaxY = 120; } } else if (arg && typeof arg === "object") { inst._qxCurveOps = arg._qxCurveOps || 0; inst._qxLineOps = arg._qxLineOps || 0; inst._qxRectOps = arg._qxRectOps || 0; inst._qxMinX = arg._qxMinX ?? Infinity; inst._qxMaxX = arg._qxMaxX ?? -Infinity; inst._qxMinY = arg._qxMinY ?? Infinity; inst._qxMaxY = arg._qxMaxY ?? -Infinity; } return inst; }; w.Path2D.prototype = OP2.prototype; } } const HCE = w.HTMLCanvasElement; if (typeof HCE !== "undefined" && !HCE.prototype.__zeroxEarlyContextPatchedV4) { HCE.prototype.__zeroxEarlyContextPatchedV4 = true; const ogc = HCE.prototype.__qxOrigGetContext || HCE.prototype.getContext; HCE.prototype.__qxOrigGetContext = ogc; HCE.prototype.getContext = function (type) { if (!window.__qxExtPaused && (type === "webgl" || type === "webgl2" || type === "experimental-webgl")) return null; const ctx = ogc.apply(this, arguments); if (ctx && (type === "2d" || type === "experimental-2d") && !ctx.__zeroxProtoWatermarkBlockedV4 && !ctx.__zeroxWatermarkBlockedV4) { ctx.__zeroxWatermarkBlockedV4 = true; patch2d(ctx); } return ctx; }; } const OCE = w.OffscreenCanvas; if (typeof OCE !== "undefined" && OCE.prototype && !OCE.prototype.__zeroxEarlyOffscreenPatchedV4) { OCE.prototype.__zeroxEarlyOffscreenPatchedV4 = true; const oogc = OCE.prototype.__qxOrigGetContext || OCE.prototype.getContext; OCE.prototype.__qxOrigGetContext = oogc; OCE.prototype.getContext = function (type) { if (!window.__qxExtPaused && (type === "webgl" || type === "webgl2" || type === "experimental-webgl")) return null; const ctx = oogc.apply(this, arguments); if (ctx && (type === "2d" || type === "experimental-2d") && !ctx.__zeroxProtoWatermarkBlockedV4 && !ctx.__zeroxWatermarkBlockedV4) { ctx.__zeroxWatermarkBlockedV4 = true; patch2d(ctx); } return ctx; }; } if (typeof w.CanvasRenderingContext2D !== "undefined") patch2d(w.CanvasRenderingContext2D.prototype); if (typeof w.OffscreenCanvasRenderingContext2D !== "undefined") patch2d(w.OffscreenCanvasRenderingContext2D.prototype); if (typeof w.WebGLRenderingContext !== "undefined") patchGl(w.WebGLRenderingContext.prototype); if (typeof w.WebGL2RenderingContext !== "undefined") patchGl(w.WebGL2RenderingContext.prototype); } catch (_) {} }; window.__qxPatchCanvasWin(window); } } catch (_) {} const _setTimeout = window.setTimeout.bind(window); const _setInterval = window.setInterval.bind(window); const _origObserve = MutationObserver.prototype.observe; const _origReplace = History.prototype.replaceState; const _origPush = History.prototype.pushState; let liveMode = true; let urlLockActive = false; let capitalOffset = 0; let realBalanceNum = 0; let realBalanceText = ""; let lastWrittenDisplay = null; window.__qxGetLiveMode = () => liveMode; const resolveHref = (u) => { try { return new URL(u instanceof URL ? u.href : String(u), location.href).href; } catch (_) { return ""; } }; const wrapHistory = (origFn, nativeFn) => {   const fn = function (state, title, url) {     if (urlLockActive && liveMode && url != null) {       const full = resolveHref(url);       if (/\/demo-trade\b/i.test(full)) {         const next = full.replace(/\/demo-trade\b/i, "/trade");         if (next === location.href) return;         return nativeFn.call(this, state, title, next);       }     }     return origFn.apply(this, arguments);   };   try { Object.defineProperty(fn, "toString", { value: () => "function () { [native code] }" }); } catch (_) {}   return fn; }; const lockHistoryMethod = (obj, prop, nativeFn) => {   try {     let cur = wrapHistory(nativeFn, nativeFn);     Object.defineProperty(obj, prop, { configurable: true, get: () => cur, set: (v) => { if (typeof v === "function") cur = wrapHistory(v, nativeFn); } });   } catch (_) {} }; lockHistoryMethod(History.prototype, "replaceState", _origReplace); lockHistoryMethod(History.prototype, "pushState", _origPush); const isMenuTarget = (el) => {   try {     if (!el) return false;     const tag = el.tagName || el.host?.tagName || el.getRootNode?.()?.host?.tagName || "";     return /^QX-/i.test(tag);   } catch (_) {}   return false; }; try {   MutationObserver.prototype.observe = function (target, opts) {     if (isMenuTarget(target)) return;     return _origObserve.call(this, target, opts);   };   Object.defineProperty(MutationObserver.prototype.observe, "toString", { value: () => "function observe() { [native code] }" }); } catch (_) {} const allAnyShadows = (window.__qxAnyShadows = window.__qxAnyShadows || new Set()); const origAttach = Element.prototype.attachShadow; Element.prototype.attachShadow = function (a) {   if (a) a.mode = "open";   const s = origAttach.call(this, a || { mode: "open" });   allAnyShadows.add(s);   try {     this.__zeroxShadowRoot = s;     if (!window.__qxShadowMap) window.__qxShadowMap = new WeakMap();     window.__qxShadowMap.set(this, s);     if (!window.__qxAllShadowRoots) window.__qxAllShadowRoots = [];     if (window.__qxAllShadowRoots.length < 64 && !window.__qxAllShadowRoots.includes(s)) window.__qxAllShadowRoots.push(s);     if (typeof window.__qxOnShadowAttached === "function") window.__qxOnShadowAttached(this, s);   } catch (_) {}   if (this.tagName === "QX-USERMENU-TRIGGER") { window.qxUsermenuShadow = s; window.__qxUsermenuShadow = s; }   return s; }; try { Object.defineProperty(Element.prototype.attachShadow, "toString", { value: () => "function attachShadow() { [native code] }" }); } catch (_) {} window.__qxGetShadowRoot = (el) => { if (!el) return null; try { return el.shadowRoot || el.__zeroxShadowRoot || (window.__qxShadowMap && window.__qxShadowMap.get(el)) || null; } catch (_) { return null; } }; window.__qxEnsureUsermenuShadow = (el) => window.__qxGetShadowRoot(el) || window.qxUsermenuShadow || window.__qxUsermenuShadow || null; const startLive = () => {   if (window.__qxLiveRunning || window.__qxExtPaused) return;   window.__qxLiveRunning = true;   urlLockActive = true;   lockHistoryMethod(history, "replaceState", _origReplace);   lockHistoryMethod(history, "pushState", _origPush);   const ensureUrl = () => {     if (!urlLockActive || window.__qxExtPaused) return;     try {       if (liveMode && /\/demo-trade\b/i.test(location.pathname)) {         try { sessionStorage.setItem("__qxWasDemoSession", "1"); } catch (_) {}         _origReplace.call(history, history.state, "", location.pathname.replace(/\/demo-trade\b/i, "/trade") + location.search + location.hash);       } else if (!liveMode && /\/trade\b/i.test(location.pathname)) {         _origReplace.call(history, history.state, "", location.pathname.replace(/\/trade\b/i, "/demo-trade") + location.search + location.hash);       }     } catch (_) {}   };   try {     if (window.navigation && window.navigation.addEventListener) {       window.navigation.addEventListener("currententrychange", () => { if (urlLockActive) ensureUrl(); }, true);       window.navigation.addEventListener("navigate", (e) => {         if (!urlLockActive || !liveMode) return;         const dest = e?.destination?.url || "";         if (/\/demo-trade\b/i.test(dest)) { if (e.cancelable) { try { e.preventDefault(); } catch (_) {} } queueMicrotask(ensureUrl); }       }, true);     }   } catch (_) {}   window.addEventListener("popstate", ensureUrl, true);   window.addEventListener("hashchange", ensureUrl, true);   const LIVE_TITLE = "Live trading | Quotex";   const DEMO_TITLE = "Demo trading | Quotex";   const dTitle = Object.getOwnPropertyDescriptor(Document.prototype, "title");   const cData = Object.getOwnPropertyDescriptor(CharacterData.prototype, "data");   const nVal = Object.getOwnPropertyDescriptor(Node.prototype, "nodeValue");   const srInner = Object.getOwnPropertyDescriptor(ShadowRoot.prototype, "innerHTML");   const srSetHtml = typeof ShadowRoot !== "undefined" ? ShadowRoot.prototype.setHTMLUnsafe : null;   const nAppend = Node.prototype.appendChild;   const nInsert = Node.prototype.insertBefore;   const nReplace = Node.prototype.replaceChild;   const dfAppend = typeof DocumentFragment !== "undefined" ? DocumentFragment.prototype.append : null;   const dfPrepend = typeof DocumentFragment !== "undefined" ? DocumentFragment.prototype.prepend : null;   const dfReplaceChildren = typeof DocumentFragment !== "undefined" ? DocumentFragment.prototype.replaceChildren : null;   const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "SVG", "CANVAS"]);   const SKIP_IDS = new Set(["settingsPopup", "qxPopupTxOverlay", "qxTxModal", "qx-tx-overlay", "qxAnalyticsModal", "qxNativeAlertModal", "qx-sw-wrap"]);   const tierIds = { standard: "icon-profile-level-standart", pro: "icon-profile-level-pro", vip: "icon-profile-level-vip" };   const parseNum = (raw) => { const s = (raw || "").replace(/[^\d.,]/g, "").replace(/,(?=\d{3}(?:\D|$))/g, "").replace(",", "."); return parseFloat(s) || 0; };   const formatMoney = (num) => { const n = isFinite(num) && num > 0 ? num : 0; return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };   const formatModalMoney = (str) => (str || "$0").replace(/\.00$/, "");   if (typeof window.__qxDemoBalOverride !== "number" || !Number.isFinite(window.__qxDemoBalOverride)) window.__qxDemoBalOverride = 10000;   const getRealSessionBalStr = () => { if (!realBalanceText && typeof window.__qxRealShadowBalText === "string" && window.__qxRealShadowBalText) { realBalanceText = window.__qxRealShadowBalText; realBalanceNum = parseNum(realBalanceText); } if (realBalanceText) return realBalanceText; const sr = window.qxUsermenuShadow || window.__qxUsermenuShadow || document.querySelector("qx-usermenu-trigger")?.shadowRoot; const cur = sr?.querySelector?.(".balance")?.textContent?.trim() || ""; if (cur && cur !== window.__qxLastWrittenBal && cur !== window.__qxLastWrittenDemoBal) return cur; return "$0.00"; };   const getDemoBalStr = () => { const d = (typeof window.__qxDemoBalOverride === "number" && Number.isFinite(window.__qxDemoBalOverride)) ? window.__qxDemoBalOverride : 10000; return formatMoney(Math.max(0, d)); };   const getLiveBalStr = () => { const ov = window.__qxLiveBalOverride; if (ov && ov.enabled && Number.isFinite(ov.amount)) return formatMoney(Math.max(0, ov.amount)); if (capitalOffset !== 0) return formatMoney(Math.max(0, realBalanceNum + capitalOffset)); return getRealSessionBalStr(); };   const getTierFromLiveBalance = () => { try { const val = parseNum(getLiveBalStr()); if (val >= 10000) return "vip"; if (val >= 5000) return "pro"; return "standard"; } catch (_) { return "standard"; } };   const patchHtmlStr = (html) => { if (!liveMode || typeof html !== "string" || !/demo/i.test(html)) return html; return html.replace(/\bname\s+demo\b/gi, "name live").replace(/(<div[^>]*\bname\b[^>]*>)\s*demo\s*(<\/div>)/gi, "$1Live$2"); };   const lockNameEl = (el) => {     if (!el) return;     try {       if (liveMode) {         if (el.classList?.contains("demo")) { el.classList.remove("demo"); el.classList.add("live"); }         if (el.style && el.style.color !== "rgb(15, 175, 89)") el.style.color = "#0faf59";         for (const c of el.childNodes) { if (c.nodeType === 3) { const v = nVal.get.call(c); if (v && /demo/i.test(v)) cData.set.call(c, v.replace(/demo/gi, "Live")); } }       } else {         if (el.classList?.contains("live")) { el.classList.remove("live"); el.classList.add("demo"); }         if (el.style && el.style.color) el.style.color = "";         for (const c of el.childNodes) { if (c.nodeType === 3) { const v = nVal.get.call(c); if (v && /live/i.test(v)) cData.set.call(c, v.replace(/live/gi, "Demo")); } }       }     } catch (_) {}   };   const fixBalanceInShadow = (root) => {     try {       const balEl = root.querySelector && root.querySelector(".balance");       if (!balEl) return;       const ov = window.__qxLiveBalOverride;       for (const c of balEl.childNodes) {         if (c.nodeType !== 3) continue;         const cur = (nVal.get.call(c) || "").trim();         if (cur && cur !== lastWrittenDisplay && cur !== window.__qxLastWrittenBal && cur !== window.__qxLastWrittenDemoBal) { realBalanceText = cur; realBalanceNum = parseNum(cur); window.__qxRealShadowBalText = cur; window.__qxRealShadowBalNum = realBalanceNum; }         const hasOv = Boolean((ov && ov.enabled && Number.isFinite(ov.amount)) || capitalOffset !== 0);         if (!liveMode) {           const wantDemo = getDemoBalStr();           if (cur !== wantDemo) { lastWrittenDisplay = wantDemo; window.__qxLastWrittenDemoBal = wantDemo; window.__qxLastWrittenBal = wantDemo; cData.set.call(c, wantDemo); }         } else if (hasOv) {           const want = getLiveBalStr();           if (cur !== want) { lastWrittenDisplay = want; window.__qxLastWrittenBal = want; cData.set.call(c, want); }         } else if (realBalanceText && cur !== realBalanceText) {           lastWrittenDisplay = null; window.__qxLastWrittenBal = null; cData.set.call(c, realBalanceText);         }       }     } catch (_) {}   };   const fixIcon = (root) => {     try {       if (!root || !root.querySelector) return;       const iconSvg = root.querySelector("svg.icon");       if (!iconSvg) return;       const symId = liveMode ? tierIds[getTierFromLiveBalance()] : "icon-academic";       const stateKey = (liveMode ? "live:" : "demo:") + symId;       if (iconSvg.getAttribute("data-qx-tier") === stateKey) return;       iconSvg.setAttribute("data-qx-tier", stateKey);       iconSvg.removeAttribute("viewBox");       const useEl = document.createElementNS("http://www.w3.org/2000/svg", "use");       const href = "/profile/images/spritemap.svg#" + symId;       useEl.setAttribute("href", href);       useEl.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", href);       iconSvg.replaceChildren(useEl);     } catch (_) {}   };   const fixProtectedIconSR = (sr) => {     try {       const useEl = sr.querySelector && sr.querySelector("svg use");       if (!useEl) return;       const curHref = useEl.getAttribute("href") || useEl.getAttribute("xlink:href") || "";       if (!sr.host.dataset.qxOrigHref && curHref) sr.host.dataset.qxOrigHref = curHref;       const origHref = sr.host.dataset.qxOrigHref || "";       if (!/standar|pro\b|vip|academic|level/i.test(origHref) || /eye|caret|pencil|refresh/i.test(origHref)) return;       const tier = liveMode ? getTierFromLiveBalance() : "standard";       const wantHref = liveMode ? ("/profile/images/spritemap.svg#" + tierIds[tier]) : origHref;       if (curHref !== wantHref) { useEl.setAttribute("href", wantHref); useEl.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", wantHref); }     } catch (_) {}   };   const getTextNodeInsideSR = (sr) => {     const sp = sr.querySelector && sr.querySelector("span");     if (sp) { for (const c of sp.childNodes) { if (c.nodeType === 3 && (nVal.get.call(c) || "").trim()) return c; } }     const w = document.createTreeWalker(sr, 5, { acceptNode: (n) => n.nodeType === 1 ? (n.tagName === "STYLE" || n.tagName === "SCRIPT" ? 2 : 3) : 1 });     let node;     while ((node = w.nextNode())) { if ((nVal.get.call(node) || "").trim()) return node; }     return null;   };   const fixProtectedTextSR = (sr) => {     try {       const tn = getTextNodeInsideSR(sr);       if (!tn) return;       const cur = (nVal.get.call(tn) || "").trim();       if (!sr.host.dataset.qxOrigTxt || /^:export/i.test(sr.host.dataset.qxOrigTxt)) sr.host.dataset.qxOrigTxt = cur;       const orig = sr.host.dataset.qxOrigTxt || cur;       const tier = liveMode ? getTierFromLiveBalance() : "standard";       let want = orig;       if (/^(STANDARD|PRO|VIP)\s*:?$/i.test(orig)) { want = liveMode ? (tier === "vip" ? "vip:" : tier === "pro" ? "pro:" : "standard:") : orig; }       else if (/^\+\d+%\s*profit$/i.test(orig)) { want = liveMode ? (tier === "vip" ? "+4% profit" : tier === "pro" ? "+2% profit" : "+0% profit") : "+0% profit"; }       else if (/^[\$€£₹]?\s*[\d,]+(?:\.\d{1,2})?$/.test(orig)) {         const li = sr.host.closest && sr.host.closest("li");         const anchor = li ? li.querySelector("a[href], a[data-qx-orig-href], a[data-qx-orig-live-href], [data-qx-row], [data-qx-account]") : (sr.host.closest && sr.host.closest("a[href], a[data-qx-orig-href], a[data-qx-orig-live-href], [data-qx-row], [data-qx-account]"));         const aHref = anchor ? (anchor.getAttribute("href") || anchor.dataset?.qxOrigHref || anchor.dataset?.qxOrigLiveHref || "") : "";         const isDemoRowHost = Boolean((anchor && (/demo-trade/i.test(aHref) || anchor.dataset?.qxRow === "demo" || anchor.getAttribute?.("data-qx-account") === "demo")) || (sr.host.closest && sr.host.closest("[data-qx-row='demo'], [data-qx-account='demo']")));         const isLiveRowHost = Boolean(!isDemoRowHost && ((anchor && !/demo-trade/i.test(aHref)) || (sr.host.closest && sr.host.closest("[data-qx-row='live'], [data-qx-account='live']"))));         if (isDemoRowHost) {           if (!realBalanceText && orig && orig !== getDemoBalStr() && orig !== window.__qxLastWrittenDemoBal && parseNum(orig) > 0) { realBalanceText = orig; realBalanceNum = parseNum(orig); window.__qxRealShadowBalText = orig; window.__qxRealShadowBalNum = realBalanceNum; }           want = getDemoBalStr();         } else if (isLiveRowHost) {           const balNow = getLiveBalStr();           const hasOv = Boolean(window.__qxLiveBalOverride?.enabled || capitalOffset !== 0);           if (parseNum(balNow) > 0 || hasOv) want = balNow;         }       }       if (cur !== want) cData.set.call(tn, want);     } catch (_) {}   };   const fixOptionSR = (sr) => {     try {       const host = sr.host;       const a = host && host.closest && host.closest("a[href], a[data-qx-orig-href], a[data-qx-orig-live-href]");       if (!a) return;       const hrefVal = a.getAttribute("href") || a.dataset?.qxOrigHref || a.dataset?.qxOrigLiveHref || "";       const isDemoRow = /demo-trade/i.test(hrefVal);       const wantOn = liveMode ? !isDemoRow : isDemoRow;       const rootEl = sr.querySelector(".root");       if (rootEl) {         if (wantOn && !rootEl.classList.contains("checked")) rootEl.classList.add("checked");         else if (!wantOn && rootEl.classList.contains("checked")) rootEl.classList.remove("checked");       }     } catch (_) {}   };   const fixNodeTree = (node) => {     if (!node || typeof node !== "object") return;     try {       const hostTag = typeof ShadowRoot !== "undefined" && node instanceof ShadowRoot ? (node.host?.tagName || "") : "";       if (hostTag === "QX-PROTECTED-ICON") { fixProtectedIconSR(node); return; }       if (hostTag === "QX-PROTECTED-TEXT") { fixProtectedTextSR(node); return; }       if (hostTag === "QX-USERMENU-ACCOUNT-OPTION") { fixOptionSR(node); return; }       if (node.classList?.contains?.("name")) lockNameEl(node);       if (node.querySelectorAll) { for (const el of node.querySelectorAll(".name")) lockNameEl(el); }       fixBalanceInShadow(node);       fixIcon(node);     } catch (_) {}   };   const guardedShadows = new Set();   const guardSR = (s) => {     if (!s || s.__qxGuarded) return;     s.__qxGuarded = true;     guardedShadows.add(s);     let fixing = false;     const ourObs = new MutationObserver(() => { if (fixing || window.__qxExtPaused) return; fixing = true; try { fixNodeTree(s); } finally { ourObs.takeRecords(); fixing = false; } });     _origObserve.call(ourObs, s, { childList: true, subtree: true, characterData: true, attributes: true });     fixNodeTree(s);   };   try {     if (srInner?.set && typeof ShadowRoot !== "undefined") {       Object.defineProperty(ShadowRoot.prototype, "innerHTML", { configurable: true, get() { return srInner.get.call(this); }, set(html) { const res = srInner.set.call(this, this.__qxGuarded ? patchHtmlStr(html) : html); if (this.__qxGuarded) fixNodeTree(this); return res; } });     }     if (srSetHtml && typeof ShadowRoot !== "undefined") {       ShadowRoot.prototype.setHTMLUnsafe = function (html) { const res = srSetHtml.call(this, this.__qxGuarded ? patchHtmlStr(html) : html); if (this.__qxGuarded) fixNodeTree(this); return res; };     }     const patchEntries = [[Node.prototype, "appendChild", nAppend], [Node.prototype, "insertBefore", nInsert], [Node.prototype, "replaceChild", nReplace]];     if (typeof DocumentFragment !== "undefined") { patchEntries.push([DocumentFragment.prototype, "append", dfAppend], [DocumentFragment.prototype, "prepend", dfPrepend], [DocumentFragment.prototype, "replaceChildren", dfReplaceChildren]); }     for (const [proto, name, fn] of patchEntries) {       if (!fn) continue;       proto[name] = function (...args) { if (this && this.__qxGuarded) { for (const a of args) fixNodeTree(a); } const res = fn.apply(this, args); if (this && this.__qxGuarded) fixNodeTree(this); return res; };     }   } catch (_) {}   try {     Object.defineProperty(document, "title", { configurable: true, get: () => DEMO_TITLE, set: () => DEMO_TITLE });     Object.defineProperty(Document.prototype, "title", { configurable: true, get: () => DEMO_TITLE, set: () => DEMO_TITLE });   } catch (_) {}   let myTitle = null;   const ensureTitle = () => {     if (window.__qxExtPaused) return;     try {       const want = liveMode ? LIVE_TITLE : DEMO_TITLE;       const html = document.documentElement;       const head = document.head;       if (!html || !head) return;       if (!myTitle) { myTitle = document.getElementById("qx-live-title") || document.createElement("title"); myTitle.id = "qx-live-title"; nAppend.call(myTitle, document.createTextNode(want)); }       if (myTitle.parentNode !== html || myTitle.nextElementSibling !== head) nInsert.call(html, myTitle, head);       if (!myTitle.firstChild || myTitle.firstChild.nodeType !== 3) nAppend.call(myTitle, document.createTextNode(want));       else if (nVal.get.call(myTitle.firstChild) !== want) cData.set.call(myTitle.firstChild, want);       if (dTitle && dTitle.get.call(document) !== want) dTitle.set.call(document, want);     } catch (_) {}   };   const syncDropdownRows = () => {     if (!document.body) return;     const getOptRow = (o) => o && o.closest ? (o.closest("a[href], a[data-qx-orig-href], a[data-qx-orig-live-href]") || o.closest("[data-qx-account], .usermenu__select-item, [class*='select-item'], li, [role='menuitem'], [role='option']")) : null;     const opts = [...document.querySelectorAll("qx-usermenu-account-option")];     let liveOpt = opts.find((o) => { const a = o.closest("a[href], a[data-qx-orig-href], a[data-qx-orig-live-href]"); const hv = a ? (a.getAttribute("href") || a.dataset?.qxOrigHref || a.dataset?.qxOrigLiveHref || "") : ""; return a && !/demo-trade/i.test(hv); });     let demoOpt = opts.find((o) => { const a = o.closest("a[href], a[data-qx-orig-href], a[data-qx-orig-live-href]"); const hv = a ? (a.getAttribute("href") || a.dataset?.qxOrigHref || a.dataset?.qxOrigLiveHref || "") : ""; return a && /demo-trade/i.test(hv); });     if (!liveOpt) liveOpt = opts.find((o) => { const r = getOptRow(o); return r && (r.getAttribute("data-qx-account") === "live" || /\blive\s+account\b/i.test(r.textContent || "")); });     if (!demoOpt) demoOpt = opts.find((o) => { const r = getOptRow(o); return r && (r.getAttribute("data-qx-account") === "demo" || /\bdemo\s+account\b/i.test(r.textContent || "")); });     let liveA = liveOpt ? (liveOpt.closest("a[href], a[data-qx-orig-href], a[data-qx-orig-live-href]") || getOptRow(liveOpt)) : document.querySelector("[data-qx-row='live'], [data-qx-account='live']");     let demoA = demoOpt ? (demoOpt.closest("a[href], a[data-qx-orig-href], a[data-qx-orig-live-href]") || getOptRow(demoOpt)) : document.querySelector("[data-qx-row='demo'], [data-qx-account='demo']");     if (!liveA || !demoA || liveA === demoA) return;     liveA.dataset.qxRow = "live";     demoA.dataset.qxRow = "demo";     if (liveMode) { liveA.classList.add("active"); demoA.classList.remove("active"); } else { liveA.classList.remove("active"); demoA.classList.add("active"); }     if (liveOpt.shadowRoot) { guardSR(liveOpt.shadowRoot); fixOptionSR(liveOpt.shadowRoot); }     if (demoOpt.shadowRoot) { guardSR(demoOpt.shadowRoot); fixOptionSR(demoOpt.shadowRoot); }     const demoBox = demoA.closest("li") || demoA.parentElement;     const liveBox = liveA.closest("li") || liveA.parentElement;     const wantDemoBal = getDemoBalStr();     const demoPts = demoBox ? demoBox.querySelectorAll("qx-protected-text") : [];     for (const dp of demoPts) {       if (!dp.shadowRoot) continue;       const preTn = getTextNodeInsideSR(dp.shadowRoot);       const preSp = dp.shadowRoot.querySelector("span");       const preTxt = preTn ? (nVal.get.call(preTn) || "").trim() : (preSp ? preSp.textContent.trim() : "");       if (preTxt && (/^[\$€£₹]?\s*[\d,]+(?:\.\d{1,2})?$/.test(preTxt) || dp.dataset.qxIsBal === "1") && !dp.dataset.qxOrigTxt && dp.dataset.qxDemoWritten !== "1" && preTxt !== wantDemoBal && preTxt !== window.__qxLastWrittenDemoBal) {         dp.dataset.qxOrigTxt = preTxt;         if (parseNum(preTxt) > 0) { realBalanceText = preTxt; realBalanceNum = parseNum(preTxt); window.__qxRealShadowBalText = preTxt; window.__qxRealShadowBalNum = realBalanceNum; }       }       guardSR(dp.shadowRoot);       const dTn = getTextNodeInsideSR(dp.shadowRoot);       const dSp = dp.shadowRoot.querySelector("span");       const dTxt = dTn ? (nVal.get.call(dTn) || "").trim() : (dSp ? dSp.textContent.trim() : "");       if (/^[\$€£₹]?\s*[\d,]+(?:\.\d{1,2})?$/.test(dTxt) || dp.dataset.qxIsBal === "1") {         dp.dataset.qxIsBal = "1";         if (!dp.dataset.qxOrigTxt && dp.dataset.qxDemoWritten !== "1" && dTxt !== wantDemoBal && dTxt !== window.__qxLastWrittenDemoBal) {           dp.dataset.qxOrigTxt = dTxt;           if (dTxt && parseNum(dTxt) > 0) { realBalanceText = dTxt; realBalanceNum = parseNum(dTxt); window.__qxRealShadowBalText = dTxt; window.__qxRealShadowBalNum = realBalanceNum; }         }         if (dTn && dTxt !== wantDemoBal) { window.__qxLastWrittenDemoBal = wantDemoBal; dp.dataset.qxDemoWritten = "1"; cData.set.call(dTn, wantDemoBal); }         else if (!dTn && dSp && dTxt !== wantDemoBal) { window.__qxLastWrittenDemoBal = wantDemoBal; dp.dataset.qxDemoWritten = "1"; dSp.textContent = wantDemoBal; }       }     }     const wantLiveBal = getLiveBalStr();     const hasOv = Boolean(window.__qxLiveBalOverride?.enabled || capitalOffset !== 0);     const livePts = liveBox ? liveBox.querySelectorAll("qx-protected-text") : [];     for (const lp of livePts) {       if (!lp.shadowRoot) continue;       guardSR(lp.shadowRoot);       const lTn = getTextNodeInsideSR(lp.shadowRoot);       const lSp = lp.shadowRoot.querySelector("span");       if (lTn) {         const curL = (nVal.get.call(lTn) || "").trim();         if (/^[\$€£₹]?\s*[\d,]+(?:\.\d{1,2})?$/.test(curL) || lp.dataset.qxIsBal === "1") {           lp.dataset.qxIsBal = "1";           if (!lp.dataset.qxOrigTxt) lp.dataset.qxOrigTxt = curL;           if (curL !== wantLiveBal && (parseNum(wantLiveBal) > 0 || hasOv)) cData.set.call(lTn, wantLiveBal);         }       } else if (lSp && (/^[\$€£₹]?\s*[\d,]+(?:\.\d{1,2})?$/.test(lSp.textContent.trim()) || lp.dataset.qxIsBal === "1")) {         lp.dataset.qxIsBal = "1";         if (lSp.textContent.trim() !== wantLiveBal && (parseNum(wantLiveBal) > 0 || hasOv)) lSp.textContent = wantLiveBal;       }     }   };   const syncAccountLevelsModal = () => {     if (!document.body) return;     const w = document.createTreeWalker(document.body, 4);     let n, heading = null;     while ((n = w.nextNode())) { if (/^\s*Account\s+levels\s*$/i.test(nVal.get.call(n) || "")) { heading = n.parentElement; break; } }     if (!heading) return;     let modal = heading.parentElement;     for (let i = 0; i < 4 && modal; i++) { const twM = document.createTreeWalker(modal, 4); const toks = []; let tnM; while ((tnM = twM.nextNode())) toks.push(nVal.get.call(tnM) || ""); const tc = toks.join(" ") + " " + (modal.textContent || ""); if (/STANDARD/i.test(tc) && /\bPRO\b/i.test(tc) && /\bVIP\b/i.test(tc)) break; modal = modal.parentElement; }     if (!modal) return;     const tier = liveMode ? getTierFromLiveBalance() : "standard";     const badges = [];     const bw = document.createTreeWalker(modal, 4);     let bn;     while ((bn = bw.nextNode())) { const t = (nVal.get.call(bn) || "").trim(); if (/^(ACTIVE|INACTIVE)$/i.test(t) && bn.parentElement) badges.push({ tn: bn, el: bn.parentElement, txt: t }); }     if (badges.length === 3) {       const activeIdx = tier === "vip" ? 2 : tier === "pro" ? 1 : 0;       const activeStyle = badges.find((b) => /^ACTIVE$/i.test(b.txt))?.el.className || badges[0].el.className;       const inactiveStyle = badges.find((b) => /^INACTIVE$/i.test(b.txt))?.el.className || badges[1].el.className;       badges.forEach((b, idx) => {         const wantOn = idx === activeIdx;         const wantTxt = wantOn ? "ACTIVE" : "INACTIVE";         const wantCls = wantOn ? activeStyle : inactiveStyle;         if (b.el.className !== wantCls) b.el.className = wantCls;         if (nVal.get.call(b.tn).trim() !== wantTxt) cData.set.call(b.tn, wantTxt);       });     }   };   const fixAllShadows = () => {     syncDropdownRows();     syncAccountLevelsModal();     if (window.qxUsermenuShadow) guardSR(window.qxUsermenuShadow);     if (window.__qxUsermenuShadow) guardSR(window.__qxUsermenuShadow);     for (const sr of allAnyShadows) { if (sr && sr.host && sr.host.isConnected && /^QX-/i.test(sr.host.tagName)) guardSR(sr); }     if (Array.isArray(window.__qxAllShadowRoots)) { for (const sr of window.__qxAllShadowRoots) { if (sr && sr.host && sr.host.isConnected) guardSR(sr); } }     for (const el of document.querySelectorAll("qx-usermenu-trigger, qx-protected-text, qx-protected-icon, qx-usermenu-account-option")) { if (el.shadowRoot) guardSR(el.shadowRoot); }     for (const sr of guardedShadows) { if (sr.host && sr.host.isConnected) fixNodeTree(sr); }   };   const getSwitchSpriteBase = () => { try { const checkRoot = (rt) => { if (!rt || !rt.querySelectorAll) return ""; for (const u of rt.querySelectorAll("use")) { const h = u.getAttribute("href") || u.getAttribute("xlink:href") || ""; if (h && h.includes("spritemap")) return h.split("#")[0]; } return ""; }; const direct = checkRoot(document); if (direct) return direct; for (const sr of allAnyShadows) { const r = checkRoot(sr); if (r) return r; } } catch (_) {} return "/profile/images/spritemap.svg"; }; const renderSwitchIconHtml = (sym) => { if (sym === "icon-academic") { return '<svg class="qx-sw-cap-icon" viewBox="0 0 24 24" style="width:20px;height:20px;display:block;margin:0 auto 5px;color:#ffffff;fill:#ffffff;" aria-hidden="true"><path fill="currentColor" d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"></path><path fill="currentColor" d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"></path></svg>'; } if (sym === "icon-profile-level-standart") { return '<svg class="qx-sw-live-icon" viewBox="0 0 24 24" style="width:20px;height:20px;display:block;margin:0 auto 5px;color:#0faf59;fill:#0faf59;" aria-hidden="true"><path fill="#0faf59" d="M21.92 2.62a1 1 0 0 0-1.08-.17L2.58 10.22a1.05 1.05 0 0 0 .04 1.94l6.26 2.58 8.93-8.18-7.03 8.98 3.05 6.32a1.05 1.05 0 0 0 1.93-.05L22.09 3.7a1 1 0 0 0-.17-1.08z"></path></svg>'; } const base = getSwitchSpriteBase(); const st = sym === "icon-profile-level-pro" ? "color:#2589ff;" : ""; return '<svg style="width:20px;height:20px;display:block;margin:0 auto 5px;' + st + '"><use href="' + base + '#' + sym + '" xlink:href="' + base + '#' + sym + '"></use></svg>'; }; const showSwitchModal = (toLive) => { const old = document.getElementById("qx-sw-wrap"); if (old) old.remove(); const liveBal = formatModalMoney(getLiveBalStr()); const demoBal = formatModalMoney(getDemoBalStr()); const liveTierSym = tierIds[getTierFromLiveBalance()]; const wrap = document.createElement("div"); wrap.id = "qx-sw-wrap"; wrap.setAttribute("data-qx-sw-modal", "1"); wrap.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(19,23,34,0.58);backdrop-filter:blur(5px);padding:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;"; const fromSym = toLive ? "icon-academic" : liveTierSym; const toSym = toLive ? liveTierSym : "icon-academic"; const fromColor = toLive ? "#ff8a00" : "#0faf59"; const toColor = toLive ? "#0faf59" : "#ff8a00"; const fromName = toLive ? "DEMO ACCOUNT" : "LIVE ACCOUNT"; const toName = toLive ? "LIVE ACCOUNT" : "DEMO ACCOUNT"; const fromAmt = toLive ? demoBal : liveBal; const toAmt = toLive ? liveBal : demoBal; const subTxt = toLive ? "You are now trading on a Live Account" : "You are now trading on a Demo Account"; wrap.innerHTML = '<div style="position:relative;width:100%;max-width:500px;background:#2b3040;color:#fff;border-radius:12px;padding:26px 20px 22px;box-shadow:0 20px 50px rgba(0,0,0,0.45);box-sizing:border-box;">' + '<button type="button" id="qx-sw-x" style="position:absolute;top:14px;right:14px;width:28px;height:28px;background:none;border:none;color:#838a9e;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;line-height:1;">\u2715</button>' + '<div style="font-size:18px;font-weight:700;color:#fff;text-align:left;margin:0 0 18px;">Account type changed</div>' + '<div style="border-top:1px dashed rgba(255,255,255,0.11);margin:0 0 22px;"></div>' + '<div style="text-align:center;">' + '<div style="font-size:14px;color:#98a0b3;margin-bottom:24px;">' + subTxt + '</div>' + '<div style="margin-bottom:10px;opacity:0.45;">' + renderSwitchIconHtml(fromSym) + '<div style="font-size:10.5px;font-weight:700;letter-spacing:0.4px;color:' + fromColor + ';margin-bottom:2px;">' + fromName + '</div>' + '<div style="font-size:15px;font-weight:700;color:#fff;">' + fromAmt + '</div>' + '</div>' + '<div style="margin:12px auto 14px;display:flex;justify-content:center;">' + '<svg width="14" height="16" viewBox="0 0 16 18" fill="none"><path d="M8 1V16M8 16L2 10M8 16L14 10" stroke="#2589ff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' + '</div>' + '<div style="border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.01);border-radius:6px;padding:16px 16px;width:176px;margin:0 auto 24px;box-sizing:border-box;">' + renderSwitchIconHtml(toSym) + '<div style="font-size:10.5px;font-weight:700;letter-spacing:0.4px;color:' + toColor + ';margin-bottom:2px;">' + toName + '</div>' + '<div style="font-size:18px;font-weight:700;color:#fff;">' + toAmt + '</div>' + '</div>' + '<button type="button" id="qx-sw-c" style="width:100%;height:44px;border-radius:6px;background:#3b4154;border:none;color:#fff;font-size:13.5px;font-weight:600;cursor:pointer;">Close</button>' + '</div>' + '</div>'; document.body.appendChild(wrap); const shut = () => wrap.remove(); wrap.querySelector("#qx-sw-x")?.addEventListener("click", shut); wrap.querySelector("#qx-sw-c")?.addEventListener("click", shut); wrap.addEventListener("click", (ev) => { if (ev.target === wrap) shut(); }); };   window.__qxShowSwitchModal = showSwitchModal;   const syncDropdownInHook = () => { try { if (typeof window.__qxSyncAccountDropdown === "function") window.__qxSyncAccountDropdown(true); } catch (_) {} };   const fixNativeSwitchModals = () => {     try {       if (!document.body) return;       const wM = document.createTreeWalker(document.body, 4);       let nM, hM = null;       while ((nM = wM.nextNode())) { if (/^\s*Account\s+type\s+changed\s*$/i.test(nVal.get.call(nM) || "")) { const el = nM.parentElement; if (el && !el.closest("#qx-sw-wrap")) { hM = el; break; } } }       if (!hM) return;       let box = hM.parentElement;       for (let i = 0; i < 4 && box && box !== document.body; i++) { if (/You are now trading/i.test(box.textContent || "")) break; box = box.parentElement; }       if (!box || box === document.body) return;       box.setAttribute("data-qx-sw-modal", "1");       const liveSym = tierIds[getTierFromLiveBalance()];       const svgs = [...box.querySelectorAll("svg")].filter((s) => !s.querySelector("path[stroke='#2589ff']") && !/arrow|close/i.test(s.getAttribute("class") || ""));       for (const s of svgs) {         let blk = s.parentElement;         let kind = "";         for (let k = 0; k < 3 && blk; k++) { const tx = blk.textContent || ""; if (/demo\s*account/i.test(tx) && !/live\s*account/i.test(tx)) { kind = "demo"; break; } if (/live\s*account/i.test(tx) && !/demo\s*account/i.test(tx)) { kind = "live"; break; } blk = blk.parentElement; }         if (kind === "demo" && !s.classList.contains("qx-sw-cap-icon")) {           s.classList.add("qx-sw-cap-icon");           s.setAttribute("viewBox", "0 0 24 24");           s.style.cssText = "width:20px;height:20px;display:block;margin:0 auto 5px;color:#ffffff;fill:#ffffff;";           s.innerHTML = '<path fill="currentColor" d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"></path><path fill="currentColor" d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"></path>';         } else if (kind === "live" && liveSym === "icon-profile-level-standart" && !s.classList.contains("qx-sw-live-icon")) {           s.classList.add("qx-sw-live-icon");           s.setAttribute("viewBox", "0 0 24 24");           s.style.cssText = "width:20px;height:20px;display:block;margin:0 auto 5px;color:#0faf59;fill:#0faf59;";           s.innerHTML = '<path fill="#0faf59" d="M21.92 2.62a1 1 0 0 0-1.08-.17L2.58 10.22a1.05 1.05 0 0 0 .04 1.94l6.26 2.58 8.93-8.18-7.03 8.98 3.05 6.32a1.05 1.05 0 0 0 1.93-.05L22.09 3.7a1 1 0 0 0-.17-1.08z"></path>';         }       }     } catch (_) {}   };   const cleanBody = () => {     if (window.__qxExtPaused) return;     fixAllShadows();     fixNativeSwitchModals();     if (!document.body || !liveMode) return;     const w = document.createTreeWalker(document.body, 5, { acceptNode: (n) => n.nodeType === 1 ? (SKIP.has(n.tagName) || (typeof SVGElement !== "undefined" && n instanceof SVGElement) || (n.id && SKIP_IDS.has(n.id)) || (n.classList && (n.classList.contains("qx-demo-watermark-hidden") || n.classList.contains("grOBD") || n.classList.contains("p0Ijl"))) || n.hasAttribute?.("data-qx-account") || n.dataset?.qxRow ? 2 : 3) : 1 });     let n;     while ((n = w.nextNode())) {       const v = nVal.get.call(n);       if (!v || v.length > 100 || !/demo/i.test(v)) continue;       const p = n.parentElement;       if (p && p.closest && p.closest("[data-qx-row], [data-qx-account], [data-qx-sw-modal], #qx-sw-wrap, .grOBD, .p0Ijl")) continue;       if (/^\s*d\s*e\s*m\s*o\s*$/i.test(v) && p && !p.closest("header, nav, qx-usermenu-trigger, [role=\"menu\"], [role=\"menuitem\"], [role=\"option\"], button, a")) { p.classList.add("qx-demo-watermark-hidden"); continue; }       if (/demo\s*account/i.test(v)) continue;       let s = v.replace(/demo\s*trading/gi, "Live trading").replace(/demo\s*balance/gi, "Live balance");       if (/^\s*demo\s*$/i.test(s)) s = s.replace(/demo/gi, "Live");       if (s !== v) cData.set.call(n, s);     }     syncDropdownInHook();   };   window.__qxSetLiveMode = (val) => { liveMode = Boolean(val); ensureUrl(); fixAllShadows(); ensureTitle(); cleanBody(); syncDropdownInHook(); };   ensureUrl();   fixAllShadows();   ensureTitle();   cleanBody();   const fastIv = _setInterval(() => { if (window.__qxExtPaused) return; ensureUrl(); fixAllShadows(); ensureTitle(); }, 200);   const bodyIv = _setInterval(cleanBody, 700);   window.__qxStopLiveHook = () => { urlLockActive = false; clearInterval(fastIv); clearInterval(bodyIv); };   const openHookFallbackMgr = () => { try { if (typeof window.__qxOpenChangePopup === "function") { window.__qxOpenChangePopup(); return; } let wrap = document.getElementById("settingsPopup"); if (wrap) wrap.remove(); const curRaw = getLiveBalStr(); const curNum = parseNum(curRaw); wrap = document.createElement("div"); wrap.id = "settingsPopup"; wrap.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(15,23,42,0.54);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display','Segoe UI',Roboto,sans-serif;padding:16px;"; const card = document.createElement("div"); card.style.cssText = "width:min(342px,92vw);background:rgba(255,255,255,0.94);backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);color:#0f172a;border-radius:24px;padding:22px 18px 16px;box-shadow:0 28px 72px rgba(0,0,0,0.42),inset 0 1px 0 rgba(255,255,255,0.85);box-sizing:border-box;transition:transform 0.25s cubic-bezier(0.16,1,0.3,1),opacity 0.2s ease;"; const ttl = document.createElement("div"); ttl.textContent = "Quotex Manager"; ttl.style.cssText = "font-size:20px;font-weight:700;letter-spacing:-0.4px;text-align:center;color:#0f172a;"; const devLogoWrap = document.createElement("div"); devLogoWrap.style.cssText = "display:flex;justify-content:center;margin:10px 0 8px;"; const devLink = document.createElement("a"); devLink.href = "https://t.me/tradereyasin7"; devLink.target = "_blank"; devLink.rel = "noopener noreferrer"; devLink.setAttribute("aria-label", "@tradereyasin7"); devLink.style.cssText = "display:inline-flex;width:46px;height:46px;border-radius:50%;overflow:hidden;border:2px solid #0a84ff;box-shadow:0 4px 12px rgba(10,132,255,0.25);text-decoration:none;background:#e2e8f0;"; const devImg = document.createElement("img"); devImg.src = "https://i.postimg.cc/8knPcQ7g/file-00000000ae288211bba3e5e24ee809d2.png"; devImg.alt = ""; devImg.style.cssText = "width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;"; devLink.appendChild(devImg); devLogoWrap.appendChild(devLink); const sub = document.createElement("div"); sub.textContent = "Experience Live Balance at your Quotex account"; sub.style.cssText = "font-size:12px;text-align:center;color:#64748b;margin:0 0 16px;"; const r1 = document.createElement("div"); r1.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px;"; const lbl = document.createElement("div"); lbl.textContent = "Starting Capital"; lbl.style.cssText = "font-size:13.5px;font-weight:600;color:#1e293b;white-space:nowrap;"; const inp = document.createElement("input"); inp.type = "text"; inp.setAttribute("inputmode", "decimal"); inp.value = curNum.toFixed(2); inp.style.cssText = "flex:1;min-width:0;height:40px;padding:0 12px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:15px;font-weight:600;color:#0f172a;background:#f8fafc;outline:none;box-sizing:border-box;"; r1.appendChild(lbl); r1.appendChild(inp); const r2 = document.createElement("div"); r2.style.cssText = "display:flex;align-items:center;justify-content:space-between;"; const gear = document.createElement("button"); gear.type = "button"; gear.style.cssText = "width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#f5f3ff,#ede9fe);border:1px solid #ddd6fe;display:flex;align-items:center;justify-content:center;cursor:pointer;"; const gSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); gSvg.setAttribute("viewBox", "0 0 24 24"); gSvg.style.cssText = "width:18px;height:18px;"; const gPath = document.createElementNS("http://www.w3.org/2000/svg", "path"); gPath.setAttribute("fill", "#7c3aed"); gPath.setAttribute("d", "M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.37 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.57 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.48.48 0 0 0-.12-.61l-2.03-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"); gSvg.appendChild(gPath); gear.appendChild(gSvg); const saveBtn = document.createElement("button"); saveBtn.type = "button"; saveBtn.textContent = "Save"; saveBtn.style.cssText = "height:40px;padding:0 24px;border-radius:12px;background:linear-gradient(180deg,#0a84ff,#0066e0);border:none;color:#ffffff;font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 6px 16px rgba(0,122,255,0.3);"; r2.appendChild(gear); r2.appendChild(saveBtn); card.appendChild(ttl); card.appendChild(devLogoWrap); card.appendChild(sub); card.appendChild(r1); card.appendChild(r2); wrap.appendChild(card); document.body.appendChild(wrap); wrap.addEventListener("click", (ev) => { if (ev.target === wrap) wrap.remove(); }); gear.addEventListener("click", () => { if (typeof window.__qxOpenSettingsPopup === "function") { wrap.remove(); window.__qxOpenSettingsPopup("profit"); } else { capitalOffset = 0; lastWrittenDisplay = null; window.__qxLiveBalOverride = { enabled: false, amount: null }; fixAllShadows(); syncDropdownInHook(); sub.textContent = "Reset to real balance"; } }); saveBtn.addEventListener("click", () => { const v = parseFloat(String(inp.value || "").replace(/[^0-9.]/g, "")); if (Number.isFinite(v)) { window.__qxLiveBalOverride = { enabled: true, amount: Math.max(0, v) }; fixAllShadows(); syncDropdownInHook(); } wrap.remove(); }); } catch (_) {} };   const onInteract = (e) => {     if (window.__qxExtPaused) return;     if (e && e.type === "click") {       try {         const path = typeof e.composedPath === "function" ? e.composedPath() : [e.target];         if (path.some((el) => el && el.id && SKIP_IDS.has(el.id))) return;         const btn = path.find((el) => el && el.nodeType === 1 && /^(BUTTON|A|DIV|SPAN)$/i.test(el.tagName || "") && /^\s*change\s*$/i.test((el.textContent || "").trim()));         if (btn) {           const pt = (btn.parentElement?.textContent || "") + " " + (btn.parentElement?.parentElement?.textContent || "");           if (/currency|usd|eur|gbp|inr|bdt|brl|idr|rub|vnd|thb|php|try|ngn|pkr|egp|myr|zar|kzt|uah|mxn|cop/i.test(pt)) {             if (e.cancelable) e.preventDefault();             e.stopPropagation();             if (e.stopImmediatePropagation) e.stopImmediatePropagation();             e.__qxChangeHandled = true;             if (typeof window.__qxOpenChangePopup === "function") window.__qxOpenChangePopup();             else openHookFallbackMgr();             return;           }         }         const row = path.find((el) => el && el.dataset && el.dataset.qxRow);         if (row) {           const rawTarget = path[0];           const tEl = rawTarget && rawTarget.nodeType === 3 ? rawTarget.parentElement : rawTarget;           const isEditCtrl = tEl && tEl.closest && tEl.closest("button, svg[class*=\"edit\"], svg[class*=\"pencil\"], svg[class*=\"refresh\"], [class*=\"edit\"], [class*=\"pencil\"], [class*=\"refresh\"]") && !tEl.closest("input[type=\"radio\"], [role=\"radio\"]");           if (!isEditCtrl) {             if (e.cancelable) e.preventDefault();             e.stopPropagation();             if (e.stopImmediatePropagation) e.stopImmediatePropagation();             const wantLive = row.dataset.qxRow === "live";             const changed = liveMode !== wantLive;             liveMode = wantLive;             ensureUrl();             fixAllShadows();             ensureTitle();             syncDropdownInHook();             const trig = document.querySelector("qx-usermenu-trigger");             if (trig) _setTimeout(() => trig.click(), 20);             if (changed) _setTimeout(() => showSwitchModal(liveMode), 120);             return;           }         }       } catch (_) {}     }     ensureUrl();     fixAllShadows();     _setTimeout(fixAllShadows, 20);     _setTimeout(() => { fixAllShadows(); cleanBody(); }, 80);   };   window.addEventListener("click", onInteract, true);   window.addEventListener("touchend", onInteract, { capture: true, passive: true }); }; const bootWait = _setInterval(() => {   if (window.__qxExtPaused) { clearInterval(bootWait); return; }   const sr = window.qxUsermenuShadow || window.__qxUsermenuShadow || document.querySelector("qx-usermenu-trigger")?.shadowRoot;   if (sr && sr.querySelector(".name")) {     clearInterval(bootWait);     if (!sr.querySelector(".name.demo")) {       const trig = document.querySelector("qx-usermenu-trigger");       if (trig) {         trig.click();         let k = 0;         const wt = _setInterval(() => {           k++;           const da = document.querySelector('a[href*="demo-trade"]');           if (da) {             clearInterval(wt);             da.click();             _setTimeout(() => {               const cb = [...document.querySelectorAll("button")].find((b) => /^\s*close\s*$/i.test(b.textContent || ""));               if (cb) cb.click();               _setTimeout(startLive, 500);             }, 600);           } else if (k > 25) {             clearInterval(wt);             _setTimeout(startLive, 800);           }         }, 80);         return;       }     }     _setTimeout(startLive, 1000);   } }, 300); try { const pendingCode = sessionStorage.getItem("__qxAutoBootCode"); if (pendingCode) { sessionStorage.removeItem("__qxAutoBootCode"); const runMainSuite = () => { if (window.__qxExtBooted) return; try { const s = document.createElement("script"); s.textContent = pendingCode; (document.head || document.documentElement).appendChild(s); s.remove(); } catch (_) {} }; if (document.readyState === "loading") { window.addEventListener("DOMContentLoaded", () => _setTimeout(runMainSuite, 60), { once: true }); } else { _setTimeout(runMainSuite, 60); } } } catch (_) {} }; const runBoot = () => {   window.__qxBootAbortedForWrite = true;   fetch(location.href, { cache: "force-cache" }).then((r) => r.text()).then((html) => {     const hook = "<script>(" + hookFn.toString() + ")()<\/script>";     const safeMain = mainAutoCode ? mainAutoCode.replace(/<\/(script)/gi, "<\\/$1") : "";     const mainTag = safeMain ? "<script>(function(){var b=function(){if(!window.__qxExtBooted){" + safeMain + "}};if(document.readyState===\"loading\"){window.addEventListener(\"DOMContentLoaded\",function(){setTimeout(b,60)},{once:true});}else{setTimeout(b,60);}})();<\/script>" : "";     const idx = html.indexOf("<head>");     let out = idx !== -1 ? html.slice(0, idx + 6) + hook + html.slice(idx + 6) : "<head>" + hook + "</head>" + html;     if (mainTag) { const bIdx = out.lastIndexOf("</body>"); out = bIdx !== -1 ? out.slice(0, bIdx) + mainTag + out.slice(bIdx) : out + mainTag; }     document.open(); document.write(out); document.close();   }).catch(() => { window.qxFastLock = false; window.__qxFastLock = false; window.__qxBootAbortedForWrite = false; }); }; if (!window.__qxHookedBoot && !/\/demo-trade\b/i.test(location.pathname)) {   window.__qxBootAbortedForWrite = true;   const trig = document.querySelector("qx-usermenu-trigger");   if (trig) {     trig.click();     let tries = 0;     const findDemo = setInterval(() => {       tries++;       const demoA = document.querySelector('a[href*="demo-trade"]');       if (demoA) {         clearInterval(findDemo);         demoA.click();         let w = 0;         const waitPath = setInterval(() => {           w++;           if (/\/demo-trade\b/i.test(location.pathname)) { clearInterval(waitPath); setTimeout(runBoot, 450); }           else if (w > 40) { clearInterval(waitPath); runBoot(); }         }, 100);       } else if (tries > 25) {         clearInterval(findDemo);         location.replace(location.origin + "/en/demo-trade");       }     }, 80);     return;   }   location.replace(location.origin + "/en/demo-trade");   return; } runBoot(); })();
if (window.__qxBootAbortedForWrite) return;
window.__qxExtBooted = true;
/* --- 0. PERSISTENT CONFIG, PAUSE HOOKS & POPUP STORAGE SYNC --- */
window.__qxExtPaused = false;
try { pageWin.__qxExtPaused = false; } catch (e) {}
window.__qxPauseServerRelease = function () {
window.__qxExtPaused = true;
try { pageWin.__qxExtPaused = true; } catch (e) {}
lastValidBalance = null;
try {
window.__qxStopLiveHook?.();
window.qxLiveObserver?.disconnect();
window.qxTitleObserver?.disconnect();
document.querySelectorAll('.qx-bonus-banner-hidden').forEach(el => {
el.classList.remove('qx-bonus-banner-hidden');
if (el.style.display === 'none') el.style.removeProperty('display');
if (el.style.visibility === 'hidden') el.style.removeProperty('visibility');
if (el.style.pointerEvents === 'none') el.style.removeProperty('pointer-events');
});
document.getElementById('qx-native-medal-css')?.remove();
document.getElementById('qx-sw-wrap')?.remove();
document.querySelectorAll('[data-qx-synth-dot="1"], .qx-live-trigger-proxy, .qx-fake-tx-container, .qx-tx-toolbar, .qx-custom-user-row, .qx-custom-trader-popover, .qx-profit-line, .qx-card-flag-circle').forEach(el => el.remove());
document.querySelectorAll('.qx-medal-gold, .qx-medal-silver, .qx-medal-bronze, .qx-plain-rank-badge, .qx-hide-medal-el, .qx-hide-orig-el, .qx-demo-watermark-hidden, .qx-proxied-trigger-hidden, .qx-pseudo-demo-hidden, .qx-wm-bg-cleared').forEach(el => {
el.classList.remove('qx-medal-gold', 'qx-medal-silver', 'qx-medal-bronze', 'qx-plain-rank-badge', 'qx-hide-medal-el', 'qx-hide-orig-el', 'qx-demo-watermark-hidden', 'qx-proxied-trigger-hidden', 'qx-pseudo-demo-hidden', 'qx-wm-bg-cleared');
});
document.querySelectorAll('[data-qx-native-medal], [data-qx-native-medal-slot], [data-qx-native-medal-inner]').forEach(el => {
el.removeAttribute('data-qx-native-medal');
el.removeAttribute('data-qx-native-medal-slot');
el.removeAttribute('data-qx-native-medal-inner');
});
document.querySelectorAll('[data-qx-orig-row-class]').forEach(el => {
el.className = el.dataset.qxOrigRowClass;
delete el.dataset.qxOrigRowClass;
});
document.querySelectorAll('[data-qx-orig-chain-class]').forEach(el => {
el.className = el.dataset.qxOrigChainClass;
delete el.dataset.qxOrigChainClass;
['background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'mask-image', '-webkit-mask-image', 'color', 'border', 'border-color', 'border-radius', 'box-shadow', 'width', 'height', 'min-width', 'max-width', 'min-height', 'max-height', 'font-size', 'font-weight', 'line-height', 'padding', 'display', 'align-items', 'justify-content', 'filter', 'opacity'].forEach(p => {
el.style.removeProperty(p);
});
});
document.querySelectorAll('[data-qx-orig-inner-class]').forEach(el => {
el.className = el.dataset.qxOrigInnerClass;
delete el.dataset.qxOrigInnerClass;
['background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'mask-image', '-webkit-mask-image', 'color', 'border', 'border-color', 'border-radius', 'box-shadow', 'width', 'height', 'min-width', 'max-width', 'min-height', 'max-height', 'font-size', 'font-weight', 'line-height', 'padding', 'display', 'align-items', 'justify-content', 'filter', 'opacity'].forEach(p => {
el.style.removeProperty(p);
});
});
document.querySelectorAll('[data-qx-orig-badge-class]').forEach(el => {
el.className = el.dataset.qxOrigBadgeClass;
delete el.dataset.qxOrigBadgeClass;
['background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'mask-image', '-webkit-mask-image', 'color', 'border', 'border-color', 'border-radius', 'box-shadow', 'width', 'height', 'min-width', 'max-width', 'min-height', 'max-height', 'font-size', 'font-weight', 'line-height', 'padding', 'display', 'align-items', 'justify-content', 'filter', 'opacity'].forEach(p => {
el.style.removeProperty(p);
});
});
document.querySelectorAll('[data-qx-orig-slot-class]').forEach(el => {
el.className = el.dataset.qxOrigSlotClass;
delete el.dataset.qxOrigSlotClass;
['background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'mask-image', '-webkit-mask-image', 'color', 'border', 'border-color', 'border-radius', 'box-shadow', 'width', 'height', 'min-width', 'max-width', 'min-height', 'max-height', 'font-size', 'font-weight', 'line-height', 'padding', 'display', 'align-items', 'justify-content', 'filter', 'opacity'].forEach(p => {
el.style.removeProperty(p);
});
});
document.querySelectorAll('[data-qx-orig-medal-chain-class]').forEach(el => {
el.className = el.dataset.qxOrigMedalChainClass;
delete el.dataset.qxOrigMedalChainClass;
['background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'mask-image', '-webkit-mask-image', 'color', 'border', 'border-color', 'border-radius', 'box-shadow', 'width', 'height', 'min-width', 'max-width', 'min-height', 'max-height', 'font-size', 'font-weight', 'line-height', 'padding', 'display', 'align-items', 'justify-content', 'filter', 'opacity'].forEach(p => {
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
} catch (e) {}
};
try { pageWin.__qxPauseServerRelease = window.__qxPauseServerRelease; } catch (e) {}
window.__qxResumeServerRelease = function () {
window.__qxExtPaused = false;
try { pageWin.__qxExtPaused = false; } catch (e) {}
try {
if (typeof fix === 'function' && document.body) fix(true);
if (window.qxLiveObserver && document.body) {
window.qxLiveObserver.observe(document.body, {
childList: true,
subtree: true,
characterData: true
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
if (cfg.applySpoofToLive !== undefined) out.applySpoofToLive = Boolean(cfg.applySpoofToLive);
if (cfg.demoAccountBalance !== undefined) out.demoAccountBalance = cfg.demoAccountBalance;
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
applySpoofToLive: Boolean(legacy.applySpoofToLive),
demoAccountBalance: legacy.demoAccountBalance ?? '10000',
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
applySpoofToLive: false,
demoAccountBalance: '10000',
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
if (panelConfig.demoAccountBalance === null || panelConfig.demoAccountBalance === undefined || String(panelConfig.demoAccountBalance).trim() === '') {
panelConfig.demoAccountBalance = '10000';
}
const parsedInitDemoAcc = parseFloat(String(panelConfig.demoAccountBalance).replace(/[^0-9.]/g, ''));
window.__qxDemoBalOverride = (Number.isFinite(parsedInitDemoAcc) && parsedInitDemoAcc >= 0) ? parsedInitDemoAcc : 10000;
if (panelConfig.applySpoofToLive && panelConfig.spoofDemoBalance !== null && panelConfig.spoofDemoBalance !== undefined) {
const parsedInitOv = parseFloat(String(panelConfig.spoofDemoBalance));
if (Number.isFinite(parsedInitOv) && parsedInitOv >= 0) {
window.__qxLiveBalOverride = { enabled: true, amount: parsedInitOv };
}
}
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
var lastStorageSyncSig = null;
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
/* --- 1. EARLY SHADOW ROOT INTERCEPTOR + DESKTOP/MOBILE HEADER MODE + INLINE TIER SVG --- */
var cachedDesktopMode = null;
var cachedDesktopModeAt = 0;
var cachedDesktopShadowSeen = false;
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
var cachedSpritemapBase = '';
function resolveSpritemapBase(svgEl) {
try {
const ownUse = svgEl && svgEl.querySelector ? svgEl.querySelector('use') : null;
const ownHref = ownUse ? (ownUse.getAttribute('href') || ownUse.getAttribute('xlink:href') || '') : '';
if (ownHref && ownHref.includes('spritemap')) {
const base = ownHref.split('#')[0];
if (base) { cachedSpritemapBase = base; return base; }
}
const rn = svgEl && typeof svgEl.getRootNode === 'function' ? svgEl.getRootNode() : null;
if (rn && rn !== document && rn.querySelectorAll) {
const srUses = rn.querySelectorAll('use');
for (let si = 0; si < srUses.length; si++) {
const sh = srUses[si].getAttribute('href') || srUses[si].getAttribute('xlink:href') || '';
if (sh && sh.includes('spritemap')) {
const base = sh.split('#')[0];
if (base) { cachedSpritemapBase = base; return base; }
}
}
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
svgEl.style.removeProperty('fill');
if (iconId === 'icon-profile-level-standart') {
if (svgEl.style.getPropertyValue('color') === 'rgb(15, 175, 89)' || svgEl.style.getPropertyValue('color') === '#0faf59') {
svgEl.style.removeProperty('color');
}
} else {
svgEl.style.removeProperty('color');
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
if (useEl) {
if (curHref !== href) {
try {
useEl.setAttribute('href', href);
useEl.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', href);
} catch (e) {
svgEl.innerHTML = `<use href="${href}" xlink:href="${href}"></use>`;
}
}
} else {
svgEl.innerHTML = `<use href="${href}" xlink:href="${href}"></use>`;
}
}
function applyLevelSvgToContainer(container, levelId, allowShadowAppend) {
if (!container) return;
const targetCls = levelId || 'icon-profile-level-standart';
const base = resolveSpritemapBase(container);
const href = `${base}#${targetCls}`;
if (allowShadowAppend) {
/* Inside <qx-usermenu-trigger> shadow root: keep ONLY ONE active level icon SVG and hide any duplicate/inactive level or academic SVGs */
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
/* Light DOM header container (.v2KPX / .QE4Zb / .uoy2n / dynamic header trigger) */
const activeShadowOrProxy = Boolean(
document.querySelector('.qx-live-trigger-proxy') ||
[...document.querySelectorAll('qx-usermenu-trigger')].some(t => !t.classList.contains('qx-proxied-trigger-hidden') && getAccessibleShadow(t))
);
const allNonCaretSvgs = [...container.querySelectorAll('svg')].filter(s => {
if (isCaretOrUtilitySvg(s)) return false;
if (s.closest && s.closest('.qx-live-trigger-proxy, .grOBD, .p0Ijl, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qx-sw-wrap, [data-qx-sw-modal]')) return false;
const cls = s.getAttribute('class') || '';
if (/logo|bell|notif|wallet|deposit|menu|burger|close|search|flag|eye/i.test(cls)) return false;
return true;
});
let lightSvgs = allNonCaretSvgs.filter(s => {
const cls = s.getAttribute('class') || '';
const htm = s.innerHTML || '';
return s.classList.contains('icon-academic') || /academic|profile-level|qx-level|demo/i.test(cls) || s.hasAttribute('data-qx-level') || /profile-level|icon-academic/i.test(htm);
});
if (lightSvgs.length === 0 && allNonCaretSvgs.length > 0 && /\$\s*[\d,]+|\b(?:demo|live)\b/i.test(container.textContent || '')) {
lightSvgs = allNonCaretSvgs.slice(0, 1);
}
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
function getHeaderTriggerBoxes() {
const out = new Set();
document.querySelectorAll('qx-usermenu-trigger').forEach(trig => {
out.add(trig);
let p = trig.parentElement;
for (let i = 0; i < 3 && p && p !== document.body && p.tagName !== 'HEADER'; i++) {
out.add(p);
p = p.parentElement;
}
});
document.querySelectorAll('.LVUzh, .M8GqC, ._97GP, .uoy2n, .v2KPX, .QE4Zb').forEach(el => out.add(el));
const mobileAssetBtn = document.getElementById('header-mobile-asset-btn');
if (mobileAssetBtn && mobileAssetBtn.nextElementSibling) {
out.add(mobileAssetBtn.nextElementSibling);
}
return [...out];
}
function dedupeHeaderLevelIcons() {}
const trackedShadowRoots = new Set();
function isHeaderTriggerOrAncestor() { return false; }
function recordTrackedShadowRoot(sr, hostEl) {
if (!sr) return;
trackedShadowRoots.add(sr);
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
if (!h || h.localName === 'qx-usermenu-trigger' || !window.__qxUsermenuShadow) {
window.__qxUsermenuShadow = sr;
if (pageWin && pageWin !== window) pageWin.__qxUsermenuShadow = sr;
}
} catch (e) {}
}
function captureClosedShadowFromNode(el) {
if (!el) return;
try {
if (el.nodeType === 11 && el.host) {
recordTrackedShadowRoot(el, el.host);
attachShadowObserver(el);
return;
}
if (el.nodeType !== 1) return;
const sr = el.shadowRoot || el.__zeroxShadowRoot || (window.__qxShadowMap && window.__qxShadowMap.get(el)) || (pageWin && pageWin.__qxShadowMap && pageWin.__qxShadowMap.get(el)) || null;
if (sr) {
recordTrackedShadowRoot(sr, el);
attachShadowObserver(sr);
}
if (typeof el.getRootNode === 'function') {
const rn = el.getRootNode();
if (rn && rn.nodeType === 11 && rn.host) {
recordTrackedShadowRoot(rn, rn.host);
attachShadowObserver(rn);
}
}
} catch (e) {}
}
function scanHeaderShadowRoots() {
try {
if (Array.isArray(window.__qxAllShadowRoots)) {
window.__qxAllShadowRoots.forEach(sr => { if (sr) captureClosedShadowFromNode(sr); });
}
document.querySelectorAll('qx-usermenu-trigger, qx-usermenu, qx-usermenu-dropdown, [class*="usermenu" i]').forEach(trig => captureClosedShadowFromNode(trig));
if (window.__qxUsermenuShadow) attachShadowObserver(window.__qxUsermenuShadow);
if (pageWin && pageWin.__qxUsermenuShadow) attachShadowObserver(pageWin.__qxUsermenuShadow);
} catch (e) {}
}
function stripZeroWidth(str) {
return typeof str === 'string' ? str.replace(/[\u200B-\u200D\uFEFF\u00AD\u2060]/g, '') : '';
}
function setWritingOwnLiveFlag() {}
function applyLiveBadgeStyle() {}
function replaceSplitDemoTextRuns() {}
function sanitizeHeaderPseudoAndAttrs() {}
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
}
function isDropdownAccountNode(el) {
if (!el || el.nodeType !== 1) return false;
return Boolean(el.closest && el.closest('.grOBD, .p0Ijl, [role="menu"], [role="menuitem"], [role="option"], [data-qx-account], li.RDtBn, li[class*="RdTBn"]'));
}
function sanitizeTriggerLightDom() {}
var __qxShadowSanitizing = false;
var lastObservedShadowBal = null;
const __qxShadowLastSanitizeMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
function sanitizeShadowRootNow(shadow, forceNow) {
if (!shadow || window.__qxExtPaused || __qxShadowSanitizing) return;
const nowShadowTs = performance.now();
if (!forceNow && __qxShadowLastSanitizeMap) {
const prevTs = __qxShadowLastSanitizeMap.get(shadow) || 0;
if (nowShadowTs - prevTs < 250) return;
__qxShadowLastSanitizeMap.set(shadow, nowShadowTs);
} else if (__qxShadowLastSanitizeMap) {
__qxShadowLastSanitizeMap.set(shadow, nowShadowTs);
}
__qxShadowSanitizing = true;
try {
const staleStyle = shadow.querySelector?.('#qx-shadow-anti-demo');
if (staleStyle) staleStyle.remove();
const balEl = shadow.querySelector?.('.balance, .text .balance, [class*="balance"]');
const ov = window.__qxLiveBalOverride;
const uiLiveNow = isUiLiveModeActive();
const demoDispNum = (typeof window.__qxDemoBalOverride === 'number' && Number.isFinite(window.__qxDemoBalOverride))
? window.__qxDemoBalOverride
: 10000;
if (balEl) {
for (let ci = 0; ci < balEl.childNodes.length; ci++) {
const cn = balEl.childNodes[ci];
if (cn.nodeType !== 3) continue;
const cTxt = (cn.nodeValue || '').trim();
if (cTxt && cTxt !== window.__qxLastWrittenBal && cTxt !== window.__qxLastWrittenDemoBal) {
const rn = parseDollarAmount(cTxt);
if (rn !== null && Number.isFinite(rn)) {
window.__qxRealShadowBalText = cTxt;
window.__qxRealShadowBalNum = rn;
}
}
if (!uiLiveNow) {
const wantDemoBal = formatUsd(Math.max(0, demoDispNum));
if (cTxt !== wantDemoBal) {
window.__qxLastWrittenDemoBal = wantDemoBal;
window.__qxLastWrittenBal = wantDemoBal;
cn.nodeValue = wantDemoBal;
}
} else if (ov && ov.enabled && Number.isFinite(ov.amount)) {
const wantBal = formatUsd(Math.max(0, ov.amount));
if (cTxt !== wantBal) {
window.__qxLastWrittenBal = wantBal;
cn.nodeValue = wantBal;
}
} else if (window.__qxRealShadowBalText && window.__qxLastWrittenBal && cTxt === window.__qxLastWrittenBal) {
window.__qxLastWrittenBal = null;
cn.nodeValue = window.__qxRealShadowBalText;
}
}
}
if (uiLiveNow) {
const rawBalTxt = balEl?.textContent || '';
const balMatch = rawBalTxt.match(/\$\s*([\d,]+(?:\.\d+)?)/);
const parsedBal = balMatch ? parseFloat(balMatch[1].replace(/,/g, '')) : null;
if (parsedBal !== null && Number.isFinite(parsedBal)) {
lastValidBalance = parsedBal;
try { sessionStorage.setItem('__qxLastValidBal', String(parsedBal)); } catch (e) {}
if (!(ov && ov.enabled) && lastObservedShadowBal !== null && parsedBal !== lastObservedShadowBal && typeof trackBalanceDeltaForRealTrades === 'function') {
queueMicrotask(() => {
try {
if (!window.__qxExtPaused) trackBalanceDeltaForRealTrades(parsedBal);
} catch (e) {}
});
}
lastObservedShadowBal = parsedBal;
}
}
const srTxt = (shadow.textContent || '').slice(0, 2200);
if ((/live\s+account/i.test(srTxt) && /demo\s+account/i.test(srTxt)) || /\+\d+%\s*profit/i.test(srTxt)) {
if (typeof syncAccountDropdownState === 'function') {
queueMicrotask(() => {
try { if (!window.__qxExtPaused) syncAccountDropdownState(undefined, true); } catch (e) {}
});
}
}
} catch (e) {}
finally {
__qxShadowSanitizing = false;
}
}
function attachShadowObserver(shadow) {
if (!shadow) return;
recordTrackedShadowRoot(shadow, shadow.host);
if (shadow.__qxShadowObserved) return;
shadow.__qxShadowObserved = true;
sanitizeShadowRootNow(shadow, true);
try {
let pending = false;
const obs = new MutationObserver(() => {
if (window.__qxExtPaused || pending || __qxShadowSanitizing) return;
pending = true;
requestAnimationFrame(() => {
try {
if (!window.__qxExtPaused) sanitizeShadowRootNow(shadow, false);
try { obs.takeRecords(); } catch (e) {}
} finally {
pending = false;
}
});
});
shadow.__qxObs = obs;
obs.observe(shadow, {
childList: true,
subtree: true,
characterData: true
});
} catch (e) {}
}
window.__qxOnShadowAttached = function (host, sr) {
try {
if (!sr || window.__qxExtPaused) return;
recordTrackedShadowRoot(sr, host);
attachShadowObserver(sr);
} catch (e) {}
};
scanHeaderShadowRoots();
/* --- 2. EARLY UNIVERSAL BACKGROUND DEMO WATERMARK INTERCEPTOR & CACHED DOM/SVG/CSS SWEEPER --- */
__qxDiagState.wmSkipped = window.__qxWmSkipped || 0;
const __qxCleanBgCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
const __qxCleanSvgCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
(function ensureEarlyWatermarkPatchFallback() {
try {
if (window.__qxEarlyWatermarkPatchedV4) {
if (typeof window.__qxPatchCanvasWin === 'function') {
window.__qxPatchCanvasWin(window);
if (pageWin && pageWin !== window) window.__qxPatchCanvasWin(pageWin);
}
return;
}
window.__qxEarlyWatermarkPatchedV4 = true;
const fontCache = new Map();
const colorCache = new Map();
const parseCanvasFontPx = (fontStr) => {
if (typeof fontStr !== 'string') return 0;
if (fontCache.has(fontStr)) return fontCache.get(fontStr);
let out = 0;
const mPx = fontStr.match(/(\d+(?:\.\d+)?)\s*px/i);
if (mPx) out = parseFloat(mPx[1]);
else {
const mRem = fontStr.match(/(\d+(?:\.\d+)?)\s*(?:rem|em)\b/i);
if (mRem) out = parseFloat(mRem[1]) * 16;
else {
const mPt = fontStr.match(/(\d+(?:\.\d+)?)\s*pt\b/i);
if (mPt) out = parseFloat(mPt[1]) * 1.3333;
else {
const mVw = fontStr.match(/(\d+(?:\.\d+)?)\s*vw\b/i);
if (mVw && window.innerWidth) out = (parseFloat(mVw[1]) / 100) * window.innerWidth;
else {
const mVh = fontStr.match(/(\d+(?:\.\d+)?)\s*vh\b/i);
if (mVh && window.innerHeight) out = (parseFloat(mVh[1]) / 100) * window.innerHeight;
}
}
}
}
if (fontCache.size > 64) fontCache.clear();
fontCache.set(fontStr, out);
return out;
};
const getCanvasVisualScale = (ctx) => {
try {
if (ctx && typeof ctx.getTransform === 'function') {
const m = ctx.getTransform();
if (m) {
const sx = Math.hypot(m.a || 0, m.b || 0);
const sy = Math.hypot(m.c || 0, m.d || 0);
const dpr = window.devicePixelRatio > 0 ? window.devicePixelRatio : 1;
const s = Math.max(sx, sy);
if (s > 0) return Math.max(1, s / dpr);
}
}
} catch (e) {}
return 1;
};
const parseCanvasColorRgba = (styleVal) => {
if (typeof styleVal !== 'string') return null;
if (colorCache.has(styleVal)) return colorCache.get(styleVal);
const s = styleVal.trim().toLowerCase();
let res = null;
if (s.startsWith('rgba(') || s.startsWith('rgb(')) {
const inner = s.slice(s.indexOf('(') + 1, s.lastIndexOf(')'));
if (inner.includes('/')) {
const [lhs, rhs] = inner.split('/');
const nums = lhs.trim().split(/[\s,]+/).map(Number);
const rawA = (rhs || '').trim();
const a = rawA.endsWith('%') ? (parseFloat(rawA) / 100) : parseFloat(rawA);
if (nums.length >= 3 && nums.slice(0, 3).every(Number.isFinite) && Number.isFinite(a)) res = { r: nums[0], g: nums[1], b: nums[2], a };
} else {
const parts = inner.split(',').map(p => parseFloat(p.trim()));
if (parts.length >= 3 && parts.slice(0, 3).every(Number.isFinite)) {
const a = parts.length >= 4 && Number.isFinite(parts[3]) ? parts[3] : 1;
res = { r: parts[0], g: parts[1], b: parts[2], a };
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
if (Number.isFinite(a)) res = { r: 128, g: 128, b: 128, a };
} else if (/^#[0-9a-f]{8}$/i.test(s)) {
res = { r: parseInt(s.slice(1, 3), 16), g: parseInt(s.slice(3, 5), 16), b: parseInt(s.slice(5, 7), 16), a: parseInt(s.slice(7, 9), 16) / 255 };
} else if (/^#[0-9a-f]{6}$/i.test(s)) {
res = { r: parseInt(s.slice(1, 3), 16), g: parseInt(s.slice(3, 5), 16), b: parseInt(s.slice(5, 7), 16), a: 1 };
} else if (/^#[0-9a-f]{4}$/i.test(s)) {
res = { r: parseInt(s[1] + s[1], 16), g: parseInt(s[2] + s[2], 16), b: parseInt(s[3] + s[3], 16), a: parseInt(s[4] + s[4], 16) / 255 };
} else if (/^#[0-9a-f]{3}$/i.test(s)) {
res = { r: parseInt(s[1] + s[1], 16), g: parseInt(s[2] + s[2], 16), b: parseInt(s[3] + s[3], 16), a: 1 };
}
if (colorCache.size > 128) colorCache.clear();
colorCache.set(styleVal, res);
return res;
};
const isLowAlphaCanvasStyle = (styleVal, maxAlpha) => {
const parsed = parseCanvasColorRgba(styleVal);
return Boolean(parsed && Number.isFinite(parsed.a) && parsed.a > 0 && parsed.a <= (maxAlpha || 0.42));
};
const isMutedWatermarkSlateStyle = (styleVal) => {
const p = parseCanvasColorRgba(styleVal);
if (!p) return false;
if (p.a > 0 && p.a <= 0.42) return true;
const mx = Math.max(p.r, p.g, p.b);
const mn = Math.min(p.r, p.g, p.b);
return (mx - mn <= 36) && mx >= 16 && mx <= 105;
};
const resetPathTrack = (obj) => {
obj._qxCurveOps = 0; obj._qxLineOps = 0; obj._qxRectOps = 0;
obj._qxMinX = Infinity; obj._qxMaxX = -Infinity; obj._qxMinY = Infinity; obj._qxMaxY = -Infinity;
};
const expandPathBounds = (obj, x, y) => {
if (typeof x === 'number' && Number.isFinite(x)) { if (x < obj._qxMinX) obj._qxMinX = x; if (x > obj._qxMaxX) obj._qxMaxX = x; }
if (typeof y === 'number' && Number.isFinite(y)) { if (y < obj._qxMinY) obj._qxMinY = y; if (y > obj._qxMaxY) obj._qxMaxY = y; }
};
const hookPathPrimitives = (proto) => {
if (!proto || proto.__qxPathTrackPatched) return;
proto.__qxPathTrackPatched = true;
if (proto.beginPath) { const _bp = proto.beginPath; proto.beginPath = function () { resetPathTrack(this); return _bp.apply(this, arguments); }; }
if (proto.moveTo) { const _mt = proto.moveTo; proto.moveTo = function (x, y) { if (this._qxLineOps === undefined) resetPathTrack(this); this._qxLineOps++; expandPathBounds(this, x, y); return _mt.apply(this, arguments); }; }
if (proto.lineTo) { const _lt = proto.lineTo; proto.lineTo = function (x, y) { if (this._qxLineOps === undefined) resetPathTrack(this); this._qxLineOps++; expandPathBounds(this, x, y); return _lt.apply(this, arguments); }; }
if (proto.bezierCurveTo) { const _bc = proto.bezierCurveTo; proto.bezierCurveTo = function (a, b, c, d, x, y) { if (this._qxCurveOps === undefined) resetPathTrack(this); this._qxCurveOps++; expandPathBounds(this, x, y); expandPathBounds(this, a, b); expandPathBounds(this, c, d); return _bc.apply(this, arguments); }; }
if (proto.quadraticCurveTo) { const _qc = proto.quadraticCurveTo; proto.quadraticCurveTo = function (a, b, x, y) { if (this._qxCurveOps === undefined) resetPathTrack(this); this._qxCurveOps++; expandPathBounds(this, x, y); expandPathBounds(this, a, b); return _qc.apply(this, arguments); }; }
if (proto.arc) { const _ar = proto.arc; proto.arc = function (x, y, r) { if (this._qxCurveOps === undefined) resetPathTrack(this); this._qxCurveOps++; if (typeof r === 'number' && Number.isFinite(r)) { expandPathBounds(this, x - r, y - r); expandPathBounds(this, x + r, y + r); } return _ar.apply(this, arguments); }; }
if (proto.ellipse) { const _el = proto.ellipse; proto.ellipse = function (x, y, rx, ry) { if (this._qxCurveOps === undefined) resetPathTrack(this); this._qxCurveOps++; if (typeof rx === 'number' && typeof ry === 'number') { expandPathBounds(this, x - rx, y - ry); expandPathBounds(this, x + rx, y + ry); } return _el.apply(this, arguments); }; }
if (proto.arcTo) { const _at = proto.arcTo; proto.arcTo = function (x1, y1, x2, y2) { if (this._qxCurveOps === undefined) resetPathTrack(this); this._qxCurveOps++; expandPathBounds(this, x1, y1); expandPathBounds(this, x2, y2); return _at.apply(this, arguments); }; }
if (proto.rect) { const _rc = proto.rect; proto.rect = function () { if (this._qxRectOps === undefined) resetPathTrack(this); this._qxRectOps++; return _rc.apply(this, arguments); }; }
if (proto.addPath) { const _ap = proto.addPath; proto.addPath = function (sub) { if (this._qxCurveOps === undefined) resetPathTrack(this); if (sub && typeof sub === 'object') { this._qxCurveOps += (sub._qxCurveOps || 0); this._qxLineOps += (sub._qxLineOps || 0); this._qxRectOps += (sub._qxRectOps || 0); expandPathBounds(this, sub._qxMinX, sub._qxMinY); expandPathBounds(this, sub._qxMaxX, sub._qxMaxY); } return _ap.apply(this, arguments); }; }
};
const shouldBlockLowAlphaVectorGlyph = (ctx, isStroke, pathArg) => {
if (window.__qxExtPaused || !ctx) return false;
const ga = typeof ctx.globalAlpha === 'number' ? ctx.globalAlpha : 1;
if (ga > 0 && ga < 0.08) return true;
const activeStyle = isStroke ? ctx.strokeStyle : ctx.fillStyle;
const lowAlpha = (ga > 0 && ga <= 0.38) || isLowAlphaCanvasStyle(activeStyle, 0.42);
const mutedOpaque = !lowAlpha && isStroke && isMutedWatermarkSlateStyle(activeStyle);
if (!lowAlpha && !mutedOpaque) return false;
const src = (pathArg && typeof pathArg === 'object' && (pathArg._qxCurveOps !== undefined || pathArg._qxLineOps !== undefined)) ? pathArg : ctx;
const curveOps = src._qxCurveOps || 0;
const lineOps = src._qxLineOps || 0;
const rectOps = src._qxRectOps || 0;
if (rectOps > 0 && curveOps === 0 && lineOps < 7) return false;
if (lowAlpha && curveOps < 1 && lineOps < 7) return false;
if (mutedOpaque && curveOps < 2 && lineOps < 7) return false;
const scale = getCanvasVisualScale(ctx);
const w = Number.isFinite(src._qxMaxX) && Number.isFinite(src._qxMinX) ? Math.abs(src._qxMaxX - src._qxMinX) * scale : 0;
const h = Number.isFinite(src._qxMaxY) && Number.isFinite(src._qxMinY) ? Math.abs(src._qxMaxY - src._qxMinY) * scale : 0;
const hasBounds = Number.isFinite(src._qxMaxY) && Number.isFinite(src._qxMinY);
if (!hasBounds) return lowAlpha;
if (mutedOpaque) return h >= 40 && h <= 340 && w >= 24 && w <= 360;
return h >= 28 || w >= 28;
};
const isSvgWatermarkSrc = (src) => {
if (typeof src !== 'string' || !src) return false;
if (src.includes('qx-') || src.includes('#006a4e') || src.includes('#476d2c') || src.includes('#FF9933')) return false;
const cleanSrc = src.trim().replace(/^url\(\s*['"]?/i, '').replace(/['"]?\s*\)$/i, '');
if (cleanSrc.includes('data:image/svg+xml')) {
let dec = cleanSrc;
try {
const b64m = cleanSrc.match(/data:image\/svg\+xml[^;]*;base64,([A-Za-z0-9+/=_-]+)/i);
if (b64m && b64m[1]) dec = atob(b64m[1].replace(/-/g, '+').replace(/_/g, '/'));
else dec = decodeURIComponent(cleanSrc.replace(/%(?![0-9a-fA-F]{2})/g, '%' + '25'));
} catch (e) {}
return /\bdemo\b/i.test(dec) || /<text[^>]*>\s*d\s*e\s*m\s*o\s*<\/text>/i.test(dec);
}
if (/flag|avatar|profile-level|logo|icon-academic/i.test(cleanSrc)) return false;
return /(?:^|[/_-])watermark(?:[/_.-]|$)|demo[-_]?(?:wm|watermark|bg|overlay|badge|label)|watermark[-_]?demo/i.test(cleanSrc);
};
const isDemoDrawImageArg = (img) => {
if (window.__qxExtPaused || !img) return false;
try {
if (img.__qxDemoWmAsset) return true;
if ((img._qxWmDrawCount || 0) > 0 && (img._qxCleanDrawCount || 0) === 0) return true;
const src = img.currentSrc || img.src || '';
if (typeof src === 'string' && isSvgWatermarkSrc(src)) { img.__qxDemoWmAsset = true; return true; }
const alt = img.alt || (img.getAttribute ? img.getAttribute('alt') : '') || '';
const wmAttr = img.getAttribute ? (img.getAttribute('data-watermark') || img.getAttribute('id') || img.getAttribute('class') || '') : '';
if (/^\s*d\s*e\s*m\s*o\s*$/i.test(alt) || /watermark/i.test(wmAttr)) return true;
} catch (e) {}
return false;
};
const markCanvasWmStat = (ctx, isWm) => {
try {
if (isWm) {
window.__qxWmSkipped = (window.__qxWmSkipped || 0) + 1;
__qxDiagState.wmSkipped = window.__qxWmSkipped;
}
const c = ctx && ctx.canvas;
if (!c) return;
if (isWm) c._qxWmDrawCount = (c._qxWmDrawCount || 0) + 1;
else c._qxCleanDrawCount = (c._qxCleanDrawCount || 0) + 1;
} catch (e) {}
};
const isDemoCanvasWatermark = (ctx, text, isStroke) => {
if (window.__qxExtPaused) return false;
const s = typeof text === 'string' ? text : String(text ?? '');
const compact = s.replace(/[\s\u200b\u00a0._-]+/g, '').toLowerCase();
if (compact.includes('demo')) return true;
if (!compact || /^[-+$€£¥₹\d.,:%/\s]+$/.test(s)) return false;
const visualPx = parseCanvasFontPx(ctx?.font) * getCanvasVisualScale(ctx);
const ga = typeof ctx?.globalAlpha === 'number' ? ctx.globalAlpha : 1;
const activeStyle = isStroke ? ctx?.strokeStyle : ctx?.fillStyle;
const lowAlpha = (ga > 0 && ga <= 0.38) || isLowAlphaCanvasStyle(activeStyle, 0.42);
if ((visualPx >= 14 || lowAlpha) && compact.length >= 1 && compact.length <= 6 && /^[demo]+$/.test(compact)) return true;
if (visualPx >= 34 && compact.length > 0 && compact.length <= 24) return true;
return Boolean(lowAlpha && visualPx >= 20);
};
const patch2dProto = (proto) => {
if (!proto || proto.__zeroxProtoWatermarkBlockedV4) return;
proto.__zeroxProtoWatermarkBlockedV4 = true;
hookPathPrimitives(proto);
const _s = proto.__qxOrigStroke || proto.stroke;
if (_s) { proto.__qxOrigStroke = _s; proto.stroke = function (p) { if (shouldBlockLowAlphaVectorGlyph(this, true, p)) { markCanvasWmStat(this, true); return; } markCanvasWmStat(this, false); return arguments.length === 0 ? _s.call(this) : _s.apply(this, arguments); }; }
const _f = proto.__qxOrigFill || proto.fill;
if (_f) { proto.__qxOrigFill = _f; proto.fill = function (p) { if (shouldBlockLowAlphaVectorGlyph(this, false, typeof p === 'object' ? p : null)) { markCanvasWmStat(this, true); return; } markCanvasWmStat(this, false); return arguments.length === 0 ? _f.call(this) : _f.apply(this, arguments); }; }
const _ft = proto.__qxOrigFillText || proto.fillText;
if (_ft) { proto.__qxOrigFillText = _ft; proto.fillText = function (t) { if (isDemoCanvasWatermark(this, t, false)) { markCanvasWmStat(this, true); return; } markCanvasWmStat(this, false); return _ft.apply(this, arguments); }; }
const _st = proto.__qxOrigStrokeText || proto.strokeText;
if (_st) { proto.__qxOrigStrokeText = _st; proto.strokeText = function (t) { if (isDemoCanvasWatermark(this, t, true)) { markCanvasWmStat(this, true); return; } markCanvasWmStat(this, false); return _st.apply(this, arguments); }; }
const _di = proto.__qxOrigDrawImage || proto.drawImage;
if (_di) { proto.__qxOrigDrawImage = _di; proto.drawImage = function (img) { if (isDemoDrawImageArg(img)) { markCanvasWmStat(this, true); return; } markCanvasWmStat(this, false); return _di.apply(this, arguments); }; }
const _cp = proto.__qxOrigCreatePattern || proto.createPattern;
if (_cp) { proto.__qxOrigCreatePattern = _cp; proto.createPattern = function (img) { if (isDemoDrawImageArg(img)) { markCanvasWmStat(this, true); return null; } return _cp.apply(this, arguments); }; }
};
const patchGl = (proto) => {
if (!proto || proto.__zeroxWebGlDrawPatchedV3) return;
proto.__zeroxWebGlDrawPatchedV3 = true;
const _de = proto.__qxOrigDrawElements || proto.drawElements;
if (_de) { proto.__qxOrigDrawElements = _de; proto.drawElements = function (m, count) { if (!window.__qxExtPaused && (count === 1710 || (count > 0 && count % 1710 === 0 && count <= 17100))) { window.__qxWmSkipped = (window.__qxWmSkipped || 0) + 1; __qxDiagState.wmSkipped = window.__qxWmSkipped; return; } return _de.apply(this, arguments); }; }
const _da = proto.__qxOrigDrawArrays || proto.drawArrays;
if (_da) { proto.__qxOrigDrawArrays = _da; proto.drawArrays = function (m, f, count) { if (!window.__qxExtPaused && (count === 1710 || (count > 0 && count % 1710 === 0 && count <= 17100))) { window.__qxWmSkipped = (window.__qxWmSkipped || 0) + 1; __qxDiagState.wmSkipped = window.__qxWmSkipped; return; } return _da.apply(this, arguments); }; }
};
window.__qxPatchCanvasWin = function (winObj) {
try {
if (!winObj) return;
if (typeof winObj.createImageBitmap === 'function' && !winObj.__qxCreateBitmapPatched) {
winObj.__qxCreateBitmapPatched = true;
const origCib = winObj.createImageBitmap;
winObj.createImageBitmap = function (source) {
const wmFlag = isDemoDrawImageArg(source);
return origCib.apply(this, arguments).then(bmp => { if (wmFlag && bmp) try { bmp.__qxDemoWmAsset = true; } catch (e) {} return bmp; });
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
resetPathTrack(inst);
const curves = arg.match(/[CcQqSsTtAa]/g);
const lines = arg.match(/[MmLlHhVv]/g);
inst._qxCurveOps = curves ? curves.length : 0;
inst._qxLineOps = lines ? lines.length : 0;
if (inst._qxCurveOps >= 1 || inst._qxLineOps >= 7) { inst._qxMinX = 0; inst._qxMaxX = 120; inst._qxMinY = 0; inst._qxMaxY = 120; }
} else if (arg && typeof arg === 'object') {
inst._qxCurveOps = arg._qxCurveOps || 0; inst._qxLineOps = arg._qxLineOps || 0; inst._qxRectOps = arg._qxRectOps || 0;
inst._qxMinX = arg._qxMinX ?? Infinity; inst._qxMaxX = arg._qxMaxX ?? -Infinity; inst._qxMinY = arg._qxMinY ?? Infinity; inst._qxMaxY = arg._qxMaxY ?? -Infinity;
}
return inst;
};
winObj.Path2D.prototype = OrigPath2D.prototype;
}
}
const HCE = winObj.HTMLCanvasElement;
if (typeof HCE !== 'undefined' && !HCE.prototype.__zeroxEarlyContextPatchedV4) {
HCE.prototype.__zeroxEarlyContextPatchedV4 = true;
const origGetContext = HCE.prototype.__qxOrigGetContext || HCE.prototype.getContext;
HCE.prototype.__qxOrigGetContext = origGetContext;
HCE.prototype.getContext = function (type) {
if (!window.__qxExtPaused && (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl')) return null;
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
if (!window.__qxExtPaused && (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl')) return null;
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
} catch (e) {}
})();
function isCssBgSvgDemo(bgVal) {
if (typeof bgVal !== 'string' || !bgVal || bgVal === 'none') return false;
if (bgVal.includes('qx-') || bgVal.includes('#006a4e') || bgVal.includes('#476d2c') || bgVal.includes('#FF9933')) return false;
if (/(?:^|[/_.-])watermark(?:[/_.-]|$)|demo[^a-z0-9]*\.svg|demo[-_]?(?:wm|watermark|bg|overlay|badge|label)|watermark[-_]?demo/i.test(bgVal)) return true;
if (!bgVal.includes('data:image/svg+xml')) return false;
let dec = bgVal;
try {
const b64m = bgVal.match(/data:image\/svg\+xml[^;]*;base64,([A-Za-z0-9+/=_-]+)/i);
if (b64m && b64m[1]) dec = atob(b64m[1].replace(/-/g, '+').replace(/_/g, '/'));
else {
const startIdx = bgVal.indexOf('data:image/svg+xml');
const tail = startIdx >= 0 ? bgVal.slice(startIdx) : bgVal;
dec = decodeURIComponent(tail.replace(/%(?![0-9a-fA-F]{2})/g, '%' + '25'));
}
} catch (e) {}
return /\bdemo\b/i.test(dec) || /<text[^>]*>\s*d\s*e\s*m\s*o\s*<\/text>/i.test(dec);
}
function sweepWatermarkRoot(rootNode, now, force) {
if (!rootNode || typeof rootNode.querySelectorAll !== 'function') return;
const svgs = rootNode.querySelectorAll('svg');
for (let i = 0; i < svgs.length && i < 160; i++) {
const svg = svgs[i];
if (!svg || svg.classList.contains('qx-demo-watermark-hidden')) continue;
if (!force && __qxCleanSvgCache) {
const prevSvgTs = __qxCleanSvgCache.get(svg);
if (prevSvgTs && now - prevSvgTs < 2500) continue;
}
if (svg.closest && svg.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, qx-usermenu-trigger, header, nav, [data-qx-account="demo"], .grOBD, .p0Ijl')) {
if (__qxCleanSvgCache) __qxCleanSvgCache.set(svg, now);
continue;
}
const useOrImg = svg.querySelector('use[href*="demo" i], use[xlink\\:href*="demo" i], image[href*="demo" i], use[href*="watermark" i], image[href*="watermark" i]');
if (useOrImg) {
svg.classList.add('qx-demo-watermark-hidden');
continue;
}
const textEls = svg.querySelectorAll('text');
const tNodes = textEls.length > 0 ? textEls : svg.querySelectorAll('tspan');
if (tNodes.length === 0) {
const pathCount = svg.querySelectorAll('path').length;
const rectCount = svg.querySelectorAll('rect').length;
if (pathCount >= 2 && pathCount <= 28 && rectCount <= 4) {
try {
const r = svg.getBoundingClientRect();
const cs = getComputedStyle(svg);
const op = parseFloat(cs.opacity || '1');
const childOpacityEl = svg.querySelector('[opacity], [fill-opacity]');
const childOp = childOpacityEl ? parseFloat(childOpacityEl.getAttribute('opacity') || childOpacityEl.getAttribute('fill-opacity') || '1') : 1;
const isOverlay = cs.position === 'absolute' || cs.pointerEvents === 'none' || op <= 0.45 || childOp <= 0.45;
const hasCandleGreen = Boolean(svg.querySelector('[fill*="#0faf59" i], [fill*="#2cac40" i], [stroke*="#0faf59" i]'));
if (r.width >= 120 && r.height >= 40 && isOverlay && !hasCandleGreen) {
svg.classList.add('qx-demo-watermark-hidden');
continue;
}
} catch (e) {}
}
if (__qxCleanSvgCache) __qxCleanSvgCache.set(svg, now);
continue;
}
let joined = '';
for (let k = 0; k < tNodes.length; k++) joined += (tNodes[k].textContent || '');
const compactWhole = joined.replace(/[\s\u200b\u00a0._-]+/g, '').toLowerCase();
if (compactWhole === 'demo' || (/^[demo]{2,8}$/.test(compactWhole) && compactWhole.includes('demo'))) {
svg.classList.add('qx-demo-watermark-hidden');
continue;
}
for (let k = 0; k < tNodes.length; k++) {
const el = tNodes[k];
const compactSvg = (el.textContent || '').replace(/[\s\u200b\u00a0._-]+/g, '').toLowerCase();
if (!/^[demo]+$/.test(compactSvg)) continue;
let fs = 0; let op = 1;
try { const cs = getComputedStyle(el); fs = parseFloat(cs.fontSize || '0'); op = parseFloat(cs.opacity || '1'); } catch (e) {}
if (compactSvg === 'demo' || (/^[demo]$/.test(compactSvg) && (fs >= 16 || op <= 0.45))) {
el.classList.add('qx-demo-watermark-hidden');
}
}
if (__qxCleanSvgCache) __qxCleanSvgCache.set(svg, now);
}
const imgs = rootNode.querySelectorAll('img');
for (let i = 0; i < imgs.length && i < 120; i++) {
const img = imgs[i];
if (!img || img.classList.contains('qx-demo-watermark-hidden')) continue;
if (img.closest && img.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, qx-usermenu-trigger, header, nav, .p0Ijl, .grOBD, .qx-custom-user-row, [data-qx-account="demo"]')) continue;
const src = img.currentSrc || img.getAttribute('src') || '';
const alt = img.getAttribute('alt') || '';
const cls = img.getAttribute('class') || '';
if (/watermark/i.test(src + ' ' + cls) || /^\s*d\s*e\s*m\s*o\s*$/i.test(alt) || isCssBgSvgDemo(src)) {
img.classList.add('qx-demo-watermark-hidden');
}
}
rootNode.querySelectorAll('.usFyP, [data-watermark], [data-testid*="watermark" i], [class*="watermark" i]').forEach(el => {
if (!el || el.tagName === 'CANVAS' || el.classList.contains('qx-demo-watermark-hidden')) return;
if (el.closest && el.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, header, qx-usermenu-trigger')) return;
el.classList.add('qx-demo-watermark-hidden');
});
}
var lastChartWmScanAt = 0;
function hideChartDemoWatermarks(force) {
if (window.__qxExtPaused || window.__qxShowChartWatermark || !document.body) return;
const now = performance.now();
if (!force && now - lastChartWmScanAt < 1800) return;
lastChartWmScanAt = now;
try {
__qxDiagState.wmSkipped = Math.max(__qxDiagState.wmSkipped || 0, window.__qxWmSkipped || 0);
sweepWatermarkRoot(document, now, force);
const chartContainers = new Set();
const canvases = document.querySelectorAll('canvas');
for (let i = 0; i < canvases.length && i < 16; i++) {
const cv = canvases[i];
if ((cv.offsetWidth || cv.width || 0) < 120 || (cv.offsetHeight || cv.height || 0) < 60) continue;
let p = cv.parentElement;
for (let up = 0; up < 7 && p && p !== document.body && p !== document.documentElement; up++) {
if (p.tagName !== 'HEADER' && p.tagName !== 'NAV') chartContainers.add(p);
p = p.parentElement;
}
}
const bgCandidates = new Set(document.querySelectorAll('[style*="data:image/svg+xml" i], [style*="mask" i], [class*="chart" i], [class*="graph" i], [class*="plot" i], [id*="chart" i], [class*="canvas" i], [class*="trading" i] > div'));
chartContainers.forEach(host => {
bgCandidates.add(host);
const chs = host.querySelectorAll('div, span, p');
for (let j = 0; j < chs.length && bgCandidates.size < 320; j++) bgCandidates.add(chs[j]);
});
bgCandidates.forEach(el => {
if (!el || el.nodeType !== 1 || el === document.body || el === document.documentElement) return;
if (el.shadowRoot && el.localName !== 'qx-usermenu-trigger') sweepWatermarkRoot(el.shadowRoot, now, force);
const elCls = typeof el.className === 'string' ? el.className : '';
if (!force && __qxCleanBgCache) {
const cachedBg = __qxCleanBgCache.get(el);
if (cachedBg && cachedBg.cls === elCls && now - cachedBg.ts < 2500) return;
}
if (el.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, header, nav, qx-usermenu-trigger, .qx-fake-tx-container, .grOBD, .p0Ijl, [data-qx-account="demo"]')) {
if (__qxCleanBgCache) __qxCleanBgCache.set(el, { cls: elCls, ts: now });
return;
}
try {
const cs = getComputedStyle(el);
const bgImg = cs.backgroundImage || el.style.backgroundImage || '';
if (bgImg && bgImg !== 'none' && isCssBgSvgDemo(bgImg)) {
el.classList.add('qx-wm-bg-cleared');
}
const maskImg = cs.maskImage || cs.webkitMaskImage || el.style.maskImage || '';
if (maskImg && maskImg !== 'none' && isCssBgSvgDemo(maskImg)) {
el.classList.add('qx-wm-bg-cleared');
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
if (hasPseudoDemo) el.classList.add('qx-pseudo-demo-hidden');
if (!el.classList.contains('qx-demo-watermark-hidden') && !el.querySelector('canvas, button, input, a')) {
const rawTxt = (el.textContent || '').replace(/[\s\u200b\u00a0._-]+/g, '').toLowerCase();
if ((rawTxt === 'demo' || rawTxt === 'demoaccount') && (el.children.length === 0 || (el.children.length >= 2 && el.children.length <= 6))) {
el.classList.add('qx-demo-watermark-hidden');
}
}
if (__qxCleanBgCache) __qxCleanBgCache.set(el, { cls: el.className || '', ts: now });
} catch (e) {}
});
for (const sr of trackedShadowRoots) {
if (!sr) continue;
try {
sweepWatermarkRoot(sr, now, force);
sr.querySelectorAll('.usFyP, [data-watermark], [data-testid*="watermark" i], [class*="watermark" i]').forEach(el => {
if (!el || el.tagName === 'CANVAS' || el.classList.contains('qx-demo-watermark-hidden')) return;
el.classList.add('qx-demo-watermark-hidden');
el.style?.setProperty?.('display', 'none', 'important');
});
} catch (e) {}
}
const frames = document.querySelectorAll('iframe');
for (let f = 0; f < frames.length && f < 6; f++) {
try {
if (frames[f].contentWindow && typeof window.__qxPatchCanvasWin === 'function') window.__qxPatchCanvasWin(frames[f].contentWindow);
if (frames[f].contentDocument && frames[f].contentDocument.body) sweepWatermarkRoot(frames[f].contentDocument, now, force);
} catch (e) {}
}
} catch (e) {}
}
try {
const nudgeChartRepaint = () => {
if (window.__qxExtPaused) return;
if (document.querySelector('canvas')) {
try { window.dispatchEvent(new Event('resize')); } catch (e) {}
}
document.querySelectorAll('iframe').forEach(f => {
try {
if (f.contentWindow && f.contentWindow !== window && typeof window.__qxPatchCanvasWin === 'function') {
window.__qxPatchCanvasWin(f.contentWindow);
f.contentWindow.dispatchEvent(new Event('resize'));
}
} catch (ie) {}
});
};
setTimeout(nudgeChartRepaint, 120);
setTimeout(nudgeChartRepaint, 550);
setTimeout(nudgeChartRepaint, 1400);
} catch (e) {}
/* --- 3. UI STYLES (FIXED PERFECT CIRCLE FLAG, NON-SQUISHED AVATAR, TOP-3 MEDALS & FAKE TX) --- */
const injectPremiumStyles = () => {
const existing = document.getElementById('premium-styles');
if (existing) existing.remove();
const pStyle = document.createElement('style');
pStyle.id = 'premium-styles';
pStyle.innerHTML = `
.qx-hide-orig-el, .qx-hide-medal-el, .qx-bonus-banner-hidden {
display: none !important; visibility: hidden !important; width: 0 !important; height: 0 !important;
max-width: 0 !important; max-height: 0 !important; opacity: 0 !important; position: absolute !important;
pointer-events: none !important; overflow: hidden !important;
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
/* --- FAKE PAYMENTS PAGE LIST (HIGH-DPI + MULTI-DEVICE RESPONSIVE) --- */
.qx-fake-tx-host {
display: flex !important; flex-direction: column !important;
justify-content: flex-start !important; align-items: stretch !important;
min-height: 0 !important; height: auto !important;
min-width: 0 !important; width: 100% !important;
padding-top: 2px !important; margin-top: 0 !important;
}
.qx-fake-tx-container {
width: 100% !important; min-width: 0 !important; max-width: 100% !important; display: flex !important;
flex-direction: column !important; flex: 0 0 auto !important; grid-column: 1 / -1 !important;
box-sizing: border-box !important; overflow-x: hidden !important;
margin-top: 0 !important; padding-top: 0 !important;
-webkit-text-size-adjust: 100% !important; text-size-adjust: 100% !important;
-webkit-font-smoothing: antialiased !important; -moz-osx-font-smoothing: grayscale !important;
text-rendering: optimizeLegibility !important; font-variant-numeric: tabular-nums !important;
touch-action: pan-y !important;
}
tbody.qx-fake-tx-container {
display: table-row-group !important; width: 100% !important;
}
.qx-fake-pay-tr td {
padding: 12px 14px !important; border-top: 1px solid rgba(255,255,255,0.07) !important;
font-size: 13px !important; vertical-align: middle !important; white-space: nowrap !important;
font-variant-numeric: tabular-nums !important;
}
.qx-fake-pay-tr:first-child td { border-top: none !important; }
.qx-fake-pay-tr-card td {
padding: 0 !important; border: none !important; width: 100% !important;
}
.qx-fake-pay-desktop-row {
display: grid !important; align-items: center !important; gap: 12px !important;
padding: 13px 14px !important; border-top: 1px solid rgba(255,255,255,0.07) !important;
font-size: 13px !important; line-height: 1.45 !important; width: 100% !important; min-width: 0 !important;
box-sizing: border-box !important; font-variant-numeric: tabular-nums !important;
}
.qx-fake-pay-desktop-row > div {
min-width: 0 !important; overflow: hidden !important; text-overflow: ellipsis !important;
}
.qx-fake-pay-desktop-row:first-child { border-top: none !important; }
.qx-fake-pay-row {
display: flex !important; justify-content: space-between !important; align-items: flex-start !important; gap: 12px !important;
padding: 12px 14px !important; border-top: 1px solid rgba(255,255,255,0.07) !important;
font-size: 13px !important; line-height: 1.42 !important; width: 100% !important; min-width: 0 !important;
box-sizing: border-box !important; font-variant-numeric: tabular-nums !important; touch-action: pan-y !important;
}
.qx-fake-pay-row:first-child { border-top: none !important; }
.qx-fake-pay-left { display: flex !important; flex-direction: column !important; gap: 3px !important; min-width: 0 !important; flex: 1 1 auto !important; overflow-wrap: anywhere !important; }
.qx-fake-pay-right { display: flex !important; flex-direction: column !important; align-items: flex-end !important; gap: 3px !important; flex-shrink: 0 !important; text-align: right !important; max-width: 52% !important; }
.qx-fake-pay-id { color: #ffffff !important; font-weight: 700 !important; font-size: 13.5px !important; letter-spacing: 0.1px !important; }
.qx-fake-pay-date { color: #8c95a6 !important; font-size: 11.5px !important; }
.qx-fake-pay-status { color: #0faf59 !important; font-weight: 600 !important; font-size: 12px !important; }
.qx-fake-pay-amt-dep { color: #0faf59 !important; font-weight: 700 !important; font-size: 13.5px !important; }
.qx-fake-pay-amt-pay { color: #ef4444 !important; font-weight: 700 !important; font-size: 13.5px !important; }
.qx-fake-pay-method { color: #ffffff !important; font-weight: 600 !important; font-size: 12px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; max-width: 100% !important; }
.qx-fake-pay-type { color: #8c95a6 !important; font-size: 12px !important; }
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
.qx-fake-pay-row, .qx-fake-pay-desktop-row, .qx-fake-pay-tr td {
border-top-width: 0.5px !important;
border-top-color: rgba(255,255,255,0.09) !important;
}
}
@media (max-width: 420px) {
.qx-fake-pay-row { padding: 11px 12px !important; gap: 8px !important; }
.qx-fake-pay-id, .qx-fake-pay-amt-dep, .qx-fake-pay-amt-pay { font-size: 13px !important; }
}
@media (min-width: 1440px) {
.qx-fake-pay-desktop-row, .qx-fake-pay-tr td { padding: 14px 18px !important; font-size: 13.5px !important; }
}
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
/* --- 4. TIER HELPER & LIGHTWEIGHT ACCOUNT RADIO GUARD --- */
const getCurrentTierIdFn = function () {
return typeof getLevel === 'function' ? getLevel(typeof lastValidBalance === 'number' ? lastValidBalance : 0) : 'icon-profile-level-standart';
};
window.__qxGetCurrentTierId = getCurrentTierIdFn;
try { if (pageWin) pageWin.__qxGetCurrentTierId = getCurrentTierIdFn; } catch (e) {}
(function installRadioCheckedGuard() {
const patchWinRadio = (winObj) => {
try {
if (!winObj || !winObj.HTMLInputElement || !winObj.HTMLInputElement.prototype) return;
const InputProto = winObj.HTMLInputElement.prototype;
if (InputProto.__qxCheckedGuarded) return;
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
try {
if (!window.__qxExtPaused && !(pageWin && pageWin.__qxExtPaused) && !window.__qxSwitchingToDemo && this.type === 'radio' && !this.closest?.('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal')) {
const row = this.closest?.('li, [role="menuitem"], [role="option"], [data-qx-account]');
const rowText = row ? (row.textContent || '') : '';
const inAccountScope = this.value === 'demo' || this.value === 'live' || this.classList?.contains('r29tN') || Boolean(this.closest?.('.grOBD, .p0Ijl, [data-qx-account], li.RDtBn, li[class*="RdTBn"]')) || (row && rowText.length < 400 && /(?:live|demo)\s+account/i.test(rowText));
if (inAccountScope) {
const isDemoR = this.value === 'demo' || Boolean(row && (row.getAttribute('data-qx-account') === 'demo' || (/demo\s+account/i.test(rowText) && !/live\s+account/i.test(rowText)) || row.querySelector('a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"], input[value="demo"], svg[class*="pencil"], svg[class*="refresh"]')));
const isLiveR = !isDemoR && (this.value === 'live' || Boolean(row && (row.getAttribute('data-qx-account') === 'live' || (/live\s+account/i.test(rowText) && !/demo\s+account/i.test(rowText)))));
if (isDemoR) val = false;
else if (isLiveR) val = true;
}
}
} catch (e) {}
return origCheckedDesc.set.call(this, val);
}
});
}
} catch (e) {}
};
patchWinRadio(window);
if (pageWin && pageWin !== window) patchWinRadio(pageWin);
})();
/* --- 5. CLEANUP PREVIOUS INSTANCES --- */
window.qxLiveObserver?.disconnect();
window.qxTitleObserver?.disconnect();
clearInterval(window.qxUrlForceInterval);
clearInterval(window.qxBalanceInterval);
clearInterval(window.qxProfitLine);
window.qxProfitLine = null;
document.getElementById('qx-combined-style')?.remove();
document.getElementById('qx-profit-line-style')?.remove();
document.getElementById('qx-deep-fix')?.remove();
document.getElementById('qx-gear-btn')?.remove();
document.getElementById('qx-tx-overlay')?.remove();
/* --- 6. URL & TITLE REWRITING REMOVED (Native Quotex routing preserved) --- */
const cleanUrl = () => {};
const cleanTitle = () => {};
if (!window.__qxNavListenersBound) {
window.__qxNavListenersBound = true;
const onRouteSync = () => {
cachedTxHeaderRow = null;
lastTxScanAt = 0;
cachedLeaderboardListContainer = null;
cachedLeaderboardCard = null;
if (/balance|transaction|history|payment|deposit|withdrawal|finance|operation|cashbox|wallet|cabinet/i.test(`${location.pathname || ''} ${location.search || ''} ${location.hash || ''}`)) {
setTimeout(() => { try { if (!window.__qxExtPaused && typeof renderFakePaymentsHistory === 'function') renderFakePaymentsHistory(true); } catch (e) {} }, 60);
}
};
window.addEventListener('popstate', onRouteSync);
window.addEventListener('hashchange', onRouteSync);
}
/* --- 7. CORE HELPERS (REAL LIVE BALANCE + CACHED FALLBACK + EXACT CIRCULAR FLAGS) --- */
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
var lastValidBalance = null;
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
if (typeof obj.demo === 'number' && typeof obj.live === 'number') {
return (preferDemo || obj.isDemo) ? obj.demo : obj.live;
}
for (const pk of ['balance', 'amount', 'demoBalance', 'liveBalance', 'realBalance', 'demo_balance', 'live_balance', 'real_balance', 'accountBalance', 'account_balance', 'formattedBalance', 'money', 'sum', 'funds', 'capital']) {
if (typeof obj[pk] === 'number' && Number.isFinite(obj[pk]) && obj[pk] >= 0 && obj[pk] < 100000000) return obj[pk];
if (typeof obj[pk] === 'string' && /\d/.test(obj[pk])) {
const n = parseDollarAmount(obj[pk].includes('$') ? obj[pk] : '$' + obj[pk]);
if (n !== null) return n;
}
}
if (d < 2) {
for (const subKey of ['account', 'activeAccount', 'currentAccount', 'user', 'profile', 'state', 'data', 'value', 'store', 'props', 'wallet', 'demoAccount', 'liveAccount', 'balanceInfo']) {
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
if (el.attributes && el.attributes.length > 0 && el.attributes.length <= 24) {
for (let ai = 0; ai < el.attributes.length; ai++) {
const at = el.attributes[ai];
if (at && /bal|amount/i.test(at.name || '') && at.value && /\d/.test(at.value)) {
const ab = parseDollarAmount(at.value.includes('$') ? at.value : '$' + at.value);
if (ab !== null) return ab;
}
}
}
const directKeys = ['balance', 'liveBalance', 'demoBalance', 'demo_balance', 'live_balance', 'amount', 'account', 'props', '_props', '__props', 'data', 'state', '_$AL'];
for (let di = 0; di < directKeys.length; di++) {
const dk = directKeys[di];
const val = el[dk];
if (typeof val === 'number' && Number.isFinite(val) && val >= 0 && val < 100000000) return val;
if (typeof val === 'string' && /\d/.test(val)) {
const sb = parseDollarAmount(val.includes('$') ? val : '$' + val);
if (sb !== null) return sb;
}
if (val && typeof val === 'object') {
const bObj = extractBalanceFromObj(val, preferDemo, 1);
if (bObj !== null) return bObj;
}
}
const ownNames = Object.getOwnPropertyNames(el);
for (let i = 0; i < ownNames.length; i++) {
const k = ownNames[i];
if (!k.startsWith('__reactProps$') && !k.startsWith('__reactFiber$') && !k.startsWith('__reactContainer$')) continue;
const obj = el[k];
const props = (k.startsWith('__reactFiber$') || k.startsWith('__reactContainer$')) ? obj?.memoizedProps : obj;
const directBal = extractBalanceFromObj(props, preferDemo, 0);
if (directBal !== null) {
if (k.startsWith('__reactFiber$') || k.startsWith('__reactContainer$')) window.__qxCachedBalFiber = obj;
return directBal;
}
let fib = (k.startsWith('__reactFiber$') || k.startsWith('__reactContainer$')) ? obj : null;
for (let d = 0; d < 12 && fib; d++) {
const b1 = extractBalanceFromObj(fib.memoizedProps, preferDemo, 0) ?? extractBalanceFromObj(fib.pendingProps, preferDemo, 0);
if (b1 !== null) {
window.__qxCachedBalFiber = fib;
return b1;
}
let st = fib.memoizedState;
for (let s = 0; s < 4 && st; s++) {
const b2 = extractBalanceFromObj(st.memoizedState, preferDemo, 0);
if (b2 !== null) {
window.__qxCachedBalFiber = fib;
return b2;
}
st = st.next;
}
let dep = fib.dependencies?.firstContext;
for (let c = 0; c < 4 && dep; c++) {
const cb = extractBalanceFromObj(dep.memoizedValue, preferDemo, 0);
if (cb !== null) {
window.__qxCachedBalFiber = fib;
return cb;
}
dep = dep.next;
}
fib = fib.return;
}
}
} catch (e) {}
return null;
}
function isStickyDemoActive() {
try {
return Boolean(
/demo-trade/i.test(location.href) ||
sessionStorage.getItem('__qxWasDemoSession') === '1' ||
document.querySelector('[data-qx-account="demo"][data-qx-native-was-active="1"]')
);
} catch (e) {
return false;
}
}
function isUiLiveModeActive() {
try {
if (typeof window.__qxGetLiveMode === 'function') {
return Boolean(window.__qxGetLiveMode());
}
} catch (e) {}
return true;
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
function maybeRecoverDemoBackend() {}
function saveValidBalanceCache(n) {
lastValidBalance = n;
try { sessionStorage.setItem('__qxLastValidBal', String(n)); } catch (e) {}
return n;
}
function getBalance() {
const nowMemo = performance.now();
if (window.__qxBalMemoAt && (nowMemo - window.__qxBalMemoAt < 220) && window.__qxBalMemoVal !== undefined) {
return window.__qxBalMemoVal;
}
const memoReturn = (val, srcName) => {
window.__qxBalMemoVal = val;
window.__qxBalMemoAt = performance.now();
if (srcName) {
window.__qxLastBalSource = srcName;
__qxDiagState.balSource = srcName;
}
return val;
};
const balOv = window.__qxLiveBalOverride;
if (balOv && balOv.enabled && Number.isFinite(balOv.amount) && balOv.amount >= 0) {
return memoReturn(saveValidBalanceCache(balOv.amount), 'override');
}
const preferDemo = isStickyDemoActive();
if (preferDemo && typeof window.__qxRealShadowBalNum === 'number' && Number.isFinite(window.__qxRealShadowBalNum)) {
return memoReturn(saveValidBalanceCache(window.__qxRealShadowBalNum), 'realShadowCached');
}
const triggers = document.querySelectorAll('qx-usermenu-trigger');
let orderedTriggers = triggers;
if (triggers.length > 1) {
orderedTriggers = [...triggers].sort((a, b) => {
const ar = a.offsetWidth || 0;
const br = b.offsetWidth || 0;
return (br > 0 ? 1 : 0) - (ar > 0 ? 1 : 0);
});
}
for (let ti = 0; ti < orderedTriggers.length; ti++) {
const trigger = orderedTriggers[ti];
const shadow = getAccessibleShadow(trigger);
if (shadow) {
const balEl = shadow.querySelector('.balance, .text .balance, [class*="balance"]') ||
[...shadow.querySelectorAll('div, span, b, strong')].find(el => !el.classList?.contains('name') && /^\$\s*[\d,]+(?:\.\d+)?$/.test((el.textContent || '').trim()));
const rawBalTxt = (balEl?.textContent || '').trim();
if (preferDemo && window.__qxLastWrittenDemoBal && rawBalTxt === window.__qxLastWrittenDemoBal) {
continue;
}
const n = parseDollarAmount(rawBalTxt);
if (n !== null && Number.isFinite(n)) {
saveValidBalanceCache(n);
return memoReturn(n, 'openShadow');
}
}
}
for (const sr of trackedShadowRoots) {
if (!sr) continue;
const balEl = sr.querySelector('.balance, .text .balance, [class*="balance"]');
const n = parseDollarAmount(balEl?.textContent || '');
if (n !== null && Number.isFinite(n)) return memoReturn(saveValidBalanceCache(n), 'trackedShadow');
}
let netBal = preferDemo
? (window.__qxNetworkDemoBalance ?? window.__qxNetworkBalance)
: (window.__qxNetworkLiveBalance ?? window.__qxNetworkBalance);
if (typeof netBal === 'number' && Number.isFinite(netBal)) return memoReturn(saveValidBalanceCache(netBal), 'network');
if (window.__qxCachedBalFiber) {
try {
const cf = window.__qxCachedBalFiber;
const cBal = extractBalanceFromObj(cf.memoizedProps, preferDemo, 0) ??
extractBalanceFromObj(cf.pendingProps, preferDemo, 0) ??
extractBalanceFromObj(cf.memoizedState?.memoizedState, preferDemo, 0);
if (cBal !== null && Number.isFinite(cBal)) return memoReturn(saveValidBalanceCache(cBal), 'cachedFiber');
} catch (e) {}
}
const headerCandidates = document.querySelectorAll('.LVUzh, .M8GqC, ._97GP, .zt1hG, .RyAkb .uoy2n, .uoy2n, .QE4Zb, .v2KPX, header [class*="balance" i]');
for (const el of headerCandidates) {
if (!el || el.nodeType !== 1 || el.childElementCount > 6) continue;
if (el.closest('.qx-live-trigger-proxy, .grOBD, [data-qx-account], #settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal')) continue;
const text = (el.textContent || '').trim();
if (!text.includes('$') || text.length > 48 || /daily limit|deposit|profit|payout/i.test(text)) continue;
const n = parseDollarAmount(text);
if (n !== null && Number.isFinite(n)) return memoReturn(saveValidBalanceCache(n), 'headerDOM');
}
if (typeof findAccountDropdownScopes === 'function') {
const scopes = findAccountDropdownScopes(false);
for (let si = 0; si < scopes.length; si++) {
const sc = scopes[si];
const demoNode = sc.querySelector('[data-qx-account="demo"], a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"]') ||
[...sc.querySelectorAll('li, div, a')].find(r => /demo\s+account/i.test(r.textContent || '') && !/live\s+account/i.test(r.textContent || ''));
const liveNode = sc.querySelector('[data-qx-account="live"]') ||
[...sc.querySelectorAll('li, div, a')].find(r => /live\s+account/i.test(r.textContent || '') && !/demo\s+account/i.test(r.textContent || ''));
const demoBal = demoNode ? parseDollarAmount(demoNode.querySelector('[data-qx-orig-demo-text]')?.dataset?.qxOrigDemoText || demoNode.textContent || '') : null;
const liveBal = liveNode ? parseDollarAmount(liveNode.textContent || '') : null;
const demoSelected = Boolean(demoNode && (demoNode.querySelector('input[type="radio"]:checked, [aria-checked="true"], .Qx5RW, .active, .selected') || (demoBal !== null && demoBal > 0 && (liveBal === null || liveBal === 0))));
const targetRow = (preferDemo || demoSelected) ? (demoNode || liveNode) : (liveNode || demoNode);
if (targetRow) {
const savedOrig = targetRow.querySelector('[data-qx-orig-demo-text]')?.dataset?.qxOrigDemoText;
const n = parseDollarAmount(savedOrig || targetRow.textContent || '');
if (n !== null && Number.isFinite(n)) return memoReturn(saveValidBalanceCache(n), 'dropdownDOM');
}
}
}
if (orderedTriggers.length > 0 && (!window.__qxLastReactPropMissAt || nowMemo - window.__qxLastReactPropMissAt >= 2000)) {
let curAnc = orderedTriggers[0];
for (let up = 0; up < 7 && curAnc; up++) {
const reactBal = readReactPropsBalance(curAnc);
if (reactBal !== null && Number.isFinite(reactBal)) {
return memoReturn(saveValidBalanceCache(reactBal), 'reactProps');
}
curAnc = curAnc.parentElement;
}
window.__qxLastReactPropMissAt = nowMemo;
}
if (lastValidBalance === null) {
for (const gk of ['__INITIAL_STATE__', '__NEXT_DATA__', '__REDUX_STORE__', 'store', 'app', 'qx', 'qxData']) {
try {
const gv = window[gk];
if (gv && typeof gv === 'object') {
const gb = extractBalanceFromObj(gv, preferDemo, 0);
if (gb !== null && Number.isFinite(gb)) return memoReturn(saveValidBalanceCache(gb), 'globalStore');
}
} catch (e) {}
}
}
if (lastValidBalance === null && (!window.__qxLastFibBfsAt || nowMemo - window.__qxLastFibBfsAt >= 8000)) {
window.__qxLastFibBfsAt = nowMemo;
const bfsStart = performance.now();
try {
const seedEls = [
orderedTriggers[0],
orderedTriggers[0]?.parentElement,
orderedTriggers[0]?.parentElement?.parentElement,
document.querySelector('header, .LVUzh, .M8GqC, .RyAkb'),
document.getElementById('root')
].filter(Boolean);
const queue = [];
const visited = new Set();
for (let si = 0; si < seedEls.length; si++) {
const se = seedEls[si];
const ks = Object.keys(se);
for (let ki = 0; ki < ks.length; ki++) {
if (ks[ki].startsWith('__reactFiber$') || ks[ki].startsWith('__reactContainer$')) {
const f = se[ks[ki]];
if (f && !visited.has(f)) { visited.add(f); queue.push(f); }
}
}
}
for (let qi = 0; qi < queue.length && qi < 220; qi++) {
if ((qi & 15) === 15 && performance.now() - bfsStart > 10) break;
const fib = queue[qi];
const found = extractBalanceFromObj(fib.memoizedProps, preferDemo, 0) ?? extractBalanceFromObj(fib.pendingProps, preferDemo, 0);
if (found !== null && Number.isFinite(found)) {
window.__qxCachedBalFiber = fib;
return memoReturn(saveValidBalanceCache(found), 'fiberBFS');
}
let st = fib.memoizedState;
for (let hs = 0; hs < 4 && st; hs++) {
const hb = extractBalanceFromObj(st.memoizedState, preferDemo, 0);
if (hb !== null && Number.isFinite(hb)) {
window.__qxCachedBalFiber = fib;
return memoReturn(saveValidBalanceCache(hb), 'fiberBFS');
}
st = st.next;
}
let dep = fib.dependencies?.firstContext;
for (let hc = 0; hc < 4 && dep; hc++) {
const cb = extractBalanceFromObj(dep.memoizedValue, preferDemo, 0);
if (cb !== null && Number.isFinite(cb)) {
window.__qxCachedBalFiber = fib;
return memoReturn(saveValidBalanceCache(cb), 'fiberBFS');
}
dep = dep.next;
}
if (fib.child && !visited.has(fib.child) && queue.length < 220) { visited.add(fib.child); queue.push(fib.child); }
if (fib.sibling && !visited.has(fib.sibling) && queue.length < 220) { visited.add(fib.sibling); queue.push(fib.sibling); }
}
} catch (e) {}
}
if (lastValidBalance !== null) return memoReturn(lastValidBalance, 'cachedLastValid');
try {
const storedNet = preferDemo ? sessionStorage.getItem('__qxNetDemoBal') : null;
const cachedStr = storedNet || sessionStorage.getItem('__qxLastValidBal');
if (cachedStr !== null && cachedStr !== '') {
const parsedC = parseFloat(cachedStr);
if (Number.isFinite(parsedC) && parsedC >= 0) {
lastValidBalance = parsedC;
return memoReturn(parsedC, 'sessionStorage');
}
}
} catch (e) {}
return memoReturn(null, 'none');
}
var lastBonusScanAt = 0;
var lastBonusBodyTreeScanAt = 0;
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
const cleanTxt = (el.textContent || '').replace(/\s+/g, ' ').trim();
if (!cleanTxt || cleanTxt.length > 360) return true;
if (!PROMO_BANNER_RE.test(cleanTxt)) return true;
if (/\b(?:live|demo)\b/i.test(cleanTxt) || /\$\s*[\d,]+/.test(cleanTxt)) return true;
if (SHORT_DEPOSIT_BTN_RE.test(cleanTxt)) return true;
if (el.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal, .qx-custom-trader-popover, qx-usermenu-trigger, .qx-live-trigger-proxy, .LVUzh, .M8GqC, ._97GP, .uoy2n, .QE4Zb, .v2KPX, .grOBD, .p0Ijl, [class*="leaderboard" i], [class*="bell" i], .header__notifications, .header__deposit, [class*="logo" i], [data-testid*="logo" i], a[href="/"], a[href="/en"], a[href="/en/trade"], a[href="/trade"]')) {
return true;
}
if (el.querySelector && el.querySelector('header, nav, main, canvas, qx-usermenu-trigger, .qx-live-trigger-proxy, .LVUzh, .M8GqC, ._97GP, .uoy2n, .QE4Zb, .v2KPX, .grOBD, .p0Ijl, [class*="bell" i], .header__notifications, [class*="logo" i], [data-testid*="logo" i]')) {
return true;
}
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
function removeBonusBanner(force) {
const now = performance.now();
if (!force && now - lastBonusScanAt < 5000) return;
lastBonusScanAt = now;
const hiddenEls = document.querySelectorAll('.qx-bonus-banner-hidden');
for (let i = 0; i < hiddenEls.length; i++) {
if (isProtectedNonBannerEl(hiddenEls[i])) unhideProtectedBannerMistake(hiddenEls[i]);
}
if (force || now - lastBonusBodyTreeScanAt >= 12000) {
const promoCandidates = document.querySelectorAll('[class*="promo" i], [class*="bonus" i], [class*="banner" i], [class*="offer" i]');
for (let i = 0; i < promoCandidates.length && i < 60; i++) {
const el = promoCandidates[i];
if (el.childElementCount > 24 || el.classList.contains('qx-bonus-banner-hidden') || isProtectedNonBannerEl(el)) continue;
hideBannerBox(el);
}
if (document.body) {
lastBonusBodyTreeScanAt = now;
const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
let tn;
let scannedBonusNodes = 0;
while ((tn = tw.nextNode()) && scannedBonusNodes++ < 900) {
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
}
try {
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
} catch (e) {}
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
/* --- 8. INJECT STYLES --- */
const deepFixStyle = document.createElement('style');
deepFixStyle.id = 'qx-deep-fix';
deepFixStyle.textContent = `
svg.icon-academic:not(#qx-sw-wrap *):not([data-qx-sw-modal] *),
svg[class*="academic" i]:not(#qx-sw-wrap *):not([data-qx-sw-modal] *),
use[href*="icon-academic"]:not(#qx-sw-wrap *):not([data-qx-sw-modal] *),
use[xlink\\:href*="icon-academic"]:not(#qx-sw-wrap *):not([data-qx-sw-modal] *),
svg[data-qx-level-hidden="1"]:not(#qx-sw-wrap *):not([data-qx-sw-modal] *),
svg[data-qx-academic-hidden="1"]:not(#qx-sw-wrap *):not([data-qx-sw-modal] *) {
display: none !important;
visibility: hidden !important;
opacity: 0 !important;
width: 0 !important;
height: 0 !important;
pointer-events: none !important;
}
#qx-sw-wrap svg, #qx-sw-wrap svg use, [data-qx-sw-modal] svg, [data-qx-sw-modal] svg use {
visibility: visible !important;
opacity: 1 !important;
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
svg.icon-academic:not(#qx-sw-wrap *):not([data-qx-sw-modal] *),
svg[data-qx-academic-hidden="1"]:not(#qx-sw-wrap *):not([data-qx-sw-modal] *),
svg[data-qx-level-hidden="1"]:not(#qx-sw-wrap *):not([data-qx-sw-modal] *) {
display: none !important; visibility: hidden !important; opacity: 0 !important; width: 0 !important; height: 0 !important; pointer-events: none !important;
}
[data-qx-header-label="1"] {
color: #0faf59 !important;
font-weight: 700 !important;
white-space: nowrap !important;
}
.usFyP, .qx-demo-watermark-hidden, [data-watermark], [data-testid*="watermark" i]:not(canvas) {
display: none !important; opacity: 0 !important; visibility: hidden !important; pointer-events: none !important;
}
.qx-wm-bg-cleared {
background-image: none !important; mask-image: none !important; -webkit-mask-image: none !important;
}
[data-qx-account="demo"] .RujZE, [data-qx-account="demo"] [data-qx-dot="1"] {
display: none !important; opacity: 0 !important; visibility: hidden !important;
}
[data-qx-account="live"] .RujZE, [data-qx-account="live"] [data-qx-dot="1"] {
display: inline-block !important; opacity: 1 !important; visibility: visible !important;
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
/* --- 9. LEADERBOARD & PROFIT LOGIC --- */
var cachedLeaderboardCard = null;
var lastLeaderboardCardScanAt = 0;
var cachedLeaderboardListContainer = null;
function isLeaderboardCardElement(el, allowTitleOverlap) {
if (!el || !el.isConnected) return false;
if (el.closest('#settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay, .qx-custom-trader-popover')) return false;
const t = (el.textContent || '').trim();
if (t.length === 0 || t.length > 360 || !t.includes('$') || !/your\s+position/i.test(t)) return false;
if (!allowTitleOverlap && /leader\s*board/i.test(t)) return false;
if (/how\s+does\s+this\s+rating/i.test(t)) return false;
const dollarCount = (t.match(/\$\s*[\d,]+(?:\.\d+)?/g) || []).length;
if (dollarCount > 2) return false;
return true;
}
function findLeaderboardCard(force) {
if (cachedLeaderboardCard && (isLeaderboardCardElement(cachedLeaderboardCard, false) || isLeaderboardCardElement(cachedLeaderboardCard, true))) {
return cachedLeaderboardCard;
}
cachedLeaderboardCard = null;
const now = performance.now();
if (!force && now - lastLeaderboardCardScanAt < 10000) return null;
lastLeaderboardCardScanAt = now;
const scopedHosts = document.querySelectorAll('aside, [role="dialog"], [class*="leader" i], [class*="rating" i]');
let best = null;
let bestLen = Infinity;
for (let h = 0; h < scopedHosts.length && h < 12; h++) {
const host = scopedHosts[h];
if (isLeaderboardCardElement(host, false)) {
const len = (host.textContent || '').length;
if (len < bestLen) { best = host; bestLen = len; }
}
const divs = host.querySelectorAll('div, section');
for (let i = 0; i < divs.length && i < 160; i++) {
const el = divs[i];
if (el.childElementCount > 45) continue;
if (!isLeaderboardCardElement(el, false)) continue;
const len = (el.textContent || '').length;
if (len < bestLen) { best = el; bestLen = len; }
}
}
let sawYourPosText = false;
if (!best && force && document.body) {
const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
let tn;
let scannedLbNodes = 0;
while ((tn = tw.nextNode()) && scannedLbNodes++ < 1500) {
const v = tn.nodeValue;
if (!v || !/your\s+position/i.test(v)) continue;
sawYourPosText = true;
let cur = tn.parentElement;
for (let step = 0; step < 6 && cur && cur !== document.body; step++) {
if (isLeaderboardCardElement(cur, false)) {
const len = (cur.textContent || '').length;
if (len < bestLen) { best = cur; bestLen = len; }
}
cur = cur.parentElement;
}
if (!best) {
cur = tn.parentElement;
for (let step = 0; step < 6 && cur && cur !== document.body; step++) {
if (isLeaderboardCardElement(cur, true)) {
const len = (cur.textContent || '').length;
if (len < bestLen) { best = cur; bestLen = len; }
}
cur = cur.parentElement;
}
}
}
}
if (!best && sawYourPosText) {
const divs = document.querySelectorAll('section, div');
for (let i = 0; i < divs.length && i < 600; i++) {
const el = divs[i];
if (el.childElementCount > 45) continue;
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
el !== line && /your\s+position/i.test((el.textContent || '').trim()) && (el.textContent || '').trim().length < 36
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
const leafEls = [...card.querySelectorAll('div, span, b, strong, p')].filter(el => el.children.length === 0);
for (const el of leafEls) {
const val = (el.textContent || '').trim();
const splitColon = val.match(/^:\s*(-|—|100\+|\d{1,3})$/);
if (!isRankValue(val) && !splitColon) continue;
const parentText = el.parentElement ? (el.parentElement.textContent || '') : '';
const grandText = el.parentElement?.parentElement ? (el.parentElement.parentElement.textContent || '') : '';
if (/your\s+position/i.test(parentText) || /your\s+position/i.test(grandText)) {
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
if (/your\s+position/i.test(containerText)) {
const nextTxt = splitColon ? (': ' + positionText) : positionText;
if (val !== nextTxt) node.textContent = nextTxt;
return;
}
}
const walker2 = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null, false);
let tn;
while ((tn = walker2.nextNode())) {
const t = (tn.nodeValue || '').trim();
const m = t.match(/^(your\s+position\s*:)\s*(-|—|100\+|\d{1,3})$/i);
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
if (!t || t.length > 180 || !t.includes('$')) return false;
if (/your\s+position|leader\s*board|how\s+does|of\s+the\s+day|pending\s+trade|investment|payout/i.test(t)) return false;
return /\$\s*[\d,]+(?:\.\d+)?/.test(t);
}
function findLeaderboardListInRoot(rootEl, card) {
if (!rootEl) return { container: null, rowEls: [] };
const dollarNodes = [];
const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null, false);
let n;
while ((n = walker.nextNode())) {
if (!n.nodeValue || !n.nodeValue.includes('$')) continue;
const p = n.parentElement;
if (!p || (card && card.contains(p)) || p.closest('header, nav, .qx-fake-tx-container, .qx-custom-user-row, #settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay')) continue;
if (/\$\s*[\d,]+(?:\.\d+)?/.test(n.nodeValue)) {
dollarNodes.push(p);
}
}
let fallbackPair = null;
for (const p of dollarNodes) {
let cur = p;
for (let depth = 0; depth < 6 && cur && cur.parentElement && cur.parentElement !== document.body; depth++) {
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
function mergeClassPreservingQx(currentCls, targetCls) {
const qxTokens = String(currentCls || '').split(/\s+/).filter(c => c.startsWith('qx-'));
const baseTokens = String(targetCls || '').split(/\s+/).filter(c => c && !c.startsWith('qx-'));
const seen = new Set();
const out = [];
for (const t of baseTokens) {
if (!seen.has(t)) { seen.add(t); out.push(t); }
}
for (const t of qxTokens) {
if (!seen.has(t)) { seen.add(t); out.push(t); }
}
return out.join(' ');
}
const MEDAL_STYLE_PROPS = [
'background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat',
'mask-image', '-webkit-mask-image', 'mask-size', '-webkit-mask-size', 'mask-position', '-webkit-mask-position', 'mask-repeat', '-webkit-mask-repeat',
'color', 'border', 'border-color', 'border-radius', 'box-shadow',
'width', 'height', 'min-width', 'max-width', 'min-height', 'max-height',
'font-size', 'font-weight', 'line-height', 'padding', 'display', 'align-items', 'justify-content',
'position', 'top', 'right', 'bottom', 'left', 'transform', 'z-index', 'filter', 'opacity'
];
function clearInlineMedalStyles(el) {
if (!el || !el.style) return;
for (let i = 0; i < MEDAL_STYLE_PROPS.length; i++) {
el.style.removeProperty(MEDAL_STYLE_PROPS[i]);
}
}
function clearResidualMedalPaintProps(el, fallbackTextColor) {
if (!el || !el.style) return;
el.style.setProperty('background-color', 'transparent', 'important');
el.style.setProperty('background-image', 'none', 'important');
el.style.setProperty('mask-image', 'none', 'important');
el.style.setProperty('-webkit-mask-image', 'none', 'important');
el.style.setProperty('box-shadow', 'none', 'important');
el.style.setProperty('border-color', 'transparent', 'important');
el.style.setProperty('filter', 'none', 'important');
if (fallbackTextColor) {
el.style.setProperty('color', fallbackTextColor, 'important');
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
filter: cs.filter || '',
opacity: cs.opacity || '',
content: pseudo ? (cs.content || '') : ''
};
} catch (e) {
return null;
}
}
function hasVisualMedalPaint(st, baselineTextColor) {
if (!st) return false;
const hasVisibleBorder = Boolean(st.border && !/^0px\b/i.test(st.border) && !/rgba\(0,\s*0,\s*0,\s*0\)|transparent/i.test(st.border));
const hasMask = Boolean(st.maskImage && st.maskImage !== 'none');
const hasFilter = Boolean(st.filter && st.filter !== 'none');
const hasDistinctColor = Boolean(baselineTextColor && st.textColor && st.textColor !== baselineTextColor);
return isNonEmptyBg(st.bgImage, st.bgColor) || hasMask || hasFilter || Boolean(st.boxShadow && st.boxShadow !== 'none') || hasVisibleBorder || hasDistinctColor;
}
function getMedalPaintFingerprint(st) {
if (!st) return '';
return `${st.bgColor || ''}|${st.bgImage || ''}|${st.maskImage || ''}|${st.border || ''}|${st.boxShadow || ''}|${st.filter || ''}|${st.textColor || ''}|${st.fontWeight || ''}`;
}
function syncNativeMedalPseudoCss(templates) {
if (!templates) return;
const baseTxtCol = templates.plainStyle ? templates.plainStyle.textColor : '';
const rules = [];
const hasAnyBadgeBefore = [1, 2, 3].some(rk => hasVisualMedalPaint(templates[rk]?.badgeBefore, baseTxtCol));
const hasAnyBadgeAfter = [1, 2, 3].some(rk => hasVisualMedalPaint(templates[rk]?.badgeAfter, baseTxtCol));
const hasAnySlotBefore = [1, 2, 3].some(rk => hasVisualMedalPaint(templates[rk]?.slotBefore, baseTxtCol));
const hasAnySlotAfter = [1, 2, 3].some(rk => hasVisualMedalPaint(templates[rk]?.slotAfter, baseTxtCol));
const maxInnerCount = Math.max(0, ...[1, 2, 3].map(rk => Array.isArray(templates[rk]?.bgInnerList) ? templates[rk].bgInnerList.length : 0));
const addRule = (selector, st, forceClearWhenUnpainted) => {
const painted = Boolean(st && hasVisualMedalPaint(st, baseTxtCol));
if (!painted) {
if (forceClearWhenUnpainted) {
rules.push(`${selector} { content: none !important; display: none !important; background: transparent !important; background-color: transparent !important; background-image: none !important; border: none !important; box-shadow: none !important; mask-image: none !important; -webkit-mask-image: none !important; }`);
}
return;
}
const decls = [];
if (st.content && st.content !== 'none') decls.push(`content: ${st.content} !important;`);
if (st.bgColor && st.bgColor !== 'rgba(0, 0, 0, 0)' && st.bgColor !== 'transparent') {
decls.push(`background-color: ${st.bgColor} !important;`);
} else {
decls.push('background-color: transparent !important;');
}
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
} else {
decls.push('mask-image: none !important; -webkit-mask-image: none !important;');
}
if (st.textColor) decls.push(`color: ${st.textColor} !important;`);
if (st.border && !/^0px\s+none/i.test(st.border)) decls.push(`border: ${st.border} !important;`);
else decls.push('border: none !important;');
if (st.borderRadius) decls.push(`border-radius: ${st.borderRadius} !important;`);
if (st.boxShadow && st.boxShadow !== 'none') decls.push(`box-shadow: ${st.boxShadow} !important;`);
else decls.push('box-shadow: none !important;');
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
if (st.filter && st.filter !== 'none') decls.push(`filter: ${st.filter} !important;`);
if (decls.length > 0) rules.push(`${selector} { ${decls.join(' ')} }`);
};
for (const r of [1, 2, 3]) {
const tpl = templates[r];
if (!tpl) continue;
addRule(`:root body [data-qx-native-medal="${r}"]::before, html body [data-qx-native-medal="${r}"]::before`, tpl.badgeBefore, hasAnyBadgeBefore);
addRule(`:root body [data-qx-native-medal="${r}"]::after, html body [data-qx-native-medal="${r}"]::after`, tpl.badgeAfter, hasAnyBadgeAfter);
addRule(`:root body [data-qx-native-medal-slot="${r}"]::before, html body [data-qx-native-medal-slot="${r}"]::before`, tpl.slotBefore, hasAnySlotBefore);
addRule(`:root body [data-qx-native-medal-slot="${r}"]::after, html body [data-qx-native-medal-slot="${r}"]::after`, tpl.slotAfter, hasAnySlotAfter);
for (let idx = 0; idx < maxInnerCount; idx++) {
const inn = Array.isArray(tpl.bgInnerList) ? tpl.bgInnerList[idx] : null;
const anyBefore = [1, 2, 3].some(rk => hasVisualMedalPaint(templates[rk]?.bgInnerList?.[idx]?.before, baseTxtCol));
const anyAfter = [1, 2, 3].some(rk => hasVisualMedalPaint(templates[rk]?.bgInnerList?.[idx]?.after, baseTxtCol));
addRule(`:root body [data-qx-native-medal-inner="${r}:${idx}"]::before, html body [data-qx-native-medal-inner="${r}:${idx}"]::before`, inn?.before || null, anyBefore);
addRule(`:root body [data-qx-native-medal-inner="${r}:${idx}"]::after, html body [data-qx-native-medal-inner="${r}:${idx}"]::after`, inn?.after || null, anyAfter);
}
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
function applyComputedMedalStyle(el, st, baselineTextColor, clearWhenUnpainted) {
if (!el || !st) return false;
if (!hasVisualMedalPaint(st, baselineTextColor)) {
if (clearWhenUnpainted) {
clearResidualMedalPaintProps(el, st.textColor || baselineTextColor);
}
return false;
}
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
} else {
el.style.setProperty('mask-image', 'none', 'important');
el.style.setProperty('-webkit-mask-image', 'none', 'important');
}
if (st.textColor) el.style.setProperty('color', st.textColor, 'important');
if (st.border && !/^0px\s+none/i.test(st.border)) el.style.setProperty('border', st.border, 'important');
else el.style.setProperty('border', 'none', 'important');
if (st.borderRadius) el.style.setProperty('border-radius', st.borderRadius, 'important');
if (st.boxShadow && st.boxShadow !== 'none') el.style.setProperty('box-shadow', st.boxShadow, 'important');
else el.style.setProperty('box-shadow', 'none', 'important');
if (st.filter && st.filter !== 'none') el.style.setProperty('filter', st.filter, 'important');
else el.style.setProperty('filter', 'none', 'important');
if (st.opacity && st.opacity !== '1') el.style.setProperty('opacity', st.opacity, 'important');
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
function findMedalBgInnerChildren(slotEl, badgeEl, rankTextNode, flagRefEl, baselineTextColor) {
if (!slotEl) return [];
const cands = [...slotEl.querySelectorAll('div, span, i, b, strong, em, small, p')];
const out = [];
for (let i = 0; i < cands.length; i++) {
const c = cands[i];
if (c === badgeEl) continue;
if (flagRefEl && (c === flagRefEl || c.contains(flagRefEl))) continue;
if ((c.textContent || '').trim() !== '' && !(rankTextNode && c.contains(rankTextNode))) continue;
const st = readComputedMedalStyle(c);
const bf = readComputedMedalStyle(c, '::before');
const af = readComputedMedalStyle(c, '::after');
if (
hasVisualMedalPaint(st, baselineTextColor) ||
hasVisualMedalPaint(bf, baselineTextColor) ||
hasVisualMedalPaint(af, baselineTextColor)
) {
out.push({ el: c, cls: c.getAttribute('class') || '', style: st, before: bf, after: af });
}
}
return out;
}
function findMedalBgInnerChild(slotEl, badgeEl, rankTextNode, flagRefEl) {
const list = findMedalBgInnerChildren(slotEl, badgeEl, rankTextNode, flagRefEl);
return list.length > 0 ? list[0] : null;
}
function captureMedalMediaNode(row, slotEl) {
if (!row || !row.el) return null;
const nameEl = row.nameTextNode ? row.nameTextNode.parentElement : null;
const profitEl = row.profitTextNode ? row.profitTextNode.parentElement : null;
const filterMedia = (scopeEl) => {
if (!scopeEl) return null;
const inDedicatedSlot = Boolean(slotEl && scopeEl === slotEl && scopeEl !== row.el);
const mediaNodes = [...scopeEl.querySelectorAll('svg, img')].filter(m => {
if (row.flagRefEl && (m === row.flagRefEl || m.contains(row.flagRefEl) || isNodeAfter(row.flagRefEl, m))) return false;
if (nameEl && (m === nameEl || m.contains(nameEl) || isNodeAfter(nameEl, m))) return false;
if (profitEl && (m === profitEl || m.contains(profitEl))) return false;
if (m.classList.contains('qx-row-flag-circle') || m.classList.contains('qx-row-avatar-circle')) return false;
const meta = (m.getAttribute('class') || '') + ' ' + (m.getAttribute('src') || '') + ' ' + (m.getAttribute('alt') || '');
if (/flag[-_]?|avatar/i.test(meta) || /flag[-_]?/i.test(m.innerHTML || '')) return false;
if (!inDedicatedSlot && /\buser\b|profile-?avatar/i.test(meta)) return false;
return true;
});
return mediaNodes.length > 0 ? mediaNodes[0] : null;
};
return filterMedia(slotEl || row.el) || (slotEl && slotEl !== row.el ? filterMedia(row.el) : null);
}
function scopeSvgGradientIds(svgHtml, suffix) {
if (!svgHtml || typeof svgHtml !== 'string' || !suffix) return svgHtml;
const ids = [];
svgHtml.replace(/\bid=(["'])([^"']+)\1/gi, (_, _q, id) => {
if (id && !ids.includes(id)) ids.push(id);
return _;
});
if (ids.length === 0) return svgHtml;
let out = svgHtml;
for (const id of ids) {
const escId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const newId = `${id}_${suffix}`;
out = out.replace(new RegExp(`(\\bid=["'])${escId}(["'])`, 'g'), `$1${newId}$2`);
out = out.replace(new RegExp(`url\\(#${escId}\\)`, 'g'), `url(#${newId})`);
out = out.replace(new RegExp(`((?:xlink:)?href=["']#)${escId}(["'])`, 'g'), `$1${newId}$2`);
}
return out;
}
function captureNativeMedalTemplates(container, rows) {
if (!container || !Array.isArray(rows) || rows.length === 0) return {};
const templates = container.__qxMedalTemplates || (container.__qxMedalTemplates = {});
if (!templates.plainStyle || !Array.isArray(templates.plainChain)) {
const plainRow = rows.find(item => item.origRank >= 4 && !item.el.classList.contains('qx-custom-user-row'));
if (plainRow) {
const { badgeEl: pBadge, chain: pChain } = getRankMedalChain(plainRow);
templates.plainRowClass = plainRow.el.getAttribute('class') || '';
if (pBadge) templates.plainStyle = readComputedMedalStyle(pBadge);
if (Array.isArray(pChain) && pChain.length > 0) {
templates.plainChain = pChain.map(node => ({
cls: node.getAttribute('class') || '',
style: readComputedMedalStyle(node)
}));
}
}
}
const baseTxtCol = templates.plainStyle ? templates.plainStyle.textColor : '';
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
const bgInnerList = findMedalBgInnerChildren(slotEl, badgeEl, r.rankTextNode, r.flagRefEl, baseTxtCol);
const bgInner = bgInnerList.length > 0 ? bgInnerList[0] : null;
let medalMediaTag = null;
let medalMediaSrc = null;
let medalMediaHtml = null;
let medalMediaViewBox = null;
let medalMediaClass = null;
let medalMediaStyle = null;
let medalMediaClone = null;
const mediaNode = captureMedalMediaNode(r, slotEl);
if (mediaNode) {
medalMediaClone = mediaNode.cloneNode(true);
medalMediaTag = (mediaNode.tagName || '').toLowerCase();
medalMediaClass = mediaNode.getAttribute('class') || '';
if (medalMediaTag === 'img') {
medalMediaSrc = mediaNode.getAttribute('src') || mediaNode.currentSrc || '';
} else {
medalMediaHtml = mediaNode.innerHTML;
medalMediaViewBox = mediaNode.getAttribute('viewBox') || '';
}
try {
const csM = window.getComputedStyle(mediaNode);
medalMediaStyle = {
fill: csM?.fill || '',
stroke: csM?.stroke || '',
color: csM?.color || '',
width: csM?.width || '',
height: csM?.height || '',
filter: csM?.filter || ''
};
} catch (e) {}
}
const hasPaint = Boolean(
chainCaps.some(c => hasVisualMedalPaint(c.style, baseTxtCol) || hasVisualMedalPaint(c.before, baseTxtCol) || hasVisualMedalPaint(c.after, baseTxtCol)) ||
bgInnerList.some(b => hasVisualMedalPaint(b.style, baseTxtCol) || hasVisualMedalPaint(b.before, baseTxtCol) || hasVisualMedalPaint(b.after, baseTxtCol)) ||
Boolean(medalMediaHtml) ||
Boolean(medalMediaSrc)
);
if (prevTpl && !hasPaint) continue;
const paintSig = [
r.el.getAttribute('class') || '',
...chainCaps.map(c => `${getMedalPaintFingerprint(c.style)}::${getMedalPaintFingerprint(c.before)}::${getMedalPaintFingerprint(c.after)}`),
...bgInnerList.map(b => `${getMedalPaintFingerprint(b.style)}::${getMedalPaintFingerprint(b.before)}::${getMedalPaintFingerprint(b.after)}`),
medalMediaSrc || medalMediaHtml || '',
medalMediaStyle ? `${medalMediaStyle.fill}|${medalMediaStyle.stroke}|${medalMediaStyle.color}|${medalMediaStyle.filter}` : ''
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
bgInnerList: bgInnerList.map(b => ({ cls: b.cls, style: b.style, before: b.before, after: b.after })),
bgInnerStyle: bgInner ? bgInner.style : null,
bgColor: badgeStyle ? badgeStyle.bgColor : '',
bgImage: badgeStyle ? badgeStyle.bgImage : '',
textColor: badgeStyle ? badgeStyle.textColor : '',
border: badgeStyle ? badgeStyle.border : '',
borderRadius: badgeStyle ? badgeStyle.borderRadius : '',
medalMediaTag,
medalMediaSrc,
medalMediaHtml,
medalMediaViewBox,
medalMediaClass,
medalMediaStyle,
medalMediaClone,
hasRankText: Boolean(r.rankTextNode),
hasPaint,
paintSig
};
}
syncNativeMedalPseudoCss(templates);
return templates;
}
function toggleRowMedalPlainMode(row, makePlain, displayRank, templates) {
if (!row || !row.el) return;
const { badgeEl, slotEl, chain } = getRankMedalChain(row);
if (!badgeEl) return;
const parentEl = badgeEl.parentElement && badgeEl.parentElement !== row.el ? badgeEl.parentElement : null;
if (makePlain) {
if (row.el.dataset.qxOrigRowClass === undefined) {
row.el.dataset.qxOrigRowClass = row.el.getAttribute('class') || '';
}
if (!row.el.classList.contains('qx-custom-user-row')) {
const targetPlainRowCls = templates && typeof templates.plainRowClass === 'string'
? templates.plainRowClass
: row.el.dataset.qxOrigRowClass;
if (targetPlainRowCls !== undefined) {
const nextPlainRowCls = mergeClassPreservingQx(row.el.getAttribute('class'), targetPlainRowCls);
if (row.el.getAttribute('class') !== nextPlainRowCls) row.el.setAttribute('class', nextPlainRowCls);
}
}
chain.forEach((node, idx) => {
if (node.dataset.qxOrigChainClass === undefined) {
node.dataset.qxOrigChainClass = node.getAttribute('class') || '';
}
const plainCap = templates?.plainChain?.[idx];
if (plainCap && typeof plainCap.cls === 'string') {
const nextPlainCls = mergeClassPreservingQx(node.getAttribute('class'), plainCap.cls);
if (node.getAttribute('class') !== nextPlainCls) node.setAttribute('class', nextPlainCls);
}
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
(slotEl || row.el).querySelectorAll('[data-qx-bg-inner-styled], [data-qx-native-medal-inner]').forEach(bi => {
clearInlineMedalStyles(bi);
bi.removeAttribute('data-qx-native-medal-inner');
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
if (!row.rankTextNode && Number.isFinite(displayRank)) {
const host = slotEl || badgeEl;
let synthNum = host.querySelector('.qx-plain-rank-num');
if (!synthNum) {
synthNum = document.createElement('span');
synthNum.className = 'qx-plain-rank-num';
const ps = templates?.plainStyle;
if (ps?.fontSize) synthNum.style.fontSize = ps.fontSize;
if (ps?.fontWeight) synthNum.style.fontWeight = ps.fontWeight;
host.appendChild(synthNum);
}
synthNum.textContent = String(displayRank);
}
} else {
chain.forEach(node => node.classList.remove('qx-plain-rank-badge', 'qx-medal-cleared'));
if (parentEl) parentEl.classList.remove('qx-plain-rank-badge', 'qx-medal-cleared');
row.el.querySelectorAll('.qx-plain-rank-badge').forEach(n => n.classList.remove('qx-plain-rank-badge'));
row.el.querySelectorAll('.qx-hide-medal-el').forEach(media => {
media.classList.remove('qx-hide-medal-el');
});
row.el.querySelectorAll('.qx-plain-rank-num').forEach(n => n.remove());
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
toggleRowMedalPlainMode(row, true, targetRank, templates);
return;
}
toggleRowMedalPlainMode(row, false, targetRank, templates);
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
row.el.querySelectorAll('[data-qx-native-medal-inner]').forEach(bi => bi.removeAttribute('data-qx-native-medal-inner'));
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
(slotEl || row.el).querySelectorAll('[data-qx-bg-inner-styled], [data-qx-native-medal-inner]').forEach(bi => {
clearInlineMedalStyles(bi);
bi.removeAttribute('data-qx-native-medal-inner');
delete bi.dataset.qxBgInnerStyled;
});
const baseTxtCol = templates?.plainStyle?.textColor || '';
const tpl = templates ? templates[targetRank] : null;
const origTpl = (!isCustomRow && templates && row.origRank >= 1 && row.origRank <= 3) ? templates[row.origRank] : null;
const origBadgeCls = badgeEl.dataset.qxOrigBadgeClass || '';
if (targetRank === row.origRank && !isCustomRow) {
if (row.el.dataset.qxOrigRowClass !== undefined) {
const restRowCls = mergeClassPreservingQx(row.el.getAttribute('class'), row.el.dataset.qxOrigRowClass);
if (row.el.getAttribute('class') !== restRowCls) row.el.setAttribute('class', restRowCls);
}
chain.forEach(node => {
if (node.dataset.qxOrigChainClass !== undefined) {
const restCls = mergeClassPreservingQx(node.getAttribute('class'), node.dataset.qxOrigChainClass);
if (node.getAttribute('class') !== restCls) node.setAttribute('class', restCls);
}
});
const restoreScope = slotEl && slotEl !== badgeEl ? slotEl : row.el;
restoreScope.querySelectorAll('[data-qx-orig-inner-class]').forEach(bi => {
const restInnerCls = mergeClassPreservingQx(bi.getAttribute('class'), bi.dataset.qxOrigInnerClass);
if (bi.getAttribute('class') !== restInnerCls) bi.setAttribute('class', restInnerCls);
delete bi.dataset.qxOrigInnerClass;
});
restoreScope.querySelectorAll('.qx-cloned-native-medal').forEach(n => n.remove());
restoreScope.querySelectorAll('[data-qx-orig-medal-html], [data-qx-orig-medal-src]').forEach(m => {
if (m.dataset.qxOrigMedalSrc !== undefined) {
m.setAttribute('src', m.dataset.qxOrigMedalSrc);
delete m.dataset.qxOrigMedalSrc;
}
if (m.dataset.qxOrigMedalHtml !== undefined) {
m.innerHTML = m.dataset.qxOrigMedalHtml;
delete m.dataset.qxOrigMedalHtml;
}
if (m.dataset.qxOrigMedalViewbox !== undefined) {
if (m.dataset.qxOrigMedalViewbox) m.setAttribute('viewBox', m.dataset.qxOrigMedalViewbox);
else m.removeAttribute('viewBox');
delete m.dataset.qxOrigMedalViewbox;
}
if (m.dataset.qxOrigMedalClass !== undefined) {
m.setAttribute('class', m.dataset.qxOrigMedalClass);
delete m.dataset.qxOrigMedalClass;
}
m.style.removeProperty('fill');
m.style.removeProperty('stroke');
m.style.removeProperty('color');
m.style.removeProperty('filter');
});
return;
}
let copiedNativeVisual = false;
let appliedDistinctVisual = false;
const tplIsDistinctFromOrig = Boolean(!origTpl || !tpl || tpl.paintSig !== origTpl.paintSig);
if (tpl && typeof tpl.rowClass === 'string') {
const nextRowCls = mergeClassPreservingQx(row.el.getAttribute('class'), tpl.rowClass);
if (row.el.getAttribute('class') !== nextRowCls) {
row.el.setAttribute('class', nextRowCls);
copiedNativeVisual = true;
}
}
if (tpl && Array.isArray(tpl.chain)) {
for (let i = 0; i < chain.length && i < tpl.chain.length; i++) {
const node = chain[i];
const cap = tpl.chain[i];
if (cap && typeof cap.cls === 'string') {
const nextCls = mergeClassPreservingQx(node.getAttribute('class'), cap.cls);
if (node.getAttribute('class') !== nextCls) {
node.setAttribute('class', nextCls);
copiedNativeVisual = true;
}
}
const origNodeHadPaint = Boolean(origTpl?.chain?.[i] && hasVisualMedalPaint(origTpl.chain[i].style, baseTxtCol));
if (cap && applyComputedMedalStyle(node, cap.style, baseTxtCol, origNodeHadPaint || Boolean(tpl.hasPaint && i === 0))) {
copiedNativeVisual = true;
appliedDistinctVisual = true;
}
}
} else if (tpl) {
if (typeof tpl.badgeClass === 'string') {
const nextBCls = mergeClassPreservingQx(badgeEl.getAttribute('class'), tpl.badgeClass);
if (badgeEl.getAttribute('class') !== nextBCls) {
badgeEl.setAttribute('class', nextBCls);
copiedNativeVisual = true;
}
}
if (slotEl && slotEl !== badgeEl && typeof tpl.slotClass === 'string') {
const nextSCls = mergeClassPreservingQx(slotEl.getAttribute('class'), tpl.slotClass);
if (slotEl.getAttribute('class') !== nextSCls) {
slotEl.setAttribute('class', nextSCls);
copiedNativeVisual = true;
}
}
if (applyComputedMedalStyle(badgeEl, tpl.badgeStyle, baseTxtCol, Boolean(tpl.hasPaint))) {
copiedNativeVisual = true;
appliedDistinctVisual = true;
}
if (slotEl && slotEl !== badgeEl && applyComputedMedalStyle(slotEl, tpl.slotStyle, baseTxtCol, Boolean(origTpl?.slotStyle))) {
copiedNativeVisual = true;
appliedDistinctVisual = true;
}
}
if (isCustomRow && row.el.dataset.qxTemplateMode === `top-${targetRank}`) {
if (
hasVisualMedalPaint(readComputedMedalStyle(badgeEl), baseTxtCol) ||
hasVisualMedalPaint(readComputedMedalStyle(badgeEl, '::before'), baseTxtCol) ||
hasVisualMedalPaint(readComputedMedalStyle(badgeEl, '::after'), baseTxtCol) ||
(slotEl && slotEl !== badgeEl && (
hasVisualMedalPaint(readComputedMedalStyle(slotEl), baseTxtCol) ||
hasVisualMedalPaint(readComputedMedalStyle(slotEl, '::before'), baseTxtCol) ||
hasVisualMedalPaint(readComputedMedalStyle(slotEl, '::after'), baseTxtCol)
)) ||
Boolean(findMedalBgInnerChild(slotEl, badgeEl, row.rankTextNode, row.flagRefEl)) ||
Boolean(captureMedalMediaNode(row, slotEl))
) {
copiedNativeVisual = true;
appliedDistinctVisual = true;
}
}
if (tpl) {
badgeEl.setAttribute('data-qx-native-medal', String(targetRank));
if (hasVisualMedalPaint(tpl.badgeBefore, baseTxtCol) || hasVisualMedalPaint(tpl.badgeAfter, baseTxtCol)) {
copiedNativeVisual = true;
appliedDistinctVisual = true;
}
if (slotEl && slotEl !== badgeEl) {
slotEl.setAttribute('data-qx-native-medal-slot', String(targetRank));
if (hasVisualMedalPaint(tpl.slotBefore, baseTxtCol) || hasVisualMedalPaint(tpl.slotAfter, baseTxtCol)) {
copiedNativeVisual = true;
appliedDistinctVisual = true;
}
}
}
if (tpl && slotEl && slotEl !== badgeEl && Array.isArray(tpl.bgInnerList) && tpl.bgInnerList.length > 0) {
const curInners = findMedalBgInnerChildren(slotEl, badgeEl, row.rankTextNode, row.flagRefEl, baseTxtCol);
const fallbackCands = curInners.length >= tpl.bgInnerList.length
? curInners
: [...slotEl.querySelectorAll('div, span, i, b, strong, em, small, p')]
.filter(c => c !== badgeEl && (!row.flagRefEl || (c !== row.flagRefEl && !c.contains(row.flagRefEl))) && ((c.textContent || '').trim() === '' || (row.rankTextNode && c.contains(row.rankTextNode))))
.map(c => ({ el: c }));
for (let ii = 0; ii < fallbackCands.length; ii++) {
const targetInner = fallbackCands[ii]?.el;
const tplInn = tpl.bgInnerList[ii];
if (!targetInner) continue;
if (targetInner.dataset.qxOrigInnerClass === undefined) {
targetInner.dataset.qxOrigInnerClass = targetInner.getAttribute('class') || '';
}
if (tplInn) {
if (typeof tplInn.cls === 'string') {
const nextICls = mergeClassPreservingQx(targetInner.getAttribute('class'), tplInn.cls);
if (targetInner.getAttribute('class') !== nextICls) targetInner.setAttribute('class', nextICls);
}
targetInner.setAttribute('data-qx-native-medal-inner', `${targetRank}:${ii}`);
if (applyComputedMedalStyle(targetInner, tplInn.style, baseTxtCol, true)) {
targetInner.dataset.qxBgInnerStyled = '1';
copiedNativeVisual = true;
appliedDistinctVisual = true;
} else if (hasVisualMedalPaint(tplInn.before, baseTxtCol) || hasVisualMedalPaint(tplInn.after, baseTxtCol)) {
targetInner.dataset.qxBgInnerStyled = '1';
copiedNativeVisual = true;
appliedDistinctVisual = true;
}
} else {
clearResidualMedalPaintProps(targetInner, baseTxtCol);
targetInner.dataset.qxBgInnerStyled = '1';
}
}
} else if (tpl && tpl.bgInnerStyle && slotEl && slotEl !== badgeEl) {
const inner = findMedalBgInnerChild(slotEl, badgeEl, row.rankTextNode, row.flagRefEl);
if (inner && applyComputedMedalStyle(inner.el, tpl.bgInnerStyle, baseTxtCol, true)) {
inner.el.dataset.qxBgInnerStyled = '1';
copiedNativeVisual = true;
appliedDistinctVisual = true;
}
}
if (tpl && (tpl.medalMediaHtml || tpl.medalMediaSrc || tpl.medalMediaClone)) {
let m = captureMedalMediaNode(row, slotEl);
if (m) {
const mTag = (m.tagName || '').toLowerCase();
if (m.dataset.qxOrigMedalClass === undefined) {
m.dataset.qxOrigMedalClass = m.getAttribute('class') || '';
}
if (tpl.medalMediaTag === 'img' && tpl.medalMediaSrc && mTag === 'img') {
if (m.dataset.qxOrigMedalSrc === undefined) m.dataset.qxOrigMedalSrc = m.getAttribute('src') || '';
if (m.getAttribute('src') !== tpl.medalMediaSrc) m.setAttribute('src', tpl.medalMediaSrc);
if (typeof tpl.medalMediaClass === 'string') {
const nextMCls = mergeClassPreservingQx(m.getAttribute('class'), tpl.medalMediaClass);
if (m.getAttribute('class') !== nextMCls) m.setAttribute('class', nextMCls);
}
copiedNativeVisual = true;
appliedDistinctVisual = true;
} else if (tpl.medalMediaHtml && mTag !== 'img') {
if (m.dataset.qxOrigMedalHtml === undefined) m.dataset.qxOrigMedalHtml = m.innerHTML;
if (m.dataset.qxOrigMedalViewbox === undefined) m.dataset.qxOrigMedalViewbox = m.getAttribute('viewBox') || '';
const scopedHtml = scopeSvgGradientIds(tpl.medalMediaHtml, `qxr${targetRank}`);
if (m.innerHTML !== scopedHtml) m.innerHTML = scopedHtml;
if (tpl.medalMediaViewBox) m.setAttribute('viewBox', tpl.medalMediaViewBox);
if (typeof tpl.medalMediaClass === 'string') {
const nextMCls = mergeClassPreservingQx(m.getAttribute('class'), tpl.medalMediaClass);
if (m.getAttribute('class') !== nextMCls) m.setAttribute('class', nextMCls);
}
if (tpl.medalMediaStyle) {
if (tpl.medalMediaStyle.fill) m.style.setProperty('fill', tpl.medalMediaStyle.fill, 'important');
if (tpl.medalMediaStyle.stroke) m.style.setProperty('stroke', tpl.medalMediaStyle.stroke, 'important');
if (tpl.medalMediaStyle.color) m.style.setProperty('color', tpl.medalMediaStyle.color, 'important');
if (tpl.medalMediaStyle.filter && tpl.medalMediaStyle.filter !== 'none') m.style.setProperty('filter', tpl.medalMediaStyle.filter, 'important');
else m.style.setProperty('filter', 'none', 'important');
}
copiedNativeVisual = true;
appliedDistinctVisual = true;
}
} else if (tpl.medalMediaClone && (slotEl || badgeEl)) {
const host = slotEl || badgeEl;
const oldClone = host.querySelector('.qx-cloned-native-medal');
if (oldClone) oldClone.remove();
const clonedMedia = tpl.medalMediaClone.cloneNode(true);
if ((clonedMedia.tagName || '').toLowerCase() === 'svg') {
clonedMedia.innerHTML = scopeSvgGradientIds(clonedMedia.innerHTML, `qxr${targetRank}`);
}
clonedMedia.classList.add('qx-cloned-native-medal');
host.insertBefore(clonedMedia, host.firstChild);
copiedNativeVisual = true;
appliedDistinctVisual = true;
}
}
if (!tplIsDistinctFromOrig && tpl && tpl.badgeClass !== origBadgeCls) {
copiedNativeVisual = true;
}
if (tpl) {
copiedNativeVisual = true;
}
const hasAnyNativeTemplates = Boolean(templates && (templates[1] || templates[2] || templates[3]));
if (!copiedNativeVisual && !hasAnyNativeTemplates && (!appliedDistinctVisual || !isCustomRow)) {
const medalCls = targetRank === 1 ? 'qx-medal-gold' : (targetRank === 2 ? 'qx-medal-silver' : 'qx-medal-bronze');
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
var qxTraderPopoverHideTimer = null;
/* --- REAL TRADE DATA COLLECTOR (NO RANDOM NUMBERS: NETWORK + DOM + REACT + BALANCE DELTA) --- */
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
/* Avoid double-counting a delta fallback trade if network/DOM already captured the exact same trade */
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
const resPromise = origFetch.apply(this || window, arguments);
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
if (window.__qxBuySellClickDoc !== document) {
window.__qxBuySellClickDoc = document;
const onTradeButtonEvent = (ev, recordStake) => {
if (window.__qxExtPaused) return;
const t = ev.target;
if (!t || !t.closest || t.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, .qx-custom-trader-popover')) return;
const btn = t.closest('button, [role="button"]');
if (!btn) return;
const lbl = (btn.textContent || '').replace(/\s+/g, ' ').trim();
if (/^(buy|sell|up|down|call|put)$/i.test(lbl) || /\b(button--success|button--danger|call-btn|put-btn|deal-button)\b/i.test(btn.className || '')) {
if (recordStake) {
const stake = readCurrentInvestmentStake(btn);
if (stake && stake > 0) {
realStore.pendingStakes.push({ amount: stake, ts: Date.now() });
if (realStore.pendingStakes.length > 20) realStore.pendingStakes.shift();
}
if (typeof window.__qxScheduleHeaderResyncFast === 'function') {
window.__qxScheduleHeaderResyncFast();
} else if (typeof window.__qxScheduleHeaderResyncBurst === 'function') {
window.__qxScheduleHeaderResyncBurst();
}
} else {
requestAnimationFrame(() => {
if (typeof window.__qxScheduleHeaderResyncFast === 'function') {
window.__qxScheduleHeaderResyncFast();
} else if (typeof window.__qxScheduleHeaderResyncBurst === 'function') {
window.__qxScheduleHeaderResyncBurst();
}
});
}
}
};
document.addEventListener('pointerdown', (ev) => onTradeButtonEvent(ev, false), true);
document.addEventListener('click', (ev) => onTradeButtonEvent(ev, true), true);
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
var lastFiberRootScanAt = 0;
function scanDomAndReactRealTrades(force) {
const isMainTradePage = /\/(?:demo-)?trade(?:\/|$)/i.test(location.pathname || '');
if (!force && isMainTradePage) return;
const now = performance.now();
if (!force && now - realStore.lastDomScanAt < 5000) return;
realStore.lastDomScanAt = now;
/* 1. Scan Quotex Analytics / Trades History DOM if mounted */
try {
const dealContainers = document.querySelectorAll('[class*="deal" i], [class*="trade" i], [class*="history" i], [class*="order" i]');
for (let i = 0; i < dealContainers.length && i < 80; i++) {
const el = dealContainers[i];
if (!el || el.childElementCount > 12 || el.closest('header, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, .qx-custom-trader-popover, .qx-fake-tx-container')) continue;
const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
if (!txt || txt.length > 160 || txt.length < 6) continue;
if (!txt.includes('$') || /your\s+position|leader\s*board|deposit|payout\s*\d+%|pending\s+trade/i.test(txt)) continue;
/* Skip active countdown open deals ("00:00:15") unless there's already a settled result */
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
/* 2. Shallow React Fiber scan only when forced (popover open) or periodically when still empty */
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
/* Ignore if network tracker just recorded a trade within 1.8s */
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
if (window.__qxTraderPopoverDoc === document) return;
window.__qxTraderPopoverDoc = document;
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
if (/your\s+position/i.test(ctx)) return v;
}
const inlineM = v.match(/^your\s+position\s*:\s*(-|—|100\+|\d{1,3})$/i);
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
var lastLbSignature = '';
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
const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null, false);
let node;
while ((node = walker.nextNode())) {
const val = node.nodeValue || '';
if (/your\s+position/i.test(val) && val.trim() !== 'Your position:' && !/^(your\s+position\s*:)\s*(-|—|100\+|\d{1,3})$/i.test(val.trim())) {
node.nodeValue = 'Your position:';
}
}
let nameElFound = null;
let profitElFound = null;
const targetColor = isLoss ? '#ef4444' : '#0faf59';
const cardTextWalker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null, false);
const cardNodes = [];
let tNode;
while ((tNode = cardTextWalker.nextNode())) {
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
if (nextSiblingVal.includes('$') && (/\$\s*[\d,]+(?:\.\d+)?/.test(nextSiblingVal) || /[\d,]+(?:\.\d+)?\s*\$/.test(nextSiblingVal) || /^[+-]?\$$/.test(nextSiblingVal))) {
nodeCur.nodeValue = '';
continue;
}
}
if (t.includes('$') && (/\$\s*[\d,]+(?:\.\d+)?/.test(t) || /[\d,]+(?:\.\d+)?\s*\$/.test(t))) {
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
/* Split currency node: prefix '$' followed by separate numeric node */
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
idx++; /* consume paired numeric node */
}
} else if (
!nameElFound &&
t.length <= 60 &&
!/^(?:your\s+position\s*:?|leader\s*board|of\s+the\s+day|how\s+does.*|:|standard:?|pro:?|vip:?)$/i.test(t) &&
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
/* Bind PC-only real trader stats popover when clicking on the Leaderboard top-card name */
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
/* --- 10. TIER LOGIC, DEPOSIT HOOK & STRICT LIVE/DEMO ACCOUNT ISOLATION --- */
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
function getAllSearchRoots() {
const roots = [document];
const addRoot = (r) => {
if (r && !roots.includes(r)) roots.push(r);
};
const inspectHost = (el) => {
const sr = getAccessibleShadow(el);
if (sr) addRoot(sr);
};
try {
for (const sr of trackedShadowRoots) addRoot(sr);
if (Array.isArray(window.__qxAllShadowRoots)) {
for (const sr of window.__qxAllShadowRoots) addRoot(sr);
}
document.querySelectorAll('qx-usermenu-trigger, qx-usermenu, qx-usermenu-dropdown, [class*="usermenu" i]').forEach(inspectHost);
for (let ri = 0; ri < roots.length && ri < 24; ri++) {
const rt = roots[ri];
if (rt !== document && rt.querySelectorAll) {
rt.querySelectorAll('qx-usermenu-trigger, qx-usermenu, qx-usermenu-dropdown').forEach(inspectHost);
}
}
} catch (e) {}
return roots;
}
function findDropdownByPrunedDfs(rootEl) {
if (!rootEl) return null;
const hasBoth = (el) => {
const t = el && el.textContent ? el.textContent : '';
return /live[\s\u200b\u00a0]*account/i.test(t) && /demo[\s\u200b\u00a0]*account/i.test(t);
};
if (!hasBoth(rootEl)) return null;
let cur = rootEl;
let best = rootEl;
for (let depth = 0; depth < 26 && cur; depth++) {
const ch = cur.children || [];
let nextChild = null;
for (let i = ch.length - 1; i >= 0; i--) {
const c = ch[i];
if (!c || c.tagName === 'CANVAS' || c.tagName === 'SVG') continue;
if (c.id === 'settingsPopup' || c.id === 'qxPopupTxOverlay' || c.id === 'qxAnalyticsModal' || c.id === 'qxTxModal' || c.id === 'qx-tx-overlay') continue;
if (hasBoth(c)) {
nextChild = c;
break;
}
}
if (!nextChild) break;
best = nextChild;
cur = nextChild;
}
return (best && (best.textContent || '').length < 4000) ? best : null;
}
function findProfitLeafElsByDfs(rootEl, out, depth) {
if (!rootEl || (depth || 0) > 26 || out.length >= 6) return;
if (rootEl.nodeType === 1) {
if (rootEl.tagName === 'CANVAS' || rootEl.tagName === 'SVG') return;
if (rootEl.id === 'settingsPopup' || rootEl.id === 'qxPopupTxOverlay' || rootEl.id === 'qxAnalyticsModal' || rootEl.id === 'qxTxModal' || rootEl.id === 'qx-tx-overlay') return;
}
const t = rootEl.textContent || '';
if (!/\+\s*\d+%\s*profit/i.test(t)) return;
const ch = rootEl.children || [];
if (rootEl.nodeType === 1 && (ch.length === 0 || /^\s*\+\s*\d+%\s*profit\s*$/i.test(t.trim()))) {
if (!out.includes(rootEl)) out.push(rootEl);
return;
}
let matchedChild = false;
for (let i = ch.length - 1; i >= 0; i--) {
if (/\+\s*\d+%\s*profit/i.test(ch[i].textContent || '')) {
matchedChild = true;
findProfitLeafElsByDfs(ch[i], out, (depth || 0) + 1);
}
}
if (!matchedChild && rootEl.nodeType === 1 && !out.includes(rootEl)) {
out.push(rootEl);
}
}
function fixDropdownLevelCard(balance) {
if (balance === null) return;
const scopes = typeof findAccountDropdownScopes === 'function' ? findAccountDropdownScopes(false) : [];
const roots = getAllSearchRoots();
const searchRoots = [];
const addSearchRoot = (el) => {
if (el && !searchRoots.includes(el)) searchRoots.push(el);
};
roots.forEach(rt => {
if (rt.querySelectorAll) {
rt.querySelectorAll('.p0Ijl, .grOBD').forEach(el => {
addSearchRoot(el);
if (el.parentElement && el.parentElement !== document.body) addSearchRoot(el.parentElement);
});
}
});
scopes.forEach(sc => {
let cur = sc;
for (let up = 0; up < 5 && cur && cur !== document.body && cur.nodeType === 1; up++) {
addSearchRoot(cur);
const t = cur.textContent || '';
if (/\+\s*\d+%\s*profit/i.test(t) || t.length > 3500) break;
cur = cur.parentElement;
}
});
roots.forEach(rt => {
if (rt !== document) addSearchRoot(rt);
});
if (document.body) {
addSearchRoot(document.body);
}
const tier = isUiLiveModeActive() ? getTierInfo(balance) : getTierInfo(0);
const profitNodes = [];
const addProfitEl = (el) => {
if (!el || el.closest?.('#settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay')) return;
const t = (el.textContent || '').trim();
if (el.children.length === 0 || /^\+\s*\d+%\s*profit$/i.test(t)) {
if (!profitNodes.includes(el)) profitNodes.push(el);
return;
}
const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
let tn;
let scanned = 0;
while ((tn = tw.nextNode()) && scanned++ < 200) {
const tv = (tn.nodeValue || '').trim();
if (/^\+\s*\d+%\s*profit$/i.test(tv) && tn.parentElement && !profitNodes.includes(tn.parentElement)) {
profitNodes.push(tn.parentElement);
}
}
};
roots.forEach(rt => {
if (rt.querySelectorAll) {
rt.querySelectorAll('.VgpLl').forEach(el => {
addProfitEl(el);
});
}
});
if (profitNodes.length === 0) {
for (let ri = 0; ri < searchRoots.length; ri++) {
findProfitLeafElsByDfs(searchRoots[ri], profitNodes, 0);
}
}
if (profitNodes.length === 0) return;
const preserveProtectedOrig = (el) => {
try {
const rn = el && el.getRootNode ? el.getRootNode() : null;
if (rn && rn.host && /^QX-PROTECTED-TEXT$/i.test(rn.host.tagName || '')) {
const cur = (el.textContent || '').trim();
if (cur && (!rn.host.dataset.qxOrigTxt || /^:export/i.test(rn.host.dataset.qxOrigTxt))) {
rn.host.dataset.qxOrigTxt = cur;
}
}
} catch (e) {}
};
profitNodes.forEach(profitEl => {
preserveProtectedOrig(profitEl);
if (/^\s*\+\s*\d+%\s*profit\s*$/i.test(profitEl.textContent || '')) {
if (profitEl.textContent.trim() !== tier.profitText) {
profitEl.textContent = tier.profitText;
}
} else {
const tw = document.createTreeWalker(profitEl, NodeFilter.SHOW_TEXT, null, false);
let tn;
while ((tn = tw.nextNode())) {
if (tn.nodeValue && /\+\s*\d+%\s*profit/i.test(tn.nodeValue)) {
const rep = tn.nodeValue.replace(/\+\s*\d+%\s*profit/i, tier.profitText);
if (rep !== tn.nodeValue) tn.nodeValue = rep;
}
}
}
const findTierLabelEl = () => {
const prev = profitEl.previousElementSibling;
if (prev && /^(?:standards?|pro|vip)\s*:?$/i.test((prev.textContent || '').replace(/\s+/g, ''))) {
return prev;
}
let p = profitEl.parentElement;
for (let up = 0; up < 3 && p && p !== document.body; up++) {
const cands = p.querySelectorAll('div, span, b, strong, p');
for (let ci = 0; ci < cands.length; ci++) {
const c = cands[ci];
if (c.children.length > 0 || c === profitEl) continue;
if (/^(?:standards?|pro|vip)\s*:?$/i.test((c.textContent || '').replace(/\s+/g, ''))) {
return c;
}
}
p = p.parentElement;
}
return null;
};
const labelEl = findTierLabelEl();
if (labelEl) {
preserveProtectedOrig(labelEl);
const curLabel = labelEl.textContent.trim();
const isUpper = curLabel === curLabel.toUpperCase() && /[A-Z]/.test(curLabel);
const nextLabel = isUpper ? tier.label.toUpperCase() : tier.label;
if (curLabel.toLowerCase() !== tier.label) {
labelEl.textContent = nextLabel;
}
}
let cardBox = profitEl.parentElement;
let levelSvg = null;
for (let up = 0; up < 4 && cardBox && cardBox !== document.body; up++) {
const svgs = [...cardBox.querySelectorAll('svg')].filter(svg => {
return !svg.classList.contains('icon-eye') && !svg.closest('.Wo6tF') && !svg.closest('button') && !/eye/i.test(svg.getAttribute('class') || '');
});
if (svgs.length > 0) {
levelSvg = svgs[0];
break;
}
cardBox = cardBox.parentElement;
}
if (levelSvg) {
if (levelSvg.getAttribute('data-qx-tier') !== tier.iconId) {
levelSvg.setAttribute('data-qx-tier', tier.iconId);
if (!levelSvg.getAttribute('viewBox')) levelSvg.setAttribute('viewBox', '0 0 24 24');
setSvgSpriteUse(levelSvg, tier.iconId, 16);
}
}
});
}
function findSingleAccountRow(textNode) {
let cur = textNode.parentElement;
let best = textNode.parentElement;
for (let i = 0; i < 8 && cur && cur !== document.body; i++) {
const role = cur.getAttribute ? cur.getAttribute('role') : '';
if (cur.tagName === 'UL' || cur.classList?.contains('grOBD') || cur.classList?.contains('p0Ijl') || role === 'menu' || role === 'listbox') break;
const txt = cur.textContent || '';
const hasLive = /live[\s\u200b\u00a0]*account/i.test(txt);
const hasDemo = /demo[\s\u200b\u00a0]*account/i.test(txt);
if (hasLive && hasDemo) break;
if (hasLive || hasDemo) {
best = cur;
if (cur.tagName === 'LI' || role === 'menuitem' || role === 'option') break;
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
var lastDropdownFallbackScanAt = 0;
var cachedAccountDropdownScope = null;
function findTightestDropdownScope(rootEl) {
return findDropdownByPrunedDfs(rootEl);
}
function ensureDropdownShadowStyle(scopeEl) {
try {
const rn = scopeEl && typeof scopeEl.getRootNode === 'function' ? scopeEl.getRootNode() : null;
if (rn && rn !== document && rn.nodeType === 11 && !rn.querySelector?.('#qx-dropdown-shadow-style')) {
const st = document.createElement('style');
st.id = 'qx-dropdown-shadow-style';
st.textContent = '[data-qx-account="demo"] .RujZE,[data-qx-account="demo"] [data-qx-dot="1"]{display:none!important;opacity:0!important;visibility:hidden!important;}[data-qx-account="live"] .RujZE,[data-qx-account="live"] [data-qx-dot="1"]{display:inline-block!important;opacity:1!important;visibility:visible!important;}';
rn.appendChild(st);
}
} catch (e) {}
}
function findAccountDropdownScopes(allowFallbackScan) {
const scopes = [];
const addScope = (el) => {
if (el && el.isConnected && !el.closest?.('#settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay') && !scopes.includes(el)) {
scopes.push(el);
cachedAccountDropdownScope = el;
ensureDropdownShadowStyle(el);
}
};
if (cachedAccountDropdownScope && cachedAccountDropdownScope.isConnected) {
const ct = cachedAccountDropdownScope.textContent || '';
if (ct.length < 3600 && /live[\s\u200b\u00a0]*account/i.test(ct) && /demo[\s\u200b\u00a0]*account/i.test(ct)) {
addScope(cachedAccountDropdownScope);
} else {
cachedAccountDropdownScope = null;
}
}
const roots = getAllSearchRoots();
for (let ri = 0; ri < roots.length; ri++) {
const rt = roots[ri];
if (!rt || !rt.querySelectorAll) continue;
rt.querySelectorAll('.grOBD, .p0Ijl, ul[class*="account" i], [data-qx-account]').forEach(el => {
addScope(el.hasAttribute('data-qx-account') ? el.parentElement : el);
});
rt.querySelectorAll('li.RDtBn, li[class*="RdTBn"]').forEach(li => addScope(li.parentElement));
}
if (scopes.length === 0) {
for (let ri = 0; ri < roots.length && scopes.length === 0; ri++) {
const rt = roots[ri];
if (!rt || !rt.querySelectorAll) continue;
const radios = rt.querySelectorAll('input[type="radio"], [role="radio"]');
for (let idx = 0; idx < radios.length; idx++) {
let p = radios[idx].parentElement;
for (let up = 0; up < 7 && p && p !== document.body && p !== rt; up++) {
const txt = p.textContent || '';
if (txt.length < 2400 && /live[\s\u200b\u00a0]*account/i.test(txt) && /demo[\s\u200b\u00a0]*account/i.test(txt)) {
addScope(p);
break;
}
p = p.parentElement;
}
}
}
}
if (scopes.length === 0 && document.body) {
for (let ri = 0; ri < roots.length && scopes.length === 0; ri++) {
const rt = roots[ri];
if (rt !== document) {
const tightSr = findDropdownByPrunedDfs(rt);
if (tightSr) addScope(tightSr);
}
}
if (scopes.length === 0) {
const now = performance.now();
if (allowFallbackScan || now - lastDropdownFallbackScanAt >= 300) {
lastDropdownFallbackScanAt = now;
const tightBody = findDropdownByPrunedDfs(document.body);
if (tightBody) addScope(tightBody);
}
}
}
return scopes;
}
function installAccountSwitchGuard(hasDropdown) {
if ((hasDropdown || !window.__qxAccountSwitchGuardInstalled) && !window.__qxSwitchingToDemo) {
const roots = getAllSearchRoots();
roots.forEach(rt => {
if (!rt || !rt.querySelectorAll) return;
if (!window.__qxHookedBoot) {
rt.querySelectorAll('a[href*="demo-trade"]').forEach(a => {
if (a.closest && a.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal')) return;
if (!a.dataset.qxOrigHref) {
a.dataset.qxOrigHref = a.getAttribute('href') || '';
a.removeAttribute('href');
a.setAttribute('role', 'presentation');
}
});
}
if (isStickyDemoActive()) {
rt.querySelectorAll('.grOBD a[href*="/trade"], .p0Ijl a[href*="/trade"], [data-qx-account="live"] a[href*="/trade"]').forEach(a => {
const href = a.getAttribute('href') || '';
if (href && !/demo-trade/i.test(href)) {
a.dataset.qxOrigLiveHref = href;
a.removeAttribute('href');
a.setAttribute('role', 'presentation');
}
});
}
});
}
if (window.__qxAccountSwitchGuardInstalled) return;
window.__qxAccountSwitchGuardInstalled = true;
const isAllowedDemoEditButton = (target) => {
if (!target || !target.closest) return false;
return Boolean(target.closest(
'button, svg[class*="edit"], svg[class*="pencil"], svg[class*="refresh"], [class*="edit"], [class*="pencil"], [class*="refresh"]'
));
};
const guardDemoEvent = (ev) => {
if (window.__qxExtPaused || window.__qxAllowProgrammaticDemoClick || window.__qxSwitchingToDemo) return;
const rawT = (typeof ev.composedPath === 'function' ? ev.composedPath()[0] : null) || ev.target;
const target = rawT && rawT.nodeType === 3 ? rawT.parentElement : rawT;
if (!target || !target.closest) return;
if (target.closest('#settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, #qxNativeAlertModal, #qx-sw-wrap, .swal2-container, .message-popup, #centeredDeveloperMessage')) return;
if (window.__qxHookedBoot && target.closest('[data-qx-row]') && !isAllowedDemoEditButton(target)) return;
const demoAnchor = target.closest('a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"]');
const maybeRow = target.closest('[data-qx-account="demo"], li.RDtBn, li[class*="RdTBn"], li, [role="menuitem"], [role="option"]');
const demoRow = target.closest('[data-qx-account="demo"]') || (maybeRow && !/live\s+account/i.test(maybeRow.textContent || '') && (/demo\s+account/i.test(maybeRow.textContent || '') || maybeRow.querySelector('a[href*="demo-trade"], input[value="demo"], svg[class*="pencil"], svg[class*="refresh"]')) ? maybeRow : null);
if (demoAnchor || demoRow) {
if (demoRow && isAllowedDemoEditButton(target) && !target.closest('input[type="radio"], [role="radio"], a')) {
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
const scopeRoot = demoRow?.closest('.grOBD, .p0Ijl, ul') || cachedAccountDropdownScope || document;
const liveRow = scopeRoot.querySelector('[data-qx-account="live"]');
const liveRadio = liveRow ? liveRow.querySelector('input[type="radio"]') : null;
if (liveRadio && !liveRadio.checked) liveRadio.checked = true;
setTimeout(() => { if (!window.__qxExtPaused) syncAccountDropdownState(undefined, true); }, 25);
return false;
}
if (isStickyDemoActive()) {
const liveRow = target.closest('[data-qx-account="live"]');
const liveAnchor = target.closest('.grOBD a[data-qx-orig-live-href], .p0Ijl a[data-qx-orig-live-href], .grOBD a[href*="/trade"], .p0Ijl a[href*="/trade"], [data-qx-account="live"] a');
if (liveRow || liveAnchor) {
if (isAllowedDemoEditButton(target)) return;
if (ev.cancelable) ev.preventDefault();
ev.stopPropagation();
if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
const liveRadio = liveRow ? liveRow.querySelector('input[type="radio"]') : null;
if (liveRadio && !liveRadio.checked) liveRadio.checked = true;
setTimeout(() => { if (!window.__qxExtPaused) syncAccountDropdownState(undefined, true); }, 25);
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
/* Hook header "+ Deposit" / "Deposit" button to open the Settings / Fake Tx Popup without navigating away */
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
function fixAccountLabels(balanceOverride, allowFallbackScan) {
if (window.__qxExtPaused || window.__qxSwitchingToDemo) return false;
const scopes = findAccountDropdownScopes(Boolean(allowFallbackScan));
if (scopes.length === 0) return false;
let liveBalNum = balanceOverride !== undefined ? balanceOverride : getBalance();
if (liveBalNum === null && typeof lastValidBalance === 'number' && Number.isFinite(lastValidBalance) && lastValidBalance >= 0) {
liveBalNum = lastValidBalance;
}
const formattedLive = (liveBalNum !== null && Number.isFinite(liveBalNum) && liveBalNum >= 0) ? formatUsd(liveBalNum) : null;
const rawDemoStr = (typeof window.__qxDemoBalOverride === 'number' && Number.isFinite(window.__qxDemoBalOverride))
? String(window.__qxDemoBalOverride)
: (panelConfig.demoAccountBalance ?? '10000');
const demoNum = parseFloat(String(rawDemoStr).replace(/[^0-9.]/g, ''));
const formattedDemo = Number.isFinite(demoNum) && demoNum >= 0 ? formatUsd(demoNum) : '$10,000.00';
const getDiffCls = (srcEl, otherEl) => {
if (!srcEl || !otherEl || !srcEl.classList || !otherEl.classList) return [];
const otherSet = new Set([...otherEl.classList]);
return [...srcEl.classList].filter(c => c && !c.startsWith('qx-') && !otherSet.has(c));
};
scopes.forEach(dropdownScope => {
const labelNodes = [];
const walker = document.createTreeWalker(dropdownScope, NodeFilter.SHOW_TEXT, null, false);
let node;
while ((node = walker.nextNode())) {
const t = stripZeroWidth(node.nodeValue || '').trim();
if (/^(live|demo)\s+account$/i.test(t) && node.parentElement) {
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
/live[\s\u200b\u00a0]*account/i.test(rowText) ||
(row && row.querySelector('a[href*="/trade"]:not([href*="demo"]), input[value="live"]'))
);
const hasDemoHint = Boolean(
row && (
/demo[\s\u200b\u00a0]*account/i.test(rowText) ||
row.querySelector('a[href*="demo-trade"], a[data-qx-orig-href*="demo-trade"], input[value="demo"], svg[class*="edit"], svg[class*="pencil"], svg[class*="refresh"]') ||
row.innerHTML.includes('icon-pencil') ||
row.innerHTML.includes('icon-refresh')
)
);
return { textNode, row, idx, hasDailyLimit, hasLiveHint, hasDemoHint };
});
} else {
const listItems = [...dropdownScope.querySelectorAll('li, li.RDtBn, li[class*="RdTBn"], [role="menuitem"], [role="option"]')].filter(
li => !li.closest('#settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay')
);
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
} else {
const kids = [...(dropdownScope.children || [])].filter(
c => !c.closest('#settingsPopup, #qxPopupTxOverlay, #qxAnalyticsModal, #qxTxModal, #qx-tx-overlay')
);
const liveKid = kids.find(c => /live[\s\u200b\u00a0]*account/i.test(c.textContent || '') && !/demo[\s\u200b\u00a0]*account/i.test(c.textContent || ''));
const demoKid = kids.find(c => /demo[\s\u200b\u00a0]*account/i.test(c.textContent || '') && !/live[\s\u200b\u00a0]*account/i.test(c.textContent || ''));
if (liveKid && demoKid) {
rows = [
{ textNode: null, row: liveKid, idx: 0, hasDailyLimit: /daily limit|set limit/i.test(liveKid.textContent || ''), hasLiveHint: true, hasDemoHint: false },
{ textNode: null, row: demoKid, idx: 1, hasDailyLimit: false, hasLiveHint: false, hasDemoHint: true }
];
}
}
}
if (rows.length >= 2) {
const demoItem = rows.find(r => r.hasDemoHint || (!r.hasLiveHint && !r.hasDailyLimit && r.idx >= 1));
const liveItem = rows.find(r => r !== demoItem && (r.hasLiveHint || r.hasDailyLimit || r.idx === 0));
const getRadioWrap = (r) => {
if (!r) return null;
const ir = r.querySelector('input[type="radio"]');
if (ir && ir.parentElement && ir.parentElement !== r) return ir.parentElement;
const directRadio = r.querySelector('[role="radio"], [class*="radio" i]');
if (directRadio) return directRadio;
for (let ci = 0; ci < r.children.length; ci++) {
const ch = r.children[ci];
if (ch.tagName === 'BUTTON' || ch.tagName === 'SVG') continue;
const ct = (ch.textContent || '').trim();
if (ct === '' && !ch.querySelector('a, button, svg')) return ch;
}
const deepCands = r.querySelectorAll('div, span, label');
for (let di = 0; di < deepCands.length && di < 20; di++) {
const el = deepCands[di];
if (el.tagName === 'A' || el.tagName === 'BUTTON' || el.tagName === 'SVG') continue;
if (el.closest('button, [class*="edit" i], [class*="pencil" i], [class*="refresh" i]')) continue;
if ((el.textContent || '').trim() === '' && !el.querySelector('a, button, svg')) return el;
}
return null;
};
if (demoItem?.row && liveItem?.row && !demoItem.row.dataset.qxActiveRowCls) {
const diffRow = getDiffCls(demoItem.row, liveItem.row);
['Qx5RW', 'active', 'selected'].forEach(c => { if (!diffRow.includes(c)) diffRow.push(c); });
demoItem.row.dataset.qxActiveRowCls = diffRow.join(' ');
const dLink = demoItem.row.tagName === 'A' ? demoItem.row : demoItem.row.querySelector('a');
const lLink = liveItem.row.tagName === 'A' ? liveItem.row : liveItem.row.querySelector('a');
const diffLink = getDiffCls(dLink, lLink);
['Qx5RW', 'active', 'selected'].forEach(c => { if (!diffLink.includes(c)) diffLink.push(c); });
if (dLink) demoItem.row.dataset.qxActiveLinkCls = diffLink.join(' ');
}
const dWrap = getRadioWrap(demoItem?.row);
const lWrap = getRadioWrap(liveItem?.row);
if (dWrap && lWrap && !dWrap.dataset.qxWrapActiveCls) {
const wDiff = getDiffCls(dWrap, lWrap);
if (wDiff.length > 0) dWrap.dataset.qxWrapActiveCls = wDiff.join(' ');
if (dWrap.firstElementChild && lWrap.firstElementChild && dWrap.firstElementChild.tagName === lWrap.firstElementChild.tagName) {
const cDiff = getDiffCls(dWrap.firstElementChild, lWrap.firstElementChild);
if (cDiff.length > 0) dWrap.dataset.qxInnerCircleActiveCls = cDiff.join(' ');
}
}
const activeRowClasses = (demoItem?.row?.dataset?.qxActiveRowCls || 'Qx5RW active').split(/\s+/).filter(Boolean);
const activeLinkClasses = (demoItem?.row?.dataset?.qxActiveLinkCls || 'Qx5RW active').split(/\s+/).filter(Boolean);
const wrapActiveClasses = (dWrap?.dataset?.qxWrapActiveCls || '').split(/\s+/).filter(Boolean);
const innerCircleActiveClasses = (dWrap?.dataset?.qxInnerCircleActiveCls || '').split(/\s+/).filter(Boolean);
const findDotEls = (r) => {
if (!r) return [];
const ruj = [...r.querySelectorAll('.RujZE')];
if (ruj.length > 0) return ruj;
const wrap = getRadioWrap(r);
if (!wrap) return [];
const directNonInput = [...wrap.children].filter(ch => ch.tagName !== 'INPUT' && !ch.hasAttribute('data-qx-synth-dot'));
if (directNonInput.length === 1 && directNonInput[0].children && directNonInput[0].children.length === 1) {
return [directNonInput[0].children[0]];
}
return directNonInput;
};
const demoOriginalDots = findDotEls(demoItem?.row).filter(el => !el.hasAttribute('data-qx-synth-dot'));
if (demoItem?.row && liveItem?.row && !demoItem.row.querySelector('input[type="radio"], [role="radio"]') && !liveItem.row.dataset.qxSvgRadioSwapped) {
const getFirstNonEditSvg = (r) => [...r.querySelectorAll('svg')].find(s => !/pencil|edit|refresh/i.test((s.getAttribute('class') || '') + ' ' + s.innerHTML) && !s.closest('button'));
const dSvg = getFirstNonEditSvg(demoItem.row);
const lSvg = getFirstNonEditSvg(liveItem.row);
if (dSvg && lSvg && dSvg.innerHTML !== lSvg.innerHTML) {
const tmp = lSvg.innerHTML;
lSvg.innerHTML = dSvg.innerHTML;
dSvg.innerHTML = tmp;
liveItem.row.dataset.qxSvgRadioSwapped = '1';
}
}
const uiLive = isUiLiveModeActive();
rows.forEach(item => {
const isDemoRow = item === demoItem || item.hasDemoHint || (!item.hasLiveHint && !item.hasDailyLimit && item.idx >= 1);
if (item.row && !item.row.dataset.qxNativeWasActive) {
const rowLink = item.row.tagName === 'A' ? item.row : item.row.querySelector('a');
const wasActive =
activeRowClasses.some(c => item.row.classList.contains(c)) ||
item.row.getAttribute('aria-checked') === 'true' ||
Boolean(rowLink && activeLinkClasses.some(c => rowLink.classList.contains(c))) ||
Boolean(item.row.querySelector('input[type="radio"]')?.checked);
item.row.dataset.qxNativeWasActive = wasActive ? '1' : '0';
if (isDemoRow && wasActive) {
try { sessionStorage.setItem('__qxWasDemoSession', '1'); } catch (e) {}
}
}
const isRowActive = uiLive ? !isDemoRow : isDemoRow;
if (isDemoRow) {
if (item.textNode && item.textNode.nodeValue.trim() !== 'Demo Account') {
item.textNode.nodeValue = 'Demo Account';
}
} else {
if (item.textNode && item.textNode.nodeValue.trim() !== 'Live Account') {
item.textNode.nodeValue = 'Live Account';
}
}
if (!isRowActive) {
if (item.row) {
const acctAttr = isDemoRow ? 'demo' : 'live';
if (item.row.getAttribute('data-qx-account') !== acctAttr) {
item.row.setAttribute('data-qx-account', acctAttr);
}
if (item.row.getAttribute('aria-checked') !== 'false') {
item.row.setAttribute('aria-checked', 'false');
}
activeRowClasses.forEach(c => {
if (item.row.classList.contains(c)) item.row.classList.remove(c);
});
const linkEl = item.row.tagName === 'A' ? item.row : item.row.querySelector('a');
if (linkEl) {
activeLinkClasses.forEach(c => {
if (linkEl.classList.contains(c)) linkEl.classList.remove(c);
});
}
item.row.querySelectorAll('.Qx5RW, .active, .selected').forEach(ch => {
ch.classList.remove('Qx5RW', 'active', 'selected');
});
const rWrap = getRadioWrap(item.row);
if (rWrap && wrapActiveClasses.length > 0) {
wrapActiveClasses.forEach(c => rWrap.classList.remove(c));
}
if (rWrap?.firstElementChild && innerCircleActiveClasses.length > 0) {
innerCircleActiveClasses.forEach(c => rWrap.firstElementChild.classList.remove(c));
}
item.row.querySelectorAll('.RujZE, [data-qx-dot="1"]').forEach(spanRuj => {
if (spanRuj.style.display !== 'none') spanRuj.style.setProperty('display', 'none', 'important');
if (spanRuj.style.opacity !== '0') spanRuj.style.setProperty('opacity', '0', 'important');
if (spanRuj.style.visibility !== 'hidden') spanRuj.style.setProperty('visibility', 'hidden', 'important');
});
demoOriginalDots.forEach(dotEl => {
if (item.row.contains(dotEl)) {
dotEl.setAttribute('data-qx-dot', '1');
if (dotEl.style.display !== 'none') dotEl.style.setProperty('display', 'none', 'important');
if (dotEl.style.opacity !== '0') dotEl.style.setProperty('opacity', '0', 'important');
if (dotEl.style.visibility !== 'hidden') dotEl.style.setProperty('visibility', 'hidden', 'important');
}
});
item.row.querySelectorAll('input[type="radio"]').forEach(inputRadio => {
if (inputRadio.checked) inputRadio.checked = false;
if (inputRadio.defaultChecked) inputRadio.defaultChecked = false;
if (inputRadio.hasAttribute('checked')) inputRadio.removeAttribute('checked');
});
item.row.querySelectorAll('[role="radio"]').forEach(roleRadio => {
if (roleRadio.getAttribute('aria-checked') !== 'false') {
roleRadio.setAttribute('aria-checked', 'false');
}
});
if (isDemoRow) {
if (formattedDemo) setFirstDollarText(item.row, formattedDemo, true);
else restoreFirstDollarText(item.row);
} else if (formattedLive) {
setFirstDollarText(item.row, formattedLive, false);
}
}
} else {
if (item.row) {
const acctAttr = isDemoRow ? 'demo' : 'live';
if (item.row.getAttribute('data-qx-account') !== acctAttr) {
item.row.setAttribute('data-qx-account', acctAttr);
}
if (item.row.getAttribute('aria-checked') !== 'true') {
item.row.setAttribute('aria-checked', 'true');
}
activeRowClasses.forEach(c => {
if (c !== 'selected' && !item.row.classList.contains(c)) item.row.classList.add(c);
});
const linkEl = item.row.tagName === 'A' ? item.row : item.row.querySelector('a');
if (linkEl) {
activeLinkClasses.forEach(c => {
if (c !== 'selected' && !linkEl.classList.contains(c)) linkEl.classList.add(c);
});
}
const rWrap = getRadioWrap(item.row);
if (rWrap && wrapActiveClasses.length > 0) {
wrapActiveClasses.forEach(c => { if (!rWrap.classList.contains(c)) rWrap.classList.add(c); });
}
if (rWrap?.firstElementChild && innerCircleActiveClasses.length > 0) {
innerCircleActiveClasses.forEach(c => { if (!rWrap.firstElementChild.classList.contains(c)) rWrap.firstElementChild.classList.add(c); });
}
let firstInputRadio = null;
item.row.querySelectorAll('input[type="radio"]').forEach(inputRadio => {
if (!firstInputRadio) firstInputRadio = inputRadio;
if (!inputRadio.checked) inputRadio.checked = true;
if (!inputRadio.defaultChecked) inputRadio.defaultChecked = true;
if (!inputRadio.hasAttribute('checked')) inputRadio.setAttribute('checked', 'checked');
});
item.row.querySelectorAll('[role="radio"]').forEach(roleRadio => {
if (roleRadio.getAttribute('aria-checked') !== 'true') {
roleRadio.setAttribute('aria-checked', 'true');
}
});
let spanRuj = item.row.querySelector('.RujZE, [data-qx-synth-dot="1"]');
const dParent = demoOriginalDots[0]?.parentElement;
const targetWrap = (dParent && dParent === dWrap?.firstElementChild && lWrap?.firstElementChild) ? lWrap.firstElementChild : (rWrap || firstInputRadio?.parentElement);
const existingInnerDot = (!spanRuj && lWrap?.firstElementChild && dParent === dWrap && innerCircleActiveClasses.length > 0 && lWrap.firstElementChild.tagName === demoOriginalDots[0]?.tagName)
? lWrap.firstElementChild
: null;
if (existingInnerDot) {
spanRuj = existingInnerDot;
} else if (!spanRuj && demoOriginalDots.length > 0 && targetWrap) {
spanRuj = demoOriginalDots[0].cloneNode(true);
spanRuj.setAttribute('data-qx-synth-dot', '1');
spanRuj.setAttribute('data-qx-dot', '1');
targetWrap.appendChild(spanRuj);
}
if (spanRuj) {
spanRuj.setAttribute('data-qx-dot', '1');
if (spanRuj.style.display !== 'inline-block') spanRuj.style.setProperty('display', 'inline-block', 'important');
if (spanRuj.style.visibility !== 'visible') spanRuj.style.setProperty('visibility', 'visible', 'important');
if (spanRuj.style.opacity !== '1') spanRuj.style.setProperty('opacity', '1', 'important');
}
if (isDemoRow) {
if (formattedDemo) setFirstDollarText(item.row, formattedDemo, true);
else restoreFirstDollarText(item.row);
} else if (formattedLive) {
setFirstDollarText(item.row, formattedLive, false);
}
}
}
});
}
});
installAccountSwitchGuard(true);
return true;
}
function findHeaderTriggerContainers() { return []; }
function fixAccountAndIcon() {}
function fixBalancesAndUI(balanceOverride) {
if (window.__qxExtPaused) return;
const scopes = findAccountDropdownScopes(false);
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
function syncAccountDropdownState(balanceOverride, allowFallbackScan) {
if (window.__qxExtPaused) return false;
let bal = balanceOverride !== undefined ? balanceOverride : getBalance();
if (bal === null || bal === 0) {
const scs = findAccountDropdownScopes(Boolean(allowFallbackScan));
for (let i = 0; i < scs.length; i++) {
const demoEl = scs[i].querySelector('[data-qx-account="demo"]') ||
[...scs[i].children].find(c => /demo[\s\u200b\u00a0]*account/i.test(c.textContent || '') && !/live[\s\u200b\u00a0]*account/i.test(c.textContent || ''));
if (demoEl) {
const db = parseDollarAmount(demoEl.querySelector('[data-qx-orig-demo-text]')?.dataset?.qxOrigDemoText || demoEl.textContent || '');
if (db !== null && db > 0) {
bal = saveValidBalanceCache(db);
break;
}
}
}
}
const hadDropdown = fixAccountLabels(bal, allowFallbackScan);
fixDropdownLevelCard(bal);
if (hadDropdown) {
fixBalancesAndUI(bal);
}
return hadDropdown;
}
window.__qxSyncAccountDropdown = function (allowFallbackScan) {
return syncAccountDropdownState(undefined, Boolean(allowFallbackScan));
};
installAccountSwitchGuard(false);
/* --- 11. FAKE PAYMENTS / TRANSACTIONS HISTORY INJECTOR (DESKTOP + MOBILE) --- */
var cachedTxHeaderRow = null;
var lastTxScanAt = 0;
function isStrictPcDevice() {
const vw = Math.max(window.innerWidth || 0, document.documentElement?.clientWidth || 0);
const ua = navigator.userAgent || '';
const isMobileUa = /Mobi|Android|iPhone|iPad|iPod|Windows Phone|Mobile|Tablet|Silk|Kindle/i.test(ua);
const isTouchCapable = (typeof navigator.maxTouchPoints === 'number' && navigator.maxTouchPoints > 1) ||
(typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches);
if (isMobileUa) return vw >= 1024 && !isTouchCapable;
if (isTouchCapable && vw < 1100) return false;
return vw >= 900;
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
if (!isStrictPcDevice() || (vw > 0 && vw < 900)) return false;
const w = targetEl && targetEl.offsetWidth ? targetEl.offsetWidth : (targetEl?.parentElement?.offsetWidth || 0);
if (w > 0 && w < 680) return false;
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
function mountFakeTxIntoHost(host, txs, signature, hideChildrenList, prependTop) {
if (!host) return false;
ensureTxToolbar();
if (Array.isArray(hideChildrenList)) {
hideChildrenList.forEach(ch => {
if (!ch || ch.classList.contains('qx-fake-tx-container') || ch.classList.contains('qx-tx-toolbar')) return;
if (!ch.classList.contains('qx-hide-orig-el')) ch.classList.add('qx-hide-orig-el');
});
}
if (host.tagName !== 'TABLE' && host.tagName !== 'TBODY' && !host.classList.contains('qx-fake-tx-host')) {
host.classList.add('qx-fake-tx-host');
}
const desktopMode = isUseDesktopTxLayout(host);
const fullSig = signature + '|' + (desktopMode ? 'D' : 'M');
let fakeBox = host.querySelector(':scope > .qx-fake-tx-container');
if (!fakeBox) {
fakeBox = document.createElement('div');
fakeBox.className = 'qx-fake-tx-container';
if (prependTop && host.firstChild) {
host.insertBefore(fakeBox, host.firstChild);
} else {
host.appendChild(fakeBox);
}
} else if (prependTop && host.firstElementChild !== fakeBox) {
host.insertBefore(fakeBox, host.firstChild);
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
if (!isPayPath && !hasCachedHeader) {
if (!force && now - lastTxScanAt < 8000) return;
if (!document.querySelector('table, [role="dialog"]')) {
lastTxScanAt = now;
return;
}
}
syncLiveConfigFromStorage();
const txs = Array.isArray(panelConfig.transactions) ? panelConfig.transactions : [];
if (txs.length === 0) {
document.querySelectorAll('.qx-fake-tx-container').forEach(el => {
const host = el.parentElement;
el.remove();
if (host) {
host.classList.remove('qx-fake-tx-host');
host.querySelectorAll('.qx-hide-orig-el').forEach(h => h.classList.remove('qx-hide-orig-el'));
}
});
return;
}
const signature = JSON.stringify(txs);
const minGap = isPayPath ? 450 : 5500;
if (!force && now - lastTxScanAt < minGap) return;
lastTxScanAt = now;
const skipSel = '.qx-fake-tx-container, #settingsPopup, #qxPopupTxOverlay, #qxTxModal, #qx-tx-overlay, #qxAnalyticsModal, header, nav, aside, .grOBD, .p0Ijl';
/* 1. Check real HTML <table> with thead / header row (on ALL devices & high-DPI viewports) */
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
[...tbl.children].forEach(ch => {
if (ch.tagName === 'TR' && ch !== headEl && !ch.classList.contains('qx-fake-pay-tr') && !ch.classList.contains('qx-fake-pay-tr-card')) {
if (!ch.classList.contains('qx-hide-orig-el')) ch.classList.add('qx-hide-orig-el');
}
});
const desktopMode = isUseDesktopTxLayout(tbl);
if (!desktopMode && (headEl.tagName === 'THEAD' || headEl.tagName === 'TR') && !headEl.classList.contains('qx-hide-orig-el')) {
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
/* 2. Div / Flex / Grid / ARIA table header-row layout (works across mobile/tablet/high-DPI/PC) */
let headerRow = hasCachedHeader ? cachedTxHeaderRow : null;
if (!headerRow) {
const nodeSelector = isPayPath
? 'div, section, ul, header, [role="row"], [role="table"] > div, [role="grid"] > div'
: '[class*="transaction" i], [class*="history" i], [class*="payment" i], [class*="balance" i], [class*="operation" i], [role="dialog"] div, [role="table"] [role="row"], [role="grid"] [role="row"]';
const nodes = document.querySelectorAll(nodeSelector);
let bestLen = Infinity;
const scanMax = isPayPath ? 2800 : 1200;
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
const desktopMode = isUseDesktopTxLayout(listContainer);
[...listContainer.children].forEach(child => {
if (child.classList.contains('qx-fake-tx-container') || child.classList.contains('qx-tx-toolbar')) return;
if (child === headerRow || child.contains(headerRow)) {
const isPureWrap = !desktopMode && !child.querySelector('input, select, button, table, .qx-fake-tx-container') &&
(child.textContent || '').replace(/\s+/g, ' ').trim() === (headerRow.textContent || '').replace(/\s+/g, ' ').trim();
if (isPureWrap) {
if (!child.classList.contains('qx-hide-orig-el')) child.classList.add('qx-hide-orig-el');
} else if (desktopMode && child.classList.contains('qx-hide-orig-el')) {
child.classList.remove('qx-hide-orig-el');
}
return;
}
if (!child.classList.contains('qx-hide-orig-el')) {
child.classList.add('qx-hide-orig-el');
}
});
if (!desktopMode && !headerRow.classList.contains('qx-hide-orig-el')) {
headerRow.classList.add('qx-hide-orig-el');
} else if (desktopMode && headerRow.classList.contains('qx-hide-orig-el')) {
headerRow.classList.remove('qx-hide-orig-el');
}
mountFakeTxIntoHost(listContainer, txs, signature, null, !desktopMode);
return;
}
/* 3. Empty-state fallback on transactions / balance / withdrawal pages */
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
for (let up = 0; up < 2 && host && host !== document.body && host !== document.documentElement; up++) {
const p = host.parentElement;
if (!p || p === document.body || p === document.documentElement || p.tagName === 'MAIN' || p.closest(skipSel)) break;
const nonFakeSibs = [...p.children].filter(c => c !== host && !c.classList.contains('qx-fake-tx-container'));
const onlyEmptyOrIconSibs = nonFakeSibs.every(s => (s.textContent || '').trim().length === 0 && !s.querySelector('input, select, button, table'));
if (nonFakeSibs.length === 0 || (nonFakeSibs.length <= 2 && onlyEmptyOrIconSibs)) {
host = p;
} else {
break;
}
}
if (!host || host === document.body || host === document.documentElement) host = el;
mountFakeTxIntoHost(host, txs, signature, [...host.children], true);
return;
}
}
/* 4. Headerless Mobile Card List (High-DPI modern Quotex stacked card rows) */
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
mountFakeTxIntoHost(chosen.container, txs, signature, chosen.ch, true);
return;
}
}
/* 5. Confirmed route main-content fallback for strict transaction/withdrawal/payment history routes */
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
mountFakeTxIntoHost(el, txs, signature, [...el.children], true);
return;
}
}
}
}
/* --- 12. LIGHTWEIGHT UPDATER & ZERO-CRASH OBSERVER (Demo-to-Live removed) --- */
function syncTriggerNodesFast() {}
function syncHeaderTriggerFast() {}
window.__qxSyncHeaderTriggerFast = syncHeaderTriggerFast;
function guardLive() {}
var qxIsFixing = false;
var qxTraceBootPhases = true;
function safeRunFixPhase(fn, phaseName) {
const t0 = performance.now();
if (phaseName) {
__qxDiagState.activePhase = phaseName;
if (qxTraceBootPhases) __qxSaveBlackbox(true);
}
try {
const res = fn();
const dt = performance.now() - t0;
if (phaseName) {
__qxDiagState.timings[phaseName] = Math.round(dt * 10) / 10;
if (dt > 45) {
qxDiagLog(`SLOW phase ${phaseName}: ${Math.round(dt)}ms`, undefined, true);
}
}
return res;
} catch (e) {
qxDiagErr(phaseName || 'fixPhase', e);
return undefined;
}
}
var qxBootDeepTimers = [];
function fix(forceFull) {
if (window.__qxExtPaused || !document.body || qxIsFixing) return;
qxIsFixing = true;
try {
safeRunFixPhase(() => scanHeaderShadowRoots(), 'scanShadows');
const balance = safeRunFixPhase(() => getBalance(), 'getBalance') ?? null;
safeRunFixPhase(() => trackBalanceDeltaForRealTrades(balance), 'trackDelta');
safeRunFixPhase(() => scanDomAndReactRealTrades(false), 'scanDomTrades');
safeRunFixPhase(() => syncAccountDropdownState(balance, forceFull), 'syncAcctDropdown');
safeRunFixPhase(() => removeBonusBanner(false), 'removeBonusBanner');
safeRunFixPhase(() => hideChartDemoWatermarks(false), 'hideWatermark');
safeRunFixPhase(() => { if (balance !== null && balance > 0) ensureStartingCapitalInitialized(balance); }, 'initStartCap');
safeRunFixPhase(() => fixLeaderboardUI(balance, false), 'fixLeaderboard');
safeRunFixPhase(() => renderFakePaymentsHistory(false), 'renderTx');
safeRunFixPhase(() => window.qxLiveObserver?.takeRecords());
__qxDiagState.activePhase = 'idle';
if (forceFull) {
qxDiagLog(`fix(fast) done | bal=${balance} (${__qxDiagState.balSource}) | triggers=${document.querySelectorAll('qx-usermenu-trigger').length}`, undefined, true);
while (qxBootDeepTimers.length > 0) clearTimeout(qxBootDeepTimers.pop());
const runDeepStep = (name, fn) => {
if (window.__qxExtPaused || !document.body) return;
const tryExec = (tries) => {
if (window.__qxExtPaused || !document.body) return;
if (qxIsFixing) {
if (tries < 6) qxBootDeepTimers.push(setTimeout(() => tryExec(tries + 1), 30));
return;
}
qxIsFixing = true;
try {
safeRunFixPhase(fn, name);
window.qxLiveObserver?.takeRecords();
} finally {
qxIsFixing = false;
__qxDiagState.activePhase = 'idle';
}
};
tryExec(0);
};
qxBootDeepTimers.push(setTimeout(() => runDeepStep('removeBonusBannerDeep', () => { removeBonusBanner(true); hideChartDemoWatermarks(true); syncAccountDropdownState(getBalance() ?? balance, true); }), 45));
qxBootDeepTimers.push(setTimeout(() => runDeepStep('fixLeaderboardDeep', () => fixLeaderboardUI(getBalance() ?? balance, true)), 110));
qxBootDeepTimers.push(setTimeout(() => {
runDeepStep('renderTxDeep', () => renderFakePaymentsHistory(true));
qxTraceBootPhases = false;
qxDiagLog(`fix(deep) done | bal=${getBalance() ?? balance} | url=${location.pathname || ''} | errs=${__qxDiagState.errors.length}`, undefined, true);
}, 175));
}
} finally {
qxIsFixing = false;
__qxDiagState.activePhase = 'idle';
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
/* --- 13. CLIENT POPUP & STORAGE EVENT SYNC + WATCHERS --- */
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
let qxResizeTxTimer = null;
const onTxViewportChange = () => {
if (qxResizeTxTimer) clearTimeout(qxResizeTxTimer);
qxResizeTxTimer = setTimeout(() => renderFakePaymentsHistory(true), 120);
};
window.addEventListener('resize', onTxViewportChange);
window.addEventListener('orientationchange', onTxViewportChange);
/* --- 13B. IPHONE-STYLE QUOTEX MANAGER & SETTINGS POPUP + CHANGE BUTTON HOOK --- */
const QX_DEV_AVATAR_URL = 'https://i.postimg.cc/8knPcQ7g/file-00000000ae288211bba3e5e24ee809d2.png';
const QX_DEV_FALLBACK_SVG = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a84ff"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><rect width="40" height="40" rx="20" fill="url(#g)"/><text x="20" y="25" text-anchor="middle" fill="#fff" font-size="15" font-weight="700" font-family="sans-serif">TY</text></svg>');
function ensureIosPopupStyles() {
let st = document.getElementById('qx-ios-popup-css');
if (st && st.dataset.ver === 'v2') return;
if (!st) {
st = document.createElement('style');
st.id = 'qx-ios-popup-css';
}
st.dataset.ver = 'v2';
st.textContent = `
#settingsPopup, #settingsPopup * {
box-sizing: border-box !important;
font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", Roboto, sans-serif !important;
-webkit-font-smoothing: antialiased !important;
-webkit-tap-highlight-color: transparent !important;
}
#settingsPopup {
position: fixed !important;
inset: 0 !important;
z-index: 2147483647 !important;
background: rgba(11, 15, 28, 0.56) !important;
backdrop-filter: blur(14px) saturate(160%) !important;
-webkit-backdrop-filter: blur(14px) saturate(160%) !important;
display: flex !important;
align-items: center !important;
justify-content: center !important;
padding: 14px !important;
animation: qxIosFadeIn 0.24s cubic-bezier(0.16, 1, 0.3, 1) !important;
will-change: opacity !important;
}
@keyframes qxIosFadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes qxIosPopIn {
from { opacity: 0; transform: scale(0.92) translateY(14px); }
to { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes qxIosTabIn {
from { opacity: 0; transform: translateY(6px); }
to { opacity: 1; transform: translateY(0); }
}
.qx-ios-card {
position: relative !important;
box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45), 0 0 0 0.5px rgba(255, 255, 255, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.85) !important;
animation: qxIosPopIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) !important;
overflow: hidden !important;
will-change: transform, opacity !important;
transition: transform 0.26s cubic-bezier(0.16, 1, 0.3, 1) !important;
}
.qx-ios-card.is-compact {
width: min(344px, 92vw) !important;
background: linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.96) 100%) !important;
backdrop-filter: blur(24px) saturate(180%) !important;
-webkit-backdrop-filter: blur(24px) saturate(180%) !important;
color: #0f172a !important;
border-radius: 26px !important;
padding: 22px 18px 16px !important;
}
.qx-ios-card.is-settings {
width: min(388px, 95vw) !important;
max-height: 87vh !important;
background: #f2f2f7 !important;
color: #000000 !important;
border-radius: 26px !important;
display: flex !important;
flex-direction: column !important;
}
.qx-ios-close-x {
position: absolute !important;
top: 13px !important;
right: 13px !important;
width: 28px !important;
height: 28px !important;
border-radius: 50% !important;
border: none !important;
background: rgba(142, 142, 147, 0.14) !important;
color: #64748b !important;
font-size: 14px !important;
font-weight: 700 !important;
display: flex !important;
align-items: center !important;
justify-content: center !important;
cursor: pointer !important;
padding: 0 !important;
transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.18s ease !important;
}
.qx-ios-close-x:hover { background: rgba(142, 142, 147, 0.24) !important; }
.qx-ios-close-x:active { transform: scale(0.88) !important; }
.qx-ios-mgr-title {
font-size: 20px !important;
font-weight: 700 !important;
letter-spacing: -0.4px !important;
text-align: center !important;
color: #0f172a !important;
margin: 0 !important;
}
.qx-ios-mgr-sub {
font-size: 12px !important;
text-align: center !important;
color: #64748b !important;
margin: 4px 0 18px !important;
line-height: 1.4 !important;
}
.qx-ios-cap-row {
display: flex !important;
align-items: center !important;
justify-content: space-between !important;
gap: 10px !important;
margin-bottom: 16px !important;
}
.qx-ios-cap-lbl {
font-size: 13.5px !important;
font-weight: 600 !important;
color: #1e293b !important;
white-space: nowrap !important;
}
.qx-ios-inp {
width: 100% !important;
height: 40px !important;
padding: 0 12px !important;
border: 1.5px solid #cbd5e1 !important;
border-radius: 12px !important;
font-size: 15px !important;
font-weight: 600 !important;
font-variant-numeric: tabular-nums !important;
color: #0f172a !important;
background: #f8fafc !important;
outline: none !important;
transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease !important;
}
.qx-ios-inp:focus {
border-color: #0a84ff !important;
background: #ffffff !important;
box-shadow: 0 0 0 3.5px rgba(10, 132, 255, 0.16) !important;
}
.qx-ios-mgr-foot {
display: flex !important;
align-items: center !important;
justify-content: space-between !important;
}
.qx-ios-gear-btn {
width: 40px !important;
height: 40px !important;
border-radius: 12px !important;
background: linear-gradient(135deg, #f5f3ff, #ede9fe) !important;
border: 1px solid #ddd6fe !important;
display: flex !important;
align-items: center !important;
justify-content: center !important;
cursor: pointer !important;
padding: 0 !important;
transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease !important;
}
.qx-ios-gear-btn:hover { box-shadow: 0 4px 12px rgba(124, 58, 237, 0.16) !important; }
.qx-ios-gear-btn:active { transform: scale(0.9) rotate(-18deg) !important; }
.qx-ios-save-btn {
height: 40px !important;
padding: 0 24px !important;
border-radius: 12px !important;
background: linear-gradient(180deg, #0a84ff 0%, #0066e0 100%) !important;
border: none !important;
color: #ffffff !important;
font-size: 14.5px !important;
font-weight: 600 !important;
cursor: pointer !important;
box-shadow: 0 6px 16px rgba(0, 122, 255, 0.3) !important;
transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease !important;
}
.qx-ios-save-btn:hover { box-shadow: 0 8px 20px rgba(0, 122, 255, 0.38) !important; }
.qx-ios-save-btn:active { transform: scale(0.95) !important; }
.qx-ios-dev-logo-wrap {
display: flex !important;
justify-content: center !important;
align-items: center !important;
margin: 9px 0 8px !important;
}
.qx-ios-dev-logo-link {
display: inline-flex !important;
align-items: center !important;
justify-content: center !important;
width: 48px !important;
height: 48px !important;
border-radius: 50% !important;
overflow: hidden !important;
border: 2px solid #0a84ff !important;
box-shadow: 0 4px 12px rgba(10, 132, 255, 0.24) !important;
background: #e2e8f0 !important;
text-decoration: none !important;
cursor: pointer !important;
transition: transform 0.16s ease, box-shadow 0.16s ease !important;
}
.qx-ios-dev-logo-link:hover {
transform: scale(1.06) !important;
box-shadow: 0 6px 16px rgba(10, 132, 255, 0.34) !important;
}
.qx-ios-dev-logo-link:active {
transform: scale(0.95) !important;
}
.qx-ios-dev-logo-img {
width: 100% !important;
height: 100% !important;
border-radius: 50% !important;
object-fit: cover !important;
display: block !important;
}
.qx-ios-mgr-head {
display: flex !important;
flex-direction: column !important;
align-items: center !important;
justify-content: center !important;
padding: 10px 12px 4px !important;
background: #f2f2f7 !important;
flex-shrink: 0 !important;
}
.qx-ios-mgr-head .qx-ios-mgr-title {
font-size: 16px !important;
}
.qx-ios-mgr-head .qx-ios-dev-logo-wrap {
margin: 6px 0 2px !important;
}
.qx-ios-mgr-head .qx-ios-dev-logo-link {
width: 40px !important;
height: 40px !important;
}
.qx-ios-nav {
display: flex !important;
align-items: center !important;
justify-content: space-between !important;
padding: 13px 15px !important;
background: rgba(255, 255, 255, 0.88) !important;
backdrop-filter: blur(18px) saturate(180%) !important;
-webkit-backdrop-filter: blur(18px) saturate(180%) !important;
border-bottom: 0.5px solid rgba(60, 60, 67, 0.16) !important;
flex-shrink: 0 !important;
}
.qx-ios-nav-btn {
background: none !important;
border: none !important;
color: #007aff !important;
font-size: 15px !important;
font-weight: 500 !important;
cursor: pointer !important;
padding: 2px 4px !important;
transition: opacity 0.15s ease, transform 0.15s ease !important;
}
.qx-ios-nav-btn:active { opacity: 0.55 !important; transform: scale(0.96) !important; }
.qx-ios-nav-btn.is-bold { font-weight: 600 !important; }
.qx-ios-nav-title {
font-size: 16.5px !important;
font-weight: 700 !important;
color: #000000 !important;
letter-spacing: -0.3px !important;
}
.qx-ios-seg-wrap {
padding: 10px 14px 6px !important;
background: #f2f2f7 !important;
flex-shrink: 0 !important;
}
.qx-ios-seg {
display: grid !important;
grid-template-columns: repeat(3, 1fr) !important;
gap: 3px !important;
background: rgba(118, 118, 128, 0.12) !important;
padding: 3px !important;
border-radius: 11px !important;
}
.qx-ios-seg-btn {
border: none !important;
background: transparent !important;
color: #3a3a3c !important;
font-size: 12.5px !important;
font-weight: 600 !important;
padding: 6.5px 4px !important;
border-radius: 8.5px !important;
cursor: pointer !important;
transition: background 0.22s cubic-bezier(0.16, 1, 0.3, 1), color 0.18s ease, box-shadow 0.22s ease, transform 0.14s ease !important;
}
.qx-ios-seg-btn:active { transform: scale(0.96) !important; }
.qx-ios-seg-btn.active {
background: #ffffff !important;
color: #000000 !important;
box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12), 0 0 0 0.5px rgba(0, 0, 0, 0.04) !important;
}
.qx-ios-scroll {
flex: 1 !important;
overflow-y: auto !important;
padding: 8px 14px 16px !important;
-webkit-overflow-scrolling: touch !important;
scroll-behavior: smooth !important;
}
.qx-ios-scroll::-webkit-scrollbar { width: 4px !important; }
.qx-ios-scroll::-webkit-scrollbar-thumb { background: rgba(0, 0, 0, 0.16) !important; border-radius: 999px !important; }
.qx-ios-tab-body {
animation: qxIosTabIn 0.22s cubic-bezier(0.16, 1, 0.3, 1) !important;
}
.qx-ios-sec-lbl {
font-size: 11px !important;
font-weight: 600 !important;
color: #6e6e73 !important;
text-transform: uppercase !important;
letter-spacing: 0.45px !important;
margin: 12px 6px 6px !important;
}
.qx-ios-group {
background: #ffffff !important;
border-radius: 14px !important;
overflow: hidden !important;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05) !important;
}
.qx-ios-row {
display: flex !important;
align-items: center !important;
justify-content: space-between !important;
gap: 10px !important;
padding: 10px 13px !important;
min-height: 45px !important;
border-bottom: 0.5px solid rgba(60, 60, 67, 0.12) !important;
transition: background 0.15s ease !important;
}
.qx-ios-row:last-child { border-bottom: none !important; }
.qx-ios-row-lbl {
font-size: 13.5px !important;
font-weight: 500 !important;
color: #111827 !important;
white-space: nowrap !important;
}
.qx-ios-row-inp {
flex: 1 !important;
min-width: 0 !important;
height: 33px !important;
padding: 0 10px !important;
border: 1px solid #e2e8f0 !important;
border-radius: 9px !important;
background: #f8fafc !important;
color: #0f172a !important;
font-size: 13.5px !important;
font-weight: 600 !important;
text-align: right !important;
font-variant-numeric: tabular-nums !important;
outline: none !important;
transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease !important;
}
.qx-ios-row-inp:focus {
border-color: #007aff !important;
background: #ffffff !important;
box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.14) !important;
}
.qx-ios-row-sel {
flex: 1 !important;
min-width: 0 !important;
height: 33px !important;
padding: 0 8px !important;
border: 1px solid #e2e8f0 !important;
border-radius: 9px !important;
background: #f8fafc !important;
color: #0f172a !important;
font-size: 13px !important;
font-weight: 500 !important;
outline: none !important;
transition: border-color 0.2s ease, box-shadow 0.2s ease !important;
}
.qx-ios-row-sel:focus {
border-color: #007aff !important;
box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.14) !important;
}
.qx-ios-chips {
display: flex !important;
flex-wrap: wrap !important;
gap: 6px !important;
padding: 9px 13px !important;
border-bottom: 0.5px solid rgba(60, 60, 67, 0.12) !important;
}
.qx-ios-chips:last-child { border-bottom: none !important; }
.qx-ios-chip {
border: none !important;
background: #f2f2f7 !important;
color: #1c1c1e !important;
font-size: 12px !important;
font-weight: 600 !important;
padding: 5.5px 10px !important;
border-radius: 9px !important;
cursor: pointer !important;
transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.15s ease !important;
}
.qx-ios-chip:hover { filter: brightness(0.96) !important; }
.qx-ios-chip:active { transform: scale(0.93) !important; }
.qx-ios-chip.is-green { background: #e8f9ee !important; color: #16a34a !important; }
.qx-ios-chip.is-red { background: #feeceb !important; color: #dc2626 !important; }
.qx-ios-chip.is-blue { background: #eaf3ff !important; color: #007aff !important; }
.qx-ios-switch {
position: relative !important;
width: 48px !important;
height: 28px !important;
border-radius: 999px !important;
background: #d1d1d6 !important;
border: none !important;
padding: 0 !important;
cursor: pointer !important;
flex-shrink: 0 !important;
transition: background 0.24s cubic-bezier(0.16, 1, 0.3, 1) !important;
}
.qx-ios-switch.on { background: #34c759 !important; }
.qx-ios-switch-knob {
position: absolute !important;
top: 2px !important;
left: 2px !important;
width: 24px !important;
height: 24px !important;
border-radius: 50% !important;
background: #ffffff !important;
box-shadow: 0 2px 6px rgba(0, 0, 0, 0.24) !important;
transition: transform 0.26s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
}
.qx-ios-switch.on .qx-ios-switch-knob { transform: translateX(20px) !important; }
.qx-ios-primary-btn {
width: 100% !important;
height: 43px !important;
margin-top: 12px !important;
border: none !important;
border-radius: 13px !important;
background: linear-gradient(180deg, #0a84ff 0%, #0066e0 100%) !important;
color: #ffffff !important;
font-size: 14.5px !important;
font-weight: 600 !important;
cursor: pointer !important;
box-shadow: 0 6px 16px rgba(0, 122, 255, 0.28) !important;
transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease !important;
}
.qx-ios-primary-btn:hover { box-shadow: 0 8px 22px rgba(0, 122, 255, 0.36) !important; }
.qx-ios-primary-btn:active { transform: scale(0.97) !important; }
.qx-ios-summary {
display: flex !important;
align-items: center !important;
justify-content: space-between !important;
padding: 13px 14px !important;
background: #ffffff !important;
border-radius: 14px !important;
margin-top: 4px !important;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05) !important;
}
.qx-ios-tier-pill {
display: inline-block !important;
font-size: 11px !important;
font-weight: 700 !important;
padding: 3.5px 9px !important;
border-radius: 8px !important;
background: #f3f0ff !important;
color: #7c3aed !important;
}
.qx-ios-tx-del {
width: 25px !important;
height: 25px !important;
border-radius: 50% !important;
border: none !important;
background: #feeceb !important;
color: #ff3b30 !important;
font-size: 13.5px !important;
font-weight: 700 !important;
cursor: pointer !important;
display: flex !important;
align-items: center !important;
justify-content: center !important;
flex-shrink: 0 !important;
transition: transform 0.15s ease !important;
}
.qx-ios-tx-del:active { transform: scale(0.88) !important; }
.qx-ios-toast {
position: absolute !important;
bottom: 14px !important;
left: 50% !important;
transform: translateX(-50%) !important;
background: rgba(15, 23, 42, 0.9) !important;
backdrop-filter: blur(8px) !important;
color: #ffffff !important;
font-size: 12px !important;
font-weight: 600 !important;
padding: 7px 15px !important;
border-radius: 999px !important;
pointer-events: none !important;
box-shadow: 0 8px 20px rgba(0, 0, 0, 0.28) !important;
animation: qxIosTabIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) !important;
z-index: 5 !important;
}
`;
(document.head || document.documentElement).appendChild(st);
}
function renderDeveloperLogoHtml() {
return `
<div class="qx-ios-dev-logo-wrap">
<a class="qx-ios-dev-logo-link" href="https://t.me/tradereyasin7" target="_blank" rel="noopener noreferrer" aria-label="@tradereyasin7">
<img class="qx-ios-dev-logo-img" src="${QX_DEV_AVATAR_URL}" alt="" onerror="this.onerror=null;this.src='${QX_DEV_FALLBACK_SVG}';">
</a>
</div>
`;
}
function openQuotexManagerPopup(initialView, initialTab) {
ensureIosPopupStyles();
const prev = document.getElementById('settingsPopup');
if (prev) prev.remove();
let activeView = initialView === 'settings' ? 'settings' : 'compact';
let activeTab = initialTab || 'profit';
const overlay = document.createElement('div');
overlay.id = 'settingsPopup';
overlay.addEventListener('click', (ev) => {
if (ev.target === overlay) overlay.remove();
});
const card = document.createElement('div');
card.className = 'qx-ios-card';
overlay.appendChild(card);
const showToast = (msg) => {
const old = card.querySelector('.qx-ios-toast');
if (old) old.remove();
const t = document.createElement('div');
t.className = 'qx-ios-toast';
t.textContent = msg;
card.appendChild(t);
setTimeout(() => { try { t.remove(); } catch (e) {} }, 1700);
};
const dispatchSettingsRefresh = (detail) => {
try {
lastValidBalance = null;
lastKnownBalance = null;
lastLbSignature = '';
window.__qxBalMemoVal = undefined;
window.dispatchEvent(new CustomEvent('qx:settings-updated', { detail: detail || {} }));
if (typeof fix === 'function') fix(true);
} catch (e) {}
};
const applyBalanceOverrideState = (amount, syncToLive) => {
realStore.suppressBalUntil = Date.now() + 2500;
realStore.lastTrackedBalance = null;
const n = parseFloat(String(amount || '').replace(/[^0-9.]/g, ''));
if (!Number.isFinite(n) || n < 0) return;
const formatted = String(n);
panelConfig.spoofDemoBalance = formatted;
panelConfig.applySpoofToLive = Boolean(syncToLive);
saveConfig(panelConfig);
try {
localStorage.setItem('demoBalance', formatted);
localStorage.removeItem('demoBalanceReset');
} catch (e) {}
if (syncToLive) {
window.__qxLiveBalOverride = { enabled: true, amount: n };
} else {
window.__qxLiveBalOverride = { enabled: false, amount: null };
}
window.__qxBalMemoVal = undefined;
lastValidBalance = null;
lastKnownBalance = null;
try {
document.querySelectorAll('qx-usermenu-trigger').forEach(tr => {
const sr = tr.shadowRoot || tr.__zeroxShadowRoot || getAccessibleShadow(tr);
if (sr) sanitizeShadowRootNow(sr, true);
});
} catch (e) {}
try {
window.dispatchEvent(new CustomEvent('qx:demo-balance-updated', { detail: { amount: formatted } }));
} catch (e) {}
fix(true);
};
const applyDemoDisplayBalanceState = (amount) => {
const n = parseFloat(String(amount || '').replace(/[^0-9.]/g, ''));
if (!Number.isFinite(n) || n < 0) return;
const formatted = String(n);
panelConfig.demoAccountBalance = formatted;
saveConfig(panelConfig);
window.__qxDemoBalOverride = n;
window.__qxLastWrittenDemoBal = null;
try {
document.querySelectorAll('qx-usermenu-trigger').forEach(tr => {
const sr = tr.shadowRoot || tr.__zeroxShadowRoot || getAccessibleShadow(tr);
if (sr) sanitizeShadowRootNow(sr, true);
});
} catch (e) {}
try {
if (typeof window.__qxSetLiveMode === 'function' && typeof window.__qxGetLiveMode === 'function') {
window.__qxSetLiveMode(window.__qxGetLiveMode());
}
} catch (e) {}
fix(true);
};
const resetBalanceOverrideState = () => {
realStore.suppressBalUntil = Date.now() + 2500;
realStore.lastTrackedBalance = null;
panelConfig.spoofDemoBalance = null;
panelConfig.applySpoofToLive = false;
panelConfig.demoAccountBalance = '10000';
saveConfig(panelConfig);
window.__qxLiveBalOverride = { enabled: false, amount: null };
window.__qxDemoBalOverride = 10000;
window.__qxLastWrittenDemoBal = null;
window.__qxBalMemoVal = undefined;
try {
localStorage.removeItem('demoBalance');
localStorage.setItem('demoBalanceReset', '1');
} catch (e) {}
try {
document.querySelectorAll('qx-usermenu-trigger').forEach(tr => {
const sr = tr.shadowRoot || tr.__zeroxShadowRoot || getAccessibleShadow(tr);
if (sr) sanitizeShadowRootNow(sr, true);
});
} catch (e) {}
try { window.dispatchEvent(new CustomEvent('qx:demo-balance-reset')); } catch (e) {}
fix(true);
};
const renderCompact = () => {
card.className = 'qx-ios-card is-compact';
const mem = window.__qxLbMemState || LB_MEM_STATE;
const balNow = getBalance();
const capInit = mem.manualStartCap && String(mem.startingCapital || '').trim() !== ''
? String(mem.startingCapital).trim()
: (balNow !== null && Number.isFinite(balNow) ? balNow.toFixed(2) : '0.00');
card.innerHTML = `
<button type="button" class="qx-ios-close-x" aria-label="Close">&times;</button>
<div class="qx-ios-mgr-title">Quotex Manager</div>
${renderDeveloperLogoHtml()}
<div class="qx-ios-mgr-sub">Experience Live Balance at your Quotex account</div>
<div class="qx-ios-cap-row">
<div class="qx-ios-cap-lbl">Starting Capital</div>
<input type="text" inputmode="decimal" class="qx-ios-inp" id="qxCompactCapInp" value="${escapeHtml(capInit)}">
</div>
<div class="qx-ios-mgr-foot">
<button type="button" class="qx-ios-gear-btn" id="qxOpenGearBtn" title="Settings">
<svg viewBox="0 0 24 24" style="width:18px;height:18px;">
<path fill="#7c3aed" d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.37 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.57 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.48.48 0 0 0-.12-.61l-2.03-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"></path>
</svg>
</button>
<button type="button" class="qx-ios-save-btn" id="qxCompactSaveBtn">Save</button>
</div>
`;
const inp = card.querySelector('#qxCompactCapInp');
card.querySelector('.qx-ios-close-x')?.addEventListener('click', () => overlay.remove());
card.querySelector('#qxOpenGearBtn')?.addEventListener('click', () => {
activeView = 'settings';
renderSettings();
});
card.querySelector('#qxCompactSaveBtn')?.addEventListener('click', () => {
const rawVal = String(inp?.value || '').replace(/[^0-9.-]/g, '').trim();
const num = parseFloat(rawVal);
if (!Number.isFinite(num) || num < 0) {
showToast('Enter a valid amount');
return;
}
const strVal = String(num);
dispatchSettingsRefresh({
leaderboardBalance: strVal,
manualStartCap: true,
zeroCapSet: num === 0
});
overlay.remove();
});
setTimeout(() => { try { inp?.focus(); inp?.select(); } catch (e) {} }, 40);
};
const renderSettings = () => {
card.className = 'qx-ios-card is-settings';
const mem = window.__qxLbMemState || LB_MEM_STATE;
const balNow = getBalance() ?? 0;
const curCapStr = (mem.startingCapital !== undefined && mem.startingCapital !== null && String(mem.startingCapital).trim() !== '')
? String(mem.startingCapital).trim()
: (panelConfig.startingCapital !== null && panelConfig.startingCapital !== undefined && String(panelConfig.startingCapital).trim() !== '' ? String(panelConfig.startingCapital).trim() : balNow.toFixed(2));
const curOffsetStr = (mem.profitOffset !== undefined && mem.profitOffset !== null && String(mem.profitOffset).trim() !== '')
? String(mem.profitOffset).trim()
: (panelConfig.profitOffset !== null && panelConfig.profitOffset !== undefined && String(panelConfig.profitOffset).trim() !== '' ? String(panelConfig.profitOffset).trim() : '0');
const curName = String((mem.leaderboardName && String(mem.leaderboardName).trim()) || panelConfig.customName || 'Trader Eyasin X');
const curCountry = resolveCountryCode(mem.countryFlag || panelConfig.country || 'bd');
const curAvatar = String(mem.profilePhotoUrl || panelConfig.customAvatar || '');
const curDemoBal = panelConfig.spoofDemoBalance !== null && panelConfig.spoofDemoBalance !== undefined
? String(panelConfig.spoofDemoBalance)
: String(balNow.toFixed(2));
const curDemoAccBal = (panelConfig.demoAccountBalance !== null && panelConfig.demoAccountBalance !== undefined && String(panelConfig.demoAccountBalance).trim() !== '')
? String(panelConfig.demoAccountBalance).trim()
: String(window.__qxDemoBalOverride ?? '10000');
const syncLiveChecked = Boolean(window.__qxLiveBalOverride?.enabled || panelConfig.applySpoofToLive);
const txList = Array.isArray(panelConfig.transactions) ? panelConfig.transactions : [];
const tierNow = getTierInfo(balNow);
const calcProfitHtml = (capVal, offVal) => {
const c = parseFloat(String(capVal || '').replace(/[^0-9.-]/g, ''));
const o = parseFloat(String(offVal || '').replace(/[^0-9.-]/g, ''));
const sc = Number.isFinite(c) ? c : balNow;
const of = Number.isFinite(o) ? o : 0;
const p = (balNow - sc) + of;
const sign = p >= 0 ? '+' : '-';
const color = p >= 0 ? '#16a34a' : '#dc2626';
return `<span style="color:${color};font-weight:700;font-size:16px;font-variant-numeric:tabular-nums;">${sign}${formatUsd(Math.abs(p))}</span>`;
};
const countryOpts = Object.entries(CODE_TO_COUNTRY_NAME).map(([code, name]) =>
`<option value="${code}"${curCountry === code ? ' selected' : ''}>${escapeHtml(name)} (${code.toUpperCase()})</option>`
).join('');
let bodyHtml = '';
if (activeTab === 'profit') {
bodyHtml = `
<div class="qx-ios-summary">
<div>
<div style="font-size:11px;color:#6e6e73;font-weight:600;text-transform:uppercase;">Leaderboard P/L</div>
<div id="qxIosLivePl">${calcProfitHtml(curCapStr, curOffsetStr)}</div>
</div>
<span class="qx-ios-tier-pill">${escapeHtml(tierNow.label.replace(':', '').toUpperCase())} ${escapeHtml(tierNow.profitText.replace(' profit', ''))}</span>
</div>
<div class="qx-ios-sec-lbl">Profit &amp; Loss Control</div>
<div class="qx-ios-group">
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Starting Capital ($)</span>
<input type="text" inputmode="decimal" class="qx-ios-row-inp" id="qxSetCapInp" value="${escapeHtml(curCapStr)}">
<button type="button" class="qx-ios-chip is-blue" id="qxCapAutoBtn">Auto</button>
</div>
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Profit / Loss Offset</span>
<input type="text" inputmode="text" class="qx-ios-row-inp" id="qxSetOffsetInp" placeholder="+500 or -250" value="${escapeHtml(curOffsetStr)}">
</div>
<div class="qx-ios-chips">
<button type="button" class="qx-ios-chip is-green" data-pl-delta="500">+$500</button>
<button type="button" class="qx-ios-chip is-green" data-pl-delta="2000">+$2,000</button>
<button type="button" class="qx-ios-chip is-red" data-pl-delta="-500">-$500</button>
<button type="button" class="qx-ios-chip is-red" data-pl-delta="-2000">-$2,000</button>
<button type="button" class="qx-ios-chip" id="qxOffsetZeroBtn">Reset 0</button>
</div>
</div>
<div class="qx-ios-sec-lbl">Leaderboard Profile</div>
<div class="qx-ios-group">
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Trader Name</span>
<input type="text" class="qx-ios-row-inp" id="qxSetNameInp" value="${escapeHtml(curName)}">
</div>
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Country Flag</span>
<select class="qx-ios-row-sel" id="qxSetCountrySel">${countryOpts}</select>
</div>
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Avatar URL</span>
<input type="text" class="qx-ios-row-inp" id="qxSetAvatarInp" placeholder="https://..." value="${escapeHtml(curAvatar)}">
<input type="file" accept="image/*" id="qxAvatarFileInp" style="display:none;">
<button type="button" class="qx-ios-chip is-blue" id="qxAvatarPickBtn">Photo</button>
</div>
</div>
<button type="button" class="qx-ios-primary-btn" id="qxApplyLbBtn">Apply Profit &amp; Leaderboard</button>
`;
} else if (activeTab === 'balance') {
bodyHtml = `
<div class="qx-ios-sec-lbl">Live Balance</div>
<div class="qx-ios-group">
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Set Live Balance ($)</span>
<input type="text" inputmode="decimal" class="qx-ios-row-inp" id="qxSetDemoBalInp" value="${escapeHtml(curDemoBal)}">
</div>
<div class="qx-ios-chips">
<button type="button" class="qx-ios-chip is-blue" data-bal-preset="1000">$1,000</button>
<button type="button" class="qx-ios-chip is-blue" data-bal-preset="5000">$5,000</button>
<button type="button" class="qx-ios-chip is-blue" data-bal-preset="10000">$10,000</button>
<button type="button" class="qx-ios-chip is-blue" data-bal-preset="50000">$50,000</button>
<button type="button" class="qx-ios-chip is-red" id="qxResetBalBtn">Reset Real</button>
</div>
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Sync to Live Header &amp; Tier</span>
<button type="button" class="qx-ios-switch ${syncLiveChecked ? 'on' : ''}" id="qxSyncLiveSwitch" aria-pressed="${syncLiveChecked}">
<span class="qx-ios-switch-knob"></span>
</button>
</div>
</div>
<div class="qx-ios-sec-lbl">Demo Balance (Default 10000)</div>
<div class="qx-ios-group">
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Set Demo Balance ($)</span>
<input type="text" inputmode="decimal" class="qx-ios-row-inp" id="qxSetDemoDisplayBalInp" placeholder="10000" value="${escapeHtml(curDemoAccBal)}">
</div>
<div class="qx-ios-chips">
<button type="button" class="qx-ios-chip is-blue" data-demo-preset="1000">$1,000</button>
<button type="button" class="qx-ios-chip is-blue" data-demo-preset="5000">$5,000</button>
<button type="button" class="qx-ios-chip is-blue" data-demo-preset="10000">$10,000</button>
<button type="button" class="qx-ios-chip is-blue" data-demo-preset="50000">$50,000</button>
<button type="button" class="qx-ios-chip" id="qxResetDemo10kBtn">Default 10k</button>
</div>
</div>
<button type="button" class="qx-ios-primary-btn" id="qxApplyBalBtn">Apply Balance</button>
<div class="qx-ios-group" style="margin-top:12px;">
<div class="qx-ios-row" style="justify-content:center;cursor:pointer;" id="qxResetAllRow">
<span style="color:#ff3b30;font-size:13.5px;font-weight:600;">Reset All Settings</span>
</div>
</div>
`;
} else {
const txRowsHtml = txList.length === 0
? `<div class="qx-ios-row" style="justify-content:center;color:#8e8e93;font-size:13px;">No transactions added</div>`
: txList.map((tx, idx) => {
const isDep = tx.type === 'Deposit';
return `
<div class="qx-ios-row">
<div style="min-width:0;flex:1;">
<div style="font-size:13px;font-weight:700;color:#111827;">#${escapeHtml(tx.id)} &bull; <span style="color:${isDep ? '#16a34a' : '#dc2626'}">${isDep ? '+' : '-'}$${Number(tx.amount || 0).toFixed(2)}</span></div>
<div style="font-size:11px;color:#6e6e73;margin-top:2px;">${escapeHtml(tx.method)} &bull; ${escapeHtml(tx.dateTime || '')}</div>
</div>
<button type="button" class="qx-ios-tx-del" data-del-tx="${idx}">&times;</button>
</div>
`;
}).join('');
bodyHtml = `
<div class="qx-ios-sec-lbl">Add Fake Transaction</div>
<div class="qx-ios-group">
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Type</span>
<select class="qx-ios-row-sel" id="qxIosTxType">
<option value="Deposit">Deposit (+)</option>
<option value="Payout">Payout (-)</option>
</select>
</div>
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Amount ($)</span>
<input type="number" step="0.01" min="1" class="qx-ios-row-inp" id="qxIosTxAmt" value="1000">
</div>
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Method</span>
<input type="text" class="qx-ios-row-inp" id="qxIosTxMethod" value="Binance Pay">
</div>
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Order ID</span>
<input type="text" class="qx-ios-row-inp" id="qxIosTxId" value="${Math.floor(10000000 + Math.random() * 90000000)}">
<button type="button" class="qx-ios-chip" id="qxIosTxRandBtn">&#8635;</button>
</div>
<div class="qx-ios-row">
<span class="qx-ios-row-lbl">Date &amp; Time</span>
<input type="text" class="qx-ios-row-inp" id="qxIosTxDate" value="${escapeHtml(formatNowDateTime())}">
<button type="button" class="qx-ios-chip is-blue" id="qxIosTxNowBtn">Now</button>
</div>
</div>
<div style="display:flex;gap:8px;margin-top:10px;">
<button type="button" class="qx-ios-primary-btn" style="margin-top:0;flex:1;" id="qxIosTxAddBtn">+ Add Transaction</button>
<button type="button" class="qx-ios-chip" style="padding:0 14px;border-radius:12px;background:#e5e5ea;" id="qxIosTxResetBtn">Reset</button>
</div>
<div class="qx-ios-sec-lbl">Saved Transactions (${txList.length})</div>
<div class="qx-ios-group">${txRowsHtml}</div>
`;
}
card.innerHTML = `
<div class="qx-ios-nav">
<button type="button" class="qx-ios-nav-btn" id="qxIosBackBtn">&lsaquo; Back</button>
<div class="qx-ios-nav-title">Settings</div>
<button type="button" class="qx-ios-nav-btn is-bold" id="qxIosDoneBtn">Done</button>
</div>
<div class="qx-ios-mgr-head">
<div class="qx-ios-mgr-title">Quotex Manager</div>
${renderDeveloperLogoHtml()}
</div>
<div class="qx-ios-seg-wrap">
<div class="qx-ios-seg">
<button type="button" class="qx-ios-seg-btn ${activeTab === 'profit' ? 'active' : ''}" data-ios-tab="profit">Profit &amp; LB</button>
<button type="button" class="qx-ios-seg-btn ${activeTab === 'balance' ? 'active' : ''}" data-ios-tab="balance">Balance</button>
<button type="button" class="qx-ios-seg-btn ${activeTab === 'txns' ? 'active' : ''}" data-ios-tab="txns">Fake Txns</button>
</div>
</div>
<div class="qx-ios-scroll"><div class="qx-ios-tab-body">${bodyHtml}</div></div>
`;
card.querySelector('#qxIosBackBtn')?.addEventListener('click', () => {
activeView = 'compact';
renderCompact();
});
card.querySelector('#qxIosDoneBtn')?.addEventListener('click', () => overlay.remove());
card.querySelectorAll('[data-ios-tab]').forEach(btn => {
btn.addEventListener('click', () => {
activeTab = btn.getAttribute('data-ios-tab') || 'profit';
renderSettings();
});
});
if (activeTab === 'profit') {
const capInp = card.querySelector('#qxSetCapInp');
const offInp = card.querySelector('#qxSetOffsetInp');
const plPreview = card.querySelector('#qxIosLivePl');
const updatePreview = () => {
if (plPreview) plPreview.innerHTML = calcProfitHtml(capInp?.value, offInp?.value);
};
capInp?.addEventListener('input', updatePreview);
offInp?.addEventListener('input', updatePreview);
card.querySelector('#qxCapAutoBtn')?.addEventListener('click', () => {
if (capInp) capInp.value = balNow.toFixed(2);
updatePreview();
});
card.querySelector('#qxOffsetZeroBtn')?.addEventListener('click', () => {
if (offInp) offInp.value = '0';
updatePreview();
});
card.querySelectorAll('[data-pl-delta]').forEach(btn => {
btn.addEventListener('click', () => {
const d = parseFloat(btn.getAttribute('data-pl-delta') || '0');
const cur = parseFloat(String(offInp?.value || '0').replace(/[^0-9.-]/g, '')) || 0;
if (offInp) offInp.value = String(cur + d);
updatePreview();
});
});
const avInp = card.querySelector('#qxSetAvatarInp');
const avFile = card.querySelector('#qxAvatarFileInp');
card.querySelector('#qxAvatarPickBtn')?.addEventListener('click', () => avFile?.click());
avFile?.addEventListener('change', () => {
const f = avFile.files?.[0];
if (!f) return;
const reader = new FileReader();
reader.onload = () => { if (avInp && typeof reader.result === 'string') avInp.value = reader.result; };
reader.readAsDataURL(f);
});
card.querySelector('#qxApplyLbBtn')?.addEventListener('click', () => {
const capN = parseFloat(String(capInp?.value || '').replace(/[^0-9.-]/g, ''));
const offN = parseFloat(String(offInp?.value || '0').replace(/[^0-9.-]/g, ''));
const nm = String(card.querySelector('#qxSetNameInp')?.value || '').trim();
const fl = String(card.querySelector('#qxSetCountrySel')?.value || 'bd');
const av = String(avInp?.value || '').trim();
const nextCapStr = Number.isFinite(capN) ? String(capN) : '';
const nextOffStr = Number.isFinite(offN) ? String(offN) : '0';
dispatchSettingsRefresh({
leaderboardName: nm,
leaderboardBalance: nextCapStr,
manualStartCap: nextCapStr !== '',
zeroCapSet: Number.isFinite(capN) && capN === 0,
profitOffset: nextOffStr,
countryFlag: fl,
profilePhotoUrl: av
});
showToast('Leaderboard Updated');
});
} else if (activeTab === 'balance') {
const balInp = card.querySelector('#qxSetDemoBalInp');
const demoBalInp = card.querySelector('#qxSetDemoDisplayBalInp');
const syncSw = card.querySelector('#qxSyncLiveSwitch');
let wantSyncLive = syncLiveChecked;
let syncSwManualOff = false;
syncSw?.addEventListener('click', () => {
wantSyncLive = !wantSyncLive;
syncSwManualOff = !wantSyncLive;
syncSw.classList.toggle('on', wantSyncLive);
syncSw.setAttribute('aria-pressed', String(wantSyncLive));
});
balInp?.addEventListener('input', () => {
if (!syncSwManualOff && !wantSyncLive) {
wantSyncLive = true;
syncSw?.classList.add('on');
syncSw?.setAttribute('aria-pressed', 'true');
}
});
card.querySelectorAll('[data-bal-preset]').forEach(btn => {
btn.addEventListener('click', () => {
if (balInp) balInp.value = btn.getAttribute('data-bal-preset') || '10000';
if (!syncSwManualOff && !wantSyncLive) {
wantSyncLive = true;
syncSw?.classList.add('on');
syncSw?.setAttribute('aria-pressed', 'true');
}
});
});
card.querySelectorAll('[data-demo-preset]').forEach(btn => {
btn.addEventListener('click', () => {
if (demoBalInp) demoBalInp.value = btn.getAttribute('data-demo-preset') || '10000';
});
});
card.querySelector('#qxResetDemo10kBtn')?.addEventListener('click', () => {
if (demoBalInp) demoBalInp.value = '10000';
applyDemoDisplayBalanceState(10000);
renderSettings();
showToast('Demo Balance Reset to 10000');
});
card.querySelector('#qxApplyBalBtn')?.addEventListener('click', () => {
const liveRaw = String(balInp?.value || '').trim();
const demoRaw = String(demoBalInp?.value || '').trim();
const demoVal = parseFloat(demoRaw.replace(/[^0-9.]/g, ''));
if (!Number.isFinite(demoVal) || demoVal < 0) {
showToast('Enter a valid demo balance');
return;
}
const liveVal = parseFloat(liveRaw.replace(/[^0-9.]/g, ''));
if (!Number.isFinite(liveVal) || liveVal < 0) {
showToast('Enter a valid live balance');
return;
}
applyDemoDisplayBalanceState(demoVal);
const liveEdited = liveRaw !== String(curDemoBal);
const effectiveSyncLive = syncSwManualOff ? wantSyncLive : (wantSyncLive || liveEdited);
if (effectiveSyncLive || liveEdited || (panelConfig.spoofDemoBalance !== null && panelConfig.spoofDemoBalance !== undefined)) {
applyBalanceOverrideState(liveVal, effectiveSyncLive);
}
renderSettings();
showToast('Balance Applied');
});
card.querySelector('#qxResetBalBtn')?.addEventListener('click', () => {
resetBalanceOverrideState();
renderSettings();
showToast('Real Balance Restored');
});
card.querySelector('#qxResetAllRow')?.addEventListener('click', () => {
resetBalanceOverrideState();
commitFakeTransactions(defaultConfig.transactions);
dispatchSettingsRefresh({
leaderboardName: defaultConfig.customName,
leaderboardBalance: '',
manualStartCap: false,
zeroCapSet: false,
profitOffset: '0',
countryFlag: 'bd',
profilePhotoUrl: ''
});
renderSettings();
showToast('All Settings Reset');
});
} else {
const list = Array.isArray(panelConfig.transactions) ? panelConfig.transactions : [];
card.querySelector('#qxIosTxRandBtn')?.addEventListener('click', () => {
const idEl = card.querySelector('#qxIosTxId');
if (idEl) idEl.value = String(Math.floor(10000000 + Math.random() * 90000000));
});
card.querySelector('#qxIosTxNowBtn')?.addEventListener('click', () => {
const dEl = card.querySelector('#qxIosTxDate');
if (dEl) dEl.value = formatNowDateTime();
});
card.querySelector('#qxIosTxAddBtn')?.addEventListener('click', () => {
const tp = card.querySelector('#qxIosTxType')?.value || 'Deposit';
const am = parseFloat(card.querySelector('#qxIosTxAmt')?.value || '0');
const mt = card.querySelector('#qxIosTxMethod')?.value || 'Binance Pay';
const id = card.querySelector('#qxIosTxId')?.value || String(Math.floor(10000000 + Math.random() * 90000000));
const dt = card.querySelector('#qxIosTxDate')?.value || formatNowDateTime();
if (!Number.isFinite(am) || am <= 0) {
showToast('Enter valid amount');
return;
}
commitFakeTransactions([{ id, type: tp, amount: am, method: mt, dateTime: dt }, ...list]);
renderSettings();
showToast('Transaction Added');
});
card.querySelector('#qxIosTxResetBtn')?.addEventListener('click', () => {
commitFakeTransactions(defaultConfig.transactions);
renderSettings();
showToast('Transactions Reset');
});
card.querySelectorAll('[data-del-tx]').forEach(btn => {
btn.addEventListener('click', () => {
const idx = parseInt(btn.getAttribute('data-del-tx') || '-1', 10);
if (idx >= 0) {
commitFakeTransactions(list.filter((_, i) => i !== idx));
renderSettings();
showToast('Transaction Removed');
}
});
});
}
};
document.body.appendChild(overlay);
if (activeView === 'settings') renderSettings();
else renderCompact();
}
window.__qxOpenChangePopup = function () {
openQuotexManagerPopup('compact', 'profit');
};
window.__qxOpenSettingsPopup = function (tabName) {
openQuotexManagerPopup('settings', tabName || 'profit');
};
window.__qxProOpenPopup = window.__qxOpenSettingsPopup;
if (!window.__qxChangeBtnHookInstalled) {
window.__qxChangeBtnHookInstalled = true;
window.addEventListener('click', (ev) => {
if (window.__qxExtPaused || ev.__qxChangeHandled) return;
const path = typeof ev.composedPath === 'function' ? ev.composedPath() : [ev.target];
if (path.some(el => el && el.id === 'settingsPopup')) return;
const btn = path.find(el =>
el && el.nodeType === 1 &&
/^(BUTTON|A|DIV|SPAN)$/i.test(el.tagName || '') &&
/^\s*change\s*$/i.test((el.textContent || '').trim())
);
if (!btn) return;
const ctxText = ((btn.parentElement?.textContent || '') + ' ' + (btn.parentElement?.parentElement?.textContent || '') + ' ' + (btn.parentElement?.parentElement?.parentElement?.textContent || '')).slice(0, 320);
if (!/currency|usd|eur|gbp|inr|bdt|brl|idr|rub|vnd|thb|php|try|ngn|pkr|egp|myr|zar|kzt|uah|mxn|cop/i.test(ctxText)) return;
if (ev.cancelable) ev.preventDefault();
ev.stopPropagation();
if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
ev.__qxChangeHandled = true;
openQuotexManagerPopup('compact', 'profit');
}, true);
}
if (document.body) {
fix(true);
}
var lastKnownBalance = null;
window.qxBalanceInterval = setInterval(() => {
if (window.__qxExtPaused || !document.body || document.hidden || qxIsFixing) return;
qxIsFixing = true;
try {
const balance = safeRunFixPhase(() => getBalance()) ?? null;
safeRunFixPhase(() => trackBalanceDeltaForRealTrades(balance));
safeRunFixPhase(() => scanDomAndReactRealTrades(false));
if (balance !== null && balance !== lastKnownBalance) {
lastKnownBalance = balance;
}
safeRunFixPhase(() => removeBonusBanner(false));
safeRunFixPhase(() => hideChartDemoWatermarks(false));
safeRunFixPhase(() => syncAccountDropdownState(balance, false));
safeRunFixPhase(() => { if (balance !== null && balance > 0) ensureStartingCapitalInitialized(balance); });
safeRunFixPhase(() => fixLeaderboardUI(balance));
safeRunFixPhase(() => renderFakePaymentsHistory(false));
safeRunFixPhase(() => window.qxLiveObserver?.takeRecords());
} finally {
qxIsFixing = false;
__qxDiagState.activePhase = 'idle';
}
}, 2500);
window.__qxScheduleHeaderResyncFast = () => {};
window.__qxScheduleHeaderResyncBurst = () => {};
var qxScheduledTimer = null;
var qxMutationRafId = 0;
var qxLastMutationRun = 0;
var qxPendingMutFlags = { lb: false, tx: false, wm: false, acct: false };
const IGNORED_MO_IDS = new Set(['settingsPopup', 'qxPopupTxOverlay', 'qxTxModal', 'qx-tx-overlay', 'qxAnalyticsModal', 'qxNativeAlertModal', 'centeredDeveloperMessage']);
const IGNORED_MO_CLS_RE = /\b(?:qx-profit-line|qx-custom-user-row|qx-custom-trader-popover|qx-fake-tx-container|qx-tx-toolbar|qx-bonus-banner-hidden|swal2-container|message-popup|timer|clock)\b/i;
const isIgnoredMutationEl = (node) => {
let cur = node;
for (let up = 0; up < 5 && cur && cur !== document.body; up++) {
if (cur.tagName === 'CANVAS' || cur.tagName === 'HEADER' || cur.localName === 'qx-usermenu-trigger') return true;
if (cur.id && IGNORED_MO_IDS.has(cur.id)) return true;
if (typeof cur.className === 'string' && cur.className && IGNORED_MO_CLS_RE.test(cur.className)) return true;
cur = cur.parentElement;
}
return false;
};
var qxObsBurstWindowAt = 0;
var qxObsBurstCount = 0;
const flushQueuedMutations = () => {
qxMutationRafId = 0;
if (window.__qxExtPaused || qxIsFixing || !document.body) return;
const now = performance.now();
if (now < __qxDiagState.obsLockedUntil) return;
if (!qxObsBurstWindowAt || now - qxObsBurstWindowAt > 1000) {
qxObsBurstWindowAt = now;
qxObsBurstCount = 0;
}
qxObsBurstCount++;
if (qxObsBurstCount > 6) {
__qxDiagState.obsThrottled++;
__qxDiagState.obsLockedUntil = now + 2000;
qxDiagLog(`WARN: MutationObserver burst (${qxObsBurstCount}/s) throttled 2s`);
return;
}
__qxDiagState.obsFlushes++;
const flags = qxPendingMutFlags;
qxPendingMutFlags = { lb: false, tx: false, wm: false, acct: false };
qxIsFixing = true;
try {
const bal = getBalance();
if (flags.acct) {
syncAccountDropdownState(bal, true);
}
if (flags.wm) {
hideChartDemoWatermarks(false);
}
if (flags.lb) {
removeBonusBanner(true);
lastLeaderboardCardScanAt = 0;
fixLeaderboardUI(bal, true);
}
if (flags.tx) {
cachedTxHeaderRow = null;
renderFakePaymentsHistory(true);
}
window.qxLiveObserver?.takeRecords();
} catch (e) {
qxDiagErr('flushQueuedMutations', e);
} finally {
qxIsFixing = false;
__qxDiagState.activePhase = 'idle';
}
};
if (!window.__qxDropdownClickSyncBound) {
window.__qxDropdownClickSyncBound = true;
const onDropdownTriggerTap = (ev) => {
if (window.__qxExtPaused) return;
const path = typeof ev.composedPath === 'function' ? ev.composedPath() : [ev.target];
const hit = path.some(node =>
node && node.nodeType === 1 && node.matches &&
node.matches('qx-usermenu-trigger, qx-usermenu, qx-usermenu-dropdown, header, [class*="usermenu" i], [class*="account" i], .grOBD, .p0Ijl, [role="menu"]')
);
if (hit) {
[35, 140, 320, 650].forEach(ms => {
setTimeout(() => {
if (!window.__qxExtPaused && !qxIsFixing) {
qxIsFixing = true;
try {
syncAccountDropdownState(undefined, true);
window.qxLiveObserver?.takeRecords();
} catch (e) {} finally {
qxIsFixing = false;
}
}
}, ms);
});
}
};
document.addEventListener('click', onDropdownTriggerTap, true);
document.addEventListener('touchend', onDropdownTriggerTap, { capture: true, passive: true });
}
window.qxLiveObserver = new MutationObserver((mutations) => {
if (window.__qxExtPaused || qxIsFixing || !document.body) return;
const nowObs = performance.now();
if (nowObs < __qxDiagState.obsLockedUntil) return;
__qxDiagState.obsEvents++;
let hasUrgentPromoOrLb = false;
let hasTxMutation = false;
let hasWmMutation = false;
let hasAcctMutation = false;
let prevEl = null;
let prevIgnored = false;
const limit = Math.min(mutations.length, 20);
for (let i = 0; i < limit; i++) {
const m = mutations[i];
if (!m.addedNodes || m.addedNodes.length === 0) continue;
const t = m.target;
const el = t && t.nodeType === 1 ? t : t?.parentElement;
if (!el) continue;
let skipNonPortal = false;
if (el === prevEl) {
if (prevIgnored) skipNonPortal = true;
} else {
prevEl = el;
prevIgnored = isIgnoredMutationEl(el);
if (prevIgnored) skipNonPortal = true;
}
for (let j = 0; j < m.addedNodes.length && j < 5; j++) {
const added = m.addedNodes[j];
if (!added || added.nodeType !== 1) continue;
const aCls = typeof added.className === 'string' ? added.className : '';
if (
/\b(?:grOBD|p0Ijl|RDtBn|RdTBn)\b/i.test(aCls) ||
/dropdown|popover|usermenu/i.test(aCls) ||
added.getAttribute?.('role') === 'menu' ||
(added.querySelector && added.querySelector('input[type="radio"], [role="radio"], .grOBD, .p0Ijl, [data-qx-account]')) ||
((el === document.body || /portal|modal|menu|pop|drop|tip/i.test(aCls)) && /live\s+account|demo\s+account/i.test((added.textContent || '').slice(0, 1200)))
) {
hasAcctMutation = true;
}
if (skipNonPortal) continue;
if (added.tagName === 'CANVAS' || added.tagName === 'SVG' || /watermark|usFyP|chart|graph|plot/i.test(aCls)) {
hasWmMutation = true;
}
if (added.tagName === 'TABLE' || /transaction|history|payment|withdrawal/i.test(aCls)) {
hasTxMutation = true;
} else if (added.tagName === 'ASIDE' || /leader|rating|drawer|promo|bonus|banner/i.test(aCls)) {
hasUrgentPromoOrLb = true;
} else if (added.childElementCount <= 8) {
const txt = (added.textContent || '').slice(0, 220);
if (/live\s+account|demo\s+account/i.test(txt)) {
hasAcctMutation = true;
} else if (/^\s*d\s*e\s*m\s*o\s*$/i.test(txt)) {
hasWmMutation = true;
} else if (PROMO_BANNER_RE.test(txt) || /your\s+position|leader\s*board/i.test(txt)) {
hasUrgentPromoOrLb = true;
} else if (/transaction\s*id|payment\s*system/i.test(txt)) {
hasTxMutation = true;
}
}
}
}
const cbDt = performance.now() - nowObs;
if (cbDt > 15) {
__qxDiagState.obsThrottled++;
__qxDiagState.obsLockedUntil = performance.now() + 2000;
qxDiagLog(`WARN: MO cb took ${Math.round(cbDt)}ms -> cooled down 2s`);
}
if (!hasUrgentPromoOrLb && !hasTxMutation && !hasWmMutation && !hasAcctMutation) return;
if (hasUrgentPromoOrLb) qxPendingMutFlags.lb = true;
if (hasTxMutation) qxPendingMutFlags.tx = true;
if (hasWmMutation) qxPendingMutFlags.wm = true;
if (hasAcctMutation) qxPendingMutFlags.acct = true;
if (!qxMutationRafId) {
qxMutationRafId = requestAnimationFrame(flushQueuedMutations);
}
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
subtree: true
};
if (document.body) {
window.qxLiveObserver.observe(document.body, QXLIVE_OBSERVE_OPTS);
} else {
window.addEventListener('DOMContentLoaded', () => {
fix(true);
window.qxLiveObserver.observe(document.body, QXLIVE_OBSERVE_OPTS);
});
}
window.__qxDiag = function () {
const triggers = [...document.querySelectorAll('qx-usermenu-trigger')];
const report = {
url: location.href,
title: document.title,
paused: Boolean(window.__qxExtPaused),
demoToLiveEnabled: Boolean(window.__qxHookedBoot),
shadowLockActive: Boolean(window.__qxFastLock),
trackedShadows: trackedShadowRoots.size,
chartWatermarkRemoved: true,
chartWatermarkSkipped: __qxDiagState.wmSkipped || 0,
shadowMode: triggers.map(t => (getAccessibleShadow(t) ? 'open' : 'closed')),
balance: lastValidBalance,
balanceSource: __qxDiagState.balSource,
bannersHidden: document.querySelectorAll('.qx-bonus-banner-hidden').length,
watermarksHidden: document.querySelectorAll('.qx-demo-watermark-hidden').length,
obsEvents: __qxDiagState.obsEvents,
obsFlushes: __qxDiagState.obsFlushes,
obsThrottled: __qxDiagState.obsThrottled,
timingsMs: __qxDiagState.timings,
errors: __qxDiagState.errors,
recentSteps: __qxDiagState.steps.slice(-20)
};
try { console.table && console.log('[0X-DIAG SUMMARY]', report); } catch (e) {}
return report;
};
window.__qxStop = function () {
try { window.__qxPauseServerRelease?.(); qxDiagLog('Paused via __qxStop()'); } catch (e) {}
return '0X Stopped';
};
qxDiagLog(`0X Hook + Shadow + Chart Watermark + Leaderboard + Tx Suite Ready.`);
})();
