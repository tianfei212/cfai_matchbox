import * as cn from "react";
import fe, { useState as ae, useCallback as qt, useEffect as je, useMemo as Ue, createContext as et, useContext as xe, forwardRef as ls, createElement as Zt, useRef as we, useLayoutEffect as Va, useId as cs, useInsertionEffect as ds, Children as La, isValidElement as Ia, Fragment as Sr, Component as Oa } from "react";
var It = { exports: {} }, gt = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ws;
function Fa() {
  if (Ws) return gt;
  Ws = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function n(s, i, r) {
    var o = null;
    if (r !== void 0 && (o = "" + r), i.key !== void 0 && (o = "" + i.key), "key" in i) {
      r = {};
      for (var a in i)
        a !== "key" && (r[a] = i[a]);
    } else r = i;
    return i = r.ref, {
      $$typeof: e,
      type: s,
      key: o,
      ref: i !== void 0 ? i : null,
      props: r
    };
  }
  return gt.Fragment = t, gt.jsx = n, gt.jsxs = n, gt;
}
var xt = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gs;
function Ba() {
  return Gs || (Gs = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(x) {
      if (x == null) return null;
      if (typeof x == "function")
        return x.$$typeof === I ? null : x.displayName || x.name || null;
      if (typeof x == "string") return x;
      switch (x) {
        case g:
          return "Fragment";
        case P:
          return "Profiler";
        case b:
          return "StrictMode";
        case L:
          return "Suspense";
        case F:
          return "SuspenseList";
        case U:
          return "Activity";
      }
      if (typeof x == "object")
        switch (typeof x.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), x.$$typeof) {
          case v:
            return "Portal";
          case S:
            return x.displayName || "Context";
          case w:
            return (x._context.displayName || "Context") + ".Consumer";
          case T:
            var R = x.render;
            return x = x.displayName, x || (x = R.displayName || R.name || "", x = x !== "" ? "ForwardRef(" + x + ")" : "ForwardRef"), x;
          case y:
            return R = x.displayName || null, R !== null ? R : e(x.type) || "Memo";
          case M:
            R = x._payload, x = x._init;
            try {
              return e(x(R));
            } catch {
            }
        }
      return null;
    }
    function t(x) {
      return "" + x;
    }
    function n(x) {
      try {
        t(x);
        var R = !1;
      } catch {
        R = !0;
      }
      if (R) {
        R = console;
        var $ = R.error, W = typeof Symbol == "function" && Symbol.toStringTag && x[Symbol.toStringTag] || x.constructor.name || "Object";
        return $.call(
          R,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          W
        ), t(x);
      }
    }
    function s(x) {
      if (x === g) return "<>";
      if (typeof x == "object" && x !== null && x.$$typeof === M)
        return "<...>";
      try {
        var R = e(x);
        return R ? "<" + R + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function i() {
      var x = Q.A;
      return x === null ? null : x.getOwner();
    }
    function r() {
      return Error("react-stack-top-frame");
    }
    function o(x) {
      if (ce.call(x, "key")) {
        var R = Object.getOwnPropertyDescriptor(x, "key").get;
        if (R && R.isReactWarning) return !1;
      }
      return x.key !== void 0;
    }
    function a(x, R) {
      function $() {
        X || (X = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          R
        ));
      }
      $.isReactWarning = !0, Object.defineProperty(x, "key", {
        get: $,
        configurable: !0
      });
    }
    function l() {
      var x = e(this.type);
      return B[x] || (B[x] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), x = this.props.ref, x !== void 0 ? x : null;
    }
    function d(x, R, $, W, q, ne) {
      var k = $.ref;
      return x = {
        $$typeof: p,
        type: x,
        key: R,
        props: $,
        _owner: W
      }, (k !== void 0 ? k : null) !== null ? Object.defineProperty(x, "ref", {
        enumerable: !1,
        get: l
      }) : Object.defineProperty(x, "ref", { enumerable: !1, value: null }), x._store = {}, Object.defineProperty(x._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(x, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(x, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: q
      }), Object.defineProperty(x, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: ne
      }), Object.freeze && (Object.freeze(x.props), Object.freeze(x)), x;
    }
    function u(x, R, $, W, q, ne) {
      var k = R.children;
      if (k !== void 0)
        if (W)
          if (pe(k)) {
            for (W = 0; W < k.length; W++)
              f(k[W]);
            Object.freeze && Object.freeze(k);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else f(k);
      if (ce.call(R, "key")) {
        k = e(x);
        var O = Object.keys(R).filter(function(_) {
          return _ !== "key";
        });
        W = 0 < O.length ? "{key: someKey, " + O.join(": ..., ") + ": ...}" : "{key: someKey}", A[k + W] || (O = 0 < O.length ? "{" + O.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          W,
          k,
          O,
          k
        ), A[k + W] = !0);
      }
      if (k = null, $ !== void 0 && (n($), k = "" + $), o(R) && (n(R.key), k = "" + R.key), "key" in R) {
        $ = {};
        for (var j in R)
          j !== "key" && ($[j] = R[j]);
      } else $ = R;
      return k && a(
        $,
        typeof x == "function" ? x.displayName || x.name || "Unknown" : x
      ), d(
        x,
        k,
        $,
        i(),
        q,
        ne
      );
    }
    function f(x) {
      h(x) ? x._store && (x._store.validated = 1) : typeof x == "object" && x !== null && x.$$typeof === M && (x._payload.status === "fulfilled" ? h(x._payload.value) && x._payload.value._store && (x._payload.value._store.validated = 1) : x._store && (x._store.validated = 1));
    }
    function h(x) {
      return typeof x == "object" && x !== null && x.$$typeof === p;
    }
    var m = fe, p = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), g = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), P = Symbol.for("react.profiler"), w = Symbol.for("react.consumer"), S = Symbol.for("react.context"), T = Symbol.for("react.forward_ref"), L = Symbol.for("react.suspense"), F = Symbol.for("react.suspense_list"), y = Symbol.for("react.memo"), M = Symbol.for("react.lazy"), U = Symbol.for("react.activity"), I = Symbol.for("react.client.reference"), Q = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = Object.prototype.hasOwnProperty, pe = Array.isArray, K = console.createTask ? console.createTask : function() {
      return null;
    };
    m = {
      react_stack_bottom_frame: function(x) {
        return x();
      }
    };
    var X, B = {}, Z = m.react_stack_bottom_frame.bind(
      m,
      r
    )(), J = K(s(r)), A = {};
    xt.Fragment = g, xt.jsx = function(x, R, $) {
      var W = 1e4 > Q.recentlyCreatedOwnerStacks++;
      return u(
        x,
        R,
        $,
        !1,
        W ? Error("react-stack-top-frame") : Z,
        W ? K(s(x)) : J
      );
    }, xt.jsxs = function(x, R, $) {
      var W = 1e4 > Q.recentlyCreatedOwnerStacks++;
      return u(
        x,
        R,
        $,
        !0,
        W ? Error("react-stack-top-frame") : Z,
        W ? K(s(x)) : J
      );
    };
  })()), xt;
}
var Ks;
function _a() {
  return Ks || (Ks = 1, process.env.NODE_ENV === "production" ? It.exports = Fa() : It.exports = Ba()), It.exports;
}
var c = _a();
const Ys = {
  en: {
    "app.initializing": "Initializing Matchbox...",
    "header.project": "Project:",
    "header.shot": "Shot:",
    "header.searchPlaceholder": "Search shots...",
    "footer.serverConnected": "Server Connected",
    "footer.cache": "Cache: {used} / {total}",
    "footer.user": "User: {user}",
    "player.reference": "REFERENCE (A)",
    "player.comparison": "COMPARISON (B)",
    "player.overlay": "OVERLAY (DIFF)",
    "player.loadingMedia": "Loading Media...",
    "player.syncing": "Syncing...",
    "player.hint.drawAnnotation": "Hold Shift + Left mouse and drag to annotate",
    "player.resetLayout": "Reset Layout",
    "player.addAnnotation": "Add Annotation",
    "annotation.new": "NEW ANNOTATION",
    "annotation.placeholder": "Enter label (e.g. Artifact, Color Shift...)",
    "annotation.cancel": "CANCEL",
    "annotation.save": "SAVE ANNOTATION",
    "sidebar.history": "History",
    "sidebar.aiDiffs": "AI DIFFS",
    "sidebar.qcA": "QC A",
    "sidebar.qcB": "QC B",
    "qc.empty": "No annotations",
    "qc.items": "{count} items",
    "qc.frame": "frame",
    "qc.manual": "MANUAL",
    "aiDiffs.empty": "No AI diffs or manual annotations"
  },
  "zh-CN": {
    "app.initializing": "正在初始化 Matchbox…",
    "header.project": "项目：",
    "header.shot": "镜头：",
    "header.searchPlaceholder": "搜索镜头…",
    "footer.serverConnected": "服务器已连接",
    "footer.cache": "缓存：{used} / {total}",
    "footer.user": "用户：{user}",
    "player.reference": "参考 (A)",
    "player.comparison": "对比 (B)",
    "player.overlay": "叠加 (差异)",
    "player.loadingMedia": "正在加载媒体…",
    "player.syncing": "同步中…",
    "player.hint.drawAnnotation": "按住 Shift + 左键拖拽添加标注",
    "player.resetLayout": "重置布局",
    "player.addAnnotation": "添加标注",
    "annotation.new": "新建标注",
    "annotation.placeholder": "输入标签（例如：瑕疵、色偏…）",
    "annotation.cancel": "取消",
    "annotation.save": "保存标注",
    "sidebar.history": "历史",
    "sidebar.aiDiffs": "AI 差异",
    "sidebar.qcA": "质检 A",
    "sidebar.qcB": "质检 B",
    "qc.empty": "暂无标注",
    "qc.items": "{count} 项",
    "qc.frame": "帧",
    "qc.manual": "手动",
    "aiDiffs.empty": "暂无 AI 差异或人工标注"
  }
};
function za(e, t) {
  return t ? e.replace(/\{(\w+)\}/g, (n, s) => (t[s] ?? `{${s}}`).toString()) : e;
}
const Hs = "matchbox.lang", Pr = et(null);
function Jt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ar(e, t = "") {
  if (!Jt(e)) return {};
  const n = {};
  for (const [s, i] of Object.entries(e)) {
    const r = t ? `${t}.${s}` : s;
    typeof i == "string" ? n[r] = i : Jt(i) && Object.assign(n, Ar(i, r));
  }
  return n;
}
function Xs(e, t, n) {
  if (!t || !Jt(e)) return null;
  const s = e[t];
  if (!s) return null;
  if (Jt(s) && (s.en || s["zh-CN"])) {
    const i = s[n];
    return i ? Ar(i) : null;
  }
  return null;
}
function $a({
  children: e,
  initialLanguage: t,
  language: n,
  moduleName: s,
  externalJson: i,
  resources: r,
  persistLanguage: o = !0
}) {
  const a = s ? `${Hs}.${s}` : Hs, [l, d] = ae(() => {
    if (t) return t;
    if (!o)
      return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh-CN" : "en";
    const p = localStorage.getItem(a);
    return p === "en" || p === "zh-CN" ? p : (navigator.language || "").toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }), u = qt((p) => {
    d(p), o && localStorage.setItem(a, p);
  }, [o, a]), f = n ?? l;
  je(() => {
    document.documentElement.lang = f;
  }, [f]);
  const h = qt(
    (p, v) => {
      const g = Xs(i, s, f), b = {
        ...Ys.en ?? {},
        ...Ys[f] ?? {},
        ...(r == null ? void 0 : r.en) ?? {},
        ...(r == null ? void 0 : r[f]) ?? {},
        ...s ? Xs(i, s, "en") ?? {} : {},
        ...g ?? {}
      };
      return za(b[p] ?? p, v);
    },
    [i, f, s, r]
  ), m = Ue(() => ({ language: f, setLanguage: u, t: h }), [f, u, h]);
  return /* @__PURE__ */ c.jsx(Pr.Provider, { value: m, children: e });
}
function Ua() {
  const e = xe(Pr);
  if (!e) throw new Error("useI18n must be used within I18nProvider");
  return e;
}
function Ge() {
  return Ua().t;
}
const Wa = () => {
  const e = Ge();
  return /* @__PURE__ */ c.jsxs("footer", { className: "h-6 bg-matchbox-panel border-t border-matchbox-border flex items-center justify-between px-3 shrink-0", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ c.jsx("div", { className: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse" }),
        /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter", children: e("footer.serverConnected") })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "h-3 w-px bg-matchbox-border" }),
      /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter", children: e("footer.cache", { used: "4.2GB", total: "10GB" }) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter", children: e("footer.user", { user: "User1" }) }),
      /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter", children: "CAFAI v2.4.1-stable" })
    ] })
  ] });
};
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ga = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ka = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), qs = (e) => {
  const t = Ka(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Cr = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim(), Ya = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
};
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Ha = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xa = ls(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: s,
    className: i = "",
    children: r,
    iconNode: o,
    ...a
  }, l) => Zt(
    "svg",
    {
      ref: l,
      ...Ha,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: s ? Number(n) * 24 / Number(t) : n,
      className: Cr("lucide", i),
      ...!r && !Ya(a) && { "aria-hidden": "true" },
      ...a
    },
    [
      ...o.map(([d, u]) => Zt(d, u)),
      ...Array.isArray(r) ? r : [r]
    ]
  )
);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const me = (e, t) => {
  const n = ls(
    ({ className: s, ...i }, r) => Zt(Xa, {
      ref: r,
      iconNode: t,
      className: Cr(
        `lucide-${Ga(qs(e))}`,
        `lucide-${e}`,
        s
      ),
      ...i
    })
  );
  return n.displayName = qs(e), n;
};
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qa = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Za = me("check", qa);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ja = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]], Mr = me("chevron-left", Ja);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qa = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], Nr = me("chevron-right", Qa);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const el = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], tl = me("circle-alert", el);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nl = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], sl = me("circle-check", nl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const il = [
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
], rl = me("clock", il);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ol = [
  ["path", { d: "M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1", key: "1l7d7l" }],
  ["path", { d: "M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1", key: "9955pe" }],
  ["path", { d: "m7 15 3 3", key: "4hkfgk" }],
  ["path", { d: "m7 21 3-3H5a2 2 0 0 1-2-2v-2", key: "1xljwe" }],
  ["rect", { x: "14", y: "14", width: "7", height: "7", rx: "1", key: "1cdgtw" }],
  ["rect", { x: "3", y: "3", width: "7", height: "7", rx: "1", key: "zi3rio" }]
], al = me("combine", ol);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ll = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
  ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
], cl = me("ellipsis-vertical", ll);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dl = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
], ul = me("maximize-2", dl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hl = [
  ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
  ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
], fl = me("pause", hl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ml = [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
], Er = me("play", ml);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pl = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], mn = me("plus", pl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gl = [
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
  ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
], xl = me("scissors", gl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bl = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
], yl = me("search", bl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vl = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], wl = me("settings", vl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kl = [
  [
    "path",
    {
      d: "M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",
      key: "15892j"
    }
  ],
  ["path", { d: "M3 20V4", key: "1ptbpl" }]
], Tl = me("skip-back", kl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jl = [
  ["path", { d: "M21 4v16", key: "7j8fe9" }],
  [
    "path",
    {
      d: "M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",
      key: "zs4d6"
    }
  ]
], Sl = me("skip-forward", jl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pl = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
], Al = me("user", Pl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cl = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Ml = me("x", Cl), Nl = ({ projectCode: e, shotCode: t }) => {
  const n = Ge();
  return /* @__PURE__ */ c.jsxs("header", { className: "h-14 border-b border-matchbox-border flex items-center justify-between px-4 bg-matchbox-panel shrink-0", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-6", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ c.jsx("div", { className: "w-8 h-8 bg-matchbox-accent rounded flex items-center justify-center font-bold text-white", children: "C" }),
        /* @__PURE__ */ c.jsx("span", { className: "font-semibold tracking-tight", children: "CFFAI" })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "h-6 w-px bg-matchbox-border" }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ c.jsx("span", { className: "text-matchbox-text-dim text-sm uppercase tracking-widest font-mono", children: n("header.project") }),
        /* @__PURE__ */ c.jsx("span", { className: "text-sm font-medium", children: e })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ c.jsx("span", { className: "text-matchbox-text-dim text-sm uppercase tracking-widest font-mono", children: n("header.shot") }),
        /* @__PURE__ */ c.jsx("span", { className: "text-sm font-bold text-matchbox-accent", children: t })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 bg-black/20 px-3 py-1 rounded border border-matchbox-border", children: [
        /* @__PURE__ */ c.jsx(yl, { size: 14, className: "text-matchbox-text-dim" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            type: "text",
            placeholder: n("header.searchPlaceholder"),
            className: "bg-transparent border-none outline-none text-xs w-32 focus:w-48 transition-all"
          }
        )
      ] }),
      /* @__PURE__ */ c.jsx("button", { className: "p-2 hover:bg-white/5 rounded transition-colors", children: /* @__PURE__ */ c.jsx(wl, { size: 18, className: "text-matchbox-text-dim" }) }),
      /* @__PURE__ */ c.jsx("div", { className: "w-8 h-8 rounded-full bg-matchbox-accent/20 border border-matchbox-accent/40 flex items-center justify-center overflow-hidden", children: /* @__PURE__ */ c.jsx(Al, { size: 16, className: "text-matchbox-accent" }) })
    ] })
  ] });
}, us = et({});
function hs(e) {
  const t = we(null);
  return t.current === null && (t.current = e()), t.current;
}
const Dr = typeof window < "u", Rr = Dr ? Va : je, dn = /* @__PURE__ */ et(null);
function fs(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function Qt(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
const Re = (e, t, n) => n > t ? t : n < e ? e : n;
function Vn(e, t) {
  return t ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}` : e;
}
let ut = () => {
}, Le = () => {
};
var jr;
typeof process < "u" && ((jr = process.env) == null ? void 0 : jr.NODE_ENV) !== "production" && (ut = (e, t, n) => {
  !e && typeof console < "u" && console.warn(Vn(t, n));
}, Le = (e, t, n) => {
  if (!e)
    throw new Error(Vn(t, n));
});
const Ie = {}, Vr = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function Lr(e) {
  return typeof e == "object" && e !== null;
}
const Ir = (e) => /^0[^.\s]+$/u.test(e);
// @__NO_SIDE_EFFECTS__
function Or(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const Se = /* @__NO_SIDE_EFFECTS__ */ (e) => e, El = (e, t) => (n) => t(e(n)), Dt = (...e) => e.reduce(El), At = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
  const s = t - e;
  return s === 0 ? 1 : (n - e) / s;
};
class ms {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return fs(this.subscriptions, t), () => Qt(this.subscriptions, t);
  }
  notify(t, n, s) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1)
        this.subscriptions[0](t, n, s);
      else
        for (let r = 0; r < i; r++) {
          const o = this.subscriptions[r];
          o && o(t, n, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Pe = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, Te = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3;
function Fr(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const Zs = /* @__PURE__ */ new Set();
function ps(e, t, n) {
  e || Zs.has(t) || (console.warn(Vn(t, n)), Zs.add(t));
}
const Br = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e, Dl = 1e-7, Rl = 12;
function Vl(e, t, n, s, i) {
  let r, o, a = 0;
  do
    o = t + (n - t) / 2, r = Br(o, s, i) - e, r > 0 ? n = o : t = o;
  while (Math.abs(r) > Dl && ++a < Rl);
  return o;
}
function Rt(e, t, n, s) {
  if (e === t && n === s)
    return Se;
  const i = (r) => Vl(r, 0, 1, e, n);
  return (r) => r === 0 || r === 1 ? r : Br(i(r), t, s);
}
const _r = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, zr = (e) => (t) => 1 - e(1 - t), $r = /* @__PURE__ */ Rt(0.33, 1.53, 0.69, 0.99), gs = /* @__PURE__ */ zr($r), Ur = /* @__PURE__ */ _r(gs), Wr = (e) => (e *= 2) < 1 ? 0.5 * gs(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), xs = (e) => 1 - Math.sin(Math.acos(e)), Gr = zr(xs), Kr = _r(xs), Ll = /* @__PURE__ */ Rt(0.42, 0, 1, 1), Il = /* @__PURE__ */ Rt(0, 0, 0.58, 1), Yr = /* @__PURE__ */ Rt(0.42, 0, 0.58, 1), Ol = (e) => Array.isArray(e) && typeof e[0] != "number", Hr = (e) => Array.isArray(e) && typeof e[0] == "number", Js = {
  linear: Se,
  easeIn: Ll,
  easeInOut: Yr,
  easeOut: Il,
  circIn: xs,
  circInOut: Kr,
  circOut: Gr,
  backIn: gs,
  backInOut: Ur,
  backOut: $r,
  anticipate: Wr
}, Fl = (e) => typeof e == "string", Qs = (e) => {
  if (Hr(e)) {
    Le(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [t, n, s, i] = e;
    return Rt(t, n, s, i);
  } else if (Fl(e))
    return Le(Js[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), Js[e];
  return e;
}, Ot = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function Bl(e, t) {
  let n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), i = !1, r = !1;
  const o = /* @__PURE__ */ new WeakSet();
  let a = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function l(u) {
    o.has(u) && (d.schedule(u), e()), u(a);
  }
  const d = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (u, f = !1, h = !1) => {
      const p = h && i ? n : s;
      return f && o.add(u), p.has(u) || p.add(u), u;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (u) => {
      s.delete(u), o.delete(u);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (u) => {
      if (a = u, i) {
        r = !0;
        return;
      }
      i = !0, [n, s] = [s, n], n.forEach(l), n.clear(), i = !1, r && (r = !1, d.process(u));
    }
  };
  return d;
}
const _l = 40;
function Xr(e, t) {
  let n = !1, s = !0;
  const i = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, r = () => n = !0, o = Ot.reduce((w, S) => (w[S] = Bl(r), w), {}), { setup: a, read: l, resolveKeyframes: d, preUpdate: u, update: f, preRender: h, render: m, postRender: p } = o, v = () => {
    const w = Ie.useManualTiming ? i.timestamp : performance.now();
    n = !1, Ie.useManualTiming || (i.delta = s ? 1e3 / 60 : Math.max(Math.min(w - i.timestamp, _l), 1)), i.timestamp = w, i.isProcessing = !0, a.process(i), l.process(i), d.process(i), u.process(i), f.process(i), h.process(i), m.process(i), p.process(i), i.isProcessing = !1, n && t && (s = !1, e(v));
  }, g = () => {
    n = !0, s = !0, i.isProcessing || e(v);
  };
  return { schedule: Ot.reduce((w, S) => {
    const T = o[S];
    return w[S] = (L, F = !1, y = !1) => (n || g(), T.schedule(L, F, y)), w;
  }, {}), cancel: (w) => {
    for (let S = 0; S < Ot.length; S++)
      o[Ot[S]].cancel(w);
  }, state: i, steps: o };
}
const { schedule: te, cancel: We, state: ge, steps: pn } = /* @__PURE__ */ Xr(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Se, !0);
let Wt;
function zl() {
  Wt = void 0;
}
const ye = {
  now: () => (Wt === void 0 && ye.set(ge.isProcessing || Ie.useManualTiming ? ge.timestamp : performance.now()), Wt),
  set: (e) => {
    Wt = e, queueMicrotask(zl);
  }
}, qr = (e) => (t) => typeof t == "string" && t.startsWith(e), Zr = /* @__PURE__ */ qr("--"), $l = /* @__PURE__ */ qr("var(--"), bs = (e) => $l(e) ? Ul.test(e.split("/*")[0].trim()) : !1, Ul = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function ei(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
const ht = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: (e) => e
}, Ct = {
  ...ht,
  transform: (e) => Re(0, 1, e)
}, Ft = {
  ...ht,
  default: 1
}, kt = (e) => Math.round(e * 1e5) / 1e5, ys = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Wl(e) {
  return e == null;
}
const Gl = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, vs = (e, t) => (n) => !!(typeof n == "string" && Gl.test(n) && n.startsWith(e) || t && !Wl(n) && Object.prototype.hasOwnProperty.call(n, t)), Jr = (e, t, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [i, r, o, a] = s.match(ys);
  return {
    [e]: parseFloat(i),
    [t]: parseFloat(r),
    [n]: parseFloat(o),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, Kl = (e) => Re(0, 255, e), gn = {
  ...ht,
  transform: (e) => Math.round(Kl(e))
}, Ze = {
  test: /* @__PURE__ */ vs("rgb", "red"),
  parse: /* @__PURE__ */ Jr("red", "green", "blue"),
  transform: ({ red: e, green: t, blue: n, alpha: s = 1 }) => "rgba(" + gn.transform(e) + ", " + gn.transform(t) + ", " + gn.transform(n) + ", " + kt(Ct.transform(s)) + ")"
};
function Yl(e) {
  let t = "", n = "", s = "", i = "";
  return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), s = e.substring(5, 7), i = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), s = e.substring(3, 4), i = e.substring(4, 5), t += t, n += n, s += s, i += i), {
    red: parseInt(t, 16),
    green: parseInt(n, 16),
    blue: parseInt(s, 16),
    alpha: i ? parseInt(i, 16) / 255 : 1
  };
}
const Ln = {
  test: /* @__PURE__ */ vs("#"),
  parse: Yl,
  transform: Ze.transform
}, Vt = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
  test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
  parse: parseFloat,
  transform: (t) => `${t}${e}`
}), _e = /* @__PURE__ */ Vt("deg"), De = /* @__PURE__ */ Vt("%"), E = /* @__PURE__ */ Vt("px"), Hl = /* @__PURE__ */ Vt("vh"), Xl = /* @__PURE__ */ Vt("vw"), ti = {
  ...De,
  parse: (e) => De.parse(e) / 100,
  transform: (e) => De.transform(e * 100)
}, st = {
  test: /* @__PURE__ */ vs("hsl", "hue"),
  parse: /* @__PURE__ */ Jr("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: t, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(e) + ", " + De.transform(kt(t)) + ", " + De.transform(kt(n)) + ", " + kt(Ct.transform(s)) + ")"
}, le = {
  test: (e) => Ze.test(e) || Ln.test(e) || st.test(e),
  parse: (e) => Ze.test(e) ? Ze.parse(e) : st.test(e) ? st.parse(e) : Ln.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? Ze.transform(e) : st.transform(e),
  getAnimatableNone: (e) => {
    const t = le.parse(e);
    return t.alpha = 0, le.transform(t);
  }
}, ql = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Zl(e) {
  var t, n;
  return isNaN(e) && typeof e == "string" && (((t = e.match(ys)) == null ? void 0 : t.length) || 0) + (((n = e.match(ql)) == null ? void 0 : n.length) || 0) > 0;
}
const Qr = "number", eo = "color", Jl = "var", Ql = "var(", ni = "${}", ec = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Mt(e) {
  const t = e.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, i = [];
  let r = 0;
  const a = t.replace(ec, (l) => (le.test(l) ? (s.color.push(r), i.push(eo), n.push(le.parse(l))) : l.startsWith(Ql) ? (s.var.push(r), i.push(Jl), n.push(l)) : (s.number.push(r), i.push(Qr), n.push(parseFloat(l))), ++r, ni)).split(ni);
  return { values: n, split: a, indexes: s, types: i };
}
function to(e) {
  return Mt(e).values;
}
function no(e) {
  const { split: t, types: n } = Mt(e), s = t.length;
  return (i) => {
    let r = "";
    for (let o = 0; o < s; o++)
      if (r += t[o], i[o] !== void 0) {
        const a = n[o];
        a === Qr ? r += kt(i[o]) : a === eo ? r += le.transform(i[o]) : r += i[o];
      }
    return r;
  };
}
const tc = (e) => typeof e == "number" ? 0 : le.test(e) ? le.getAnimatableNone(e) : e;
function nc(e) {
  const t = to(e);
  return no(e)(t.map(tc));
}
const Me = {
  test: Zl,
  parse: to,
  createTransformer: no,
  getAnimatableNone: nc
};
function xn(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function sc({ hue: e, saturation: t, lightness: n, alpha: s }) {
  e /= 360, t /= 100, n /= 100;
  let i = 0, r = 0, o = 0;
  if (!t)
    i = r = o = n;
  else {
    const a = n < 0.5 ? n * (1 + t) : n + t - n * t, l = 2 * n - a;
    i = xn(l, a, e + 1 / 3), r = xn(l, a, e), o = xn(l, a, e - 1 / 3);
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(r * 255),
    blue: Math.round(o * 255),
    alpha: s
  };
}
function en(e, t) {
  return (n) => n > 0 ? t : e;
}
const re = (e, t, n) => e + (t - e) * n, bn = (e, t, n) => {
  const s = e * e, i = n * (t * t - s) + s;
  return i < 0 ? 0 : Math.sqrt(i);
}, ic = [Ln, Ze, st], rc = (e) => ic.find((t) => t.test(e));
function si(e) {
  const t = rc(e);
  if (ut(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !t)
    return !1;
  let n = t.parse(e);
  return t === st && (n = sc(n)), n;
}
const ii = (e, t) => {
  const n = si(e), s = si(t);
  if (!n || !s)
    return en(e, t);
  const i = { ...n };
  return (r) => (i.red = bn(n.red, s.red, r), i.green = bn(n.green, s.green, r), i.blue = bn(n.blue, s.blue, r), i.alpha = re(n.alpha, s.alpha, r), Ze.transform(i));
}, In = /* @__PURE__ */ new Set(["none", "hidden"]);
function oc(e, t) {
  return In.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
function ac(e, t) {
  return (n) => re(e, t, n);
}
function ws(e) {
  return typeof e == "number" ? ac : typeof e == "string" ? bs(e) ? en : le.test(e) ? ii : dc : Array.isArray(e) ? so : typeof e == "object" ? le.test(e) ? ii : lc : en;
}
function so(e, t) {
  const n = [...e], s = n.length, i = e.map((r, o) => ws(r)(r, t[o]));
  return (r) => {
    for (let o = 0; o < s; o++)
      n[o] = i[o](r);
    return n;
  };
}
function lc(e, t) {
  const n = { ...e, ...t }, s = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (s[i] = ws(e[i])(e[i], t[i]));
  return (i) => {
    for (const r in s)
      n[r] = s[r](i);
    return n;
  };
}
function cc(e, t) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    const r = t.types[i], o = e.indexes[r][s[r]], a = e.values[o] ?? 0;
    n[i] = a, s[r]++;
  }
  return n;
}
const dc = (e, t) => {
  const n = Me.createTransformer(t), s = Mt(e), i = Mt(t);
  return s.indexes.var.length === i.indexes.var.length && s.indexes.color.length === i.indexes.color.length && s.indexes.number.length >= i.indexes.number.length ? In.has(e) && !i.values.length || In.has(t) && !s.values.length ? oc(e, t) : Dt(so(cc(s, i), i.values), n) : (ut(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), en(e, t));
};
function io(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number" ? re(e, t, n) : ws(e)(e, t);
}
const uc = (e) => {
  const t = ({ timestamp: n }) => e(n);
  return {
    start: (n = !0) => te.update(t, n),
    stop: () => We(t),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => ge.isProcessing ? ge.timestamp : ye.now()
  };
}, ro = (e, t, n = 10) => {
  let s = "";
  const i = Math.max(Math.round(t / n), 2);
  for (let r = 0; r < i; r++)
    s += Math.round(e(r / (i - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, tn = 2e4;
function ks(e) {
  let t = 0;
  const n = 50;
  let s = e.next(t);
  for (; !s.done && t < tn; )
    t += n, s = e.next(t);
  return t >= tn ? 1 / 0 : t;
}
function hc(e, t = 100, n) {
  const s = n({ ...e, keyframes: [0, t] }), i = Math.min(ks(s), tn);
  return {
    type: "keyframes",
    ease: (r) => s.next(i * r).value / t,
    duration: /* @__PURE__ */ Te(i)
  };
}
const fc = 5;
function oo(e, t, n) {
  const s = Math.max(t - fc, 0);
  return Fr(n - e(s), t - s);
}
const se = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
}, yn = 1e-3;
function mc({ duration: e = se.duration, bounce: t = se.bounce, velocity: n = se.velocity, mass: s = se.mass }) {
  let i, r;
  ut(e <= /* @__PURE__ */ Pe(se.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let o = 1 - t;
  o = Re(se.minDamping, se.maxDamping, o), e = Re(se.minDuration, se.maxDuration, /* @__PURE__ */ Te(e)), o < 1 ? (i = (d) => {
    const u = d * o, f = u * e, h = u - n, m = On(d, o), p = Math.exp(-f);
    return yn - h / m * p;
  }, r = (d) => {
    const f = d * o * e, h = f * n + n, m = Math.pow(o, 2) * Math.pow(d, 2) * e, p = Math.exp(-f), v = On(Math.pow(d, 2), o);
    return (-i(d) + yn > 0 ? -1 : 1) * ((h - m) * p) / v;
  }) : (i = (d) => {
    const u = Math.exp(-d * e), f = (d - n) * e + 1;
    return -yn + u * f;
  }, r = (d) => {
    const u = Math.exp(-d * e), f = (n - d) * (e * e);
    return u * f;
  });
  const a = 5 / e, l = gc(i, r, a);
  if (e = /* @__PURE__ */ Pe(e), isNaN(l))
    return {
      stiffness: se.stiffness,
      damping: se.damping,
      duration: e
    };
  {
    const d = Math.pow(l, 2) * s;
    return {
      stiffness: d,
      damping: o * 2 * Math.sqrt(s * d),
      duration: e
    };
  }
}
const pc = 12;
function gc(e, t, n) {
  let s = n;
  for (let i = 1; i < pc; i++)
    s = s - e(s) / t(s);
  return s;
}
function On(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const xc = ["duration", "bounce"], bc = ["stiffness", "damping", "mass"];
function ri(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function yc(e) {
  let t = {
    velocity: se.velocity,
    stiffness: se.stiffness,
    damping: se.damping,
    mass: se.mass,
    isResolvedFromDuration: !1,
    ...e
  };
  if (!ri(e, bc) && ri(e, xc))
    if (t.velocity = 0, e.visualDuration) {
      const n = e.visualDuration, s = 2 * Math.PI / (n * 1.2), i = s * s, r = 2 * Re(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = {
        ...t,
        mass: se.mass,
        stiffness: i,
        damping: r
      };
    } else {
      const n = mc({ ...e, velocity: 0 });
      t = {
        ...t,
        ...n,
        mass: se.mass
      }, t.isResolvedFromDuration = !0;
    }
  return t;
}
function nn(e = se.visualDuration, t = se.bounce) {
  const n = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: t
  } : e;
  let { restSpeed: s, restDelta: i } = n;
  const r = n.keyframes[0], o = n.keyframes[n.keyframes.length - 1], a = { done: !1, value: r }, { stiffness: l, damping: d, mass: u, duration: f, velocity: h, isResolvedFromDuration: m } = yc({
    ...n,
    velocity: -/* @__PURE__ */ Te(n.velocity || 0)
  }), p = h || 0, v = d / (2 * Math.sqrt(l * u)), g = o - r, b = /* @__PURE__ */ Te(Math.sqrt(l / u)), P = Math.abs(g) < 5;
  s || (s = P ? se.restSpeed.granular : se.restSpeed.default), i || (i = P ? se.restDelta.granular : se.restDelta.default);
  let w;
  if (v < 1) {
    const T = On(b, v);
    w = (L) => {
      const F = Math.exp(-v * b * L);
      return o - F * ((p + v * b * g) / T * Math.sin(T * L) + g * Math.cos(T * L));
    };
  } else if (v === 1)
    w = (T) => o - Math.exp(-b * T) * (g + (p + b * g) * T);
  else {
    const T = b * Math.sqrt(v * v - 1);
    w = (L) => {
      const F = Math.exp(-v * b * L), y = Math.min(T * L, 300);
      return o - F * ((p + v * b * g) * Math.sinh(y) + T * g * Math.cosh(y)) / T;
    };
  }
  const S = {
    calculatedDuration: m && f || null,
    next: (T) => {
      const L = w(T);
      if (m)
        a.done = T >= f;
      else {
        let F = T === 0 ? p : 0;
        v < 1 && (F = T === 0 ? /* @__PURE__ */ Pe(p) : oo(w, T, L));
        const y = Math.abs(F) <= s, M = Math.abs(o - L) <= i;
        a.done = y && M;
      }
      return a.value = a.done ? o : L, a;
    },
    toString: () => {
      const T = Math.min(ks(S), tn), L = ro((F) => S.next(T * F).value, T, 30);
      return T + "ms " + L;
    },
    toTransition: () => {
    }
  };
  return S;
}
nn.applyToOptions = (e) => {
  const t = hc(e, 100, nn);
  return e.ease = t.ease, e.duration = /* @__PURE__ */ Pe(t.duration), e.type = "keyframes", e;
};
function Fn({ keyframes: e, velocity: t = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: i = 10, bounceStiffness: r = 500, modifyTarget: o, min: a, max: l, restDelta: d = 0.5, restSpeed: u }) {
  const f = e[0], h = {
    done: !1,
    value: f
  }, m = (y) => a !== void 0 && y < a || l !== void 0 && y > l, p = (y) => a === void 0 ? l : l === void 0 || Math.abs(a - y) < Math.abs(l - y) ? a : l;
  let v = n * t;
  const g = f + v, b = o === void 0 ? g : o(g);
  b !== g && (v = b - f);
  const P = (y) => -v * Math.exp(-y / s), w = (y) => b + P(y), S = (y) => {
    const M = P(y), U = w(y);
    h.done = Math.abs(M) <= d, h.value = h.done ? b : U;
  };
  let T, L;
  const F = (y) => {
    m(h.value) && (T = y, L = nn({
      keyframes: [h.value, p(h.value)],
      velocity: oo(w, y, h.value),
      // TODO: This should be passing * 1000
      damping: i,
      stiffness: r,
      restDelta: d,
      restSpeed: u
    }));
  };
  return F(0), {
    calculatedDuration: null,
    next: (y) => {
      let M = !1;
      return !L && T === void 0 && (M = !0, S(y), F(y)), T !== void 0 && y >= T ? L.next(y - T) : (!M && S(y), h);
    }
  };
}
function vc(e, t, n) {
  const s = [], i = n || Ie.mix || io, r = e.length - 1;
  for (let o = 0; o < r; o++) {
    let a = i(e[o], e[o + 1]);
    if (t) {
      const l = Array.isArray(t) ? t[o] || Se : t;
      a = Dt(l, a);
    }
    s.push(a);
  }
  return s;
}
function wc(e, t, { clamp: n = !0, ease: s, mixer: i } = {}) {
  const r = e.length;
  if (Le(r === t.length, "Both input and output ranges must be the same length", "range-length"), r === 1)
    return () => t[0];
  if (r === 2 && t[0] === t[1])
    return () => t[1];
  const o = e[0] === e[1];
  e[0] > e[r - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const a = vc(t, s, i), l = a.length, d = (u) => {
    if (o && u < e[0])
      return t[0];
    let f = 0;
    if (l > 1)
      for (; f < e.length - 2 && !(u < e[f + 1]); f++)
        ;
    const h = /* @__PURE__ */ At(e[f], e[f + 1], u);
    return a[f](h);
  };
  return n ? (u) => d(Re(e[0], e[r - 1], u)) : d;
}
function kc(e, t) {
  const n = e[e.length - 1];
  for (let s = 1; s <= t; s++) {
    const i = /* @__PURE__ */ At(0, t, s);
    e.push(re(n, 1, i));
  }
}
function Tc(e) {
  const t = [0];
  return kc(t, e.length - 1), t;
}
function jc(e, t) {
  return e.map((n) => n * t);
}
function Sc(e, t) {
  return e.map(() => t || Yr).splice(0, e.length - 1);
}
function it({ duration: e = 300, keyframes: t, times: n, ease: s = "easeInOut" }) {
  const i = Ol(s) ? s.map(Qs) : Qs(s), r = {
    done: !1,
    value: t[0]
  }, o = jc(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === t.length ? n : Tc(t),
    e
  ), a = wc(o, t, {
    ease: Array.isArray(i) ? i : Sc(t, i)
  });
  return {
    calculatedDuration: e,
    next: (l) => (r.value = a(l), r.done = l >= e, r)
  };
}
const Pc = (e) => e !== null;
function Ts(e, { repeat: t, repeatType: n = "loop" }, s, i = 1) {
  const r = e.filter(Pc), a = i < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : r.length - 1;
  return !a || s === void 0 ? r[a] : s;
}
const Ac = {
  decay: Fn,
  inertia: Fn,
  tween: it,
  keyframes: it,
  spring: nn
};
function ao(e) {
  typeof e.type == "string" && (e.type = Ac[e.type]);
}
class js {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((t) => {
      this.resolve = t;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(t, n) {
    return this.finished.then(t, n);
  }
}
const Cc = (e) => e / 100;
class Ss extends js {
  constructor(t) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.stop = () => {
      var s, i;
      const { motionValue: n } = this.options;
      n && n.updatedAt !== ye.now() && this.tick(ye.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (i = (s = this.options).onStop) == null || i.call(s));
    }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: t } = this;
    ao(t);
    const { type: n = it, repeat: s = 0, repeatDelay: i = 0, repeatType: r, velocity: o = 0 } = t;
    let { keyframes: a } = t;
    const l = n || it;
    process.env.NODE_ENV !== "production" && l !== it && Le(a.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${a}`, "spring-two-frames"), l !== it && typeof a[0] != "number" && (this.mixKeyframes = Dt(Cc, io(a[0], a[1])), a = [0, 100]);
    const d = l({ ...t, keyframes: a });
    r === "mirror" && (this.mirroredGenerator = l({
      ...t,
      keyframes: [...a].reverse(),
      velocity: -o
    })), d.calculatedDuration === null && (d.calculatedDuration = ks(d));
    const { calculatedDuration: u } = d;
    this.calculatedDuration = u, this.resolvedDuration = u + i, this.totalDuration = this.resolvedDuration * (s + 1) - i, this.generator = d;
  }
  updateTime(t) {
    const n = Math.round(t - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n;
  }
  tick(t, n = !1) {
    const { generator: s, totalDuration: i, mixKeyframes: r, mirroredGenerator: o, resolvedDuration: a, calculatedDuration: l } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: d = 0, keyframes: u, repeat: f, repeatType: h, repeatDelay: m, type: p, onUpdate: v, finalKeyframe: g } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)), n ? this.currentTime = t : this.updateTime(t);
    const b = this.currentTime - d * (this.playbackSpeed >= 0 ? 1 : -1), P = this.playbackSpeed >= 0 ? b < 0 : b > i;
    this.currentTime = Math.max(b, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = i);
    let w = this.currentTime, S = s;
    if (f) {
      const y = Math.min(this.currentTime, i) / a;
      let M = Math.floor(y), U = y % 1;
      !U && y >= 1 && (U = 1), U === 1 && M--, M = Math.min(M, f + 1), !!(M % 2) && (h === "reverse" ? (U = 1 - U, m && (U -= m / a)) : h === "mirror" && (S = o)), w = Re(0, 1, U) * a;
    }
    const T = P ? { done: !1, value: u[0] } : S.next(w);
    r && (T.value = r(T.value));
    let { done: L } = T;
    !P && l !== null && (L = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
    const F = this.holdTime === null && (this.state === "finished" || this.state === "running" && L);
    return F && p !== Fn && (T.value = Ts(u, this.options, g, this.speed)), v && v(T.value), F && this.finish(), T;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(t, n) {
    return this.finished.then(t, n);
  }
  get duration() {
    return /* @__PURE__ */ Te(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Te(t);
  }
  get time() {
    return /* @__PURE__ */ Te(this.currentTime);
  }
  set time(t) {
    var n;
    t = /* @__PURE__ */ Pe(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), (n = this.driver) == null || n.start(!1);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    this.updateTime(ye.now());
    const n = this.playbackSpeed !== t;
    this.playbackSpeed = t, n && (this.time = /* @__PURE__ */ Te(this.currentTime));
  }
  play() {
    var i, r;
    if (this.isStopped)
      return;
    const { driver: t = uc, startTime: n } = this.options;
    this.driver || (this.driver = t((o) => this.tick(o))), (r = (i = this.options).onPlay) == null || r.call(i);
    const s = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = s) : this.holdTime !== null ? this.startTime = s - this.holdTime : this.startTime || (this.startTime = n ?? s), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(ye.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    var t, n;
    this.notifyFinished(), this.teardown(), this.state = "finished", (n = (t = this.options).onComplete) == null || n.call(t);
  }
  cancel() {
    var t, n;
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (n = (t = this.options).onCancel) == null || n.call(t);
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(t) {
    return this.startTime = 0, this.tick(t, !0);
  }
  attachTimeline(t) {
    var n;
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (n = this.driver) == null || n.stop(), t.observe(this);
  }
}
function Mc(e) {
  for (let t = 1; t < e.length; t++)
    e[t] ?? (e[t] = e[t - 1]);
}
const Je = (e) => e * 180 / Math.PI, Bn = (e) => {
  const t = Je(Math.atan2(e[1], e[0]));
  return _n(t);
}, Nc = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
  rotate: Bn,
  rotateZ: Bn,
  skewX: (e) => Je(Math.atan(e[1])),
  skewY: (e) => Je(Math.atan(e[2])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, _n = (e) => (e = e % 360, e < 0 && (e += 360), e), oi = Bn, ai = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]), li = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]), Ec = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: ai,
  scaleY: li,
  scale: (e) => (ai(e) + li(e)) / 2,
  rotateX: (e) => _n(Je(Math.atan2(e[6], e[5]))),
  rotateY: (e) => _n(Je(Math.atan2(-e[2], e[0]))),
  rotateZ: oi,
  rotate: oi,
  skewX: (e) => Je(Math.atan(e[4])),
  skewY: (e) => Je(Math.atan(e[1])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function zn(e) {
  return e.includes("scale") ? 1 : 0;
}
function $n(e, t) {
  if (!e || e === "none")
    return zn(t);
  const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, i;
  if (n)
    s = Ec, i = n;
  else {
    const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    s = Nc, i = a;
  }
  if (!i)
    return zn(t);
  const r = s[t], o = i[1].split(",").map(Rc);
  return typeof r == "function" ? r(o) : o[r];
}
const Dc = (e, t) => {
  const { transform: n = "none" } = getComputedStyle(e);
  return $n(n, t);
};
function Rc(e) {
  return parseFloat(e.trim());
}
const ft = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], mt = new Set(ft), ci = (e) => e === ht || e === E, Vc = /* @__PURE__ */ new Set(["x", "y", "z"]), Lc = ft.filter((e) => !Vc.has(e));
function Ic(e) {
  const t = [];
  return Lc.forEach((n) => {
    const s = e.getValue(n);
    s !== void 0 && (t.push([n, s.get()]), s.set(n.startsWith("scale") ? 1 : 0));
  }), t;
}
const $e = {
  // Dimensions
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  // Transform
  x: (e, { transform: t }) => $n(t, "x"),
  y: (e, { transform: t }) => $n(t, "y")
};
$e.translateX = $e.x;
$e.translateY = $e.y;
const Qe = /* @__PURE__ */ new Set();
let Un = !1, Wn = !1, Gn = !1;
function lo() {
  if (Wn) {
    const e = Array.from(Qe).filter((s) => s.needsMeasurement), t = new Set(e.map((s) => s.element)), n = /* @__PURE__ */ new Map();
    t.forEach((s) => {
      const i = Ic(s);
      i.length && (n.set(s, i), s.render());
    }), e.forEach((s) => s.measureInitialState()), t.forEach((s) => {
      s.render();
      const i = n.get(s);
      i && i.forEach(([r, o]) => {
        var a;
        (a = s.getValue(r)) == null || a.set(o);
      });
    }), e.forEach((s) => s.measureEndState()), e.forEach((s) => {
      s.suspendedScrollY !== void 0 && window.scrollTo(0, s.suspendedScrollY);
    });
  }
  Wn = !1, Un = !1, Qe.forEach((e) => e.complete(Gn)), Qe.clear();
}
function co() {
  Qe.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (Wn = !0);
  });
}
function Oc() {
  Gn = !0, co(), lo(), Gn = !1;
}
class Ps {
  constructor(t, n, s, i, r, o = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = s, this.motionValue = i, this.element = r, this.isAsync = o;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Qe.add(this), Un || (Un = !0, te.read(co), te.resolveKeyframes(lo))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: n, element: s, motionValue: i } = this;
    if (t[0] === null) {
      const r = i == null ? void 0 : i.get(), o = t[t.length - 1];
      if (r !== void 0)
        t[0] = r;
      else if (s && n) {
        const a = s.readValue(n, o);
        a != null && (t[0] = a);
      }
      t[0] === void 0 && (t[0] = o), i && r === void 0 && i.set(t[0]);
    }
    Mc(t);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(t = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), Qe.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Qe.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const Fc = (e) => e.startsWith("--");
function Bc(e, t, n) {
  Fc(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
const _c = {};
function uo(e, t) {
  const n = /* @__PURE__ */ Or(e);
  return () => _c[t] ?? n();
}
const zc = /* @__PURE__ */ uo(() => window.ScrollTimeline !== void 0, "scrollTimeline"), ho = /* @__PURE__ */ uo(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), wt = ([e, t, n, s]) => `cubic-bezier(${e}, ${t}, ${n}, ${s})`, di = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ wt([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ wt([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ wt([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ wt([0.33, 1.53, 0.69, 0.99])
};
function fo(e, t) {
  if (e)
    return typeof e == "function" ? ho() ? ro(e, t) : "ease-out" : Hr(e) ? wt(e) : Array.isArray(e) ? e.map((n) => fo(n, t) || di.easeOut) : di[e];
}
function $c(e, t, n, { delay: s = 0, duration: i = 300, repeat: r = 0, repeatType: o = "loop", ease: a = "easeOut", times: l } = {}, d = void 0) {
  const u = {
    [t]: n
  };
  l && (u.offset = l);
  const f = fo(a, i);
  Array.isArray(f) && (u.easing = f);
  const h = {
    delay: s,
    duration: i,
    easing: Array.isArray(f) ? "linear" : f,
    fill: "both",
    iterations: r + 1,
    direction: o === "reverse" ? "alternate" : "normal"
  };
  return d && (h.pseudoElement = d), e.animate(u, h);
}
function mo(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function Uc({ type: e, ...t }) {
  return mo(e) && ho() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class po extends js {
  constructor(t) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t)
      return;
    const { element: n, name: s, keyframes: i, pseudoElement: r, allowFlatten: o = !1, finalKeyframe: a, onComplete: l } = t;
    this.isPseudoElement = !!r, this.allowFlatten = o, this.options = t, Le(typeof t.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const d = Uc(t);
    this.animation = $c(n, s, i, d, r), d.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !r) {
        const u = Ts(i, this.options, a, this.speed);
        this.updateMotionValue ? this.updateMotionValue(u) : Bc(n, s, u), this.animation.cancel();
      }
      l == null || l(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var t, n;
    (n = (t = this.animation).finish) == null || n.call(t);
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = !0;
    const { state: t } = this;
    t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    var n, s, i;
    const t = (n = this.options) == null ? void 0 : n.element;
    !this.isPseudoElement && (t != null && t.isConnected) && ((i = (s = this.animation).commitStyles) == null || i.call(s));
  }
  get duration() {
    var n, s;
    const t = ((s = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : s.call(n).duration) || 0;
    return /* @__PURE__ */ Te(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Te(t);
  }
  get time() {
    return /* @__PURE__ */ Te(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ Pe(t);
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(t) {
    t < 0 && (this.finishedTime = null), this.animation.playbackRate = t;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(t) {
    this.manualStartTime = this.animation.startTime = t;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: t, observe: n }) {
    var s;
    return this.allowFlatten && ((s = this.animation.effect) == null || s.updateTiming({ easing: "linear" })), this.animation.onfinish = null, t && zc() ? (this.animation.timeline = t, Se) : n(this);
  }
}
const go = {
  anticipate: Wr,
  backInOut: Ur,
  circInOut: Kr
};
function Wc(e) {
  return e in go;
}
function Gc(e) {
  typeof e.ease == "string" && Wc(e.ease) && (e.ease = go[e.ease]);
}
const vn = 10;
class Kc extends po {
  constructor(t) {
    Gc(t), ao(t), super(t), t.startTime !== void 0 && (this.startTime = t.startTime), this.options = t;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(t) {
    const { motionValue: n, onUpdate: s, onComplete: i, element: r, ...o } = this.options;
    if (!n)
      return;
    if (t !== void 0) {
      n.set(t);
      return;
    }
    const a = new Ss({
      ...o,
      autoplay: !1
    }), l = Math.max(vn, ye.now() - this.startTime), d = Re(0, vn, l - vn);
    n.setWithVelocity(a.sample(Math.max(0, l - d)).value, a.sample(l).value, d), a.stop();
  }
}
const ui = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(Me.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function Yc(e) {
  const t = e[0];
  if (e.length === 1)
    return !0;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t)
      return !0;
}
function Hc(e, t, n, s) {
  const i = e[0];
  if (i === null)
    return !1;
  if (t === "display" || t === "visibility")
    return !0;
  const r = e[e.length - 1], o = ui(i, t), a = ui(r, t);
  return ut(o === a, `You are trying to animate ${t} from "${i}" to "${r}". "${o ? r : i}" is not an animatable value.`, "value-not-animatable"), !o || !a ? !1 : Yc(e) || (n === "spring" || mo(n)) && s;
}
function Kn(e) {
  e.duration = 0, e.type = "keyframes";
}
const Xc = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
  // TODO: Could be re-enabled now we have support for linear() easing
  // "background-color"
]), qc = /* @__PURE__ */ Or(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function Zc(e) {
  var u;
  const { motionValue: t, name: n, repeatDelay: s, repeatType: i, damping: r, type: o } = e;
  if (!(((u = t == null ? void 0 : t.owner) == null ? void 0 : u.current) instanceof HTMLElement))
    return !1;
  const { onUpdate: l, transformTemplate: d } = t.owner.getProps();
  return qc() && n && Xc.has(n) && (n !== "transform" || !d) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !l && !s && i !== "mirror" && r !== 0 && o !== "inertia";
}
const Jc = 40;
class Qc extends js {
  constructor({ autoplay: t = !0, delay: n = 0, type: s = "keyframes", repeat: i = 0, repeatDelay: r = 0, repeatType: o = "loop", keyframes: a, name: l, motionValue: d, element: u, ...f }) {
    var p;
    super(), this.stop = () => {
      var v, g;
      this._animation && (this._animation.stop(), (v = this.stopTimeline) == null || v.call(this)), (g = this.keyframeResolver) == null || g.cancel();
    }, this.createdAt = ye.now();
    const h = {
      autoplay: t,
      delay: n,
      type: s,
      repeat: i,
      repeatDelay: r,
      repeatType: o,
      name: l,
      motionValue: d,
      element: u,
      ...f
    }, m = (u == null ? void 0 : u.KeyframeResolver) || Ps;
    this.keyframeResolver = new m(a, (v, g, b) => this.onKeyframesResolved(v, g, h, !b), l, d, u), (p = this.keyframeResolver) == null || p.scheduleResolve();
  }
  onKeyframesResolved(t, n, s, i) {
    var g, b;
    this.keyframeResolver = void 0;
    const { name: r, type: o, velocity: a, delay: l, isHandoff: d, onUpdate: u } = s;
    this.resolvedAt = ye.now(), Hc(t, r, o, a) || ((Ie.instantAnimations || !l) && (u == null || u(Ts(t, s, n))), t[0] = t[t.length - 1], Kn(s), s.repeat = 0);
    const h = {
      startTime: i ? this.resolvedAt ? this.resolvedAt - this.createdAt > Jc ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: n,
      ...s,
      keyframes: t
    }, m = !d && Zc(h), p = (b = (g = h.motionValue) == null ? void 0 : g.owner) == null ? void 0 : b.current, v = m ? new Kc({
      ...h,
      element: p
    }) : new Ss(h);
    v.finished.then(() => {
      this.notifyFinished();
    }).catch(Se), this.pendingTimeline && (this.stopTimeline = v.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = v;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(t, n) {
    return this.finished.finally(t).then(() => {
    });
  }
  get animation() {
    var t;
    return this._animation || ((t = this.keyframeResolver) == null || t.resume(), Oc()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(t) {
    this.animation.time = t;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(t) {
    this.animation.speed = t;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(t) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    var t;
    this._animation && this.animation.cancel(), (t = this.keyframeResolver) == null || t.cancel();
  }
}
function xo(e, t, n, s = 0, i = 1) {
  const r = Array.from(e).sort((d, u) => d.sortNodePosition(u)).indexOf(t), o = e.size, a = (o - 1) * s;
  return typeof n == "function" ? n(r, o) : i === 1 ? r * s : a - r * s;
}
const ed = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function td(e) {
  const t = ed.exec(e);
  if (!t)
    return [,];
  const [, n, s, i] = t;
  return [`--${n ?? s}`, i];
}
const nd = 4;
function bo(e, t, n = 1) {
  Le(n <= nd, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [s, i] = td(e);
  if (!s)
    return;
  const r = window.getComputedStyle(t).getPropertyValue(s);
  if (r) {
    const o = r.trim();
    return Vr(o) ? parseFloat(o) : o;
  }
  return bs(i) ? bo(i, t, n + 1) : i;
}
const sd = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, id = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), rd = {
  type: "keyframes",
  duration: 0.8
}, od = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, ad = (e, { keyframes: t }) => t.length > 2 ? rd : mt.has(e) ? e.startsWith("scale") ? id(t[1]) : sd : od, ld = (e) => e !== null;
function cd(e, { repeat: t, repeatType: n = "loop" }, s) {
  const i = e.filter(ld), r = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
  return i[r];
}
function yo(e, t) {
  if (e != null && e.inherit && t) {
    const { inherit: n, ...s } = e;
    return { ...t, ...s };
  }
  return e;
}
function As(e, t) {
  const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
  return n !== e ? yo(n, e) : n;
}
function dd({ when: e, delay: t, delayChildren: n, staggerChildren: s, staggerDirection: i, repeat: r, repeatType: o, repeatDelay: a, from: l, elapsed: d, ...u }) {
  return !!Object.keys(u).length;
}
const Cs = (e, t, n, s = {}, i, r) => (o) => {
  const a = As(s, e) || {}, l = a.delay || s.delay || 0;
  let { elapsed: d = 0 } = s;
  d = d - /* @__PURE__ */ Pe(l);
  const u = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: t.getVelocity(),
    ...a,
    delay: -d,
    onUpdate: (h) => {
      t.set(h), a.onUpdate && a.onUpdate(h);
    },
    onComplete: () => {
      o(), a.onComplete && a.onComplete();
    },
    name: e,
    motionValue: t,
    element: r ? void 0 : i
  };
  dd(a) || Object.assign(u, ad(e, u)), u.duration && (u.duration = /* @__PURE__ */ Pe(u.duration)), u.repeatDelay && (u.repeatDelay = /* @__PURE__ */ Pe(u.repeatDelay)), u.from !== void 0 && (u.keyframes[0] = u.from);
  let f = !1;
  if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (Kn(u), u.delay === 0 && (f = !0)), (Ie.instantAnimations || Ie.skipAnimations || i != null && i.shouldSkipAnimations) && (f = !0, Kn(u), u.delay = 0), u.allowFlatten = !a.type && !a.ease, f && !r && t.get() !== void 0) {
    const h = cd(u.keyframes, a);
    if (h !== void 0) {
      te.update(() => {
        u.onUpdate(h), u.onComplete();
      });
      return;
    }
  }
  return a.isSync ? new Ss(u) : new Qc(u);
};
function hi(e) {
  const t = [{}, {}];
  return e == null || e.values.forEach((n, s) => {
    t[0][s] = n.get(), t[1][s] = n.getVelocity();
  }), t;
}
function Ms(e, t, n, s) {
  if (typeof t == "function") {
    const [i, r] = hi(s);
    t = t(n !== void 0 ? n : e.custom, i, r);
  }
  if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
    const [i, r] = hi(s);
    t = t(n !== void 0 ? n : e.custom, i, r);
  }
  return t;
}
function ct(e, t, n) {
  const s = e.getProps();
  return Ms(s, t, n !== void 0 ? n : s.custom, e);
}
const vo = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...ft
]), fi = 30, ud = (e) => !isNaN(parseFloat(e));
class hd {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(t, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      var r;
      const i = ye.now();
      if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && ((r = this.events.change) == null || r.notify(this.current), this.dependents))
        for (const o of this.dependents)
          o.dirty();
    }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = ye.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = ud(this.current));
  }
  setPrevFrameValue(t = this.current) {
    this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(t) {
    return process.env.NODE_ENV !== "production" && ps(!1, 'value.onChange(callback) is deprecated. Switch to value.on("change", callback).'), this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new ms());
    const s = this.events[t].add(n);
    return t === "change" ? () => {
      s(), te.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : s;
  }
  clearListeners() {
    for (const t in this.events)
      this.events[t].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(t, n) {
    this.passiveEffect = t, this.stopPassiveEffect = n;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(t) {
    this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t);
  }
  setWithVelocity(t, n, s) {
    this.set(n), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - s;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(t, n = !0) {
    this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    var t;
    (t = this.events.change) == null || t.notify(this.current);
  }
  addDependent(t) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(t);
  }
  removeDependent(t) {
    this.dependents && this.dependents.delete(t);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const t = ye.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > fi)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, fi);
    return Fr(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(t) {
    return this.stop(), new Promise((n) => {
      this.hasAnimated = !0, this.animation = t(n), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    var t, n;
    (t = this.dependents) == null || t.clear(), (n = this.events.destroy) == null || n.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function dt(e, t) {
  return new hd(e, t);
}
const Yn = (e) => Array.isArray(e);
function fd(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, dt(n));
}
function md(e) {
  return Yn(e) ? e[e.length - 1] || 0 : e;
}
function pd(e, t) {
  const n = ct(e, t);
  let { transitionEnd: s = {}, transition: i = {}, ...r } = n || {};
  r = { ...r, ...s };
  for (const o in r) {
    const a = md(r[o]);
    fd(e, o, a);
  }
}
const be = (e) => !!(e && e.getVelocity);
function gd(e) {
  return !!(be(e) && e.add);
}
function Hn(e, t) {
  const n = e.getValue("willChange");
  if (gd(n))
    return n.add(t);
  if (!n && Ie.WillChange) {
    const s = new Ie.WillChange("auto");
    e.addValue("willChange", s), s.add(t);
  }
}
function Ns(e) {
  return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
}
const xd = "framerAppearId", wo = "data-" + Ns(xd);
function ko(e) {
  return e.props[wo];
}
function bd({ protectedKeys: e, needsAnimating: t }, n) {
  const s = e.hasOwnProperty(n) && t[n] !== !0;
  return t[n] = !1, s;
}
function To(e, t, { delay: n = 0, transitionOverride: s, type: i } = {}) {
  let { transition: r, transitionEnd: o, ...a } = t;
  const l = e.getDefaultTransition();
  r = r ? yo(r, l) : l;
  const d = r == null ? void 0 : r.reduceMotion;
  s && (r = s);
  const u = [], f = i && e.animationState && e.animationState.getState()[i];
  for (const h in a) {
    const m = e.getValue(h, e.latestValues[h] ?? null), p = a[h];
    if (p === void 0 || f && bd(f, h))
      continue;
    const v = {
      delay: n,
      ...As(r || {}, h)
    }, g = m.get();
    if (g !== void 0 && !m.isAnimating && !Array.isArray(p) && p === g && !v.velocity)
      continue;
    let b = !1;
    if (window.MotionHandoffAnimation) {
      const S = ko(e);
      if (S) {
        const T = window.MotionHandoffAnimation(S, h, te);
        T !== null && (v.startTime = T, b = !0);
      }
    }
    Hn(e, h);
    const P = d ?? e.shouldReduceMotion;
    m.start(Cs(h, m, p, P && vo.has(h) ? { type: !1 } : v, e, b));
    const w = m.animation;
    w && u.push(w);
  }
  if (o) {
    const h = () => te.update(() => {
      o && pd(e, o);
    });
    u.length ? Promise.all(u).then(h) : h();
  }
  return u;
}
function Xn(e, t, n = {}) {
  var l;
  const s = ct(e, t, n.type === "exit" ? (l = e.presenceContext) == null ? void 0 : l.custom : void 0);
  let { transition: i = e.getDefaultTransition() || {} } = s || {};
  n.transitionOverride && (i = n.transitionOverride);
  const r = s ? () => Promise.all(To(e, s, n)) : () => Promise.resolve(), o = e.variantChildren && e.variantChildren.size ? (d = 0) => {
    const { delayChildren: u = 0, staggerChildren: f, staggerDirection: h } = i;
    return yd(e, t, d, u, f, h, n);
  } : () => Promise.resolve(), { when: a } = i;
  if (a) {
    const [d, u] = a === "beforeChildren" ? [r, o] : [o, r];
    return d().then(() => u());
  } else
    return Promise.all([r(), o(n.delay)]);
}
function yd(e, t, n = 0, s = 0, i = 0, r = 1, o) {
  const a = [];
  for (const l of e.variantChildren)
    l.notify("AnimationStart", t), a.push(Xn(l, t, {
      ...o,
      delay: n + (typeof s == "function" ? 0 : s) + xo(e.variantChildren, l, s, i, r)
    }).then(() => l.notify("AnimationComplete", t)));
  return Promise.all(a);
}
function vd(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let s;
  if (Array.isArray(t)) {
    const i = t.map((r) => Xn(e, r, n));
    s = Promise.all(i);
  } else if (typeof t == "string")
    s = Xn(e, t, n);
  else {
    const i = typeof t == "function" ? ct(e, t, n.custom) : t;
    s = Promise.all(To(e, i, n));
  }
  return s.then(() => {
    e.notify("AnimationComplete", t);
  });
}
const wd = {
  test: (e) => e === "auto",
  parse: (e) => e
}, jo = (e) => (t) => t.test(e), So = [ht, E, De, _e, Xl, Hl, wd], mi = (e) => So.find(jo(e));
function kd(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Ir(e) : !0;
}
const Td = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function jd(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow")
    return e;
  const [s] = n.match(ys) || [];
  if (!s)
    return e;
  const i = n.replace(s, "");
  let r = Td.has(t) ? 1 : 0;
  return s !== n && (r *= 100), t + "(" + r + i + ")";
}
const Sd = /\b([a-z-]*)\(.*?\)/gu, qn = {
  ...Me,
  getAnimatableNone: (e) => {
    const t = e.match(Sd);
    return t ? t.map(jd).join(" ") : e;
  }
}, Zn = {
  ...Me,
  getAnimatableNone: (e) => {
    const t = Me.parse(e);
    return Me.createTransformer(e)(t.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, pi = {
  ...ht,
  transform: Math.round
}, Pd = {
  rotate: _e,
  rotateX: _e,
  rotateY: _e,
  rotateZ: _e,
  scale: Ft,
  scaleX: Ft,
  scaleY: Ft,
  scaleZ: Ft,
  skew: _e,
  skewX: _e,
  skewY: _e,
  distance: E,
  translateX: E,
  translateY: E,
  translateZ: E,
  x: E,
  y: E,
  z: E,
  perspective: E,
  transformPerspective: E,
  opacity: Ct,
  originX: ti,
  originY: ti,
  originZ: E
}, Es = {
  // Border props
  borderWidth: E,
  borderTopWidth: E,
  borderRightWidth: E,
  borderBottomWidth: E,
  borderLeftWidth: E,
  borderRadius: E,
  borderTopLeftRadius: E,
  borderTopRightRadius: E,
  borderBottomRightRadius: E,
  borderBottomLeftRadius: E,
  // Positioning props
  width: E,
  maxWidth: E,
  height: E,
  maxHeight: E,
  top: E,
  right: E,
  bottom: E,
  left: E,
  inset: E,
  insetBlock: E,
  insetBlockStart: E,
  insetBlockEnd: E,
  insetInline: E,
  insetInlineStart: E,
  insetInlineEnd: E,
  // Spacing props
  padding: E,
  paddingTop: E,
  paddingRight: E,
  paddingBottom: E,
  paddingLeft: E,
  paddingBlock: E,
  paddingBlockStart: E,
  paddingBlockEnd: E,
  paddingInline: E,
  paddingInlineStart: E,
  paddingInlineEnd: E,
  margin: E,
  marginTop: E,
  marginRight: E,
  marginBottom: E,
  marginLeft: E,
  marginBlock: E,
  marginBlockStart: E,
  marginBlockEnd: E,
  marginInline: E,
  marginInlineStart: E,
  marginInlineEnd: E,
  // Typography
  fontSize: E,
  // Misc
  backgroundPositionX: E,
  backgroundPositionY: E,
  ...Pd,
  zIndex: pi,
  // SVG
  fillOpacity: Ct,
  strokeOpacity: Ct,
  numOctaves: pi
}, Ad = {
  ...Es,
  // Color props
  color: le,
  backgroundColor: le,
  outlineColor: le,
  fill: le,
  stroke: le,
  // Border props
  borderColor: le,
  borderTopColor: le,
  borderRightColor: le,
  borderBottomColor: le,
  borderLeftColor: le,
  filter: qn,
  WebkitFilter: qn,
  mask: Zn,
  WebkitMask: Zn
}, Po = (e) => Ad[e], Cd = /* @__PURE__ */ new Set([qn, Zn]);
function Ao(e, t) {
  let n = Po(e);
  return Cd.has(n) || (n = Me), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0;
}
const Md = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Nd(e, t, n) {
  let s = 0, i;
  for (; s < e.length && !i; ) {
    const r = e[s];
    typeof r == "string" && !Md.has(r) && Mt(r).values.length && (i = e[s]), s++;
  }
  if (i && n)
    for (const r of t)
      e[r] = Ao(n, i);
}
class Ed extends Ps {
  constructor(t, n, s, i, r) {
    super(t, n, s, i, r, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: s } = this;
    if (!n || !n.current)
      return;
    super.readKeyframes();
    for (let u = 0; u < t.length; u++) {
      let f = t[u];
      if (typeof f == "string" && (f = f.trim(), bs(f))) {
        const h = bo(f, n.current);
        h !== void 0 && (t[u] = h), u === t.length - 1 && (this.finalKeyframe = f);
      }
    }
    if (this.resolveNoneKeyframes(), !vo.has(s) || t.length !== 2)
      return;
    const [i, r] = t, o = mi(i), a = mi(r), l = ei(i), d = ei(r);
    if (l !== d && $e[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (o !== a)
      if (ci(o) && ci(a))
        for (let u = 0; u < t.length; u++) {
          const f = t[u];
          typeof f == "string" && (t[u] = parseFloat(f));
        }
      else $e[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this, s = [];
    for (let i = 0; i < t.length; i++)
      (t[i] === null || kd(t[i])) && s.push(i);
    s.length && Nd(t, s, n);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: n, name: s } = this;
    if (!t || !t.current)
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = $e[s](t.measureViewportBox(), window.getComputedStyle(t.current)), n[0] = this.measuredOrigin;
    const i = n[n.length - 1];
    i !== void 0 && t.getValue(s, i).jump(i, !1);
  }
  measureEndState() {
    var a;
    const { element: t, name: n, unresolvedKeyframes: s } = this;
    if (!t || !t.current)
      return;
    const i = t.getValue(n);
    i && i.jump(this.measuredOrigin, !1);
    const r = s.length - 1, o = s[r];
    s[r] = $e[n](t.measureViewportBox(), window.getComputedStyle(t.current)), o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o), (a = this.removedTransforms) != null && a.length && this.removedTransforms.forEach(([l, d]) => {
      t.getValue(l).set(d);
    }), this.resolveNoneKeyframes();
  }
}
const Dd = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
  // TODO: Can be accelerated but currently disabled until https://issues.chromium.org/issues/41491098 is resolved
  // or until we implement support for linear() easing.
  // "background-color"
]);
function Co(e, t, n) {
  if (e == null)
    return [];
  if (e instanceof EventTarget)
    return [e];
  if (typeof e == "string") {
    let s = document;
    const i = (n == null ? void 0 : n[e]) ?? s.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e).filter((s) => s != null);
}
const Mo = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
function Jn(e) {
  return Lr(e) && "offsetHeight" in e;
}
const { schedule: Ds } = /* @__PURE__ */ Xr(queueMicrotask, !1), Ce = {
  x: !1,
  y: !1
};
function No() {
  return Ce.x || Ce.y;
}
function Rd(e) {
  return e === "x" || e === "y" ? Ce[e] ? null : (Ce[e] = !0, () => {
    Ce[e] = !1;
  }) : Ce.x || Ce.y ? null : (Ce.x = Ce.y = !0, () => {
    Ce.x = Ce.y = !1;
  });
}
function Eo(e, t) {
  const n = Co(e), s = new AbortController(), i = {
    passive: !0,
    ...t,
    signal: s.signal
  };
  return [n, i, () => s.abort()];
}
function Vd(e) {
  return !(e.pointerType === "touch" || No());
}
function Ld(e, t, n = {}) {
  const [s, i, r] = Eo(e, n);
  return s.forEach((o) => {
    let a = !1, l = !1, d;
    const u = () => {
      o.removeEventListener("pointerleave", p);
    }, f = (g) => {
      d && (d(g), d = void 0), u();
    }, h = (g) => {
      a = !1, window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", h), l && (l = !1, f(g));
    }, m = () => {
      a = !0, window.addEventListener("pointerup", h, i), window.addEventListener("pointercancel", h, i);
    }, p = (g) => {
      if (g.pointerType !== "touch") {
        if (a) {
          l = !0;
          return;
        }
        f(g);
      }
    }, v = (g) => {
      if (!Vd(g))
        return;
      l = !1;
      const b = t(o, g);
      typeof b == "function" && (d = b, o.addEventListener("pointerleave", p, i));
    };
    o.addEventListener("pointerenter", v, i), o.addEventListener("pointerdown", m, i);
  }), r;
}
const Do = (e, t) => t ? e === t ? !0 : Do(e, t.parentElement) : !1, Rs = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1, Id = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function Od(e) {
  return Id.has(e.tagName) || e.isContentEditable === !0;
}
const Fd = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function Bd(e) {
  return Fd.has(e.tagName) || e.isContentEditable === !0;
}
const Gt = /* @__PURE__ */ new WeakSet();
function gi(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function wn(e, t) {
  e.dispatchEvent(new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }));
}
const _d = (e, t) => {
  const n = e.currentTarget;
  if (!n)
    return;
  const s = gi(() => {
    if (Gt.has(n))
      return;
    wn(n, "down");
    const i = gi(() => {
      wn(n, "up");
    }), r = () => wn(n, "cancel");
    n.addEventListener("keyup", i, t), n.addEventListener("blur", r, t);
  });
  n.addEventListener("keydown", s, t), n.addEventListener("blur", () => n.removeEventListener("keydown", s), t);
};
function xi(e) {
  return Rs(e) && !No();
}
const bi = /* @__PURE__ */ new WeakSet();
function zd(e, t, n = {}) {
  const [s, i, r] = Eo(e, n), o = (a) => {
    const l = a.currentTarget;
    if (!xi(a) || bi.has(a))
      return;
    Gt.add(l), n.stopPropagation && bi.add(a);
    const d = t(l, a), u = (m, p) => {
      window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", h), Gt.has(l) && Gt.delete(l), xi(m) && typeof d == "function" && d(m, { success: p });
    }, f = (m) => {
      u(m, l === window || l === document || n.useGlobalTarget || Do(l, m.target));
    }, h = (m) => {
      u(m, !1);
    };
    window.addEventListener("pointerup", f, i), window.addEventListener("pointercancel", h, i);
  };
  return s.forEach((a) => {
    (n.useGlobalTarget ? window : a).addEventListener("pointerdown", o, i), Jn(a) && (a.addEventListener("focus", (d) => _d(d, i)), !Od(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0));
  }), r;
}
function Vs(e) {
  return Lr(e) && "ownerSVGElement" in e;
}
const Kt = /* @__PURE__ */ new WeakMap();
let ze;
const Ro = (e, t, n) => (s, i) => i && i[0] ? i[0][e + "Size"] : Vs(s) && "getBBox" in s ? s.getBBox()[t] : s[n], $d = /* @__PURE__ */ Ro("inline", "width", "offsetWidth"), Ud = /* @__PURE__ */ Ro("block", "height", "offsetHeight");
function Wd({ target: e, borderBoxSize: t }) {
  var n;
  (n = Kt.get(e)) == null || n.forEach((s) => {
    s(e, {
      get width() {
        return $d(e, t);
      },
      get height() {
        return Ud(e, t);
      }
    });
  });
}
function Gd(e) {
  e.forEach(Wd);
}
function Kd() {
  typeof ResizeObserver > "u" || (ze = new ResizeObserver(Gd));
}
function Yd(e, t) {
  ze || Kd();
  const n = Co(e);
  return n.forEach((s) => {
    let i = Kt.get(s);
    i || (i = /* @__PURE__ */ new Set(), Kt.set(s, i)), i.add(t), ze == null || ze.observe(s);
  }), () => {
    n.forEach((s) => {
      const i = Kt.get(s);
      i == null || i.delete(t), i != null && i.size || ze == null || ze.unobserve(s);
    });
  };
}
const Yt = /* @__PURE__ */ new Set();
let rt;
function Hd() {
  rt = () => {
    const e = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Yt.forEach((t) => t(e));
  }, window.addEventListener("resize", rt);
}
function Xd(e) {
  return Yt.add(e), rt || Hd(), () => {
    Yt.delete(e), !Yt.size && typeof rt == "function" && (window.removeEventListener("resize", rt), rt = void 0);
  };
}
function yi(e, t) {
  return typeof e == "function" ? Xd(e) : Yd(e, t);
}
function qd(e) {
  return Vs(e) && e.tagName === "svg";
}
const Zd = [...So, le, Me], Jd = (e) => Zd.find(jo(e)), vi = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), ot = () => ({
  x: vi(),
  y: vi()
}), wi = () => ({ min: 0, max: 0 }), he = () => ({
  x: wi(),
  y: wi()
}), Qd = /* @__PURE__ */ new WeakMap();
function un(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function Nt(e) {
  return typeof e == "string" || Array.isArray(e);
}
const Ls = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Is = ["initial", ...Ls];
function hn(e) {
  return un(e.animate) || Is.some((t) => Nt(e[t]));
}
function Vo(e) {
  return !!(hn(e) || e.variants);
}
function eu(e, t, n) {
  for (const s in t) {
    const i = t[s], r = n[s];
    if (be(i))
      e.addValue(s, i);
    else if (be(r))
      e.addValue(s, dt(i, { owner: e }));
    else if (r !== i)
      if (e.hasValue(s)) {
        const o = e.getValue(s);
        o.liveStyle === !0 ? o.jump(i) : o.hasAnimated || o.set(i);
      } else {
        const o = e.getStaticValue(s);
        e.addValue(s, dt(o !== void 0 ? o : i, { owner: e }));
      }
  }
  for (const s in n)
    t[s] === void 0 && e.removeValue(s);
  return t;
}
const Qn = { current: null }, Lo = { current: !1 }, tu = typeof window < "u";
function nu() {
  if (Lo.current = !0, !!tu)
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"), t = () => Qn.current = e.matches;
      e.addEventListener("change", t), t();
    } else
      Qn.current = !1;
}
const ki = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let sn = {};
function Io(e) {
  sn = e;
}
function su() {
  return sn;
}
class iu {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(t, n, s) {
    return {};
  }
  constructor({ parent: t, props: n, presenceContext: s, reducedMotionConfig: i, skipAnimations: r, blockInitialAnimation: o, visualState: a }, l = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = Ps, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const m = ye.now();
      this.renderScheduledAt < m && (this.renderScheduledAt = m, te.render(this.render, !1, !0));
    };
    const { latestValues: d, renderState: u } = a;
    this.latestValues = d, this.baseTarget = { ...d }, this.initialValues = n.initial ? { ...d } : {}, this.renderState = u, this.parent = t, this.props = n, this.presenceContext = s, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = i, this.skipAnimationsConfig = r, this.options = l, this.blockInitialAnimation = !!o, this.isControllingVariants = hn(n), this.isVariantNode = Vo(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(t && t.current);
    const { willChange: f, ...h } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const m in h) {
      const p = h[m];
      d[m] !== void 0 && be(p) && p.set(d[m]);
    }
  }
  mount(t) {
    var n, s;
    if (this.hasBeenMounted)
      for (const i in this.initialValues)
        (n = this.values.get(i)) == null || n.jump(this.initialValues[i]), this.latestValues[i] = this.initialValues[i];
    this.current = t, Qd.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((i, r) => this.bindToMotionValue(r, i)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Lo.current || nu(), this.shouldReduceMotion = Qn.current), process.env.NODE_ENV !== "production" && ps(this.shouldReduceMotion !== !0, "You have Reduced Motion enabled on your device. Animations may not appear as expected.", "reduced-motion-disabled"), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (s = this.parent) == null || s.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var t;
    this.projection && this.projection.unmount(), We(this.notifyUpdate), We(this.render), this.valueSubscriptions.forEach((n) => n()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (t = this.parent) == null || t.removeChild(this);
    for (const n in this.events)
      this.events[n].clear();
    for (const n in this.features) {
      const s = this.features[n];
      s && (s.unmount(), s.isMounted = !1);
    }
    this.current = null;
  }
  addChild(t) {
    this.children.add(t), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(t);
  }
  removeChild(t) {
    this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t);
  }
  bindToMotionValue(t, n) {
    if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(), n.accelerate && Dd.has(t) && this.current instanceof HTMLElement) {
      const { factory: o, keyframes: a, times: l, ease: d, duration: u } = n.accelerate, f = new po({
        element: this.current,
        name: t,
        keyframes: a,
        times: l,
        ease: d,
        duration: /* @__PURE__ */ Pe(u)
      }), h = o(f);
      this.valueSubscriptions.set(t, () => {
        h(), f.cancel();
      });
      return;
    }
    const s = mt.has(t);
    s && this.onBindTransform && this.onBindTransform();
    const i = n.on("change", (o) => {
      this.latestValues[t] = o, this.props.onUpdate && te.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let r;
    typeof window < "u" && window.MotionCheckAppearSync && (r = window.MotionCheckAppearSync(this, t, n)), this.valueSubscriptions.set(t, () => {
      i(), r && r(), n.owner && n.stop();
    });
  }
  sortNodePosition(t) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in sn) {
      const n = sn[t];
      if (!n)
        continue;
      const { isEnabled: s, Feature: i } = n;
      if (!this.features[t] && i && s(this.props) && (this.features[t] = new i(this)), this.features[t]) {
        const r = this.features[t];
        r.isMounted ? r.update() : (r.mount(), r.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : he();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(t, n) {
    (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
    for (let s = 0; s < ki.length; s++) {
      const i = ki[s];
      this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
      const r = "on" + i, o = t[r];
      o && (this.propEventSubscriptions[i] = this.on(i, o));
    }
    this.prevMotionValues = eu(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n)
      return n.variantChildren && n.variantChildren.add(t), () => n.variantChildren.delete(t);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(t, n) {
    const s = this.values.get(t);
    n !== s && (s && this.removeValue(t), this.bindToMotionValue(t, n), this.values.set(t, n), this.latestValues[t] = n.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    n && (n(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t])
      return this.props.values[t];
    let s = this.values.get(t);
    return s === void 0 && n !== void 0 && (s = dt(n === null ? void 0 : n, { owner: this }), this.addValue(t, s)), s;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(t, n) {
    let s = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
    return s != null && (typeof s == "string" && (Vr(s) || Ir(s)) ? s = parseFloat(s) : !Jd(s) && Me.test(n) && (s = Ao(t, n)), this.setBaseTarget(t, be(s) ? s.get() : s)), be(s) ? s.get() : s;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(t) {
    var r;
    const { initial: n } = this.props;
    let s;
    if (typeof n == "string" || typeof n == "object") {
      const o = Ms(this.props, n, (r = this.presenceContext) == null ? void 0 : r.custom);
      o && (s = o[t]);
    }
    if (n && s !== void 0)
      return s;
    const i = this.getBaseTargetFromProps(this.props, t);
    return i !== void 0 && !be(i) ? i : this.initialValues[t] !== void 0 && s === void 0 ? void 0 : this.baseTarget[t];
  }
  on(t, n) {
    return this.events[t] || (this.events[t] = new ms()), this.events[t].add(n);
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
  scheduleRenderMicrotask() {
    Ds.render(this.render);
  }
}
class Oo extends iu {
  constructor() {
    super(...arguments), this.KeyframeResolver = Ed;
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    const s = t.style;
    return s ? s[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: s }) {
    delete n[t], delete s[t];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    be(t) && (this.childSubscription = t.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
class Ke {
  constructor(t) {
    this.isMounted = !1, this.node = t;
  }
  update() {
  }
}
function Fo({ top: e, left: t, right: n, bottom: s }) {
  return {
    x: { min: t, max: n },
    y: { min: e, max: s }
  };
}
function ru({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function ou(e, t) {
  if (!t)
    return e;
  const n = t({ x: e.left, y: e.top }), s = t({ x: e.right, y: e.bottom });
  return {
    top: n.y,
    left: n.x,
    bottom: s.y,
    right: s.x
  };
}
function kn(e) {
  return e === void 0 || e === 1;
}
function es({ scale: e, scaleX: t, scaleY: n }) {
  return !kn(e) || !kn(t) || !kn(n);
}
function qe(e) {
  return es(e) || Bo(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function Bo(e) {
  return Ti(e.x) || Ti(e.y);
}
function Ti(e) {
  return e && e !== "0%";
}
function rn(e, t, n) {
  const s = e - n, i = t * s;
  return n + i;
}
function ji(e, t, n, s, i) {
  return i !== void 0 && (e = rn(e, i, s)), rn(e, n, s) + t;
}
function ts(e, t = 0, n = 1, s, i) {
  e.min = ji(e.min, t, n, s, i), e.max = ji(e.max, t, n, s, i);
}
function _o(e, { x: t, y: n }) {
  ts(e.x, t.translate, t.scale, t.originPoint), ts(e.y, n.translate, n.scale, n.originPoint);
}
const Si = 0.999999999999, Pi = 1.0000000000001;
function au(e, t, n, s = !1) {
  const i = n.length;
  if (!i)
    return;
  t.x = t.y = 1;
  let r, o;
  for (let a = 0; a < i; a++) {
    r = n[a], o = r.projectionDelta;
    const { visualElement: l } = r.options;
    l && l.props.style && l.props.style.display === "contents" || (s && r.options.layoutScroll && r.scroll && r !== r.root && lt(e, {
      x: -r.scroll.offset.x,
      y: -r.scroll.offset.y
    }), o && (t.x *= o.x.scale, t.y *= o.y.scale, _o(e, o)), s && qe(r.latestValues) && lt(e, r.latestValues));
  }
  t.x < Pi && t.x > Si && (t.x = 1), t.y < Pi && t.y > Si && (t.y = 1);
}
function at(e, t) {
  e.min = e.min + t, e.max = e.max + t;
}
function Ai(e, t, n, s, i = 0.5) {
  const r = re(e.min, e.max, i);
  ts(e, t, n, r, s);
}
function lt(e, t) {
  Ai(e.x, t.x, t.scaleX, t.scale, t.originX), Ai(e.y, t.y, t.scaleY, t.scale, t.originY);
}
function zo(e, t) {
  return Fo(ou(e.getBoundingClientRect(), t));
}
function lu(e, t, n) {
  const s = zo(e, n), { scroll: i } = t;
  return i && (at(s.x, i.offset.x), at(s.y, i.offset.y)), s;
}
const cu = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, du = ft.length;
function uu(e, t, n) {
  let s = "", i = !0;
  for (let r = 0; r < du; r++) {
    const o = ft[r], a = e[o];
    if (a === void 0)
      continue;
    let l = !0;
    if (typeof a == "number")
      l = a === (o.startsWith("scale") ? 1 : 0);
    else {
      const d = parseFloat(a);
      l = o.startsWith("scale") ? d === 1 : d === 0;
    }
    if (!l || n) {
      const d = Mo(a, Es[o]);
      if (!l) {
        i = !1;
        const u = cu[o] || o;
        s += `${u}(${d}) `;
      }
      n && (t[o] = d);
    }
  }
  return s = s.trim(), n ? s = n(t, i ? "" : s) : i && (s = "none"), s;
}
function Os(e, t, n) {
  const { style: s, vars: i, transformOrigin: r } = e;
  let o = !1, a = !1;
  for (const l in t) {
    const d = t[l];
    if (mt.has(l)) {
      o = !0;
      continue;
    } else if (Zr(l)) {
      i[l] = d;
      continue;
    } else {
      const u = Mo(d, Es[l]);
      l.startsWith("origin") ? (a = !0, r[l] = u) : s[l] = u;
    }
  }
  if (t.transform || (o || n ? s.transform = uu(t, e.transform, n) : s.transform && (s.transform = "none")), a) {
    const { originX: l = "50%", originY: d = "50%", originZ: u = 0 } = r;
    s.transformOrigin = `${l} ${d} ${u}`;
  }
}
function $o(e, { style: t, vars: n }, s, i) {
  const r = e.style;
  let o;
  for (o in t)
    r[o] = t[o];
  i == null || i.applyProjectionStyles(r, s);
  for (o in n)
    r.setProperty(o, n[o]);
}
function Ci(e, t) {
  return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
const bt = {
  correct: (e, t) => {
    if (!t.target)
      return e;
    if (typeof e == "string")
      if (E.test(e))
        e = parseFloat(e);
      else
        return e;
    const n = Ci(e, t.target.x), s = Ci(e, t.target.y);
    return `${n}% ${s}%`;
  }
}, hu = {
  correct: (e, { treeScale: t, projectionDelta: n }) => {
    const s = e, i = Me.parse(e);
    if (i.length > 5)
      return s;
    const r = Me.createTransformer(e), o = typeof i[0] != "number" ? 1 : 0, a = n.x.scale * t.x, l = n.y.scale * t.y;
    i[0 + o] /= a, i[1 + o] /= l;
    const d = re(a, l, 0.5);
    return typeof i[2 + o] == "number" && (i[2 + o] /= d), typeof i[3 + o] == "number" && (i[3 + o] /= d), r(i);
  }
}, ns = {
  borderRadius: {
    ...bt,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius"
    ]
  },
  borderTopLeftRadius: bt,
  borderTopRightRadius: bt,
  borderBottomLeftRadius: bt,
  borderBottomRightRadius: bt,
  boxShadow: hu
};
function Uo(e, { layout: t, layoutId: n }) {
  return mt.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!ns[e] || e === "opacity");
}
function Fs(e, t, n) {
  var o;
  const s = e.style, i = t == null ? void 0 : t.style, r = {};
  if (!s)
    return r;
  for (const a in s)
    (be(s[a]) || i && be(i[a]) || Uo(a, e) || ((o = n == null ? void 0 : n.getValue(a)) == null ? void 0 : o.liveStyle) !== void 0) && (r[a] = s[a]);
  return r;
}
function fu(e) {
  return window.getComputedStyle(e);
}
class mu extends Oo {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = $o;
  }
  readValueFromInstance(t, n) {
    var s;
    if (mt.has(n))
      return (s = this.projection) != null && s.isProjecting ? zn(n) : Dc(t, n);
    {
      const i = fu(t), r = (Zr(n) ? i.getPropertyValue(n) : i[n]) || 0;
      return typeof r == "string" ? r.trim() : r;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return zo(t, n);
  }
  build(t, n, s) {
    Os(t, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Fs(t, n, s);
  }
}
const pu = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, gu = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function xu(e, t, n = 1, s = 0, i = !0) {
  e.pathLength = 1;
  const r = i ? pu : gu;
  e[r.offset] = `${-s}`, e[r.array] = `${t} ${n}`;
}
const bu = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function Wo(e, {
  attrX: t,
  attrY: n,
  attrScale: s,
  pathLength: i,
  pathSpacing: r = 1,
  pathOffset: o = 0,
  // This is object creation, which we try to avoid per-frame.
  ...a
}, l, d, u) {
  if (Os(e, a, d), l) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  const { attrs: f, style: h } = e;
  f.transform && (h.transform = f.transform, delete f.transform), (h.transform || f.transformOrigin) && (h.transformOrigin = f.transformOrigin ?? "50% 50%", delete f.transformOrigin), h.transform && (h.transformBox = (u == null ? void 0 : u.transformBox) ?? "fill-box", delete f.transformBox);
  for (const m of bu)
    f[m] !== void 0 && (h[m] = f[m], delete f[m]);
  t !== void 0 && (f.x = t), n !== void 0 && (f.y = n), s !== void 0 && (f.scale = s), i !== void 0 && xu(f, i, r, o, !1);
}
const Go = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]), Ko = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function yu(e, t, n, s) {
  $o(e, t, void 0, s);
  for (const i in t.attrs)
    e.setAttribute(Go.has(i) ? i : Ns(i), t.attrs[i]);
}
function Yo(e, t, n) {
  const s = Fs(e, t, n);
  for (const i in e)
    if (be(e[i]) || be(t[i])) {
      const r = ft.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
      s[r] = e[i];
    }
  return s;
}
class vu extends Oo {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = he;
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (mt.has(n)) {
      const s = Po(n);
      return s && s.default || 0;
    }
    return n = Go.has(n) ? n : Ns(n), t.getAttribute(n);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Yo(t, n, s);
  }
  build(t, n, s) {
    Wo(t, n, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(t, n, s, i) {
    yu(t, n, s, i);
  }
  mount(t) {
    this.isSVGTag = Ko(t.tagName), super.mount(t);
  }
}
const wu = Is.length;
function Ho(e) {
  if (!e)
    return;
  if (!e.isControllingVariants) {
    const n = e.parent ? Ho(e.parent) || {} : {};
    return e.props.initial !== void 0 && (n.initial = e.props.initial), n;
  }
  const t = {};
  for (let n = 0; n < wu; n++) {
    const s = Is[n], i = e.props[s];
    (Nt(i) || i === !1) && (t[s] = i);
  }
  return t;
}
function Xo(e, t) {
  if (!Array.isArray(t))
    return !1;
  const n = t.length;
  if (n !== e.length)
    return !1;
  for (let s = 0; s < n; s++)
    if (t[s] !== e[s])
      return !1;
  return !0;
}
const ku = [...Ls].reverse(), Tu = Ls.length;
function ju(e) {
  return (t) => Promise.all(t.map(({ animation: n, options: s }) => vd(e, n, s)));
}
function Su(e) {
  let t = ju(e), n = Mi(), s = !0;
  const i = (l) => (d, u) => {
    var h;
    const f = ct(e, u, l === "exit" ? (h = e.presenceContext) == null ? void 0 : h.custom : void 0);
    if (f) {
      const { transition: m, transitionEnd: p, ...v } = f;
      d = { ...d, ...v, ...p };
    }
    return d;
  };
  function r(l) {
    t = l(e);
  }
  function o(l) {
    const { props: d } = e, u = Ho(e.parent) || {}, f = [], h = /* @__PURE__ */ new Set();
    let m = {}, p = 1 / 0;
    for (let g = 0; g < Tu; g++) {
      const b = ku[g], P = n[b], w = d[b] !== void 0 ? d[b] : u[b], S = Nt(w), T = b === l ? P.isActive : null;
      T === !1 && (p = g);
      let L = w === u[b] && w !== d[b] && S;
      if (L && s && e.manuallyAnimateOnMount && (L = !1), P.protectedKeys = { ...m }, // If it isn't active and hasn't *just* been set as inactive
      !P.isActive && T === null || // If we didn't and don't have any defined prop for this animation type
      !w && !P.prevProp || // Or if the prop doesn't define an animation
      un(w) || typeof w == "boolean")
        continue;
      if (b === "exit" && P.isActive && T !== !0) {
        P.prevResolvedValues && (m = {
          ...m,
          ...P.prevResolvedValues
        });
        continue;
      }
      const F = Pu(P.prevProp, w);
      let y = F || // If we're making this variant active, we want to always make it active
      b === l && P.isActive && !L && S || // If we removed a higher-priority variant (i is in reverse order)
      g > p && S, M = !1;
      const U = Array.isArray(w) ? w : [w];
      let I = U.reduce(i(b), {});
      T === !1 && (I = {});
      const { prevResolvedValues: Q = {} } = P, ce = {
        ...Q,
        ...I
      }, pe = (B) => {
        y = !0, h.has(B) && (M = !0, h.delete(B)), P.needsAnimating[B] = !0;
        const Z = e.getValue(B);
        Z && (Z.liveStyle = !1);
      };
      for (const B in ce) {
        const Z = I[B], J = Q[B];
        if (m.hasOwnProperty(B))
          continue;
        let A = !1;
        Yn(Z) && Yn(J) ? A = !Xo(Z, J) : A = Z !== J, A ? Z != null ? pe(B) : h.add(B) : Z !== void 0 && h.has(B) ? pe(B) : P.protectedKeys[B] = !0;
      }
      P.prevProp = w, P.prevResolvedValues = I, P.isActive && (m = { ...m, ...I }), s && e.blockInitialAnimation && (y = !1);
      const K = L && F;
      y && (!K || M) && f.push(...U.map((B) => {
        const Z = { type: b };
        if (typeof B == "string" && s && !K && e.manuallyAnimateOnMount && e.parent) {
          const { parent: J } = e, A = ct(J, B);
          if (J.enteringChildren && A) {
            const { delayChildren: x } = A.transition || {};
            Z.delay = xo(J.enteringChildren, e, x);
          }
        }
        return {
          animation: B,
          options: Z
        };
      }));
    }
    if (h.size) {
      const g = {};
      if (typeof d.initial != "boolean") {
        const b = ct(e, Array.isArray(d.initial) ? d.initial[0] : d.initial);
        b && b.transition && (g.transition = b.transition);
      }
      h.forEach((b) => {
        const P = e.getBaseTarget(b), w = e.getValue(b);
        w && (w.liveStyle = !0), g[b] = P ?? null;
      }), f.push({ animation: g });
    }
    let v = !!f.length;
    return s && (d.initial === !1 || d.initial === d.animate) && !e.manuallyAnimateOnMount && (v = !1), s = !1, v ? t(f) : Promise.resolve();
  }
  function a(l, d) {
    var f;
    if (n[l].isActive === d)
      return Promise.resolve();
    (f = e.variantChildren) == null || f.forEach((h) => {
      var m;
      return (m = h.animationState) == null ? void 0 : m.setActive(l, d);
    }), n[l].isActive = d;
    const u = o(l);
    for (const h in n)
      n[h].protectedKeys = {};
    return u;
  }
  return {
    animateChanges: o,
    setActive: a,
    setAnimateFunction: r,
    getState: () => n,
    reset: () => {
      n = Mi();
    }
  };
}
function Pu(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !Xo(t, e) : !1;
}
function He(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Mi() {
  return {
    animate: He(!0),
    whileInView: He(),
    whileHover: He(),
    whileTap: He(),
    whileDrag: He(),
    whileFocus: He(),
    exit: He()
  };
}
function Ni(e, t) {
  e.min = t.min, e.max = t.max;
}
function Ae(e, t) {
  Ni(e.x, t.x), Ni(e.y, t.y);
}
function Ei(e, t) {
  e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
const qo = 1e-4, Au = 1 - qo, Cu = 1 + qo, Zo = 0.01, Mu = 0 - Zo, Nu = 0 + Zo;
function ve(e) {
  return e.max - e.min;
}
function Eu(e, t, n) {
  return Math.abs(e - t) <= n;
}
function Di(e, t, n, s = 0.5) {
  e.origin = s, e.originPoint = re(t.min, t.max, e.origin), e.scale = ve(n) / ve(t), e.translate = re(n.min, n.max, e.origin) - e.originPoint, (e.scale >= Au && e.scale <= Cu || isNaN(e.scale)) && (e.scale = 1), (e.translate >= Mu && e.translate <= Nu || isNaN(e.translate)) && (e.translate = 0);
}
function Tt(e, t, n, s) {
  Di(e.x, t.x, n.x, s ? s.originX : void 0), Di(e.y, t.y, n.y, s ? s.originY : void 0);
}
function Ri(e, t, n) {
  e.min = n.min + t.min, e.max = e.min + ve(t);
}
function Du(e, t, n) {
  Ri(e.x, t.x, n.x), Ri(e.y, t.y, n.y);
}
function Vi(e, t, n) {
  e.min = t.min - n.min, e.max = e.min + ve(t);
}
function on(e, t, n) {
  Vi(e.x, t.x, n.x), Vi(e.y, t.y, n.y);
}
function Li(e, t, n, s, i) {
  return e -= t, e = rn(e, 1 / n, s), i !== void 0 && (e = rn(e, 1 / i, s)), e;
}
function Ru(e, t = 0, n = 1, s = 0.5, i, r = e, o = e) {
  if (De.test(t) && (t = parseFloat(t), t = re(o.min, o.max, t / 100) - o.min), typeof t != "number")
    return;
  let a = re(r.min, r.max, s);
  e === r && (a -= t), e.min = Li(e.min, t, n, a, i), e.max = Li(e.max, t, n, a, i);
}
function Ii(e, t, [n, s, i], r, o) {
  Ru(e, t[n], t[s], t[i], t.scale, r, o);
}
const Vu = ["x", "scaleX", "originX"], Lu = ["y", "scaleY", "originY"];
function Oi(e, t, n, s) {
  Ii(e.x, t, Vu, n ? n.x : void 0, s ? s.x : void 0), Ii(e.y, t, Lu, n ? n.y : void 0, s ? s.y : void 0);
}
function Fi(e) {
  return e.translate === 0 && e.scale === 1;
}
function Jo(e) {
  return Fi(e.x) && Fi(e.y);
}
function Bi(e, t) {
  return e.min === t.min && e.max === t.max;
}
function Iu(e, t) {
  return Bi(e.x, t.x) && Bi(e.y, t.y);
}
function _i(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function Qo(e, t) {
  return _i(e.x, t.x) && _i(e.y, t.y);
}
function zi(e) {
  return ve(e.x) / ve(e.y);
}
function $i(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
function Ne(e) {
  return [e("x"), e("y")];
}
function Ou(e, t, n) {
  let s = "";
  const i = e.x.translate / t.x, r = e.y.translate / t.y, o = (n == null ? void 0 : n.z) || 0;
  if ((i || r || o) && (s = `translate3d(${i}px, ${r}px, ${o}px) `), (t.x !== 1 || t.y !== 1) && (s += `scale(${1 / t.x}, ${1 / t.y}) `), n) {
    const { transformPerspective: d, rotate: u, rotateX: f, rotateY: h, skewX: m, skewY: p } = n;
    d && (s = `perspective(${d}px) ${s}`), u && (s += `rotate(${u}deg) `), f && (s += `rotateX(${f}deg) `), h && (s += `rotateY(${h}deg) `), m && (s += `skewX(${m}deg) `), p && (s += `skewY(${p}deg) `);
  }
  const a = e.x.scale * t.x, l = e.y.scale * t.y;
  return (a !== 1 || l !== 1) && (s += `scale(${a}, ${l})`), s || "none";
}
const ea = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"], Fu = ea.length, Ui = (e) => typeof e == "string" ? parseFloat(e) : e, Wi = (e) => typeof e == "number" || E.test(e);
function Bu(e, t, n, s, i, r) {
  i ? (e.opacity = re(0, n.opacity ?? 1, _u(s)), e.opacityExit = re(t.opacity ?? 1, 0, zu(s))) : r && (e.opacity = re(t.opacity ?? 1, n.opacity ?? 1, s));
  for (let o = 0; o < Fu; o++) {
    const a = `border${ea[o]}Radius`;
    let l = Gi(t, a), d = Gi(n, a);
    if (l === void 0 && d === void 0)
      continue;
    l || (l = 0), d || (d = 0), l === 0 || d === 0 || Wi(l) === Wi(d) ? (e[a] = Math.max(re(Ui(l), Ui(d), s), 0), (De.test(d) || De.test(l)) && (e[a] += "%")) : e[a] = d;
  }
  (t.rotate || n.rotate) && (e.rotate = re(t.rotate || 0, n.rotate || 0, s));
}
function Gi(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const _u = /* @__PURE__ */ ta(0, 0.5, Gr), zu = /* @__PURE__ */ ta(0.5, 0.95, Se);
function ta(e, t, n) {
  return (s) => s < e ? 0 : s > t ? 1 : n(/* @__PURE__ */ At(e, t, s));
}
function $u(e, t, n) {
  const s = be(e) ? e : dt(e);
  return s.start(Cs("", s, t, n)), s.animation;
}
function Et(e, t, n, s = { passive: !0 }) {
  return e.addEventListener(t, n, s), () => e.removeEventListener(t, n);
}
const Uu = (e, t) => e.depth - t.depth;
class Wu {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(t) {
    fs(this.children, t), this.isDirty = !0;
  }
  remove(t) {
    Qt(this.children, t), this.isDirty = !0;
  }
  forEach(t) {
    this.isDirty && this.children.sort(Uu), this.isDirty = !1, this.children.forEach(t);
  }
}
function Gu(e, t) {
  const n = ye.now(), s = ({ timestamp: i }) => {
    const r = i - n;
    r >= t && (We(s), e(r - t));
  };
  return te.setup(s, !0), () => We(s);
}
function Ht(e) {
  return be(e) ? e.get() : e;
}
class Ku {
  constructor() {
    this.members = [];
  }
  add(t) {
    fs(this.members, t);
    for (let n = this.members.length - 1; n >= 0; n--) {
      const s = this.members[n];
      if (s === t || s === this.lead || s === this.prevLead)
        continue;
      const i = s.instance;
      i && i.isConnected === !1 && s.isPresent !== !1 && !s.snapshot && Qt(this.members, s);
    }
    t.scheduleRender();
  }
  remove(t) {
    if (Qt(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(t) {
    const n = this.members.findIndex((i) => t === i);
    if (n === 0)
      return !1;
    let s;
    for (let i = n; i >= 0; i--) {
      const r = this.members[i], o = r.instance;
      if (r.isPresent !== !1 && (!o || o.isConnected !== !1)) {
        s = r;
        break;
      }
    }
    return s ? (this.promote(s), !0) : !1;
  }
  promote(t, n) {
    const s = this.lead;
    if (t !== s && (this.prevLead = s, this.lead = t, t.show(), s)) {
      s.instance && s.scheduleRender(), t.scheduleRender();
      const i = s.options.layoutDependency, r = t.options.layoutDependency;
      if (!(i !== void 0 && r !== void 0 && i === r)) {
        const l = s.instance;
        l && l.isConnected === !1 && !s.snapshot || (t.resumeFrom = s, n && (t.resumeFrom.preserveOpacity = !0), s.snapshot && (t.snapshot = s.snapshot, t.snapshot.latestValues = s.animationValues || s.latestValues), t.root && t.root.isUpdating && (t.isLayoutDirty = !0));
      }
      const { crossfade: a } = t.options;
      a === !1 && s.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      const { options: n, resumingFrom: s } = t;
      n.onExitComplete && n.onExitComplete(), s && s.options.onExitComplete && s.options.onExitComplete();
    });
  }
  scheduleRender() {
    this.members.forEach((t) => {
      t.instance && t.scheduleRender(!1);
    });
  }
  /**
   * Clear any leads that have been removed this render to prevent them from being
   * used in future animations and to prevent memory leaks
   */
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
const Xt = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, Tn = ["", "X", "Y", "Z"], Yu = 1e3;
let Hu = 0;
function jn(e, t, n, s) {
  const { latestValues: i } = t;
  i[e] && (n[e] = i[e], t.setStaticValue(e, 0), s && (s[e] = 0));
}
function na(e) {
  if (e.hasCheckedOptimisedAppear = !0, e.root === e)
    return;
  const { visualElement: t } = e.options;
  if (!t)
    return;
  const n = ko(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: r } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", te, !(i || r));
  }
  const { parent: s } = e;
  s && !s.hasCheckedOptimisedAppear && na(s);
}
function sa({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: s, resetTransform: i }) {
  return class {
    constructor(o = {}, a = t == null ? void 0 : t()) {
      this.id = Hu++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(Zu), this.nodes.forEach(th), this.nodes.forEach(nh), this.nodes.forEach(Ju);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = o, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Wu());
    }
    addEventListener(o, a) {
      return this.eventHandlers.has(o) || this.eventHandlers.set(o, new ms()), this.eventHandlers.get(o).add(a);
    }
    notifyListeners(o, ...a) {
      const l = this.eventHandlers.get(o);
      l && l.notify(...a);
    }
    hasListeners(o) {
      return this.eventHandlers.has(o);
    }
    /**
     * Lifecycles
     */
    mount(o) {
      if (this.instance)
        return;
      this.isSVG = Vs(o) && !qd(o), this.instance = o;
      const { layoutId: a, layout: l, visualElement: d } = this.options;
      if (d && !d.current && d.mount(o), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0), e) {
        let u, f = 0;
        const h = () => this.root.updateBlockedByResize = !1;
        te.read(() => {
          f = window.innerWidth;
        }), e(o, () => {
          const m = window.innerWidth;
          m !== f && (f = m, this.root.updateBlockedByResize = !0, u && u(), u = Gu(h, 250), Xt.hasAnimatedSinceResize && (Xt.hasAnimatedSinceResize = !1, this.nodes.forEach(Hi)));
        });
      }
      a && this.root.registerSharedNode(a, this), this.options.animate !== !1 && d && (a || l) && this.addEventListener("didUpdate", ({ delta: u, hasLayoutChanged: f, hasRelativeLayoutChanged: h, layout: m }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const p = this.options.transition || d.getDefaultTransition() || ah, { onLayoutAnimationStart: v, onLayoutAnimationComplete: g } = d.getProps(), b = !this.targetLayout || !Qo(this.targetLayout, m), P = !f && h;
        if (this.options.layoutRoot || this.resumeFrom || P || f && (b || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const w = {
            ...As(p, "layout"),
            onPlay: v,
            onComplete: g
          };
          (d.shouldReduceMotion || this.options.layoutRoot) && (w.delay = 0, w.type = !1), this.startAnimation(w), this.setAnimationOrigin(u, P);
        } else
          f || Hi(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = m;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const o = this.getStack();
      o && o.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), We(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(sh), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: o } = this.options;
      return o && o.getProps().transformTemplate;
    }
    willUpdate(o = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && na(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let u = 0; u < this.path.length; u++) {
        const f = this.path[u];
        f.shouldResetTransform = !0, f.updateScroll("snapshot"), f.options.layoutRoot && f.willUpdate(!1);
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l)
        return;
      const d = this.getTransformTemplate();
      this.prevTransformTemplateValue = d ? d(this.latestValues, "") : void 0, this.updateSnapshot(), o && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(Ki);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Yi);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(eh), this.nodes.forEach(Xu), this.nodes.forEach(qu)) : this.nodes.forEach(Yi), this.clearAllSnapshots();
      const a = ye.now();
      ge.delta = Re(0, 1e3 / 60, a - ge.timestamp), ge.timestamp = a, ge.isProcessing = !0, pn.update.process(ge), pn.preRender.process(ge), pn.render.process(ge), ge.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Ds.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(Qu), this.sharedNodes.forEach(ih);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, te.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      te.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !ve(this.snapshot.measuredBox.x) && !ve(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++)
          this.path[l].updateScroll();
      const o = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected = he(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: a } = this.options;
      a && a.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0);
    }
    updateScroll(o = "measure") {
      let a = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === o && (a = !1), a && this.instance) {
        const l = s(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: o,
          isRoot: l,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : l
        };
      }
    }
    resetTransform() {
      if (!i)
        return;
      const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, a = this.projectionDelta && !Jo(this.projectionDelta), l = this.getTransformTemplate(), d = l ? l(this.latestValues, "") : void 0, u = d !== this.prevTransformTemplateValue;
      o && this.instance && (a || qe(this.latestValues) || u) && (i(this.instance, d), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(o = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return o && (l = this.removeTransform(l)), lh(l), {
        animationId: this.root.animationId,
        measuredBox: a,
        layoutBox: l,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var d;
      const { visualElement: o } = this.options;
      if (!o)
        return he();
      const a = o.measureViewportBox();
      if (!(((d = this.scroll) == null ? void 0 : d.wasRoot) || this.path.some(ch))) {
        const { scroll: u } = this.root;
        u && (at(a.x, u.offset.x), at(a.y, u.offset.y));
      }
      return a;
    }
    removeElementScroll(o) {
      var l;
      const a = he();
      if (Ae(a, o), (l = this.scroll) != null && l.wasRoot)
        return a;
      for (let d = 0; d < this.path.length; d++) {
        const u = this.path[d], { scroll: f, options: h } = u;
        u !== this.root && f && h.layoutScroll && (f.wasRoot && Ae(a, o), at(a.x, f.offset.x), at(a.y, f.offset.y));
      }
      return a;
    }
    applyTransform(o, a = !1) {
      const l = he();
      Ae(l, o);
      for (let d = 0; d < this.path.length; d++) {
        const u = this.path[d];
        !a && u.options.layoutScroll && u.scroll && u !== u.root && lt(l, {
          x: -u.scroll.offset.x,
          y: -u.scroll.offset.y
        }), qe(u.latestValues) && lt(l, u.latestValues);
      }
      return qe(this.latestValues) && lt(l, this.latestValues), l;
    }
    removeTransform(o) {
      const a = he();
      Ae(a, o);
      for (let l = 0; l < this.path.length; l++) {
        const d = this.path[l];
        if (!d.instance || !qe(d.latestValues))
          continue;
        es(d.latestValues) && d.updateSnapshot();
        const u = he(), f = d.measurePageBox();
        Ae(u, f), Oi(a, d.latestValues, d.snapshot ? d.snapshot.layoutBox : void 0, u);
      }
      return qe(this.latestValues) && Oi(a, this.latestValues), a;
    }
    setTargetDelta(o) {
      this.targetDelta = o, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(o) {
      this.options = {
        ...this.options,
        ...o,
        crossfade: o.crossfade !== void 0 ? o.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ge.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(o = !1) {
      var m;
      const a = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
      const l = !!this.resumingFrom || this !== a;
      if (!(o || l && this.isSharedProjectionDirty || this.isProjectionDirty || (m = this.parent) != null && m.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: u, layoutId: f } = this.options;
      if (!this.layout || !(u || f))
        return;
      this.resolvedRelativeTargetAt = ge.timestamp;
      const h = this.getClosestProjectingParent();
      h && this.linkedParentVersion !== h.layoutVersion && !h.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (h && h.layout ? this.createRelativeTarget(h, this.layout.layoutBox, h.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = he(), this.targetWithTransforms = he()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Du(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Ae(this.target, this.layout.layoutBox), _o(this.target, this.targetDelta)) : Ae(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, h && !!h.resumingFrom == !!this.resumingFrom && !h.options.layoutScroll && h.target && this.animationProgress !== 1 ? this.createRelativeTarget(h, this.target, h.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || es(this.parent.latestValues) || Bo(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(o, a, l) {
      this.relativeParent = o, this.linkedParentVersion = o.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = he(), this.relativeTargetOrigin = he(), on(this.relativeTargetOrigin, a, l), Ae(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var p;
      const o = this.getLead(), a = !!this.resumingFrom || this !== o;
      let l = !0;
      if ((this.isProjectionDirty || (p = this.parent) != null && p.isProjectionDirty) && (l = !1), a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1), this.resolvedRelativeTargetAt === ge.timestamp && (l = !1), l)
        return;
      const { layout: d, layoutId: u } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(d || u))
        return;
      Ae(this.layoutCorrected, this.layout.layoutBox);
      const f = this.treeScale.x, h = this.treeScale.y;
      au(this.layoutCorrected, this.treeScale, this.path, a), o.layout && !o.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (o.target = o.layout.layoutBox, o.targetWithTransforms = he());
      const { target: m } = o;
      if (!m) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Ei(this.prevProjectionDelta.x, this.projectionDelta.x), Ei(this.prevProjectionDelta.y, this.projectionDelta.y)), Tt(this.projectionDelta, this.layoutCorrected, m, this.latestValues), (this.treeScale.x !== f || this.treeScale.y !== h || !$i(this.projectionDelta.x, this.prevProjectionDelta.x) || !$i(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", m));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(o = !0) {
      var a;
      if ((a = this.options.visualElement) == null || a.scheduleRender(), o) {
        const l = this.getStack();
        l && l.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = ot(), this.projectionDelta = ot(), this.projectionDeltaWithTransform = ot();
    }
    setAnimationOrigin(o, a = !1) {
      const l = this.snapshot, d = l ? l.latestValues : {}, u = { ...this.latestValues }, f = ot();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
      const h = he(), m = l ? l.source : void 0, p = this.layout ? this.layout.source : void 0, v = m !== p, g = this.getStack(), b = !g || g.members.length <= 1, P = !!(v && !b && this.options.crossfade === !0 && !this.path.some(oh));
      this.animationProgress = 0;
      let w;
      this.mixTargetDelta = (S) => {
        const T = S / 1e3;
        Xi(f.x, o.x, T), Xi(f.y, o.y, T), this.setTargetDelta(f), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (on(h, this.layout.layoutBox, this.relativeParent.layout.layoutBox), rh(this.relativeTarget, this.relativeTargetOrigin, h, T), w && Iu(this.relativeTarget, w) && (this.isProjectionDirty = !1), w || (w = he()), Ae(w, this.relativeTarget)), v && (this.animationValues = u, Bu(u, d, this.latestValues, T, P, b)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = T;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(o) {
      var a, l, d;
      this.notifyListeners("animationStart"), (a = this.currentAnimation) == null || a.stop(), (d = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) == null || d.stop(), this.pendingAnimation && (We(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = te.update(() => {
        Xt.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = dt(0)), this.motionValue.jump(0, !1), this.currentAnimation = $u(this.motionValue, [0, 1e3], {
          ...o,
          velocity: 0,
          isSync: !0,
          onUpdate: (u) => {
            this.mixTargetDelta(u), o.onUpdate && o.onUpdate(u);
          },
          onStop: () => {
          },
          onComplete: () => {
            o.onComplete && o.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const o = this.getStack();
      o && o.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Yu), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const o = this.getLead();
      let { targetWithTransforms: a, target: l, layout: d, latestValues: u } = o;
      if (!(!a || !l || !d)) {
        if (this !== o && this.layout && d && ia(this.options.animationType, this.layout.layoutBox, d.layoutBox)) {
          l = this.target || he();
          const f = ve(this.layout.layoutBox.x);
          l.x.min = o.target.x.min, l.x.max = l.x.min + f;
          const h = ve(this.layout.layoutBox.y);
          l.y.min = o.target.y.min, l.y.max = l.y.min + h;
        }
        Ae(a, l), lt(a, u), Tt(this.projectionDeltaWithTransform, this.layoutCorrected, a, u);
      }
    }
    registerSharedNode(o, a) {
      this.sharedNodes.has(o) || this.sharedNodes.set(o, new Ku()), this.sharedNodes.get(o).add(a);
      const d = a.options.initialPromotionConfig;
      a.promote({
        transition: d ? d.transition : void 0,
        preserveFollowOpacity: d && d.shouldPreserveFollowOpacity ? d.shouldPreserveFollowOpacity(a) : void 0
      });
    }
    isLead() {
      const o = this.getStack();
      return o ? o.lead === this : !0;
    }
    getLead() {
      var a;
      const { layoutId: o } = this.options;
      return o ? ((a = this.getStack()) == null ? void 0 : a.lead) || this : this;
    }
    getPrevLead() {
      var a;
      const { layoutId: o } = this.options;
      return o ? (a = this.getStack()) == null ? void 0 : a.prevLead : void 0;
    }
    getStack() {
      const { layoutId: o } = this.options;
      if (o)
        return this.root.sharedNodes.get(o);
    }
    promote({ needsReset: o, transition: a, preserveFollowOpacity: l } = {}) {
      const d = this.getStack();
      d && d.promote(this, l), o && (this.projectionDelta = void 0, this.needsReset = !0), a && this.setOptions({ transition: a });
    }
    relegate() {
      const o = this.getStack();
      return o ? o.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: o } = this.options;
      if (!o)
        return;
      let a = !1;
      const { latestValues: l } = o;
      if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0), !a)
        return;
      const d = {};
      l.z && jn("z", o, d, this.animationValues);
      for (let u = 0; u < Tn.length; u++)
        jn(`rotate${Tn[u]}`, o, d, this.animationValues), jn(`skew${Tn[u]}`, o, d, this.animationValues);
      o.render();
      for (const u in d)
        o.setStaticValue(u, d[u]), this.animationValues && (this.animationValues[u] = d[u]);
      o.scheduleRender();
    }
    applyProjectionStyles(o, a) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        o.visibility = "hidden";
        return;
      }
      const l = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, o.visibility = "", o.opacity = "", o.pointerEvents = Ht(a == null ? void 0 : a.pointerEvents) || "", o.transform = l ? l(this.latestValues, "") : "none";
        return;
      }
      const d = this.getLead();
      if (!this.projectionDelta || !this.layout || !d.target) {
        this.options.layoutId && (o.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, o.pointerEvents = Ht(a == null ? void 0 : a.pointerEvents) || ""), this.hasProjected && !qe(this.latestValues) && (o.transform = l ? l({}, "") : "none", this.hasProjected = !1);
        return;
      }
      o.visibility = "";
      const u = d.animationValues || d.latestValues;
      this.applyTransformsToTarget();
      let f = Ou(this.projectionDeltaWithTransform, this.treeScale, u);
      l && (f = l(u, f)), o.transform = f;
      const { x: h, y: m } = this.projectionDelta;
      o.transformOrigin = `${h.origin * 100}% ${m.origin * 100}% 0`, d.animationValues ? o.opacity = d === this ? u.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : u.opacityExit : o.opacity = d === this ? u.opacity !== void 0 ? u.opacity : "" : u.opacityExit !== void 0 ? u.opacityExit : 0;
      for (const p in ns) {
        if (u[p] === void 0)
          continue;
        const { correct: v, applyTo: g, isCSSVariable: b } = ns[p], P = f === "none" ? u[p] : v(u[p], d);
        if (g) {
          const w = g.length;
          for (let S = 0; S < w; S++)
            o[g[S]] = P;
        } else
          b ? this.options.visualElement.renderState.vars[p] = P : o[p] = P;
      }
      this.options.layoutId && (o.pointerEvents = d === this ? Ht(a == null ? void 0 : a.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((o) => {
        var a;
        return (a = o.currentAnimation) == null ? void 0 : a.stop();
      }), this.root.nodes.forEach(Ki), this.root.sharedNodes.clear();
    }
  };
}
function Xu(e) {
  e.updateLayout();
}
function qu(e) {
  var n;
  const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: i } = e.layout, { animationType: r } = e.options, o = t.source !== e.layout.source;
    r === "size" ? Ne((f) => {
      const h = o ? t.measuredBox[f] : t.layoutBox[f], m = ve(h);
      h.min = s[f].min, h.max = h.min + m;
    }) : ia(r, t.layoutBox, s) && Ne((f) => {
      const h = o ? t.measuredBox[f] : t.layoutBox[f], m = ve(s[f]);
      h.max = h.min + m, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[f].max = e.relativeTarget[f].min + m);
    });
    const a = ot();
    Tt(a, s, t.layoutBox);
    const l = ot();
    o ? Tt(l, e.applyTransform(i, !0), t.measuredBox) : Tt(l, s, t.layoutBox);
    const d = !Jo(a);
    let u = !1;
    if (!e.resumeFrom) {
      const f = e.getClosestProjectingParent();
      if (f && !f.resumeFrom) {
        const { snapshot: h, layout: m } = f;
        if (h && m) {
          const p = he();
          on(p, t.layoutBox, h.layoutBox);
          const v = he();
          on(v, s, m.layoutBox), Qo(p, v) || (u = !0), f.options.layoutRoot && (e.relativeTarget = v, e.relativeTargetOrigin = p, e.relativeParent = f);
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: s,
      snapshot: t,
      delta: l,
      layoutDelta: a,
      hasLayoutChanged: d,
      hasRelativeLayoutChanged: u
    });
  } else if (e.isLead()) {
    const { onExitComplete: s } = e.options;
    s && s();
  }
  e.options.transition = void 0;
}
function Zu(e) {
  e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function Ju(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function Qu(e) {
  e.clearSnapshot();
}
function Ki(e) {
  e.clearMeasurements();
}
function Yi(e) {
  e.isLayoutDirty = !1;
}
function eh(e) {
  const { visualElement: t } = e.options;
  t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function Hi(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function th(e) {
  e.resolveTargetDelta();
}
function nh(e) {
  e.calcProjection();
}
function sh(e) {
  e.resetSkewAndRotation();
}
function ih(e) {
  e.removeLeadSnapshot();
}
function Xi(e, t, n) {
  e.translate = re(t.translate, 0, n), e.scale = re(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function qi(e, t, n, s) {
  e.min = re(t.min, n.min, s), e.max = re(t.max, n.max, s);
}
function rh(e, t, n, s) {
  qi(e.x, t.x, n.x, s), qi(e.y, t.y, n.y, s);
}
function oh(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const ah = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Zi = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), Ji = Zi("applewebkit/") && !Zi("chrome/") ? Math.round : Se;
function Qi(e) {
  e.min = Ji(e.min), e.max = Ji(e.max);
}
function lh(e) {
  Qi(e.x), Qi(e.y);
}
function ia(e, t, n) {
  return e === "position" || e === "preserve-aspect" && !Eu(zi(t), zi(n), 0.2);
}
function ch(e) {
  var t;
  return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot);
}
const dh = sa({
  attachResizeListener: (e, t) => Et(e, "resize", t),
  measureScroll: () => {
    var e, t;
    return {
      x: document.documentElement.scrollLeft || ((e = document.body) == null ? void 0 : e.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((t = document.body) == null ? void 0 : t.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), Sn = {
  current: void 0
}, ra = sa({
  measureScroll: (e) => ({
    x: e.scrollLeft,
    y: e.scrollTop
  }),
  defaultParent: () => {
    if (!Sn.current) {
      const e = new dh({});
      e.mount(window), e.setOptions({ layoutScroll: !0 }), Sn.current = e;
    }
    return Sn.current;
  },
  resetTransform: (e, t) => {
    e.style.transform = t !== void 0 ? t : "none";
  },
  checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), Bs = et({
  transformPagePoint: (e) => e,
  isStatic: !1,
  reducedMotion: "never"
});
function er(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
function uh(...e) {
  return (t) => {
    let n = !1;
    const s = e.map((i) => {
      const r = er(i, t);
      return !n && typeof r == "function" && (n = !0), r;
    });
    if (n)
      return () => {
        for (let i = 0; i < s.length; i++) {
          const r = s[i];
          typeof r == "function" ? r() : er(e[i], null);
        }
      };
  };
}
function hh(...e) {
  return cn.useCallback(uh(...e), e);
}
class fh extends cn.Component {
  getSnapshotBeforeUpdate(t) {
    const n = this.props.childRef.current;
    if (n && t.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const s = n.offsetParent, i = Jn(s) && s.offsetWidth || 0, r = Jn(s) && s.offsetHeight || 0, o = this.props.sizeRef.current;
      o.height = n.offsetHeight || 0, o.width = n.offsetWidth || 0, o.top = n.offsetTop, o.left = n.offsetLeft, o.right = i - o.width - o.left, o.bottom = r - o.height - o.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function mh({ children: e, isPresent: t, anchorX: n, anchorY: s, root: i, pop: r }) {
  var h;
  const o = cs(), a = we(null), l = we({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  }), { nonce: d } = xe(Bs), u = ((h = e.props) == null ? void 0 : h.ref) ?? (e == null ? void 0 : e.ref), f = hh(a, u);
  return ds(() => {
    const { width: m, height: p, top: v, left: g, right: b, bottom: P } = l.current;
    if (t || r === !1 || !a.current || !m || !p)
      return;
    const w = n === "left" ? `left: ${g}` : `right: ${b}`, S = s === "bottom" ? `bottom: ${P}` : `top: ${v}`;
    a.current.dataset.motionPopId = o;
    const T = document.createElement("style");
    d && (T.nonce = d);
    const L = i ?? document.head;
    return L.appendChild(T), T.sheet && T.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${m}px !important;
            height: ${p}px !important;
            ${w}px !important;
            ${S}px !important;
          }
        `), () => {
      L.contains(T) && L.removeChild(T);
    };
  }, [t]), c.jsx(fh, { isPresent: t, childRef: a, sizeRef: l, pop: r, children: r === !1 ? e : cn.cloneElement(e, { ref: f }) });
}
const ph = ({ children: e, initial: t, isPresent: n, onExitComplete: s, custom: i, presenceAffectsLayout: r, mode: o, anchorX: a, anchorY: l, root: d }) => {
  const u = hs(gh), f = cs();
  let h = !0, m = Ue(() => (h = !1, {
    id: f,
    initial: t,
    isPresent: n,
    custom: i,
    onExitComplete: (p) => {
      u.set(p, !0);
      for (const v of u.values())
        if (!v)
          return;
      s && s();
    },
    register: (p) => (u.set(p, !1), () => u.delete(p))
  }), [n, u, s]);
  return r && h && (m = { ...m }), Ue(() => {
    u.forEach((p, v) => u.set(v, !1));
  }, [n]), cn.useEffect(() => {
    !n && !u.size && s && s();
  }, [n]), e = c.jsx(mh, { pop: o === "popLayout", isPresent: n, anchorX: a, anchorY: l, root: d, children: e }), c.jsx(dn.Provider, { value: m, children: e });
};
function gh() {
  return /* @__PURE__ */ new Map();
}
function oa(e = !0) {
  const t = xe(dn);
  if (t === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: s, register: i } = t, r = cs();
  je(() => {
    if (e)
      return i(r);
  }, [e]);
  const o = qt(() => e && s && s(r), [r, s, e]);
  return !n && s ? [!1, o] : [!0];
}
const Bt = (e) => e.key || "";
function tr(e) {
  const t = [];
  return La.forEach(e, (n) => {
    Ia(n) && t.push(n);
  }), t;
}
const jt = ({ children: e, custom: t, initial: n = !0, onExitComplete: s, presenceAffectsLayout: i = !0, mode: r = "sync", propagate: o = !1, anchorX: a = "left", anchorY: l = "top", root: d }) => {
  const [u, f] = oa(o), h = Ue(() => tr(e), [e]), m = o && !u ? [] : h.map(Bt), p = we(!0), v = we(h), g = hs(() => /* @__PURE__ */ new Map()), b = we(/* @__PURE__ */ new Set()), [P, w] = ae(h), [S, T] = ae(h);
  Rr(() => {
    p.current = !1, v.current = h;
    for (let y = 0; y < S.length; y++) {
      const M = Bt(S[y]);
      m.includes(M) ? (g.delete(M), b.current.delete(M)) : g.get(M) !== !0 && g.set(M, !1);
    }
  }, [S, m.length, m.join("-")]);
  const L = [];
  if (h !== P) {
    let y = [...h];
    for (let M = 0; M < S.length; M++) {
      const U = S[M], I = Bt(U);
      m.includes(I) || (y.splice(M, 0, U), L.push(U));
    }
    return r === "wait" && L.length && (y = L), T(tr(y)), w(h), null;
  }
  process.env.NODE_ENV !== "production" && r === "wait" && S.length > 1 && console.warn(`You're attempting to animate multiple children within AnimatePresence, but its mode is set to "wait". This will lead to odd visual behaviour.`);
  const { forceRender: F } = xe(us);
  return c.jsx(c.Fragment, { children: S.map((y) => {
    const M = Bt(y), U = o && !u ? !1 : h === S || m.includes(M), I = () => {
      if (b.current.has(M))
        return;
      if (b.current.add(M), g.has(M))
        g.set(M, !0);
      else
        return;
      let Q = !0;
      g.forEach((ce) => {
        ce || (Q = !1);
      }), Q && (F == null || F(), T(v.current), o && (f == null || f()), s && s());
    };
    return c.jsx(ph, { isPresent: U, initial: !p.current || n ? void 0 : !1, custom: t, presenceAffectsLayout: i, mode: r, root: d, onExitComplete: U ? void 0 : I, anchorX: a, anchorY: l, children: y }, M);
  }) });
}, aa = et({ strict: !1 }), nr = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
};
let sr = !1;
function xh() {
  if (sr)
    return;
  const e = {};
  for (const t in nr)
    e[t] = {
      isEnabled: (n) => nr[t].some((s) => !!n[s])
    };
  Io(e), sr = !0;
}
function la() {
  return xh(), su();
}
function bh(e) {
  const t = la();
  for (const n in e)
    t[n] = {
      ...t[n],
      ...e[n]
    };
  Io(t);
}
const yh = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport"
]);
function an(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || yh.has(e);
}
let ca = (e) => !an(e);
function vh(e) {
  typeof e == "function" && (ca = (t) => t.startsWith("on") ? !an(t) : e(t));
}
try {
  vh(require("@emotion/is-prop-valid").default);
} catch {
}
function wh(e, t, n) {
  const s = {};
  for (const i in e)
    i === "values" && typeof e.values == "object" || (ca(i) || n === !0 && an(i) || !t && !an(i) || // If trying to use native HTML drag events, forward drag listeners
    e.draggable && i.startsWith("onDrag")) && (s[i] = e[i]);
  return s;
}
const fn = /* @__PURE__ */ et({});
function kh(e, t) {
  if (hn(e)) {
    const { initial: n, animate: s } = e;
    return {
      initial: n === !1 || Nt(n) ? n : void 0,
      animate: Nt(s) ? s : void 0
    };
  }
  return e.inherit !== !1 ? t : {};
}
function Th(e) {
  const { initial: t, animate: n } = kh(e, xe(fn));
  return Ue(() => ({ initial: t, animate: n }), [ir(t), ir(n)]);
}
function ir(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const _s = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function da(e, t, n) {
  for (const s in t)
    !be(t[s]) && !Uo(s, n) && (e[s] = t[s]);
}
function jh({ transformTemplate: e }, t) {
  return Ue(() => {
    const n = _s();
    return Os(n, t, e), Object.assign({}, n.vars, n.style);
  }, [t]);
}
function Sh(e, t) {
  const n = e.style || {}, s = {};
  return da(s, n, e), Object.assign(s, jh(e, t)), s;
}
function Ph(e, t) {
  const n = {}, s = Sh(e, t);
  return e.drag && e.dragListener !== !1 && (n.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = s, n;
}
const ua = () => ({
  ..._s(),
  attrs: {}
});
function Ah(e, t, n, s) {
  const i = Ue(() => {
    const r = ua();
    return Wo(r, t, Ko(s), e.transformTemplate, e.style), {
      ...r.attrs,
      style: { ...r.style }
    };
  }, [t]);
  if (e.style) {
    const r = {};
    da(r, e.style, e), i.style = { ...r, ...i.style };
  }
  return i;
}
const Ch = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function zs(e) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof e != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    e.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(Ch.indexOf(e) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(e))
    )
  );
}
function Mh(e, t, n, { latestValues: s }, i, r = !1, o) {
  const l = (o ?? zs(e) ? Ah : Ph)(t, s, i, e), d = wh(t, typeof e == "string", r), u = e !== Sr ? { ...d, ...l, ref: n } : {}, { children: f } = t, h = Ue(() => be(f) ? f.get() : f, [f]);
  return Zt(e, {
    ...u,
    children: h
  });
}
function Nh({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, s, i) {
  return {
    latestValues: Eh(n, s, i, e),
    renderState: t()
  };
}
function Eh(e, t, n, s) {
  const i = {}, r = s(e, {});
  for (const h in r)
    i[h] = Ht(r[h]);
  let { initial: o, animate: a } = e;
  const l = hn(e), d = Vo(e);
  t && d && !l && e.inherit !== !1 && (o === void 0 && (o = t.initial), a === void 0 && (a = t.animate));
  let u = n ? n.initial === !1 : !1;
  u = u || o === !1;
  const f = u ? a : o;
  if (f && typeof f != "boolean" && !un(f)) {
    const h = Array.isArray(f) ? f : [f];
    for (let m = 0; m < h.length; m++) {
      const p = Ms(e, h[m]);
      if (p) {
        const { transitionEnd: v, transition: g, ...b } = p;
        for (const P in b) {
          let w = b[P];
          if (Array.isArray(w)) {
            const S = u ? w.length - 1 : 0;
            w = w[S];
          }
          w !== null && (i[P] = w);
        }
        for (const P in v)
          i[P] = v[P];
      }
    }
  }
  return i;
}
const ha = (e) => (t, n) => {
  const s = xe(fn), i = xe(dn), r = () => Nh(e, t, s, i);
  return n ? r() : hs(r);
}, Dh = /* @__PURE__ */ ha({
  scrapeMotionValuesFromProps: Fs,
  createRenderState: _s
}), Rh = /* @__PURE__ */ ha({
  scrapeMotionValuesFromProps: Yo,
  createRenderState: ua
}), Vh = Symbol.for("motionComponentSymbol");
function Lh(e, t, n) {
  const s = we(n);
  ds(() => {
    s.current = n;
  });
  const i = we(null);
  return qt((r) => {
    var a;
    r && ((a = e.onMount) == null || a.call(e, r)), t && (r ? t.mount(r) : t.unmount());
    const o = s.current;
    if (typeof o == "function")
      if (r) {
        const l = o(r);
        typeof l == "function" && (i.current = l);
      } else i.current ? (i.current(), i.current = null) : o(r);
    else o && (o.current = r);
  }, [t]);
}
const fa = et({});
function nt(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function Ih(e, t, n, s, i, r) {
  var w, S;
  const { visualElement: o } = xe(fn), a = xe(aa), l = xe(dn), d = xe(Bs), u = d.reducedMotion, f = d.skipAnimations, h = we(null), m = we(!1);
  s = s || a.renderer, !h.current && s && (h.current = s(e, {
    visualState: t,
    parent: o,
    props: n,
    presenceContext: l,
    blockInitialAnimation: l ? l.initial === !1 : !1,
    reducedMotionConfig: u,
    skipAnimations: f,
    isSVG: r
  }), m.current && h.current && (h.current.manuallyAnimateOnMount = !0));
  const p = h.current, v = xe(fa);
  p && !p.projection && i && (p.type === "html" || p.type === "svg") && Oh(h.current, n, i, v);
  const g = we(!1);
  ds(() => {
    p && g.current && p.update(n, l);
  });
  const b = n[wo], P = we(!!b && !((w = window.MotionHandoffIsComplete) != null && w.call(window, b)) && ((S = window.MotionHasOptimisedAnimation) == null ? void 0 : S.call(window, b)));
  return Rr(() => {
    m.current = !0, p && (g.current = !0, window.MotionIsMounted = !0, p.updateFeatures(), p.scheduleRenderMicrotask(), P.current && p.animationState && p.animationState.animateChanges());
  }), je(() => {
    p && (!P.current && p.animationState && p.animationState.animateChanges(), P.current && (queueMicrotask(() => {
      var T;
      (T = window.MotionHandoffMarkAsComplete) == null || T.call(window, b);
    }), P.current = !1), p.enteringChildren = void 0);
  }), p;
}
function Oh(e, t, n, s) {
  const { layoutId: i, layout: r, drag: o, dragConstraints: a, layoutScroll: l, layoutRoot: d, layoutCrossfade: u } = t;
  e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : ma(e.parent)), e.projection.setOptions({
    layoutId: i,
    layout: r,
    alwaysMeasureLayout: !!o || a && nt(a),
    visualElement: e,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof r == "string" ? r : "both",
    initialPromotionConfig: s,
    crossfade: u,
    layoutScroll: l,
    layoutRoot: d
  });
}
function ma(e) {
  if (e)
    return e.options.allowProjection !== !1 ? e.projection : ma(e.parent);
}
function Pn(e, { forwardMotionProps: t = !1, type: n } = {}, s, i) {
  s && bh(s);
  const r = n ? n === "svg" : zs(e), o = r ? Rh : Dh;
  function a(d, u) {
    let f;
    const h = {
      ...xe(Bs),
      ...d,
      layoutId: Fh(d)
    }, { isStatic: m } = h, p = Th(d), v = o(d, m);
    if (!m && Dr) {
      Bh(h, s);
      const g = _h(h);
      f = g.MeasureLayout, p.visualElement = Ih(e, v, h, i, g.ProjectionNode, r);
    }
    return c.jsxs(fn.Provider, { value: p, children: [f && p.visualElement ? c.jsx(f, { visualElement: p.visualElement, ...h }) : null, Mh(e, d, Lh(v, p.visualElement, u), v, m, t, r)] });
  }
  a.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const l = ls(a);
  return l[Vh] = e, l;
}
function Fh({ layoutId: e }) {
  const t = xe(us).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function Bh(e, t) {
  const n = xe(aa).strict;
  if (process.env.NODE_ENV !== "production" && t && n) {
    const s = "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead.";
    e.ignoreStrict ? ut(!1, s, "lazy-strict-mode") : Le(!1, s, "lazy-strict-mode");
  }
}
function _h(e) {
  const t = la(), { drag: n, layout: s } = t;
  if (!n && !s)
    return {};
  const i = { ...n, ...s };
  return {
    MeasureLayout: n != null && n.isEnabled(e) || s != null && s.isEnabled(e) ? i.MeasureLayout : void 0,
    ProjectionNode: i.ProjectionNode
  };
}
function zh(e, t) {
  if (typeof Proxy > "u")
    return Pn;
  const n = /* @__PURE__ */ new Map(), s = (r, o) => Pn(r, o, e, t), i = (r, o) => (process.env.NODE_ENV !== "production" && ps(!1, "motion() is deprecated. Use motion.create() instead."), s(r, o));
  return new Proxy(i, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (r, o) => o === "create" ? s : (n.has(o) || n.set(o, Pn(o, void 0, e, t)), n.get(o))
  });
}
const $h = (e, t) => t.isSVG ?? zs(e) ? new vu(t) : new mu(t, {
  allowProjection: e !== Sr
});
class Uh extends Ke {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(t) {
    super(t), t.animationState || (t.animationState = Su(t));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    un(t) && (this.unmountControls = t.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(), { animate: n } = this.node.prevProps || {};
    t !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var t;
    this.node.animationState.reset(), (t = this.unmountControls) == null || t.call(this);
  }
}
let Wh = 0;
class Gh extends Ke {
  constructor() {
    super(...arguments), this.id = Wh++;
  }
  update() {
    if (!this.node.presenceContext)
      return;
    const { isPresent: t, onExitComplete: n } = this.node.presenceContext, { isPresent: s } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === s)
      return;
    const i = this.node.animationState.setActive("exit", !t);
    n && !t && i.then(() => {
      n(this.id);
    });
  }
  mount() {
    const { register: t, onExitComplete: n } = this.node.presenceContext || {};
    n && n(this.id), t && (this.unmount = t(this.id));
  }
  unmount() {
  }
}
const Kh = {
  animation: {
    Feature: Uh
  },
  exit: {
    Feature: Gh
  }
};
function Lt(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY
    }
  };
}
const Yh = (e) => (t) => Rs(t) && e(t, Lt(t));
function St(e, t, n, s) {
  return Et(e, t, Yh(n), s);
}
const pa = ({ current: e }) => e ? e.ownerDocument.defaultView : null, rr = (e, t) => Math.abs(e - t);
function Hh(e, t) {
  const n = rr(e.x, t.x), s = rr(e.y, t.y);
  return Math.sqrt(n ** 2 + s ** 2);
}
const or = /* @__PURE__ */ new Set(["auto", "scroll"]);
class ga {
  constructor(t, n, { transformPagePoint: s, contextWindow: i = window, dragSnapToOrigin: r = !1, distanceThreshold: o = 3, element: a } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (m) => {
      this.handleScroll(m.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const m = Cn(this.lastMoveEventInfo, this.history), p = this.startEvent !== null, v = Hh(m.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!p && !v)
        return;
      const { point: g } = m, { timestamp: b } = ge;
      this.history.push({ ...g, timestamp: b });
      const { onStart: P, onMove: w } = this.handlers;
      p || (P && P(this.lastMoveEvent, m), this.startEvent = this.lastMoveEvent), w && w(this.lastMoveEvent, m);
    }, this.handlePointerMove = (m, p) => {
      this.lastMoveEvent = m, this.lastMoveEventInfo = An(p, this.transformPagePoint), te.update(this.updatePoint, !0);
    }, this.handlePointerUp = (m, p) => {
      this.end();
      const { onEnd: v, onSessionEnd: g, resumeAnimation: b } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && b && b(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const P = Cn(m.type === "pointercancel" ? this.lastMoveEventInfo : An(p, this.transformPagePoint), this.history);
      this.startEvent && v && v(m, P), g && g(m, P);
    }, !Rs(t))
      return;
    this.dragSnapToOrigin = r, this.handlers = n, this.transformPagePoint = s, this.distanceThreshold = o, this.contextWindow = i || window;
    const l = Lt(t), d = An(l, this.transformPagePoint), { point: u } = d, { timestamp: f } = ge;
    this.history = [{ ...u, timestamp: f }];
    const { onSessionStart: h } = n;
    h && h(t, Cn(d, this.history)), this.removeListeners = Dt(St(this.contextWindow, "pointermove", this.handlePointerMove), St(this.contextWindow, "pointerup", this.handlePointerUp), St(this.contextWindow, "pointercancel", this.handlePointerUp)), a && this.startScrollTracking(a);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(t) {
    let n = t.parentElement;
    for (; n; ) {
      const s = getComputedStyle(n);
      (or.has(s.overflowX) || or.has(s.overflowY)) && this.scrollPositions.set(n, {
        x: n.scrollLeft,
        y: n.scrollTop
      }), n = n.parentElement;
    }
    this.scrollPositions.set(window, {
      x: window.scrollX,
      y: window.scrollY
    }), window.addEventListener("scroll", this.onElementScroll, {
      capture: !0
    }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
      window.removeEventListener("scroll", this.onElementScroll, {
        capture: !0
      }), window.removeEventListener("scroll", this.onWindowScroll);
    };
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(t) {
    const n = this.scrollPositions.get(t);
    if (!n)
      return;
    const s = t === window, i = s ? { x: window.scrollX, y: window.scrollY } : {
      x: t.scrollLeft,
      y: t.scrollTop
    }, r = { x: i.x - n.x, y: i.y - n.y };
    r.x === 0 && r.y === 0 || (s ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += r.x, this.lastMoveEventInfo.point.y += r.y) : this.history.length > 0 && (this.history[0].x -= r.x, this.history[0].y -= r.y), this.scrollPositions.set(t, i), te.update(this.updatePoint, !0));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), We(this.updatePoint);
  }
}
function An(e, t) {
  return t ? { point: t(e.point) } : e;
}
function ar(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function Cn({ point: e }, t) {
  return {
    point: e,
    delta: ar(e, xa(t)),
    offset: ar(e, Xh(t)),
    velocity: qh(t, 0.1)
  };
}
function Xh(e) {
  return e[0];
}
function xa(e) {
  return e[e.length - 1];
}
function qh(e, t) {
  if (e.length < 2)
    return { x: 0, y: 0 };
  let n = e.length - 1, s = null;
  const i = xa(e);
  for (; n >= 0 && (s = e[n], !(i.timestamp - s.timestamp > /* @__PURE__ */ Pe(t))); )
    n--;
  if (!s)
    return { x: 0, y: 0 };
  s === e[0] && e.length > 2 && i.timestamp - s.timestamp > /* @__PURE__ */ Pe(t) * 2 && (s = e[1]);
  const r = /* @__PURE__ */ Te(i.timestamp - s.timestamp);
  if (r === 0)
    return { x: 0, y: 0 };
  const o = {
    x: (i.x - s.x) / r,
    y: (i.y - s.y) / r
  };
  return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o;
}
function Zh(e, { min: t, max: n }, s) {
  return t !== void 0 && e < t ? e = s ? re(t, e, s.min) : Math.max(e, t) : n !== void 0 && e > n && (e = s ? re(n, e, s.max) : Math.min(e, n)), e;
}
function lr(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
  };
}
function Jh(e, { top: t, left: n, bottom: s, right: i }) {
  return {
    x: lr(e.x, n, i),
    y: lr(e.y, t, s)
  };
}
function cr(e, t) {
  let n = t.min - e.min, s = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([n, s] = [s, n]), { min: n, max: s };
}
function Qh(e, t) {
  return {
    x: cr(e.x, t.x),
    y: cr(e.y, t.y)
  };
}
function ef(e, t) {
  let n = 0.5;
  const s = ve(e), i = ve(t);
  return i > s ? n = /* @__PURE__ */ At(t.min, t.max - s, e.min) : s > i && (n = /* @__PURE__ */ At(e.min, e.max - i, t.min)), Re(0, 1, n);
}
function tf(e, t) {
  const n = {};
  return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n;
}
const ss = 0.35;
function nf(e = ss) {
  return e === !1 ? e = 0 : e === !0 && (e = ss), {
    x: dr(e, "left", "right"),
    y: dr(e, "top", "bottom")
  };
}
function dr(e, t, n) {
  return {
    min: ur(e, t),
    max: ur(e, n)
  };
}
function ur(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const sf = /* @__PURE__ */ new WeakMap();
class rf {
  constructor(t) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = he(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t;
  }
  start(t, { snapToCursor: n = !1, distanceThreshold: s } = {}) {
    const { presenceContext: i } = this.visualElement;
    if (i && i.isPresent === !1)
      return;
    const r = (f) => {
      n && this.snapToCursor(Lt(f).point), this.stopAnimation();
    }, o = (f, h) => {
      const { drag: m, dragPropagation: p, onDragStart: v } = this.getProps();
      if (m && !p && (this.openDragLock && this.openDragLock(), this.openDragLock = Rd(m), !this.openDragLock))
        return;
      this.latestPointerEvent = f, this.latestPanInfo = h, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Ne((b) => {
        let P = this.getAxisMotionValue(b).get() || 0;
        if (De.test(P)) {
          const { projection: w } = this.visualElement;
          if (w && w.layout) {
            const S = w.layout.layoutBox[b];
            S && (P = ve(S) * (parseFloat(P) / 100));
          }
        }
        this.originPoint[b] = P;
      }), v && te.update(() => v(f, h), !1, !0), Hn(this.visualElement, "transform");
      const { animationState: g } = this.visualElement;
      g && g.setActive("whileDrag", !0);
    }, a = (f, h) => {
      this.latestPointerEvent = f, this.latestPanInfo = h;
      const { dragPropagation: m, dragDirectionLock: p, onDirectionLock: v, onDrag: g } = this.getProps();
      if (!m && !this.openDragLock)
        return;
      const { offset: b } = h;
      if (p && this.currentDirection === null) {
        this.currentDirection = af(b), this.currentDirection !== null && v && v(this.currentDirection);
        return;
      }
      this.updateAxis("x", h.point, b), this.updateAxis("y", h.point, b), this.visualElement.render(), g && te.update(() => g(f, h), !1, !0);
    }, l = (f, h) => {
      this.latestPointerEvent = f, this.latestPanInfo = h, this.stop(f, h), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, d = () => {
      const { dragSnapToOrigin: f } = this.getProps();
      (f || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: u } = this.getProps();
    this.panSession = new ga(t, {
      onSessionStart: r,
      onStart: o,
      onMove: a,
      onSessionEnd: l,
      resumeAnimation: d
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: u,
      distanceThreshold: s,
      contextWindow: pa(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(t, n) {
    const s = t || this.latestPointerEvent, i = n || this.latestPanInfo, r = this.isDragging;
    if (this.cancel(), !r || !i || !s)
      return;
    const { velocity: o } = i;
    this.startAnimation(o);
    const { onDragEnd: a } = this.getProps();
    a && te.postRender(() => a(s, i));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: n } = this.visualElement;
    t && (t.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: s } = this.getProps();
    !s && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   * @internal
   */
  endPanSession() {
    this.panSession && this.panSession.end(), this.panSession = void 0;
  }
  updateAxis(t, n, s) {
    const { drag: i } = this.getProps();
    if (!s || !_t(t, i, this.currentDirection))
      return;
    const r = this.getAxisMotionValue(t);
    let o = this.originPoint[t] + s[t];
    this.constraints && this.constraints[t] && (o = Zh(o, this.constraints[t], this.elastic[t])), r.set(o);
  }
  resolveConstraints() {
    var r;
    const { dragConstraints: t, dragElastic: n } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (r = this.visualElement.projection) == null ? void 0 : r.layout, i = this.constraints;
    t && nt(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && s ? this.constraints = Jh(s.layoutBox, t) : this.constraints = !1, this.elastic = nf(n), i !== this.constraints && !nt(t) && s && this.constraints && !this.hasMutatedConstraints && Ne((o) => {
      this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = tf(s.layoutBox[o], this.constraints[o]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !nt(t))
      return !1;
    const s = t.current;
    Le(s !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: i } = this.visualElement;
    if (!i || !i.layout)
      return !1;
    const r = lu(s, i.root, this.visualElement.getTransformPagePoint());
    let o = Qh(i.layout.layoutBox, r);
    if (n) {
      const a = n(ru(o));
      this.hasMutatedConstraints = !!a, a && (o = Fo(a));
    }
    return o;
  }
  startAnimation(t) {
    const { drag: n, dragMomentum: s, dragElastic: i, dragTransition: r, dragSnapToOrigin: o, onDragTransitionEnd: a } = this.getProps(), l = this.constraints || {}, d = Ne((u) => {
      if (!_t(u, n, this.currentDirection))
        return;
      let f = l && l[u] || {};
      o && (f = { min: 0, max: 0 });
      const h = i ? 200 : 1e6, m = i ? 40 : 1e7, p = {
        type: "inertia",
        velocity: s ? t[u] : 0,
        bounceStiffness: h,
        bounceDamping: m,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...r,
        ...f
      };
      return this.startAxisValueAnimation(u, p);
    });
    return Promise.all(d).then(a);
  }
  startAxisValueAnimation(t, n) {
    const s = this.getAxisMotionValue(t);
    return Hn(this.visualElement, t), s.start(Cs(t, s, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    Ne((t) => this.getAxisMotionValue(t).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(t) {
    const n = `_drag${t.toUpperCase()}`, s = this.visualElement.getProps(), i = s[n];
    return i || this.visualElement.getValue(t, (s.initial ? s.initial[t] : void 0) || 0);
  }
  snapToCursor(t) {
    Ne((n) => {
      const { drag: s } = this.getProps();
      if (!_t(n, s, this.currentDirection))
        return;
      const { projection: i } = this.visualElement, r = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: o, max: a } = i.layout.layoutBox[n], l = r.get() || 0;
        r.set(t[n] - re(o, a, 0.5) + l);
      }
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: t, dragConstraints: n } = this.getProps(), { projection: s } = this.visualElement;
    if (!nt(n) || !s || !this.constraints)
      return;
    this.stopAnimation();
    const i = { x: 0, y: 0 };
    Ne((o) => {
      const a = this.getAxisMotionValue(o);
      if (a && this.constraints !== !1) {
        const l = a.get();
        i[o] = ef({ min: l, max: l }, this.constraints[o]);
      }
    });
    const { transformTemplate: r } = this.visualElement.getProps();
    this.visualElement.current.style.transform = r ? r({}, "") : "none", s.root && s.root.updateScroll(), s.updateLayout(), this.constraints = !1, this.resolveConstraints(), Ne((o) => {
      if (!_t(o, t, null))
        return;
      const a = this.getAxisMotionValue(o), { min: l, max: d } = this.constraints[o];
      a.set(re(l, d, i[o]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    sf.set(this.visualElement, this);
    const t = this.visualElement.current, n = St(t, "pointerdown", (d) => {
      const { drag: u, dragListener: f = !0 } = this.getProps(), h = d.target, m = h !== t && Bd(h);
      u && f && !m && this.start(d);
    });
    let s;
    const i = () => {
      const { dragConstraints: d } = this.getProps();
      nt(d) && d.current && (this.constraints = this.resolveRefConstraints(), s || (s = of(t, d.current, () => this.scalePositionWithinConstraints())));
    }, { projection: r } = this.visualElement, o = r.addEventListener("measure", i);
    r && !r.layout && (r.root && r.root.updateScroll(), r.updateLayout()), te.read(i);
    const a = Et(window, "resize", () => this.scalePositionWithinConstraints()), l = r.addEventListener("didUpdate", (({ delta: d, hasLayoutChanged: u }) => {
      this.isDragging && u && (Ne((f) => {
        const h = this.getAxisMotionValue(f);
        h && (this.originPoint[f] += d[f].translate, h.set(h.get() + d[f].translate));
      }), this.visualElement.render());
    }));
    return () => {
      a(), n(), o(), l && l(), s && s();
    };
  }
  getProps() {
    const t = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: s = !1, dragPropagation: i = !1, dragConstraints: r = !1, dragElastic: o = ss, dragMomentum: a = !0 } = t;
    return {
      ...t,
      drag: n,
      dragDirectionLock: s,
      dragPropagation: i,
      dragConstraints: r,
      dragElastic: o,
      dragMomentum: a
    };
  }
}
function hr(e) {
  let t = !0;
  return () => {
    if (t) {
      t = !1;
      return;
    }
    e();
  };
}
function of(e, t, n) {
  const s = yi(e, hr(n)), i = yi(t, hr(n));
  return () => {
    s(), i();
  };
}
function _t(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function af(e, t = 10) {
  let n = null;
  return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
}
class lf extends Ke {
  constructor(t) {
    super(t), this.removeGroupControls = Se, this.removeListeners = Se, this.controls = new rf(t);
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Se;
  }
  update() {
    const { dragControls: t } = this.node.getProps(), { dragControls: n } = this.node.prevProps || {};
    t !== n && (this.removeGroupControls(), t && (this.removeGroupControls = t.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Mn = (e) => (t, n) => {
  e && te.update(() => e(t, n), !1, !0);
};
class cf extends Ke {
  constructor() {
    super(...arguments), this.removePointerDownListener = Se;
  }
  onPointerDown(t) {
    this.session = new ga(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: pa(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: t, onPanStart: n, onPan: s, onPanEnd: i } = this.node.getProps();
    return {
      onSessionStart: Mn(t),
      onStart: Mn(n),
      onMove: Mn(s),
      onEnd: (r, o) => {
        delete this.session, i && te.postRender(() => i(r, o));
      }
    };
  }
  mount() {
    this.removePointerDownListener = St(this.node.current, "pointerdown", (t) => this.onPointerDown(t));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let Nn = !1;
class df extends Oa {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: s, layoutId: i } = this.props, { projection: r } = t;
    r && (n.group && n.group.add(r), s && s.register && i && s.register(r), Nn && r.root.didUpdate(), r.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), r.setOptions({
      ...r.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Xt.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(t) {
    const { layoutDependency: n, visualElement: s, drag: i, isPresent: r } = this.props, { projection: o } = s;
    return o && (o.isPresent = r, t.layoutDependency !== n && o.setOptions({
      ...o.options,
      layoutDependency: n
    }), Nn = !0, i || t.layoutDependency !== n || n === void 0 || t.isPresent !== r ? o.willUpdate() : this.safeToRemove(), t.isPresent !== r && (r ? o.promote() : o.relegate() || te.postRender(() => {
      const a = o.getStack();
      (!a || !a.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t && (t.root.didUpdate(), Ds.postRender(() => {
      !t.currentAnimation && t.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: s } = this.props, { projection: i } = t;
    Nn = !0, i && (i.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(i), s && s.deregister && s.deregister(i));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function ba(e) {
  const [t, n] = oa(), s = xe(us);
  return c.jsx(df, { ...e, layoutGroup: s, switchLayoutGroup: xe(fa), isPresent: t, safeToRemove: n });
}
const uf = {
  pan: {
    Feature: cf
  },
  drag: {
    Feature: lf,
    ProjectionNode: ra,
    MeasureLayout: ba
  }
};
function fr(e, t, n) {
  const { props: s } = e;
  e.animationState && s.whileHover && e.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n, r = s[i];
  r && te.postRender(() => r(t, Lt(t)));
}
class hf extends Ke {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = Ld(t, (n, s) => (fr(this.node, s, "Start"), (i) => fr(this.node, i, "End"))));
  }
  unmount() {
  }
}
class ff extends Ke {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = !0;
    }
    !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = Dt(Et(this.node.current, "focus", () => this.onFocus()), Et(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function mr(e, t, n) {
  const { props: s } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled)
    return;
  e.animationState && s.whileTap && e.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n), r = s[i];
  r && te.postRender(() => r(t, Lt(t)));
}
class mf extends Ke {
  mount() {
    const { current: t } = this.node;
    if (!t)
      return;
    const { globalTapTarget: n, propagate: s } = this.node.props;
    this.unmount = zd(t, (i, r) => (mr(this.node, r, "Start"), (o, { success: a }) => mr(this.node, o, a ? "End" : "Cancel")), {
      useGlobalTarget: n,
      stopPropagation: (s == null ? void 0 : s.tap) === !1
    });
  }
  unmount() {
  }
}
const is = /* @__PURE__ */ new WeakMap(), En = /* @__PURE__ */ new WeakMap(), pf = (e) => {
  const t = is.get(e.target);
  t && t(e);
}, gf = (e) => {
  e.forEach(pf);
};
function xf({ root: e, ...t }) {
  const n = e || document;
  En.has(n) || En.set(n, {});
  const s = En.get(n), i = JSON.stringify(t);
  return s[i] || (s[i] = new IntersectionObserver(gf, { root: e, ...t })), s[i];
}
function bf(e, t, n) {
  const s = xf(t);
  return is.set(e, n), s.observe(e), () => {
    is.delete(e), s.unobserve(e);
  };
}
const yf = {
  some: 0,
  all: 1
};
class vf extends Ke {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(), { root: n, margin: s, amount: i = "some", once: r } = t, o = {
      root: n ? n.current : void 0,
      rootMargin: s,
      threshold: typeof i == "number" ? i : yf[i]
    }, a = (l) => {
      const { isIntersecting: d } = l;
      if (this.isInView === d || (this.isInView = d, r && !d && this.hasEnteredView))
        return;
      d && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", d);
      const { onViewportEnter: u, onViewportLeave: f } = this.node.getProps(), h = d ? u : f;
      h && h(l);
    };
    return bf(this.node.current, o, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(wf(t, n)) && this.startObserver();
  }
  unmount() {
  }
}
function wf({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const kf = {
  inView: {
    Feature: vf
  },
  tap: {
    Feature: mf
  },
  focus: {
    Feature: ff
  },
  hover: {
    Feature: hf
  }
}, Tf = {
  layout: {
    ProjectionNode: ra,
    MeasureLayout: ba
  }
}, jf = {
  ...Kh,
  ...kf,
  ...uf,
  ...Tf
}, Ee = /* @__PURE__ */ zh(jf, $h);
function ya(e) {
  var t, n, s = "";
  if (typeof e == "string" || typeof e == "number") s += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (n = ya(e[t])) && (s && (s += " "), s += n);
  } else for (n in e) e[n] && (s && (s += " "), s += n);
  return s;
}
function Sf() {
  for (var e, t, n = 0, s = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = ya(e)) && (s && (s += " "), s += t);
  return s;
}
const Pf = (e, t) => {
  const n = new Array(e.length + t.length);
  for (let s = 0; s < e.length; s++)
    n[s] = e[s];
  for (let s = 0; s < t.length; s++)
    n[e.length + s] = t[s];
  return n;
}, Af = (e, t) => ({
  classGroupId: e,
  validator: t
}), va = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
  nextPart: e,
  validators: t,
  classGroupId: n
}), ln = "-", pr = [], Cf = "arbitrary..", Mf = (e) => {
  const t = Ef(e), {
    conflictingClassGroups: n,
    conflictingClassGroupModifiers: s
  } = e;
  return {
    getClassGroupId: (o) => {
      if (o.startsWith("[") && o.endsWith("]"))
        return Nf(o);
      const a = o.split(ln), l = a[0] === "" && a.length > 1 ? 1 : 0;
      return wa(a, l, t);
    },
    getConflictingClassGroupIds: (o, a) => {
      if (a) {
        const l = s[o], d = n[o];
        return l ? d ? Pf(d, l) : l : d || pr;
      }
      return n[o] || pr;
    }
  };
}, wa = (e, t, n) => {
  if (e.length - t === 0)
    return n.classGroupId;
  const i = e[t], r = n.nextPart.get(i);
  if (r) {
    const d = wa(e, t + 1, r);
    if (d) return d;
  }
  const o = n.validators;
  if (o === null)
    return;
  const a = t === 0 ? e.join(ln) : e.slice(t).join(ln), l = o.length;
  for (let d = 0; d < l; d++) {
    const u = o[d];
    if (u.validator(a))
      return u.classGroupId;
  }
}, Nf = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), n = t.indexOf(":"), s = t.slice(0, n);
  return s ? Cf + s : void 0;
})(), Ef = (e) => {
  const {
    theme: t,
    classGroups: n
  } = e;
  return Df(n, t);
}, Df = (e, t) => {
  const n = va();
  for (const s in e) {
    const i = e[s];
    $s(i, n, s, t);
  }
  return n;
}, $s = (e, t, n, s) => {
  const i = e.length;
  for (let r = 0; r < i; r++) {
    const o = e[r];
    Rf(o, t, n, s);
  }
}, Rf = (e, t, n, s) => {
  if (typeof e == "string") {
    Vf(e, t, n);
    return;
  }
  if (typeof e == "function") {
    Lf(e, t, n, s);
    return;
  }
  If(e, t, n, s);
}, Vf = (e, t, n) => {
  const s = e === "" ? t : ka(t, e);
  s.classGroupId = n;
}, Lf = (e, t, n, s) => {
  if (Of(e)) {
    $s(e(s), t, n, s);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(Af(n, e));
}, If = (e, t, n, s) => {
  const i = Object.entries(e), r = i.length;
  for (let o = 0; o < r; o++) {
    const [a, l] = i[o];
    $s(l, ka(t, a), n, s);
  }
}, ka = (e, t) => {
  let n = e;
  const s = t.split(ln), i = s.length;
  for (let r = 0; r < i; r++) {
    const o = s[r];
    let a = n.nextPart.get(o);
    a || (a = va(), n.nextPart.set(o, a)), n = a;
  }
  return n;
}, Of = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Ff = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, n = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null);
  const i = (r, o) => {
    n[r] = o, t++, t > e && (t = 0, s = n, n = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(r) {
      let o = n[r];
      if (o !== void 0)
        return o;
      if ((o = s[r]) !== void 0)
        return i(r, o), o;
    },
    set(r, o) {
      r in n ? n[r] = o : i(r, o);
    }
  };
}, rs = "!", gr = ":", Bf = [], xr = (e, t, n, s, i) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: n,
  maybePostfixModifierPosition: s,
  isExternal: i
}), _f = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: n
  } = e;
  let s = (i) => {
    const r = [];
    let o = 0, a = 0, l = 0, d;
    const u = i.length;
    for (let v = 0; v < u; v++) {
      const g = i[v];
      if (o === 0 && a === 0) {
        if (g === gr) {
          r.push(i.slice(l, v)), l = v + 1;
          continue;
        }
        if (g === "/") {
          d = v;
          continue;
        }
      }
      g === "[" ? o++ : g === "]" ? o-- : g === "(" ? a++ : g === ")" && a--;
    }
    const f = r.length === 0 ? i : i.slice(l);
    let h = f, m = !1;
    f.endsWith(rs) ? (h = f.slice(0, -1), m = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      f.startsWith(rs) && (h = f.slice(1), m = !0)
    );
    const p = d && d > l ? d - l : void 0;
    return xr(r, m, h, p);
  };
  if (t) {
    const i = t + gr, r = s;
    s = (o) => o.startsWith(i) ? r(o.slice(i.length)) : xr(Bf, !1, o, void 0, !0);
  }
  if (n) {
    const i = s;
    s = (r) => n({
      className: r,
      parseClassName: i
    });
  }
  return s;
}, zf = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((n, s) => {
    t.set(n, 1e6 + s);
  }), (n) => {
    const s = [];
    let i = [];
    for (let r = 0; r < n.length; r++) {
      const o = n[r], a = o[0] === "[", l = t.has(o);
      a || l ? (i.length > 0 && (i.sort(), s.push(...i), i = []), s.push(o)) : i.push(o);
    }
    return i.length > 0 && (i.sort(), s.push(...i)), s;
  };
}, $f = (e) => ({
  cache: Ff(e.cacheSize),
  parseClassName: _f(e),
  sortModifiers: zf(e),
  ...Mf(e)
}), Uf = /\s+/, Wf = (e, t) => {
  const {
    parseClassName: n,
    getClassGroupId: s,
    getConflictingClassGroupIds: i,
    sortModifiers: r
  } = t, o = [], a = e.trim().split(Uf);
  let l = "";
  for (let d = a.length - 1; d >= 0; d -= 1) {
    const u = a[d], {
      isExternal: f,
      modifiers: h,
      hasImportantModifier: m,
      baseClassName: p,
      maybePostfixModifierPosition: v
    } = n(u);
    if (f) {
      l = u + (l.length > 0 ? " " + l : l);
      continue;
    }
    let g = !!v, b = s(g ? p.substring(0, v) : p);
    if (!b) {
      if (!g) {
        l = u + (l.length > 0 ? " " + l : l);
        continue;
      }
      if (b = s(p), !b) {
        l = u + (l.length > 0 ? " " + l : l);
        continue;
      }
      g = !1;
    }
    const P = h.length === 0 ? "" : h.length === 1 ? h[0] : r(h).join(":"), w = m ? P + rs : P, S = w + b;
    if (o.indexOf(S) > -1)
      continue;
    o.push(S);
    const T = i(b, g);
    for (let L = 0; L < T.length; ++L) {
      const F = T[L];
      o.push(w + F);
    }
    l = u + (l.length > 0 ? " " + l : l);
  }
  return l;
}, Gf = (...e) => {
  let t = 0, n, s, i = "";
  for (; t < e.length; )
    (n = e[t++]) && (s = Ta(n)) && (i && (i += " "), i += s);
  return i;
}, Ta = (e) => {
  if (typeof e == "string")
    return e;
  let t, n = "";
  for (let s = 0; s < e.length; s++)
    e[s] && (t = Ta(e[s])) && (n && (n += " "), n += t);
  return n;
}, Kf = (e, ...t) => {
  let n, s, i, r;
  const o = (l) => {
    const d = t.reduce((u, f) => f(u), e());
    return n = $f(d), s = n.cache.get, i = n.cache.set, r = a, a(l);
  }, a = (l) => {
    const d = s(l);
    if (d)
      return d;
    const u = Wf(l, n);
    return i(l, u), u;
  };
  return r = o, (...l) => r(Gf(...l));
}, Yf = [], ue = (e) => {
  const t = (n) => n[e] || Yf;
  return t.isThemeGetter = !0, t;
}, ja = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Sa = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Hf = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Xf = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, qf = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Zf = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Jf = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Qf = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Fe = (e) => Hf.test(e), z = (e) => !!e && !Number.isNaN(Number(e)), Be = (e) => !!e && Number.isInteger(Number(e)), Dn = (e) => e.endsWith("%") && z(e.slice(0, -1)), Ve = (e) => Xf.test(e), Pa = () => !0, em = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  qf.test(e) && !Zf.test(e)
), Us = () => !1, tm = (e) => Jf.test(e), nm = (e) => Qf.test(e), sm = (e) => !N(e) && !D(e), im = (e) => Ye(e, Ma, Us), N = (e) => ja.test(e), Xe = (e) => Ye(e, Na, em), br = (e) => Ye(e, hm, z), rm = (e) => Ye(e, Da, Pa), om = (e) => Ye(e, Ea, Us), yr = (e) => Ye(e, Aa, Us), am = (e) => Ye(e, Ca, nm), zt = (e) => Ye(e, Ra, tm), D = (e) => Sa.test(e), yt = (e) => tt(e, Na), lm = (e) => tt(e, Ea), vr = (e) => tt(e, Aa), cm = (e) => tt(e, Ma), dm = (e) => tt(e, Ca), $t = (e) => tt(e, Ra, !0), um = (e) => tt(e, Da, !0), Ye = (e, t, n) => {
  const s = ja.exec(e);
  return s ? s[1] ? t(s[1]) : n(s[2]) : !1;
}, tt = (e, t, n = !1) => {
  const s = Sa.exec(e);
  return s ? s[1] ? t(s[1]) : n : !1;
}, Aa = (e) => e === "position" || e === "percentage", Ca = (e) => e === "image" || e === "url", Ma = (e) => e === "length" || e === "size" || e === "bg-size", Na = (e) => e === "length", hm = (e) => e === "number", Ea = (e) => e === "family-name", Da = (e) => e === "number" || e === "weight", Ra = (e) => e === "shadow", fm = () => {
  const e = ue("color"), t = ue("font"), n = ue("text"), s = ue("font-weight"), i = ue("tracking"), r = ue("leading"), o = ue("breakpoint"), a = ue("container"), l = ue("spacing"), d = ue("radius"), u = ue("shadow"), f = ue("inset-shadow"), h = ue("text-shadow"), m = ue("drop-shadow"), p = ue("blur"), v = ue("perspective"), g = ue("aspect"), b = ue("ease"), P = ue("animate"), w = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], S = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], T = () => [...S(), D, N], L = () => ["auto", "hidden", "clip", "visible", "scroll"], F = () => ["auto", "contain", "none"], y = () => [D, N, l], M = () => [Fe, "full", "auto", ...y()], U = () => [Be, "none", "subgrid", D, N], I = () => ["auto", {
    span: ["full", Be, D, N]
  }, Be, D, N], Q = () => [Be, "auto", D, N], ce = () => ["auto", "min", "max", "fr", D, N], pe = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], K = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], X = () => ["auto", ...y()], B = () => [Fe, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...y()], Z = () => [Fe, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...y()], J = () => [Fe, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...y()], A = () => [e, D, N], x = () => [...S(), vr, yr, {
    position: [D, N]
  }], R = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], $ = () => ["auto", "cover", "contain", cm, im, {
    size: [D, N]
  }], W = () => [Dn, yt, Xe], q = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    d,
    D,
    N
  ], ne = () => ["", z, yt, Xe], k = () => ["solid", "dashed", "dotted", "double"], O = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], j = () => [z, Dn, vr, yr], _ = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    p,
    D,
    N
  ], C = () => ["none", z, D, N], V = () => ["none", z, D, N], Y = () => [z, D, N], oe = () => [Fe, "full", ...y()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Ve],
      breakpoint: [Ve],
      color: [Pa],
      container: [Ve],
      "drop-shadow": [Ve],
      ease: ["in", "out", "in-out"],
      font: [sm],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Ve],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Ve],
      shadow: [Ve],
      spacing: ["px", z],
      text: [Ve],
      "text-shadow": [Ve],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", Fe, N, D, g]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [z, N, D, a]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": w()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": w()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: T()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: L()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": L()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": L()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: F()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": F()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": F()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: M()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": M()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": M()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": M(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: M()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": M(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: M()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": M()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": M()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: M()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: M()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: M()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: M()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [Be, "auto", D, N]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Fe, "full", "auto", a, ...y()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [z, Fe, "auto", "initial", "none", N]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", z, D, N]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", z, D, N]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Be, "first", "last", "none", D, N]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": U()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: I()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": Q()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": Q()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": U()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: I()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": Q()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": Q()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ce()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ce()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: y()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": y()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": y()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...pe(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...K(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...K()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...pe()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...K(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...K(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": pe()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...K(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...K()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: y()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: y()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: y()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: y()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: y()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: y()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: y()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: y()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: y()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: y()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: y()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: X()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: X()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: X()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: X()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: X()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: X()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: X()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: X()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: X()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: X()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: X()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": y()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": y()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: B()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/width
       */
      "inline-size": [{
        inline: ["auto", ...Z()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...Z()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-inline-size": [{
        "max-inline": ["none", ...Z()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/height
       */
      "block-size": [{
        block: ["auto", ...J()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-block-size": [{
        "min-block": ["auto", ...J()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-block-size": [{
        "max-block": ["none", ...J()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [a, "screen", ...B()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          a,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...B()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          a,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [o]
          },
          ...B()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...B()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...B()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", ...B()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", n, yt, Xe]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [s, um, rm]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Dn, N]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [lm, om, t]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [N]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [i, D, N]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [z, "none", D, br]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          r,
          ...y()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", D, N]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", D, N]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: A()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: A()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...k(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [z, "from-font", "auto", D, Xe]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: A()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [z, "auto", D, N]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: y()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", D, N]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", D, N]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: x()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: R()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: $()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Be, D, N],
          radial: ["", D, N],
          conic: [Be, D, N]
        }, dm, am]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: A()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: W()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: W()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: W()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: A()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: A()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: A()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: q()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": q()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": q()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": q()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": q()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": q()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": q()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": q()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": q()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": q()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": q()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": q()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": q()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": q()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": q()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: ne()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": ne()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": ne()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": ne()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": ne()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": ne()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": ne()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": ne()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": ne()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": ne()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": ne()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": ne()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": ne()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...k(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...k(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: A()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": A()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": A()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": A()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": A()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": A()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": A()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": A()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": A()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": A()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": A()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: A()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...k(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [z, D, N]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", z, yt, Xe]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: A()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          u,
          $t,
          zt
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: A()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", f, $t, zt]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": A()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: ne()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: A()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [z, Xe]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": A()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": ne()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": A()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", h, $t, zt]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": A()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [z, D, N]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...O(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": O()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [z]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": j()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": j()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": A()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": A()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": j()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": j()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": A()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": A()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": j()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": j()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": A()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": A()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": j()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": j()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": A()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": A()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": j()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": j()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": A()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": A()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": j()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": j()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": A()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": A()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": j()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": j()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": A()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": A()
      }],
      "mask-image-radial": [{
        "mask-radial": [D, N]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": j()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": j()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": A()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": A()
      }],
      "mask-image-radial-shape": [{
        "mask-radial": ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": S()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [z]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": j()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": j()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": A()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": A()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: x()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: R()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: $()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", D, N]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          D,
          N
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: _()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [z, D, N]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [z, D, N]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          m,
          $t,
          zt
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": A()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", z, D, N]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [z, D, N]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", z, D, N]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [z, D, N]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", z, D, N]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          D,
          N
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": _()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [z, D, N]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [z, D, N]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", z, D, N]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [z, D, N]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", z, D, N]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [z, D, N]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [z, D, N]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", z, D, N]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": y()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": y()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": y()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", D, N]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [z, "initial", D, N]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", b, D, N]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [z, D, N]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", P, D, N]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [v, D, N]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": T()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: C()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": C()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": C()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": C()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: V()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": V()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": V()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": V()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: Y()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": Y()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": Y()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [D, N, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: T()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: oe()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": oe()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": oe()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": oe()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: A()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: A()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", D, N]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": y()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": y()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": y()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": y()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": y()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": y()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": y()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": y()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": y()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": y()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": y()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": y()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": y()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": y()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": y()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": y()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": y()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": y()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": y()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": y()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": y()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": y()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", D, N]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...A()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [z, yt, Xe, br]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...A()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    },
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, mm = /* @__PURE__ */ Kf(fm);
function ie(...e) {
  return mm(Sf(e));
}
const os = ({
  videoUrl: e,
  thumbnail: t,
  isPlaying: n,
  currentTime: s,
  className: i,
  isScrubbing: r = !1,
  style: o
}) => {
  const a = we(null);
  return je(() => {
    a.current && (n ? a.current.play().catch(() => {
    }) : a.current.pause());
  }, [n]), je(() => {
    if (!a.current) return;
    const l = s / 24;
    Math.abs(a.current.currentTime - l) > 0.1 && (a.current.currentTime = l);
  }, [s]), e ? /* @__PURE__ */ c.jsx(
    "video",
    {
      ref: a,
      src: e,
      poster: t,
      controls: !1,
      playsInline: !0,
      className: ie(
        "w-full h-full object-contain transition-all duration-75 select-none",
        r ? "brightness-125 contrast-110" : "",
        i
      ),
      style: o
    }
  ) : /* @__PURE__ */ c.jsx(
    "img",
    {
      src: t,
      draggable: !1,
      className: ie(
        "w-full h-full object-contain transition-all duration-75 select-none",
        r ? "brightness-125 contrast-110" : "",
        i
      ),
      alt: "Video Thumbnail",
      referrerPolicy: "no-referrer",
      style: o
    }
  );
}, pm = ({ progress: e, label: t }) => {
  const n = Ge(), s = t ?? n("player.loadingMedia");
  return /* @__PURE__ */ c.jsxs(
    Ee.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: "absolute inset-0 bg-black/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center",
      children: [
        /* @__PURE__ */ c.jsx("div", { className: "w-48 h-1 bg-matchbox-border rounded-full overflow-hidden mb-4", children: /* @__PURE__ */ c.jsx(
          Ee.div,
          {
            className: "h-full bg-matchbox-accent",
            initial: { width: 0 },
            animate: { width: `${e}%` }
          }
        ) }),
        /* @__PURE__ */ c.jsxs("span", { className: "text-2xl font-mono font-bold text-matchbox-accent", children: [
          Math.round(e),
          "%"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim mt-2 uppercase tracking-widest", children: s })
      ]
    }
  );
}, wr = ({
  title: e,
  versionName: t,
  thumbnail: n,
  videoUrl: s,
  width: i,
  borderColor: r,
  isLoading: o,
  loadingProgress: a,
  isDraggingOver: l,
  onDrop: d,
  onDragOver: u,
  onDragLeave: f,
  align: h = "left",
  localSplitFrame: m,
  onContextMenu: p,
  onMouseDown: v,
  onMouseMove: g,
  onMouseUp: b,
  children: P,
  isPlaying: w = !1,
  currentTime: S = 0
}) => {
  const T = m !== null;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      className: ie(
        "relative bg-black flex items-center justify-center overflow-hidden transition-all duration-200",
        h === "left" ? "border-r border-matchbox-border" : "",
        o ? "opacity-50" : "",
        l ? "bg-matchbox-accent/20 ring-2 ring-inset ring-matchbox-accent" : ""
      ),
      style: { width: i },
      onDrop: d,
      onDragOver: u,
      onDragLeave: f,
      onContextMenu: p,
      onMouseDown: v,
      onMouseMove: g,
      onMouseUp: b,
      children: [
        /* @__PURE__ */ c.jsxs("div", { className: "w-full h-full relative", children: [
          /* @__PURE__ */ c.jsx(
            os,
            {
              videoUrl: s,
              thumbnail: n,
              isPlaying: w,
              currentTime: S,
              isScrubbing: T
            }
          ),
          T && /* @__PURE__ */ c.jsx("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none", children: /* @__PURE__ */ c.jsx("div", { className: "bg-yellow-400/20 backdrop-blur-[1px] inset-0 absolute" }) })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: ie(
          "absolute top-4 bg-black/60 px-2 py-1 rounded text-[10px] font-mono border border-white/10 z-20",
          h === "left" ? "left-4" : "right-4"
        ), children: [
          e,
          ": ",
          t
        ] }),
        P,
        /* @__PURE__ */ c.jsx(jt, { children: o && /* @__PURE__ */ c.jsx(pm, { progress: a }) }),
        r && /* @__PURE__ */ c.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none z-[60]",
            style: { border: `2px solid ${r}` }
          }
        )
      ]
    }
  );
}, Rn = ({
  annotations: e,
  differences: t,
  currentTime: n
}) => {
  const s = e.filter((r) => r.frame === n), i = t.filter((r) => r.frame === n);
  return /* @__PURE__ */ c.jsxs("div", { className: "absolute inset-0 pointer-events-none z-30", children: [
    i.map((r) => /* @__PURE__ */ c.jsx(
      Ee.div,
      {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        className: "absolute border-2 border-red-500",
        style: {
          left: `${r.boundingBox.x}%`,
          top: `${r.boundingBox.y}%`,
          width: `${r.boundingBox.width}%`,
          height: `${r.boundingBox.height}%`
        },
        children: /* @__PURE__ */ c.jsxs("div", { className: "absolute -top-6 left-0 bg-red-500 text-white text-[10px] px-1 py-0.5 rounded whitespace-nowrap font-bold shadow-lg", children: [
          "DIFF: ",
          r.description,
          " (",
          Math.round(r.confidence * 100),
          "%)"
        ] })
      },
      r.id
    )),
    s.map((r) => /* @__PURE__ */ c.jsx(
      Ee.div,
      {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        className: ie(
          "absolute border-2",
          r.type === "auto" ? "border-red-500" : "border-blue-400"
        ),
        style: {
          left: `${r.x}%`,
          top: `${r.y}%`,
          width: `${r.width}%`,
          height: `${r.height}%`
        },
        children: /* @__PURE__ */ c.jsxs("div", { className: ie(
          "absolute -top-6 left-0 text-white text-[10px] px-1 py-0.5 rounded whitespace-nowrap font-bold shadow-lg",
          r.type === "auto" ? "bg-red-500" : "bg-blue-400"
        ), children: [
          r.type === "auto" ? "QC: " : "",
          r.label,
          " ",
          r.author ? `• ${r.author}` : ""
        ] })
      },
      r.id
    ))
  ] });
}, vt = (e, t = 24) => {
  const n = Math.floor(e / (3600 * t)), s = Math.floor(e % (3600 * t) / (60 * t)), i = Math.floor(e % (60 * t) / t), r = e % t;
  return `${n.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}:${r.toString().padStart(2, "0")}`;
}, Ut = (e, t) => {
  const n = t.timeList.find((r) => e >= r.startFrame && e < r.endFrame);
  if (!n) return null;
  const s = e - n.startFrame + 1, i = n.endFrame - n.startFrame;
  return {
    name: n.name,
    current: s,
    total: i
  };
}, gm = ({
  playerRef: e,
  versionA: t,
  versionB: n,
  borderColors: s,
  paneWidths: i,
  loadingState: r,
  isDraggingOver: o,
  currentTime: a,
  isPlaying: l,
  localSplitFrame: d,
  localSplitVersionId: u,
  isDraggingHandle: f,
  onDrop: h,
  onDragOver: m,
  onDragLeave: p,
  onDividerMouseDown: v,
  onResetLayout: g,
  annotations: b,
  differences: P,
  onAddAnnotation: w
}) => {
  const S = Ge(), [T, L] = fe.useState(null), [F, y] = fe.useState(!1), [M, U] = fe.useState("DIFF"), [I, Q] = fe.useState(null), [ce, pe] = fe.useState(null), [K, X] = fe.useState(!1), [B, Z] = fe.useState(""), J = Ut(a, t), A = Ut(a, n), x = d !== null && u === t.id ? Ut(d, t) : null, R = d !== null && u === n.id ? Ut(d, n) : null, $ = (C, V) => {
    C.preventDefault(), C.stopPropagation(), L({ x: C.clientX, y: C.clientY, visible: !0, target: V });
  }, W = (C = "DIFF") => {
    y(!0), U(C), L(null), Q(null);
  }, q = (C) => ({
    onMouseDown: (V) => {
      if (!F || M !== C || !V.shiftKey) return;
      V.preventDefault(), V.stopPropagation();
      const Y = V.currentTarget.getBoundingClientRect(), oe = (V.clientX - Y.left) / Y.width * 100, ke = (V.clientY - Y.top) / Y.height * 100;
      pe({ x: oe, y: ke }), Q({ x: oe, y: ke, width: 0, height: 0 });
    },
    onMouseMove: (V) => {
      if (!F || !ce || M !== C) return;
      V.preventDefault(), V.stopPropagation();
      const Y = V.currentTarget.getBoundingClientRect(), oe = (V.clientX - Y.left) / Y.width * 100, ke = (V.clientY - Y.top) / Y.height * 100, G = Math.min(ce.x, oe), ee = Math.min(ce.y, ke), H = Math.abs(oe - ce.x), de = Math.abs(ke - ce.y);
      Q({ x: G, y: ee, width: H, height: de });
    },
    onMouseUp: (V) => {
      !F || !I || !ce || M === C && (V.preventDefault(), V.stopPropagation(), I.width > 1 && I.height > 1 && X(!0), y(!1), pe(null));
    }
  }), ne = q("A"), k = q("B"), O = q("DIFF"), j = () => {
    if (I && B) {
      const C = M === "A" ? t.id : M === "B" ? n.id : void 0;
      w({
        frame: a,
        x: I.x,
        y: I.y,
        width: I.width,
        height: I.height,
        label: B,
        type: "manual",
        author: "Current User"
      }, C), Q(null), Z(""), X(!1);
    }
  }, _ = () => {
    Q(null), X(!1), Z("");
  };
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      ref: e,
      className: ie(
        "flex-1 bg-black flex items-center justify-center relative group overflow-hidden",
        F ? "cursor-crosshair" : ""
      ),
      onContextMenu: (C) => $(C, "DIFF"),
      onClick: () => L(null),
      children: [
        /* @__PURE__ */ c.jsxs("div", { className: "w-full h-full relative flex", children: [
          /* @__PURE__ */ c.jsxs(
            wr,
            {
              title: S("player.reference"),
              versionName: t.name,
              thumbnail: t.thumbnail,
              videoUrl: t.videoUrl,
              width: `${i.left}%`,
              borderColor: s.a,
              isLoading: r.active && r.target === "A",
              loadingProgress: r.progress,
              isDraggingOver: o === "A",
              onDrop: (C) => h(C, "A"),
              onDragOver: (C) => m(C, "A"),
              onDragLeave: p,
              localSplitFrame: u === t.id ? d : null,
              onContextMenu: (C) => $(C, "A"),
              isPlaying: l,
              currentTime: a,
              ...ne,
              children: [
                F && M === "A" && /* @__PURE__ */ c.jsx("div", { className: "absolute bottom-4 left-1/2 -translate-x-1/2 z-50 bg-black/70 border border-white/10 px-3 py-1 rounded-full text-[10px] font-mono text-white pointer-events-none", children: S("player.hint.drawAnnotation") }),
                /* @__PURE__ */ c.jsx(
                  Rn,
                  {
                    annotations: t.annotations || [],
                    differences: [],
                    currentTime: a
                  }
                ),
                I && M === "A" && /* @__PURE__ */ c.jsx(
                  "div",
                  {
                    className: "absolute border-2 border-yellow-400 z-40",
                    style: {
                      left: `${I.x}%`,
                      top: `${I.y}%`,
                      width: `${I.width}%`,
                      height: `${I.height}%`
                    }
                  }
                ),
                /* @__PURE__ */ c.jsxs("div", { className: "absolute top-12 left-4 z-20 flex flex-col gap-1 pointer-events-none", children: [
                  J && /* @__PURE__ */ c.jsxs("div", { className: "bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-white/10 flex items-center gap-2", children: [
                    /* @__PURE__ */ c.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_5px_white]" }),
                    /* @__PURE__ */ c.jsxs("span", { className: "text-[10px] font-mono text-white", children: [
                      vt(a),
                      " - ",
                      J.name,
                      " (",
                      J.current,
                      "/",
                      J.total,
                      ")"
                    ] })
                  ] }),
                  x && /* @__PURE__ */ c.jsxs("div", { className: "bg-yellow-400/90 px-2 py-1 rounded flex items-center gap-2 shadow-lg", children: [
                    /* @__PURE__ */ c.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-black" }),
                    /* @__PURE__ */ c.jsxs("span", { className: "text-[10px] font-mono text-black font-bold", children: [
                      vt(d),
                      " - ",
                      x.name,
                      " (",
                      x.current,
                      "/",
                      x.total,
                      ")"
                    ] })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ c.jsx(
            "div",
            {
              className: "w-1 bg-matchbox-border hover:bg-matchbox-accent cursor-col-resize z-30 transition-colors",
              onMouseDown: () => v("left")
            }
          ),
          /* @__PURE__ */ c.jsxs(
            "div",
            {
              className: "relative border-r border-matchbox-border bg-black flex items-center justify-center overflow-hidden",
              style: { width: `${i.middle}%` },
              ...O,
              children: [
                /* @__PURE__ */ c.jsxs("div", { className: "w-full h-full relative", children: [
                  /* @__PURE__ */ c.jsx("div", { className: "absolute inset-0", children: /* @__PURE__ */ c.jsx(
                    os,
                    {
                      videoUrl: t.videoUrl,
                      thumbnail: t.thumbnail,
                      isPlaying: l,
                      currentTime: a,
                      isScrubbing: d !== null && u === t.id
                    }
                  ) }),
                  /* @__PURE__ */ c.jsx("div", { className: "absolute inset-0 mix-blend-difference opacity-50", children: /* @__PURE__ */ c.jsx(
                    os,
                    {
                      videoUrl: n.videoUrl,
                      thumbnail: n.thumbnail,
                      isPlaying: l,
                      currentTime: a,
                      isScrubbing: d !== null && u === n.id
                    }
                  ) }),
                  d !== null && /* @__PURE__ */ c.jsx("div", { className: "absolute inset-0 bg-yellow-400/10 backdrop-blur-[1px] pointer-events-none" }),
                  /* @__PURE__ */ c.jsx(
                    Rn,
                    {
                      annotations: b,
                      differences: P,
                      currentTime: a
                    }
                  ),
                  I && M === "DIFF" && /* @__PURE__ */ c.jsx(
                    "div",
                    {
                      className: "absolute border-2 border-yellow-400 z-40",
                      style: {
                        left: `${I.x}%`,
                        top: `${I.y}%`,
                        width: `${I.width}%`,
                        height: `${I.height}%`
                      }
                    }
                  )
                ] }),
                s.c && /* @__PURE__ */ c.jsx(
                  "div",
                  {
                    className: "absolute inset-0 pointer-events-none z-[60]",
                    style: { border: `2px solid ${s.c}` }
                  }
                ),
                /* @__PURE__ */ c.jsx("div", { className: "absolute top-4 left-4 bg-matchbox-accent/80 px-2 py-1 rounded text-[10px] font-mono text-white z-20", children: S("player.overlay") }),
                /* @__PURE__ */ c.jsx("div", { className: "absolute top-12 left-4 z-20 flex flex-col gap-1 pointer-events-none", children: J && /* @__PURE__ */ c.jsxs("div", { className: "bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-white/10 flex items-center gap-2", children: [
                  /* @__PURE__ */ c.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_5px_white]" }),
                  /* @__PURE__ */ c.jsxs("span", { className: "text-[10px] font-mono text-white", children: [
                    vt(a),
                    " - ",
                    J.name,
                    " (",
                    J.current,
                    "/",
                    J.total,
                    ")"
                  ] })
                ] }) }),
                /* @__PURE__ */ c.jsx(jt, { children: r.active && /* @__PURE__ */ c.jsx(
                  Ee.div,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    className: "absolute inset-0 bg-black/40 backdrop-blur-[2px] z-30 flex items-center justify-center",
                    children: /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col items-center", children: [
                      /* @__PURE__ */ c.jsx("div", { className: "w-8 h-8 border-2 border-matchbox-accent border-t-transparent rounded-full animate-spin mb-2" }),
                      /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-accent uppercase tracking-widest", children: S("player.syncing") })
                    ] })
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ c.jsx(
            "div",
            {
              className: "w-1 bg-matchbox-border hover:bg-matchbox-accent cursor-col-resize z-30 transition-colors",
              onMouseDown: () => v("right")
            }
          ),
          /* @__PURE__ */ c.jsxs(
            wr,
            {
              title: S("player.comparison"),
              versionName: n.name,
              thumbnail: n.thumbnail,
              videoUrl: n.videoUrl,
              width: `${i.right}%`,
              borderColor: s.b,
              isLoading: r.active && r.target === "B",
              loadingProgress: r.progress,
              isDraggingOver: o === "B",
              onDrop: (C) => h(C, "B"),
              onDragOver: (C) => m(C, "B"),
              onDragLeave: p,
              align: "right",
              localSplitFrame: u === n.id ? d : null,
              onContextMenu: (C) => $(C, "B"),
              isPlaying: l,
              currentTime: a,
              ...k,
              children: [
                F && M === "B" && /* @__PURE__ */ c.jsx("div", { className: "absolute bottom-4 left-1/2 -translate-x-1/2 z-50 bg-black/70 border border-white/10 px-3 py-1 rounded-full text-[10px] font-mono text-white pointer-events-none", children: S("player.hint.drawAnnotation") }),
                /* @__PURE__ */ c.jsx(
                  Rn,
                  {
                    annotations: n.annotations || [],
                    differences: [],
                    currentTime: a
                  }
                ),
                I && M === "B" && /* @__PURE__ */ c.jsx(
                  "div",
                  {
                    className: "absolute border-2 border-yellow-400 z-40",
                    style: {
                      left: `${I.x}%`,
                      top: `${I.y}%`,
                      width: `${I.width}%`,
                      height: `${I.height}%`
                    }
                  }
                ),
                /* @__PURE__ */ c.jsxs("div", { className: "absolute top-12 right-4 z-20 flex flex-col items-end gap-1 pointer-events-none", children: [
                  A && /* @__PURE__ */ c.jsxs("div", { className: "bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-white/10 flex items-center gap-2", children: [
                    /* @__PURE__ */ c.jsxs("span", { className: "text-[10px] font-mono text-white", children: [
                      vt(a),
                      " - ",
                      A.name,
                      " (",
                      A.current,
                      "/",
                      A.total,
                      ")"
                    ] }),
                    /* @__PURE__ */ c.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_5px_white]" })
                  ] }),
                  R && /* @__PURE__ */ c.jsxs("div", { className: "bg-yellow-400/90 px-2 py-1 rounded flex items-center gap-2 shadow-lg", children: [
                    /* @__PURE__ */ c.jsxs("span", { className: "text-[10px] font-mono text-black font-bold", children: [
                      vt(d),
                      " - ",
                      R.name,
                      " (",
                      R.current,
                      "/",
                      R.total,
                      ")"
                    ] }),
                    /* @__PURE__ */ c.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-black" })
                  ] })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity z-40", children: [
          /* @__PURE__ */ c.jsx(
            "button",
            {
              onClick: g,
              className: "px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-[10px] font-bold uppercase tracking-tighter",
              children: S("player.resetLayout")
            }
          ),
          /* @__PURE__ */ c.jsx("div", { className: "w-px h-4 bg-white/20 mx-1" }),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              onClick: () => W("DIFF"),
              className: ie(
                "p-2 rounded-full transition-colors",
                F ? "bg-yellow-400 text-black" : "hover:bg-white/10 text-matchbox-text-dim"
              ),
              title: S("player.addAnnotation"),
              children: /* @__PURE__ */ c.jsx(mn, { size: 16 })
            }
          ),
          /* @__PURE__ */ c.jsx("button", { className: "p-2 hover:bg-white/10 rounded-full transition-colors text-matchbox-text-dim", children: /* @__PURE__ */ c.jsx(ul, { size: 16 }) })
        ] }),
        /* @__PURE__ */ c.jsx(jt, { children: (T == null ? void 0 : T.visible) && /* @__PURE__ */ c.jsx(
          Ee.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 0.95 },
            className: "fixed z-[100] bg-matchbox-bg border border-matchbox-border rounded-lg shadow-2xl py-1 min-w-[160px]",
            style: { left: T.x, top: T.y },
            onClick: (C) => C.stopPropagation(),
            children: /* @__PURE__ */ c.jsxs(
              "button",
              {
                onClick: () => W(T.target),
                className: "w-full px-4 py-2 text-left text-xs hover:bg-matchbox-accent hover:text-white flex items-center gap-2",
                children: [
                  /* @__PURE__ */ c.jsx(mn, { size: 14 }),
                  S("player.addAnnotation")
                ]
              }
            )
          }
        ) }),
        /* @__PURE__ */ c.jsx(jt, { children: K && /* @__PURE__ */ c.jsx(
          Ee.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            className: "absolute inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4",
            children: /* @__PURE__ */ c.jsxs(
              Ee.div,
              {
                initial: { scale: 0.9, y: 20 },
                animate: { scale: 1, y: 0 },
                className: "bg-matchbox-bg border border-matchbox-border rounded-xl p-6 w-full max-w-sm shadow-2xl",
                children: [
                  /* @__PURE__ */ c.jsxs("h3", { className: "text-sm font-bold mb-4 flex items-center gap-2", children: [
                    /* @__PURE__ */ c.jsx(mn, { size: 16, className: "text-yellow-400" }),
                    S("annotation.new")
                  ] }),
                  /* @__PURE__ */ c.jsx(
                    "input",
                    {
                      autoFocus: !0,
                      type: "text",
                      placeholder: S("annotation.placeholder"),
                      className: "w-full bg-black/40 border border-matchbox-border rounded-lg px-4 py-2 text-sm mb-6 focus:outline-none focus:border-matchbox-accent",
                      value: B,
                      onChange: (C) => Z(C.target.value),
                      onKeyDown: (C) => C.key === "Enter" && j()
                    }
                  ),
                  /* @__PURE__ */ c.jsxs("div", { className: "flex justify-end gap-3", children: [
                    /* @__PURE__ */ c.jsxs(
                      "button",
                      {
                        onClick: _,
                        className: "px-4 py-2 text-xs font-bold text-matchbox-text-dim hover:text-white flex items-center gap-2",
                        children: [
                          /* @__PURE__ */ c.jsx(Ml, { size: 14 }),
                          S("annotation.cancel")
                        ]
                      }
                    ),
                    /* @__PURE__ */ c.jsxs(
                      "button",
                      {
                        onClick: j,
                        disabled: !B,
                        className: "px-4 py-2 bg-matchbox-accent text-white rounded-lg text-xs font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed",
                        children: [
                          /* @__PURE__ */ c.jsx(Za, { size: 14 }),
                          S("annotation.save")
                        ]
                      }
                    )
                  ] })
                ]
              }
            )
          }
        ) })
      ]
    }
  );
}, xm = (e) => {
  const t = Math.floor(e / 86400), n = Math.floor(e % (24 * 3600) / 1440), s = Math.floor(e % 1440 / 24), i = e % 24;
  return `${t.toString().padStart(2, "0")}:${n.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}`;
}, bm = ({
  isPlaying: e,
  currentTime: t,
  totalFrames: n,
  onTogglePlay: s,
  onSeek: i
}) => /* @__PURE__ */ c.jsxs("div", { className: "h-16 border-t border-matchbox-border bg-matchbox-panel flex items-center justify-between px-6 shrink-0", children: [
  /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-4", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ c.jsx("button", { className: "p-2 hover:bg-white/5 rounded text-matchbox-text-dim", children: /* @__PURE__ */ c.jsx(Tl, { size: 20 }) }),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          onClick: s,
          className: "w-10 h-10 flex items-center justify-center bg-matchbox-accent hover:bg-blue-600 rounded-full text-white transition-colors",
          children: e ? /* @__PURE__ */ c.jsx(fl, { size: 20, fill: "currentColor" }) : /* @__PURE__ */ c.jsx(Er, { size: 20, fill: "currentColor", className: "ml-1" })
        }
      ),
      /* @__PURE__ */ c.jsx("button", { className: "p-2 hover:bg-white/5 rounded text-matchbox-text-dim", children: /* @__PURE__ */ c.jsx(Sl, { size: 20 }) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col", children: [
      /* @__PURE__ */ c.jsx("span", { className: "text-xs font-mono text-matchbox-text-dim leading-none mb-1 uppercase tracking-tighter", children: "Timecode" }),
      /* @__PURE__ */ c.jsx("span", { className: "text-lg font-mono font-medium leading-none tabular-nums tracking-tight", children: xm(t) })
    ] })
  ] }),
  /* @__PURE__ */ c.jsxs("div", { className: "flex-1 max-w-2xl px-8", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "relative h-6 flex items-center", children: [
      /* @__PURE__ */ c.jsx("div", { className: "absolute inset-0 h-1.5 bg-matchbox-border rounded-full top-1/2 -translate-y-1/2" }),
      /* @__PURE__ */ c.jsx(
        "div",
        {
          className: "absolute left-0 h-1.5 bg-matchbox-accent rounded-full top-1/2 -translate-y-1/2",
          style: { width: `${t / n * 100}%` }
        }
      ),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "range",
          min: "0",
          max: n,
          value: t,
          onChange: (r) => i(parseInt(r.target.value)),
          className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "div",
        {
          className: "absolute w-4 h-4 bg-white rounded-full shadow-lg top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none z-20",
          style: { left: `${t / n * 100}%` }
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex justify-between mt-1", children: [
      /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim", children: "00:00:00:00" }),
      /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim", children: "1001" }),
      /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim", children: "1240" }),
      /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim", children: "00:00:10:00" })
    ] })
  ] }),
  /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-4", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col items-end", children: [
      /* @__PURE__ */ c.jsx("span", { className: "text-xs font-mono text-matchbox-text-dim leading-none mb-1 uppercase tracking-tighter", children: "Frame" }),
      /* @__PURE__ */ c.jsx("span", { className: "text-lg font-mono font-medium leading-none tabular-nums tracking-tight", children: t + 1001 })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "h-8 w-px bg-matchbox-border" }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col items-end", children: [
      /* @__PURE__ */ c.jsx("span", { className: "text-xs font-mono text-matchbox-text-dim leading-none mb-1 uppercase tracking-tighter", children: "FPS" }),
      /* @__PURE__ */ c.jsx("span", { className: "text-lg font-mono font-medium leading-none tracking-tight", children: "24.00" })
    ] })
  ] })
] }), ym = ({
  versions: e,
  activeVersionAId: t,
  onSelectA: n,
  onSelectB: s
}) => /* @__PURE__ */ c.jsx("div", { className: "space-y-4", children: e.map((i) => /* @__PURE__ */ c.jsxs(
  Ee.div,
  {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    draggable: !0,
    onDragStart: (r) => {
      r.dataTransfer.setData("version", JSON.stringify(i));
    },
    className: ie(
      "group p-3 rounded-lg border transition-all cursor-grab active:cursor-grabbing",
      i.id === t ? "bg-matchbox-accent/10 border-matchbox-accent/50" : "bg-black/20 border-matchbox-border hover:border-matchbox-text-dim/50"
    ),
    onClick: () => n(i),
    children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex justify-between items-start mb-2", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ c.jsx("span", { className: "text-sm font-bold", children: i.name }),
          i.status === "approved" && /* @__PURE__ */ c.jsx(sl, { size: 14, className: "text-emerald-500" }),
          i.status === "pending" && /* @__PURE__ */ c.jsx(rl, { size: 14, className: "text-amber-500" }),
          i.status === "rejected" && /* @__PURE__ */ c.jsx(tl, { size: 14, className: "text-rose-500" })
        ] }),
        /* @__PURE__ */ c.jsx("button", { className: "opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded transition-opacity", children: /* @__PURE__ */ c.jsx(cl, { size: 14, className: "text-matchbox-text-dim" }) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "aspect-video rounded overflow-hidden mb-2 relative", children: [
        /* @__PURE__ */ c.jsx("img", { src: i.thumbnail, className: "w-full h-full object-cover", alt: i.name, referrerPolicy: "no-referrer" }),
        /* @__PURE__ */ c.jsx("div", { className: "absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity", children: /* @__PURE__ */ c.jsx(
          "button",
          {
            onClick: (r) => {
              r.stopPropagation(), s(i);
            },
            className: "px-3 py-1 bg-white text-black text-[10px] font-bold rounded uppercase tracking-tighter",
            children: "Compare as B"
          }
        ) })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "text-[11px] text-matchbox-text-dim line-clamp-2 leading-relaxed mb-2", children: i.description }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between mt-auto", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx("div", { className: "w-4 h-4 rounded-full bg-matchbox-accent/20 flex items-center justify-center text-[8px] font-bold text-matchbox-accent", children: i.author[0] }),
          /* @__PURE__ */ c.jsx("span", { className: "text-[10px] text-matchbox-text-dim", children: i.author })
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim/60", children: i.timestamp.split(" ")[0] })
      ] })
    ]
  },
  i.id
)) }), vm = (e, t = 24) => {
  const n = Math.floor(e / (t * 3600)), s = Math.floor(e % (t * 3600) / (t * 60)), i = Math.floor(e % (t * 60) / t), r = e % t;
  return `${n.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}:${r.toString().padStart(2, "0")}`;
}, wm = ({ differences: e, annotations: t, onSeek: n }) => {
  const s = Ge(), i = fe.useMemo(() => {
    const r = e.map((a) => ({
      kind: "diff",
      id: a.id,
      frame: a.frame,
      description: a.description,
      confidence: a.confidence
    })), o = t.map((a) => ({
      kind: "manual",
      id: a.id,
      frame: a.frame,
      label: a.label,
      author: a.author
    }));
    return [...r, ...o].sort((a, l) => a.frame - l.frame);
  }, [e, t]);
  return i.length === 0 ? /* @__PURE__ */ c.jsx("div", { className: "text-xs text-matchbox-text-dim", children: s("aiDiffs.empty") }) : /* @__PURE__ */ c.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ c.jsx("div", { className: "text-[10px] font-bold uppercase tracking-widest text-matchbox-text-dim", children: s("sidebar.aiDiffs") }),
      /* @__PURE__ */ c.jsx("div", { className: "text-[10px] font-mono text-matchbox-text-dim", children: s("qc.items", { count: i.length }) })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "space-y-2", children: i.map((r) => /* @__PURE__ */ c.jsxs(
      "button",
      {
        onClick: () => n(r.frame),
        className: ie(
          "w-full text-left bg-black/20 rounded-lg p-3 border border-matchbox-border hover:border-matchbox-accent/40 hover:bg-black/30 transition-colors",
          r.kind === "diff" ? "ring-0" : ""
        ),
        children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
              /* @__PURE__ */ c.jsx(
                "span",
                {
                  className: ie(
                    "text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full shrink-0",
                    r.kind === "diff" ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-yellow-400/15 text-yellow-300 border border-yellow-400/25"
                  ),
                  children: r.kind === "diff" ? "AI" : s("qc.manual")
                }
              ),
              /* @__PURE__ */ c.jsx("span", { className: "text-xs font-medium text-matchbox-text truncate", children: r.kind === "diff" ? r.description : r.label })
            ] }),
            /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim shrink-0", children: vm(r.frame) })
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: "mt-1 flex items-center justify-between", children: [
            /* @__PURE__ */ c.jsxs("span", { className: "text-[10px] text-matchbox-text-dim", children: [
              s("qc.frame"),
              " ",
              r.frame,
              r.kind === "manual" && r.author ? ` • ${r.author}` : ""
            ] }),
            r.kind === "diff" && /* @__PURE__ */ c.jsxs("span", { className: "text-[10px] text-red-400 font-mono", children: [
              Math.round(r.confidence * 100),
              "%"
            ] })
          ] })
        ]
      },
      `${r.kind}-${r.id}`
    )) })
  ] });
}, km = (e, t = 24) => {
  const n = Math.floor(e / (t * 3600)), s = Math.floor(e % (t * 3600) / (t * 60)), i = Math.floor(e % (t * 60) / t), r = e % t;
  return `${n.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}:${r.toString().padStart(2, "0")}`;
}, kr = ({ title: e, version: t, onSeek: n }) => {
  const s = Ge(), i = fe.useMemo(() => (t.annotations || []).slice().sort((r, o) => r.frame - o.frame), [t.annotations]);
  return i.length === 0 ? /* @__PURE__ */ c.jsxs("div", { className: "text-xs text-matchbox-text-dim", children: [
    e,
    " ",
    s("qc.empty")
  ] }) : /* @__PURE__ */ c.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ c.jsx("div", { className: "text-[10px] font-bold uppercase tracking-widest text-matchbox-text-dim", children: e }),
      /* @__PURE__ */ c.jsx("div", { className: "text-[10px] font-mono text-matchbox-text-dim", children: s("qc.items", { count: i.length }) })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "space-y-2", children: i.map((r) => /* @__PURE__ */ c.jsxs(
      "button",
      {
        onClick: () => n(r.frame),
        className: "w-full text-left bg-black/20 rounded-lg p-3 border border-matchbox-border hover:border-matchbox-accent/40 hover:bg-black/30 transition-colors",
        children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
              /* @__PURE__ */ c.jsx(
                "span",
                {
                  className: ie(
                    "text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full shrink-0 border",
                    r.type === "auto" ? "bg-red-500/20 text-red-400 border-red-500/30" : "bg-blue-500/15 text-blue-300 border-blue-400/25"
                  ),
                  children: r.type === "auto" ? "AI" : s("qc.manual")
                }
              ),
              /* @__PURE__ */ c.jsx("span", { className: "text-xs font-medium text-matchbox-text truncate", children: r.label })
            ] }),
            /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim shrink-0", children: km(r.frame) })
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: "mt-1 flex items-center justify-between", children: [
            /* @__PURE__ */ c.jsxs("span", { className: "text-[10px] text-matchbox-text-dim", children: [
              s("qc.frame"),
              " ",
              r.frame,
              r.author ? ` • ${r.author}` : ""
            ] }),
            /* @__PURE__ */ c.jsxs("span", { className: "text-[10px] text-matchbox-text-dim font-mono", children: [
              Math.round(r.x),
              "% ",
              Math.round(r.y),
              "% ",
              Math.round(r.width),
              "% ",
              Math.round(r.height),
              "%"
            ] })
          ] })
        ]
      },
      r.id
    )) })
  ] });
}, Tm = ({
  isOpen: e,
  onToggle: t,
  activeTab: n,
  onTabChange: s,
  versions: i,
  activeVersionAId: r,
  onSelectA: o,
  onSelectB: a,
  versionA: l,
  versionB: d,
  differences: u,
  annotations: f,
  onSeek: h
}) => {
  const m = Ge();
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(
      "aside",
      {
        className: ie(
          "border-l border-matchbox-border bg-matchbox-panel flex flex-col transition-all duration-300 ease-in-out shrink-0 relative",
          e ? "w-80" : "w-0 overflow-hidden border-none"
        ),
        children: [
          /* @__PURE__ */ c.jsxs("div", { className: "h-12 border-b border-matchbox-border flex items-center px-4 justify-between shrink-0", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  onClick: () => s("history"),
                  className: ie(
                    "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                    n === "history" ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
                  ),
                  children: m("sidebar.history")
                }
              ),
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  onClick: () => s("diffs"),
                  className: ie(
                    "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                    n === "diffs" ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
                  ),
                  children: m("sidebar.aiDiffs")
                }
              ),
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  onClick: () => s("qcA"),
                  className: ie(
                    "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                    n === "qcA" ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
                  ),
                  children: m("sidebar.qcA")
                }
              ),
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  onClick: () => s("qcB"),
                  className: ie(
                    "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                    n === "qcB" ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
                  ),
                  children: m("sidebar.qcB")
                }
              )
            ] }),
            /* @__PURE__ */ c.jsx(
              "button",
              {
                onClick: t,
                className: "p-1 hover:bg-white/5 rounded text-matchbox-text-dim",
                children: /* @__PURE__ */ c.jsx(Nr, { size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx("div", { className: "flex-1 overflow-y-auto custom-scrollbar p-4", children: n === "history" ? /* @__PURE__ */ c.jsx(
            ym,
            {
              versions: i,
              activeVersionAId: r,
              onSelectA: o,
              onSelectB: a
            }
          ) : n === "diffs" ? /* @__PURE__ */ c.jsx(wm, { differences: u, annotations: f, onSeek: h }) : n === "qcA" ? /* @__PURE__ */ c.jsx(kr, { title: m("sidebar.qcA"), version: l, onSeek: h }) : /* @__PURE__ */ c.jsx(kr, { title: m("sidebar.qcB"), version: d, onSeek: h }) })
        ]
      }
    ),
    !e && /* @__PURE__ */ c.jsx(
      "button",
      {
        onClick: t,
        className: "absolute right-0 top-1/2 -translate-y-1/2 w-6 h-12 bg-matchbox-panel border-l border-y border-matchbox-border rounded-l-lg flex items-center justify-center text-matchbox-text-dim hover:text-matchbox-text transition-colors z-50",
        children: /* @__PURE__ */ c.jsx(Mr, { size: 16 })
      }
    )
  ] });
}, jm = ({
  versionA: e,
  versionB: t,
  shotCode: n,
  currentTime: s,
  totalFrames: i,
  isLoading: r,
  localSplitFrame: o,
  setLocalSplitFrame: a,
  localSplitVersionId: l,
  setLocalSplitVersionId: d,
  isDraggingHandle: u,
  setIsDraggingHandle: f,
  onTogglePlay: h,
  onUpdateVersion: m,
  differences: p,
  annotations: v,
  setCurrentTime: g,
  zoom: b,
  setZoom: P
}) => {
  const [w, S] = fe.useState({
    versionId: "",
    segmentIds: []
  }), [T, L] = fe.useState(""), [F, y] = fe.useState(!1), [M, U] = fe.useState(!1), [I, Q] = fe.useState({ x: 0, y: 0, visible: !1, versionId: "" }), pe = 2e3 * b / 100, K = pe / i, X = 96, B = 60;
  fe.useEffect(() => {
    if (w.segmentIds.length === 1) {
      const O = (w.versionId === e.id ? e : t).timeList.find((j) => j.id === w.segmentIds[0]);
      O && (a(Math.floor((O.startFrame + O.endFrame) / 2)), d(w.versionId));
    } else
      a(null), d(null);
  }, [w, e, t, a, d]);
  const Z = (k) => {
    k.stopPropagation(), f(!0);
  };
  fe.useEffect(() => {
    const k = (j) => {
      var ke;
      if (!u || w.segmentIds.length !== 1) return;
      const C = (w.versionId === e.id ? e : t).timeList.find((G) => G.id === w.segmentIds[0]);
      if (!C) return;
      const V = (ke = document.getElementById("timeline-tracks-container")) == null ? void 0 : ke.getBoundingClientRect();
      if (!V) return;
      const Y = j.clientX - V.left - X, oe = Math.max(C.startFrame + 1, Math.min(C.endFrame - 1, Math.floor(Y / K)));
      a(oe);
    }, O = () => f(!1);
    return u && (window.addEventListener("mousemove", k), window.addEventListener("mouseup", O)), () => {
      window.removeEventListener("mousemove", k), window.removeEventListener("mouseup", O);
    };
  }, [u, w, e, t, K]), fe.useEffect(() => {
    const k = (j) => {
      var Y;
      if (!M) return;
      const _ = (Y = document.getElementById("timeline-tracks-container")) == null ? void 0 : Y.getBoundingClientRect();
      if (!_) return;
      const C = j.clientX - _.left - X, V = Math.max(0, Math.min(i - 1, Math.floor(C / K)));
      g(V);
    }, O = () => U(!1);
    return M && (window.addEventListener("mousemove", k), window.addEventListener("mouseup", O)), () => {
      window.removeEventListener("mousemove", k), window.removeEventListener("mouseup", O);
    };
  }, [M, i, K, g]);
  const J = (k) => {
    k.stopPropagation(), U(!0);
  }, A = (k, O = 24) => {
    const j = Math.floor(k / (O * 3600)), _ = Math.floor(k % (O * 3600) / (O * 60)), C = Math.floor(k % (O * 60) / O), V = k % O;
    return `${j.toString().padStart(2, "0")}:${_.toString().padStart(2, "0")}:${C.toString().padStart(2, "0")}:${V.toString().padStart(2, "0")}`;
  }, x = (k, O, j) => {
    if (k.preventDefault(), k.stopPropagation(), j) {
      const C = (O === e.id ? e : t).timeList.find((V) => V.id === j);
      C && L(C.name);
    }
    y(!1), Q({
      x: k.clientX,
      y: k.clientY,
      visible: !0,
      versionId: O,
      segmentId: j
    });
  }, R = () => {
    Q((k) => ({ ...k, visible: !1 })), y(!1);
  };
  fe.useEffect(() => (window.addEventListener("click", R), () => window.removeEventListener("click", R)), []);
  const $ = (k, O, j) => {
    k.shiftKey ? S((_) => {
      if (_.versionId !== O) return { versionId: O, segmentIds: [j] };
      const C = _.segmentIds.includes(j) ? _.segmentIds.filter((V) => V !== j) : [..._.segmentIds, j];
      return { versionId: O, segmentIds: C };
    }) : S({ versionId: O, segmentIds: [j] });
  }, W = (k) => {
    const O = k === e.id ? e : t, j = w.versionId === k && o !== null ? o : s, _ = O.timeList.find((C) => j >= C.startFrame && j < C.endFrame);
    if (_) {
      const C = [];
      O.timeList.forEach((V) => {
        V.id === _.id ? (C.push({
          ...V,
          id: `${V.id}_a`,
          endFrame: j
        }), C.push({
          id: `${V.id}_b`,
          name: `${V.name} (Split)`,
          startFrame: j,
          endFrame: V.endFrame
        })) : C.push(V);
      }), m(k, { timeList: C }), a(null);
    }
    R();
  }, q = (k) => {
    const O = k === e.id ? e : t, j = O.timeList.filter((_) => w.segmentIds.includes(_.id));
    if (j.length > 1) {
      j.sort((oe, ke) => oe.startFrame - ke.startFrame);
      const _ = j[0].startFrame, C = j[j.length - 1].endFrame, V = [];
      let Y = !1;
      O.timeList.forEach((oe) => {
        w.segmentIds.includes(oe.id) ? Y || (V.push({
          id: `merged_${Date.now()}`,
          name: "Merged Cut",
          startFrame: _,
          endFrame: C
        }), Y = !0) : V.push(oe);
      }), m(k, { timeList: V }), S({ versionId: "", segmentIds: [] });
    }
    R();
  }, ne = (k) => {
    if (k && k.preventDefault(), !I.segmentId || !I.versionId) return;
    const O = I.versionId, j = I.segmentId, _ = O === e.id ? e : t;
    if (console.log(`[Timeline] Submitting rename for ${j} to "${T}"`), T.trim()) {
      const C = _.timeList.map(
        (V) => V.id === j ? { ...V, name: T.trim() } : V
      );
      m(O, { timeList: C });
    }
    R();
  };
  return /* @__PURE__ */ c.jsxs("div", { className: "h-56 border-t border-matchbox-border bg-matchbox-panel flex flex-col shrink-0", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "h-8 border-b border-matchbox-border flex items-center px-4 justify-between", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-bold uppercase tracking-widest text-matchbox-text-dim", children: "Timeline" }),
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ c.jsx("button", { className: "text-[10px] px-2 py-0.5 rounded bg-matchbox-accent/20 text-matchbox-accent border border-matchbox-accent/30", children: e.name }),
          /* @__PURE__ */ c.jsx("button", { className: "text-[10px] px-2 py-0.5 rounded hover:bg-white/5 text-matchbox-text-dim border border-transparent", children: t.name })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ c.jsx(
          "button",
          {
            onClick: () => P(Math.max(10, b - 10)),
            className: "p-1 hover:bg-white/5 rounded text-matchbox-text-dim",
            children: /* @__PURE__ */ c.jsx(Mr, { size: 14 })
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: "text-[10px] font-mono text-matchbox-text-dim w-12 text-center", children: [
          b,
          "%"
        ] }),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            onClick: () => P(Math.min(400, b + 10)),
            className: "p-1 hover:bg-white/5 rounded text-matchbox-text-dim",
            children: /* @__PURE__ */ c.jsx(Nr, { size: 14 })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex-1 overflow-x-auto custom-scrollbar relative", children: [
      /* @__PURE__ */ c.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-10 pointer-events-none",
          style: { backgroundImage: "linear-gradient(to right, #2d333d 1px, transparent 1px)", backgroundSize: "40px 100%" }
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "div",
        {
          id: "timeline-tracks-container",
          className: ie(
            "h-full p-4 flex flex-col gap-2 transition-opacity duration-300",
            r ? "opacity-40 pointer-events-none" : "opacity-100"
          ),
          style: { width: `${pe + X + 100}px` },
          children: [
            /* @__PURE__ */ c.jsxs("div", { className: "flex items-end gap-4 h-6 mb-1", children: [
              /* @__PURE__ */ c.jsx("div", { className: "w-16 shrink-0" }),
              " ",
              /* @__PURE__ */ c.jsx("div", { className: "flex-1 h-full relative border-b border-white/10", children: Array.from({ length: Math.ceil(i / (b < 50 ? 50 : b < 150 ? 10 : 5)) + 1 }).map((k, O) => {
                const j = b < 50 ? 50 : b < 150 ? 10 : 5, _ = Math.min(O * j, i), C = _ % (j * 5) === 0 || _ === i, V = _ * K;
                return /* @__PURE__ */ c.jsxs(
                  "div",
                  {
                    className: "absolute bottom-0 flex flex-col items-center",
                    style: { left: `${V}px`, transform: "translateX(-50%)" },
                    children: [
                      C && /* @__PURE__ */ c.jsx("span", { className: "text-[8px] font-mono text-matchbox-text-dim mb-1 whitespace-nowrap", children: A(_) }),
                      /* @__PURE__ */ c.jsx("div", { className: ie(
                        "w-px bg-white/20",
                        C ? "h-2 bg-white/40" : "h-1"
                      ) })
                    ]
                  },
                  _
                );
              }) })
            ] }),
            [e, t].map((k, O) => /* @__PURE__ */ c.jsxs(
              "div",
              {
                className: "flex items-center gap-4",
                onContextMenu: (j) => x(j, k.id),
                children: [
                  /* @__PURE__ */ c.jsx("div", { className: "w-16 text-[10px] font-mono text-matchbox-text-dim shrink-0", children: k.name }),
                  /* @__PURE__ */ c.jsxs("div", { className: "flex-1 h-12 flex items-center relative", children: [
                    k.timeList.map((j, _) => {
                      const C = w.versionId === k.id && w.segmentIds.includes(j.id), V = C && w.segmentIds.length === 1 && o !== null;
                      return /* @__PURE__ */ c.jsxs(
                        "div",
                        {
                          onClick: (Y) => $(Y, k.id, j.id),
                          onContextMenu: (Y) => x(Y, k.id, j.id),
                          className: ie(
                            "h-12 border-y border-white/10 relative group/segment cursor-pointer transition-all overflow-hidden",
                            O === 0 ? "bg-matchbox-accent/20" : "bg-orange-500/20",
                            _ === 0 ? "rounded-l border-l" : "",
                            _ === k.timeList.length - 1 ? "rounded-r border-r" : "border-r border-r-white/20",
                            C ? "ring-1 ring-inset ring-white bg-white/10" : ""
                          ),
                          style: {
                            width: `${(j.endFrame - j.startFrame) * K}px`
                          },
                          children: [
                            /* @__PURE__ */ c.jsx("div", { className: "absolute inset-0 flex pointer-events-none opacity-40 grayscale-[0.5] group-hover/segment:grayscale-0 transition-all", children: Array.from({ length: Math.ceil((j.endFrame - j.startFrame) * K / B) }).map((Y, oe) => /* @__PURE__ */ c.jsx(
                              "img",
                              {
                                src: k.thumbnail,
                                className: "h-full object-cover border-r border-black/20",
                                style: { width: `${B}px` },
                                alt: "",
                                referrerPolicy: "no-referrer"
                              },
                              oe
                            )) }),
                            /* @__PURE__ */ c.jsxs("div", { className: "absolute top-0 left-0 right-0 h-5 bg-black/40 backdrop-blur-[2px] flex items-center px-2 text-[9px] font-medium text-white/90 truncate pointer-events-none border-b border-white/5", children: [
                              /* @__PURE__ */ c.jsxs("span", { className: "opacity-60 mr-1", children: [
                                n,
                                "_",
                                k.name,
                                "_"
                              ] }),
                              /* @__PURE__ */ c.jsx("span", { className: "text-white font-bold", children: j.name }),
                              /* @__PURE__ */ c.jsx("span", { className: "opacity-60", children: ".mov" })
                            ] }),
                            /* @__PURE__ */ c.jsx("div", { className: "absolute inset-0 bg-white/5 opacity-0 group-hover/segment:opacity-100 transition-opacity pointer-events-none" }),
                            V && /* @__PURE__ */ c.jsxs(
                              "div",
                              {
                                className: "absolute top-0 bottom-0 w-0.5 bg-yellow-400 z-40 cursor-ew-resize group/handle",
                                style: {
                                  left: `${(o - j.startFrame) * K}px`,
                                  transform: "translateX(-50%)"
                                },
                                onMouseDown: Z,
                                children: [
                                  /* @__PURE__ */ c.jsx("div", { className: "absolute -top-1.5 -left-1 w-2.5 h-2.5 bg-yellow-400 rounded-full shadow-lg group-hover/handle:scale-125 transition-transform" }),
                                  /* @__PURE__ */ c.jsx("div", { className: "absolute -bottom-1.5 -left-1 w-2.5 h-2.5 bg-yellow-400 rounded-full shadow-lg group-hover/handle:scale-125 transition-transform" }),
                                  /* @__PURE__ */ c.jsx("div", { className: "absolute -top-6 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[8px] font-bold px-1 rounded opacity-0 group-hover/handle:opacity-100 transition-opacity whitespace-nowrap", children: A(o) })
                                ]
                              }
                            )
                          ]
                        },
                        j.id
                      );
                    }),
                    (k.annotations || []).map((j) => /* @__PURE__ */ c.jsxs(
                      "div",
                      {
                        className: "absolute cursor-help group/ann z-20",
                        style: { left: `${j.frame * K}px`, transform: "translateX(-50%)" },
                        onClick: (_) => {
                          _.stopPropagation(), g(j.frame);
                        },
                        children: [
                          j.type === "auto" ? (
                            /* AI QC: Red Upward Triangle */
                            /* @__PURE__ */ c.jsx("div", { className: "w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-red-500 drop-shadow-[0_0_2px_rgba(239,68,68,0.5)]" })
                          ) : (
                            /* Manual: Blue Downward Triangle */
                            /* @__PURE__ */ c.jsx("div", { className: "w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-blue-400 drop-shadow-[0_0_2px_rgba(96,165,250,0.5)]" })
                          ),
                          /* @__PURE__ */ c.jsxs("div", { className: ie(
                            "absolute -top-8 left-1/2 -translate-x-1/2 text-white text-[8px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/ann:opacity-100 transition-opacity z-50 pointer-events-none",
                            j.type === "auto" ? "bg-red-500" : "bg-blue-400"
                          ), children: [
                            j.type === "auto" ? "AI QC: " : "Manual: ",
                            j.label,
                            " (",
                            A(j.frame),
                            ")"
                          ] })
                        ]
                      },
                      j.id
                    ))
                  ] })
                ]
              },
              `${k.id}-${O}`
            )),
            /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-4 mt-1", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "w-16 text-[9px] font-bold uppercase tracking-tighter text-red-500 shrink-0 flex items-center gap-1", children: [
                /* @__PURE__ */ c.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" }),
                "AI DIFFS"
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "flex-1 h-4 flex items-center relative bg-red-500/5 rounded border border-red-500/10", children: [
                p.map((k) => /* @__PURE__ */ c.jsxs(
                  "div",
                  {
                    className: "absolute cursor-help group/diff z-10",
                    style: { left: `${k.frame * K}px`, transform: "translateX(-50%)" },
                    title: k.description,
                    onClick: () => g(k.frame),
                    children: [
                      /* @__PURE__ */ c.jsx("div", { className: "w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-red-500 drop-shadow-[0_0_2px_rgba(239,68,68,0.5)]" }),
                      /* @__PURE__ */ c.jsxs("div", { className: "absolute -top-8 left-1/2 -translate-x-1/2 bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/diff:opacity-100 transition-opacity z-50 pointer-events-none", children: [
                        k.description,
                        " (",
                        A(k.frame),
                        ")"
                      ] })
                    ]
                  },
                  k.id
                )),
                v.map((k) => /* @__PURE__ */ c.jsxs(
                  "div",
                  {
                    className: "absolute cursor-help group/ann z-10",
                    style: { left: `${k.frame * K}px`, transform: "translateX(-50%)" },
                    title: k.label,
                    onClick: () => g(k.frame),
                    children: [
                      /* @__PURE__ */ c.jsx("div", { className: "w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-yellow-400 drop-shadow-[0_0_2px_rgba(250,204,21,0.5)]" }),
                      /* @__PURE__ */ c.jsxs("div", { className: "absolute -top-8 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[8px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/ann:opacity-100 transition-opacity z-50 pointer-events-none font-bold", children: [
                        k.label,
                        " (",
                        A(k.frame),
                        ")"
                      ] })
                    ]
                  },
                  k.id
                ))
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "div",
        {
          className: ie(
            "absolute top-0 bottom-0 w-px bg-white z-30 shadow-[0_0_10px_rgba(255,255,255,0.5)] cursor-ew-resize group/playhead",
            M ? "bg-matchbox-accent" : ""
          ),
          style: { left: `${X + s * K}px` },
          onMouseDown: J,
          children: [
            /* @__PURE__ */ c.jsx("div", { className: ie(
              "absolute -top-1 -left-1.5 w-3 h-3 bg-white rotate-45 shadow-sm transition-colors",
              M ? "bg-matchbox-accent" : ""
            ) }),
            /* @__PURE__ */ c.jsx("div", { className: "absolute top-0 bottom-0 w-px bg-white/20 -left-4 right-4 blur-sm pointer-events-none" }),
            /* @__PURE__ */ c.jsx("div", { className: "absolute -top-6 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] font-bold px-1 rounded opacity-0 group-hover/playhead:opacity-100 transition-opacity pointer-events-none whitespace-nowrap", children: A(s) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ c.jsx(jt, { children: I.visible && /* @__PURE__ */ c.jsxs(
      Ee.div,
      {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
        className: "fixed z-[100] bg-matchbox-panel border border-matchbox-border rounded-lg shadow-2xl py-1 min-w-[160px]",
        style: { left: I.x, top: I.y },
        onClick: (k) => k.stopPropagation(),
        children: [
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              onClick: () => {
                h(), R();
              },
              className: "w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors",
              children: [
                /* @__PURE__ */ c.jsx(Er, { size: 14, className: "text-matchbox-text-dim" }),
                /* @__PURE__ */ c.jsx("span", { children: "Play / Pause" })
              ]
            }
          ),
          /* @__PURE__ */ c.jsx("div", { className: "h-px bg-matchbox-border my-1 mx-2" }),
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              onClick: () => W(I.versionId),
              className: "w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors",
              children: [
                /* @__PURE__ */ c.jsx(xl, { size: 14, className: "text-matchbox-text-dim" }),
                /* @__PURE__ */ c.jsx("span", { children: o !== null ? "Split at Handle" : "Split at Playhead" })
              ]
            }
          ),
          I.segmentId && /* @__PURE__ */ c.jsx("div", { className: "border-t border-matchbox-border mt-1 pt-1", children: F ? /* @__PURE__ */ c.jsxs("form", { onSubmit: ne, className: "px-3 py-2", children: [
            /* @__PURE__ */ c.jsx(
              "input",
              {
                autoFocus: !0,
                type: "text",
                value: T,
                onChange: (k) => L(k.target.value),
                onBlur: () => !T.trim() && y(!1),
                className: "w-full bg-black/40 border border-matchbox-accent/50 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-matchbox-accent",
                placeholder: "Enter name..."
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { className: "flex justify-end gap-2 mt-2", children: [
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => y(!1),
                  className: "text-[10px] text-matchbox-text-dim hover:text-white",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "submit",
                  className: "text-[10px] text-matchbox-accent font-bold",
                  children: "Save"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ c.jsxs(
            "button",
            {
              onClick: () => y(!0),
              className: "w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors",
              children: [
                /* @__PURE__ */ c.jsx("div", { className: "w-3.5 h-3.5 border border-matchbox-text-dim rounded-[2px] flex items-center justify-center text-[8px] font-bold", children: "T" }),
                /* @__PURE__ */ c.jsx("span", { children: "Rename Segment" })
              ]
            }
          ) }),
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              onClick: () => q(I.versionId),
              disabled: w.versionId !== I.versionId || w.segmentIds.length < 2,
              className: "w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors disabled:opacity-30 disabled:hover:bg-transparent",
              children: [
                /* @__PURE__ */ c.jsx(al, { size: 14, className: "text-matchbox-text-dim" }),
                /* @__PURE__ */ c.jsx("span", { children: "Merge Selected" })
              ]
            }
          )
        ]
      }
    ) })
  ] });
};
function Sm(e) {
  const [t, n] = ae(!1), [s, i] = ae(0), r = () => n(!t);
  return je(() => {
    let o;
    return t && (o = setInterval(() => {
      i((a) => (a + 1) % e);
    }, 1e3 / 24)), () => clearInterval(o);
  }, [t, e]), {
    isPlaying: t,
    currentTime: s,
    setCurrentTime: i,
    togglePlay: r
  };
}
function Pm(e) {
  const [t, n] = ae({ left: 33.33, middle: 33.34, right: 33.33 }), [s, i] = ae(null), r = (o) => {
    if (!e.current || !s) return;
    const a = e.current.getBoundingClientRect(), l = o.clientX - a.left, d = a.width, u = l / d * 100;
    if (s === "left") {
      const f = Math.max(5, Math.min(u, 100 - t.right - 10));
      n((h) => ({
        ...h,
        left: f,
        middle: 100 - f - h.right
      }));
    } else if (s === "right") {
      const f = Math.max(5, Math.min(100 - u, 100 - t.left - 10));
      n((h) => ({
        ...h,
        right: f,
        middle: 100 - h.left - f
      }));
    }
  };
  return je(() => {
    if (s) {
      window.addEventListener("mousemove", r);
      const o = () => i(null);
      return window.addEventListener("mouseup", o), () => {
        window.removeEventListener("mousemove", r), window.removeEventListener("mouseup", o);
      };
    }
  }, [s, t]), {
    paneWidths: t,
    setPaneWidths: n,
    setIsDraggingDivider: i
  };
}
const Am = async (e, t) => (await new Promise((n) => setTimeout(n, 800)), [
  {
    id: "diff-1",
    frame: 24,
    boundingBox: { x: 20, y: 30, width: 15, height: 10 },
    confidence: 0.92,
    description: "Color shift detected in background"
  },
  {
    id: "diff-2",
    frame: 45,
    boundingBox: { x: 75, y: 20, width: 10, height: 15 },
    confidence: 0.85,
    description: "Shadow mismatch on character"
  },
  {
    id: "diff-3",
    frame: 120,
    boundingBox: { x: 60, y: 45, width: 20, height: 25 },
    confidence: 0.88,
    description: "Object mismatch: missing prop"
  },
  {
    id: "diff-4",
    frame: 185,
    boundingBox: { x: 40, y: 10, width: 30, height: 20 },
    confidence: 0.78,
    description: "Texture artifacting on ceiling"
  },
  {
    id: "diff-5",
    frame: 200,
    boundingBox: { x: 10, y: 70, width: 12, height: 15 },
    confidence: 0.95,
    description: "Edge artifacting"
  }
]), Cm = async (e) => (await new Promise((t) => setTimeout(t, 300)), {
  ...e,
  id: `manual-${Math.random().toString(36).substr(2, 9)}`
});
let Pt = {};
const as = /* @__PURE__ */ new Set();
function Mm() {
  return Pt;
}
function Vm(e) {
  Pt = { ...Pt, ...e };
  for (const t of as) t(Pt);
}
function Nm(e) {
  return as.add(e), e(Pt), () => {
    as.delete(e);
  };
}
function Tr(e, t) {
  const n = e.trim().replace(/\/$/, "");
  return n ? `${n}${t.startsWith("/") ? "" : "/"}${t}` : t;
}
function Em({
  apiBaseUrl: e,
  initialShot: t,
  projectCode: n,
  totalFrames: s,
  fetchShot: i,
  persistVersionUpdate: r,
  playerBorderColors: o
}) {
  var oe, ke;
  const a = Ge(), [l, d] = ae(t), [u, f] = ae(((oe = t == null ? void 0 : t.versions) == null ? void 0 : oe[0]) ?? null), [h, m] = ae(((ke = t == null ? void 0 : t.versions) == null ? void 0 : ke[1]) ?? null), [p, v] = ae(!0), [g, b] = ae("history"), [P, w] = ae(null), [S, T] = ae({
    active: !1,
    progress: 0,
    target: null
  }), [L, F] = ae(!1), [y, M] = ae(null), [U, I] = ae(null), [Q, ce] = ae(!1), [pe, K] = ae([]), [X, B] = ae((t == null ? void 0 : t.differences) ?? []), [Z, J] = ae(100), A = we(null), { isPlaying: x, currentTime: R, setCurrentTime: $, togglePlay: W } = Sm(s), { paneWidths: q, setPaneWidths: ne, setIsDraggingDivider: k } = Pm(A);
  je(() => {
    var G, ee;
    t && (d(t), f(((G = t.versions) == null ? void 0 : G[0]) ?? null), m(((ee = t.versions) == null ? void 0 : ee[1]) ?? null), B(t.differences ?? []));
  }, [t]), je(() => {
    if (t) return;
    let G = !1;
    return (async () => {
      var H, de;
      try {
        const Oe = await (i ? i() : fetch(Tr(e, "/api/shot")).then(async (pt) => {
          if (!pt.ok) throw new Error(`GET /api/shot failed: ${pt.status}`);
          return pt.json();
        }));
        if (G) return;
        d(Oe), f(((H = Oe.versions) == null ? void 0 : H[0]) ?? null), m(((de = Oe.versions) == null ? void 0 : de[1]) ?? null), B(Oe.differences ?? []);
      } catch (Oe) {
        G || console.error("Failed to fetch shot data:", Oe);
      }
    })(), () => {
      G = !0;
    };
  }, [e, i, t]), je(() => {
    u && h && (async () => {
      const ee = await Am(u.id, h.id);
      B(ee);
    })();
  }, [u == null ? void 0 : u.id, h == null ? void 0 : h.id]);
  const O = async (G, ee) => {
    const H = await Cm(G);
    ee ? Y(ee, {
      annotations: [
        ...(u == null ? void 0 : u.id) === ee ? u.annotations || [] : (h == null ? void 0 : h.id) === ee ? h.annotations || [] : [],
        H
      ]
    }) : K((de) => [...de, H]);
  }, j = (G, ee, H) => {
    w(null), T({ active: !0, progress: 0, target: ee }), H != null && H.blockUI && F(!0);
    let de = 0;
    const Oe = setInterval(() => {
      de += Math.random() * 15, de >= 100 ? (de = 100, T({ active: !1, progress: 100, target: null }), ee === "A" ? f(G) : m(G), F(!1), clearInterval(Oe)) : T((pt) => ({ ...pt, progress: de }));
    }, 150);
  }, _ = (G, ee) => {
    G.preventDefault(), w(null);
    const H = G.dataTransfer.getData("version");
    if (H) {
      const de = JSON.parse(H);
      j(de, ee, ee === "B" ? { blockUI: !0 } : void 0);
    }
  }, C = (G, ee) => {
    G.preventDefault(), w(ee);
  }, V = () => {
    w(null);
  }, Y = async (G, ee) => {
    (u == null ? void 0 : u.id) === G && f((H) => H ? { ...H, ...ee } : null), (h == null ? void 0 : h.id) === G && m((H) => H ? { ...H, ...ee } : null), d((H) => H ? {
      ...H,
      versions: H.versions.map((de) => de.id === G ? { ...de, ...ee } : de)
    } : null);
    try {
      if (r) {
        await r(G, ee);
        return;
      }
      const H = await fetch(Tr(e, `/api/version/${G}`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ee)
      });
      if (!H.ok) {
        const de = await H.json().catch(() => ({}));
        console.error("[Client] Failed to persist version updates:", de);
      }
    } catch (H) {
      console.error("[Client] Error persisting version updates:", H);
    }
  };
  return !l || !u || !h ? /* @__PURE__ */ c.jsx("div", { className: "flex items-center justify-center h-screen bg-matchbox-bg text-matchbox-text", children: /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
    /* @__PURE__ */ c.jsx("div", { className: "w-12 h-12 border-4 border-matchbox-accent border-t-transparent rounded-full animate-spin" }),
    /* @__PURE__ */ c.jsx("p", { className: "text-sm font-medium animate-pulse", children: a("app.initializing") })
  ] }) }) : /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col h-screen bg-matchbox-bg text-matchbox-text overflow-hidden relative", children: [
    /* @__PURE__ */ c.jsx(Nl, { projectCode: n, shotCode: l.code }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ c.jsxs("main", { className: "flex-1 flex flex-col min-w-0 relative", children: [
        /* @__PURE__ */ c.jsx(
          gm,
          {
            playerRef: A,
            versionA: u,
            versionB: h,
            borderColors: o,
            paneWidths: q,
            loadingState: S,
            isDraggingOver: P,
            currentTime: R,
            isPlaying: x,
            localSplitFrame: y,
            localSplitVersionId: U,
            isDraggingHandle: Q,
            annotations: pe,
            differences: X,
            onAddAnnotation: O,
            onDrop: _,
            onDragOver: C,
            onDragLeave: V,
            onDividerMouseDown: k,
            onResetLayout: () => ne({ left: 33.33, middle: 33.34, right: 33.33 })
          }
        ),
        /* @__PURE__ */ c.jsx(
          bm,
          {
            isPlaying: x,
            currentTime: R,
            totalFrames: s,
            onTogglePlay: W,
            onSeek: $
          }
        ),
        /* @__PURE__ */ c.jsx(
          jm,
          {
            versionA: u,
            versionB: h,
            shotCode: l.code,
            currentTime: R,
            setCurrentTime: $,
            totalFrames: s,
            isLoading: S.active,
            localSplitFrame: y,
            setLocalSplitFrame: M,
            localSplitVersionId: U,
            setLocalSplitVersionId: I,
            isDraggingHandle: Q,
            setIsDraggingHandle: ce,
            onTogglePlay: W,
            onUpdateVersion: Y,
            differences: X,
            annotations: pe,
            zoom: Z,
            setZoom: J
          }
        )
      ] }),
      /* @__PURE__ */ c.jsx(
        Tm,
        {
          isOpen: p,
          onToggle: () => v(!p),
          activeTab: g,
          onTabChange: b,
          versions: l.versions,
          activeVersionAId: u.id,
          onSelectA: (G) => j(G, "A"),
          onSelectB: (G) => j(G, "B"),
          versionA: u,
          versionB: h,
          differences: X,
          annotations: pe,
          onSeek: $
        }
      )
    ] }),
    /* @__PURE__ */ c.jsx(Wa, {}),
    L && S.active && /* @__PURE__ */ c.jsx("div", { className: "fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center", children: /* @__PURE__ */ c.jsxs("div", { className: "w-[360px] max-w-[90vw] bg-matchbox-bg border border-matchbox-border rounded-2xl shadow-2xl p-6", children: [
      /* @__PURE__ */ c.jsx("div", { className: "text-xs font-mono text-matchbox-text-dim uppercase tracking-widest mb-3", children: a("player.syncing") }),
      /* @__PURE__ */ c.jsx("div", { className: "w-full h-2 bg-black/40 rounded-full overflow-hidden mb-4", children: /* @__PURE__ */ c.jsx("div", { className: "h-full bg-matchbox-accent", style: { width: `${S.progress}%` } }) }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-baseline justify-between", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "text-3xl font-mono font-bold text-matchbox-accent", children: [
          Math.round(S.progress),
          "%"
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "text-[10px] font-mono text-matchbox-text-dim", children: a("player.comparison") })
      ] })
    ] }) })
  ] });
}
function Lm({
  apiBaseUrl: e = "",
  initialShot: t = null,
  projectCode: n = "NEON_CITY_2077",
  totalFrames: s = 240,
  fetchShot: i,
  persistVersionUpdate: r,
  lang: o,
  i18nJson: a,
  i18nModuleName: l,
  i18nResources: d,
  playerBorderColors: u,
  useRuntimeConfig: f = !0
}) {
  const [h, m] = ae(() => f ? Mm() : {});
  je(() => {
    if (f)
      return Nm(m);
  }, [f]);
  const p = o ?? h.lang, v = l ?? h.i18nModuleName ?? n, g = a ?? h.i18nJson, b = { ...h.i18nResources ?? {}, ...d ?? {} }, P = {
    a: "#3b82f6",
    b: "#3b82f6",
    c: "#ef4444",
    ...h.playerBorderColors ?? {},
    ...u ?? {}
  };
  return /* @__PURE__ */ c.jsx(
    $a,
    {
      language: p,
      initialLanguage: p,
      moduleName: v,
      externalJson: g,
      resources: b,
      children: /* @__PURE__ */ c.jsx(
        Em,
        {
          apiBaseUrl: e,
          initialShot: t,
          projectCode: n,
          totalFrames: s,
          fetchShot: i,
          persistVersionUpdate: r,
          playerBorderColors: P
        }
      )
    }
  );
}
export {
  Lm as MatchboxPage,
  Mm as getMatchboxRuntimeConfig,
  Vm as setMatchboxRuntimeConfig,
  Nm as subscribeMatchboxRuntimeConfig
};
