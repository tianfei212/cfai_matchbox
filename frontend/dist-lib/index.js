import * as on from "react";
import ce, { useState as re, useCallback as Yt, useEffect as we, useMemo as _e, createContext as Ze, useContext as pe, forwardRef as rs, createElement as Ht, useRef as ye, useLayoutEffect as Ea, useId as os, useInsertionEffect as as, Children as Da, isValidElement as Ra, Fragment as kr, Component as Va } from "react";
var Rt = { exports: {} }, ft = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zs;
function La() {
  if (zs) return ft;
  zs = 1;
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
  return ft.Fragment = t, ft.jsx = n, ft.jsxs = n, ft;
}
var mt = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $s;
function Ia() {
  return $s || ($s = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(y) {
      if (y == null) return null;
      if (typeof y == "function")
        return y.$$typeof === U ? null : y.displayName || y.name || null;
      if (typeof y == "string") return y;
      switch (y) {
        case x:
          return "Fragment";
        case S:
          return "Profiler";
        case v:
          return "StrictMode";
        case R:
          return "Suspense";
        case z:
          return "SuspenseList";
        case I:
          return "Activity";
      }
      if (typeof y == "object")
        switch (typeof y.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), y.$$typeof) {
          case w:
            return "Portal";
          case P:
            return y.displayName || "Context";
          case b:
            return (y._context.displayName || "Context") + ".Consumer";
          case T:
            var L = y.render;
            return y = y.displayName, y || (y = L.displayName || L.name || "", y = y !== "" ? "ForwardRef(" + y + ")" : "ForwardRef"), y;
          case g:
            return L = y.displayName || null, L !== null ? L : e(y.type) || "Memo";
          case D:
            L = y._payload, y = y._init;
            try {
              return e(y(L));
            } catch {
            }
        }
      return null;
    }
    function t(y) {
      return "" + y;
    }
    function n(y) {
      try {
        t(y);
        var L = !1;
      } catch {
        L = !0;
      }
      if (L) {
        L = console;
        var H = L.error, X = typeof Symbol == "function" && Symbol.toStringTag && y[Symbol.toStringTag] || y.constructor.name || "Object";
        return H.call(
          L,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          X
        ), t(y);
      }
    }
    function s(y) {
      if (y === x) return "<>";
      if (typeof y == "object" && y !== null && y.$$typeof === D)
        return "<...>";
      try {
        var L = e(y);
        return L ? "<" + L + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function i() {
      var y = J.A;
      return y === null ? null : y.getOwner();
    }
    function r() {
      return Error("react-stack-top-frame");
    }
    function o(y) {
      if (he.call(y, "key")) {
        var L = Object.getOwnPropertyDescriptor(y, "key").get;
        if (L && L.isReactWarning) return !1;
      }
      return y.key !== void 0;
    }
    function a(y, L) {
      function H() {
        q || (q = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          L
        ));
      }
      H.isReactWarning = !0, Object.defineProperty(y, "key", {
        get: H,
        configurable: !0
      });
    }
    function l() {
      var y = e(this.type);
      return W[y] || (W[y] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), y = this.props.ref, y !== void 0 ? y : null;
    }
    function c(y, L, H, X, Q, Z) {
      var k = H.ref;
      return y = {
        $$typeof: p,
        type: y,
        key: L,
        props: H,
        _owner: X
      }, (k !== void 0 ? k : null) !== null ? Object.defineProperty(y, "ref", {
        enumerable: !1,
        get: l
      }) : Object.defineProperty(y, "ref", { enumerable: !1, value: null }), y._store = {}, Object.defineProperty(y._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(y, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(y, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: Q
      }), Object.defineProperty(y, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: Z
      }), Object.freeze && (Object.freeze(y.props), Object.freeze(y)), y;
    }
    function u(y, L, H, X, Q, Z) {
      var k = L.children;
      if (k !== void 0)
        if (X)
          if (fe(k)) {
            for (X = 0; X < k.length; X++)
              h(k[X]);
            Object.freeze && Object.freeze(k);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else h(k);
      if (he.call(L, "key")) {
        k = e(y);
        var O = Object.keys(L).filter(function(C) {
          return C !== "key";
        });
        X = 0 < O.length ? "{key: someKey, " + O.join(": ..., ") + ": ...}" : "{key: someKey}", A[k + X] || (O = 0 < O.length ? "{" + O.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          X,
          k,
          O,
          k
        ), A[k + X] = !0);
      }
      if (k = null, H !== void 0 && (n(H), k = "" + H), o(L) && (n(L.key), k = "" + L.key), "key" in L) {
        H = {};
        for (var j in L)
          j !== "key" && (H[j] = L[j]);
      } else H = L;
      return k && a(
        H,
        typeof y == "function" ? y.displayName || y.name || "Unknown" : y
      ), c(
        y,
        k,
        H,
        i(),
        Q,
        Z
      );
    }
    function h(y) {
      f(y) ? y._store && (y._store.validated = 1) : typeof y == "object" && y !== null && y.$$typeof === D && (y._payload.status === "fulfilled" ? f(y._payload.value) && y._payload.value._store && (y._payload.value._store.validated = 1) : y._store && (y._store.validated = 1));
    }
    function f(y) {
      return typeof y == "object" && y !== null && y.$$typeof === p;
    }
    var m = ce, p = Symbol.for("react.transitional.element"), w = Symbol.for("react.portal"), x = Symbol.for("react.fragment"), v = Symbol.for("react.strict_mode"), S = Symbol.for("react.profiler"), b = Symbol.for("react.consumer"), P = Symbol.for("react.context"), T = Symbol.for("react.forward_ref"), R = Symbol.for("react.suspense"), z = Symbol.for("react.suspense_list"), g = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), I = Symbol.for("react.activity"), U = Symbol.for("react.client.reference"), J = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, he = Object.prototype.hasOwnProperty, fe = Array.isArray, Y = console.createTask ? console.createTask : function() {
      return null;
    };
    m = {
      react_stack_bottom_frame: function(y) {
        return y();
      }
    };
    var q, W = {}, K = m.react_stack_bottom_frame.bind(
      m,
      r
    )(), te = Y(s(r)), A = {};
    mt.Fragment = x, mt.jsx = function(y, L, H) {
      var X = 1e4 > J.recentlyCreatedOwnerStacks++;
      return u(
        y,
        L,
        H,
        !1,
        X ? Error("react-stack-top-frame") : K,
        X ? Y(s(y)) : te
      );
    }, mt.jsxs = function(y, L, H) {
      var X = 1e4 > J.recentlyCreatedOwnerStacks++;
      return u(
        y,
        L,
        H,
        !0,
        X ? Error("react-stack-top-frame") : K,
        X ? Y(s(y)) : te
      );
    };
  })()), mt;
}
var Ws;
function Oa() {
  return Ws || (Ws = 1, process.env.NODE_ENV === "production" ? Rt.exports = La() : Rt.exports = Ia()), Rt.exports;
}
var d = Oa();
const Us = {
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
function Fa(e, t) {
  return t ? e.replace(/\{(\w+)\}/g, (n, s) => (t[s] ?? `{${s}}`).toString()) : e;
}
const Gs = "matchbox.lang", Tr = Ze(null);
function Xt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Sr(e, t = "") {
  if (!Xt(e)) return {};
  const n = {};
  for (const [s, i] of Object.entries(e)) {
    const r = t ? `${t}.${s}` : s;
    typeof i == "string" ? n[r] = i : Xt(i) && Object.assign(n, Sr(i, r));
  }
  return n;
}
function Ks(e, t, n) {
  if (!t || !Xt(e)) return null;
  const s = e[t];
  if (!s) return null;
  if (Xt(s) && (s.en || s["zh-CN"])) {
    const i = s[n];
    return i ? Sr(i) : null;
  }
  return null;
}
function Ba({
  children: e,
  initialLanguage: t,
  language: n,
  moduleName: s,
  externalJson: i,
  resources: r,
  persistLanguage: o = !0
}) {
  const a = s ? `${Gs}.${s}` : Gs, [l, c] = re(() => {
    if (t) return t;
    if (!o)
      return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh-CN" : "en";
    const p = localStorage.getItem(a);
    return p === "en" || p === "zh-CN" ? p : (navigator.language || "").toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }), u = Yt((p) => {
    c(p), o && localStorage.setItem(a, p);
  }, [o, a]), h = n ?? l;
  we(() => {
    document.documentElement.lang = h;
  }, [h]);
  const f = Yt(
    (p, w) => {
      const x = Ks(i, s, h), v = {
        ...Us.en ?? {},
        ...Us[h] ?? {},
        ...(r == null ? void 0 : r.en) ?? {},
        ...(r == null ? void 0 : r[h]) ?? {},
        ...s ? Ks(i, s, "en") ?? {} : {},
        ...x ?? {}
      };
      return Fa(v[p] ?? p, w);
    },
    [i, h, s, r]
  ), m = _e(() => ({ language: h, setLanguage: u, t: f }), [h, u, f]);
  return /* @__PURE__ */ d.jsx(Tr.Provider, { value: m, children: e });
}
function _a() {
  const e = pe(Tr);
  if (!e) throw new Error("useI18n must be used within I18nProvider");
  return e;
}
function $e() {
  return _a().t;
}
const za = () => {
  const e = $e();
  return /* @__PURE__ */ d.jsxs("footer", { className: "h-6 bg-matchbox-panel border-t border-matchbox-border flex items-center justify-between px-3 shrink-0", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ d.jsx("div", { className: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse" }),
        /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter", children: e("footer.serverConnected") })
      ] }),
      /* @__PURE__ */ d.jsx("div", { className: "h-3 w-px bg-matchbox-border" }),
      /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter", children: e("footer.cache", { used: "4.2GB", total: "10GB" }) })
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter", children: e("footer.user", { user: "User1" }) }),
      /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter", children: "CAFAI v2.4.1-stable" })
    ] })
  ] });
};
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $a = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Wa = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), Ys = (e) => {
  const t = Wa(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, jr = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim(), Ua = (e) => {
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
var Ga = {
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
const Ka = rs(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: s,
    className: i = "",
    children: r,
    iconNode: o,
    ...a
  }, l) => Ht(
    "svg",
    {
      ref: l,
      ...Ga,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: s ? Number(n) * 24 / Number(t) : n,
      className: jr("lucide", i),
      ...!r && !Ua(a) && { "aria-hidden": "true" },
      ...a
    },
    [
      ...o.map(([c, u]) => Ht(c, u)),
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
const de = (e, t) => {
  const n = rs(
    ({ className: s, ...i }, r) => Ht(Ka, {
      ref: r,
      iconNode: t,
      className: jr(
        `lucide-${$a(Ys(e))}`,
        `lucide-${e}`,
        s
      ),
      ...i
    })
  );
  return n.displayName = Ys(e), n;
};
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ya = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Ha = de("check", Ya);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xa = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]], Pr = de("chevron-left", Xa);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qa = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], Ar = de("chevron-right", qa);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Za = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Ja = de("circle-alert", Za);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qa = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], el = de("circle-check", Qa);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tl = [
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
], nl = de("clock", tl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sl = [
  ["path", { d: "M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1", key: "1l7d7l" }],
  ["path", { d: "M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1", key: "9955pe" }],
  ["path", { d: "m7 15 3 3", key: "4hkfgk" }],
  ["path", { d: "m7 21 3-3H5a2 2 0 0 1-2-2v-2", key: "1xljwe" }],
  ["rect", { x: "14", y: "14", width: "7", height: "7", rx: "1", key: "1cdgtw" }],
  ["rect", { x: "3", y: "3", width: "7", height: "7", rx: "1", key: "zi3rio" }]
], il = de("combine", sl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rl = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
  ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
], ol = de("ellipsis-vertical", rl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const al = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
], ll = de("maximize-2", al);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cl = [
  ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
  ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
], dl = de("pause", cl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ul = [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
], Cr = de("play", ul);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hl = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], un = de("plus", hl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fl = [
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
  ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
], ml = de("scissors", fl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pl = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
], gl = de("search", pl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xl = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], bl = de("settings", xl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yl = [
  [
    "path",
    {
      d: "M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",
      key: "15892j"
    }
  ],
  ["path", { d: "M3 20V4", key: "1ptbpl" }]
], vl = de("skip-back", yl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wl = [
  ["path", { d: "M21 4v16", key: "7j8fe9" }],
  [
    "path",
    {
      d: "M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",
      key: "zs4d6"
    }
  ]
], kl = de("skip-forward", wl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tl = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
], Sl = de("user", Tl);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jl = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Pl = de("x", jl), Al = ({ projectCode: e, shotCode: t }) => {
  const n = $e();
  return /* @__PURE__ */ d.jsxs("header", { className: "h-14 border-b border-matchbox-border flex items-center justify-between px-4 bg-matchbox-panel shrink-0", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-6", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ d.jsx("div", { className: "w-8 h-8 bg-matchbox-accent rounded flex items-center justify-center font-bold text-white", children: "C" }),
        /* @__PURE__ */ d.jsx("span", { className: "font-semibold tracking-tight", children: "CFFAI" })
      ] }),
      /* @__PURE__ */ d.jsx("div", { className: "h-6 w-px bg-matchbox-border" }),
      /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ d.jsx("span", { className: "text-matchbox-text-dim text-sm uppercase tracking-widest font-mono", children: n("header.project") }),
        /* @__PURE__ */ d.jsx("span", { className: "text-sm font-medium", children: e })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ d.jsx("span", { className: "text-matchbox-text-dim text-sm uppercase tracking-widest font-mono", children: n("header.shot") }),
        /* @__PURE__ */ d.jsx("span", { className: "text-sm font-bold text-matchbox-accent", children: t })
      ] })
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2 bg-black/20 px-3 py-1 rounded border border-matchbox-border", children: [
        /* @__PURE__ */ d.jsx(gl, { size: 14, className: "text-matchbox-text-dim" }),
        /* @__PURE__ */ d.jsx(
          "input",
          {
            type: "text",
            placeholder: n("header.searchPlaceholder"),
            className: "bg-transparent border-none outline-none text-xs w-32 focus:w-48 transition-all"
          }
        )
      ] }),
      /* @__PURE__ */ d.jsx("button", { className: "p-2 hover:bg-white/5 rounded transition-colors", children: /* @__PURE__ */ d.jsx(bl, { size: 18, className: "text-matchbox-text-dim" }) }),
      /* @__PURE__ */ d.jsx("div", { className: "w-8 h-8 rounded-full bg-matchbox-accent/20 border border-matchbox-accent/40 flex items-center justify-center overflow-hidden", children: /* @__PURE__ */ d.jsx(Sl, { size: 16, className: "text-matchbox-accent" }) })
    ] })
  ] });
}, ls = Ze({});
function cs(e) {
  const t = ye(null);
  return t.current === null && (t.current = e()), t.current;
}
const Mr = typeof window < "u", Nr = Mr ? Ea : we, an = /* @__PURE__ */ Ze(null);
function ds(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function qt(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
const Ee = (e, t, n) => n > t ? t : n < e ? e : n;
function En(e, t) {
  return t ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}` : e;
}
let lt = () => {
}, Re = () => {
};
var wr;
typeof process < "u" && ((wr = process.env) == null ? void 0 : wr.NODE_ENV) !== "production" && (lt = (e, t, n) => {
  !e && typeof console < "u" && console.warn(En(t, n));
}, Re = (e, t, n) => {
  if (!e)
    throw new Error(En(t, n));
});
const Ve = {}, Er = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function Dr(e) {
  return typeof e == "object" && e !== null;
}
const Rr = (e) => /^0[^.\s]+$/u.test(e);
// @__NO_SIDE_EFFECTS__
function Vr(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const ke = /* @__NO_SIDE_EFFECTS__ */ (e) => e, Cl = (e, t) => (n) => t(e(n)), Mt = (...e) => e.reduce(Cl), St = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
  const s = t - e;
  return s === 0 ? 1 : (n - e) / s;
};
class us {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return ds(this.subscriptions, t), () => qt(this.subscriptions, t);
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
const Te = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, ve = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3;
function Lr(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const Hs = /* @__PURE__ */ new Set();
function hs(e, t, n) {
  e || Hs.has(t) || (console.warn(En(t, n)), Hs.add(t));
}
const Ir = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e, Ml = 1e-7, Nl = 12;
function El(e, t, n, s, i) {
  let r, o, a = 0;
  do
    o = t + (n - t) / 2, r = Ir(o, s, i) - e, r > 0 ? n = o : t = o;
  while (Math.abs(r) > Ml && ++a < Nl);
  return o;
}
function Nt(e, t, n, s) {
  if (e === t && n === s)
    return ke;
  const i = (r) => El(r, 0, 1, e, n);
  return (r) => r === 0 || r === 1 ? r : Ir(i(r), t, s);
}
const Or = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, Fr = (e) => (t) => 1 - e(1 - t), Br = /* @__PURE__ */ Nt(0.33, 1.53, 0.69, 0.99), fs = /* @__PURE__ */ Fr(Br), _r = /* @__PURE__ */ Or(fs), zr = (e) => (e *= 2) < 1 ? 0.5 * fs(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), ms = (e) => 1 - Math.sin(Math.acos(e)), $r = Fr(ms), Wr = Or(ms), Dl = /* @__PURE__ */ Nt(0.42, 0, 1, 1), Rl = /* @__PURE__ */ Nt(0, 0, 0.58, 1), Ur = /* @__PURE__ */ Nt(0.42, 0, 0.58, 1), Vl = (e) => Array.isArray(e) && typeof e[0] != "number", Gr = (e) => Array.isArray(e) && typeof e[0] == "number", Xs = {
  linear: ke,
  easeIn: Dl,
  easeInOut: Ur,
  easeOut: Rl,
  circIn: ms,
  circInOut: Wr,
  circOut: $r,
  backIn: fs,
  backInOut: _r,
  backOut: Br,
  anticipate: zr
}, Ll = (e) => typeof e == "string", qs = (e) => {
  if (Gr(e)) {
    Re(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [t, n, s, i] = e;
    return Nt(t, n, s, i);
  } else if (Ll(e))
    return Re(Xs[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), Xs[e];
  return e;
}, Vt = [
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
function Il(e, t) {
  let n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), i = !1, r = !1;
  const o = /* @__PURE__ */ new WeakSet();
  let a = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function l(u) {
    o.has(u) && (c.schedule(u), e()), u(a);
  }
  const c = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (u, h = !1, f = !1) => {
      const p = f && i ? n : s;
      return h && o.add(u), p.has(u) || p.add(u), u;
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
      i = !0, [n, s] = [s, n], n.forEach(l), n.clear(), i = !1, r && (r = !1, c.process(u));
    }
  };
  return c;
}
const Ol = 40;
function Kr(e, t) {
  let n = !1, s = !0;
  const i = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, r = () => n = !0, o = Vt.reduce((b, P) => (b[P] = Il(r), b), {}), { setup: a, read: l, resolveKeyframes: c, preUpdate: u, update: h, preRender: f, render: m, postRender: p } = o, w = () => {
    const b = Ve.useManualTiming ? i.timestamp : performance.now();
    n = !1, Ve.useManualTiming || (i.delta = s ? 1e3 / 60 : Math.max(Math.min(b - i.timestamp, Ol), 1)), i.timestamp = b, i.isProcessing = !0, a.process(i), l.process(i), c.process(i), u.process(i), h.process(i), f.process(i), m.process(i), p.process(i), i.isProcessing = !1, n && t && (s = !1, e(w));
  }, x = () => {
    n = !0, s = !0, i.isProcessing || e(w);
  };
  return { schedule: Vt.reduce((b, P) => {
    const T = o[P];
    return b[P] = (R, z = !1, g = !1) => (n || x(), T.schedule(R, z, g)), b;
  }, {}), cancel: (b) => {
    for (let P = 0; P < Vt.length; P++)
      o[Vt[P]].cancel(b);
  }, state: i, steps: o };
}
const { schedule: ee, cancel: ze, state: me, steps: hn } = /* @__PURE__ */ Kr(typeof requestAnimationFrame < "u" ? requestAnimationFrame : ke, !0);
let zt;
function Fl() {
  zt = void 0;
}
const xe = {
  now: () => (zt === void 0 && xe.set(me.isProcessing || Ve.useManualTiming ? me.timestamp : performance.now()), zt),
  set: (e) => {
    zt = e, queueMicrotask(Fl);
  }
}, Yr = (e) => (t) => typeof t == "string" && t.startsWith(e), Hr = /* @__PURE__ */ Yr("--"), Bl = /* @__PURE__ */ Yr("var(--"), ps = (e) => Bl(e) ? _l.test(e.split("/*")[0].trim()) : !1, _l = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Zs(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
const ct = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: (e) => e
}, jt = {
  ...ct,
  transform: (e) => Ee(0, 1, e)
}, Lt = {
  ...ct,
  default: 1
}, yt = (e) => Math.round(e * 1e5) / 1e5, gs = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function zl(e) {
  return e == null;
}
const $l = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, xs = (e, t) => (n) => !!(typeof n == "string" && $l.test(n) && n.startsWith(e) || t && !zl(n) && Object.prototype.hasOwnProperty.call(n, t)), Xr = (e, t, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [i, r, o, a] = s.match(gs);
  return {
    [e]: parseFloat(i),
    [t]: parseFloat(r),
    [n]: parseFloat(o),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, Wl = (e) => Ee(0, 255, e), fn = {
  ...ct,
  transform: (e) => Math.round(Wl(e))
}, He = {
  test: /* @__PURE__ */ xs("rgb", "red"),
  parse: /* @__PURE__ */ Xr("red", "green", "blue"),
  transform: ({ red: e, green: t, blue: n, alpha: s = 1 }) => "rgba(" + fn.transform(e) + ", " + fn.transform(t) + ", " + fn.transform(n) + ", " + yt(jt.transform(s)) + ")"
};
function Ul(e) {
  let t = "", n = "", s = "", i = "";
  return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), s = e.substring(5, 7), i = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), s = e.substring(3, 4), i = e.substring(4, 5), t += t, n += n, s += s, i += i), {
    red: parseInt(t, 16),
    green: parseInt(n, 16),
    blue: parseInt(s, 16),
    alpha: i ? parseInt(i, 16) / 255 : 1
  };
}
const Dn = {
  test: /* @__PURE__ */ xs("#"),
  parse: Ul,
  transform: He.transform
}, Et = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
  test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
  parse: parseFloat,
  transform: (t) => `${t}${e}`
}), Oe = /* @__PURE__ */ Et("deg"), Ne = /* @__PURE__ */ Et("%"), N = /* @__PURE__ */ Et("px"), Gl = /* @__PURE__ */ Et("vh"), Kl = /* @__PURE__ */ Et("vw"), Js = {
  ...Ne,
  parse: (e) => Ne.parse(e) / 100,
  transform: (e) => Ne.transform(e * 100)
}, et = {
  test: /* @__PURE__ */ xs("hsl", "hue"),
  parse: /* @__PURE__ */ Xr("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: t, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(e) + ", " + Ne.transform(yt(t)) + ", " + Ne.transform(yt(n)) + ", " + yt(jt.transform(s)) + ")"
}, oe = {
  test: (e) => He.test(e) || Dn.test(e) || et.test(e),
  parse: (e) => He.test(e) ? He.parse(e) : et.test(e) ? et.parse(e) : Dn.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? He.transform(e) : et.transform(e),
  getAnimatableNone: (e) => {
    const t = oe.parse(e);
    return t.alpha = 0, oe.transform(t);
  }
}, Yl = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Hl(e) {
  var t, n;
  return isNaN(e) && typeof e == "string" && (((t = e.match(gs)) == null ? void 0 : t.length) || 0) + (((n = e.match(Yl)) == null ? void 0 : n.length) || 0) > 0;
}
const qr = "number", Zr = "color", Xl = "var", ql = "var(", Qs = "${}", Zl = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Pt(e) {
  const t = e.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, i = [];
  let r = 0;
  const a = t.replace(Zl, (l) => (oe.test(l) ? (s.color.push(r), i.push(Zr), n.push(oe.parse(l))) : l.startsWith(ql) ? (s.var.push(r), i.push(Xl), n.push(l)) : (s.number.push(r), i.push(qr), n.push(parseFloat(l))), ++r, Qs)).split(Qs);
  return { values: n, split: a, indexes: s, types: i };
}
function Jr(e) {
  return Pt(e).values;
}
function Qr(e) {
  const { split: t, types: n } = Pt(e), s = t.length;
  return (i) => {
    let r = "";
    for (let o = 0; o < s; o++)
      if (r += t[o], i[o] !== void 0) {
        const a = n[o];
        a === qr ? r += yt(i[o]) : a === Zr ? r += oe.transform(i[o]) : r += i[o];
      }
    return r;
  };
}
const Jl = (e) => typeof e == "number" ? 0 : oe.test(e) ? oe.getAnimatableNone(e) : e;
function Ql(e) {
  const t = Jr(e);
  return Qr(e)(t.map(Jl));
}
const Pe = {
  test: Hl,
  parse: Jr,
  createTransformer: Qr,
  getAnimatableNone: Ql
};
function mn(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function ec({ hue: e, saturation: t, lightness: n, alpha: s }) {
  e /= 360, t /= 100, n /= 100;
  let i = 0, r = 0, o = 0;
  if (!t)
    i = r = o = n;
  else {
    const a = n < 0.5 ? n * (1 + t) : n + t - n * t, l = 2 * n - a;
    i = mn(l, a, e + 1 / 3), r = mn(l, a, e), o = mn(l, a, e - 1 / 3);
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(r * 255),
    blue: Math.round(o * 255),
    alpha: s
  };
}
function Zt(e, t) {
  return (n) => n > 0 ? t : e;
}
const ie = (e, t, n) => e + (t - e) * n, pn = (e, t, n) => {
  const s = e * e, i = n * (t * t - s) + s;
  return i < 0 ? 0 : Math.sqrt(i);
}, tc = [Dn, He, et], nc = (e) => tc.find((t) => t.test(e));
function ei(e) {
  const t = nc(e);
  if (lt(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !t)
    return !1;
  let n = t.parse(e);
  return t === et && (n = ec(n)), n;
}
const ti = (e, t) => {
  const n = ei(e), s = ei(t);
  if (!n || !s)
    return Zt(e, t);
  const i = { ...n };
  return (r) => (i.red = pn(n.red, s.red, r), i.green = pn(n.green, s.green, r), i.blue = pn(n.blue, s.blue, r), i.alpha = ie(n.alpha, s.alpha, r), He.transform(i));
}, Rn = /* @__PURE__ */ new Set(["none", "hidden"]);
function sc(e, t) {
  return Rn.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
function ic(e, t) {
  return (n) => ie(e, t, n);
}
function bs(e) {
  return typeof e == "number" ? ic : typeof e == "string" ? ps(e) ? Zt : oe.test(e) ? ti : ac : Array.isArray(e) ? eo : typeof e == "object" ? oe.test(e) ? ti : rc : Zt;
}
function eo(e, t) {
  const n = [...e], s = n.length, i = e.map((r, o) => bs(r)(r, t[o]));
  return (r) => {
    for (let o = 0; o < s; o++)
      n[o] = i[o](r);
    return n;
  };
}
function rc(e, t) {
  const n = { ...e, ...t }, s = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (s[i] = bs(e[i])(e[i], t[i]));
  return (i) => {
    for (const r in s)
      n[r] = s[r](i);
    return n;
  };
}
function oc(e, t) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    const r = t.types[i], o = e.indexes[r][s[r]], a = e.values[o] ?? 0;
    n[i] = a, s[r]++;
  }
  return n;
}
const ac = (e, t) => {
  const n = Pe.createTransformer(t), s = Pt(e), i = Pt(t);
  return s.indexes.var.length === i.indexes.var.length && s.indexes.color.length === i.indexes.color.length && s.indexes.number.length >= i.indexes.number.length ? Rn.has(e) && !i.values.length || Rn.has(t) && !s.values.length ? sc(e, t) : Mt(eo(oc(s, i), i.values), n) : (lt(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Zt(e, t));
};
function to(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number" ? ie(e, t, n) : bs(e)(e, t);
}
const lc = (e) => {
  const t = ({ timestamp: n }) => e(n);
  return {
    start: (n = !0) => ee.update(t, n),
    stop: () => ze(t),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => me.isProcessing ? me.timestamp : xe.now()
  };
}, no = (e, t, n = 10) => {
  let s = "";
  const i = Math.max(Math.round(t / n), 2);
  for (let r = 0; r < i; r++)
    s += Math.round(e(r / (i - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, Jt = 2e4;
function ys(e) {
  let t = 0;
  const n = 50;
  let s = e.next(t);
  for (; !s.done && t < Jt; )
    t += n, s = e.next(t);
  return t >= Jt ? 1 / 0 : t;
}
function cc(e, t = 100, n) {
  const s = n({ ...e, keyframes: [0, t] }), i = Math.min(ys(s), Jt);
  return {
    type: "keyframes",
    ease: (r) => s.next(i * r).value / t,
    duration: /* @__PURE__ */ ve(i)
  };
}
const dc = 5;
function so(e, t, n) {
  const s = Math.max(t - dc, 0);
  return Lr(n - e(s), t - s);
}
const ne = {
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
}, gn = 1e-3;
function uc({ duration: e = ne.duration, bounce: t = ne.bounce, velocity: n = ne.velocity, mass: s = ne.mass }) {
  let i, r;
  lt(e <= /* @__PURE__ */ Te(ne.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let o = 1 - t;
  o = Ee(ne.minDamping, ne.maxDamping, o), e = Ee(ne.minDuration, ne.maxDuration, /* @__PURE__ */ ve(e)), o < 1 ? (i = (c) => {
    const u = c * o, h = u * e, f = u - n, m = Vn(c, o), p = Math.exp(-h);
    return gn - f / m * p;
  }, r = (c) => {
    const h = c * o * e, f = h * n + n, m = Math.pow(o, 2) * Math.pow(c, 2) * e, p = Math.exp(-h), w = Vn(Math.pow(c, 2), o);
    return (-i(c) + gn > 0 ? -1 : 1) * ((f - m) * p) / w;
  }) : (i = (c) => {
    const u = Math.exp(-c * e), h = (c - n) * e + 1;
    return -gn + u * h;
  }, r = (c) => {
    const u = Math.exp(-c * e), h = (n - c) * (e * e);
    return u * h;
  });
  const a = 5 / e, l = fc(i, r, a);
  if (e = /* @__PURE__ */ Te(e), isNaN(l))
    return {
      stiffness: ne.stiffness,
      damping: ne.damping,
      duration: e
    };
  {
    const c = Math.pow(l, 2) * s;
    return {
      stiffness: c,
      damping: o * 2 * Math.sqrt(s * c),
      duration: e
    };
  }
}
const hc = 12;
function fc(e, t, n) {
  let s = n;
  for (let i = 1; i < hc; i++)
    s = s - e(s) / t(s);
  return s;
}
function Vn(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const mc = ["duration", "bounce"], pc = ["stiffness", "damping", "mass"];
function ni(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function gc(e) {
  let t = {
    velocity: ne.velocity,
    stiffness: ne.stiffness,
    damping: ne.damping,
    mass: ne.mass,
    isResolvedFromDuration: !1,
    ...e
  };
  if (!ni(e, pc) && ni(e, mc))
    if (t.velocity = 0, e.visualDuration) {
      const n = e.visualDuration, s = 2 * Math.PI / (n * 1.2), i = s * s, r = 2 * Ee(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = {
        ...t,
        mass: ne.mass,
        stiffness: i,
        damping: r
      };
    } else {
      const n = uc({ ...e, velocity: 0 });
      t = {
        ...t,
        ...n,
        mass: ne.mass
      }, t.isResolvedFromDuration = !0;
    }
  return t;
}
function Qt(e = ne.visualDuration, t = ne.bounce) {
  const n = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: t
  } : e;
  let { restSpeed: s, restDelta: i } = n;
  const r = n.keyframes[0], o = n.keyframes[n.keyframes.length - 1], a = { done: !1, value: r }, { stiffness: l, damping: c, mass: u, duration: h, velocity: f, isResolvedFromDuration: m } = gc({
    ...n,
    velocity: -/* @__PURE__ */ ve(n.velocity || 0)
  }), p = f || 0, w = c / (2 * Math.sqrt(l * u)), x = o - r, v = /* @__PURE__ */ ve(Math.sqrt(l / u)), S = Math.abs(x) < 5;
  s || (s = S ? ne.restSpeed.granular : ne.restSpeed.default), i || (i = S ? ne.restDelta.granular : ne.restDelta.default);
  let b;
  if (w < 1) {
    const T = Vn(v, w);
    b = (R) => {
      const z = Math.exp(-w * v * R);
      return o - z * ((p + w * v * x) / T * Math.sin(T * R) + x * Math.cos(T * R));
    };
  } else if (w === 1)
    b = (T) => o - Math.exp(-v * T) * (x + (p + v * x) * T);
  else {
    const T = v * Math.sqrt(w * w - 1);
    b = (R) => {
      const z = Math.exp(-w * v * R), g = Math.min(T * R, 300);
      return o - z * ((p + w * v * x) * Math.sinh(g) + T * x * Math.cosh(g)) / T;
    };
  }
  const P = {
    calculatedDuration: m && h || null,
    next: (T) => {
      const R = b(T);
      if (m)
        a.done = T >= h;
      else {
        let z = T === 0 ? p : 0;
        w < 1 && (z = T === 0 ? /* @__PURE__ */ Te(p) : so(b, T, R));
        const g = Math.abs(z) <= s, D = Math.abs(o - R) <= i;
        a.done = g && D;
      }
      return a.value = a.done ? o : R, a;
    },
    toString: () => {
      const T = Math.min(ys(P), Jt), R = no((z) => P.next(T * z).value, T, 30);
      return T + "ms " + R;
    },
    toTransition: () => {
    }
  };
  return P;
}
Qt.applyToOptions = (e) => {
  const t = cc(e, 100, Qt);
  return e.ease = t.ease, e.duration = /* @__PURE__ */ Te(t.duration), e.type = "keyframes", e;
};
function Ln({ keyframes: e, velocity: t = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: i = 10, bounceStiffness: r = 500, modifyTarget: o, min: a, max: l, restDelta: c = 0.5, restSpeed: u }) {
  const h = e[0], f = {
    done: !1,
    value: h
  }, m = (g) => a !== void 0 && g < a || l !== void 0 && g > l, p = (g) => a === void 0 ? l : l === void 0 || Math.abs(a - g) < Math.abs(l - g) ? a : l;
  let w = n * t;
  const x = h + w, v = o === void 0 ? x : o(x);
  v !== x && (w = v - h);
  const S = (g) => -w * Math.exp(-g / s), b = (g) => v + S(g), P = (g) => {
    const D = S(g), I = b(g);
    f.done = Math.abs(D) <= c, f.value = f.done ? v : I;
  };
  let T, R;
  const z = (g) => {
    m(f.value) && (T = g, R = Qt({
      keyframes: [f.value, p(f.value)],
      velocity: so(b, g, f.value),
      // TODO: This should be passing * 1000
      damping: i,
      stiffness: r,
      restDelta: c,
      restSpeed: u
    }));
  };
  return z(0), {
    calculatedDuration: null,
    next: (g) => {
      let D = !1;
      return !R && T === void 0 && (D = !0, P(g), z(g)), T !== void 0 && g >= T ? R.next(g - T) : (!D && P(g), f);
    }
  };
}
function xc(e, t, n) {
  const s = [], i = n || Ve.mix || to, r = e.length - 1;
  for (let o = 0; o < r; o++) {
    let a = i(e[o], e[o + 1]);
    if (t) {
      const l = Array.isArray(t) ? t[o] || ke : t;
      a = Mt(l, a);
    }
    s.push(a);
  }
  return s;
}
function bc(e, t, { clamp: n = !0, ease: s, mixer: i } = {}) {
  const r = e.length;
  if (Re(r === t.length, "Both input and output ranges must be the same length", "range-length"), r === 1)
    return () => t[0];
  if (r === 2 && t[0] === t[1])
    return () => t[1];
  const o = e[0] === e[1];
  e[0] > e[r - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const a = xc(t, s, i), l = a.length, c = (u) => {
    if (o && u < e[0])
      return t[0];
    let h = 0;
    if (l > 1)
      for (; h < e.length - 2 && !(u < e[h + 1]); h++)
        ;
    const f = /* @__PURE__ */ St(e[h], e[h + 1], u);
    return a[h](f);
  };
  return n ? (u) => c(Ee(e[0], e[r - 1], u)) : c;
}
function yc(e, t) {
  const n = e[e.length - 1];
  for (let s = 1; s <= t; s++) {
    const i = /* @__PURE__ */ St(0, t, s);
    e.push(ie(n, 1, i));
  }
}
function vc(e) {
  const t = [0];
  return yc(t, e.length - 1), t;
}
function wc(e, t) {
  return e.map((n) => n * t);
}
function kc(e, t) {
  return e.map(() => t || Ur).splice(0, e.length - 1);
}
function tt({ duration: e = 300, keyframes: t, times: n, ease: s = "easeInOut" }) {
  const i = Vl(s) ? s.map(qs) : qs(s), r = {
    done: !1,
    value: t[0]
  }, o = wc(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === t.length ? n : vc(t),
    e
  ), a = bc(o, t, {
    ease: Array.isArray(i) ? i : kc(t, i)
  });
  return {
    calculatedDuration: e,
    next: (l) => (r.value = a(l), r.done = l >= e, r)
  };
}
const Tc = (e) => e !== null;
function vs(e, { repeat: t, repeatType: n = "loop" }, s, i = 1) {
  const r = e.filter(Tc), a = i < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : r.length - 1;
  return !a || s === void 0 ? r[a] : s;
}
const Sc = {
  decay: Ln,
  inertia: Ln,
  tween: tt,
  keyframes: tt,
  spring: Qt
};
function io(e) {
  typeof e.type == "string" && (e.type = Sc[e.type]);
}
class ws {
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
const jc = (e) => e / 100;
class ks extends ws {
  constructor(t) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.stop = () => {
      var s, i;
      const { motionValue: n } = this.options;
      n && n.updatedAt !== xe.now() && this.tick(xe.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (i = (s = this.options).onStop) == null || i.call(s));
    }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: t } = this;
    io(t);
    const { type: n = tt, repeat: s = 0, repeatDelay: i = 0, repeatType: r, velocity: o = 0 } = t;
    let { keyframes: a } = t;
    const l = n || tt;
    process.env.NODE_ENV !== "production" && l !== tt && Re(a.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${a}`, "spring-two-frames"), l !== tt && typeof a[0] != "number" && (this.mixKeyframes = Mt(jc, to(a[0], a[1])), a = [0, 100]);
    const c = l({ ...t, keyframes: a });
    r === "mirror" && (this.mirroredGenerator = l({
      ...t,
      keyframes: [...a].reverse(),
      velocity: -o
    })), c.calculatedDuration === null && (c.calculatedDuration = ys(c));
    const { calculatedDuration: u } = c;
    this.calculatedDuration = u, this.resolvedDuration = u + i, this.totalDuration = this.resolvedDuration * (s + 1) - i, this.generator = c;
  }
  updateTime(t) {
    const n = Math.round(t - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n;
  }
  tick(t, n = !1) {
    const { generator: s, totalDuration: i, mixKeyframes: r, mirroredGenerator: o, resolvedDuration: a, calculatedDuration: l } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: c = 0, keyframes: u, repeat: h, repeatType: f, repeatDelay: m, type: p, onUpdate: w, finalKeyframe: x } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)), n ? this.currentTime = t : this.updateTime(t);
    const v = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1), S = this.playbackSpeed >= 0 ? v < 0 : v > i;
    this.currentTime = Math.max(v, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = i);
    let b = this.currentTime, P = s;
    if (h) {
      const g = Math.min(this.currentTime, i) / a;
      let D = Math.floor(g), I = g % 1;
      !I && g >= 1 && (I = 1), I === 1 && D--, D = Math.min(D, h + 1), !!(D % 2) && (f === "reverse" ? (I = 1 - I, m && (I -= m / a)) : f === "mirror" && (P = o)), b = Ee(0, 1, I) * a;
    }
    const T = S ? { done: !1, value: u[0] } : P.next(b);
    r && (T.value = r(T.value));
    let { done: R } = T;
    !S && l !== null && (R = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
    const z = this.holdTime === null && (this.state === "finished" || this.state === "running" && R);
    return z && p !== Ln && (T.value = vs(u, this.options, x, this.speed)), w && w(T.value), z && this.finish(), T;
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
    return /* @__PURE__ */ ve(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ ve(t);
  }
  get time() {
    return /* @__PURE__ */ ve(this.currentTime);
  }
  set time(t) {
    var n;
    t = /* @__PURE__ */ Te(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), (n = this.driver) == null || n.start(!1);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    this.updateTime(xe.now());
    const n = this.playbackSpeed !== t;
    this.playbackSpeed = t, n && (this.time = /* @__PURE__ */ ve(this.currentTime));
  }
  play() {
    var i, r;
    if (this.isStopped)
      return;
    const { driver: t = lc, startTime: n } = this.options;
    this.driver || (this.driver = t((o) => this.tick(o))), (r = (i = this.options).onPlay) == null || r.call(i);
    const s = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = s) : this.holdTime !== null ? this.startTime = s - this.holdTime : this.startTime || (this.startTime = n ?? s), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(xe.now()), this.holdTime = this.currentTime;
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
function Pc(e) {
  for (let t = 1; t < e.length; t++)
    e[t] ?? (e[t] = e[t - 1]);
}
const Xe = (e) => e * 180 / Math.PI, In = (e) => {
  const t = Xe(Math.atan2(e[1], e[0]));
  return On(t);
}, Ac = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
  rotate: In,
  rotateZ: In,
  skewX: (e) => Xe(Math.atan(e[1])),
  skewY: (e) => Xe(Math.atan(e[2])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, On = (e) => (e = e % 360, e < 0 && (e += 360), e), si = In, ii = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]), ri = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]), Cc = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: ii,
  scaleY: ri,
  scale: (e) => (ii(e) + ri(e)) / 2,
  rotateX: (e) => On(Xe(Math.atan2(e[6], e[5]))),
  rotateY: (e) => On(Xe(Math.atan2(-e[2], e[0]))),
  rotateZ: si,
  rotate: si,
  skewX: (e) => Xe(Math.atan(e[4])),
  skewY: (e) => Xe(Math.atan(e[1])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Fn(e) {
  return e.includes("scale") ? 1 : 0;
}
function Bn(e, t) {
  if (!e || e === "none")
    return Fn(t);
  const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, i;
  if (n)
    s = Cc, i = n;
  else {
    const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    s = Ac, i = a;
  }
  if (!i)
    return Fn(t);
  const r = s[t], o = i[1].split(",").map(Nc);
  return typeof r == "function" ? r(o) : o[r];
}
const Mc = (e, t) => {
  const { transform: n = "none" } = getComputedStyle(e);
  return Bn(n, t);
};
function Nc(e) {
  return parseFloat(e.trim());
}
const dt = [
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
], ut = new Set(dt), oi = (e) => e === ct || e === N, Ec = /* @__PURE__ */ new Set(["x", "y", "z"]), Dc = dt.filter((e) => !Ec.has(e));
function Rc(e) {
  const t = [];
  return Dc.forEach((n) => {
    const s = e.getValue(n);
    s !== void 0 && (t.push([n, s.get()]), s.set(n.startsWith("scale") ? 1 : 0));
  }), t;
}
const Be = {
  // Dimensions
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  // Transform
  x: (e, { transform: t }) => Bn(t, "x"),
  y: (e, { transform: t }) => Bn(t, "y")
};
Be.translateX = Be.x;
Be.translateY = Be.y;
const qe = /* @__PURE__ */ new Set();
let _n = !1, zn = !1, $n = !1;
function ro() {
  if (zn) {
    const e = Array.from(qe).filter((s) => s.needsMeasurement), t = new Set(e.map((s) => s.element)), n = /* @__PURE__ */ new Map();
    t.forEach((s) => {
      const i = Rc(s);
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
  zn = !1, _n = !1, qe.forEach((e) => e.complete($n)), qe.clear();
}
function oo() {
  qe.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (zn = !0);
  });
}
function Vc() {
  $n = !0, oo(), ro(), $n = !1;
}
class Ts {
  constructor(t, n, s, i, r, o = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = s, this.motionValue = i, this.element = r, this.isAsync = o;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (qe.add(this), _n || (_n = !0, ee.read(oo), ee.resolveKeyframes(ro))) : (this.readKeyframes(), this.complete());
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
    Pc(t);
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
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), qe.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (qe.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const Lc = (e) => e.startsWith("--");
function Ic(e, t, n) {
  Lc(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
const Oc = {};
function ao(e, t) {
  const n = /* @__PURE__ */ Vr(e);
  return () => Oc[t] ?? n();
}
const Fc = /* @__PURE__ */ ao(() => window.ScrollTimeline !== void 0, "scrollTimeline"), lo = /* @__PURE__ */ ao(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), bt = ([e, t, n, s]) => `cubic-bezier(${e}, ${t}, ${n}, ${s})`, ai = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ bt([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ bt([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ bt([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ bt([0.33, 1.53, 0.69, 0.99])
};
function co(e, t) {
  if (e)
    return typeof e == "function" ? lo() ? no(e, t) : "ease-out" : Gr(e) ? bt(e) : Array.isArray(e) ? e.map((n) => co(n, t) || ai.easeOut) : ai[e];
}
function Bc(e, t, n, { delay: s = 0, duration: i = 300, repeat: r = 0, repeatType: o = "loop", ease: a = "easeOut", times: l } = {}, c = void 0) {
  const u = {
    [t]: n
  };
  l && (u.offset = l);
  const h = co(a, i);
  Array.isArray(h) && (u.easing = h);
  const f = {
    delay: s,
    duration: i,
    easing: Array.isArray(h) ? "linear" : h,
    fill: "both",
    iterations: r + 1,
    direction: o === "reverse" ? "alternate" : "normal"
  };
  return c && (f.pseudoElement = c), e.animate(u, f);
}
function uo(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function _c({ type: e, ...t }) {
  return uo(e) && lo() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class ho extends ws {
  constructor(t) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t)
      return;
    const { element: n, name: s, keyframes: i, pseudoElement: r, allowFlatten: o = !1, finalKeyframe: a, onComplete: l } = t;
    this.isPseudoElement = !!r, this.allowFlatten = o, this.options = t, Re(typeof t.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const c = _c(t);
    this.animation = Bc(n, s, i, c, r), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !r) {
        const u = vs(i, this.options, a, this.speed);
        this.updateMotionValue ? this.updateMotionValue(u) : Ic(n, s, u), this.animation.cancel();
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
    return /* @__PURE__ */ ve(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ ve(t);
  }
  get time() {
    return /* @__PURE__ */ ve(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ Te(t);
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
    return this.allowFlatten && ((s = this.animation.effect) == null || s.updateTiming({ easing: "linear" })), this.animation.onfinish = null, t && Fc() ? (this.animation.timeline = t, ke) : n(this);
  }
}
const fo = {
  anticipate: zr,
  backInOut: _r,
  circInOut: Wr
};
function zc(e) {
  return e in fo;
}
function $c(e) {
  typeof e.ease == "string" && zc(e.ease) && (e.ease = fo[e.ease]);
}
const xn = 10;
class Wc extends ho {
  constructor(t) {
    $c(t), io(t), super(t), t.startTime !== void 0 && (this.startTime = t.startTime), this.options = t;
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
    const a = new ks({
      ...o,
      autoplay: !1
    }), l = Math.max(xn, xe.now() - this.startTime), c = Ee(0, xn, l - xn);
    n.setWithVelocity(a.sample(Math.max(0, l - c)).value, a.sample(l).value, c), a.stop();
  }
}
const li = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(Pe.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function Uc(e) {
  const t = e[0];
  if (e.length === 1)
    return !0;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t)
      return !0;
}
function Gc(e, t, n, s) {
  const i = e[0];
  if (i === null)
    return !1;
  if (t === "display" || t === "visibility")
    return !0;
  const r = e[e.length - 1], o = li(i, t), a = li(r, t);
  return lt(o === a, `You are trying to animate ${t} from "${i}" to "${r}". "${o ? r : i}" is not an animatable value.`, "value-not-animatable"), !o || !a ? !1 : Uc(e) || (n === "spring" || uo(n)) && s;
}
function Wn(e) {
  e.duration = 0, e.type = "keyframes";
}
const Kc = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
  // TODO: Could be re-enabled now we have support for linear() easing
  // "background-color"
]), Yc = /* @__PURE__ */ Vr(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function Hc(e) {
  var u;
  const { motionValue: t, name: n, repeatDelay: s, repeatType: i, damping: r, type: o } = e;
  if (!(((u = t == null ? void 0 : t.owner) == null ? void 0 : u.current) instanceof HTMLElement))
    return !1;
  const { onUpdate: l, transformTemplate: c } = t.owner.getProps();
  return Yc() && n && Kc.has(n) && (n !== "transform" || !c) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !l && !s && i !== "mirror" && r !== 0 && o !== "inertia";
}
const Xc = 40;
class qc extends ws {
  constructor({ autoplay: t = !0, delay: n = 0, type: s = "keyframes", repeat: i = 0, repeatDelay: r = 0, repeatType: o = "loop", keyframes: a, name: l, motionValue: c, element: u, ...h }) {
    var p;
    super(), this.stop = () => {
      var w, x;
      this._animation && (this._animation.stop(), (w = this.stopTimeline) == null || w.call(this)), (x = this.keyframeResolver) == null || x.cancel();
    }, this.createdAt = xe.now();
    const f = {
      autoplay: t,
      delay: n,
      type: s,
      repeat: i,
      repeatDelay: r,
      repeatType: o,
      name: l,
      motionValue: c,
      element: u,
      ...h
    }, m = (u == null ? void 0 : u.KeyframeResolver) || Ts;
    this.keyframeResolver = new m(a, (w, x, v) => this.onKeyframesResolved(w, x, f, !v), l, c, u), (p = this.keyframeResolver) == null || p.scheduleResolve();
  }
  onKeyframesResolved(t, n, s, i) {
    var x, v;
    this.keyframeResolver = void 0;
    const { name: r, type: o, velocity: a, delay: l, isHandoff: c, onUpdate: u } = s;
    this.resolvedAt = xe.now(), Gc(t, r, o, a) || ((Ve.instantAnimations || !l) && (u == null || u(vs(t, s, n))), t[0] = t[t.length - 1], Wn(s), s.repeat = 0);
    const f = {
      startTime: i ? this.resolvedAt ? this.resolvedAt - this.createdAt > Xc ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: n,
      ...s,
      keyframes: t
    }, m = !c && Hc(f), p = (v = (x = f.motionValue) == null ? void 0 : x.owner) == null ? void 0 : v.current, w = m ? new Wc({
      ...f,
      element: p
    }) : new ks(f);
    w.finished.then(() => {
      this.notifyFinished();
    }).catch(ke), this.pendingTimeline && (this.stopTimeline = w.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = w;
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
    return this._animation || ((t = this.keyframeResolver) == null || t.resume(), Vc()), this._animation;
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
function mo(e, t, n, s = 0, i = 1) {
  const r = Array.from(e).sort((c, u) => c.sortNodePosition(u)).indexOf(t), o = e.size, a = (o - 1) * s;
  return typeof n == "function" ? n(r, o) : i === 1 ? r * s : a - r * s;
}
const Zc = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function Jc(e) {
  const t = Zc.exec(e);
  if (!t)
    return [,];
  const [, n, s, i] = t;
  return [`--${n ?? s}`, i];
}
const Qc = 4;
function po(e, t, n = 1) {
  Re(n <= Qc, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [s, i] = Jc(e);
  if (!s)
    return;
  const r = window.getComputedStyle(t).getPropertyValue(s);
  if (r) {
    const o = r.trim();
    return Er(o) ? parseFloat(o) : o;
  }
  return ps(i) ? po(i, t, n + 1) : i;
}
const ed = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, td = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), nd = {
  type: "keyframes",
  duration: 0.8
}, sd = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, id = (e, { keyframes: t }) => t.length > 2 ? nd : ut.has(e) ? e.startsWith("scale") ? td(t[1]) : ed : sd, rd = (e) => e !== null;
function od(e, { repeat: t, repeatType: n = "loop" }, s) {
  const i = e.filter(rd), r = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
  return i[r];
}
function go(e, t) {
  if (e != null && e.inherit && t) {
    const { inherit: n, ...s } = e;
    return { ...t, ...s };
  }
  return e;
}
function Ss(e, t) {
  const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
  return n !== e ? go(n, e) : n;
}
function ad({ when: e, delay: t, delayChildren: n, staggerChildren: s, staggerDirection: i, repeat: r, repeatType: o, repeatDelay: a, from: l, elapsed: c, ...u }) {
  return !!Object.keys(u).length;
}
const js = (e, t, n, s = {}, i, r) => (o) => {
  const a = Ss(s, e) || {}, l = a.delay || s.delay || 0;
  let { elapsed: c = 0 } = s;
  c = c - /* @__PURE__ */ Te(l);
  const u = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: t.getVelocity(),
    ...a,
    delay: -c,
    onUpdate: (f) => {
      t.set(f), a.onUpdate && a.onUpdate(f);
    },
    onComplete: () => {
      o(), a.onComplete && a.onComplete();
    },
    name: e,
    motionValue: t,
    element: r ? void 0 : i
  };
  ad(a) || Object.assign(u, id(e, u)), u.duration && (u.duration = /* @__PURE__ */ Te(u.duration)), u.repeatDelay && (u.repeatDelay = /* @__PURE__ */ Te(u.repeatDelay)), u.from !== void 0 && (u.keyframes[0] = u.from);
  let h = !1;
  if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (Wn(u), u.delay === 0 && (h = !0)), (Ve.instantAnimations || Ve.skipAnimations || i != null && i.shouldSkipAnimations) && (h = !0, Wn(u), u.delay = 0), u.allowFlatten = !a.type && !a.ease, h && !r && t.get() !== void 0) {
    const f = od(u.keyframes, a);
    if (f !== void 0) {
      ee.update(() => {
        u.onUpdate(f), u.onComplete();
      });
      return;
    }
  }
  return a.isSync ? new ks(u) : new qc(u);
};
function ci(e) {
  const t = [{}, {}];
  return e == null || e.values.forEach((n, s) => {
    t[0][s] = n.get(), t[1][s] = n.getVelocity();
  }), t;
}
function Ps(e, t, n, s) {
  if (typeof t == "function") {
    const [i, r] = ci(s);
    t = t(n !== void 0 ? n : e.custom, i, r);
  }
  if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
    const [i, r] = ci(s);
    t = t(n !== void 0 ? n : e.custom, i, r);
  }
  return t;
}
function ot(e, t, n) {
  const s = e.getProps();
  return Ps(s, t, n !== void 0 ? n : s.custom, e);
}
const xo = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...dt
]), di = 30, ld = (e) => !isNaN(parseFloat(e));
class cd {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(t, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      var r;
      const i = xe.now();
      if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && ((r = this.events.change) == null || r.notify(this.current), this.dependents))
        for (const o of this.dependents)
          o.dirty();
    }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = xe.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = ld(this.current));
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
    return process.env.NODE_ENV !== "production" && hs(!1, 'value.onChange(callback) is deprecated. Switch to value.on("change", callback).'), this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new us());
    const s = this.events[t].add(n);
    return t === "change" ? () => {
      s(), ee.read(() => {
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
    const t = xe.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > di)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, di);
    return Lr(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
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
function at(e, t) {
  return new cd(e, t);
}
const Un = (e) => Array.isArray(e);
function dd(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, at(n));
}
function ud(e) {
  return Un(e) ? e[e.length - 1] || 0 : e;
}
function hd(e, t) {
  const n = ot(e, t);
  let { transitionEnd: s = {}, transition: i = {}, ...r } = n || {};
  r = { ...r, ...s };
  for (const o in r) {
    const a = ud(r[o]);
    dd(e, o, a);
  }
}
const ge = (e) => !!(e && e.getVelocity);
function fd(e) {
  return !!(ge(e) && e.add);
}
function Gn(e, t) {
  const n = e.getValue("willChange");
  if (fd(n))
    return n.add(t);
  if (!n && Ve.WillChange) {
    const s = new Ve.WillChange("auto");
    e.addValue("willChange", s), s.add(t);
  }
}
function As(e) {
  return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
}
const md = "framerAppearId", bo = "data-" + As(md);
function yo(e) {
  return e.props[bo];
}
function pd({ protectedKeys: e, needsAnimating: t }, n) {
  const s = e.hasOwnProperty(n) && t[n] !== !0;
  return t[n] = !1, s;
}
function vo(e, t, { delay: n = 0, transitionOverride: s, type: i } = {}) {
  let { transition: r, transitionEnd: o, ...a } = t;
  const l = e.getDefaultTransition();
  r = r ? go(r, l) : l;
  const c = r == null ? void 0 : r.reduceMotion;
  s && (r = s);
  const u = [], h = i && e.animationState && e.animationState.getState()[i];
  for (const f in a) {
    const m = e.getValue(f, e.latestValues[f] ?? null), p = a[f];
    if (p === void 0 || h && pd(h, f))
      continue;
    const w = {
      delay: n,
      ...Ss(r || {}, f)
    }, x = m.get();
    if (x !== void 0 && !m.isAnimating && !Array.isArray(p) && p === x && !w.velocity)
      continue;
    let v = !1;
    if (window.MotionHandoffAnimation) {
      const P = yo(e);
      if (P) {
        const T = window.MotionHandoffAnimation(P, f, ee);
        T !== null && (w.startTime = T, v = !0);
      }
    }
    Gn(e, f);
    const S = c ?? e.shouldReduceMotion;
    m.start(js(f, m, p, S && xo.has(f) ? { type: !1 } : w, e, v));
    const b = m.animation;
    b && u.push(b);
  }
  if (o) {
    const f = () => ee.update(() => {
      o && hd(e, o);
    });
    u.length ? Promise.all(u).then(f) : f();
  }
  return u;
}
function Kn(e, t, n = {}) {
  var l;
  const s = ot(e, t, n.type === "exit" ? (l = e.presenceContext) == null ? void 0 : l.custom : void 0);
  let { transition: i = e.getDefaultTransition() || {} } = s || {};
  n.transitionOverride && (i = n.transitionOverride);
  const r = s ? () => Promise.all(vo(e, s, n)) : () => Promise.resolve(), o = e.variantChildren && e.variantChildren.size ? (c = 0) => {
    const { delayChildren: u = 0, staggerChildren: h, staggerDirection: f } = i;
    return gd(e, t, c, u, h, f, n);
  } : () => Promise.resolve(), { when: a } = i;
  if (a) {
    const [c, u] = a === "beforeChildren" ? [r, o] : [o, r];
    return c().then(() => u());
  } else
    return Promise.all([r(), o(n.delay)]);
}
function gd(e, t, n = 0, s = 0, i = 0, r = 1, o) {
  const a = [];
  for (const l of e.variantChildren)
    l.notify("AnimationStart", t), a.push(Kn(l, t, {
      ...o,
      delay: n + (typeof s == "function" ? 0 : s) + mo(e.variantChildren, l, s, i, r)
    }).then(() => l.notify("AnimationComplete", t)));
  return Promise.all(a);
}
function xd(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let s;
  if (Array.isArray(t)) {
    const i = t.map((r) => Kn(e, r, n));
    s = Promise.all(i);
  } else if (typeof t == "string")
    s = Kn(e, t, n);
  else {
    const i = typeof t == "function" ? ot(e, t, n.custom) : t;
    s = Promise.all(vo(e, i, n));
  }
  return s.then(() => {
    e.notify("AnimationComplete", t);
  });
}
const bd = {
  test: (e) => e === "auto",
  parse: (e) => e
}, wo = (e) => (t) => t.test(e), ko = [ct, N, Ne, Oe, Kl, Gl, bd], ui = (e) => ko.find(wo(e));
function yd(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Rr(e) : !0;
}
const vd = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function wd(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow")
    return e;
  const [s] = n.match(gs) || [];
  if (!s)
    return e;
  const i = n.replace(s, "");
  let r = vd.has(t) ? 1 : 0;
  return s !== n && (r *= 100), t + "(" + r + i + ")";
}
const kd = /\b([a-z-]*)\(.*?\)/gu, Yn = {
  ...Pe,
  getAnimatableNone: (e) => {
    const t = e.match(kd);
    return t ? t.map(wd).join(" ") : e;
  }
}, Hn = {
  ...Pe,
  getAnimatableNone: (e) => {
    const t = Pe.parse(e);
    return Pe.createTransformer(e)(t.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, hi = {
  ...ct,
  transform: Math.round
}, Td = {
  rotate: Oe,
  rotateX: Oe,
  rotateY: Oe,
  rotateZ: Oe,
  scale: Lt,
  scaleX: Lt,
  scaleY: Lt,
  scaleZ: Lt,
  skew: Oe,
  skewX: Oe,
  skewY: Oe,
  distance: N,
  translateX: N,
  translateY: N,
  translateZ: N,
  x: N,
  y: N,
  z: N,
  perspective: N,
  transformPerspective: N,
  opacity: jt,
  originX: Js,
  originY: Js,
  originZ: N
}, Cs = {
  // Border props
  borderWidth: N,
  borderTopWidth: N,
  borderRightWidth: N,
  borderBottomWidth: N,
  borderLeftWidth: N,
  borderRadius: N,
  borderTopLeftRadius: N,
  borderTopRightRadius: N,
  borderBottomRightRadius: N,
  borderBottomLeftRadius: N,
  // Positioning props
  width: N,
  maxWidth: N,
  height: N,
  maxHeight: N,
  top: N,
  right: N,
  bottom: N,
  left: N,
  inset: N,
  insetBlock: N,
  insetBlockStart: N,
  insetBlockEnd: N,
  insetInline: N,
  insetInlineStart: N,
  insetInlineEnd: N,
  // Spacing props
  padding: N,
  paddingTop: N,
  paddingRight: N,
  paddingBottom: N,
  paddingLeft: N,
  paddingBlock: N,
  paddingBlockStart: N,
  paddingBlockEnd: N,
  paddingInline: N,
  paddingInlineStart: N,
  paddingInlineEnd: N,
  margin: N,
  marginTop: N,
  marginRight: N,
  marginBottom: N,
  marginLeft: N,
  marginBlock: N,
  marginBlockStart: N,
  marginBlockEnd: N,
  marginInline: N,
  marginInlineStart: N,
  marginInlineEnd: N,
  // Typography
  fontSize: N,
  // Misc
  backgroundPositionX: N,
  backgroundPositionY: N,
  ...Td,
  zIndex: hi,
  // SVG
  fillOpacity: jt,
  strokeOpacity: jt,
  numOctaves: hi
}, Sd = {
  ...Cs,
  // Color props
  color: oe,
  backgroundColor: oe,
  outlineColor: oe,
  fill: oe,
  stroke: oe,
  // Border props
  borderColor: oe,
  borderTopColor: oe,
  borderRightColor: oe,
  borderBottomColor: oe,
  borderLeftColor: oe,
  filter: Yn,
  WebkitFilter: Yn,
  mask: Hn,
  WebkitMask: Hn
}, To = (e) => Sd[e], jd = /* @__PURE__ */ new Set([Yn, Hn]);
function So(e, t) {
  let n = To(e);
  return jd.has(n) || (n = Pe), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0;
}
const Pd = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Ad(e, t, n) {
  let s = 0, i;
  for (; s < e.length && !i; ) {
    const r = e[s];
    typeof r == "string" && !Pd.has(r) && Pt(r).values.length && (i = e[s]), s++;
  }
  if (i && n)
    for (const r of t)
      e[r] = So(n, i);
}
class Cd extends Ts {
  constructor(t, n, s, i, r) {
    super(t, n, s, i, r, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: s } = this;
    if (!n || !n.current)
      return;
    super.readKeyframes();
    for (let u = 0; u < t.length; u++) {
      let h = t[u];
      if (typeof h == "string" && (h = h.trim(), ps(h))) {
        const f = po(h, n.current);
        f !== void 0 && (t[u] = f), u === t.length - 1 && (this.finalKeyframe = h);
      }
    }
    if (this.resolveNoneKeyframes(), !xo.has(s) || t.length !== 2)
      return;
    const [i, r] = t, o = ui(i), a = ui(r), l = Zs(i), c = Zs(r);
    if (l !== c && Be[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (o !== a)
      if (oi(o) && oi(a))
        for (let u = 0; u < t.length; u++) {
          const h = t[u];
          typeof h == "string" && (t[u] = parseFloat(h));
        }
      else Be[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this, s = [];
    for (let i = 0; i < t.length; i++)
      (t[i] === null || yd(t[i])) && s.push(i);
    s.length && Ad(t, s, n);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: n, name: s } = this;
    if (!t || !t.current)
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = Be[s](t.measureViewportBox(), window.getComputedStyle(t.current)), n[0] = this.measuredOrigin;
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
    s[r] = Be[n](t.measureViewportBox(), window.getComputedStyle(t.current)), o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o), (a = this.removedTransforms) != null && a.length && this.removedTransforms.forEach(([l, c]) => {
      t.getValue(l).set(c);
    }), this.resolveNoneKeyframes();
  }
}
const Md = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
  // TODO: Can be accelerated but currently disabled until https://issues.chromium.org/issues/41491098 is resolved
  // or until we implement support for linear() easing.
  // "background-color"
]);
function jo(e, t, n) {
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
const Po = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
function Xn(e) {
  return Dr(e) && "offsetHeight" in e;
}
const { schedule: Ms } = /* @__PURE__ */ Kr(queueMicrotask, !1), je = {
  x: !1,
  y: !1
};
function Ao() {
  return je.x || je.y;
}
function Nd(e) {
  return e === "x" || e === "y" ? je[e] ? null : (je[e] = !0, () => {
    je[e] = !1;
  }) : je.x || je.y ? null : (je.x = je.y = !0, () => {
    je.x = je.y = !1;
  });
}
function Co(e, t) {
  const n = jo(e), s = new AbortController(), i = {
    passive: !0,
    ...t,
    signal: s.signal
  };
  return [n, i, () => s.abort()];
}
function Ed(e) {
  return !(e.pointerType === "touch" || Ao());
}
function Dd(e, t, n = {}) {
  const [s, i, r] = Co(e, n);
  return s.forEach((o) => {
    let a = !1, l = !1, c;
    const u = () => {
      o.removeEventListener("pointerleave", p);
    }, h = (x) => {
      c && (c(x), c = void 0), u();
    }, f = (x) => {
      a = !1, window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), l && (l = !1, h(x));
    }, m = () => {
      a = !0, window.addEventListener("pointerup", f, i), window.addEventListener("pointercancel", f, i);
    }, p = (x) => {
      if (x.pointerType !== "touch") {
        if (a) {
          l = !0;
          return;
        }
        h(x);
      }
    }, w = (x) => {
      if (!Ed(x))
        return;
      l = !1;
      const v = t(o, x);
      typeof v == "function" && (c = v, o.addEventListener("pointerleave", p, i));
    };
    o.addEventListener("pointerenter", w, i), o.addEventListener("pointerdown", m, i);
  }), r;
}
const Mo = (e, t) => t ? e === t ? !0 : Mo(e, t.parentElement) : !1, Ns = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1, Rd = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function Vd(e) {
  return Rd.has(e.tagName) || e.isContentEditable === !0;
}
const Ld = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function Id(e) {
  return Ld.has(e.tagName) || e.isContentEditable === !0;
}
const $t = /* @__PURE__ */ new WeakSet();
function fi(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function bn(e, t) {
  e.dispatchEvent(new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }));
}
const Od = (e, t) => {
  const n = e.currentTarget;
  if (!n)
    return;
  const s = fi(() => {
    if ($t.has(n))
      return;
    bn(n, "down");
    const i = fi(() => {
      bn(n, "up");
    }), r = () => bn(n, "cancel");
    n.addEventListener("keyup", i, t), n.addEventListener("blur", r, t);
  });
  n.addEventListener("keydown", s, t), n.addEventListener("blur", () => n.removeEventListener("keydown", s), t);
};
function mi(e) {
  return Ns(e) && !Ao();
}
const pi = /* @__PURE__ */ new WeakSet();
function Fd(e, t, n = {}) {
  const [s, i, r] = Co(e, n), o = (a) => {
    const l = a.currentTarget;
    if (!mi(a) || pi.has(a))
      return;
    $t.add(l), n.stopPropagation && pi.add(a);
    const c = t(l, a), u = (m, p) => {
      window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", f), $t.has(l) && $t.delete(l), mi(m) && typeof c == "function" && c(m, { success: p });
    }, h = (m) => {
      u(m, l === window || l === document || n.useGlobalTarget || Mo(l, m.target));
    }, f = (m) => {
      u(m, !1);
    };
    window.addEventListener("pointerup", h, i), window.addEventListener("pointercancel", f, i);
  };
  return s.forEach((a) => {
    (n.useGlobalTarget ? window : a).addEventListener("pointerdown", o, i), Xn(a) && (a.addEventListener("focus", (c) => Od(c, i)), !Vd(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0));
  }), r;
}
function Es(e) {
  return Dr(e) && "ownerSVGElement" in e;
}
const Wt = /* @__PURE__ */ new WeakMap();
let Fe;
const No = (e, t, n) => (s, i) => i && i[0] ? i[0][e + "Size"] : Es(s) && "getBBox" in s ? s.getBBox()[t] : s[n], Bd = /* @__PURE__ */ No("inline", "width", "offsetWidth"), _d = /* @__PURE__ */ No("block", "height", "offsetHeight");
function zd({ target: e, borderBoxSize: t }) {
  var n;
  (n = Wt.get(e)) == null || n.forEach((s) => {
    s(e, {
      get width() {
        return Bd(e, t);
      },
      get height() {
        return _d(e, t);
      }
    });
  });
}
function $d(e) {
  e.forEach(zd);
}
function Wd() {
  typeof ResizeObserver > "u" || (Fe = new ResizeObserver($d));
}
function Ud(e, t) {
  Fe || Wd();
  const n = jo(e);
  return n.forEach((s) => {
    let i = Wt.get(s);
    i || (i = /* @__PURE__ */ new Set(), Wt.set(s, i)), i.add(t), Fe == null || Fe.observe(s);
  }), () => {
    n.forEach((s) => {
      const i = Wt.get(s);
      i == null || i.delete(t), i != null && i.size || Fe == null || Fe.unobserve(s);
    });
  };
}
const Ut = /* @__PURE__ */ new Set();
let nt;
function Gd() {
  nt = () => {
    const e = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Ut.forEach((t) => t(e));
  }, window.addEventListener("resize", nt);
}
function Kd(e) {
  return Ut.add(e), nt || Gd(), () => {
    Ut.delete(e), !Ut.size && typeof nt == "function" && (window.removeEventListener("resize", nt), nt = void 0);
  };
}
function gi(e, t) {
  return typeof e == "function" ? Kd(e) : Ud(e, t);
}
function Yd(e) {
  return Es(e) && e.tagName === "svg";
}
const Hd = [...ko, oe, Pe], Xd = (e) => Hd.find(wo(e)), xi = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), st = () => ({
  x: xi(),
  y: xi()
}), bi = () => ({ min: 0, max: 0 }), le = () => ({
  x: bi(),
  y: bi()
}), qd = /* @__PURE__ */ new WeakMap();
function ln(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function At(e) {
  return typeof e == "string" || Array.isArray(e);
}
const Ds = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Rs = ["initial", ...Ds];
function cn(e) {
  return ln(e.animate) || Rs.some((t) => At(e[t]));
}
function Eo(e) {
  return !!(cn(e) || e.variants);
}
function Zd(e, t, n) {
  for (const s in t) {
    const i = t[s], r = n[s];
    if (ge(i))
      e.addValue(s, i);
    else if (ge(r))
      e.addValue(s, at(i, { owner: e }));
    else if (r !== i)
      if (e.hasValue(s)) {
        const o = e.getValue(s);
        o.liveStyle === !0 ? o.jump(i) : o.hasAnimated || o.set(i);
      } else {
        const o = e.getStaticValue(s);
        e.addValue(s, at(o !== void 0 ? o : i, { owner: e }));
      }
  }
  for (const s in n)
    t[s] === void 0 && e.removeValue(s);
  return t;
}
const qn = { current: null }, Do = { current: !1 }, Jd = typeof window < "u";
function Qd() {
  if (Do.current = !0, !!Jd)
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"), t = () => qn.current = e.matches;
      e.addEventListener("change", t), t();
    } else
      qn.current = !1;
}
const yi = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let en = {};
function Ro(e) {
  en = e;
}
function eu() {
  return en;
}
class tu {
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
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = Ts, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const m = xe.now();
      this.renderScheduledAt < m && (this.renderScheduledAt = m, ee.render(this.render, !1, !0));
    };
    const { latestValues: c, renderState: u } = a;
    this.latestValues = c, this.baseTarget = { ...c }, this.initialValues = n.initial ? { ...c } : {}, this.renderState = u, this.parent = t, this.props = n, this.presenceContext = s, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = i, this.skipAnimationsConfig = r, this.options = l, this.blockInitialAnimation = !!o, this.isControllingVariants = cn(n), this.isVariantNode = Eo(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(t && t.current);
    const { willChange: h, ...f } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const m in f) {
      const p = f[m];
      c[m] !== void 0 && ge(p) && p.set(c[m]);
    }
  }
  mount(t) {
    var n, s;
    if (this.hasBeenMounted)
      for (const i in this.initialValues)
        (n = this.values.get(i)) == null || n.jump(this.initialValues[i]), this.latestValues[i] = this.initialValues[i];
    this.current = t, qd.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((i, r) => this.bindToMotionValue(r, i)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Do.current || Qd(), this.shouldReduceMotion = qn.current), process.env.NODE_ENV !== "production" && hs(this.shouldReduceMotion !== !0, "You have Reduced Motion enabled on your device. Animations may not appear as expected.", "reduced-motion-disabled"), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (s = this.parent) == null || s.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var t;
    this.projection && this.projection.unmount(), ze(this.notifyUpdate), ze(this.render), this.valueSubscriptions.forEach((n) => n()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (t = this.parent) == null || t.removeChild(this);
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
    if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(), n.accelerate && Md.has(t) && this.current instanceof HTMLElement) {
      const { factory: o, keyframes: a, times: l, ease: c, duration: u } = n.accelerate, h = new ho({
        element: this.current,
        name: t,
        keyframes: a,
        times: l,
        ease: c,
        duration: /* @__PURE__ */ Te(u)
      }), f = o(h);
      this.valueSubscriptions.set(t, () => {
        f(), h.cancel();
      });
      return;
    }
    const s = ut.has(t);
    s && this.onBindTransform && this.onBindTransform();
    const i = n.on("change", (o) => {
      this.latestValues[t] = o, this.props.onUpdate && ee.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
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
    for (t in en) {
      const n = en[t];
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
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : le();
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
    for (let s = 0; s < yi.length; s++) {
      const i = yi[s];
      this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
      const r = "on" + i, o = t[r];
      o && (this.propEventSubscriptions[i] = this.on(i, o));
    }
    this.prevMotionValues = Zd(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    return s === void 0 && n !== void 0 && (s = at(n === null ? void 0 : n, { owner: this }), this.addValue(t, s)), s;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(t, n) {
    let s = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
    return s != null && (typeof s == "string" && (Er(s) || Rr(s)) ? s = parseFloat(s) : !Xd(s) && Pe.test(n) && (s = So(t, n)), this.setBaseTarget(t, ge(s) ? s.get() : s)), ge(s) ? s.get() : s;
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
      const o = Ps(this.props, n, (r = this.presenceContext) == null ? void 0 : r.custom);
      o && (s = o[t]);
    }
    if (n && s !== void 0)
      return s;
    const i = this.getBaseTargetFromProps(this.props, t);
    return i !== void 0 && !ge(i) ? i : this.initialValues[t] !== void 0 && s === void 0 ? void 0 : this.baseTarget[t];
  }
  on(t, n) {
    return this.events[t] || (this.events[t] = new us()), this.events[t].add(n);
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
  scheduleRenderMicrotask() {
    Ms.render(this.render);
  }
}
class Vo extends tu {
  constructor() {
    super(...arguments), this.KeyframeResolver = Cd;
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
    ge(t) && (this.childSubscription = t.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
class We {
  constructor(t) {
    this.isMounted = !1, this.node = t;
  }
  update() {
  }
}
function Lo({ top: e, left: t, right: n, bottom: s }) {
  return {
    x: { min: t, max: n },
    y: { min: e, max: s }
  };
}
function nu({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function su(e, t) {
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
function yn(e) {
  return e === void 0 || e === 1;
}
function Zn({ scale: e, scaleX: t, scaleY: n }) {
  return !yn(e) || !yn(t) || !yn(n);
}
function Ye(e) {
  return Zn(e) || Io(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function Io(e) {
  return vi(e.x) || vi(e.y);
}
function vi(e) {
  return e && e !== "0%";
}
function tn(e, t, n) {
  const s = e - n, i = t * s;
  return n + i;
}
function wi(e, t, n, s, i) {
  return i !== void 0 && (e = tn(e, i, s)), tn(e, n, s) + t;
}
function Jn(e, t = 0, n = 1, s, i) {
  e.min = wi(e.min, t, n, s, i), e.max = wi(e.max, t, n, s, i);
}
function Oo(e, { x: t, y: n }) {
  Jn(e.x, t.translate, t.scale, t.originPoint), Jn(e.y, n.translate, n.scale, n.originPoint);
}
const ki = 0.999999999999, Ti = 1.0000000000001;
function iu(e, t, n, s = !1) {
  const i = n.length;
  if (!i)
    return;
  t.x = t.y = 1;
  let r, o;
  for (let a = 0; a < i; a++) {
    r = n[a], o = r.projectionDelta;
    const { visualElement: l } = r.options;
    l && l.props.style && l.props.style.display === "contents" || (s && r.options.layoutScroll && r.scroll && r !== r.root && rt(e, {
      x: -r.scroll.offset.x,
      y: -r.scroll.offset.y
    }), o && (t.x *= o.x.scale, t.y *= o.y.scale, Oo(e, o)), s && Ye(r.latestValues) && rt(e, r.latestValues));
  }
  t.x < Ti && t.x > ki && (t.x = 1), t.y < Ti && t.y > ki && (t.y = 1);
}
function it(e, t) {
  e.min = e.min + t, e.max = e.max + t;
}
function Si(e, t, n, s, i = 0.5) {
  const r = ie(e.min, e.max, i);
  Jn(e, t, n, r, s);
}
function rt(e, t) {
  Si(e.x, t.x, t.scaleX, t.scale, t.originX), Si(e.y, t.y, t.scaleY, t.scale, t.originY);
}
function Fo(e, t) {
  return Lo(su(e.getBoundingClientRect(), t));
}
function ru(e, t, n) {
  const s = Fo(e, n), { scroll: i } = t;
  return i && (it(s.x, i.offset.x), it(s.y, i.offset.y)), s;
}
const ou = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, au = dt.length;
function lu(e, t, n) {
  let s = "", i = !0;
  for (let r = 0; r < au; r++) {
    const o = dt[r], a = e[o];
    if (a === void 0)
      continue;
    let l = !0;
    if (typeof a == "number")
      l = a === (o.startsWith("scale") ? 1 : 0);
    else {
      const c = parseFloat(a);
      l = o.startsWith("scale") ? c === 1 : c === 0;
    }
    if (!l || n) {
      const c = Po(a, Cs[o]);
      if (!l) {
        i = !1;
        const u = ou[o] || o;
        s += `${u}(${c}) `;
      }
      n && (t[o] = c);
    }
  }
  return s = s.trim(), n ? s = n(t, i ? "" : s) : i && (s = "none"), s;
}
function Vs(e, t, n) {
  const { style: s, vars: i, transformOrigin: r } = e;
  let o = !1, a = !1;
  for (const l in t) {
    const c = t[l];
    if (ut.has(l)) {
      o = !0;
      continue;
    } else if (Hr(l)) {
      i[l] = c;
      continue;
    } else {
      const u = Po(c, Cs[l]);
      l.startsWith("origin") ? (a = !0, r[l] = u) : s[l] = u;
    }
  }
  if (t.transform || (o || n ? s.transform = lu(t, e.transform, n) : s.transform && (s.transform = "none")), a) {
    const { originX: l = "50%", originY: c = "50%", originZ: u = 0 } = r;
    s.transformOrigin = `${l} ${c} ${u}`;
  }
}
function Bo(e, { style: t, vars: n }, s, i) {
  const r = e.style;
  let o;
  for (o in t)
    r[o] = t[o];
  i == null || i.applyProjectionStyles(r, s);
  for (o in n)
    r.setProperty(o, n[o]);
}
function ji(e, t) {
  return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
const pt = {
  correct: (e, t) => {
    if (!t.target)
      return e;
    if (typeof e == "string")
      if (N.test(e))
        e = parseFloat(e);
      else
        return e;
    const n = ji(e, t.target.x), s = ji(e, t.target.y);
    return `${n}% ${s}%`;
  }
}, cu = {
  correct: (e, { treeScale: t, projectionDelta: n }) => {
    const s = e, i = Pe.parse(e);
    if (i.length > 5)
      return s;
    const r = Pe.createTransformer(e), o = typeof i[0] != "number" ? 1 : 0, a = n.x.scale * t.x, l = n.y.scale * t.y;
    i[0 + o] /= a, i[1 + o] /= l;
    const c = ie(a, l, 0.5);
    return typeof i[2 + o] == "number" && (i[2 + o] /= c), typeof i[3 + o] == "number" && (i[3 + o] /= c), r(i);
  }
}, Qn = {
  borderRadius: {
    ...pt,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius"
    ]
  },
  borderTopLeftRadius: pt,
  borderTopRightRadius: pt,
  borderBottomLeftRadius: pt,
  borderBottomRightRadius: pt,
  boxShadow: cu
};
function _o(e, { layout: t, layoutId: n }) {
  return ut.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Qn[e] || e === "opacity");
}
function Ls(e, t, n) {
  var o;
  const s = e.style, i = t == null ? void 0 : t.style, r = {};
  if (!s)
    return r;
  for (const a in s)
    (ge(s[a]) || i && ge(i[a]) || _o(a, e) || ((o = n == null ? void 0 : n.getValue(a)) == null ? void 0 : o.liveStyle) !== void 0) && (r[a] = s[a]);
  return r;
}
function du(e) {
  return window.getComputedStyle(e);
}
class uu extends Vo {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = Bo;
  }
  readValueFromInstance(t, n) {
    var s;
    if (ut.has(n))
      return (s = this.projection) != null && s.isProjecting ? Fn(n) : Mc(t, n);
    {
      const i = du(t), r = (Hr(n) ? i.getPropertyValue(n) : i[n]) || 0;
      return typeof r == "string" ? r.trim() : r;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return Fo(t, n);
  }
  build(t, n, s) {
    Vs(t, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Ls(t, n, s);
  }
}
const hu = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, fu = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function mu(e, t, n = 1, s = 0, i = !0) {
  e.pathLength = 1;
  const r = i ? hu : fu;
  e[r.offset] = `${-s}`, e[r.array] = `${t} ${n}`;
}
const pu = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function zo(e, {
  attrX: t,
  attrY: n,
  attrScale: s,
  pathLength: i,
  pathSpacing: r = 1,
  pathOffset: o = 0,
  // This is object creation, which we try to avoid per-frame.
  ...a
}, l, c, u) {
  if (Vs(e, a, c), l) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  const { attrs: h, style: f } = e;
  h.transform && (f.transform = h.transform, delete h.transform), (f.transform || h.transformOrigin) && (f.transformOrigin = h.transformOrigin ?? "50% 50%", delete h.transformOrigin), f.transform && (f.transformBox = (u == null ? void 0 : u.transformBox) ?? "fill-box", delete h.transformBox);
  for (const m of pu)
    h[m] !== void 0 && (f[m] = h[m], delete h[m]);
  t !== void 0 && (h.x = t), n !== void 0 && (h.y = n), s !== void 0 && (h.scale = s), i !== void 0 && mu(h, i, r, o, !1);
}
const $o = /* @__PURE__ */ new Set([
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
]), Wo = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function gu(e, t, n, s) {
  Bo(e, t, void 0, s);
  for (const i in t.attrs)
    e.setAttribute($o.has(i) ? i : As(i), t.attrs[i]);
}
function Uo(e, t, n) {
  const s = Ls(e, t, n);
  for (const i in e)
    if (ge(e[i]) || ge(t[i])) {
      const r = dt.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
      s[r] = e[i];
    }
  return s;
}
class xu extends Vo {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = le;
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (ut.has(n)) {
      const s = To(n);
      return s && s.default || 0;
    }
    return n = $o.has(n) ? n : As(n), t.getAttribute(n);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Uo(t, n, s);
  }
  build(t, n, s) {
    zo(t, n, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(t, n, s, i) {
    gu(t, n, s, i);
  }
  mount(t) {
    this.isSVGTag = Wo(t.tagName), super.mount(t);
  }
}
const bu = Rs.length;
function Go(e) {
  if (!e)
    return;
  if (!e.isControllingVariants) {
    const n = e.parent ? Go(e.parent) || {} : {};
    return e.props.initial !== void 0 && (n.initial = e.props.initial), n;
  }
  const t = {};
  for (let n = 0; n < bu; n++) {
    const s = Rs[n], i = e.props[s];
    (At(i) || i === !1) && (t[s] = i);
  }
  return t;
}
function Ko(e, t) {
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
const yu = [...Ds].reverse(), vu = Ds.length;
function wu(e) {
  return (t) => Promise.all(t.map(({ animation: n, options: s }) => xd(e, n, s)));
}
function ku(e) {
  let t = wu(e), n = Pi(), s = !0;
  const i = (l) => (c, u) => {
    var f;
    const h = ot(e, u, l === "exit" ? (f = e.presenceContext) == null ? void 0 : f.custom : void 0);
    if (h) {
      const { transition: m, transitionEnd: p, ...w } = h;
      c = { ...c, ...w, ...p };
    }
    return c;
  };
  function r(l) {
    t = l(e);
  }
  function o(l) {
    const { props: c } = e, u = Go(e.parent) || {}, h = [], f = /* @__PURE__ */ new Set();
    let m = {}, p = 1 / 0;
    for (let x = 0; x < vu; x++) {
      const v = yu[x], S = n[v], b = c[v] !== void 0 ? c[v] : u[v], P = At(b), T = v === l ? S.isActive : null;
      T === !1 && (p = x);
      let R = b === u[v] && b !== c[v] && P;
      if (R && s && e.manuallyAnimateOnMount && (R = !1), S.protectedKeys = { ...m }, // If it isn't active and hasn't *just* been set as inactive
      !S.isActive && T === null || // If we didn't and don't have any defined prop for this animation type
      !b && !S.prevProp || // Or if the prop doesn't define an animation
      ln(b) || typeof b == "boolean")
        continue;
      if (v === "exit" && S.isActive && T !== !0) {
        S.prevResolvedValues && (m = {
          ...m,
          ...S.prevResolvedValues
        });
        continue;
      }
      const z = Tu(S.prevProp, b);
      let g = z || // If we're making this variant active, we want to always make it active
      v === l && S.isActive && !R && P || // If we removed a higher-priority variant (i is in reverse order)
      x > p && P, D = !1;
      const I = Array.isArray(b) ? b : [b];
      let U = I.reduce(i(v), {});
      T === !1 && (U = {});
      const { prevResolvedValues: J = {} } = S, he = {
        ...J,
        ...U
      }, fe = (W) => {
        g = !0, f.has(W) && (D = !0, f.delete(W)), S.needsAnimating[W] = !0;
        const K = e.getValue(W);
        K && (K.liveStyle = !1);
      };
      for (const W in he) {
        const K = U[W], te = J[W];
        if (m.hasOwnProperty(W))
          continue;
        let A = !1;
        Un(K) && Un(te) ? A = !Ko(K, te) : A = K !== te, A ? K != null ? fe(W) : f.add(W) : K !== void 0 && f.has(W) ? fe(W) : S.protectedKeys[W] = !0;
      }
      S.prevProp = b, S.prevResolvedValues = U, S.isActive && (m = { ...m, ...U }), s && e.blockInitialAnimation && (g = !1);
      const Y = R && z;
      g && (!Y || D) && h.push(...I.map((W) => {
        const K = { type: v };
        if (typeof W == "string" && s && !Y && e.manuallyAnimateOnMount && e.parent) {
          const { parent: te } = e, A = ot(te, W);
          if (te.enteringChildren && A) {
            const { delayChildren: y } = A.transition || {};
            K.delay = mo(te.enteringChildren, e, y);
          }
        }
        return {
          animation: W,
          options: K
        };
      }));
    }
    if (f.size) {
      const x = {};
      if (typeof c.initial != "boolean") {
        const v = ot(e, Array.isArray(c.initial) ? c.initial[0] : c.initial);
        v && v.transition && (x.transition = v.transition);
      }
      f.forEach((v) => {
        const S = e.getBaseTarget(v), b = e.getValue(v);
        b && (b.liveStyle = !0), x[v] = S ?? null;
      }), h.push({ animation: x });
    }
    let w = !!h.length;
    return s && (c.initial === !1 || c.initial === c.animate) && !e.manuallyAnimateOnMount && (w = !1), s = !1, w ? t(h) : Promise.resolve();
  }
  function a(l, c) {
    var h;
    if (n[l].isActive === c)
      return Promise.resolve();
    (h = e.variantChildren) == null || h.forEach((f) => {
      var m;
      return (m = f.animationState) == null ? void 0 : m.setActive(l, c);
    }), n[l].isActive = c;
    const u = o(l);
    for (const f in n)
      n[f].protectedKeys = {};
    return u;
  }
  return {
    animateChanges: o,
    setActive: a,
    setAnimateFunction: r,
    getState: () => n,
    reset: () => {
      n = Pi();
    }
  };
}
function Tu(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !Ko(t, e) : !1;
}
function Ge(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Pi() {
  return {
    animate: Ge(!0),
    whileInView: Ge(),
    whileHover: Ge(),
    whileTap: Ge(),
    whileDrag: Ge(),
    whileFocus: Ge(),
    exit: Ge()
  };
}
function Ai(e, t) {
  e.min = t.min, e.max = t.max;
}
function Se(e, t) {
  Ai(e.x, t.x), Ai(e.y, t.y);
}
function Ci(e, t) {
  e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
const Yo = 1e-4, Su = 1 - Yo, ju = 1 + Yo, Ho = 0.01, Pu = 0 - Ho, Au = 0 + Ho;
function be(e) {
  return e.max - e.min;
}
function Cu(e, t, n) {
  return Math.abs(e - t) <= n;
}
function Mi(e, t, n, s = 0.5) {
  e.origin = s, e.originPoint = ie(t.min, t.max, e.origin), e.scale = be(n) / be(t), e.translate = ie(n.min, n.max, e.origin) - e.originPoint, (e.scale >= Su && e.scale <= ju || isNaN(e.scale)) && (e.scale = 1), (e.translate >= Pu && e.translate <= Au || isNaN(e.translate)) && (e.translate = 0);
}
function vt(e, t, n, s) {
  Mi(e.x, t.x, n.x, s ? s.originX : void 0), Mi(e.y, t.y, n.y, s ? s.originY : void 0);
}
function Ni(e, t, n) {
  e.min = n.min + t.min, e.max = e.min + be(t);
}
function Mu(e, t, n) {
  Ni(e.x, t.x, n.x), Ni(e.y, t.y, n.y);
}
function Ei(e, t, n) {
  e.min = t.min - n.min, e.max = e.min + be(t);
}
function nn(e, t, n) {
  Ei(e.x, t.x, n.x), Ei(e.y, t.y, n.y);
}
function Di(e, t, n, s, i) {
  return e -= t, e = tn(e, 1 / n, s), i !== void 0 && (e = tn(e, 1 / i, s)), e;
}
function Nu(e, t = 0, n = 1, s = 0.5, i, r = e, o = e) {
  if (Ne.test(t) && (t = parseFloat(t), t = ie(o.min, o.max, t / 100) - o.min), typeof t != "number")
    return;
  let a = ie(r.min, r.max, s);
  e === r && (a -= t), e.min = Di(e.min, t, n, a, i), e.max = Di(e.max, t, n, a, i);
}
function Ri(e, t, [n, s, i], r, o) {
  Nu(e, t[n], t[s], t[i], t.scale, r, o);
}
const Eu = ["x", "scaleX", "originX"], Du = ["y", "scaleY", "originY"];
function Vi(e, t, n, s) {
  Ri(e.x, t, Eu, n ? n.x : void 0, s ? s.x : void 0), Ri(e.y, t, Du, n ? n.y : void 0, s ? s.y : void 0);
}
function Li(e) {
  return e.translate === 0 && e.scale === 1;
}
function Xo(e) {
  return Li(e.x) && Li(e.y);
}
function Ii(e, t) {
  return e.min === t.min && e.max === t.max;
}
function Ru(e, t) {
  return Ii(e.x, t.x) && Ii(e.y, t.y);
}
function Oi(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function qo(e, t) {
  return Oi(e.x, t.x) && Oi(e.y, t.y);
}
function Fi(e) {
  return be(e.x) / be(e.y);
}
function Bi(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
function Ce(e) {
  return [e("x"), e("y")];
}
function Vu(e, t, n) {
  let s = "";
  const i = e.x.translate / t.x, r = e.y.translate / t.y, o = (n == null ? void 0 : n.z) || 0;
  if ((i || r || o) && (s = `translate3d(${i}px, ${r}px, ${o}px) `), (t.x !== 1 || t.y !== 1) && (s += `scale(${1 / t.x}, ${1 / t.y}) `), n) {
    const { transformPerspective: c, rotate: u, rotateX: h, rotateY: f, skewX: m, skewY: p } = n;
    c && (s = `perspective(${c}px) ${s}`), u && (s += `rotate(${u}deg) `), h && (s += `rotateX(${h}deg) `), f && (s += `rotateY(${f}deg) `), m && (s += `skewX(${m}deg) `), p && (s += `skewY(${p}deg) `);
  }
  const a = e.x.scale * t.x, l = e.y.scale * t.y;
  return (a !== 1 || l !== 1) && (s += `scale(${a}, ${l})`), s || "none";
}
const Zo = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"], Lu = Zo.length, _i = (e) => typeof e == "string" ? parseFloat(e) : e, zi = (e) => typeof e == "number" || N.test(e);
function Iu(e, t, n, s, i, r) {
  i ? (e.opacity = ie(0, n.opacity ?? 1, Ou(s)), e.opacityExit = ie(t.opacity ?? 1, 0, Fu(s))) : r && (e.opacity = ie(t.opacity ?? 1, n.opacity ?? 1, s));
  for (let o = 0; o < Lu; o++) {
    const a = `border${Zo[o]}Radius`;
    let l = $i(t, a), c = $i(n, a);
    if (l === void 0 && c === void 0)
      continue;
    l || (l = 0), c || (c = 0), l === 0 || c === 0 || zi(l) === zi(c) ? (e[a] = Math.max(ie(_i(l), _i(c), s), 0), (Ne.test(c) || Ne.test(l)) && (e[a] += "%")) : e[a] = c;
  }
  (t.rotate || n.rotate) && (e.rotate = ie(t.rotate || 0, n.rotate || 0, s));
}
function $i(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const Ou = /* @__PURE__ */ Jo(0, 0.5, $r), Fu = /* @__PURE__ */ Jo(0.5, 0.95, ke);
function Jo(e, t, n) {
  return (s) => s < e ? 0 : s > t ? 1 : n(/* @__PURE__ */ St(e, t, s));
}
function Bu(e, t, n) {
  const s = ge(e) ? e : at(e);
  return s.start(js("", s, t, n)), s.animation;
}
function Ct(e, t, n, s = { passive: !0 }) {
  return e.addEventListener(t, n, s), () => e.removeEventListener(t, n);
}
const _u = (e, t) => e.depth - t.depth;
class zu {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(t) {
    ds(this.children, t), this.isDirty = !0;
  }
  remove(t) {
    qt(this.children, t), this.isDirty = !0;
  }
  forEach(t) {
    this.isDirty && this.children.sort(_u), this.isDirty = !1, this.children.forEach(t);
  }
}
function $u(e, t) {
  const n = xe.now(), s = ({ timestamp: i }) => {
    const r = i - n;
    r >= t && (ze(s), e(r - t));
  };
  return ee.setup(s, !0), () => ze(s);
}
function Gt(e) {
  return ge(e) ? e.get() : e;
}
class Wu {
  constructor() {
    this.members = [];
  }
  add(t) {
    ds(this.members, t);
    for (let n = this.members.length - 1; n >= 0; n--) {
      const s = this.members[n];
      if (s === t || s === this.lead || s === this.prevLead)
        continue;
      const i = s.instance;
      i && i.isConnected === !1 && s.isPresent !== !1 && !s.snapshot && qt(this.members, s);
    }
    t.scheduleRender();
  }
  remove(t) {
    if (qt(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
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
const Kt = {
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
}, vn = ["", "X", "Y", "Z"], Uu = 1e3;
let Gu = 0;
function wn(e, t, n, s) {
  const { latestValues: i } = t;
  i[e] && (n[e] = i[e], t.setStaticValue(e, 0), s && (s[e] = 0));
}
function Qo(e) {
  if (e.hasCheckedOptimisedAppear = !0, e.root === e)
    return;
  const { visualElement: t } = e.options;
  if (!t)
    return;
  const n = yo(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: r } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", ee, !(i || r));
  }
  const { parent: s } = e;
  s && !s.hasCheckedOptimisedAppear && Qo(s);
}
function ea({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: s, resetTransform: i }) {
  return class {
    constructor(o = {}, a = t == null ? void 0 : t()) {
      this.id = Gu++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(Hu), this.nodes.forEach(Ju), this.nodes.forEach(Qu), this.nodes.forEach(Xu);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = o, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new zu());
    }
    addEventListener(o, a) {
      return this.eventHandlers.has(o) || this.eventHandlers.set(o, new us()), this.eventHandlers.get(o).add(a);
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
      this.isSVG = Es(o) && !Yd(o), this.instance = o;
      const { layoutId: a, layout: l, visualElement: c } = this.options;
      if (c && !c.current && c.mount(o), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0), e) {
        let u, h = 0;
        const f = () => this.root.updateBlockedByResize = !1;
        ee.read(() => {
          h = window.innerWidth;
        }), e(o, () => {
          const m = window.innerWidth;
          m !== h && (h = m, this.root.updateBlockedByResize = !0, u && u(), u = $u(f, 250), Kt.hasAnimatedSinceResize && (Kt.hasAnimatedSinceResize = !1, this.nodes.forEach(Gi)));
        });
      }
      a && this.root.registerSharedNode(a, this), this.options.animate !== !1 && c && (a || l) && this.addEventListener("didUpdate", ({ delta: u, hasLayoutChanged: h, hasRelativeLayoutChanged: f, layout: m }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const p = this.options.transition || c.getDefaultTransition() || ih, { onLayoutAnimationStart: w, onLayoutAnimationComplete: x } = c.getProps(), v = !this.targetLayout || !qo(this.targetLayout, m), S = !h && f;
        if (this.options.layoutRoot || this.resumeFrom || S || h && (v || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const b = {
            ...Ss(p, "layout"),
            onPlay: w,
            onComplete: x
          };
          (c.shouldReduceMotion || this.options.layoutRoot) && (b.delay = 0, b.type = !1), this.startAnimation(b), this.setAnimationOrigin(u, S);
        } else
          h || Gi(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = m;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const o = this.getStack();
      o && o.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), ze(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(eh), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Qo(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let u = 0; u < this.path.length; u++) {
        const h = this.path[u];
        h.shouldResetTransform = !0, h.updateScroll("snapshot"), h.options.layoutRoot && h.willUpdate(!1);
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l)
        return;
      const c = this.getTransformTemplate();
      this.prevTransformTemplateValue = c ? c(this.latestValues, "") : void 0, this.updateSnapshot(), o && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(Wi);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Ui);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(Zu), this.nodes.forEach(Ku), this.nodes.forEach(Yu)) : this.nodes.forEach(Ui), this.clearAllSnapshots();
      const a = xe.now();
      me.delta = Ee(0, 1e3 / 60, a - me.timestamp), me.timestamp = a, me.isProcessing = !0, hn.update.process(me), hn.preRender.process(me), hn.render.process(me), me.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Ms.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(qu), this.sharedNodes.forEach(th);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, ee.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      ee.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !be(this.snapshot.measuredBox.x) && !be(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++)
          this.path[l].updateScroll();
      const o = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected = le(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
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
      const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, a = this.projectionDelta && !Xo(this.projectionDelta), l = this.getTransformTemplate(), c = l ? l(this.latestValues, "") : void 0, u = c !== this.prevTransformTemplateValue;
      o && this.instance && (a || Ye(this.latestValues) || u) && (i(this.instance, c), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(o = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return o && (l = this.removeTransform(l)), rh(l), {
        animationId: this.root.animationId,
        measuredBox: a,
        layoutBox: l,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var c;
      const { visualElement: o } = this.options;
      if (!o)
        return le();
      const a = o.measureViewportBox();
      if (!(((c = this.scroll) == null ? void 0 : c.wasRoot) || this.path.some(oh))) {
        const { scroll: u } = this.root;
        u && (it(a.x, u.offset.x), it(a.y, u.offset.y));
      }
      return a;
    }
    removeElementScroll(o) {
      var l;
      const a = le();
      if (Se(a, o), (l = this.scroll) != null && l.wasRoot)
        return a;
      for (let c = 0; c < this.path.length; c++) {
        const u = this.path[c], { scroll: h, options: f } = u;
        u !== this.root && h && f.layoutScroll && (h.wasRoot && Se(a, o), it(a.x, h.offset.x), it(a.y, h.offset.y));
      }
      return a;
    }
    applyTransform(o, a = !1) {
      const l = le();
      Se(l, o);
      for (let c = 0; c < this.path.length; c++) {
        const u = this.path[c];
        !a && u.options.layoutScroll && u.scroll && u !== u.root && rt(l, {
          x: -u.scroll.offset.x,
          y: -u.scroll.offset.y
        }), Ye(u.latestValues) && rt(l, u.latestValues);
      }
      return Ye(this.latestValues) && rt(l, this.latestValues), l;
    }
    removeTransform(o) {
      const a = le();
      Se(a, o);
      for (let l = 0; l < this.path.length; l++) {
        const c = this.path[l];
        if (!c.instance || !Ye(c.latestValues))
          continue;
        Zn(c.latestValues) && c.updateSnapshot();
        const u = le(), h = c.measurePageBox();
        Se(u, h), Vi(a, c.latestValues, c.snapshot ? c.snapshot.layoutBox : void 0, u);
      }
      return Ye(this.latestValues) && Vi(a, this.latestValues), a;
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
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== me.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(o = !1) {
      var m;
      const a = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
      const l = !!this.resumingFrom || this !== a;
      if (!(o || l && this.isSharedProjectionDirty || this.isProjectionDirty || (m = this.parent) != null && m.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: u, layoutId: h } = this.options;
      if (!this.layout || !(u || h))
        return;
      this.resolvedRelativeTargetAt = me.timestamp;
      const f = this.getClosestProjectingParent();
      f && this.linkedParentVersion !== f.layoutVersion && !f.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (f && f.layout ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = le(), this.targetWithTransforms = le()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Mu(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Se(this.target, this.layout.layoutBox), Oo(this.target, this.targetDelta)) : Se(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, f && !!f.resumingFrom == !!this.resumingFrom && !f.options.layoutScroll && f.target && this.animationProgress !== 1 ? this.createRelativeTarget(f, this.target, f.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Zn(this.parent.latestValues) || Io(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(o, a, l) {
      this.relativeParent = o, this.linkedParentVersion = o.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = le(), this.relativeTargetOrigin = le(), nn(this.relativeTargetOrigin, a, l), Se(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var p;
      const o = this.getLead(), a = !!this.resumingFrom || this !== o;
      let l = !0;
      if ((this.isProjectionDirty || (p = this.parent) != null && p.isProjectionDirty) && (l = !1), a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1), this.resolvedRelativeTargetAt === me.timestamp && (l = !1), l)
        return;
      const { layout: c, layoutId: u } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(c || u))
        return;
      Se(this.layoutCorrected, this.layout.layoutBox);
      const h = this.treeScale.x, f = this.treeScale.y;
      iu(this.layoutCorrected, this.treeScale, this.path, a), o.layout && !o.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (o.target = o.layout.layoutBox, o.targetWithTransforms = le());
      const { target: m } = o;
      if (!m) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Ci(this.prevProjectionDelta.x, this.projectionDelta.x), Ci(this.prevProjectionDelta.y, this.projectionDelta.y)), vt(this.projectionDelta, this.layoutCorrected, m, this.latestValues), (this.treeScale.x !== h || this.treeScale.y !== f || !Bi(this.projectionDelta.x, this.prevProjectionDelta.x) || !Bi(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", m));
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
      this.prevProjectionDelta = st(), this.projectionDelta = st(), this.projectionDeltaWithTransform = st();
    }
    setAnimationOrigin(o, a = !1) {
      const l = this.snapshot, c = l ? l.latestValues : {}, u = { ...this.latestValues }, h = st();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
      const f = le(), m = l ? l.source : void 0, p = this.layout ? this.layout.source : void 0, w = m !== p, x = this.getStack(), v = !x || x.members.length <= 1, S = !!(w && !v && this.options.crossfade === !0 && !this.path.some(sh));
      this.animationProgress = 0;
      let b;
      this.mixTargetDelta = (P) => {
        const T = P / 1e3;
        Ki(h.x, o.x, T), Ki(h.y, o.y, T), this.setTargetDelta(h), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (nn(f, this.layout.layoutBox, this.relativeParent.layout.layoutBox), nh(this.relativeTarget, this.relativeTargetOrigin, f, T), b && Ru(this.relativeTarget, b) && (this.isProjectionDirty = !1), b || (b = le()), Se(b, this.relativeTarget)), w && (this.animationValues = u, Iu(u, c, this.latestValues, T, S, v)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = T;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(o) {
      var a, l, c;
      this.notifyListeners("animationStart"), (a = this.currentAnimation) == null || a.stop(), (c = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) == null || c.stop(), this.pendingAnimation && (ze(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = ee.update(() => {
        Kt.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = at(0)), this.motionValue.jump(0, !1), this.currentAnimation = Bu(this.motionValue, [0, 1e3], {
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
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Uu), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const o = this.getLead();
      let { targetWithTransforms: a, target: l, layout: c, latestValues: u } = o;
      if (!(!a || !l || !c)) {
        if (this !== o && this.layout && c && ta(this.options.animationType, this.layout.layoutBox, c.layoutBox)) {
          l = this.target || le();
          const h = be(this.layout.layoutBox.x);
          l.x.min = o.target.x.min, l.x.max = l.x.min + h;
          const f = be(this.layout.layoutBox.y);
          l.y.min = o.target.y.min, l.y.max = l.y.min + f;
        }
        Se(a, l), rt(a, u), vt(this.projectionDeltaWithTransform, this.layoutCorrected, a, u);
      }
    }
    registerSharedNode(o, a) {
      this.sharedNodes.has(o) || this.sharedNodes.set(o, new Wu()), this.sharedNodes.get(o).add(a);
      const c = a.options.initialPromotionConfig;
      a.promote({
        transition: c ? c.transition : void 0,
        preserveFollowOpacity: c && c.shouldPreserveFollowOpacity ? c.shouldPreserveFollowOpacity(a) : void 0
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
      const c = this.getStack();
      c && c.promote(this, l), o && (this.projectionDelta = void 0, this.needsReset = !0), a && this.setOptions({ transition: a });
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
      const c = {};
      l.z && wn("z", o, c, this.animationValues);
      for (let u = 0; u < vn.length; u++)
        wn(`rotate${vn[u]}`, o, c, this.animationValues), wn(`skew${vn[u]}`, o, c, this.animationValues);
      o.render();
      for (const u in c)
        o.setStaticValue(u, c[u]), this.animationValues && (this.animationValues[u] = c[u]);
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
        this.needsReset = !1, o.visibility = "", o.opacity = "", o.pointerEvents = Gt(a == null ? void 0 : a.pointerEvents) || "", o.transform = l ? l(this.latestValues, "") : "none";
        return;
      }
      const c = this.getLead();
      if (!this.projectionDelta || !this.layout || !c.target) {
        this.options.layoutId && (o.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, o.pointerEvents = Gt(a == null ? void 0 : a.pointerEvents) || ""), this.hasProjected && !Ye(this.latestValues) && (o.transform = l ? l({}, "") : "none", this.hasProjected = !1);
        return;
      }
      o.visibility = "";
      const u = c.animationValues || c.latestValues;
      this.applyTransformsToTarget();
      let h = Vu(this.projectionDeltaWithTransform, this.treeScale, u);
      l && (h = l(u, h)), o.transform = h;
      const { x: f, y: m } = this.projectionDelta;
      o.transformOrigin = `${f.origin * 100}% ${m.origin * 100}% 0`, c.animationValues ? o.opacity = c === this ? u.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : u.opacityExit : o.opacity = c === this ? u.opacity !== void 0 ? u.opacity : "" : u.opacityExit !== void 0 ? u.opacityExit : 0;
      for (const p in Qn) {
        if (u[p] === void 0)
          continue;
        const { correct: w, applyTo: x, isCSSVariable: v } = Qn[p], S = h === "none" ? u[p] : w(u[p], c);
        if (x) {
          const b = x.length;
          for (let P = 0; P < b; P++)
            o[x[P]] = S;
        } else
          v ? this.options.visualElement.renderState.vars[p] = S : o[p] = S;
      }
      this.options.layoutId && (o.pointerEvents = c === this ? Gt(a == null ? void 0 : a.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((o) => {
        var a;
        return (a = o.currentAnimation) == null ? void 0 : a.stop();
      }), this.root.nodes.forEach(Wi), this.root.sharedNodes.clear();
    }
  };
}
function Ku(e) {
  e.updateLayout();
}
function Yu(e) {
  var n;
  const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: i } = e.layout, { animationType: r } = e.options, o = t.source !== e.layout.source;
    r === "size" ? Ce((h) => {
      const f = o ? t.measuredBox[h] : t.layoutBox[h], m = be(f);
      f.min = s[h].min, f.max = f.min + m;
    }) : ta(r, t.layoutBox, s) && Ce((h) => {
      const f = o ? t.measuredBox[h] : t.layoutBox[h], m = be(s[h]);
      f.max = f.min + m, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[h].max = e.relativeTarget[h].min + m);
    });
    const a = st();
    vt(a, s, t.layoutBox);
    const l = st();
    o ? vt(l, e.applyTransform(i, !0), t.measuredBox) : vt(l, s, t.layoutBox);
    const c = !Xo(a);
    let u = !1;
    if (!e.resumeFrom) {
      const h = e.getClosestProjectingParent();
      if (h && !h.resumeFrom) {
        const { snapshot: f, layout: m } = h;
        if (f && m) {
          const p = le();
          nn(p, t.layoutBox, f.layoutBox);
          const w = le();
          nn(w, s, m.layoutBox), qo(p, w) || (u = !0), h.options.layoutRoot && (e.relativeTarget = w, e.relativeTargetOrigin = p, e.relativeParent = h);
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: s,
      snapshot: t,
      delta: l,
      layoutDelta: a,
      hasLayoutChanged: c,
      hasRelativeLayoutChanged: u
    });
  } else if (e.isLead()) {
    const { onExitComplete: s } = e.options;
    s && s();
  }
  e.options.transition = void 0;
}
function Hu(e) {
  e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function Xu(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function qu(e) {
  e.clearSnapshot();
}
function Wi(e) {
  e.clearMeasurements();
}
function Ui(e) {
  e.isLayoutDirty = !1;
}
function Zu(e) {
  const { visualElement: t } = e.options;
  t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function Gi(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function Ju(e) {
  e.resolveTargetDelta();
}
function Qu(e) {
  e.calcProjection();
}
function eh(e) {
  e.resetSkewAndRotation();
}
function th(e) {
  e.removeLeadSnapshot();
}
function Ki(e, t, n) {
  e.translate = ie(t.translate, 0, n), e.scale = ie(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function Yi(e, t, n, s) {
  e.min = ie(t.min, n.min, s), e.max = ie(t.max, n.max, s);
}
function nh(e, t, n, s) {
  Yi(e.x, t.x, n.x, s), Yi(e.y, t.y, n.y, s);
}
function sh(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const ih = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Hi = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), Xi = Hi("applewebkit/") && !Hi("chrome/") ? Math.round : ke;
function qi(e) {
  e.min = Xi(e.min), e.max = Xi(e.max);
}
function rh(e) {
  qi(e.x), qi(e.y);
}
function ta(e, t, n) {
  return e === "position" || e === "preserve-aspect" && !Cu(Fi(t), Fi(n), 0.2);
}
function oh(e) {
  var t;
  return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot);
}
const ah = ea({
  attachResizeListener: (e, t) => Ct(e, "resize", t),
  measureScroll: () => {
    var e, t;
    return {
      x: document.documentElement.scrollLeft || ((e = document.body) == null ? void 0 : e.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((t = document.body) == null ? void 0 : t.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), kn = {
  current: void 0
}, na = ea({
  measureScroll: (e) => ({
    x: e.scrollLeft,
    y: e.scrollTop
  }),
  defaultParent: () => {
    if (!kn.current) {
      const e = new ah({});
      e.mount(window), e.setOptions({ layoutScroll: !0 }), kn.current = e;
    }
    return kn.current;
  },
  resetTransform: (e, t) => {
    e.style.transform = t !== void 0 ? t : "none";
  },
  checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), Is = Ze({
  transformPagePoint: (e) => e,
  isStatic: !1,
  reducedMotion: "never"
});
function Zi(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
function lh(...e) {
  return (t) => {
    let n = !1;
    const s = e.map((i) => {
      const r = Zi(i, t);
      return !n && typeof r == "function" && (n = !0), r;
    });
    if (n)
      return () => {
        for (let i = 0; i < s.length; i++) {
          const r = s[i];
          typeof r == "function" ? r() : Zi(e[i], null);
        }
      };
  };
}
function ch(...e) {
  return on.useCallback(lh(...e), e);
}
class dh extends on.Component {
  getSnapshotBeforeUpdate(t) {
    const n = this.props.childRef.current;
    if (n && t.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const s = n.offsetParent, i = Xn(s) && s.offsetWidth || 0, r = Xn(s) && s.offsetHeight || 0, o = this.props.sizeRef.current;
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
function uh({ children: e, isPresent: t, anchorX: n, anchorY: s, root: i, pop: r }) {
  var f;
  const o = os(), a = ye(null), l = ye({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  }), { nonce: c } = pe(Is), u = ((f = e.props) == null ? void 0 : f.ref) ?? (e == null ? void 0 : e.ref), h = ch(a, u);
  return as(() => {
    const { width: m, height: p, top: w, left: x, right: v, bottom: S } = l.current;
    if (t || r === !1 || !a.current || !m || !p)
      return;
    const b = n === "left" ? `left: ${x}` : `right: ${v}`, P = s === "bottom" ? `bottom: ${S}` : `top: ${w}`;
    a.current.dataset.motionPopId = o;
    const T = document.createElement("style");
    c && (T.nonce = c);
    const R = i ?? document.head;
    return R.appendChild(T), T.sheet && T.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${m}px !important;
            height: ${p}px !important;
            ${b}px !important;
            ${P}px !important;
          }
        `), () => {
      R.contains(T) && R.removeChild(T);
    };
  }, [t]), d.jsx(dh, { isPresent: t, childRef: a, sizeRef: l, pop: r, children: r === !1 ? e : on.cloneElement(e, { ref: h }) });
}
const hh = ({ children: e, initial: t, isPresent: n, onExitComplete: s, custom: i, presenceAffectsLayout: r, mode: o, anchorX: a, anchorY: l, root: c }) => {
  const u = cs(fh), h = os();
  let f = !0, m = _e(() => (f = !1, {
    id: h,
    initial: t,
    isPresent: n,
    custom: i,
    onExitComplete: (p) => {
      u.set(p, !0);
      for (const w of u.values())
        if (!w)
          return;
      s && s();
    },
    register: (p) => (u.set(p, !1), () => u.delete(p))
  }), [n, u, s]);
  return r && f && (m = { ...m }), _e(() => {
    u.forEach((p, w) => u.set(w, !1));
  }, [n]), on.useEffect(() => {
    !n && !u.size && s && s();
  }, [n]), e = d.jsx(uh, { pop: o === "popLayout", isPresent: n, anchorX: a, anchorY: l, root: c, children: e }), d.jsx(an.Provider, { value: m, children: e });
};
function fh() {
  return /* @__PURE__ */ new Map();
}
function sa(e = !0) {
  const t = pe(an);
  if (t === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: s, register: i } = t, r = os();
  we(() => {
    if (e)
      return i(r);
  }, [e]);
  const o = Yt(() => e && s && s(r), [r, s, e]);
  return !n && s ? [!1, o] : [!0];
}
const It = (e) => e.key || "";
function Ji(e) {
  const t = [];
  return Da.forEach(e, (n) => {
    Ra(n) && t.push(n);
  }), t;
}
const wt = ({ children: e, custom: t, initial: n = !0, onExitComplete: s, presenceAffectsLayout: i = !0, mode: r = "sync", propagate: o = !1, anchorX: a = "left", anchorY: l = "top", root: c }) => {
  const [u, h] = sa(o), f = _e(() => Ji(e), [e]), m = o && !u ? [] : f.map(It), p = ye(!0), w = ye(f), x = cs(() => /* @__PURE__ */ new Map()), v = ye(/* @__PURE__ */ new Set()), [S, b] = re(f), [P, T] = re(f);
  Nr(() => {
    p.current = !1, w.current = f;
    for (let g = 0; g < P.length; g++) {
      const D = It(P[g]);
      m.includes(D) ? (x.delete(D), v.current.delete(D)) : x.get(D) !== !0 && x.set(D, !1);
    }
  }, [P, m.length, m.join("-")]);
  const R = [];
  if (f !== S) {
    let g = [...f];
    for (let D = 0; D < P.length; D++) {
      const I = P[D], U = It(I);
      m.includes(U) || (g.splice(D, 0, I), R.push(I));
    }
    return r === "wait" && R.length && (g = R), T(Ji(g)), b(f), null;
  }
  process.env.NODE_ENV !== "production" && r === "wait" && P.length > 1 && console.warn(`You're attempting to animate multiple children within AnimatePresence, but its mode is set to "wait". This will lead to odd visual behaviour.`);
  const { forceRender: z } = pe(ls);
  return d.jsx(d.Fragment, { children: P.map((g) => {
    const D = It(g), I = o && !u ? !1 : f === P || m.includes(D), U = () => {
      if (v.current.has(D))
        return;
      if (v.current.add(D), x.has(D))
        x.set(D, !0);
      else
        return;
      let J = !0;
      x.forEach((he) => {
        he || (J = !1);
      }), J && (z == null || z(), T(w.current), o && (h == null || h()), s && s());
    };
    return d.jsx(hh, { isPresent: I, initial: !p.current || n ? void 0 : !1, custom: t, presenceAffectsLayout: i, mode: r, root: c, onExitComplete: I ? void 0 : U, anchorX: a, anchorY: l, children: g }, D);
  }) });
}, ia = Ze({ strict: !1 }), Qi = {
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
let er = !1;
function mh() {
  if (er)
    return;
  const e = {};
  for (const t in Qi)
    e[t] = {
      isEnabled: (n) => Qi[t].some((s) => !!n[s])
    };
  Ro(e), er = !0;
}
function ra() {
  return mh(), eu();
}
function ph(e) {
  const t = ra();
  for (const n in e)
    t[n] = {
      ...t[n],
      ...e[n]
    };
  Ro(t);
}
const gh = /* @__PURE__ */ new Set([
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
function sn(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || gh.has(e);
}
let oa = (e) => !sn(e);
function xh(e) {
  typeof e == "function" && (oa = (t) => t.startsWith("on") ? !sn(t) : e(t));
}
try {
  xh(require("@emotion/is-prop-valid").default);
} catch {
}
function bh(e, t, n) {
  const s = {};
  for (const i in e)
    i === "values" && typeof e.values == "object" || (oa(i) || n === !0 && sn(i) || !t && !sn(i) || // If trying to use native HTML drag events, forward drag listeners
    e.draggable && i.startsWith("onDrag")) && (s[i] = e[i]);
  return s;
}
const dn = /* @__PURE__ */ Ze({});
function yh(e, t) {
  if (cn(e)) {
    const { initial: n, animate: s } = e;
    return {
      initial: n === !1 || At(n) ? n : void 0,
      animate: At(s) ? s : void 0
    };
  }
  return e.inherit !== !1 ? t : {};
}
function vh(e) {
  const { initial: t, animate: n } = yh(e, pe(dn));
  return _e(() => ({ initial: t, animate: n }), [tr(t), tr(n)]);
}
function tr(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const Os = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function aa(e, t, n) {
  for (const s in t)
    !ge(t[s]) && !_o(s, n) && (e[s] = t[s]);
}
function wh({ transformTemplate: e }, t) {
  return _e(() => {
    const n = Os();
    return Vs(n, t, e), Object.assign({}, n.vars, n.style);
  }, [t]);
}
function kh(e, t) {
  const n = e.style || {}, s = {};
  return aa(s, n, e), Object.assign(s, wh(e, t)), s;
}
function Th(e, t) {
  const n = {}, s = kh(e, t);
  return e.drag && e.dragListener !== !1 && (n.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = s, n;
}
const la = () => ({
  ...Os(),
  attrs: {}
});
function Sh(e, t, n, s) {
  const i = _e(() => {
    const r = la();
    return zo(r, t, Wo(s), e.transformTemplate, e.style), {
      ...r.attrs,
      style: { ...r.style }
    };
  }, [t]);
  if (e.style) {
    const r = {};
    aa(r, e.style, e), i.style = { ...r, ...i.style };
  }
  return i;
}
const jh = [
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
function Fs(e) {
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
      !!(jh.indexOf(e) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(e))
    )
  );
}
function Ph(e, t, n, { latestValues: s }, i, r = !1, o) {
  const l = (o ?? Fs(e) ? Sh : Th)(t, s, i, e), c = bh(t, typeof e == "string", r), u = e !== kr ? { ...c, ...l, ref: n } : {}, { children: h } = t, f = _e(() => ge(h) ? h.get() : h, [h]);
  return Ht(e, {
    ...u,
    children: f
  });
}
function Ah({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, s, i) {
  return {
    latestValues: Ch(n, s, i, e),
    renderState: t()
  };
}
function Ch(e, t, n, s) {
  const i = {}, r = s(e, {});
  for (const f in r)
    i[f] = Gt(r[f]);
  let { initial: o, animate: a } = e;
  const l = cn(e), c = Eo(e);
  t && c && !l && e.inherit !== !1 && (o === void 0 && (o = t.initial), a === void 0 && (a = t.animate));
  let u = n ? n.initial === !1 : !1;
  u = u || o === !1;
  const h = u ? a : o;
  if (h && typeof h != "boolean" && !ln(h)) {
    const f = Array.isArray(h) ? h : [h];
    for (let m = 0; m < f.length; m++) {
      const p = Ps(e, f[m]);
      if (p) {
        const { transitionEnd: w, transition: x, ...v } = p;
        for (const S in v) {
          let b = v[S];
          if (Array.isArray(b)) {
            const P = u ? b.length - 1 : 0;
            b = b[P];
          }
          b !== null && (i[S] = b);
        }
        for (const S in w)
          i[S] = w[S];
      }
    }
  }
  return i;
}
const ca = (e) => (t, n) => {
  const s = pe(dn), i = pe(an), r = () => Ah(e, t, s, i);
  return n ? r() : cs(r);
}, Mh = /* @__PURE__ */ ca({
  scrapeMotionValuesFromProps: Ls,
  createRenderState: Os
}), Nh = /* @__PURE__ */ ca({
  scrapeMotionValuesFromProps: Uo,
  createRenderState: la
}), Eh = Symbol.for("motionComponentSymbol");
function Dh(e, t, n) {
  const s = ye(n);
  as(() => {
    s.current = n;
  });
  const i = ye(null);
  return Yt((r) => {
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
const da = Ze({});
function Qe(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function Rh(e, t, n, s, i, r) {
  var b, P;
  const { visualElement: o } = pe(dn), a = pe(ia), l = pe(an), c = pe(Is), u = c.reducedMotion, h = c.skipAnimations, f = ye(null), m = ye(!1);
  s = s || a.renderer, !f.current && s && (f.current = s(e, {
    visualState: t,
    parent: o,
    props: n,
    presenceContext: l,
    blockInitialAnimation: l ? l.initial === !1 : !1,
    reducedMotionConfig: u,
    skipAnimations: h,
    isSVG: r
  }), m.current && f.current && (f.current.manuallyAnimateOnMount = !0));
  const p = f.current, w = pe(da);
  p && !p.projection && i && (p.type === "html" || p.type === "svg") && Vh(f.current, n, i, w);
  const x = ye(!1);
  as(() => {
    p && x.current && p.update(n, l);
  });
  const v = n[bo], S = ye(!!v && !((b = window.MotionHandoffIsComplete) != null && b.call(window, v)) && ((P = window.MotionHasOptimisedAnimation) == null ? void 0 : P.call(window, v)));
  return Nr(() => {
    m.current = !0, p && (x.current = !0, window.MotionIsMounted = !0, p.updateFeatures(), p.scheduleRenderMicrotask(), S.current && p.animationState && p.animationState.animateChanges());
  }), we(() => {
    p && (!S.current && p.animationState && p.animationState.animateChanges(), S.current && (queueMicrotask(() => {
      var T;
      (T = window.MotionHandoffMarkAsComplete) == null || T.call(window, v);
    }), S.current = !1), p.enteringChildren = void 0);
  }), p;
}
function Vh(e, t, n, s) {
  const { layoutId: i, layout: r, drag: o, dragConstraints: a, layoutScroll: l, layoutRoot: c, layoutCrossfade: u } = t;
  e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : ua(e.parent)), e.projection.setOptions({
    layoutId: i,
    layout: r,
    alwaysMeasureLayout: !!o || a && Qe(a),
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
    layoutRoot: c
  });
}
function ua(e) {
  if (e)
    return e.options.allowProjection !== !1 ? e.projection : ua(e.parent);
}
function Tn(e, { forwardMotionProps: t = !1, type: n } = {}, s, i) {
  s && ph(s);
  const r = n ? n === "svg" : Fs(e), o = r ? Nh : Mh;
  function a(c, u) {
    let h;
    const f = {
      ...pe(Is),
      ...c,
      layoutId: Lh(c)
    }, { isStatic: m } = f, p = vh(c), w = o(c, m);
    if (!m && Mr) {
      Ih(f, s);
      const x = Oh(f);
      h = x.MeasureLayout, p.visualElement = Rh(e, w, f, i, x.ProjectionNode, r);
    }
    return d.jsxs(dn.Provider, { value: p, children: [h && p.visualElement ? d.jsx(h, { visualElement: p.visualElement, ...f }) : null, Ph(e, c, Dh(w, p.visualElement, u), w, m, t, r)] });
  }
  a.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const l = rs(a);
  return l[Eh] = e, l;
}
function Lh({ layoutId: e }) {
  const t = pe(ls).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function Ih(e, t) {
  const n = pe(ia).strict;
  if (process.env.NODE_ENV !== "production" && t && n) {
    const s = "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead.";
    e.ignoreStrict ? lt(!1, s, "lazy-strict-mode") : Re(!1, s, "lazy-strict-mode");
  }
}
function Oh(e) {
  const t = ra(), { drag: n, layout: s } = t;
  if (!n && !s)
    return {};
  const i = { ...n, ...s };
  return {
    MeasureLayout: n != null && n.isEnabled(e) || s != null && s.isEnabled(e) ? i.MeasureLayout : void 0,
    ProjectionNode: i.ProjectionNode
  };
}
function Fh(e, t) {
  if (typeof Proxy > "u")
    return Tn;
  const n = /* @__PURE__ */ new Map(), s = (r, o) => Tn(r, o, e, t), i = (r, o) => (process.env.NODE_ENV !== "production" && hs(!1, "motion() is deprecated. Use motion.create() instead."), s(r, o));
  return new Proxy(i, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (r, o) => o === "create" ? s : (n.has(o) || n.set(o, Tn(o, void 0, e, t)), n.get(o))
  });
}
const Bh = (e, t) => t.isSVG ?? Fs(e) ? new xu(t) : new uu(t, {
  allowProjection: e !== kr
});
class _h extends We {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(t) {
    super(t), t.animationState || (t.animationState = ku(t));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    ln(t) && (this.unmountControls = t.subscribe(this.node));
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
let zh = 0;
class $h extends We {
  constructor() {
    super(...arguments), this.id = zh++;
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
const Wh = {
  animation: {
    Feature: _h
  },
  exit: {
    Feature: $h
  }
};
function Dt(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY
    }
  };
}
const Uh = (e) => (t) => Ns(t) && e(t, Dt(t));
function kt(e, t, n, s) {
  return Ct(e, t, Uh(n), s);
}
const ha = ({ current: e }) => e ? e.ownerDocument.defaultView : null, nr = (e, t) => Math.abs(e - t);
function Gh(e, t) {
  const n = nr(e.x, t.x), s = nr(e.y, t.y);
  return Math.sqrt(n ** 2 + s ** 2);
}
const sr = /* @__PURE__ */ new Set(["auto", "scroll"]);
class fa {
  constructor(t, n, { transformPagePoint: s, contextWindow: i = window, dragSnapToOrigin: r = !1, distanceThreshold: o = 3, element: a } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (m) => {
      this.handleScroll(m.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const m = jn(this.lastMoveEventInfo, this.history), p = this.startEvent !== null, w = Gh(m.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!p && !w)
        return;
      const { point: x } = m, { timestamp: v } = me;
      this.history.push({ ...x, timestamp: v });
      const { onStart: S, onMove: b } = this.handlers;
      p || (S && S(this.lastMoveEvent, m), this.startEvent = this.lastMoveEvent), b && b(this.lastMoveEvent, m);
    }, this.handlePointerMove = (m, p) => {
      this.lastMoveEvent = m, this.lastMoveEventInfo = Sn(p, this.transformPagePoint), ee.update(this.updatePoint, !0);
    }, this.handlePointerUp = (m, p) => {
      this.end();
      const { onEnd: w, onSessionEnd: x, resumeAnimation: v } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && v && v(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const S = jn(m.type === "pointercancel" ? this.lastMoveEventInfo : Sn(p, this.transformPagePoint), this.history);
      this.startEvent && w && w(m, S), x && x(m, S);
    }, !Ns(t))
      return;
    this.dragSnapToOrigin = r, this.handlers = n, this.transformPagePoint = s, this.distanceThreshold = o, this.contextWindow = i || window;
    const l = Dt(t), c = Sn(l, this.transformPagePoint), { point: u } = c, { timestamp: h } = me;
    this.history = [{ ...u, timestamp: h }];
    const { onSessionStart: f } = n;
    f && f(t, jn(c, this.history)), this.removeListeners = Mt(kt(this.contextWindow, "pointermove", this.handlePointerMove), kt(this.contextWindow, "pointerup", this.handlePointerUp), kt(this.contextWindow, "pointercancel", this.handlePointerUp)), a && this.startScrollTracking(a);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(t) {
    let n = t.parentElement;
    for (; n; ) {
      const s = getComputedStyle(n);
      (sr.has(s.overflowX) || sr.has(s.overflowY)) && this.scrollPositions.set(n, {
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
    r.x === 0 && r.y === 0 || (s ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += r.x, this.lastMoveEventInfo.point.y += r.y) : this.history.length > 0 && (this.history[0].x -= r.x, this.history[0].y -= r.y), this.scrollPositions.set(t, i), ee.update(this.updatePoint, !0));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), ze(this.updatePoint);
  }
}
function Sn(e, t) {
  return t ? { point: t(e.point) } : e;
}
function ir(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function jn({ point: e }, t) {
  return {
    point: e,
    delta: ir(e, ma(t)),
    offset: ir(e, Kh(t)),
    velocity: Yh(t, 0.1)
  };
}
function Kh(e) {
  return e[0];
}
function ma(e) {
  return e[e.length - 1];
}
function Yh(e, t) {
  if (e.length < 2)
    return { x: 0, y: 0 };
  let n = e.length - 1, s = null;
  const i = ma(e);
  for (; n >= 0 && (s = e[n], !(i.timestamp - s.timestamp > /* @__PURE__ */ Te(t))); )
    n--;
  if (!s)
    return { x: 0, y: 0 };
  s === e[0] && e.length > 2 && i.timestamp - s.timestamp > /* @__PURE__ */ Te(t) * 2 && (s = e[1]);
  const r = /* @__PURE__ */ ve(i.timestamp - s.timestamp);
  if (r === 0)
    return { x: 0, y: 0 };
  const o = {
    x: (i.x - s.x) / r,
    y: (i.y - s.y) / r
  };
  return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o;
}
function Hh(e, { min: t, max: n }, s) {
  return t !== void 0 && e < t ? e = s ? ie(t, e, s.min) : Math.max(e, t) : n !== void 0 && e > n && (e = s ? ie(n, e, s.max) : Math.min(e, n)), e;
}
function rr(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
  };
}
function Xh(e, { top: t, left: n, bottom: s, right: i }) {
  return {
    x: rr(e.x, n, i),
    y: rr(e.y, t, s)
  };
}
function or(e, t) {
  let n = t.min - e.min, s = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([n, s] = [s, n]), { min: n, max: s };
}
function qh(e, t) {
  return {
    x: or(e.x, t.x),
    y: or(e.y, t.y)
  };
}
function Zh(e, t) {
  let n = 0.5;
  const s = be(e), i = be(t);
  return i > s ? n = /* @__PURE__ */ St(t.min, t.max - s, e.min) : s > i && (n = /* @__PURE__ */ St(e.min, e.max - i, t.min)), Ee(0, 1, n);
}
function Jh(e, t) {
  const n = {};
  return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n;
}
const es = 0.35;
function Qh(e = es) {
  return e === !1 ? e = 0 : e === !0 && (e = es), {
    x: ar(e, "left", "right"),
    y: ar(e, "top", "bottom")
  };
}
function ar(e, t, n) {
  return {
    min: lr(e, t),
    max: lr(e, n)
  };
}
function lr(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const ef = /* @__PURE__ */ new WeakMap();
class tf {
  constructor(t) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = le(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t;
  }
  start(t, { snapToCursor: n = !1, distanceThreshold: s } = {}) {
    const { presenceContext: i } = this.visualElement;
    if (i && i.isPresent === !1)
      return;
    const r = (h) => {
      n && this.snapToCursor(Dt(h).point), this.stopAnimation();
    }, o = (h, f) => {
      const { drag: m, dragPropagation: p, onDragStart: w } = this.getProps();
      if (m && !p && (this.openDragLock && this.openDragLock(), this.openDragLock = Nd(m), !this.openDragLock))
        return;
      this.latestPointerEvent = h, this.latestPanInfo = f, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Ce((v) => {
        let S = this.getAxisMotionValue(v).get() || 0;
        if (Ne.test(S)) {
          const { projection: b } = this.visualElement;
          if (b && b.layout) {
            const P = b.layout.layoutBox[v];
            P && (S = be(P) * (parseFloat(S) / 100));
          }
        }
        this.originPoint[v] = S;
      }), w && ee.update(() => w(h, f), !1, !0), Gn(this.visualElement, "transform");
      const { animationState: x } = this.visualElement;
      x && x.setActive("whileDrag", !0);
    }, a = (h, f) => {
      this.latestPointerEvent = h, this.latestPanInfo = f;
      const { dragPropagation: m, dragDirectionLock: p, onDirectionLock: w, onDrag: x } = this.getProps();
      if (!m && !this.openDragLock)
        return;
      const { offset: v } = f;
      if (p && this.currentDirection === null) {
        this.currentDirection = sf(v), this.currentDirection !== null && w && w(this.currentDirection);
        return;
      }
      this.updateAxis("x", f.point, v), this.updateAxis("y", f.point, v), this.visualElement.render(), x && ee.update(() => x(h, f), !1, !0);
    }, l = (h, f) => {
      this.latestPointerEvent = h, this.latestPanInfo = f, this.stop(h, f), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, c = () => {
      const { dragSnapToOrigin: h } = this.getProps();
      (h || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: u } = this.getProps();
    this.panSession = new fa(t, {
      onSessionStart: r,
      onStart: o,
      onMove: a,
      onSessionEnd: l,
      resumeAnimation: c
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: u,
      distanceThreshold: s,
      contextWindow: ha(this.visualElement),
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
    a && ee.postRender(() => a(s, i));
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
    if (!s || !Ot(t, i, this.currentDirection))
      return;
    const r = this.getAxisMotionValue(t);
    let o = this.originPoint[t] + s[t];
    this.constraints && this.constraints[t] && (o = Hh(o, this.constraints[t], this.elastic[t])), r.set(o);
  }
  resolveConstraints() {
    var r;
    const { dragConstraints: t, dragElastic: n } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (r = this.visualElement.projection) == null ? void 0 : r.layout, i = this.constraints;
    t && Qe(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && s ? this.constraints = Xh(s.layoutBox, t) : this.constraints = !1, this.elastic = Qh(n), i !== this.constraints && !Qe(t) && s && this.constraints && !this.hasMutatedConstraints && Ce((o) => {
      this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = Jh(s.layoutBox[o], this.constraints[o]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !Qe(t))
      return !1;
    const s = t.current;
    Re(s !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: i } = this.visualElement;
    if (!i || !i.layout)
      return !1;
    const r = ru(s, i.root, this.visualElement.getTransformPagePoint());
    let o = qh(i.layout.layoutBox, r);
    if (n) {
      const a = n(nu(o));
      this.hasMutatedConstraints = !!a, a && (o = Lo(a));
    }
    return o;
  }
  startAnimation(t) {
    const { drag: n, dragMomentum: s, dragElastic: i, dragTransition: r, dragSnapToOrigin: o, onDragTransitionEnd: a } = this.getProps(), l = this.constraints || {}, c = Ce((u) => {
      if (!Ot(u, n, this.currentDirection))
        return;
      let h = l && l[u] || {};
      o && (h = { min: 0, max: 0 });
      const f = i ? 200 : 1e6, m = i ? 40 : 1e7, p = {
        type: "inertia",
        velocity: s ? t[u] : 0,
        bounceStiffness: f,
        bounceDamping: m,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...r,
        ...h
      };
      return this.startAxisValueAnimation(u, p);
    });
    return Promise.all(c).then(a);
  }
  startAxisValueAnimation(t, n) {
    const s = this.getAxisMotionValue(t);
    return Gn(this.visualElement, t), s.start(js(t, s, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    Ce((t) => this.getAxisMotionValue(t).stop());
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
    Ce((n) => {
      const { drag: s } = this.getProps();
      if (!Ot(n, s, this.currentDirection))
        return;
      const { projection: i } = this.visualElement, r = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: o, max: a } = i.layout.layoutBox[n], l = r.get() || 0;
        r.set(t[n] - ie(o, a, 0.5) + l);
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
    if (!Qe(n) || !s || !this.constraints)
      return;
    this.stopAnimation();
    const i = { x: 0, y: 0 };
    Ce((o) => {
      const a = this.getAxisMotionValue(o);
      if (a && this.constraints !== !1) {
        const l = a.get();
        i[o] = Zh({ min: l, max: l }, this.constraints[o]);
      }
    });
    const { transformTemplate: r } = this.visualElement.getProps();
    this.visualElement.current.style.transform = r ? r({}, "") : "none", s.root && s.root.updateScroll(), s.updateLayout(), this.constraints = !1, this.resolveConstraints(), Ce((o) => {
      if (!Ot(o, t, null))
        return;
      const a = this.getAxisMotionValue(o), { min: l, max: c } = this.constraints[o];
      a.set(ie(l, c, i[o]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    ef.set(this.visualElement, this);
    const t = this.visualElement.current, n = kt(t, "pointerdown", (c) => {
      const { drag: u, dragListener: h = !0 } = this.getProps(), f = c.target, m = f !== t && Id(f);
      u && h && !m && this.start(c);
    });
    let s;
    const i = () => {
      const { dragConstraints: c } = this.getProps();
      Qe(c) && c.current && (this.constraints = this.resolveRefConstraints(), s || (s = nf(t, c.current, () => this.scalePositionWithinConstraints())));
    }, { projection: r } = this.visualElement, o = r.addEventListener("measure", i);
    r && !r.layout && (r.root && r.root.updateScroll(), r.updateLayout()), ee.read(i);
    const a = Ct(window, "resize", () => this.scalePositionWithinConstraints()), l = r.addEventListener("didUpdate", (({ delta: c, hasLayoutChanged: u }) => {
      this.isDragging && u && (Ce((h) => {
        const f = this.getAxisMotionValue(h);
        f && (this.originPoint[h] += c[h].translate, f.set(f.get() + c[h].translate));
      }), this.visualElement.render());
    }));
    return () => {
      a(), n(), o(), l && l(), s && s();
    };
  }
  getProps() {
    const t = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: s = !1, dragPropagation: i = !1, dragConstraints: r = !1, dragElastic: o = es, dragMomentum: a = !0 } = t;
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
function cr(e) {
  let t = !0;
  return () => {
    if (t) {
      t = !1;
      return;
    }
    e();
  };
}
function nf(e, t, n) {
  const s = gi(e, cr(n)), i = gi(t, cr(n));
  return () => {
    s(), i();
  };
}
function Ot(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function sf(e, t = 10) {
  let n = null;
  return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
}
class rf extends We {
  constructor(t) {
    super(t), this.removeGroupControls = ke, this.removeListeners = ke, this.controls = new tf(t);
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || ke;
  }
  update() {
    const { dragControls: t } = this.node.getProps(), { dragControls: n } = this.node.prevProps || {};
    t !== n && (this.removeGroupControls(), t && (this.removeGroupControls = t.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Pn = (e) => (t, n) => {
  e && ee.update(() => e(t, n), !1, !0);
};
class of extends We {
  constructor() {
    super(...arguments), this.removePointerDownListener = ke;
  }
  onPointerDown(t) {
    this.session = new fa(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: ha(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: t, onPanStart: n, onPan: s, onPanEnd: i } = this.node.getProps();
    return {
      onSessionStart: Pn(t),
      onStart: Pn(n),
      onMove: Pn(s),
      onEnd: (r, o) => {
        delete this.session, i && ee.postRender(() => i(r, o));
      }
    };
  }
  mount() {
    this.removePointerDownListener = kt(this.node.current, "pointerdown", (t) => this.onPointerDown(t));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let An = !1;
class af extends Va {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: s, layoutId: i } = this.props, { projection: r } = t;
    r && (n.group && n.group.add(r), s && s.register && i && s.register(r), An && r.root.didUpdate(), r.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), r.setOptions({
      ...r.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Kt.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(t) {
    const { layoutDependency: n, visualElement: s, drag: i, isPresent: r } = this.props, { projection: o } = s;
    return o && (o.isPresent = r, t.layoutDependency !== n && o.setOptions({
      ...o.options,
      layoutDependency: n
    }), An = !0, i || t.layoutDependency !== n || n === void 0 || t.isPresent !== r ? o.willUpdate() : this.safeToRemove(), t.isPresent !== r && (r ? o.promote() : o.relegate() || ee.postRender(() => {
      const a = o.getStack();
      (!a || !a.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t && (t.root.didUpdate(), Ms.postRender(() => {
      !t.currentAnimation && t.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: s } = this.props, { projection: i } = t;
    An = !0, i && (i.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(i), s && s.deregister && s.deregister(i));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function pa(e) {
  const [t, n] = sa(), s = pe(ls);
  return d.jsx(af, { ...e, layoutGroup: s, switchLayoutGroup: pe(da), isPresent: t, safeToRemove: n });
}
const lf = {
  pan: {
    Feature: of
  },
  drag: {
    Feature: rf,
    ProjectionNode: na,
    MeasureLayout: pa
  }
};
function dr(e, t, n) {
  const { props: s } = e;
  e.animationState && s.whileHover && e.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n, r = s[i];
  r && ee.postRender(() => r(t, Dt(t)));
}
class cf extends We {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = Dd(t, (n, s) => (dr(this.node, s, "Start"), (i) => dr(this.node, i, "End"))));
  }
  unmount() {
  }
}
class df extends We {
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
    this.unmount = Mt(Ct(this.node.current, "focus", () => this.onFocus()), Ct(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function ur(e, t, n) {
  const { props: s } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled)
    return;
  e.animationState && s.whileTap && e.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n), r = s[i];
  r && ee.postRender(() => r(t, Dt(t)));
}
class uf extends We {
  mount() {
    const { current: t } = this.node;
    if (!t)
      return;
    const { globalTapTarget: n, propagate: s } = this.node.props;
    this.unmount = Fd(t, (i, r) => (ur(this.node, r, "Start"), (o, { success: a }) => ur(this.node, o, a ? "End" : "Cancel")), {
      useGlobalTarget: n,
      stopPropagation: (s == null ? void 0 : s.tap) === !1
    });
  }
  unmount() {
  }
}
const ts = /* @__PURE__ */ new WeakMap(), Cn = /* @__PURE__ */ new WeakMap(), hf = (e) => {
  const t = ts.get(e.target);
  t && t(e);
}, ff = (e) => {
  e.forEach(hf);
};
function mf({ root: e, ...t }) {
  const n = e || document;
  Cn.has(n) || Cn.set(n, {});
  const s = Cn.get(n), i = JSON.stringify(t);
  return s[i] || (s[i] = new IntersectionObserver(ff, { root: e, ...t })), s[i];
}
function pf(e, t, n) {
  const s = mf(t);
  return ts.set(e, n), s.observe(e), () => {
    ts.delete(e), s.unobserve(e);
  };
}
const gf = {
  some: 0,
  all: 1
};
class xf extends We {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(), { root: n, margin: s, amount: i = "some", once: r } = t, o = {
      root: n ? n.current : void 0,
      rootMargin: s,
      threshold: typeof i == "number" ? i : gf[i]
    }, a = (l) => {
      const { isIntersecting: c } = l;
      if (this.isInView === c || (this.isInView = c, r && !c && this.hasEnteredView))
        return;
      c && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", c);
      const { onViewportEnter: u, onViewportLeave: h } = this.node.getProps(), f = c ? u : h;
      f && f(l);
    };
    return pf(this.node.current, o, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(bf(t, n)) && this.startObserver();
  }
  unmount() {
  }
}
function bf({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const yf = {
  inView: {
    Feature: xf
  },
  tap: {
    Feature: uf
  },
  focus: {
    Feature: df
  },
  hover: {
    Feature: cf
  }
}, vf = {
  layout: {
    ProjectionNode: na,
    MeasureLayout: pa
  }
}, wf = {
  ...Wh,
  ...yf,
  ...lf,
  ...vf
}, Me = /* @__PURE__ */ Fh(wf, Bh);
function ga(e) {
  var t, n, s = "";
  if (typeof e == "string" || typeof e == "number") s += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (n = ga(e[t])) && (s && (s += " "), s += n);
  } else for (n in e) e[n] && (s && (s += " "), s += n);
  return s;
}
function kf() {
  for (var e, t, n = 0, s = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = ga(e)) && (s && (s += " "), s += t);
  return s;
}
const Tf = (e, t) => {
  const n = new Array(e.length + t.length);
  for (let s = 0; s < e.length; s++)
    n[s] = e[s];
  for (let s = 0; s < t.length; s++)
    n[e.length + s] = t[s];
  return n;
}, Sf = (e, t) => ({
  classGroupId: e,
  validator: t
}), xa = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
  nextPart: e,
  validators: t,
  classGroupId: n
}), rn = "-", hr = [], jf = "arbitrary..", Pf = (e) => {
  const t = Cf(e), {
    conflictingClassGroups: n,
    conflictingClassGroupModifiers: s
  } = e;
  return {
    getClassGroupId: (o) => {
      if (o.startsWith("[") && o.endsWith("]"))
        return Af(o);
      const a = o.split(rn), l = a[0] === "" && a.length > 1 ? 1 : 0;
      return ba(a, l, t);
    },
    getConflictingClassGroupIds: (o, a) => {
      if (a) {
        const l = s[o], c = n[o];
        return l ? c ? Tf(c, l) : l : c || hr;
      }
      return n[o] || hr;
    }
  };
}, ba = (e, t, n) => {
  if (e.length - t === 0)
    return n.classGroupId;
  const i = e[t], r = n.nextPart.get(i);
  if (r) {
    const c = ba(e, t + 1, r);
    if (c) return c;
  }
  const o = n.validators;
  if (o === null)
    return;
  const a = t === 0 ? e.join(rn) : e.slice(t).join(rn), l = o.length;
  for (let c = 0; c < l; c++) {
    const u = o[c];
    if (u.validator(a))
      return u.classGroupId;
  }
}, Af = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), n = t.indexOf(":"), s = t.slice(0, n);
  return s ? jf + s : void 0;
})(), Cf = (e) => {
  const {
    theme: t,
    classGroups: n
  } = e;
  return Mf(n, t);
}, Mf = (e, t) => {
  const n = xa();
  for (const s in e) {
    const i = e[s];
    Bs(i, n, s, t);
  }
  return n;
}, Bs = (e, t, n, s) => {
  const i = e.length;
  for (let r = 0; r < i; r++) {
    const o = e[r];
    Nf(o, t, n, s);
  }
}, Nf = (e, t, n, s) => {
  if (typeof e == "string") {
    Ef(e, t, n);
    return;
  }
  if (typeof e == "function") {
    Df(e, t, n, s);
    return;
  }
  Rf(e, t, n, s);
}, Ef = (e, t, n) => {
  const s = e === "" ? t : ya(t, e);
  s.classGroupId = n;
}, Df = (e, t, n, s) => {
  if (Vf(e)) {
    Bs(e(s), t, n, s);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(Sf(n, e));
}, Rf = (e, t, n, s) => {
  const i = Object.entries(e), r = i.length;
  for (let o = 0; o < r; o++) {
    const [a, l] = i[o];
    Bs(l, ya(t, a), n, s);
  }
}, ya = (e, t) => {
  let n = e;
  const s = t.split(rn), i = s.length;
  for (let r = 0; r < i; r++) {
    const o = s[r];
    let a = n.nextPart.get(o);
    a || (a = xa(), n.nextPart.set(o, a)), n = a;
  }
  return n;
}, Vf = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Lf = (e) => {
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
}, ns = "!", fr = ":", If = [], mr = (e, t, n, s, i) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: n,
  maybePostfixModifierPosition: s,
  isExternal: i
}), Of = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: n
  } = e;
  let s = (i) => {
    const r = [];
    let o = 0, a = 0, l = 0, c;
    const u = i.length;
    for (let w = 0; w < u; w++) {
      const x = i[w];
      if (o === 0 && a === 0) {
        if (x === fr) {
          r.push(i.slice(l, w)), l = w + 1;
          continue;
        }
        if (x === "/") {
          c = w;
          continue;
        }
      }
      x === "[" ? o++ : x === "]" ? o-- : x === "(" ? a++ : x === ")" && a--;
    }
    const h = r.length === 0 ? i : i.slice(l);
    let f = h, m = !1;
    h.endsWith(ns) ? (f = h.slice(0, -1), m = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      h.startsWith(ns) && (f = h.slice(1), m = !0)
    );
    const p = c && c > l ? c - l : void 0;
    return mr(r, m, f, p);
  };
  if (t) {
    const i = t + fr, r = s;
    s = (o) => o.startsWith(i) ? r(o.slice(i.length)) : mr(If, !1, o, void 0, !0);
  }
  if (n) {
    const i = s;
    s = (r) => n({
      className: r,
      parseClassName: i
    });
  }
  return s;
}, Ff = (e) => {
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
}, Bf = (e) => ({
  cache: Lf(e.cacheSize),
  parseClassName: Of(e),
  sortModifiers: Ff(e),
  ...Pf(e)
}), _f = /\s+/, zf = (e, t) => {
  const {
    parseClassName: n,
    getClassGroupId: s,
    getConflictingClassGroupIds: i,
    sortModifiers: r
  } = t, o = [], a = e.trim().split(_f);
  let l = "";
  for (let c = a.length - 1; c >= 0; c -= 1) {
    const u = a[c], {
      isExternal: h,
      modifiers: f,
      hasImportantModifier: m,
      baseClassName: p,
      maybePostfixModifierPosition: w
    } = n(u);
    if (h) {
      l = u + (l.length > 0 ? " " + l : l);
      continue;
    }
    let x = !!w, v = s(x ? p.substring(0, w) : p);
    if (!v) {
      if (!x) {
        l = u + (l.length > 0 ? " " + l : l);
        continue;
      }
      if (v = s(p), !v) {
        l = u + (l.length > 0 ? " " + l : l);
        continue;
      }
      x = !1;
    }
    const S = f.length === 0 ? "" : f.length === 1 ? f[0] : r(f).join(":"), b = m ? S + ns : S, P = b + v;
    if (o.indexOf(P) > -1)
      continue;
    o.push(P);
    const T = i(v, x);
    for (let R = 0; R < T.length; ++R) {
      const z = T[R];
      o.push(b + z);
    }
    l = u + (l.length > 0 ? " " + l : l);
  }
  return l;
}, $f = (...e) => {
  let t = 0, n, s, i = "";
  for (; t < e.length; )
    (n = e[t++]) && (s = va(n)) && (i && (i += " "), i += s);
  return i;
}, va = (e) => {
  if (typeof e == "string")
    return e;
  let t, n = "";
  for (let s = 0; s < e.length; s++)
    e[s] && (t = va(e[s])) && (n && (n += " "), n += t);
  return n;
}, Wf = (e, ...t) => {
  let n, s, i, r;
  const o = (l) => {
    const c = t.reduce((u, h) => h(u), e());
    return n = Bf(c), s = n.cache.get, i = n.cache.set, r = a, a(l);
  }, a = (l) => {
    const c = s(l);
    if (c)
      return c;
    const u = zf(l, n);
    return i(l, u), u;
  };
  return r = o, (...l) => r($f(...l));
}, Uf = [], ae = (e) => {
  const t = (n) => n[e] || Uf;
  return t.isThemeGetter = !0, t;
}, wa = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ka = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Gf = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Kf = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Yf = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Hf = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Xf = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, qf = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Le = (e) => Gf.test(e), $ = (e) => !!e && !Number.isNaN(Number(e)), Ie = (e) => !!e && Number.isInteger(Number(e)), Mn = (e) => e.endsWith("%") && $(e.slice(0, -1)), De = (e) => Kf.test(e), Ta = () => !0, Zf = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Yf.test(e) && !Hf.test(e)
), _s = () => !1, Jf = (e) => Xf.test(e), Qf = (e) => qf.test(e), em = (e) => !M(e) && !E(e), tm = (e) => Ue(e, Pa, _s), M = (e) => wa.test(e), Ke = (e) => Ue(e, Aa, Zf), pr = (e) => Ue(e, cm, $), nm = (e) => Ue(e, Ma, Ta), sm = (e) => Ue(e, Ca, _s), gr = (e) => Ue(e, Sa, _s), im = (e) => Ue(e, ja, Qf), Ft = (e) => Ue(e, Na, Jf), E = (e) => ka.test(e), gt = (e) => Je(e, Aa), rm = (e) => Je(e, Ca), xr = (e) => Je(e, Sa), om = (e) => Je(e, Pa), am = (e) => Je(e, ja), Bt = (e) => Je(e, Na, !0), lm = (e) => Je(e, Ma, !0), Ue = (e, t, n) => {
  const s = wa.exec(e);
  return s ? s[1] ? t(s[1]) : n(s[2]) : !1;
}, Je = (e, t, n = !1) => {
  const s = ka.exec(e);
  return s ? s[1] ? t(s[1]) : n : !1;
}, Sa = (e) => e === "position" || e === "percentage", ja = (e) => e === "image" || e === "url", Pa = (e) => e === "length" || e === "size" || e === "bg-size", Aa = (e) => e === "length", cm = (e) => e === "number", Ca = (e) => e === "family-name", Ma = (e) => e === "number" || e === "weight", Na = (e) => e === "shadow", dm = () => {
  const e = ae("color"), t = ae("font"), n = ae("text"), s = ae("font-weight"), i = ae("tracking"), r = ae("leading"), o = ae("breakpoint"), a = ae("container"), l = ae("spacing"), c = ae("radius"), u = ae("shadow"), h = ae("inset-shadow"), f = ae("text-shadow"), m = ae("drop-shadow"), p = ae("blur"), w = ae("perspective"), x = ae("aspect"), v = ae("ease"), S = ae("animate"), b = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], P = () => [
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
  ], T = () => [...P(), E, M], R = () => ["auto", "hidden", "clip", "visible", "scroll"], z = () => ["auto", "contain", "none"], g = () => [E, M, l], D = () => [Le, "full", "auto", ...g()], I = () => [Ie, "none", "subgrid", E, M], U = () => ["auto", {
    span: ["full", Ie, E, M]
  }, Ie, E, M], J = () => [Ie, "auto", E, M], he = () => ["auto", "min", "max", "fr", E, M], fe = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], Y = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], q = () => ["auto", ...g()], W = () => [Le, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...g()], K = () => [Le, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...g()], te = () => [Le, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...g()], A = () => [e, E, M], y = () => [...P(), xr, gr, {
    position: [E, M]
  }], L = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], H = () => ["auto", "cover", "contain", om, tm, {
    size: [E, M]
  }], X = () => [Mn, gt, Ke], Q = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    c,
    E,
    M
  ], Z = () => ["", $, gt, Ke], k = () => ["solid", "dashed", "dotted", "double"], O = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], j = () => [$, Mn, xr, gr], C = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    p,
    E,
    M
  ], V = () => ["none", $, E, M], B = () => ["none", $, E, M], F = () => [$, E, M], _ = () => [Le, "full", ...g()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [De],
      breakpoint: [De],
      color: [Ta],
      container: [De],
      "drop-shadow": [De],
      ease: ["in", "out", "in-out"],
      font: [em],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [De],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [De],
      shadow: [De],
      spacing: ["px", $],
      text: [De],
      "text-shadow": [De],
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
        aspect: ["auto", "square", Le, M, E, x]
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
        columns: [$, M, E, a]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": b()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": b()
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
        overflow: R()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": R()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": R()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: z()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": z()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": z()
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
        inset: D()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": D()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": D()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": D(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: D()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": D(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: D()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": D()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": D()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: D()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: D()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: D()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: D()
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
        z: [Ie, "auto", E, M]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Le, "full", "auto", a, ...g()]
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
        flex: [$, Le, "auto", "initial", "none", M]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", $, E, M]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", $, E, M]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Ie, "first", "last", "none", E, M]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": I()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: U()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": J()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": J()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": I()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: U()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": J()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": J()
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
        "auto-cols": he()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": he()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: g()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": g()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": g()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...fe(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...Y(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...Y()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...fe()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...Y(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...Y(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": fe()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...Y(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...Y()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: g()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: g()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: g()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: g()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: g()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: g()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: g()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: g()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: g()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: g()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: g()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: q()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: q()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: q()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: q()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: q()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: q()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: q()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: q()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: q()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: q()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: q()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": g()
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
        "space-y": g()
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
        size: W()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/width
       */
      "inline-size": [{
        inline: ["auto", ...K()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...K()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-inline-size": [{
        "max-inline": ["none", ...K()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/height
       */
      "block-size": [{
        block: ["auto", ...te()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-block-size": [{
        "min-block": ["auto", ...te()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-block-size": [{
        "max-block": ["none", ...te()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [a, "screen", ...W()]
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
          ...W()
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
          ...W()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...W()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...W()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", ...W()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", n, gt, Ke]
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
        font: [s, lm, nm]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Mn, M]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [rm, sm, t]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [M]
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
        tracking: [i, E, M]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [$, "none", E, pr]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          r,
          ...g()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", E, M]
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
        list: ["disc", "decimal", "none", E, M]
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
        decoration: [$, "from-font", "auto", E, Ke]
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
        "underline-offset": [$, "auto", E, M]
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
        indent: g()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", E, M]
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
        content: ["none", E, M]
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
        bg: y()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: L()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: H()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Ie, E, M],
          radial: ["", E, M],
          conic: [Ie, E, M]
        }, am, im]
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
        from: X()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: X()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: X()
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
        rounded: Q()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": Q()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": Q()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": Q()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": Q()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": Q()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": Q()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": Q()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": Q()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": Q()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": Q()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": Q()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": Q()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": Q()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": Q()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: Z()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": Z()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": Z()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": Z()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": Z()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": Z()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": Z()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": Z()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": Z()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": Z()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": Z()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": Z()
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
        "divide-y": Z()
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
        "outline-offset": [$, E, M]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", $, gt, Ke]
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
          Bt,
          Ft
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
        "inset-shadow": ["none", h, Bt, Ft]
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
        ring: Z()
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
        "ring-offset": [$, Ke]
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
        "inset-ring": Z()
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
        "text-shadow": ["none", f, Bt, Ft]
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
        opacity: [$, E, M]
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
        "mask-linear": [$]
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
        "mask-radial": [E, M]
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
        "mask-radial-at": P()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [$]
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
        mask: y()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: L()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: H()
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
        mask: ["none", E, M]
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
          E,
          M
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: C()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [$, E, M]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [$, E, M]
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
          Bt,
          Ft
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
        grayscale: ["", $, E, M]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [$, E, M]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", $, E, M]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [$, E, M]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", $, E, M]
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
          E,
          M
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": C()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [$, E, M]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [$, E, M]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", $, E, M]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [$, E, M]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", $, E, M]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [$, E, M]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [$, E, M]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", $, E, M]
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
        "border-spacing": g()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": g()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": g()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", E, M]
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
        duration: [$, "initial", E, M]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", v, E, M]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [$, E, M]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", S, E, M]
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
        perspective: [w, E, M]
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
        rotate: V()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": V()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": V()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": V()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: B()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": B()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": B()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": B()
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
        skew: F()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": F()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": F()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [E, M, "", "none", "gpu", "cpu"]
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
        translate: _()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": _()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": _()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": _()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", E, M]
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
        "scroll-m": g()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": g()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": g()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": g()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": g()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": g()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": g()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": g()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": g()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": g()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": g()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": g()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": g()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": g()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": g()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": g()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": g()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": g()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": g()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": g()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": g()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": g()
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
        "will-change": ["auto", "scroll", "contents", "transform", E, M]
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
        stroke: [$, gt, Ke, pr]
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
}, um = /* @__PURE__ */ Wf(dm);
function se(...e) {
  return um(kf(e));
}
const ss = ({
  videoUrl: e,
  thumbnail: t,
  isPlaying: n,
  currentTime: s,
  className: i,
  isScrubbing: r = !1,
  style: o
}) => {
  const a = ye(null);
  return we(() => {
    a.current && (n ? a.current.play().catch(() => {
    }) : a.current.pause());
  }, [n]), we(() => {
    if (!a.current) return;
    const l = s / 24;
    Math.abs(a.current.currentTime - l) > 0.1 && (a.current.currentTime = l);
  }, [s]), e ? /* @__PURE__ */ d.jsx(
    "video",
    {
      ref: a,
      src: e,
      poster: t,
      controls: !1,
      playsInline: !0,
      className: se(
        "w-full h-full object-contain transition-all duration-75 select-none",
        r ? "brightness-125 contrast-110" : "",
        i
      ),
      style: o
    }
  ) : /* @__PURE__ */ d.jsx(
    "img",
    {
      src: t,
      draggable: !1,
      className: se(
        "w-full h-full object-contain transition-all duration-75 select-none",
        r ? "brightness-125 contrast-110" : "",
        i
      ),
      alt: "Video Thumbnail",
      referrerPolicy: "no-referrer",
      style: o
    }
  );
}, hm = ({ progress: e, label: t }) => {
  const n = $e(), s = t ?? n("player.loadingMedia");
  return /* @__PURE__ */ d.jsxs(
    Me.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: "absolute inset-0 bg-black/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center",
      children: [
        /* @__PURE__ */ d.jsx("div", { className: "w-48 h-1 bg-matchbox-border rounded-full overflow-hidden mb-4", children: /* @__PURE__ */ d.jsx(
          Me.div,
          {
            className: "h-full bg-matchbox-accent",
            initial: { width: 0 },
            animate: { width: `${e}%` }
          }
        ) }),
        /* @__PURE__ */ d.jsxs("span", { className: "text-2xl font-mono font-bold text-matchbox-accent", children: [
          Math.round(e),
          "%"
        ] }),
        /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim mt-2 uppercase tracking-widest", children: s })
      ]
    }
  );
}, br = ({
  title: e,
  versionName: t,
  thumbnail: n,
  videoUrl: s,
  width: i,
  isLoading: r,
  loadingProgress: o,
  isDraggingOver: a,
  onDrop: l,
  onDragOver: c,
  onDragLeave: u,
  align: h = "left",
  localSplitFrame: f,
  onContextMenu: m,
  onMouseDown: p,
  onMouseMove: w,
  onMouseUp: x,
  children: v,
  isPlaying: S = !1,
  currentTime: b = 0
}) => {
  const P = f !== null;
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      className: se(
        "relative bg-black flex items-center justify-center overflow-hidden transition-all duration-200",
        h === "left" ? "border-r border-matchbox-border" : "",
        r ? "opacity-50" : "",
        a ? "bg-matchbox-accent/20 ring-2 ring-inset ring-matchbox-accent" : ""
      ),
      style: { width: i },
      onDrop: l,
      onDragOver: c,
      onDragLeave: u,
      onContextMenu: m,
      onMouseDown: p,
      onMouseMove: w,
      onMouseUp: x,
      children: [
        /* @__PURE__ */ d.jsxs("div", { className: "w-full h-full relative", children: [
          /* @__PURE__ */ d.jsx(
            ss,
            {
              videoUrl: s,
              thumbnail: n,
              isPlaying: S,
              currentTime: b,
              isScrubbing: P
            }
          ),
          P && /* @__PURE__ */ d.jsx("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none", children: /* @__PURE__ */ d.jsx("div", { className: "bg-yellow-400/20 backdrop-blur-[1px] inset-0 absolute" }) })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: se(
          "absolute top-4 bg-black/60 px-2 py-1 rounded text-[10px] font-mono border border-white/10 z-20",
          h === "left" ? "left-4" : "right-4"
        ), children: [
          e,
          ": ",
          t
        ] }),
        v,
        /* @__PURE__ */ d.jsx(wt, { children: r && /* @__PURE__ */ d.jsx(hm, { progress: o }) })
      ]
    }
  );
}, Nn = ({
  annotations: e,
  differences: t,
  currentTime: n
}) => {
  const s = e.filter((r) => r.frame === n), i = t.filter((r) => r.frame === n);
  return /* @__PURE__ */ d.jsxs("div", { className: "absolute inset-0 pointer-events-none z-30", children: [
    i.map((r) => /* @__PURE__ */ d.jsx(
      Me.div,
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
        children: /* @__PURE__ */ d.jsxs("div", { className: "absolute -top-6 left-0 bg-red-500 text-white text-[10px] px-1 py-0.5 rounded whitespace-nowrap font-bold shadow-lg", children: [
          "DIFF: ",
          r.description,
          " (",
          Math.round(r.confidence * 100),
          "%)"
        ] })
      },
      r.id
    )),
    s.map((r) => /* @__PURE__ */ d.jsx(
      Me.div,
      {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        className: se(
          "absolute border-2",
          r.type === "auto" ? "border-red-500" : "border-blue-400"
        ),
        style: {
          left: `${r.x}%`,
          top: `${r.y}%`,
          width: `${r.width}%`,
          height: `${r.height}%`
        },
        children: /* @__PURE__ */ d.jsxs("div", { className: se(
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
}, xt = (e, t = 24) => {
  const n = Math.floor(e / (3600 * t)), s = Math.floor(e % (3600 * t) / (60 * t)), i = Math.floor(e % (60 * t) / t), r = e % t;
  return `${n.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}:${r.toString().padStart(2, "0")}`;
}, _t = (e, t) => {
  const n = t.timeList.find((r) => e >= r.startFrame && e < r.endFrame);
  if (!n) return null;
  const s = e - n.startFrame + 1, i = n.endFrame - n.startFrame;
  return {
    name: n.name,
    current: s,
    total: i
  };
}, fm = ({
  playerRef: e,
  versionA: t,
  versionB: n,
  paneWidths: s,
  loadingState: i,
  isDraggingOver: r,
  currentTime: o,
  isPlaying: a,
  localSplitFrame: l,
  localSplitVersionId: c,
  isDraggingHandle: u,
  onDrop: h,
  onDragOver: f,
  onDragLeave: m,
  onDividerMouseDown: p,
  onResetLayout: w,
  annotations: x,
  differences: v,
  onAddAnnotation: S
}) => {
  const b = $e(), [P, T] = ce.useState(null), [R, z] = ce.useState(!1), [g, D] = ce.useState("DIFF"), [I, U] = ce.useState(null), [J, he] = ce.useState(null), [fe, Y] = ce.useState(!1), [q, W] = ce.useState(""), K = _t(o, t), te = _t(o, n), A = l !== null && c === t.id ? _t(l, t) : null, y = l !== null && c === n.id ? _t(l, n) : null, L = (C, V) => {
    C.preventDefault(), C.stopPropagation(), T({ x: C.clientX, y: C.clientY, visible: !0, target: V });
  }, H = (C = "DIFF") => {
    z(!0), D(C), T(null), U(null);
  }, X = (C) => ({
    onMouseDown: (V) => {
      if (!R || g !== C || !V.shiftKey) return;
      V.preventDefault(), V.stopPropagation();
      const B = V.currentTarget.getBoundingClientRect(), F = (V.clientX - B.left) / B.width * 100, _ = (V.clientY - B.top) / B.height * 100;
      he({ x: F, y: _ }), U({ x: F, y: _, width: 0, height: 0 });
    },
    onMouseMove: (V) => {
      if (!R || !J || g !== C) return;
      V.preventDefault(), V.stopPropagation();
      const B = V.currentTarget.getBoundingClientRect(), F = (V.clientX - B.left) / B.width * 100, _ = (V.clientY - B.top) / B.height * 100, G = Math.min(J.x, F), ue = Math.min(J.y, _), Ae = Math.abs(F - J.x), ht = Math.abs(_ - J.y);
      U({ x: G, y: ue, width: Ae, height: ht });
    },
    onMouseUp: (V) => {
      !R || !I || !J || g === C && (V.preventDefault(), V.stopPropagation(), I.width > 1 && I.height > 1 && Y(!0), z(!1), he(null));
    }
  }), Q = X("A"), Z = X("B"), k = X("DIFF"), O = () => {
    if (I && q) {
      const C = g === "A" ? t.id : g === "B" ? n.id : void 0;
      S({
        frame: o,
        x: I.x,
        y: I.y,
        width: I.width,
        height: I.height,
        label: q,
        type: "manual",
        author: "Current User"
      }, C), U(null), W(""), Y(!1);
    }
  }, j = () => {
    U(null), Y(!1), W("");
  };
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      ref: e,
      className: se(
        "flex-1 bg-black flex items-center justify-center relative group overflow-hidden",
        R ? "cursor-crosshair" : ""
      ),
      onContextMenu: (C) => L(C, "DIFF"),
      onClick: () => T(null),
      children: [
        /* @__PURE__ */ d.jsxs("div", { className: "w-full h-full relative flex", children: [
          /* @__PURE__ */ d.jsxs(
            br,
            {
              title: b("player.reference"),
              versionName: t.name,
              thumbnail: t.thumbnail,
              videoUrl: t.videoUrl,
              width: `${s.left}%`,
              isLoading: i.active && i.target === "A",
              loadingProgress: i.progress,
              isDraggingOver: r === "A",
              onDrop: (C) => h(C, "A"),
              onDragOver: (C) => f(C, "A"),
              onDragLeave: m,
              localSplitFrame: c === t.id ? l : null,
              onContextMenu: (C) => L(C, "A"),
              isPlaying: a,
              currentTime: o,
              ...Q,
              children: [
                R && g === "A" && /* @__PURE__ */ d.jsx("div", { className: "absolute bottom-4 left-1/2 -translate-x-1/2 z-50 bg-black/70 border border-white/10 px-3 py-1 rounded-full text-[10px] font-mono text-white pointer-events-none", children: b("player.hint.drawAnnotation") }),
                /* @__PURE__ */ d.jsx(
                  Nn,
                  {
                    annotations: t.annotations || [],
                    differences: [],
                    currentTime: o
                  }
                ),
                I && g === "A" && /* @__PURE__ */ d.jsx(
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
                /* @__PURE__ */ d.jsxs("div", { className: "absolute top-12 left-4 z-20 flex flex-col gap-1 pointer-events-none", children: [
                  K && /* @__PURE__ */ d.jsxs("div", { className: "bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-white/10 flex items-center gap-2", children: [
                    /* @__PURE__ */ d.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_5px_white]" }),
                    /* @__PURE__ */ d.jsxs("span", { className: "text-[10px] font-mono text-white", children: [
                      xt(o),
                      " - ",
                      K.name,
                      " (",
                      K.current,
                      "/",
                      K.total,
                      ")"
                    ] })
                  ] }),
                  A && /* @__PURE__ */ d.jsxs("div", { className: "bg-yellow-400/90 px-2 py-1 rounded flex items-center gap-2 shadow-lg", children: [
                    /* @__PURE__ */ d.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-black" }),
                    /* @__PURE__ */ d.jsxs("span", { className: "text-[10px] font-mono text-black font-bold", children: [
                      xt(l),
                      " - ",
                      A.name,
                      " (",
                      A.current,
                      "/",
                      A.total,
                      ")"
                    ] })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ d.jsx(
            "div",
            {
              className: "w-1 bg-matchbox-border hover:bg-matchbox-accent cursor-col-resize z-30 transition-colors",
              onMouseDown: () => p("left")
            }
          ),
          /* @__PURE__ */ d.jsxs(
            "div",
            {
              className: "relative border-r border-matchbox-border bg-black flex items-center justify-center overflow-hidden",
              style: { width: `${s.middle}%` },
              ...k,
              children: [
                /* @__PURE__ */ d.jsxs("div", { className: "w-full h-full relative", children: [
                  /* @__PURE__ */ d.jsx("div", { className: "absolute inset-0", children: /* @__PURE__ */ d.jsx(
                    ss,
                    {
                      videoUrl: t.videoUrl,
                      thumbnail: t.thumbnail,
                      isPlaying: a,
                      currentTime: o,
                      isScrubbing: l !== null && c === t.id
                    }
                  ) }),
                  /* @__PURE__ */ d.jsx("div", { className: "absolute inset-0 mix-blend-difference opacity-50", children: /* @__PURE__ */ d.jsx(
                    ss,
                    {
                      videoUrl: n.videoUrl,
                      thumbnail: n.thumbnail,
                      isPlaying: a,
                      currentTime: o,
                      isScrubbing: l !== null && c === n.id
                    }
                  ) }),
                  l !== null && /* @__PURE__ */ d.jsx("div", { className: "absolute inset-0 bg-yellow-400/10 backdrop-blur-[1px] pointer-events-none" }),
                  /* @__PURE__ */ d.jsx(
                    Nn,
                    {
                      annotations: x,
                      differences: v,
                      currentTime: o
                    }
                  ),
                  I && g === "DIFF" && /* @__PURE__ */ d.jsx(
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
                /* @__PURE__ */ d.jsx("div", { className: "absolute top-4 left-4 bg-matchbox-accent/80 px-2 py-1 rounded text-[10px] font-mono text-white z-20", children: b("player.overlay") }),
                /* @__PURE__ */ d.jsx("div", { className: "absolute top-12 left-4 z-20 flex flex-col gap-1 pointer-events-none", children: K && /* @__PURE__ */ d.jsxs("div", { className: "bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-white/10 flex items-center gap-2", children: [
                  /* @__PURE__ */ d.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_5px_white]" }),
                  /* @__PURE__ */ d.jsxs("span", { className: "text-[10px] font-mono text-white", children: [
                    xt(o),
                    " - ",
                    K.name,
                    " (",
                    K.current,
                    "/",
                    K.total,
                    ")"
                  ] })
                ] }) }),
                /* @__PURE__ */ d.jsx(wt, { children: i.active && /* @__PURE__ */ d.jsx(
                  Me.div,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    className: "absolute inset-0 bg-black/40 backdrop-blur-[2px] z-30 flex items-center justify-center",
                    children: /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col items-center", children: [
                      /* @__PURE__ */ d.jsx("div", { className: "w-8 h-8 border-2 border-matchbox-accent border-t-transparent rounded-full animate-spin mb-2" }),
                      /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-accent uppercase tracking-widest", children: b("player.syncing") })
                    ] })
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ d.jsx(
            "div",
            {
              className: "w-1 bg-matchbox-border hover:bg-matchbox-accent cursor-col-resize z-30 transition-colors",
              onMouseDown: () => p("right")
            }
          ),
          /* @__PURE__ */ d.jsxs(
            br,
            {
              title: b("player.comparison"),
              versionName: n.name,
              thumbnail: n.thumbnail,
              videoUrl: n.videoUrl,
              width: `${s.right}%`,
              isLoading: i.active && i.target === "B",
              loadingProgress: i.progress,
              isDraggingOver: r === "B",
              onDrop: (C) => h(C, "B"),
              onDragOver: (C) => f(C, "B"),
              onDragLeave: m,
              align: "right",
              localSplitFrame: c === n.id ? l : null,
              onContextMenu: (C) => L(C, "B"),
              isPlaying: a,
              currentTime: o,
              ...Z,
              children: [
                R && g === "B" && /* @__PURE__ */ d.jsx("div", { className: "absolute bottom-4 left-1/2 -translate-x-1/2 z-50 bg-black/70 border border-white/10 px-3 py-1 rounded-full text-[10px] font-mono text-white pointer-events-none", children: b("player.hint.drawAnnotation") }),
                /* @__PURE__ */ d.jsx(
                  Nn,
                  {
                    annotations: n.annotations || [],
                    differences: [],
                    currentTime: o
                  }
                ),
                I && g === "B" && /* @__PURE__ */ d.jsx(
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
                /* @__PURE__ */ d.jsxs("div", { className: "absolute top-12 right-4 z-20 flex flex-col items-end gap-1 pointer-events-none", children: [
                  te && /* @__PURE__ */ d.jsxs("div", { className: "bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-white/10 flex items-center gap-2", children: [
                    /* @__PURE__ */ d.jsxs("span", { className: "text-[10px] font-mono text-white", children: [
                      xt(o),
                      " - ",
                      te.name,
                      " (",
                      te.current,
                      "/",
                      te.total,
                      ")"
                    ] }),
                    /* @__PURE__ */ d.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_5px_white]" })
                  ] }),
                  y && /* @__PURE__ */ d.jsxs("div", { className: "bg-yellow-400/90 px-2 py-1 rounded flex items-center gap-2 shadow-lg", children: [
                    /* @__PURE__ */ d.jsxs("span", { className: "text-[10px] font-mono text-black font-bold", children: [
                      xt(l),
                      " - ",
                      y.name,
                      " (",
                      y.current,
                      "/",
                      y.total,
                      ")"
                    ] }),
                    /* @__PURE__ */ d.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-black" })
                  ] })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity z-40", children: [
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: w,
              className: "px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-[10px] font-bold uppercase tracking-tighter",
              children: b("player.resetLayout")
            }
          ),
          /* @__PURE__ */ d.jsx("div", { className: "w-px h-4 bg-white/20 mx-1" }),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => H("DIFF"),
              className: se(
                "p-2 rounded-full transition-colors",
                R ? "bg-yellow-400 text-black" : "hover:bg-white/10 text-matchbox-text-dim"
              ),
              title: b("player.addAnnotation"),
              children: /* @__PURE__ */ d.jsx(un, { size: 16 })
            }
          ),
          /* @__PURE__ */ d.jsx("button", { className: "p-2 hover:bg-white/10 rounded-full transition-colors text-matchbox-text-dim", children: /* @__PURE__ */ d.jsx(ll, { size: 16 }) })
        ] }),
        /* @__PURE__ */ d.jsx(wt, { children: (P == null ? void 0 : P.visible) && /* @__PURE__ */ d.jsx(
          Me.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 0.95 },
            className: "fixed z-[100] bg-matchbox-bg border border-matchbox-border rounded-lg shadow-2xl py-1 min-w-[160px]",
            style: { left: P.x, top: P.y },
            onClick: (C) => C.stopPropagation(),
            children: /* @__PURE__ */ d.jsxs(
              "button",
              {
                onClick: () => H(P.target),
                className: "w-full px-4 py-2 text-left text-xs hover:bg-matchbox-accent hover:text-white flex items-center gap-2",
                children: [
                  /* @__PURE__ */ d.jsx(un, { size: 14 }),
                  b("player.addAnnotation")
                ]
              }
            )
          }
        ) }),
        /* @__PURE__ */ d.jsx(wt, { children: fe && /* @__PURE__ */ d.jsx(
          Me.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            className: "absolute inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4",
            children: /* @__PURE__ */ d.jsxs(
              Me.div,
              {
                initial: { scale: 0.9, y: 20 },
                animate: { scale: 1, y: 0 },
                className: "bg-matchbox-bg border border-matchbox-border rounded-xl p-6 w-full max-w-sm shadow-2xl",
                children: [
                  /* @__PURE__ */ d.jsxs("h3", { className: "text-sm font-bold mb-4 flex items-center gap-2", children: [
                    /* @__PURE__ */ d.jsx(un, { size: 16, className: "text-yellow-400" }),
                    b("annotation.new")
                  ] }),
                  /* @__PURE__ */ d.jsx(
                    "input",
                    {
                      autoFocus: !0,
                      type: "text",
                      placeholder: b("annotation.placeholder"),
                      className: "w-full bg-black/40 border border-matchbox-border rounded-lg px-4 py-2 text-sm mb-6 focus:outline-none focus:border-matchbox-accent",
                      value: q,
                      onChange: (C) => W(C.target.value),
                      onKeyDown: (C) => C.key === "Enter" && O()
                    }
                  ),
                  /* @__PURE__ */ d.jsxs("div", { className: "flex justify-end gap-3", children: [
                    /* @__PURE__ */ d.jsxs(
                      "button",
                      {
                        onClick: j,
                        className: "px-4 py-2 text-xs font-bold text-matchbox-text-dim hover:text-white flex items-center gap-2",
                        children: [
                          /* @__PURE__ */ d.jsx(Pl, { size: 14 }),
                          b("annotation.cancel")
                        ]
                      }
                    ),
                    /* @__PURE__ */ d.jsxs(
                      "button",
                      {
                        onClick: O,
                        disabled: !q,
                        className: "px-4 py-2 bg-matchbox-accent text-white rounded-lg text-xs font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed",
                        children: [
                          /* @__PURE__ */ d.jsx(Ha, { size: 14 }),
                          b("annotation.save")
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
}, mm = (e) => {
  const t = Math.floor(e / 86400), n = Math.floor(e % (24 * 3600) / 1440), s = Math.floor(e % 1440 / 24), i = e % 24;
  return `${t.toString().padStart(2, "0")}:${n.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}`;
}, pm = ({
  isPlaying: e,
  currentTime: t,
  totalFrames: n,
  onTogglePlay: s,
  onSeek: i
}) => /* @__PURE__ */ d.jsxs("div", { className: "h-16 border-t border-matchbox-border bg-matchbox-panel flex items-center justify-between px-6 shrink-0", children: [
  /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-4", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ d.jsx("button", { className: "p-2 hover:bg-white/5 rounded text-matchbox-text-dim", children: /* @__PURE__ */ d.jsx(vl, { size: 20 }) }),
      /* @__PURE__ */ d.jsx(
        "button",
        {
          onClick: s,
          className: "w-10 h-10 flex items-center justify-center bg-matchbox-accent hover:bg-blue-600 rounded-full text-white transition-colors",
          children: e ? /* @__PURE__ */ d.jsx(dl, { size: 20, fill: "currentColor" }) : /* @__PURE__ */ d.jsx(Cr, { size: 20, fill: "currentColor", className: "ml-1" })
        }
      ),
      /* @__PURE__ */ d.jsx("button", { className: "p-2 hover:bg-white/5 rounded text-matchbox-text-dim", children: /* @__PURE__ */ d.jsx(kl, { size: 20 }) })
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col", children: [
      /* @__PURE__ */ d.jsx("span", { className: "text-xs font-mono text-matchbox-text-dim leading-none mb-1 uppercase tracking-tighter", children: "Timecode" }),
      /* @__PURE__ */ d.jsx("span", { className: "text-lg font-mono font-medium leading-none tabular-nums tracking-tight", children: mm(t) })
    ] })
  ] }),
  /* @__PURE__ */ d.jsxs("div", { className: "flex-1 max-w-2xl px-8", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "relative h-6 flex items-center", children: [
      /* @__PURE__ */ d.jsx("div", { className: "absolute inset-0 h-1.5 bg-matchbox-border rounded-full top-1/2 -translate-y-1/2" }),
      /* @__PURE__ */ d.jsx(
        "div",
        {
          className: "absolute left-0 h-1.5 bg-matchbox-accent rounded-full top-1/2 -translate-y-1/2",
          style: { width: `${t / n * 100}%` }
        }
      ),
      /* @__PURE__ */ d.jsx(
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
      /* @__PURE__ */ d.jsx(
        "div",
        {
          className: "absolute w-4 h-4 bg-white rounded-full shadow-lg top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none z-20",
          style: { left: `${t / n * 100}%` }
        }
      )
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "flex justify-between mt-1", children: [
      /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim", children: "00:00:00:00" }),
      /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim", children: "1001" }),
      /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim", children: "1240" }),
      /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim", children: "00:00:10:00" })
    ] })
  ] }),
  /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-4", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col items-end", children: [
      /* @__PURE__ */ d.jsx("span", { className: "text-xs font-mono text-matchbox-text-dim leading-none mb-1 uppercase tracking-tighter", children: "Frame" }),
      /* @__PURE__ */ d.jsx("span", { className: "text-lg font-mono font-medium leading-none tabular-nums tracking-tight", children: t + 1001 })
    ] }),
    /* @__PURE__ */ d.jsx("div", { className: "h-8 w-px bg-matchbox-border" }),
    /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col items-end", children: [
      /* @__PURE__ */ d.jsx("span", { className: "text-xs font-mono text-matchbox-text-dim leading-none mb-1 uppercase tracking-tighter", children: "FPS" }),
      /* @__PURE__ */ d.jsx("span", { className: "text-lg font-mono font-medium leading-none tracking-tight", children: "24.00" })
    ] })
  ] })
] }), gm = ({
  versions: e,
  activeVersionAId: t,
  onSelectA: n,
  onSelectB: s
}) => /* @__PURE__ */ d.jsx("div", { className: "space-y-4", children: e.map((i) => /* @__PURE__ */ d.jsxs(
  Me.div,
  {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    draggable: !0,
    onDragStart: (r) => {
      r.dataTransfer.setData("version", JSON.stringify(i));
    },
    className: se(
      "group p-3 rounded-lg border transition-all cursor-grab active:cursor-grabbing",
      i.id === t ? "bg-matchbox-accent/10 border-matchbox-accent/50" : "bg-black/20 border-matchbox-border hover:border-matchbox-text-dim/50"
    ),
    onClick: () => n(i),
    children: [
      /* @__PURE__ */ d.jsxs("div", { className: "flex justify-between items-start mb-2", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ d.jsx("span", { className: "text-sm font-bold", children: i.name }),
          i.status === "approved" && /* @__PURE__ */ d.jsx(el, { size: 14, className: "text-emerald-500" }),
          i.status === "pending" && /* @__PURE__ */ d.jsx(nl, { size: 14, className: "text-amber-500" }),
          i.status === "rejected" && /* @__PURE__ */ d.jsx(Ja, { size: 14, className: "text-rose-500" })
        ] }),
        /* @__PURE__ */ d.jsx("button", { className: "opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded transition-opacity", children: /* @__PURE__ */ d.jsx(ol, { size: 14, className: "text-matchbox-text-dim" }) })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "aspect-video rounded overflow-hidden mb-2 relative", children: [
        /* @__PURE__ */ d.jsx("img", { src: i.thumbnail, className: "w-full h-full object-cover", alt: i.name, referrerPolicy: "no-referrer" }),
        /* @__PURE__ */ d.jsx("div", { className: "absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity", children: /* @__PURE__ */ d.jsx(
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
      /* @__PURE__ */ d.jsx("p", { className: "text-[11px] text-matchbox-text-dim line-clamp-2 leading-relaxed mb-2", children: i.description }),
      /* @__PURE__ */ d.jsxs("div", { className: "flex items-center justify-between mt-auto", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ d.jsx("div", { className: "w-4 h-4 rounded-full bg-matchbox-accent/20 flex items-center justify-center text-[8px] font-bold text-matchbox-accent", children: i.author[0] }),
          /* @__PURE__ */ d.jsx("span", { className: "text-[10px] text-matchbox-text-dim", children: i.author })
        ] }),
        /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim/60", children: i.timestamp.split(" ")[0] })
      ] })
    ]
  },
  i.id
)) }), xm = (e, t = 24) => {
  const n = Math.floor(e / (t * 3600)), s = Math.floor(e % (t * 3600) / (t * 60)), i = Math.floor(e % (t * 60) / t), r = e % t;
  return `${n.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}:${r.toString().padStart(2, "0")}`;
}, bm = ({ differences: e, annotations: t, onSeek: n }) => {
  const s = $e(), i = ce.useMemo(() => {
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
  return i.length === 0 ? /* @__PURE__ */ d.jsx("div", { className: "text-xs text-matchbox-text-dim", children: s("aiDiffs.empty") }) : /* @__PURE__ */ d.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ d.jsx("div", { className: "text-[10px] font-bold uppercase tracking-widest text-matchbox-text-dim", children: s("sidebar.aiDiffs") }),
      /* @__PURE__ */ d.jsx("div", { className: "text-[10px] font-mono text-matchbox-text-dim", children: s("qc.items", { count: i.length }) })
    ] }),
    /* @__PURE__ */ d.jsx("div", { className: "space-y-2", children: i.map((r) => /* @__PURE__ */ d.jsxs(
      "button",
      {
        onClick: () => n(r.frame),
        className: se(
          "w-full text-left bg-black/20 rounded-lg p-3 border border-matchbox-border hover:border-matchbox-accent/40 hover:bg-black/30 transition-colors",
          r.kind === "diff" ? "ring-0" : ""
        ),
        children: [
          /* @__PURE__ */ d.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
              /* @__PURE__ */ d.jsx(
                "span",
                {
                  className: se(
                    "text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full shrink-0",
                    r.kind === "diff" ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-yellow-400/15 text-yellow-300 border border-yellow-400/25"
                  ),
                  children: r.kind === "diff" ? "AI" : s("qc.manual")
                }
              ),
              /* @__PURE__ */ d.jsx("span", { className: "text-xs font-medium text-matchbox-text truncate", children: r.kind === "diff" ? r.description : r.label })
            ] }),
            /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim shrink-0", children: xm(r.frame) })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { className: "mt-1 flex items-center justify-between", children: [
            /* @__PURE__ */ d.jsxs("span", { className: "text-[10px] text-matchbox-text-dim", children: [
              s("qc.frame"),
              " ",
              r.frame,
              r.kind === "manual" && r.author ? ` • ${r.author}` : ""
            ] }),
            r.kind === "diff" && /* @__PURE__ */ d.jsxs("span", { className: "text-[10px] text-red-400 font-mono", children: [
              Math.round(r.confidence * 100),
              "%"
            ] })
          ] })
        ]
      },
      `${r.kind}-${r.id}`
    )) })
  ] });
}, ym = (e, t = 24) => {
  const n = Math.floor(e / (t * 3600)), s = Math.floor(e % (t * 3600) / (t * 60)), i = Math.floor(e % (t * 60) / t), r = e % t;
  return `${n.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}:${r.toString().padStart(2, "0")}`;
}, yr = ({ title: e, version: t, onSeek: n }) => {
  const s = $e(), i = ce.useMemo(() => (t.annotations || []).slice().sort((r, o) => r.frame - o.frame), [t.annotations]);
  return i.length === 0 ? /* @__PURE__ */ d.jsxs("div", { className: "text-xs text-matchbox-text-dim", children: [
    e,
    " ",
    s("qc.empty")
  ] }) : /* @__PURE__ */ d.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ d.jsx("div", { className: "text-[10px] font-bold uppercase tracking-widest text-matchbox-text-dim", children: e }),
      /* @__PURE__ */ d.jsx("div", { className: "text-[10px] font-mono text-matchbox-text-dim", children: s("qc.items", { count: i.length }) })
    ] }),
    /* @__PURE__ */ d.jsx("div", { className: "space-y-2", children: i.map((r) => /* @__PURE__ */ d.jsxs(
      "button",
      {
        onClick: () => n(r.frame),
        className: "w-full text-left bg-black/20 rounded-lg p-3 border border-matchbox-border hover:border-matchbox-accent/40 hover:bg-black/30 transition-colors",
        children: [
          /* @__PURE__ */ d.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
              /* @__PURE__ */ d.jsx(
                "span",
                {
                  className: se(
                    "text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full shrink-0 border",
                    r.type === "auto" ? "bg-red-500/20 text-red-400 border-red-500/30" : "bg-blue-500/15 text-blue-300 border-blue-400/25"
                  ),
                  children: r.type === "auto" ? "AI" : s("qc.manual")
                }
              ),
              /* @__PURE__ */ d.jsx("span", { className: "text-xs font-medium text-matchbox-text truncate", children: r.label })
            ] }),
            /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-mono text-matchbox-text-dim shrink-0", children: ym(r.frame) })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { className: "mt-1 flex items-center justify-between", children: [
            /* @__PURE__ */ d.jsxs("span", { className: "text-[10px] text-matchbox-text-dim", children: [
              s("qc.frame"),
              " ",
              r.frame,
              r.author ? ` • ${r.author}` : ""
            ] }),
            /* @__PURE__ */ d.jsxs("span", { className: "text-[10px] text-matchbox-text-dim font-mono", children: [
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
}, vm = ({
  isOpen: e,
  onToggle: t,
  activeTab: n,
  onTabChange: s,
  versions: i,
  activeVersionAId: r,
  onSelectA: o,
  onSelectB: a,
  versionA: l,
  versionB: c,
  differences: u,
  annotations: h,
  onSeek: f
}) => {
  const m = $e();
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs(
      "aside",
      {
        className: se(
          "border-l border-matchbox-border bg-matchbox-panel flex flex-col transition-all duration-300 ease-in-out shrink-0 relative",
          e ? "w-80" : "w-0 overflow-hidden border-none"
        ),
        children: [
          /* @__PURE__ */ d.jsxs("div", { className: "h-12 border-b border-matchbox-border flex items-center px-4 justify-between shrink-0", children: [
            /* @__PURE__ */ d.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ d.jsx(
                "button",
                {
                  onClick: () => s("history"),
                  className: se(
                    "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                    n === "history" ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
                  ),
                  children: m("sidebar.history")
                }
              ),
              /* @__PURE__ */ d.jsx(
                "button",
                {
                  onClick: () => s("diffs"),
                  className: se(
                    "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                    n === "diffs" ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
                  ),
                  children: m("sidebar.aiDiffs")
                }
              ),
              /* @__PURE__ */ d.jsx(
                "button",
                {
                  onClick: () => s("qcA"),
                  className: se(
                    "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                    n === "qcA" ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
                  ),
                  children: m("sidebar.qcA")
                }
              ),
              /* @__PURE__ */ d.jsx(
                "button",
                {
                  onClick: () => s("qcB"),
                  className: se(
                    "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                    n === "qcB" ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
                  ),
                  children: m("sidebar.qcB")
                }
              )
            ] }),
            /* @__PURE__ */ d.jsx(
              "button",
              {
                onClick: t,
                className: "p-1 hover:bg-white/5 rounded text-matchbox-text-dim",
                children: /* @__PURE__ */ d.jsx(Ar, { size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ d.jsx("div", { className: "flex-1 overflow-y-auto custom-scrollbar p-4", children: n === "history" ? /* @__PURE__ */ d.jsx(
            gm,
            {
              versions: i,
              activeVersionAId: r,
              onSelectA: o,
              onSelectB: a
            }
          ) : n === "diffs" ? /* @__PURE__ */ d.jsx(bm, { differences: u, annotations: h, onSeek: f }) : n === "qcA" ? /* @__PURE__ */ d.jsx(yr, { title: m("sidebar.qcA"), version: l, onSeek: f }) : /* @__PURE__ */ d.jsx(yr, { title: m("sidebar.qcB"), version: c, onSeek: f }) })
        ]
      }
    ),
    !e && /* @__PURE__ */ d.jsx(
      "button",
      {
        onClick: t,
        className: "absolute right-0 top-1/2 -translate-y-1/2 w-6 h-12 bg-matchbox-panel border-l border-y border-matchbox-border rounded-l-lg flex items-center justify-center text-matchbox-text-dim hover:text-matchbox-text transition-colors z-50",
        children: /* @__PURE__ */ d.jsx(Pr, { size: 16 })
      }
    )
  ] });
}, wm = ({
  versionA: e,
  versionB: t,
  shotCode: n,
  currentTime: s,
  totalFrames: i,
  isLoading: r,
  localSplitFrame: o,
  setLocalSplitFrame: a,
  localSplitVersionId: l,
  setLocalSplitVersionId: c,
  isDraggingHandle: u,
  setIsDraggingHandle: h,
  onTogglePlay: f,
  onUpdateVersion: m,
  differences: p,
  annotations: w,
  setCurrentTime: x,
  zoom: v,
  setZoom: S
}) => {
  const [b, P] = ce.useState({
    versionId: "",
    segmentIds: []
  }), [T, R] = ce.useState(""), [z, g] = ce.useState(!1), [D, I] = ce.useState(!1), [U, J] = ce.useState({ x: 0, y: 0, visible: !1, versionId: "" }), fe = 2e3 * v / 100, Y = fe / i, q = 96, W = 60;
  ce.useEffect(() => {
    if (b.segmentIds.length === 1) {
      const O = (b.versionId === e.id ? e : t).timeList.find((j) => j.id === b.segmentIds[0]);
      O && (a(Math.floor((O.startFrame + O.endFrame) / 2)), c(b.versionId));
    } else
      a(null), c(null);
  }, [b, e, t, a, c]);
  const K = (k) => {
    k.stopPropagation(), h(!0);
  };
  ce.useEffect(() => {
    const k = (j) => {
      var G;
      if (!u || b.segmentIds.length !== 1) return;
      const V = (b.versionId === e.id ? e : t).timeList.find((ue) => ue.id === b.segmentIds[0]);
      if (!V) return;
      const B = (G = document.getElementById("timeline-tracks-container")) == null ? void 0 : G.getBoundingClientRect();
      if (!B) return;
      const F = j.clientX - B.left - q, _ = Math.max(V.startFrame + 1, Math.min(V.endFrame - 1, Math.floor(F / Y)));
      a(_);
    }, O = () => h(!1);
    return u && (window.addEventListener("mousemove", k), window.addEventListener("mouseup", O)), () => {
      window.removeEventListener("mousemove", k), window.removeEventListener("mouseup", O);
    };
  }, [u, b, e, t, Y]), ce.useEffect(() => {
    const k = (j) => {
      var F;
      if (!D) return;
      const C = (F = document.getElementById("timeline-tracks-container")) == null ? void 0 : F.getBoundingClientRect();
      if (!C) return;
      const V = j.clientX - C.left - q, B = Math.max(0, Math.min(i - 1, Math.floor(V / Y)));
      x(B);
    }, O = () => I(!1);
    return D && (window.addEventListener("mousemove", k), window.addEventListener("mouseup", O)), () => {
      window.removeEventListener("mousemove", k), window.removeEventListener("mouseup", O);
    };
  }, [D, i, Y, x]);
  const te = (k) => {
    k.stopPropagation(), I(!0);
  }, A = (k, O = 24) => {
    const j = Math.floor(k / (O * 3600)), C = Math.floor(k % (O * 3600) / (O * 60)), V = Math.floor(k % (O * 60) / O), B = k % O;
    return `${j.toString().padStart(2, "0")}:${C.toString().padStart(2, "0")}:${V.toString().padStart(2, "0")}:${B.toString().padStart(2, "0")}`;
  }, y = (k, O, j) => {
    if (k.preventDefault(), k.stopPropagation(), j) {
      const V = (O === e.id ? e : t).timeList.find((B) => B.id === j);
      V && R(V.name);
    }
    g(!1), J({
      x: k.clientX,
      y: k.clientY,
      visible: !0,
      versionId: O,
      segmentId: j
    });
  }, L = () => {
    J((k) => ({ ...k, visible: !1 })), g(!1);
  };
  ce.useEffect(() => (window.addEventListener("click", L), () => window.removeEventListener("click", L)), []);
  const H = (k, O, j) => {
    k.shiftKey ? P((C) => {
      if (C.versionId !== O) return { versionId: O, segmentIds: [j] };
      const V = C.segmentIds.includes(j) ? C.segmentIds.filter((B) => B !== j) : [...C.segmentIds, j];
      return { versionId: O, segmentIds: V };
    }) : P({ versionId: O, segmentIds: [j] });
  }, X = (k) => {
    const O = k === e.id ? e : t, j = b.versionId === k && o !== null ? o : s, C = O.timeList.find((V) => j >= V.startFrame && j < V.endFrame);
    if (C) {
      const V = [];
      O.timeList.forEach((B) => {
        B.id === C.id ? (V.push({
          ...B,
          id: `${B.id}_a`,
          endFrame: j
        }), V.push({
          id: `${B.id}_b`,
          name: `${B.name} (Split)`,
          startFrame: j,
          endFrame: B.endFrame
        })) : V.push(B);
      }), m(k, { timeList: V }), a(null);
    }
    L();
  }, Q = (k) => {
    const O = k === e.id ? e : t, j = O.timeList.filter((C) => b.segmentIds.includes(C.id));
    if (j.length > 1) {
      j.sort((_, G) => _.startFrame - G.startFrame);
      const C = j[0].startFrame, V = j[j.length - 1].endFrame, B = [];
      let F = !1;
      O.timeList.forEach((_) => {
        b.segmentIds.includes(_.id) ? F || (B.push({
          id: `merged_${Date.now()}`,
          name: "Merged Cut",
          startFrame: C,
          endFrame: V
        }), F = !0) : B.push(_);
      }), m(k, { timeList: B }), P({ versionId: "", segmentIds: [] });
    }
    L();
  }, Z = (k) => {
    if (k && k.preventDefault(), !U.segmentId || !U.versionId) return;
    const O = U.versionId, j = U.segmentId, C = O === e.id ? e : t;
    if (console.log(`[Timeline] Submitting rename for ${j} to "${T}"`), T.trim()) {
      const V = C.timeList.map(
        (B) => B.id === j ? { ...B, name: T.trim() } : B
      );
      m(O, { timeList: V });
    }
    L();
  };
  return /* @__PURE__ */ d.jsxs("div", { className: "h-56 border-t border-matchbox-border bg-matchbox-panel flex flex-col shrink-0", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "h-8 border-b border-matchbox-border flex items-center px-4 justify-between", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ d.jsx("span", { className: "text-[10px] font-bold uppercase tracking-widest text-matchbox-text-dim", children: "Timeline" }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ d.jsx("button", { className: "text-[10px] px-2 py-0.5 rounded bg-matchbox-accent/20 text-matchbox-accent border border-matchbox-accent/30", children: e.name }),
          /* @__PURE__ */ d.jsx("button", { className: "text-[10px] px-2 py-0.5 rounded hover:bg-white/5 text-matchbox-text-dim border border-transparent", children: t.name })
        ] })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ d.jsx(
          "button",
          {
            onClick: () => S(Math.max(10, v - 10)),
            className: "p-1 hover:bg-white/5 rounded text-matchbox-text-dim",
            children: /* @__PURE__ */ d.jsx(Pr, { size: 14 })
          }
        ),
        /* @__PURE__ */ d.jsxs("span", { className: "text-[10px] font-mono text-matchbox-text-dim w-12 text-center", children: [
          v,
          "%"
        ] }),
        /* @__PURE__ */ d.jsx(
          "button",
          {
            onClick: () => S(Math.min(400, v + 10)),
            className: "p-1 hover:bg-white/5 rounded text-matchbox-text-dim",
            children: /* @__PURE__ */ d.jsx(Ar, { size: 14 })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "flex-1 overflow-x-auto custom-scrollbar relative", children: [
      /* @__PURE__ */ d.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-10 pointer-events-none",
          style: { backgroundImage: "linear-gradient(to right, #2d333d 1px, transparent 1px)", backgroundSize: "40px 100%" }
        }
      ),
      /* @__PURE__ */ d.jsxs(
        "div",
        {
          id: "timeline-tracks-container",
          className: se(
            "h-full p-4 flex flex-col gap-2 transition-opacity duration-300",
            r ? "opacity-40 pointer-events-none" : "opacity-100"
          ),
          style: { width: `${fe + q + 100}px` },
          children: [
            /* @__PURE__ */ d.jsxs("div", { className: "flex items-end gap-4 h-6 mb-1", children: [
              /* @__PURE__ */ d.jsx("div", { className: "w-16 shrink-0" }),
              " ",
              /* @__PURE__ */ d.jsx("div", { className: "flex-1 h-full relative border-b border-white/10", children: Array.from({ length: Math.ceil(i / (v < 50 ? 50 : v < 150 ? 10 : 5)) + 1 }).map((k, O) => {
                const j = v < 50 ? 50 : v < 150 ? 10 : 5, C = Math.min(O * j, i), V = C % (j * 5) === 0 || C === i, B = C * Y;
                return /* @__PURE__ */ d.jsxs(
                  "div",
                  {
                    className: "absolute bottom-0 flex flex-col items-center",
                    style: { left: `${B}px`, transform: "translateX(-50%)" },
                    children: [
                      V && /* @__PURE__ */ d.jsx("span", { className: "text-[8px] font-mono text-matchbox-text-dim mb-1 whitespace-nowrap", children: A(C) }),
                      /* @__PURE__ */ d.jsx("div", { className: se(
                        "w-px bg-white/20",
                        V ? "h-2 bg-white/40" : "h-1"
                      ) })
                    ]
                  },
                  C
                );
              }) })
            ] }),
            [e, t].map((k, O) => /* @__PURE__ */ d.jsxs(
              "div",
              {
                className: "flex items-center gap-4",
                onContextMenu: (j) => y(j, k.id),
                children: [
                  /* @__PURE__ */ d.jsx("div", { className: "w-16 text-[10px] font-mono text-matchbox-text-dim shrink-0", children: k.name }),
                  /* @__PURE__ */ d.jsxs("div", { className: "flex-1 h-12 flex items-center relative", children: [
                    k.timeList.map((j, C) => {
                      const V = b.versionId === k.id && b.segmentIds.includes(j.id), B = V && b.segmentIds.length === 1 && o !== null;
                      return /* @__PURE__ */ d.jsxs(
                        "div",
                        {
                          onClick: (F) => H(F, k.id, j.id),
                          onContextMenu: (F) => y(F, k.id, j.id),
                          className: se(
                            "h-12 border-y border-white/10 relative group/segment cursor-pointer transition-all overflow-hidden",
                            O === 0 ? "bg-matchbox-accent/20" : "bg-orange-500/20",
                            C === 0 ? "rounded-l border-l" : "",
                            C === k.timeList.length - 1 ? "rounded-r border-r" : "border-r border-r-white/20",
                            V ? "ring-1 ring-inset ring-white bg-white/10" : ""
                          ),
                          style: {
                            width: `${(j.endFrame - j.startFrame) * Y}px`
                          },
                          children: [
                            /* @__PURE__ */ d.jsx("div", { className: "absolute inset-0 flex pointer-events-none opacity-40 grayscale-[0.5] group-hover/segment:grayscale-0 transition-all", children: Array.from({ length: Math.ceil((j.endFrame - j.startFrame) * Y / W) }).map((F, _) => /* @__PURE__ */ d.jsx(
                              "img",
                              {
                                src: k.thumbnail,
                                className: "h-full object-cover border-r border-black/20",
                                style: { width: `${W}px` },
                                alt: "",
                                referrerPolicy: "no-referrer"
                              },
                              _
                            )) }),
                            /* @__PURE__ */ d.jsxs("div", { className: "absolute top-0 left-0 right-0 h-5 bg-black/40 backdrop-blur-[2px] flex items-center px-2 text-[9px] font-medium text-white/90 truncate pointer-events-none border-b border-white/5", children: [
                              /* @__PURE__ */ d.jsxs("span", { className: "opacity-60 mr-1", children: [
                                n,
                                "_",
                                k.name,
                                "_"
                              ] }),
                              /* @__PURE__ */ d.jsx("span", { className: "text-white font-bold", children: j.name }),
                              /* @__PURE__ */ d.jsx("span", { className: "opacity-60", children: ".mov" })
                            ] }),
                            /* @__PURE__ */ d.jsx("div", { className: "absolute inset-0 bg-white/5 opacity-0 group-hover/segment:opacity-100 transition-opacity pointer-events-none" }),
                            B && /* @__PURE__ */ d.jsxs(
                              "div",
                              {
                                className: "absolute top-0 bottom-0 w-0.5 bg-yellow-400 z-40 cursor-ew-resize group/handle",
                                style: {
                                  left: `${(o - j.startFrame) * Y}px`,
                                  transform: "translateX(-50%)"
                                },
                                onMouseDown: K,
                                children: [
                                  /* @__PURE__ */ d.jsx("div", { className: "absolute -top-1.5 -left-1 w-2.5 h-2.5 bg-yellow-400 rounded-full shadow-lg group-hover/handle:scale-125 transition-transform" }),
                                  /* @__PURE__ */ d.jsx("div", { className: "absolute -bottom-1.5 -left-1 w-2.5 h-2.5 bg-yellow-400 rounded-full shadow-lg group-hover/handle:scale-125 transition-transform" }),
                                  /* @__PURE__ */ d.jsx("div", { className: "absolute -top-6 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[8px] font-bold px-1 rounded opacity-0 group-hover/handle:opacity-100 transition-opacity whitespace-nowrap", children: A(o) })
                                ]
                              }
                            )
                          ]
                        },
                        j.id
                      );
                    }),
                    (k.annotations || []).map((j) => /* @__PURE__ */ d.jsxs(
                      "div",
                      {
                        className: "absolute cursor-help group/ann z-20",
                        style: { left: `${j.frame * Y}px`, transform: "translateX(-50%)" },
                        onClick: (C) => {
                          C.stopPropagation(), x(j.frame);
                        },
                        children: [
                          j.type === "auto" ? (
                            /* AI QC: Red Upward Triangle */
                            /* @__PURE__ */ d.jsx("div", { className: "w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-red-500 drop-shadow-[0_0_2px_rgba(239,68,68,0.5)]" })
                          ) : (
                            /* Manual: Blue Downward Triangle */
                            /* @__PURE__ */ d.jsx("div", { className: "w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-blue-400 drop-shadow-[0_0_2px_rgba(96,165,250,0.5)]" })
                          ),
                          /* @__PURE__ */ d.jsxs("div", { className: se(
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
            /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-4 mt-1", children: [
              /* @__PURE__ */ d.jsxs("div", { className: "w-16 text-[9px] font-bold uppercase tracking-tighter text-red-500 shrink-0 flex items-center gap-1", children: [
                /* @__PURE__ */ d.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" }),
                "AI DIFFS"
              ] }),
              /* @__PURE__ */ d.jsxs("div", { className: "flex-1 h-4 flex items-center relative bg-red-500/5 rounded border border-red-500/10", children: [
                p.map((k) => /* @__PURE__ */ d.jsxs(
                  "div",
                  {
                    className: "absolute cursor-help group/diff z-10",
                    style: { left: `${k.frame * Y}px`, transform: "translateX(-50%)" },
                    title: k.description,
                    onClick: () => x(k.frame),
                    children: [
                      /* @__PURE__ */ d.jsx("div", { className: "w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-red-500 drop-shadow-[0_0_2px_rgba(239,68,68,0.5)]" }),
                      /* @__PURE__ */ d.jsxs("div", { className: "absolute -top-8 left-1/2 -translate-x-1/2 bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/diff:opacity-100 transition-opacity z-50 pointer-events-none", children: [
                        k.description,
                        " (",
                        A(k.frame),
                        ")"
                      ] })
                    ]
                  },
                  k.id
                )),
                w.map((k) => /* @__PURE__ */ d.jsxs(
                  "div",
                  {
                    className: "absolute cursor-help group/ann z-10",
                    style: { left: `${k.frame * Y}px`, transform: "translateX(-50%)" },
                    title: k.label,
                    onClick: () => x(k.frame),
                    children: [
                      /* @__PURE__ */ d.jsx("div", { className: "w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-yellow-400 drop-shadow-[0_0_2px_rgba(250,204,21,0.5)]" }),
                      /* @__PURE__ */ d.jsxs("div", { className: "absolute -top-8 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[8px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/ann:opacity-100 transition-opacity z-50 pointer-events-none font-bold", children: [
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
      /* @__PURE__ */ d.jsxs(
        "div",
        {
          className: se(
            "absolute top-0 bottom-0 w-px bg-white z-30 shadow-[0_0_10px_rgba(255,255,255,0.5)] cursor-ew-resize group/playhead",
            D ? "bg-matchbox-accent" : ""
          ),
          style: { left: `${q + s * Y}px` },
          onMouseDown: te,
          children: [
            /* @__PURE__ */ d.jsx("div", { className: se(
              "absolute -top-1 -left-1.5 w-3 h-3 bg-white rotate-45 shadow-sm transition-colors",
              D ? "bg-matchbox-accent" : ""
            ) }),
            /* @__PURE__ */ d.jsx("div", { className: "absolute top-0 bottom-0 w-px bg-white/20 -left-4 right-4 blur-sm pointer-events-none" }),
            /* @__PURE__ */ d.jsx("div", { className: "absolute -top-6 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] font-bold px-1 rounded opacity-0 group-hover/playhead:opacity-100 transition-opacity pointer-events-none whitespace-nowrap", children: A(s) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ d.jsx(wt, { children: U.visible && /* @__PURE__ */ d.jsxs(
      Me.div,
      {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
        className: "fixed z-[100] bg-matchbox-panel border border-matchbox-border rounded-lg shadow-2xl py-1 min-w-[160px]",
        style: { left: U.x, top: U.y },
        onClick: (k) => k.stopPropagation(),
        children: [
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              onClick: () => {
                f(), L();
              },
              className: "w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors",
              children: [
                /* @__PURE__ */ d.jsx(Cr, { size: 14, className: "text-matchbox-text-dim" }),
                /* @__PURE__ */ d.jsx("span", { children: "Play / Pause" })
              ]
            }
          ),
          /* @__PURE__ */ d.jsx("div", { className: "h-px bg-matchbox-border my-1 mx-2" }),
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              onClick: () => X(U.versionId),
              className: "w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors",
              children: [
                /* @__PURE__ */ d.jsx(ml, { size: 14, className: "text-matchbox-text-dim" }),
                /* @__PURE__ */ d.jsx("span", { children: o !== null ? "Split at Handle" : "Split at Playhead" })
              ]
            }
          ),
          U.segmentId && /* @__PURE__ */ d.jsx("div", { className: "border-t border-matchbox-border mt-1 pt-1", children: z ? /* @__PURE__ */ d.jsxs("form", { onSubmit: Z, className: "px-3 py-2", children: [
            /* @__PURE__ */ d.jsx(
              "input",
              {
                autoFocus: !0,
                type: "text",
                value: T,
                onChange: (k) => R(k.target.value),
                onBlur: () => !T.trim() && g(!1),
                className: "w-full bg-black/40 border border-matchbox-accent/50 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-matchbox-accent",
                placeholder: "Enter name..."
              }
            ),
            /* @__PURE__ */ d.jsxs("div", { className: "flex justify-end gap-2 mt-2", children: [
              /* @__PURE__ */ d.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => g(!1),
                  className: "text-[10px] text-matchbox-text-dim hover:text-white",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ d.jsx(
                "button",
                {
                  type: "submit",
                  className: "text-[10px] text-matchbox-accent font-bold",
                  children: "Save"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ d.jsxs(
            "button",
            {
              onClick: () => g(!0),
              className: "w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors",
              children: [
                /* @__PURE__ */ d.jsx("div", { className: "w-3.5 h-3.5 border border-matchbox-text-dim rounded-[2px] flex items-center justify-center text-[8px] font-bold", children: "T" }),
                /* @__PURE__ */ d.jsx("span", { children: "Rename Segment" })
              ]
            }
          ) }),
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              onClick: () => Q(U.versionId),
              disabled: b.versionId !== U.versionId || b.segmentIds.length < 2,
              className: "w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors disabled:opacity-30 disabled:hover:bg-transparent",
              children: [
                /* @__PURE__ */ d.jsx(il, { size: 14, className: "text-matchbox-text-dim" }),
                /* @__PURE__ */ d.jsx("span", { children: "Merge Selected" })
              ]
            }
          )
        ]
      }
    ) })
  ] });
};
function km(e) {
  const [t, n] = re(!1), [s, i] = re(0), r = () => n(!t);
  return we(() => {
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
function Tm(e) {
  const [t, n] = re({ left: 33.33, middle: 33.34, right: 33.33 }), [s, i] = re(null), r = (o) => {
    if (!e.current || !s) return;
    const a = e.current.getBoundingClientRect(), l = o.clientX - a.left, c = a.width, u = l / c * 100;
    if (s === "left") {
      const h = Math.max(5, Math.min(u, 100 - t.right - 10));
      n((f) => ({
        ...f,
        left: h,
        middle: 100 - h - f.right
      }));
    } else if (s === "right") {
      const h = Math.max(5, Math.min(100 - u, 100 - t.left - 10));
      n((f) => ({
        ...f,
        right: h,
        middle: 100 - f.left - h
      }));
    }
  };
  return we(() => {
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
const Sm = async (e, t) => (await new Promise((n) => setTimeout(n, 800)), [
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
]), jm = async (e) => (await new Promise((t) => setTimeout(t, 300)), {
  ...e,
  id: `manual-${Math.random().toString(36).substr(2, 9)}`
});
let Tt = {};
const is = /* @__PURE__ */ new Set();
function Pm() {
  return Tt;
}
function Em(e) {
  Tt = { ...Tt, ...e };
  for (const t of is) t(Tt);
}
function Am(e) {
  return is.add(e), e(Tt), () => {
    is.delete(e);
  };
}
function vr(e, t) {
  const n = e.trim().replace(/\/$/, "");
  return n ? `${n}${t.startsWith("/") ? "" : "/"}${t}` : t;
}
function Cm({
  apiBaseUrl: e,
  initialShot: t,
  projectCode: n,
  totalFrames: s,
  fetchShot: i,
  persistVersionUpdate: r
}) {
  var V, B;
  const o = $e(), [a, l] = re(t), [c, u] = re(((V = t == null ? void 0 : t.versions) == null ? void 0 : V[0]) ?? null), [h, f] = re(((B = t == null ? void 0 : t.versions) == null ? void 0 : B[1]) ?? null), [m, p] = re(!0), [w, x] = re("history"), [v, S] = re(null), [b, P] = re({
    active: !1,
    progress: 0,
    target: null
  }), [T, R] = re(null), [z, g] = re(null), [D, I] = re(!1), [U, J] = re([]), [he, fe] = re((t == null ? void 0 : t.differences) ?? []), [Y, q] = re(100), W = ye(null), { isPlaying: K, currentTime: te, setCurrentTime: A, togglePlay: y } = km(s), { paneWidths: L, setPaneWidths: H, setIsDraggingDivider: X } = Tm(W);
  we(() => {
    var F, _;
    t && (l(t), u(((F = t.versions) == null ? void 0 : F[0]) ?? null), f(((_ = t.versions) == null ? void 0 : _[1]) ?? null), fe(t.differences ?? []));
  }, [t]), we(() => {
    if (t) return;
    let F = !1;
    return (async () => {
      var G, ue;
      try {
        const Ae = await (i ? i() : fetch(vr(e, "/api/shot")).then(async (ht) => {
          if (!ht.ok) throw new Error(`GET /api/shot failed: ${ht.status}`);
          return ht.json();
        }));
        if (F) return;
        l(Ae), u(((G = Ae.versions) == null ? void 0 : G[0]) ?? null), f(((ue = Ae.versions) == null ? void 0 : ue[1]) ?? null), fe(Ae.differences ?? []);
      } catch (Ae) {
        F || console.error("Failed to fetch shot data:", Ae);
      }
    })(), () => {
      F = !0;
    };
  }, [e, i, t]), we(() => {
    c && h && (async () => {
      const _ = await Sm(c.id, h.id);
      fe(_);
    })();
  }, [c == null ? void 0 : c.id, h == null ? void 0 : h.id]);
  const Q = async (F, _) => {
    const G = await jm(F);
    _ ? C(_, {
      annotations: [
        ...(c == null ? void 0 : c.id) === _ ? c.annotations || [] : (h == null ? void 0 : h.id) === _ ? h.annotations || [] : [],
        G
      ]
    }) : J((ue) => [...ue, G]);
  }, Z = (F, _) => {
    S(null), P({ active: !0, progress: 0, target: _ });
    let G = 0;
    const ue = setInterval(() => {
      G += Math.random() * 15, G >= 100 ? (G = 100, P({ active: !1, progress: 100, target: null }), _ === "A" ? u(F) : f(F), clearInterval(ue)) : P((Ae) => ({ ...Ae, progress: G }));
    }, 150);
  }, k = (F, _) => {
    F.preventDefault(), S(null);
    const G = F.dataTransfer.getData("version");
    if (G) {
      const ue = JSON.parse(G);
      Z(ue, _);
    }
  }, O = (F, _) => {
    F.preventDefault(), S(_);
  }, j = () => {
    S(null);
  }, C = async (F, _) => {
    (c == null ? void 0 : c.id) === F && u((G) => G ? { ...G, ..._ } : null), (h == null ? void 0 : h.id) === F && f((G) => G ? { ...G, ..._ } : null), l((G) => G ? {
      ...G,
      versions: G.versions.map((ue) => ue.id === F ? { ...ue, ..._ } : ue)
    } : null);
    try {
      if (r) {
        await r(F, _);
        return;
      }
      const G = await fetch(vr(e, `/api/version/${F}`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(_)
      });
      if (!G.ok) {
        const ue = await G.json().catch(() => ({}));
        console.error("[Client] Failed to persist version updates:", ue);
      }
    } catch (G) {
      console.error("[Client] Error persisting version updates:", G);
    }
  };
  return !a || !c || !h ? /* @__PURE__ */ d.jsx("div", { className: "flex items-center justify-center h-screen bg-matchbox-bg text-matchbox-text", children: /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
    /* @__PURE__ */ d.jsx("div", { className: "w-12 h-12 border-4 border-matchbox-accent border-t-transparent rounded-full animate-spin" }),
    /* @__PURE__ */ d.jsx("p", { className: "text-sm font-medium animate-pulse", children: o("app.initializing") })
  ] }) }) : /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col h-screen bg-matchbox-bg text-matchbox-text overflow-hidden relative", children: [
    /* @__PURE__ */ d.jsx(Al, { projectCode: n, shotCode: a.code }),
    /* @__PURE__ */ d.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ d.jsxs("main", { className: "flex-1 flex flex-col min-w-0 relative", children: [
        /* @__PURE__ */ d.jsx(
          fm,
          {
            playerRef: W,
            versionA: c,
            versionB: h,
            paneWidths: L,
            loadingState: b,
            isDraggingOver: v,
            currentTime: te,
            isPlaying: K,
            localSplitFrame: T,
            localSplitVersionId: z,
            isDraggingHandle: D,
            annotations: U,
            differences: he,
            onAddAnnotation: Q,
            onDrop: k,
            onDragOver: O,
            onDragLeave: j,
            onDividerMouseDown: X,
            onResetLayout: () => H({ left: 33.33, middle: 33.34, right: 33.33 })
          }
        ),
        /* @__PURE__ */ d.jsx(
          pm,
          {
            isPlaying: K,
            currentTime: te,
            totalFrames: s,
            onTogglePlay: y,
            onSeek: A
          }
        ),
        /* @__PURE__ */ d.jsx(
          wm,
          {
            versionA: c,
            versionB: h,
            shotCode: a.code,
            currentTime: te,
            setCurrentTime: A,
            totalFrames: s,
            isLoading: b.active,
            localSplitFrame: T,
            setLocalSplitFrame: R,
            localSplitVersionId: z,
            setLocalSplitVersionId: g,
            isDraggingHandle: D,
            setIsDraggingHandle: I,
            onTogglePlay: y,
            onUpdateVersion: C,
            differences: he,
            annotations: U,
            zoom: Y,
            setZoom: q
          }
        )
      ] }),
      /* @__PURE__ */ d.jsx(
        vm,
        {
          isOpen: m,
          onToggle: () => p(!m),
          activeTab: w,
          onTabChange: x,
          versions: a.versions,
          activeVersionAId: c.id,
          onSelectA: (F) => Z(F, "A"),
          onSelectB: (F) => Z(F, "B"),
          versionA: c,
          versionB: h,
          differences: he,
          annotations: U,
          onSeek: A
        }
      )
    ] }),
    /* @__PURE__ */ d.jsx(za, {})
  ] });
}
function Dm({
  apiBaseUrl: e = "",
  initialShot: t = null,
  projectCode: n = "NEON_CITY_2077",
  totalFrames: s = 240,
  fetchShot: i,
  persistVersionUpdate: r,
  lang: o,
  i18nJson: a,
  i18nModuleName: l,
  i18nResources: c,
  useRuntimeConfig: u = !0
}) {
  const [h, f] = re(() => u ? Pm() : {});
  we(() => {
    if (u)
      return Am(f);
  }, [u]);
  const m = o ?? h.lang, p = l ?? h.i18nModuleName ?? n, w = a ?? h.i18nJson, x = { ...h.i18nResources ?? {}, ...c ?? {} };
  return /* @__PURE__ */ d.jsx(
    Ba,
    {
      language: m,
      initialLanguage: m,
      moduleName: p,
      externalJson: w,
      resources: x,
      children: /* @__PURE__ */ d.jsx(
        Cm,
        {
          apiBaseUrl: e,
          initialShot: t,
          projectCode: n,
          totalFrames: s,
          fetchShot: i,
          persistVersionUpdate: r
        }
      )
    }
  );
}
export {
  Dm as MatchboxPage,
  Pm as getMatchboxRuntimeConfig,
  Em as setMatchboxRuntimeConfig,
  Am as subscribeMatchboxRuntimeConfig
};
